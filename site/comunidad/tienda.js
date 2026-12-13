import { productos, kits, plano } from './productos.js';
import { asciiPlayer } from '../fx.js';

const icons = {
  uno:     ['┌──────────┐', '│▪▪▪▪▪▪▪▪ ▣│', '│  ┌──┐    │', '│  │AT│ ◎  │', '│  └──┘    │', '└──────────┘'],
  nano:    ['┌────────┐', '│▪▪▪▪▪▪▪▪│', '│▣ [AT] ▭│', '│▪▪▪▪▪▪▪▪│', '└────────┘'],
  esp32:   ['┌─╥╥╥╥─┐', '│ ESP32 │', '│ ((·)) │', '│▪▪▪▪▪▪▪│', '└───────┘'],
  servo:   ['    ═╤═   ', '  ┌──┴──┐ ', '──┤ ◉   ├─', '  └─────┘ ', '   ▔▔▔▔▔  '],
  driver:  ['┌──────────────┐', '│▫▫▫▫▫▫▫▫▫▫▫▫▫▫│', '│  PCA9685  ⏚  │', '└──────────────┘'],
  power:   ['  ┌───┐  ', '  │5V │══╗', '  │3A │  ║', '  └╥─╥┘  ◘', '   ╨ ╨    '],
  battery: ['┌─┬─┬─┬─┐', '│+│-│+│-│', '│ │ │ │ │', '└─┴─┴─┴─┘'],
  proto:   ['┌───────────┐', '│· · · · · ·│', '│· ·╭─╮· · ·│', '│· · · ·╰─╮·│', '└───────────┘'],
  pot:     ['   ╭─╮   ', '  ╭┤↻├╮  ', '  ╰───╯  ', '   ┃┃┃   '],
  button:  ['  ┌───┐  ', ' ╭┤ ● ├╮ ', ' ╰─┬─┬─╯ ', '   ┃ ┃   '],
  flex:    ['          ╭', '        ╭─╯', '  ╭─────╯  ', '══╯        '],
  meter:   ['┌───────┐', '│ 4.98V │', '│  (◎)  │', '│ ●   ● │', '└─┬───┬─┘'],
  glue:    ['  ╭─────╮', '══╡     ╞▶', '  ╰──┬──╯', '     ┃   '],
  res:     ['  ═╡▌▐▌╞═  ', '  ═╡▌▐▌╞═  ', '  ═╡▌▐▌╞═  '],
  cap:     ['  ╭───╮  ', '  │ ▐ │  ', '  │ + │  ', '  ╰┬─┬╯  ', '   ┃ ┃   '],
  emg:     ['   ╭─╮╭╮   ', '─╮╭╯ ╰╯╰╮╭─', ' ╰╯      ╰╯ ', '  ● ● ●    '],
  thread:  ['  ╭───╮  ', ' ( ═══ )~~~', '  ╰───╯  '],
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = Object.fromEntries(productos.map(p => [p.id, p]));
const buy = (p, label = '¡Lo quiero!') =>
  `<a class="btn solid buy" href="${esc(p.link)}" target="_blank" rel="sponsored nofollow noopener">${label} <span aria-hidden="true">↗</span></a>`;

// ?admin en la URL muestra qué links siguen siendo temporales (solo para ti).
const admin = new URLSearchParams(location.search).has('admin');
const wide = matchMedia('(min-width: 761px)').matches;

// ---------- Product grid + filters ----------
const grid = document.getElementById('grid');
const filters = document.querySelector('.filters');
const cats = ['Todo', ...new Set(productos.map(p => p.categoria))];
filters.innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c.toLowerCase())}</button>`).join('');

grid.innerHTML = productos.map(p => `
  <article class="card" id="${esc(p.id)}" data-cat="${esc(p.categoria)}">
    <pre class="icon" aria-hidden="true">${esc((icons[p.icono] || icons.proto).join('\n'))}</pre>
    <p class="cat">${esc(p.categoria)}${p.pendiente && admin ? ' · <span class="tmp" title="Link de búsqueda temporal">link temporal</span>' : ''}</p>
    <h3>${esc(p.nombre)}</h3>
    <p class="what">${esc(p.que)}</p>
    <details class="more"${wide ? ' open' : ''}><summary>por qué la uso</summary>
      <dl>
        <dt>por qué la uso</dt><dd>${esc(p.porque)}</dd>
        ${p.tip ? `<dt>tip</dt><dd>${esc(p.tip)}</dd>` : ''}
      </dl>
    </details>
    ${p.comunidad ? `<p class="community">¿Encontraste uno barato que sirva? <a href="https://ig.me/m/johan_labs" target="_blank" rel="noopener">Mándamelo por DM</a> y lo ponemos aquí con tu nombre.</p>` : ''}
    ${buy(p)}
  </article>`).join('');

// En celular: solo 6 piezas al inicio, con botón para ver todas.
const moreBtn = document.getElementById('more-btn');
const narrow = matchMedia('(max-width: 760px)').matches;
let showAll = !narrow;
const applyLimit = () => {
  let n = 0;
  grid.querySelectorAll('.card').forEach(c => {
    if (c.dataset.filtered === '1') { c.hidden = true; return; }
    n++; c.hidden = !showAll && n > 6;
  });
  moreBtn.hidden = showAll || n <= 6;
  moreBtn.textContent = `Ver todas las piezas (${n})`;
};
moreBtn.addEventListener('click', () => { showAll = true; applyLimit(); });

filters.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const cat = b.dataset.cat;
  grid.querySelectorAll('.card').forEach(c => { c.dataset.filtered = cat !== 'Todo' && c.dataset.cat !== cat ? '1' : ''; });
  applyLimit();
});

applyLimit();
// Si alguien llega a una pieza por link (#servo-mg995), muéstrala aunque esté oculta.
const reveal = () => { const t = location.hash && document.getElementById(location.hash.slice(1)); if (t && t.classList.contains('card') && t.hidden) { showAll = true; applyLimit(); t.scrollIntoView(); } };
addEventListener('hashchange', reveal); reveal();

// ---------- Barra inferior: marca la sección visible ----------
const tabs = [...document.querySelectorAll('.tabbar a')];
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) tabs.forEach(a => a.classList.toggle('on', a.dataset.s === en.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
tabs.forEach(a => { const sec = document.getElementById(a.dataset.s); if (sec) io.observe(sec); });

// ---------- Kits ----------
const kitList = document.getElementById('kit-list');
kitList.innerHTML = kits.map(k => {
  const items = k.items.map(id => byId[id]).filter(Boolean);
  return `
  <article class="kit${k.listo ? '' : ' soon'}" id="kit-${esc(k.id)}">
    <header>
      <p class="prompt">${esc(k.pieza)}</p>
      <h3>${esc(k.nombre)}</h3>
      <p class="sub">${esc(k.descripcion)}</p>
    </header>
    ${k.listo ? `
    <ol class="checklist">
      ${items.map(p => `<li><span class="box" aria-hidden="true">[ ]</span><a href="#${esc(p.id)}" class="name">${esc(p.nombre)}</a>${buy(p)}</li>`).join('')}
      ${(k.opcionales || []).map(id => byId[id]).filter(Boolean).map(p => `<li class="opt"><span class="box" aria-hidden="true">[?]</span><a href="#${esc(p.id)}" class="name">${esc(p.nombre)} <span class="dim">opcional</span></a>${buy(p)}</li>`).join('')}
      ${k.extra.map(x => `<li class="home"><span class="box" aria-hidden="true">[✓]</span><span class="name">${esc(x)}</span><span class="dim">de casa</span></li>`).join('')}
    </ol>
    <button type="button" class="btn copy" data-kit="${esc(k.id)}">Copiar lista</button>` :
    `<p class="soon-tag">&gt; próximamente<span class="cursor">_</span></p>`}
  </article>`;
}).join('');

kitList.addEventListener('click', async e => {
  const b = e.target.closest('.copy');
  if (!b) return;
  const k = kits.find(x => x.id === b.dataset.kit);
  const lines = [`${k.nombre} — johan_labs`, ...k.items.map(id => byId[id]).filter(Boolean).map(p => `[ ] ${p.nombre}: ${p.link}`), ...(k.opcionales || []).map(id => byId[id]).filter(Boolean).map(p => `[ ] (opcional) ${p.nombre}: ${p.link}`), ...k.extra.map(x => `[ ] ${x}`)];
  try { await navigator.clipboard.writeText(lines.join('\n')); b.textContent = 'Copiada ✓'; }
  catch { b.textContent = 'No se pudo copiar'; }
  setTimeout(() => { b.textContent = 'Copiar lista'; }, 2000);
});

// ---------- Plano interactivo ----------
const map = document.getElementById('hand-map');
const info = document.getElementById('plano-info');
const showZone = zona => {
  const z = plano.find(x => x.zona === zona);
  if (!z) return;
  map.querySelectorAll('.zone').forEach(g => g.classList.toggle('on', g.dataset.zona === zona));
  const items = z.items.map(id => byId[id]).filter(Boolean);
  info.innerHTML = `<p class="prompt">&gt; ${esc(z.zona)}</p><h3>${esc(z.titulo)}</h3><p class="sub">${esc(z.texto)}</p>
    <ul class="plano-items">${items.map(p => `<li><a href="#${esc(p.id)}" class="name">${esc(p.nombre)}</a>${buy(p)}</li>`).join('')}</ul>`;
};
map.addEventListener('click', e => { const g = e.target.closest('.zone'); if (g) showZone(g.dataset.zona); });
map.addEventListener('keydown', e => { const g = e.target.closest('.zone'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showZone(g.dataset.zona); } });
showZone('tendon');

// ---------- Hero ASCII hand (same turntable as the portfolio) ----------
asciiPlayer(document.getElementById('hand'), new URL('../ascii/dfntive.json', import.meta.url).href, 12);
