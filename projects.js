import gsap from 'gsap';
import projectsData from './projects.json';
import { projectAssets } from './assets.js';
import { esc, reduced } from './fx.js';

const projects = [...projectsData].sort((a, b) => a.order - b.order);
const host = (u) => { try { return new URL(u, location.href).host; } catch { return ''; } };

/** Desktop browser + phone composition, built from the project's real screenshots. */
export function mockup(p, a) {
  if (a.showcase) return `<div class="scene sc"><div class="sc-par"><img src="${a.showcase}" alt="${esc(p.title)} shown on a laptop and a phone" loading="lazy" decoding="async" draggable="false"></div></div>`;
  const domain = p.liveUrl ? host(p.liveUrl) : 'local software project';
  const desk = a.desktop
    ? `<img src="${a.desktop}" alt="${esc(p.title)} on desktop" loading="lazy" decoding="async" draggable="false">`
    : `<div class="shot-ph"><b>${esc(p.title)}</b><span>${esc(domain)}</span><i class="sk"></i><i class="sk s2"></i><i class="sk s3"></i></div>`;
  const mob = a.mobile
    ? `<img src="${a.mobile}" alt="${esc(p.title)} on mobile" loading="lazy" decoding="async" draggable="false">`
    : `<div class="shot-ph sm"><b>${esc(p.title)}</b><i class="sk"></i><i class="sk s2"></i></div>`;
  return `<div class="scene">
    <div class="browser"><div class="b-bar"><i></i><i></i><i></i><span>${esc(domain)}</span></div><div class="b-screen">${desk}</div></div>
    <div class="phone"><div class="ph-notch"></div><div class="ph-screen">${mob}</div></div>
  </div>`;
}

function actions(p, { detail = false } = {}) {
  const out = [];
  if (!detail) out.push(`<button class="btn btn-gold" type="button" data-open="${p.slug}">View Details</button>`);
  if (p.liveUrl) out.push(`<a class="btn btn-ghost" href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">View Live Website</a>`);
  if (p.demoUrl) out.push(`<a class="btn btn-ghost" href="${p.demoUrl}" target="_blank" rel="noopener">View Demo</a>`);
  if (!p.liveUrl && !p.demoUrl) out.push(`<span class="btn btn-ghost is-disabled" aria-disabled="true">${esc(p.noLiveLabel || 'Coming Soon')}</span>`);
  if (p.githubUrl) out.push(`<a class="btn btn-ghost" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
  return out.join('');
}

const statusClass = (s) => (/live/i.test(s) ? 'live' : /soon/i.test(s) ? 'soon' : 'local');

function card(p, i) {
  const a = projectAssets(p.slug);
  return `<article class="p-card" data-slug="${p.slug}" aria-label="${esc(p.title)}">
    <div class="p-stage${a.showcase ? ' has-sc' : ''}">${mockup(p, a)}</div>
    <div class="p-body">
      <div class="p-meta"><span class="p-cat">${esc(p.category)}</span><span class="p-badge ${statusClass(p.status)}">${esc(p.status)}</span></div>
      <h3><span class="p-num">${String(i + 1).padStart(2, '0')}</span> ${esc(p.title)}</h3>
      <p>${esc(p.shortDescription)}</p>
      <ul class="chips sm">${p.techStack.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="p-actions">${actions(p)}</div>
    </div>
  </article>`;
}

/* ----------------------------- slider ----------------------------- */
export function mountProjects() {
  const track = document.getElementById('track');
  const dots = document.getElementById('dots');
  const count = document.getElementById('slider-count');
  track.innerHTML = projects.map(card).join('');
  dots.innerHTML = projects.map((p, i) => `<button type="button" role="tab" aria-label="Go to ${esc(p.title)}" data-i="${i}"></button>`).join('');
  const cards = [...track.children];
  const pad = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
  const goTo = (i) => {
    i = Math.max(0, Math.min(cards.length - 1, i));
    track.scrollTo({ left: cards[i].offsetLeft - pad(), behavior: reduced ? 'auto' : 'smooth' });
  };
  const current = () => {
    const mid = track.scrollLeft + track.clientWidth / 2; let best = 0, bd = 1e9;
    cards.forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  const update = () => {
    const i = current();
    count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
    dots.querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-selected', k === i); });
    cards.forEach((c, k) => c.classList.toggle('active', k === i));
  };
  let raf; track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
  document.getElementById('prev').onclick = () => goTo(current() - 1);
  document.getElementById('next').onclick = () => goTo(current() + 1);
  dots.onclick = (e) => { const b = e.target.closest('button'); if (b) goTo(+b.dataset.i); };
  track.addEventListener('keydown', (e) => {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { goTo(current() + 1); e.preventDefault(); }
    if (e.key === 'ArrowLeft') { goTo(current() - 1); e.preventDefault(); }
  });

  // mouse drag (touch uses native swipe + scroll-snap)
  let down = false, sx = 0, sl = 0, moved = 0;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button')) return; down = true; sx = e.clientX; sl = track.scrollLeft; moved = 0; track.classList.add('drag'); });
  addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('drag'); goTo(current()); });
  track.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);

  // 3D hover tilt
  if (!reduced && matchMedia('(hover:hover)').matches) {
    cards.forEach((c) => {
      const stage = c.querySelector('.p-stage'), scene = c.querySelector('.scene');
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        scene.style.setProperty('--px', (x * 2).toFixed(2)); scene.style.setProperty('--py', (y * 2).toFixed(2)); scene.style.setProperty('--ry', `${-8 + x * 16}deg`); scene.style.setProperty('--rx', `${4 - y * 12}deg`);
      });
      stage.addEventListener('pointerleave', () => { scene.style.removeProperty('--px'); scene.style.removeProperty('--py'); scene.style.removeProperty('--ry'); scene.style.removeProperty('--rx'); });
    });
  }

  track.addEventListener('click', (e) => {
    const b = e.target.closest('[data-open]'); if (b) { location.hash = `#projects/${b.dataset.open}`; return; }
    const st = e.target.closest('.p-stage'); if (st) location.hash = `#projects/${st.closest('.p-card').dataset.slug}`;
  });
  update();

  return {
    animateIn() {
      if (reduced) return;
      gsap.fromTo(cards, { y: 70, opacity: 0, rotateX: -10, transformPerspective: 900 }, { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: 'power3.out', stagger: 0.12, clearProps: 'transform,opacity' });
    },
    reset() { track.scrollLeft = 0; update(); }
  };
}

/* ----------------------------- detail dialog ----------------------------- */
const dlg = () => document.getElementById('project-dialog');
let lastFocus = null;

export function openProject(slug) {
  const p = projects.find((x) => x.slug === slug); if (!p) return;
  const a = projectAssets(slug); const d = dlg();
  const thumbs = a.gallery.length
    ? `<div class="pd-thumbs" role="group" aria-label="Project gallery"><button type="button" class="on" data-view="scene">Desktop + Mobile</button>${a.gallery.map((g, i) => `<button type="button" data-view="${i}"><img src="${g}" alt="${esc(p.title)} screenshot ${i + 1}" loading="lazy"></button>`).join('')}</div>`
    : '';
  d.innerHTML = `<div class="pd">
    <button class="pd-close" type="button" aria-label="Close project details">✕</button>
    <div class="pd-left"><div class="pd-viewer p-stage${a.showcase ? ' has-sc' : ''}">${mockup(p, a)}</div>${thumbs}</div>
    <div class="pd-right">
      <div class="p-meta"><span class="p-cat">${esc(p.category)}</span><span class="p-badge ${statusClass(p.status)}">${esc(p.status)}</span></div>
      <h2 id="pd-title">${esc(p.title)}</h2>
      <p class="pd-desc">${esc(p.description)}</p>
      <h4>Features</h4><ul class="pd-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      <h4>Technology</h4><ul class="chips">${p.techStack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="p-actions">${actions(p, { detail: true })}</div>
    </div></div>`;
  const viewer = d.querySelector('.pd-viewer'); const sceneHTML = viewer.innerHTML;
  d.querySelector('.pd-thumbs')?.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    d.querySelectorAll('.pd-thumbs button').forEach((x) => x.classList.toggle('on', x === b));
    if (b.dataset.view === 'scene') { viewer.classList.remove('shot'); viewer.innerHTML = sceneHTML; }
    else { viewer.classList.add('shot'); viewer.innerHTML = `<img class="pd-shot" src="${a.gallery[+b.dataset.view]}" alt="${esc(p.title)} gallery image ${+b.dataset.view + 1}">`; }
  });
  d.querySelector('.pd-close').onclick = closeProject;
  if (!d.open) { lastFocus = document.activeElement; d.showModal(); }
  document.documentElement.classList.add('modal-open');
  d.querySelector('.pd-close').focus();
}

export function closeProject({ silent = false } = {}) {
  const d = dlg(); if (d.open) d.close();
  document.documentElement.classList.remove('modal-open');
  lastFocus?.focus?.({ preventScroll: true });
  if (!silent && location.hash.startsWith('#projects/')) history.replaceState(null, '', '#projects');
}

export function initDialog() {
  const d = dlg();
  d.addEventListener('click', (e) => { if (e.target === d) closeProject(); });          // backdrop click
  d.addEventListener('cancel', (e) => { e.preventDefault(); closeProject(); });          // Esc
}
