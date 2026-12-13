import { comunidad as c } from './comunidad.js';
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
