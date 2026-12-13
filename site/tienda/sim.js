// Simulador animado de los ejemplos de código (servo + dedo de cartón).
import { ejemplos } from './codigo.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const tabs = $('#code-tabs'), codeEl = $('#code-lines'), idea = $('#code-idea');
const readout = $('#sim-readout'), controls = $('#sim-controls');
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
  // Tendón: del brazo del servo, por la palma, hasta la punta.
  const ha = -angle * Math.PI / 180, hx = 96 + 34 * Math.cos(ha), hy = 196 + 34 * Math.sin(ha);
  tendon.setAttribute('points', [[hx, hy], [250, 196], ...pts.map(([px, py]) => [px - 6, py])].map(p => p.join(',')).join(' '));
}

// ---------- Código ----------
function renderCode() {
  lines = ex.codigo.split('\n');
  codeEl.innerHTML = lines.map((l, i) => `<span class="ln" data-i="${i}"><i>${i + 1}</i>${esc(l) || ' '}</span>`).join('');
}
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
