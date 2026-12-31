import { projects } from './projects.js';
import { asciiPlayer, asciiIcon, scope, tilt, reveal } from './fx.js';
import { profile, dfntiveMedia, spanish, ui, services, process, experience, education, toolkit, moreProjects, approach, research } from './content.js';

let language = 0;
const translated = [];
const pick = values => values[language];
const element = (tag, parent, className) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  parent.append(node);
  return node;
};
function localize(node, values, attribute) {
  const update = () => {
    if (attribute) node.setAttribute(attribute, pick(values));
    else node.textContent = pick(values);
  };
  translated.push(update);
  update();
}
for (const node of document.querySelectorAll('[data-t]')) {
  localize(node, [node.innerText.trim(), spanish[node.dataset.t]]);
}
for (const node of document.querySelectorAll('[data-alt]')) {
  localize(node, [node.alt, spanish[node.dataset.alt]], 'alt');
}
document.querySelector('#language').addEventListener('click', event => {
  language = 1 - language;
  document.documentElement.lang = pick(['en','es']);
  document.title = pick(['Johan Martínez — Prototype Developer: Hardware & Software','Johan Martínez — Desarrollador de prototipos: hardware y software']);
  event.currentTarget.lang = pick(['es','en']);
  event.currentTarget.textContent = pick(['ES','EN']);
  event.currentTarget.setAttribute('aria-label', pick(['Español','English']));
  translated.forEach(update => update());
});
document.querySelector('#language').setAttribute('aria-label','Español');

function addViewer(parent, project) {
  const media = element('div', parent, 'media');
  const stage = element('div', media, 'stage');
  const poster = project.poster ? element('img', stage) : null;
  if (poster) {
    poster.src = new URL('./assets/' + project.poster, import.meta.url);
    poster.loading = parent.id === 'featured-viewer' ? 'eager' : 'lazy';
    poster.alt = '';
  }
  let ascii;
  if (project.ascii) {
    const pre = element('pre', stage, 'ascii');
    pre.setAttribute('aria-hidden', 'true');
    pre.dataset.reserve = 60;
    pre.addEventListener('asciiready', () => poster && poster.classList.add('behind'));
    ascii = asciiPlayer(pre, new URL('./ascii/' + project.ascii, import.meta.url), 12);
  }
  const canvas = element('canvas',stage);
  canvas.hidden = true;
  canvas.tabIndex = 0;
  localize(canvas, project.title, 'aria-label');
  const status = element('div', stage);
  status.setAttribute('role','status');
  status.hidden = true;
  const start = element('button', stage, 'primary');
  start.type = 'button';
  start.dataset.model = project.model;
  const controls = element('div', media, 'controls');
  controls.hidden = true;
  let viewer;
  let spinning = false;
  let frame = 0;
  let last = 0;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let manual = false;
  let visible = false;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(stage);
  media.addEventListener('pointerdown', event => { if (event.target !== start) manual = true; });
  media.addEventListener('keydown', () => { manual = true; });
  media.addEventListener('click', event => { if (event.target !== start) manual = true; });
  window.addEventListener('scroll', () => {
    if (!visible || !viewer || manual || spinning || motion.matches) return;
    const fraction = stage.getBoundingClientRect().top / innerHeight;
    viewer.view(.55 + Math.max(-1, Math.min(1, fraction)) * .24, .2);
  }, {passive:true});
  let state = 'load';
  const update = () => {
    start.textContent = pick(ui[state === 'error' ? 'retry' : state]);
    status.textContent = state === 'error' ? pick(ui.error) : state === 'loading' ? pick(ui.loading) : '';
  };
  translated.push(update);
  update();
  const actions = {front:()=>viewer.view(0,0),side:()=>viewer.view(Math.PI/2,0),left:()=>viewer.orbit(-.25,0),right:()=>viewer.orbit(.25,0),closer:()=>viewer.zoom(.82),farther:()=>viewer.zoom(1.22),reset:()=>viewer.reset()};
  for (const [key, action] of Object.entries(actions)) {
    const button = element('button', controls);
    button.type = 'button';
    if (key === 'closer' || key === 'farther') {
      button.textContent = key === 'closer' ? '+' : '−';
      localize(button, ui[key], 'aria-label');
    } else localize(button, ui[key]);
    button.addEventListener('click', action);
  }
  if (media.requestFullscreen && document.fullscreenEnabled) {
    const expand = element('button', controls);
    function updateSizeLabel() {
      expand.textContent = pick(document.fullscreenElement === media ? ui.collapse : ui.expand);
    }
    translated.push(updateSizeLabel);
    updateSizeLabel();
    document.addEventListener('fullscreenchange', updateSizeLabel);
    expand.addEventListener('click', async () => {
      if (document.fullscreenElement === media) await document.exitFullscreen();
      else await media.requestFullscreen();
    });
  }
  const spin = element('button', controls);
  spin.type = 'button';
  function syncSpin() {
    spin.textContent = pick(spinning ? ui.pause : ui.spin);
    spin.hidden = motion.matches;
  }
  translated.push(syncSpin);
  syncSpin();
  function stopSpin() {
    spinning = false;
    cancelAnimationFrame(frame);
    syncSpin();
  }
  function animate(now) {
    if (!last) last = now;
    viewer.orbit(Math.min(40, now - last) * .00045, 0);
    last = now;
    frame = requestAnimationFrame(animate);
  }
  spin.addEventListener('click', () => {
    if (spinning) {
      stopSpin();
      return;
    }
    spinning = true;
    last = 0;
    syncSpin();
    frame = requestAnimationFrame(animate);
  });
  canvas.addEventListener('pointerdown', stopSpin);
  canvas.addEventListener('keydown', stopSpin);
  controls.addEventListener('click', event => {
    if (event.target !== spin) stopSpin();
  });
  motion.addEventListener('change', stopSpin);
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && spinning) stopSpin();
  }).observe(media);
  localize(element('p', controls), ui.hint);

  start.addEventListener('click', async () => {
    start.disabled = true;
    state = 'loading';
    status.hidden = false;
    update();
    try {
      const { openViewer } = await import('./viewer.js');
      const url = new URL('./models/' + encodeURIComponent(project.model), import.meta.url);
      viewer = await openViewer(canvas, url, project.up);
      canvas.hidden = false;
      if (poster) poster.hidden = true;
      if (ascii) ascii.stop();
      controls.hidden = false;
      start.hidden = true;
      status.hidden = true;
      viewer.draw();
      canvas.focus({preventScroll:true});
    } catch (error) {
      console.error(error);
      state = 'error';
      status.hidden = false;
      start.disabled = false;
      update();
    }
  });
}

const gallery = projects.flatMap(project =>
  project.gallery.map(reference => ({...reference, project: project.title}))
);
const galleryDialog = document.querySelector('#cad-dialog');
const galleryImage = document.querySelector('#cad-image');
const galleryCaption = document.querySelector('#cad-caption');
let activeImage = 0;

function showGalleryImage(index) {
  activeImage = (index + gallery.length) % gallery.length;
  const reference = gallery[activeImage];
  galleryImage.src = new URL('./assets/' + reference.file, import.meta.url);
  galleryCaption.textContent = `${pick(reference.project)} · ${pick(reference.label)} (${activeImage + 1}/${gallery.length})`;
}

translated.push(() => {
  if (galleryDialog.open) showGalleryImage(activeImage);
});
document.querySelector('#cad-prev').addEventListener('click', () => showGalleryImage(activeImage - 1));
document.querySelector('#cad-next').addEventListener('click', () => showGalleryImage(activeImage + 1));
galleryDialog.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showGalleryImage(activeImage + (event.key === 'ArrowRight' ? 1 : -1));
});
galleryDialog.addEventListener('click', event => {
  if (event.target === galleryDialog) galleryDialog.close();
});

const featured = document.querySelector('#featured-viewer');
featured.replaceChildren();
addViewer(featured, projects.find(project => project.id === 'dfntive'));
document.querySelector('#project-list').replaceChildren();
for (const project of projects) {
  const card = element('article', document.querySelector('#project-list'), 'project');
  card.id = project.id;
  if (project.model) addViewer(card, project);
  else card.style.gridTemplateColumns = '1fr';
  const copy = element('div', card, 'project-copy');
  localize(element('p',copy,'label'), project.stage);
  localize(element('h3',copy), project.title);
  localize(element('h4',copy),ui.brief);
  localize(element('p',copy),project.brief);
  localize(element('h4',copy),ui.notes);
  project.details.forEach(detail => localize(element('p',copy),detail));
  const references = element('div',copy,'cad-gallery');
  for (const reference of project.gallery) {
    const trigger = element('button', references);
    trigger.type = 'button';
    trigger.addEventListener('click', () => {
      showGalleryImage(gallery.findIndex(image => image.file === reference.file));
      galleryDialog.showModal();
    });
    const thumbnail = element('img',trigger);
    thumbnail.src = new URL('./assets/' + reference.file, import.meta.url);
    thumbnail.loading = 'lazy';
    thumbnail.alt = '';
    localize(element('span',trigger),reference.label);
  }
  if (project.video) {
    const figure = element('figure',copy,'media-gallery');
    const caption = element('figcaption',figure);
    localize(caption,project.video.label);
    const video = element('video',figure);
    video.controls = true;
    video.preload = 'none';
    video.playsInline = true;
    video.poster = new URL('./assets/' + project.video.poster,import.meta.url);
    localize(video,project.video.label,'aria-label');
    const source = element('source',video);
    source.src = new URL('./assets/' + project.video.file,import.meta.url);
    source.type = 'video/webm';
  }
  if (project.id === 'dfntive' && (dfntiveMedia.image || dfntiveMedia.video)) {
    const gallery = element('div',copy,'media-gallery');
    localize(gallery,ui.media,'aria-label');
    if (dfntiveMedia.image) {
      const img = element('img',gallery);
      img.src = dfntiveMedia.image;
      img.loading = 'lazy';
      localize(img,project.title,'alt');
    }
    if (dfntiveMedia.video) {
      const video = element('video',gallery);
      video.src = dfntiveMedia.video;
      video.preload = 'none';
      video.controls = true;
    }
  }
}
const serviceList = document.querySelector('#service-list');
for (const service of services) {
  const card = element('article', serviceList, 'service');
  const icon = element('pre', card, 'service-icon');
  icon.setAttribute('aria-hidden', 'true');
  asciiIcon(icon, service.shape);
  localize(element('h3', card), service.title);
  localize(element('p', card), service.copy);
  const list = element('ul', card);
  for (const item of service.items) localize(element('li', list), item);
  const order = element('a', card, 'service-link');
  order.href = '#contact';
  localize(order, ui.order);
}
const processList = document.querySelector('#process-list');
for (const [title, copy] of process) {
  const step = element('li', processList, 'step');
  localize(element('h3', step), title);
  localize(element('p', step), copy);
}
const pair = value => typeof value === 'string' ? [value, value] : value;
const approachList = document.querySelector('#approach-list');
for (const [title, copy] of approach) {
  const entry = element('li', approachList);
  localize(element('strong', entry), title);
  localize(element('span', entry), copy);
}
const timeline = document.querySelector('#timeline');
for (const job of experience) {
  const item = element('li', timeline, 'job');
  const head = element('div', item, 'job-head');
  element('h3', head).textContent = job.org;
  localize(element('span', head, 'job-when'), job.when);
  localize(element('p', item, 'job-role'), job.role);
  const list = element('ul', item);
  for (const point of job.points) localize(element('li', list), point);
}
const educationList = document.querySelector('#education-list');
for (const [title, place] of education) {
  const entry = element('li', educationList);
  localize(element('strong', entry), title);
  localize(element('span', entry), place);
}
const toolkitNode = document.querySelector('#toolkit');
for (const [title, items] of toolkit) {
  const group = element('div', toolkitNode, 'tool-group');
  localize(element('h3', group), title);
  const chips = element('ul', group, 'chips');
  for (const item of items) localize(element('li', chips), pair(item));
}
const figures = document.querySelector('#research-figures');
for (const figure of research.figures) {
  gallery.push({ file: figure.file, label: figure.label, project: ['MP-Ultra', 'MP-Ultra'] });
  const trigger = element('button', figures, 'figure');
  trigger.type = 'button';
  trigger.addEventListener('click', () => {
    showGalleryImage(gallery.findIndex(entry => entry.file === figure.file));
    galleryDialog.showModal();
  });
  const img = element('img', trigger);
  img.src = new URL('./assets/' + figure.file, import.meta.url);
  img.loading = 'lazy';
  img.alt = '';
  localize(element('span', trigger), figure.label);
}
const researchPoints = document.querySelector('#research-points');
for (const [title, copy] of research.points) {
  const entry = element('li', researchPoints);
  localize(element('strong', entry), title);
  localize(element('span', entry), copy);
}
const moreList = document.querySelector('#more-list');
for (const project of moreProjects) {
  if (project.show === false) continue;
  const card = element('article', moreList, project.wide ? 'more-card wide' : 'more-card');
  card.id = project.id;
  localize(element('p', card, 'label'), project.stage);
  localize(element('h3', card), project.title);
  localize(element('p', card, 'more-copy'), project.copy);
  const chips = element('ul', card, 'chips');
  for (const tag of project.tags) localize(element('li', chips), pair(tag));
  if (project.images) {
    const shots = element('div', card, 'cad-gallery shots');
    for (const image of project.images) {
      gallery.push({ file: image.file, label: image.label, project: project.title });
      const trigger = element('button', shots);
      trigger.type = 'button';
      trigger.addEventListener('click', () => {
        showGalleryImage(gallery.findIndex(entry => entry.file === image.file));
        galleryDialog.showModal();
      });
      const thumb = element('img', trigger);
      thumb.src = new URL('./assets/' + image.file, import.meta.url);
      thumb.loading = 'lazy';
      thumb.alt = '';
      localize(element('span', trigger), image.label);
    }
  }
  if (project.link) {
    const link = element('a', card, 'service-link');
    link.href = project.link[0];
    localize(link, project.link.slice(1));
  }
}
const contact = document.querySelector('#contact-links');
const contactMethods = [
  [['WhatsApp','WhatsApp'], profile.whatsapp && 'https://wa.me/' + profile.whatsapp],
  [ui.email, profile.email && 'mailto:' + profile.email],
  [['LinkedIn','LinkedIn'], profile.linkedin],
  [['GitHub','GitHub'], profile.github]
];
for (const [label,href] of contactMethods) {
  if (!href) continue;
  const link = element('a',contact,contact.children.length ? 'secondary' : 'primary');
  if (href.startsWith('http')) { link.target = '_blank'; link.rel = 'noopener'; }
  link.href = href;
  localize(link,label);
}


// Motion layer
const signal = document.querySelector('.hero-figure figcaption pre');
if (signal) scope(signal);
const portraitPre = document.querySelector('#intro-ascii');
const introVideo = document.querySelector('.intro-video video');
const introPlay = document.querySelector('#intro-play');
if (portraitPre && introVideo && introPlay) {
  const player = asciiPlayer(portraitPre, new URL('./ascii/johan.json', import.meta.url), 10);
  localize(introPlay.querySelector('span'), ui.playIntro);
  introPlay.addEventListener('click', () => {
    player.stop();
    introPlay.hidden = true;
    introVideo.hidden = false;
    introVideo.play().catch(() => {});
  });
}
tilt(document.querySelectorAll('.hero-figure, .service, .project .media, .callout, .step, .intro-video, .more-card, .job, .tool-group'));
reveal(document.querySelectorAll('.service, .project, .step, .callout, .intro-video, .about-copy, .contact, .section-lede, .more-card, .job, .tool-group, .education, .research-points li'), '.label, h2, h3');
reveal(document.querySelectorAll('main > section > h2, main > section > .label'), 'h2, .label');
