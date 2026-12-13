// "¿Qué es un pin?" — Arduino en 3D (CSS) + escenas animadas por tipo de pin.
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Explicaciones (edítalas aquí) ----------
const grupos = {
  dig: {
    titulo: 'Pines digitales (0 a 13)',
    analogia: 'Son como un apagador: solo hay dos opciones. Prendido (HIGH = 5 V) o apagado (LOW = 0 V).',
    codigo: 'digitalWrite(13, HIGH);  // prende\ndigitalWrite(13, LOW);   // apaga',
    control: 'auto',
  },
  pwm: {
    titulo: 'Pines con ~ (3, 5, 6, 9, 10, 11)',
    analogia: 'Siguen siendo apagadores, pero los prende y apaga TAN rápido que el LED se ve a medias. Eso es PWM: así controlas brillo y servos.',
    codigo: 'analogWrite(9, 128);  // 0 = apagado, 255 = todo',
    control: 'pwm',
  },
  ana: {
    titulo: 'Pines analógicos (A0 a A5)',
    analogia: 'No preguntan sí o no: miden cuánto. Como un termómetro. Convierten de 0 a 5 V en un número de 0 a 1023.',
    codigo: 'int valor = analogRead(A0);  // 0 a 1023',
    control: 'ana',
  },
  pwr: {
    titulo: '5V y GND',
    analogia: 'Son la llave del agua y el desagüe. La corriente sale de 5V, pasa por tu circuito y regresa por GND. Sin GND no hay circuito.',
    codigo: '// no se programan: siempre están ahí',
    control: 'flow',
  },
  cpu: {
    titulo: 'El cerebro (ATmega328P)',
    analogia: 'Lee tu código línea por línea, 16 millones de pasos por segundo. Tu loop() se repite miles de veces mientras parpadeas.',
    codigo: 'void loop() {\n  // esto se repite para siempre\n}',
    control: 'cpu',
  },
  usb: {
    titulo: 'USB',
    analogia: 'Por aquí entra tu código desde la compu y, de paso, la energía para el Arduino.',
    codigo: '// Botón "Subir" en el Arduino IDE',
    control: 'usb',
  },
};

// ---------- Placa 3D ----------
const board = $('#ard-board');
const dig = [...Array(14).keys()].reverse();          // 13 ... 0
const pwm = new Set([3, 5, 6, 9, 10, 11]);
const pin = (label, g, x, y, top) =>
  `<button type="button" class="pin3d" data-g="${g}" style="left:${x}px;top:${y}px" aria-label="Pin ${label}"><span class="${top ? 'up' : 'dn'}">${label}</span></button>`;
let html = '';
['AREF', 'GND'].forEach((l, i) => { html += pin(l, l === 'GND' ? 'pwr' : 'none', 120 + i * 17, 14, true); });
dig.forEach((n, i) => { html += pin((pwm.has(n) ? '~' : '') + n, pwm.has(n) ? 'pwm' : 'dig', 164 + i * 17, 14, true); });
['3V3', '5V', 'GND', 'GND', 'VIN'].forEach((l, i) => { html += pin(l, l === '5V' || l === 'GND' ? 'pwr' : 'none', 150 + i * 17, 270, false); });
[0, 1, 2, 3, 4, 5].forEach(i => { html += pin('A' + i, 'ana', 300 + i * 17, 270, false); });
board.insertAdjacentHTML('beforeend', html);

// ---------- Escena ----------
const scene = $('#ard-scene'), info = $('#ard-info'), ctl = $('#ard-ctl');
const led = $('#sc-led'), glow = $('#sc-glow'), wire = $('#sc-wire'), volt = $('#sc-volt'), wave = $('#sc-wave'), meter = $('#sc-meter'), pinLbl = $('#sc-pin');
let g = 'dig', t = 0, timer = 0, last = 0, duty = 128, aval = 2.5;

function select(id) {
  if (!grupos[id]) return;
  g = id; t = 0;
  if (reduce) requestAnimationFrame(n => { frame(n); cancelAnimationFrame(timer); });
  const d = grupos[id];
  board.querySelectorAll('.pin3d,.part3d').forEach(p => p.classList.toggle('on', p.dataset.g === id));
  document.querySelectorAll('#ard-legend button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === id));
  info.innerHTML = '';
  const h = document.createElement('h3'); h.textContent = d.titulo;
  const p = document.createElement('p'); p.className = 'sub'; p.textContent = d.analogia;
  const c = document.createElement('pre'); c.className = 'mini-code'; c.textContent = d.codigo;
  info.append(h, p, c);
  ctl.innerHTML = d.control === 'pwm'
    ? `<label class="knob">Valor de analogWrite: <b id="duty-v">${duty}</b><input id="duty" type="range" min="0" max="255" value="${duty}"></label>`
    : d.control === 'ana'
    ? `<label class="knob">Voltaje que entra a A0: <b id="ana-v">${aval.toFixed(1)} V</b><input id="ana" type="range" min="0" max="5" step="0.1" value="${aval}"></label>`
    : '';
  const di = $('#duty'), an = $('#ana');
  if (di) di.addEventListener('input', () => { duty = +di.value; $('#duty-v').textContent = duty; });
  if (an) an.addEventListener('input', () => { aval = +an.value; $('#ana-v').textContent = aval.toFixed(1) + ' V'; });
  scene.dataset.mode = d.control;
  pinLbl.textContent = { dig: 'pin 13', pwm: 'pin ~9', ana: 'A0', pwr: '5V', cpu: 'CPU', usb: 'USB' }[id];
}

function frame(now) {
  timer = requestAnimationFrame(frame);
  const dt = Math.min(64, now - (last || now)); last = now; t += dt;
  const mode = grupos[g].control;
  let bright = 0, txt = '';
  if (mode === 'auto') { const on = Math.floor(t / 900) % 2 === 0; bright = on ? 1 : 0; txt = on ? 'HIGH → 5 V' : 'LOW → 0 V'; }
  if (mode === 'pwm') {
    bright = duty / 255; txt = `${Math.round(duty / 2.55)}% del tiempo prendido ≈ ${(duty / 255 * 5).toFixed(1)} V`;
    const w = 220, per = 44, hi = per * duty / 255, off = (t / 20) % per;
    let d = '';
    for (let x = -per; x < w + per; x += per) { const a = x - off; d += `M${a} 30V6H${a + hi}V30H${a + per}`; }
    wave.setAttribute('d', d);
  }
  if (mode === 'ana') { const v = Math.round(aval / 5 * 1023); bright = aval / 5; txt = `analogRead(A0) = ${v}`; meter.setAttribute('width', 220 * aval / 5); }
  if (mode === 'flow' || mode === 'usb') { bright = 1; txt = mode === 'flow' ? 'corriente: 5V → LED → GND' : 'código + energía desde la compu'; }
  if (mode === 'cpu') { const steps = Math.floor(t * 16000); bright = (Math.sin(t / 60) + 1) / 2; txt = `pasos ejecutados: ${steps.toLocaleString('es-MX')}`; }
  led.style.opacity = 0.25 + bright * 0.75;
  glow.style.opacity = bright;
  wire.style.strokeDashoffset = -(t / 18) % 40;
  wire.style.opacity = mode === 'cpu' ? 0.3 : 0.35 + bright * 0.65;
  volt.textContent = txt;
}

board.addEventListener('click', e => { const p = e.target.closest('[data-g]'); if (p && grupos[p.dataset.g]) select(p.dataset.g); });
$('#ard-legend').addEventListener('click', e => { const b = e.target.closest('button'); if (b) select(b.dataset.g); });
select('dig');
new IntersectionObserver(([en]) => {
  cancelAnimationFrame(timer); last = 0;
  if (en.isIntersecting && !reduce) timer = requestAnimationFrame(frame); else { frame(performance.now()); cancelAnimationFrame(timer); }
}).observe($('#arduino'));
