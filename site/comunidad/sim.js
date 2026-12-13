// Simulador animado de los ejemplos de código (servo + dedo de cartón).
import { ejemplos } from './codigo.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const tabs = $('#code-tabs'), codeEl = $('#code-lines'), idea = $('#code-idea');
const readout = $('#sim-readout'), controls = $('#sim-controls');
const tagDedo = $('#tag-dedo'), tagLine = $('#tag-dedo-line');
const horn = $('#sim-horn'), finger = [...document.querySelectorAll('#sim-finger .ph')], tendon = $('#sim-tendon');

let ex, lines = [], st, timer = 0, last = 0;

// ---------- Dibujo ----------
// Dedo de 3 falanges; cada articulación dobla una parte del ángulo del servo.
const SEG = [50, 38, 30], BASE = [250, 150];
function draw(angle) {
  horn.setAttribute('transform', `rotate(${-angle} 96 196)`);
  let [x, y] = BASE, dir = -90;               // apunta hacia arriba
  const bend = angle / 180 * 80;              // grados por articulación
  const pts = [[x, y]];
  finger.forEach((ph, i) => {
    dir += i === 0 ? bend * 0.6 : bend;
    const r = dir * Math.PI / 180, nx = x + SEG[i] * Math.cos(r), ny = y + SEG[i] * Math.sin(r);
    ph.setAttribute('x1', x); ph.setAttribute('y1', y); ph.setAttribute('x2', nx); ph.setAttribute('y2', ny);
    x = nx; y = ny; pts.push([x, y]);
  });
  // Etiqueta "dedo" que sigue a la falange del medio.
  const [mx, my] = pts[2];
  tagDedo.setAttribute('x', mx - 40); tagDedo.setAttribute('y', my + 4);
  tagLine.setAttribute('x1', mx - 22); tagLine.setAttribute('y1', my); tagLine.setAttribute('x2', mx - 10); tagLine.setAttribute('y2', my);
  // Tendón: del brazo del servo, por la palma, hasta la punta.
  const ha = -angle * Math.PI / 180, hx = 96 + 34 * Math.cos(ha), hy = 196 + 34 * Math.sin(ha);
  tendon.setAttribute('points', [[hx, hy], [250, 196], ...pts.map(([px, py]) => [px - 6, py])].map(p => p.join(',')).join(' '));
}

// ---------- Código ----------
const KW = /^(void|for|if|else|return|while|true|false)$/, TY = /^(int|bool|float|long|byte|Servo)$/;
const TOK = /(\/\/.*$)|(#\w+)|(<[\w.]+>)|("[^"]*")|(\b\d+\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)|([^A-Za-z_\d"\/#<]+|.)/g;
function hl(line) {
  return line.replace(TOK, (m, c, pp, inc, str, num, fn, word) => {
    if (c) return `<span class="tk-c">${esc(c)}</span>`;
    if (pp) return `<span class="tk-p">${esc(pp)}</span>`;
    if (inc) return `<span class="tk-s">${esc(inc)}</span>`;
    if (str) return `<span class="tk-s">${esc(str)}</span>`;
    if (num) return `<span class="tk-n">${num}</span>`;
    if (fn) return KW.test(fn) ? `<span class="tk-k">${fn}</span>` : `<span class="tk-f">${fn}</span>`;
    if (word) return KW.test(word) ? `<span class="tk-k">${word}</span>` : TY.test(word) ? `<span class="tk-t">${word}</span>` : esc(word);
    return esc(m);
  });
}
function renderCode() {
  lines = ex.codigo.split('\n');
  codeEl.innerHTML = lines.map((l, i) => `<span class="ln" data-i="${i}"><i>${i + 1}</i>${hl(l) || ' '}</span>`).join('');
  renderDiagram();
}

// ---------- Diagrama de conexiones ----------
let mode = 'dibujo';
const diag = $('#diagram'), note = $('#diagram-note');
const PINS = { '5V': 46, 'GND': 76, '9': 106, 'A0': 136, '2': 166 };
const BUS = { '5V': 150, 'GND': 164, '9': 178, 'A0': 192, '2': 206 };
const COL = { '5V': '#ff5a5a', 'GND': '#9aa4ad', '9': '#ffa657', 'A0': '#ffd27a', '2': '#7ee787' };
const PARTS = {
  servo: { y: 40, h: 62, terms: [['5V', 54, '+ rojo'], ['GND', 70, '− café'], ['9', 86, 'señal']] },
  pot:   { y: 112, h: 62, terms: [['5V', 126, ''], ['A0', 142, ''], ['GND', 158, '']] },
  boton: { y: 184, h: 44, terms: [['2', 196, ''], ['GND', 214, '']] },
  emg:   { y: 112, h: 62, terms: [['5V', 126, '+'], ['A0', 142, 'SIG'], ['GND', 158, '−']] },
};
function partArt(id, p, sym) {
  const cx = 300, y = p.y, mid = y + p.h / 2;
  if (id === 'servo') return sym
    ? `<circle cx="${cx}" cy="${mid}" r="22" fill="none" stroke="#e6edf3" stroke-width="2"/><text x="${cx}" y="${mid + 5}" class="t-b" text-anchor="middle" font-size="16">M</text><path d="M262 54H278M262 70H278M262 86H278" stroke="#e6edf3"/><text x="${cx}" y="${y + p.h + 10}" text-anchor="middle">servo</text>`
    : `<rect x="268" y="${y + 6}" width="70" height="${p.h - 12}" rx="5" fill="#123a66" stroke="#4ea3ff"/><rect x="${cx + 4}" y="${y - 2}" width="8" height="12" fill="#e6edf3"/><rect x="${cx - 14}" y="${y - 6}" width="44" height="7" rx="3" fill="#e6edf3"/><text x="${cx + 3}" y="${mid + 6}" text-anchor="middle" class="t-b">SERVO</text>`;
  if (id === 'pot') return sym
    ? `<path d="M262 126H${cx}V130l-6 3 12 4-12 4 12 4-6 3V158H262" fill="none" stroke="#e6edf3" stroke-width="2"/><path d="M262 142H288" stroke="#e6edf3" stroke-width="2"/><path d="M282 138l6 4-6 4" fill="#e6edf3"/><text x="${cx + 14}" y="146">10kΩ</text>`
    : `<circle cx="${cx + 8}" cy="${mid}" r="22" fill="#2b2b2b" stroke="#9aa4ad"/><circle cx="${cx + 8}" cy="${mid}" r="9" fill="#d9d9d9"/><path d="M${cx + 8} ${mid}l0-9" stroke="#333" stroke-width="3"/><path d="M262 126H284M262 142H284M262 158H284" stroke="#9aa4ad" stroke-width="3"/><text x="${cx + 8}" y="${y + p.h + 8}" text-anchor="middle">potenciómetro</text>`;
  if (id === 'boton') return sym
    ? `<path d="M262 196H284M262 214H284M284 196V200M284 214V210" stroke="#e6edf3" stroke-width="2" fill="none"/><path d="M284 200l14 6" stroke="#e6edf3" stroke-width="2"/><circle cx="284" cy="200" r="2" fill="#e6edf3"/><circle cx="284" cy="210" r="2" fill="#e6edf3"/><text x="${cx + 12}" y="210">botón</text>`
    : `<rect x="276" y="${y + 4}" width="40" height="36" rx="4" fill="#1b1b1b" stroke="#9aa4ad"/><circle cx="296" cy="${mid}" r="10" fill="#ff5a5a"/><path d="M262 196H276M262 214H276" stroke="#9aa4ad" stroke-width="3"/><text x="330" y="${mid + 4}">botón</text>`;
  if (id === 'emg') {
    const el = [128, 142, 156].map((ey, i) => `<path d="M322 ${ey}H338" stroke="${sym ? '#e6edf3' : '#7ee787'}" stroke-width="${sym ? 1.4 : 2}"/><circle cx="344" cy="${ey}" r="${sym ? 3 : 6}" fill="${sym ? 'none' : '#e6edf3'}" stroke="${sym ? '#e6edf3' : '#7ee787'}" stroke-width="2"/><text x="${sym ? 350 : 353}" y="${ey + 3}" font-size="8">${['E1', 'E2', 'REF'][i]}</text>`).join('');
    return (sym
      ? `<rect x="266" y="${y + 2}" width="56" height="${p.h - 4}" fill="none" stroke="#e6edf3" stroke-width="2"/><path d="M282 128V156L310 142Z" fill="none" stroke="#e6edf3" stroke-width="1.6"/><text x="290" y="${y + p.h + 10}" text-anchor="middle">amplificador</text>`
      : `<rect x="266" y="${y + 2}" width="56" height="${p.h - 4}" rx="6" fill="#1f6f3a" stroke="#7ee787"/><text x="294" y="${mid + 4}" text-anchor="middle" class="t-b">EMG</text><text x="288" y="${y + p.h + 10}" text-anchor="middle">sensor</text>`)
      + el + `<text x="348" y="${y + p.h + 10}" text-anchor="middle" font-size="8">electrodos</text>`;
  }
}
function renderDiagram() {
  const sym = mode === 'simbolos';
  const parts = ex.circuito || ['servo'];
  const used = new Set();
  let wires = '', arts = '';
  parts.forEach(id => {
    const p = PARTS[id];
    arts += partArt(id, p, sym);
    p.terms.forEach(([net, ty, lab]) => {
      used.add(net);
      const py = PINS[net], bx = BUS[net], c = sym ? '#e6edf3' : COL[net];
      wires += `<polyline points="120,${py} ${bx},${py} ${bx},${ty} 262,${ty}" fill="none" stroke="${c}" stroke-width="${sym ? 1.6 : 3}" stroke-linejoin="round"/>`;
      if (lab && !sym) wires += `<text x="214" y="${ty - 3}" font-size="9" fill="${c}">${lab}</text>`;
    });
  });
  const board = sym
    ? `<rect x="20" y="24" width="100" height="160" fill="none" stroke="#e6edf3" stroke-width="2"/><text x="70" y="104" text-anchor="middle" class="t-b">ARDUINO</text>`
    : `<rect x="14" y="20" width="106" height="170" rx="8" fill="#0d5c8c" stroke="#4ea3ff"/><rect x="28" y="34" width="30" height="22" fill="#9aa4ad"/><rect x="40" y="120" width="40" height="40" fill="#111" /><text x="60" y="176" text-anchor="middle" fill="#cfe7ff" font-size="9">UNO</text>`;
  const pins = Object.entries(PINS).map(([n, y]) =>
    `<rect x="${sym ? 117 : 112}" y="${y - 4}" width="8" height="8" fill="${used.has(n) ? (sym ? '#e6edf3' : COL[n]) : '#3a4a55'}"/><text x="${sym ? 112 : 106}" y="${y + 4}" text-anchor="end" class="${used.has(n) ? 't-b' : ''}">${n}</text>`).join('');
  const gnd = sym && used.has('GND') ? `<path d="M164 230v-8M156 230h16M159 234h10M162 238h4" stroke="#e6edf3" stroke-width="1.6"/><path d="M164 222V${Math.max(...parts.flatMap(id => PARTS[id].terms.filter(t => t[0] === 'GND').map(t => t[1])))}" stroke="#e6edf3" stroke-width="1.6"/>` : '';
  diag.innerHTML = board + pins + wires + arts + gnd;
  const notas = [];
  if (parts.includes('servo')) notas.push('Servo: café/negro = GND, rojo = 5V, naranja/amarillo = señal. Con un MG995 usa fuente de 5 V aparte y une su GND con el del Arduino.');
  if (parts.includes('emg')) notas.push('Sensor muscular: + a 5V, − a GND y SIG a A0. Pega E1 y E2 a lo largo del músculo (uno en medio y otro cerca del final) y REF en una parte con hueso, como el codo. Si tu módulo usa 2 pilas de 9 V, esas van al sensor y su GND se une con el del Arduino.');
  note.textContent = notas.join(' ');
}
document.querySelector('.seg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  mode = b.dataset.mode;
  document.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderDiagram();
});
const lineOf = key => lines.findIndex(l => l.includes(key));
function mark(key) {
  const i = typeof key === 'number' ? key : lineOf(key);
  codeEl.querySelectorAll('.ln').forEach(n => n.classList.toggle('on', +n.dataset.i === i));
}

// ---------- Simulaciones ----------
const sims = {
  sweep: {
    init() { return { angle: 0, target: 0, t: 0, phase: 0 }; },
    step(s, dt) {
      const seq = [['write(0)', 0, 400], ['delay(1000)', null, 1000], ['write(180)', 180, 400], ['delay(1000)', null, 1000]];
      s.t += dt;
      const [key, tgt, dur] = seq[s.phase];
      if (tgt !== null) s.target = tgt;
      mark(key);
      if (s.t >= dur) { s.t = 0; s.phase = (s.phase + 1) % seq.length; }
      readout.textContent = `servo: ${Math.round(s.angle)}°`;
    },
  },
  pot: {
    init() {
      controls.innerHTML = `<label class="knob">Perilla (A0) <input id="pot" type="range" min="0" max="1023" value="300"></label>`;
      return { angle: 0, target: 0, t: 0, i: 0 };
    },
    step(s, dt) {
      const v = +$('#pot').value, a = Math.round(v * 180 / 1023);
      s.target = a; s.t += dt;
      const keys = ['analogRead', 'map(', 'dedo.write(angulo)', 'Serial.println'];
      if (s.t > 260) { s.t = 0; s.i = (s.i + 1) % keys.length; }
      mark(keys[s.i]);
      readout.textContent = `valor = ${v}   →   angulo = ${a}°`;
    },
  },
  boton: {
    init(s) {
      controls.innerHTML = `<button type="button" id="push" class="push">Presionar botón (pin 2)</button>`;
      const state = { angle: 0, target: 0, cerrado: false, flash: 0 };
      $('#push').addEventListener('click', () => { state.cerrado = !state.cerrado; state.target = state.cerrado ? 180 : 0; state.flash = 700; });
      return state;
    },
    step(s, dt) {
      if (s.flash > 0) {
        s.flash -= dt;
        mark(s.flash > 450 ? 'digitalRead(2) == LOW' : s.flash > 250 ? 'cerrado = !cerrado' : 'dedo.write(cerrado');
      } else mark('digitalRead(2) == LOW');
      readout.textContent = `cerrado = ${s.cerrado}   servo: ${Math.round(s.angle)}°`;
    },
  },
  musculo: {
    init() {
      controls.innerHTML = `<button type="button" id="squeeze" class="push">Mantén presionado: aprieta el músculo</button>`;
      const state = { angle: 0, target: 0, f: 0, press: false, demo: true, t: 0, acc: 0, raw: [], env: [], k: 0 };
      const b = $('#squeeze');
      const on = v => e => { if (e.cancelable) e.preventDefault(); state.press = v; state.demo = false; b.classList.toggle('on', v); };
      b.addEventListener('pointerdown', on(true));
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, on(false)));
      b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(true)(e); });
      b.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') on(false)(e); });
      b.addEventListener('contextmenu', e => e.preventDefault());
      return state;
    },
    step(s, dt) {
      s.t += dt;
      const press = s.demo ? (s.t % 3200) < 1500 : s.press;
      s.f += ((press ? 1 : 0) - s.f) * Math.min(1, dt / 140);
      // Señal que manda el sensor (ya "suavizada") + ruido; y la cruda que ve el electrodo.
      s.acc += dt;
      while (s.acc >= 25 || !s.env.length) {
        s.acc = Math.max(0, s.acc - 25);
        s.env.push(Math.max(0, Math.min(1023, 70 + s.f * 680 + (Math.random() - .5) * (30 + s.f * 90))));
        s.raw.push((Math.random() - .5) * (60 + s.f * 900));
        if (s.env.length > 66) { s.env.shift(); s.raw.shift(); }
      }
      const senal = Math.round(s.env[s.env.length - 1]), cierra = senal > 400;
      s.target = cierra ? 180 : 0;
      s.k = (s.k + dt) % 900;
      mark(s.k < 300 ? 'analogRead' : s.k < 600 ? 'if (senal' : cierra ? 'dedo.write(180)' : 'dedo.write(0)');
      readout.textContent = `senal = ${senal}  ${cierra ? '>' : '<'} UMBRAL (400)  →  dedo ${cierra ? 'cerrado' : 'abierto'}`;
      drawEmg(s);
    },
  },
  suave: {
    init() { return { angle: 0, target: 0, a: 0, dir: 1, t: 0 }; },
    step(s, dt) {
      s.t += dt;
      while (s.t >= 15) { s.t -= 15; s.a += s.dir; if (s.a >= 180 || s.a <= 0) s.dir *= -1; }
      s.target = s.angle = s.a;
      mark(s.dir > 0 ? 'a <= 180' : 'a >= 0');
      readout.textContent = `a = ${s.a}°`;
    },
  },
};

// Brazo con músculo, electrodos y la gráfica de la señal.
const emgG = $('#sim-emg'), bicep = $('#emg-bicep'), e1 = $('#emg-e1'), e2 = $('#emg-e2');
const w1 = $('#emg-w1'), w2 = $('#emg-w2'), envL = $('#emg-env'), rawL = $('#emg-raw'), emgTag = $('#emg-tag');
function drawEmg(s) {
  const ry = 9 + 13 * s.f, cy = 72 - ry * 0.45, top = cy - ry;
  bicep.setAttribute('ry', ry); bicep.setAttribute('cy', cy);
  bicep.style.fillOpacity = .2 + .55 * s.f;
  emgTag.setAttribute('y', Math.max(cy + 4, 84));
  const pos = [[70, top + ry * 0.12], [108, top + ry * 0.2]];
  [e1, e2].forEach((e, i) => { e.setAttribute('cx', pos[i][0]); e.setAttribute('cy', pos[i][1]); });
  w1.setAttribute('points', `${pos[0][0]},${pos[0][1]} ${pos[0][0]},20 180,20`);
  w2.setAttribute('points', `${pos[1][0]},${pos[1][1]} ${pos[1][0]},27 180,27`);
  const x = i => 16 + i * 3, y = v => 152 - v / 1023 * 34;
  envL.setAttribute('points', s.env.map((v, i) => `${x(i)},${y(v).toFixed(1)}`).join(' '));
  rawL.setAttribute('points', s.raw.map((v, i) => `${x(i)},${(135 + v / 1023 * 30).toFixed(1)}`).join(' '));
}

function loop(now) {
  timer = requestAnimationFrame(loop);
  const dt = Math.min(64, now - (last || now)); last = now;
  const sim = sims[ex.sim];
  sim.step(st, dt);
  // El servo real no es instantáneo: ~400 °/s.
  const max = 0.4 * dt, d = st.target - st.angle;
  st.angle += Math.abs(d) < max ? d : Math.sign(d) * max;
  draw(st.angle);
}

function select(id) {
  ex = ejemplos.find(e => e.id === id) || ejemplos[0];
  tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === ex.id));
  idea.textContent = ex.idea;
  controls.innerHTML = '';
  emgG.style.display = ex.sim === 'musculo' ? '' : 'none';
  renderCode();
  st = sims[ex.sim].init();
  cancelAnimationFrame(timer); last = 0;
  if (reduce) { sims[ex.sim].step(st, 0); draw(st.target); } else timer = requestAnimationFrame(loop);
}

tabs.innerHTML = ejemplos.map(e => `<button type="button" data-id="${esc(e.id)}">${esc(e.titulo)}</button>`).join('');
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.id); });
$('#code-copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(ex.codigo); b.textContent = 'Copiado ✓'; } catch { b.textContent = 'No se pudo copiar'; }
  setTimeout(() => { b.textContent = 'Copiar código'; }, 2000);
});

// Solo anima cuando la sección está en pantalla.
new IntersectionObserver(([en]) => {
  if (!ex) select(ejemplos[0].id);
  cancelAnimationFrame(timer); last = 0;
  if (en.isIntersecting && !reduce) timer = requestAnimationFrame(loop);
}).observe($('#codigo'));
