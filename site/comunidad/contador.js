// Contador privado de clics en "¡Quiero formar parte!".
// No guarda nada de la persona: solo suma 1 a un número (Abacus, gratis, sin cookies).
// Para verlo: abre la página con ?admin al final  →  /comunidad/?admin
const API = 'https://abacus.jasoncameron.dev';
const NS = 'johanlabs-comunidad';
const KEYS = { visitas: 'visitas', clics: 'quiero-formar-parte' };

const admin = new URLSearchParams(location.search).has('admin');
// Solo cuenta en la página real (no en vistas previas ni cuando tú entras con ?admin).
const real = location.hostname === 'alarcon-johan.github.io' && !admin;

const hit = key => fetch(`${API}/hit/${NS}/${key}`, { keepalive: true, mode: 'cors' }).catch(() => {});

if (real) {
  hit(KEYS.visitas);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-club-pay]')) hit(KEYS.clics);
  });
}

if (admin) {
  const box = document.createElement('aside');
  box.className = 'admin-stats';
  box.innerHTML = '<b>Solo tú ves esto</b><span>Cargando…</span>';
  document.body.appendChild(box);
  const get = key => fetch(`${API}/get/${NS}/${key}`).then(r => (r.ok ? r.json() : { value: 0 })).then(d => d.value || 0).catch(() => null);
  Promise.all([get(KEYS.visitas), get(KEYS.clics)]).then(([v, c]) => {
    if (v === null || c === null) { box.querySelector('span').textContent = 'No se pudo leer el contador.'; return; }
    const pct = v ? ((c / v) * 100).toFixed(1) : '0';
    box.querySelector('span').innerHTML = `Visitas: <b>${v}</b><br>Clics en "¡Quiero formar parte!": <b>${c}</b><br>${pct}% de las visitas dieron clic`;
  });
}
