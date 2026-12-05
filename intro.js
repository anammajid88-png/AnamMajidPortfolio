import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';

const CW = 768, CH = 1216;            // texture size (px)
const CARD_W = 2.4, CARD_H = 3.8, THICK = 0.045;
const GOLD = '#D6B56D';
const BODY = "'Manrope Variable', system-ui, sans-serif";
const DISPLAY = "'Cormorant Garamond', Georgia, serif";

/* ------------------------------------------------------------------ */
/*  Canvas textures for the ID card                                    */
/* ------------------------------------------------------------------ */
function rng(seed) { return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296); }

function spaced(g, text, x, y, sp, align = 'center') {
  const widths = [...text].map((c) => g.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + sp * (text.length - 1);
  let cx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
  const prev = g.textAlign; g.textAlign = 'left';
  [...text].forEach((c, i) => { g.fillText(c, cx, y); cx += widths[i] + sp; });
  g.textAlign = prev;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

function circuits(g, seed, alpha) {
  const r = rng(seed);
  g.strokeStyle = `rgba(214,181,109,${alpha})`; g.fillStyle = `rgba(214,181,109,${alpha * 1.6})`; g.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    let x = Math.floor(r() * 24) * 32, y = Math.floor(r() * 38) * 32;
    g.beginPath(); g.moveTo(x, y);
    const steps = 2 + Math.floor(r() * 3);
    for (let s = 0; s < steps; s++) {
      const len = (1 + Math.floor(r() * 4)) * 32;
      if (r() > 0.5) x += (r() > 0.5 ? 1 : -1) * len; else y += (r() > 0.5 ? 1 : -1) * len;
      g.lineTo(x, y);
      if (r() > 0.6) { x += 32; y += 32; g.lineTo(x, y); }
    }
    g.stroke(); g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill();
  }
}

function frame(g) {
  g.strokeStyle = 'rgba(214,181,109,.95)'; g.lineWidth = 3; roundRect(g, 16, 16, CW - 32, CH - 32, 40); g.stroke();
  g.strokeStyle = 'rgba(214,181,109,.32)'; g.lineWidth = 1.5; roundRect(g, 30, 30, CW - 60, CH - 60, 30); g.stroke();
}

function drawFront(img) {
  const c = document.createElement('canvas'); c.width = CW; c.height = CH;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, CW, CH);
  bg.addColorStop(0, '#0b6b52'); bg.addColorStop(0.5, '#064E3B'); bg.addColorStop(1, '#022C22');
  g.fillStyle = bg; g.fillRect(0, 0, CW, CH);
  const sheen = g.createLinearGradient(0, 0, CW, CH * 0.55);
  sheen.addColorStop(0, 'rgba(255,255,255,.12)'); sheen.addColorStop(0.55, 'rgba(255,255,255,0)');
  g.fillStyle = sheen; g.fillRect(0, 0, CW, CH);
  circuits(g, 7, 0.1);
  frame(g);

  g.fillStyle = GOLD; g.font = `600 26px ${BODY}`; g.textBaseline = 'alphabetic';
  spaced(g, 'IDENTITY CARD', CW / 2, 96, 9);
  g.font = `600 17px ${BODY}`; g.fillStyle = 'rgba(214,181,109,.8)';
  spaced(g, 'ANAM AI STUDIO', CW - 66, 150, 4, 'right');

  // chip
  const chip = g.createLinearGradient(66, 118, 136, 172);
  chip.addColorStop(0, '#f2dfae'); chip.addColorStop(1, '#b8914a');
  g.fillStyle = chip; roundRect(g, 66, 118, 70, 54, 9); g.fill();
  g.strokeStyle = 'rgba(2,44,34,.55)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(66, 145); g.lineTo(136, 145); g.moveTo(101, 118); g.lineTo(101, 172); g.stroke();

  // portrait
  const cx = CW / 2, cy = 440, r = 188;
  g.save(); g.beginPath(); g.arc(cx, cy, r + 22, 0, Math.PI * 2);
  const ring = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  ring.addColorStop(0, '#f3e0b0'); ring.addColorStop(0.5, '#c9a35a'); ring.addColorStop(1, '#f3e0b0');
  g.fillStyle = ring; g.fill(); g.restore();
  g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#fff'; g.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (img) { const k = img.width / 1254; g.drawImage(img, 175 * k, 50 * k, 900 * k, 900 * k, cx - r, cy - r, r * 2, r * 2); }
  g.restore();
  g.strokeStyle = 'rgba(214,181,109,.35)'; g.lineWidth = 1.5;
  g.beginPath(); g.arc(cx, cy, r + 42, 0, Math.PI * 2); g.stroke();

  // name + titles
  g.fillStyle = '#F8FAFC'; g.font = `700 88px ${DISPLAY}`;
  spaced(g, 'ANAM MAJID', CW / 2, 790, 7);
  g.strokeStyle = GOLD; g.lineWidth = 2;
  g.beginPath(); g.moveTo(CW / 2 - 130, 832); g.lineTo(CW / 2 - 14, 832); g.moveTo(CW / 2 + 14, 832); g.lineTo(CW / 2 + 130, 832); g.stroke();
  g.fillStyle = GOLD; g.beginPath(); g.moveTo(CW / 2, 822); g.lineTo(CW / 2 + 8, 832); g.lineTo(CW / 2, 842); g.lineTo(CW / 2 - 8, 832); g.fill();

  g.fillStyle = '#F8FAFC'; g.font = `600 37px ${BODY}`; g.textAlign = 'center';
  ['AI Developer', 'Creative Technologist', 'Web Developer'].forEach((t, i) => g.fillText(t, CW / 2, 906 + i * 58));

  g.font = `600 20px ${BODY}`; g.fillStyle = 'rgba(214,181,109,.92)';
  spaced(g, 'ANAM AI STUDIO  ·  ANAM TECH STUDIO', CW / 2, 1118, 3);
  g.font = `500 19px ${BODY}`; g.fillStyle = 'rgba(248,250,252,.6)'; g.textAlign = 'center';
  g.fillText('Building intelligent digital experiences', CW / 2, 1152);
  return c;
}

function drawBack() {
  const c = document.createElement('canvas'); c.width = CW; c.height = CH;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, CH, CW, 0);
  bg.addColorStop(0, '#071521'); bg.addColorStop(0.6, '#053b2e'); bg.addColorStop(1, '#064E3B');
  g.fillStyle = bg; g.fillRect(0, 0, CW, CH);
  circuits(g, 21, 0.13);
  frame(g);
  g.fillStyle = '#03100c'; g.fillRect(16, 130, CW - 32, 104);       // stripe
  g.fillStyle = 'rgba(214,181,109,.5)'; g.fillRect(16, 130, CW - 32, 2); g.fillRect(16, 232, CW - 32, 2);
  g.strokeStyle = 'rgba(214,181,109,.5)'; g.lineWidth = 3;
  g.beginPath(); g.arc(CW / 2, 600, 190, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = 'rgba(214,181,109,.22)'; g.lineWidth = 1.5;
  g.beginPath(); g.arc(CW / 2, 600, 222, 0, Math.PI * 2); g.stroke();
  g.fillStyle = GOLD; g.font = `600 210px ${DISPLAY}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillText('AM', CW / 2, 668);
  g.font = `700 44px ${DISPLAY}`; g.fillStyle = '#F8FAFC'; spaced(g, 'ANAM AI STUDIO', CW / 2, 930, 8);
  g.font = `600 21px ${BODY}`; g.fillStyle = 'rgba(214,181,109,.9)'; spaced(g, 'AI  ·  WEB  ·  CREATIVE TECHNOLOGY', CW / 2, 986, 4);
  return c;
}

function tex(canvas, renderer) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}

function glow() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}

/* ------------------------------------------------------------------ */
export async function createIntro({ canvas, reduced }) {
  const isMobile = matchMedia('(max-width: 760px)').matches;

  await Promise.all([
    document.fonts.load(`700 88px ${DISPLAY}`), document.fonts.load(`600 38px ${BODY}`)
  ]).catch(() => {});
  const img = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = '/images/anam-portrait.jpg'; });

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.16;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

  const key = new THREE.DirectionalLight(0xffe8b8, 1.5); key.position.set(3.5, 4, 5); scene.add(key);
  const rim = new THREE.PointLight(0x10b981, 38, 14); rim.position.set(-4, 1, 2.5); scene.add(rim);
  const rim2 = new THREE.PointLight(0xd6b56d, 22, 14); rim2.position.set(3.5, -3, 3); scene.add(rim2);
  scene.add(new THREE.AmbientLight(0x88aa99, 0.35));

  // ---- groups
  const tilt = new THREE.Group(); const floatG = new THREE.Group(); const rig = new THREE.Group();
  scene.add(tilt); tilt.add(floatG); floatG.add(rig);

  // ---- materials
  const frontCanvas = drawFront(img), backCanvas = drawBack();
  const frontTex = tex(frontCanvas, renderer), backTex = tex(backCanvas, renderer);
  const common = { roughness: 0.62, metalness: 0.05, clearcoat: 0.3, clearcoatRoughness: 0.35 };
  const sideMat = new THREE.MeshPhysicalMaterial({ color: 0xc9a35a, roughness: 0.3, metalness: 0.9 });
  const matFront = new THREE.MeshPhysicalMaterial({ map: frontTex, ...common });
  const matBack = new THREE.MeshPhysicalMaterial({ map: backTex, ...common });

  // ---- full card (final pose)
  const full = new THREE.Mesh(new RoundedBoxGeometry(CARD_W, CARD_H, THICK, 4, 0.12), [sideMat, sideMat, sideMat, sideMat, matFront, matBack]);
  rig.add(full);

  // ---- 3 folded panels (ribbon unfold)
  const ph = CARD_H / 3;
  const panels = new THREE.Group(); rig.add(panels);
  const sliceMats = (i) => {
    const f = frontTex.clone(); f.needsUpdate = true; f.repeat.set(1, 1 / 3); f.offset.set(0, (2 - i) / 3);
    const b = backTex.clone(); b.needsUpdate = true; b.repeat.set(1, 1 / 3); b.offset.set(0, (2 - i) / 3);
    return [sideMat, sideMat, sideMat, sideMat,
      new THREE.MeshPhysicalMaterial({ map: f, ...common }), new THREE.MeshPhysicalMaterial({ map: b, ...common })];
  };
  const box = () => new THREE.BoxGeometry(CARD_W, ph, THICK);
  const p0 = new THREE.Mesh(box(), sliceMats(0)); p0.position.y = ph; panels.add(p0);
  const h1 = new THREE.Group(); h1.position.set(0, ph / 2, 0.034); panels.add(h1);
  const g1 = new THREE.Group(); g1.position.y = -ph / 2; h1.add(g1);
  const p1 = new THREE.Mesh(box(), sliceMats(1)); g1.add(p1);
  const h2 = new THREE.Group(); h2.position.set(0, -ph / 2, -0.034); g1.add(h2);
  const p2 = new THREE.Mesh(box(), sliceMats(2)); p2.position.y = -ph / 2; h2.add(p2);
  h1.rotation.x = Math.PI; h2.rotation.x = -Math.PI;

  // ---- clock-inspired dial behind the card
  const dial = new THREE.Group(); dial.position.z = -0.9; scene.add(dial);
  const tickMat = new THREE.MeshBasicMaterial({ color: 0xd6b56d, transparent: true, opacity: 0.38 });
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    const m = new THREE.Mesh(new THREE.BoxGeometry(major ? 0.05 : 0.022, major ? 0.3 : 0.14, 0.02), tickMat);
    const a = (i / 60) * Math.PI * 2, R = 3.35;
    m.position.set(Math.sin(a) * R, Math.cos(a) * R, 0); m.rotation.z = -a; dial.add(m);
  }
  const hand = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.5, 0.02), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.55 }));
  hand.position.y = 0.75; const handPivot = new THREE.Group(); handPivot.add(hand); dial.add(handPivot);
  dial.scale.setScalar(0.001);

  // ---- particles
  const N = isMobile ? 160 : 380;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const emer = new THREE.Color('#34d399'), gold = new THREE.Color('#D6B56D');
  for (let i = 0; i < N; i++) {
    pos.set([(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 11, -Math.random() * 7 - 0.5], i * 3);
    (Math.random() > 0.55 ? gold : emer).toArray(col, i * 3);
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const points = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.07, map: glow(), vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(points);

  // ---- soft shadow under the card
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sg = sc.getContext('2d'); const sgr = sg.createRadialGradient(64, 64, 0, 64, 64, 64);
  sgr.addColorStop(0, 'rgba(0,0,0,.7)'); sgr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = sgr; sg.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, opacity: 0 }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -2.55; scene.add(shadow);

  // ---- sizing: card must always fit (portrait phones, wide desktops)
  let lift = 0;
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const t = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fillH = h < 600 ? 0.58 : 0.56, fillW = 0.62;
    const zH = (CARD_H / fillH) / t, zW = (CARD_W / fillW) / (t * camera.aspect);
    camera.position.set(0, 0, Math.max(zH, zW, 7));
    lift = t * camera.position.z * 0.13;
    tilt.position.y = lift; shadow.position.y = lift - 2.55; dial.position.y = lift;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);

  // ---- pointer tilt (mouse / touch drag)
  const target = { x: 0, y: 0 };
  const onMove = (e) => {
    const nx = (e.clientX / innerWidth) * 2 - 1, ny = (e.clientY / innerHeight) * 2 - 1;
    target.y = nx * 0.45; target.x = ny * 0.25;
  };
  addEventListener('pointermove', onMove, { passive: true });

  // ---- render loop
  const t0 = performance.now(); let running = true; const spin = { speed: 0.05 };
  renderer.setAnimationLoop(() => {
    if (!running) return;
    const t = (performance.now() - t0) / 1000;
    tilt.rotation.y += (target.y - tilt.rotation.y) * 0.06;
    tilt.rotation.x += (target.x - tilt.rotation.x) * 0.06;
    floatG.position.y = Math.sin(t * 1.2) * 0.06;
    dial.rotation.z -= spin.speed * 0.012; handPivot.rotation.z = -t * 1.1;
    points.rotation.y = Math.sin(t * 0.08) * 0.12; points.position.y = Math.sin(t * 0.3) * 0.12;
    shadow.scale.setScalar(1 - Math.sin(t * 1.2) * 0.03);
    renderer.render(scene, camera);
  });

  // ---- state helpers
  const showFull = () => { panels.visible = false; full.visible = true; };
  const showPanels = () => { panels.visible = true; full.visible = false; };
  const finalPose = () => {
    showFull(); h1.rotation.x = 0; h2.rotation.x = 0; rig.position.set(0, 0, 0); rig.rotation.set(0, 0, 0);
    dial.scale.setScalar(1); shadow.material.opacity = 0.5;
  };
  showPanels();
  rig.position.y = 7;

  let tl = null;
  return {
    /** Runs the full intro sequence. Callbacks let the DOM text sync with the 3D timeline. */
    play({ onSpin, onDone } = {}) {
      if (reduced) { finalPose(); onSpin?.(); onDone?.(); return; }
      tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
      tl.to(rig.position, { y: 0, duration: 1.1, ease: 'power3.out' }, 0)
        .fromTo(rig.rotation, { y: -1.3, z: 0.3 }, { y: 0, z: 0, duration: 1.1, ease: 'power3.out' }, 0)
        .to(shadow.material, { opacity: 0.5, duration: 1 }, 0.3)
        .to(h1.rotation, { x: 0, duration: 0.95 }, 1.0)
        .to(h1.position, { z: 0, duration: 0.95 }, 1.0)
        .to(h2.rotation, { x: 0, duration: 0.95 }, 1.65)
        .to(h2.position, { z: 0, duration: 0.95 }, 1.65)
        .add(() => showFull(), 2.62)
        .to(dial.scale, { x: 1, y: 1, z: 1, duration: 1.2, ease: 'power3.out' }, 2.4)
        .add(() => onSpin?.(), 2.7)
        .to(rig.rotation, { y: Math.PI * 2, duration: 1.7, ease: 'power3.inOut' }, 2.7)
        .to(spin, { speed: 2.2, duration: 0.8, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 2.7)
        .add(() => { rig.rotation.y = 0; onDone?.(); }, 4.4);
    },
    /** Jump straight to the finished card. */
    complete() { tl?.kill(); gsap.killTweensOf([rig.position, rig.rotation, h1.rotation, h2.rotation, h1.position, h2.position, dial.scale, shadow.material]); finalPose(); },
    /** Card flies toward the viewer while the overlay fades. */
    exit(fast = false) {
      return new Promise((resolve) => {
        const d = fast ? 0.35 : 1.0;
        gsap.timeline({ onComplete: resolve })
          .to(rig.scale, { x: 2.2, y: 2.2, z: 2.2, duration: d, ease: 'power3.in' }, 0)
          .to(rig.rotation, { y: Math.PI * 0.6, duration: d, ease: 'power3.in' }, 0)
          .to([matFront, matBack, sideMat], { opacity: 0, transparent: true, duration: d * 0.7 }, d * 0.3)
          .to(dial.scale, { x: 2.2, y: 2.2, z: 2.2, duration: d, ease: 'power2.in' }, 0)
          .to(tickMat, { opacity: 0, duration: d * 0.8 }, 0);
      });
    },
    dispose() {
      running = false; renderer.setAnimationLoop(null); ro.disconnect(); removeEventListener('pointermove', onMove);
      scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { x.map?.dispose?.(); x.dispose(); }); });
      pmrem.dispose(); renderer.dispose();
    }
  };
}
