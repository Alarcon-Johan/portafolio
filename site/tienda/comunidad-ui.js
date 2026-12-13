import { comunidad as base } from './comunidad.js';
// Datos frescos de Instagram (los genera la publicación diaria); si no hay, usa comunidad.js.
let fresh = {};
try { const r = await fetch(new URL('./comunidad-data.json', import.meta.url)); if (r.ok) fresh = await r.json(); } catch {}
const c = { ...base, ...Object.fromEntries(Object.entries(fresh).filter(([, v]) => v != null && (!Array.isArray(v) || v.length))) };
const $ = s => document.getElementById(s);
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const ig = u => `<a href="https://www.instagram.com/${encodeURIComponent(u)}/" target="_blank" rel="noopener">@${esc(u)}</a>`;
$('com-sub').textContent = `${c.seguidores.toLocaleString('es-MX')} personas siguen el proyecto. Estos son los que más lo empujan (actualizado ${c.actualizado}).`;
const top = c.comentaristas.slice(0, 3), medal = ['#1', '#2', '#3'];
$('podium').innerHTML = top.length
  ? top.map((p, i) => `<li class="p${i + 1}"><span class="medal" aria-hidden="true">${medal[i]}</span>${ig(p.user)}<span class="n">${p.n} comentarios</span></li>`).join('')
  : '<li class="empty">Comenta en el próximo reel y sales aquí.</li>';
$('com-list').innerHTML = c.comentaristas.slice(3, 15).map(p => `<li>${ig(p.user)}<span class="n">${p.n}</span></li>`).join('');
$('contrib').innerHTML = c.contribuidores.length
  ? c.contribuidores.map(p => `<li>${ig(p.user)}<span class="n">${esc(p.aporte)}</span></li>`).join('')
  : '<li class="empty">Aquí sale tu nombre cuando aportes algo: un componente barato, una mejora o una foto de tu armado.</li>';

// Mini tarjeta del inicio: destacados + recién llegados rotando
$('mini-seg').textContent = c.seguidores.toLocaleString('es-MX');
$('mini-top').innerHTML = c.comentaristas.slice(0, 8).map((p, i) => `<li><span class="n">#${i + 1}</span> @${esc(p.user)}</li>`).join('');
const nuevos = c.nuevos || [];
const ul = $('mini-new');
ul.innerHTML = [...nuevos, ...nuevos.slice(0, 3)].map(u => `<li>+ @${esc(u)}</li>`).join('');
if (nuevos.length > 3 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let k = 0;
  setInterval(() => {
    k++;
    ul.style.transition = 'transform .5s ease';
    ul.style.transform = `translateY(${-k * 1.6}em)`;
    if (k === nuevos.length) setTimeout(() => { ul.style.transition = 'none'; ul.style.transform = 'translateY(0)'; k = 0; }, 520);
  }, 2200);
}

// Muro (Giscus): se carga solo cuando el muro aparece en pantalla.
const box = $('muro-box'), m = c.muro || {};
if (!m.repoId || !m.categoriaId) {
  box.innerHTML = '<p class="sub">El muro abre muy pronto. Mientras, mándame tus ideas por <a href="https://ig.me/m/johan_labs" target="_blank" rel="noopener">DM</a>.</p>';
} else {
  new IntersectionObserver(([en], obs) => {
    if (!en.isIntersecting) return;
    obs.disconnect();
    box.innerHTML = '';
    const sc = document.createElement('script');
    Object.entries({
      src: 'https://giscus.app/client.js', 'data-repo': m.repo, 'data-repo-id': m.repoId,
      'data-category': m.categoria, 'data-category-id': m.categoriaId, 'data-mapping': 'specific',
      'data-term': 'Muro de la comunidad', 'data-strict': '1', 'data-reactions-enabled': '1',
      'data-emit-metadata': '0', 'data-input-position': 'top', 'data-theme': 'transparent_dark',
      'data-lang': 'es', 'data-loading': 'lazy', crossorigin: 'anonymous', async: '',
    }).forEach(([k, v]) => sc.setAttribute(k, v));
    box.append(sc);
  }, { rootMargin: '400px' }).observe(box);
}
