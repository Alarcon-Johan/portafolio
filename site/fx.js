// Motion layer: ASCII players, procedural ASCII icons, 3D tilt, reveal and text decode.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

// ---------- ASCII frame player (JSON of pre-rendered frames) ----------
export function asciiPlayer(pre, url, fps = 12) {
  let data, i = 0, timer = 0, visible = false, last = 0;
  const tick = now => {
    timer = requestAnimationFrame(tick);
    if (now - last < 1000 / fps) return;
    last = now;
    pre.textContent = data.frames[i];
    i = (i + 1) % data.frames.length;
  };
  const sync = () => {
    cancelAnimationFrame(timer);
    if (!data) return;
    if (reduce.matches) { pre.textContent = data.frames[0]; return; }
    if (visible && !pre.hidden) timer = requestAnimationFrame(tick);
  };
  // Size the font so the whole frame fits its box (minus room for an overlay button).
  const fit = () => {
    const box = pre.parentElement;
    const reserve = parseFloat(pre.dataset.reserve || 0);
    pre.style.fontSize = '10px';
    const cw = pre.scrollWidth / Math.max(...data.frames[0].split('\n').map(l => l.length), 1) || 6;
    const ratio = cw / 10;
    const size = Math.min((box.clientWidth * 0.94) / (data.w * ratio), ((box.clientHeight - reserve) * 0.92) / data.h);
    pre.style.fontSize = Math.max(3, size).toFixed(2) + 'px';
  };
  const load = async () => {
    if (data) return;
    try {
      data = await (await fetch(url)).json();
      pre.style.setProperty('--w', data.w);
      pre.style.setProperty('--h', data.h);
      pre.textContent = data.frames[0];
      fit();
      new ResizeObserver(fit).observe(pre.parentElement);
      pre.classList.add('ready');
      pre.dispatchEvent(new Event('asciiready'));
      sync();
    } catch (error) { console.warn('ASCII animation unavailable', error); }
  };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) load();
    sync();
  }, { rootMargin: '200px' }).observe(pre);
  reduce.addEventListener('change', sync);
  return { stop() { pre.hidden = true; cancelAnimationFrame(timer); }, start() { pre.hidden = false; sync(); } };
}

// ---------- Procedural ASCII shapes for service icons ----------
const ramp = ' .,:-=+*#%@';
const shapes = {
  // firmware: a pulse travelling along a PCB trace
  signal(t, W, H) {
    const rows = Array.from({ length: H }, () => Array(W).fill(' '));
    for (let x = 0; x < W; x++) {
      const phase = (x / W) * Math.PI * 4 - t * 4;
      const square = Math.sin(phase) > 0 ? 1 : 0;
      const y = Math.round((H - 2) * (1 - square) * 0.8) + 1;
      rows[y][x] = '█';
      const next = Math.sin(phase + (Math.PI * 4) / W) > 0 ? 1 : 0;
      if (next !== square) for (let k = 1; k < H - 1; k++) rows[k][x] = rows[k][x] === ' ' ? '│' : rows[k][x];
    }
    const blink = Math.floor(t * 3) % 2 ? '●' : '○';
    rows[0][W - 1] = blink;
    return rows.map(r => r.join('')).join('\n');
  },
  cube: points(() => {
    const p = [];
    for (let a = -1; a <= 1; a += 0.1) for (const b of [-1, 1]) for (const c of [-1, 1]) p.push([a, b, c], [b, a, c], [b, c, a]);
    return p;
  }),
  eye: points(() => {
    const p = [];
    for (let a = 0; a < Math.PI * 2; a += 0.08) {
      p.push([Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0]);
      p.push([Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0]);
    }
    for (let a = -1.6; a <= 1.6; a += 0.1) p.push([a, 0, 0], [0, a, 0]);
    return p;
  }, { spinX: 0.35, spinY: 0.9 }),
  torus: points(() => {
    const p = [];
    for (let u = 0; u < Math.PI * 2; u += 0.22) for (let v = 0; v < Math.PI * 2; v += 0.3)
      p.push([(1 + 0.42 * Math.cos(v)) * Math.cos(u), 0.42 * Math.sin(v), (1 + 0.42 * Math.cos(v)) * Math.sin(u)]);
    return p;
  }, { spinX: 0.7, spinY: 0.45 })
};
function points(build, { spinX = 0.5, spinY = 0.8 } = {}) {
  const cloud = build();
  return (t, W, H) => {
    const buf = new Float32Array(W * H), zb = new Float32Array(W * H).fill(-9);
    const ax = t * spinX, ay = t * spinY;
    const [cx, sx, cy, sy] = [Math.cos(ax), Math.sin(ax), Math.cos(ay), Math.sin(ay)];
    for (const [x0, y0, z0] of cloud) {
      const x1 = x0 * cy + z0 * sy, z1 = -x0 * sy + z0 * cy;
      const y2 = y0 * cx - z1 * sx, z2 = y0 * sx + z1 * cx;
      const px = Math.round(W / 2 + x1 * W * 0.27), py = Math.round(H / 2 - y2 * H * 0.3);
      if (px < 0 || px >= W || py < 0 || py >= H) continue;
      const k = py * W + px;
      if (z2 > zb[k]) { zb[k] = z2; buf[k] = 0.35 + 0.65 * (z2 + 1.6) / 3.2; }
    }
    let out = '';
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) out += buf[y * W + x] ? ramp[Math.max(1, Math.min(10, Math.round(buf[y * W + x] * 10)))] : ' ';
      out += '\n';
    }
    return out;
  };
}
export function asciiIcon(pre, shape, W = 18, H = 8) {
  const draw = shapes[shape];
  let raf = 0, visible = false, last = 0;
  const frame = now => {
    raf = requestAnimationFrame(frame);
    if (now - last < 70) return;
    last = now;
    pre.textContent = draw(now / 1000, W, H);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    if (reduce.matches || !visible) { pre.textContent = draw(0.6, W, H); return; }
    raf = requestAnimationFrame(frame);
  };
  pre.textContent = draw(0.6, W, H);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(pre);
  reduce.addEventListener('change', sync);
}

// ---------- Live ASCII oscilloscope ----------
export function scope(node, W = 22) {
  const bars = ' ▁▂▃▄▅▆▇█';
  let raf = 0, last = 0;
  const frame = now => {
    raf = requestAnimationFrame(frame);
    if (now - last < 90) return;
    last = now;
    const t = now / 1000;
    let s = '';
    for (let x = 0; x < W; x++) {
      const v = (Math.sin(x * 0.7 - t * 5) * 0.5 + Math.sin(x * 0.23 + t * 2.3) * 0.35 + 1) / 2;
      s += bars[Math.max(0, Math.min(8, Math.round(v * 8)))];
    }
    node.textContent = '[ o ]──┤' + s + '├';
  };
  if (!reduce.matches) raf = requestAnimationFrame(frame);
  reduce.addEventListener('change', () => { cancelAnimationFrame(raf); if (!reduce.matches) raf = requestAnimationFrame(frame); });
}

// ---------- 3D tilt that follows the pointer ----------
export function tilt(nodes, max = 7) {
  if (!finePointer.matches) return;
  for (const node of nodes) {
    node.classList.add('tilt');
    let raf = 0;
    node.addEventListener('pointermove', event => {
      if (reduce.matches) return;
      const r = node.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        node.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
        node.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
        node.style.setProperty('--gx', ((x + 0.5) * 100).toFixed(1) + '%');
        node.style.setProperty('--gy', ((y + 0.5) * 100).toFixed(1) + '%');
      });
    });
    node.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      node.style.setProperty('--rx', '0deg');
      node.style.setProperty('--ry', '0deg');
    });
  }
}

// ---------- Text decode: characters resolve from noise ----------
const glyphs = '!<>-_\\/[]{}—=+*^?#%@01';
const decoded = new WeakSet();
function decode(node) {
  if (decoded.has(node)) return; // never run twice on the same node
  decoded.add(node);
  const target = node.textContent;
  if (!target.trim() || reduce.matches) return;
  let frame = 0, written = '';
  const total = Math.min(28, 10 + target.length / 2);
  const step = () => {
    if (written && node.textContent !== written) return; // text changed elsewhere (language switch)
    const done = frame / total;
    written = [...target].map((ch, i) => (ch === ' ' || ch === '\n' || i / target.length < done) ? ch : glyphs[(Math.random() * glyphs.length) | 0]).join('');
    node.textContent = written;
    if (++frame <= total) setTimeout(step, 32);
    else node.textContent = target;
  };
  step();
}

// ---------- Reveal on scroll ----------
export function reveal(nodes, decodeSelector) {
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      if (decodeSelector) entry.target.querySelectorAll(decodeSelector).forEach(decode);
      if (entry.target.matches(decodeSelector || '_')) decode(entry.target);
      io.unobserve(entry.target);
    }
  }, { threshold: 0.15 });
  for (const node of nodes) { node.classList.add('reveal'); io.observe(node); }
}
