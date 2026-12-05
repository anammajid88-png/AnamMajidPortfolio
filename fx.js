import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Wraps text in word > char spans so each letter can animate (no paid GSAP plugin). */
export function splitText(el) {
  if (el.dataset.splitDone) return el.querySelectorAll('.ch');
  const text = el.textContent; el.setAttribute('aria-label', text); el.textContent = '';
  text.split(' ').forEach((word, wi, arr) => {
    const w = document.createElement('span'); w.className = 'wd'; w.setAttribute('aria-hidden', 'true');
    [...word].forEach((c) => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; w.append(s); });
    el.append(w); if (wi < arr.length - 1) el.append(' ');
  });
  el.dataset.splitDone = '1'; el.style.visibility = 'visible';
  return el.querySelectorAll('.ch');
}

export function revealChars(el, vars = {}) {
  const chars = splitText(el);
  if (reduced) return;
  gsap.fromTo(chars, { yPercent: 110, opacity: 0, rotate: 4 }, { yPercent: 0, opacity: 1, rotate: 0, duration: 0.9, ease: 'power4.out', stagger: 0.022, ...vars });
}

/** Scroll-triggered heading + reveal animations for the home view. */
export function initScrollAnimations() {
  document.querySelectorAll('#view-home [data-split]:not(#hero-title)').forEach((h) => {
    if (reduced) { splitText(h); return; }
    ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, onEnter: () => revealChars(h) });
    h.style.visibility = 'hidden';
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));
  window.__rvObserver = io;

  // Parallax drift on the background videos (kept subtle for performance)
  if (!reduced) document.querySelectorAll('#view-home section .bg-video:not(.dim)').forEach((v) => {
    gsap.to(v, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: v.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Animated statistics (verified numbers only)
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    if (reduced) { el.textContent = end; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)) }) });
  });
}

/** Muted / looping / lazy video backgrounds with slow cinematic playback. */
export function initVideos() {
  const vids = [...document.querySelectorAll('video[data-src]')];
  const saveData = navigator.connection?.saveData;
  const slow = (v) => { v.playbackRate = 0.8; };
  const start = (v) => {
    if (!v.getAttribute('src')) { v.src = v.dataset.src; v.load(); }
    v.muted = true; slow(v);
    v.play().then(() => slow(v)).catch(() => {});
  };
  if (reduced || saveData) { vids.forEach((v) => v.removeAttribute('autoplay')); return; }   // posters remain as static fallback
  vids.forEach((v) => { v.addEventListener('loadedmetadata', () => slow(v)); v.addEventListener('error', () => v.classList.add('failed')); });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target;
    if (e.isIntersecting) start(v); else v.pause();
  }), { rootMargin: '150px' });
  vids.forEach((v) => io.observe(v));
  document.addEventListener('visibilitychange', () => { if (document.hidden) vids.forEach((v) => v.pause()); });
}
