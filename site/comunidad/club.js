// Sección "Fundadores del Futuro" al inicio de /comunidad/.
// Para poner el video: sube el mp4 a site/comunidad/ y escribe su nombre en `video`
// (ej. 'club-intro.mp4'), o pega el id de YouTube en `youtube` (ej. 'dQw4w9WgXcQ').
export const club = {
  video: 'club-intro.mp4',
  youtube: '',
  poster: 'club-intro.jpg',
  checkout: 'https://pay.hotmart.com/P108968336X',
  precio: '≈ 230 MXN al mes',
};

const box = document.getElementById('club-video');
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
if (box) {
  if (club.youtube) {
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(club.youtube)}?rel=0" title="Qué es Fundadores del Futuro" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  } else if (club.video) {
    box.innerHTML = `<video controls playsinline preload="metadata"${club.poster ? ` poster="./${esc(club.poster)}"` : ''} src="./${esc(club.video)}"></video>`;
  } else {
    box.classList.add('soon');
    box.innerHTML = `<span class="club-play" aria-hidden="true">▶</span><p>Video de presentación<br><b>muy pronto</b></p>`;
  }
}
for (const a of document.querySelectorAll('[data-club-pay]')) a.href = club.checkout;
const precio = document.getElementById('club-precio');
if (precio) precio.textContent = club.precio;
