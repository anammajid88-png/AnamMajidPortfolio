import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource-variable/manrope/index.css';
import './styles.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile, socials, skills, experience, education, training, volunteering, certifications, achievements } from './profile.js';
import { icons } from './icons.js';
import { esc, reduced, revealChars, initScrollAnimations, initVideos } from './fx.js';
import { mountProjects, openProject, closeProject, initDialog } from './projects.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
$('#year').textContent = new Date().getFullYear();

/* ---------------------------------------------------------------- content */
function renderContent() {
  $('#about-copy').innerHTML = profile.about.map((t, i) => `<p class="rv" style="--d:${i * 90}ms">${esc(t)}</p>`).join('');
  $('#areas').innerHTML = profile.areas.map((a) => `<li>${esc(a)}</li>`).join('');
  $('#stats').innerHTML = profile.stats.map((s) => `<li class="rv"><b data-count="${s.value}">0</b><span>${esc(s.label)}</span></li>`).join('');

  $('#skill-grid').innerHTML = skills.map((s, i) => `
    <article class="skill rv" style="--d:${i * 70}ms">
      <span class="skill-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(s.title)}</h3>
      <ul class="chips">${s.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </article>`).join('');

  const entry = (e) => `<li class="tl-item rv"><span class="tl-dot" aria-hidden="true"></span>
      ${e.period ? `<time>${esc(e.period)}</time>` : ''}<h4>${esc(e.title)}</h4><p class="tl-org">${esc(e.org)}</p>${e.text ? `<p>${esc(e.text)}</p>` : ''}</li>`;
  const block = (title, list) => (list.length ? `<div class="tl-block glass"><h3>${title}</h3><ul class="timeline">${list.map(entry).join('')}</ul></div>` : '');
  $('#exp-grid').innerHTML = block('Professional Experience', experience)
    + `<div class="tl-col">${block('Education', education)}${block('Training', training)}${block('Volunteering', volunteering)}</div>`;

  const certs = certifications.length ? `<div class="glass cert-box rv"><h3>Certifications</h3>${certifications.map((c) => `<div class="cert"><span class="cert-ico" aria-hidden="true">✦</span><div><h4>${esc(c.title)}</h4><p>${esc(c.org)}</p>${c.period ? `<time>${esc(c.period)}</time>` : ''}</div></div>`).join('')}</div>` : '';
  const ach = achievements.length ? `<div class="glass cert-box rv"><h3>Achievements</h3>${achievements.map((a, i) => `<div class="cert"><span class="cert-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><div><h4>${esc(a.title)}</h4><p>${esc(a.text)}</p></div></div>`).join('')}</div>` : '';
  $('#cert-grid').innerHTML = certs + ach;

  $('#contact-grid').innerHTML = socials.map((s, i) => {
    const ext = s.url.startsWith('http');
    return `<a class="social rv" style="--d:${i * 60}ms" href="${s.url}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${esc(s.label)}: ${esc(s.handle)}">
      <span class="social-ico">${icons[s.key]}</span><span class="social-txt"><b>${esc(s.label)}</b><small>${esc(s.handle)}</small></span><span class="social-go" aria-hidden="true">↗</span></a>`;
  }).join('');

  // Floating WhatsApp button (side of every page)
  const wa = socials.find((s) => s.key === 'whatsapp');
  const waBtn = document.createElement('a');
  waBtn.className = 'wa-float'; waBtn.target = '_blank'; waBtn.rel = 'noopener noreferrer';
  waBtn.href = `${wa.url}?text=${encodeURIComponent('Hello Anam, I saw your portfolio and would like to talk.')}`;
  waBtn.setAttribute('aria-label', 'Chat with Anam on WhatsApp');
  waBtn.innerHTML = `${icons.whatsapp}<span>WhatsApp me</span>`;
  document.body.append(waBtn);

  // CV buttons — only a real, supplied PDF is ever linked
  $$('[data-cv]').forEach((a) => {
    if (profile.cv.file) {
      a.href = profile.cv.file;
      if (a.dataset.cv === 'download') a.setAttribute('download', profile.cv.downloadName);
      else { a.target = '_blank'; a.rel = 'noopener'; }
    } else {
      const s = document.createElement('span');
      s.className = a.className + ' is-disabled'; s.setAttribute('aria-disabled', 'true');
      s.textContent = a.dataset.cv === 'download' ? 'CV Coming Soon' : 'CV Coming Soon';
      a.replaceWith(s);
    }
  });
}

/* ---------------------------------------------------------------- nav + router */
const nav = $('#nav'), burger = $('.burger'), links = $('#nav-links');
function setMenu(open) { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
burger.onclick = () => setMenu(!links.classList.contains('open'));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

let currentView = 'home';
const projectsUI = mountProjects();
initDialog();

function setActive(id) {
  $$('.nav-links a').forEach((a) => { const on = a.getAttribute('href') === `#${id}`; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}

function showView(v) {
  if (v === currentView) return false;
  currentView = v; document.body.dataset.view = v;
  $('#view-home').hidden = v !== 'home'; $('#view-projects').hidden = v !== 'projects';
  scrollTo({ top: 0, behavior: 'instant' });
  if (v === 'projects') { projectsUI.reset(); projectsUI.animateIn(); revealChars($('#proj-h'), { delay: 0.1 }); }
  requestAnimationFrame(() => ScrollTrigger.refresh());
  return true;
}

function route() {
  const hash = decodeURIComponent(location.hash || '#home').slice(1);
  setMenu(false);
  if (hash === 'projects' || hash.startsWith('projects/')) {
    showView('projects'); setActive('projects');
    if (hash.startsWith('projects/')) openProject(hash.split('/')[1]); else closeProject({ silent: true });
    return;
  }
  closeProject({ silent: true });
  const switched = showView('home');
  const id = $(`#${CSS.escape(hash)}`) ? hash : 'home';
  const el = $(`#${id}`);
  const go = () => { if (id === 'home') scrollTo({ top: 0, behavior: switched ? 'instant' : 'smooth' }); else el.scrollIntoView({ behavior: switched ? 'instant' : 'smooth' }); };
  switched ? requestAnimationFrame(go) : go();
  setActive(id);
}
addEventListener('hashchange', route);
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute('href'); if (h === location.hash || (h === '#home' && !location.hash)) { e.preventDefault(); route(); }
});

// active link while scrolling the home view
const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && currentView === 'home') setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
['home', 'about', 'skills', 'experience', 'certifications', 'contact'].forEach((id) => spy.observe($(`#${id}`)));
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 30), { passive: true });

/* ---------------------------------------------------------------- hero */
function roleRotator() {
  const el = $('#role'), roles = profile.roles; let i = 0;
  if (reduced) return;
  setInterval(() => {
    if (document.hidden || currentView !== 'home') return;
    gsap.to(el, { yPercent: -70, opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: () => {
      i = (i + 1) % roles.length; el.textContent = roles[i];
      gsap.fromTo(el, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
    } });
  }, 2600);
}

let heroPlayed = false;
function heroEntrance() {
  if (heroPlayed) return; heroPlayed = true;
  revealChars($('#hero-title'), { delay: 0.1 });
  if (!reduced) gsap.fromTo('.hero-in', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.25 });
}

/* ---------------------------------------------------------------- intro */
function unlockSite() {
  document.body.classList.remove('is-intro');
  $('#main').removeAttribute('inert'); nav.removeAttribute('inert');
  try { sessionStorage.setItem('introSeen', '1'); } catch {}
  heroEntrance();
  import('./hero3d.js').then(({ initHero3D }) => initHero3D($('#hero-canvas'), { reduced })).catch(() => {});
}

async function runIntro() {
  const intro = $('#intro');
  const skipBtn = $('.intro-skip', intro), cta = $('.intro-cta', intro), nameEl = $('.intro-name', intro), roleEl = $('.intro-role', intro);
  $('#main').setAttribute('inert', ''); nav.setAttribute('inert', '');

  let seen = false; try { seen = sessionStorage.getItem('introSeen') === '1'; } catch {}
  const deepLink = location.hash && location.hash !== '#home';
  if ((seen || deepLink) && !/[?&]intro/.test(location.search)) { intro.remove(); unlockSite(); return; }

  gsap.set([roleEl, cta], { opacity: 0, y: 20, pointerEvents: 'none' });
  const chars = (() => { const t = nameEl.textContent; nameEl.textContent = ''; return [...t].map((c) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; s.setAttribute('aria-hidden', 'true'); nameEl.append(s); return s; }); })();
  gsap.set(chars, { opacity: 0, yPercent: 100 });

  let ctl = null, finished = false;
  const finish = async (fast) => {
    if (finished) return; finished = true;
    gsap.to([skipBtn, nameEl, roleEl, cta], { opacity: 0, duration: fast ? 0.2 : 0.5 });
    if (ctl && !reduced) await ctl.exit(fast);
    await gsap.to(intro, { opacity: 0, duration: fast ? 0.25 : 0.6, ease: 'power2.out' });
    ctl?.dispose(); intro.remove(); unlockSite();
  };
  const showUI = () => {
    gsap.to(chars, { opacity: 1, yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.05 });
    gsap.to([roleEl, cta], { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15, delay: 0.5, pointerEvents: 'auto' });
  };
  const ready = () => { cta.disabled = false; };
  cta.onclick = () => finish(false);
  skipBtn.onclick = () => finish(true);
  addEventListener('keydown', function esc(e) { if (e.key === 'Escape' && !finished) { finish(true); removeEventListener('keydown', esc); } });
  cta.focus({ preventScroll: true });

  try {
    const { createIntro } = await import('./intro.js');
    if (finished) return;
    ctl = await createIntro({ canvas: $('#intro-canvas'), reduced });
    if (finished) { ctl.dispose(); return; }
    ctl.play({ onSpin: showUI, onDone: ready });
  } catch (err) {
    console.warn('3D intro unavailable, using static fallback.', err);
    $('#intro-canvas').remove(); $('.intro-fallback').hidden = false; showUI();
  }
}

/* ---------------------------------------------------------------- boot */
renderContent();
initScrollAnimations();
initVideos();
roleRotator();
setActive('home');
runIntro().then(() => { if (location.hash && location.hash !== '#home') route(); });

/* ---------------------------------------------------------------- introduction video */
(() => {
  const ID = 'TF82oeqlQmI', dlg = $('#vid-dialog'), frame = $('#vid-frame'), btn = $('#intro-video-btn');
  if (!dlg || !btn) return;
  const close = () => { frame.innerHTML = ''; if (dlg.open) dlg.close(); };
  btn.addEventListener('click', () => {
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&playsinline=1" title="Anam Majid — introduction" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
      <a class="vid-yt" href="https://youtu.be/${ID}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a>`;
    dlg.showModal();
  });
  dlg.querySelector('.vid-close').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => { frame.innerHTML = ''; });
})();
