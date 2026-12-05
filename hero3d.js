import * as THREE from 'three';

/** Light-weight hero layer: floating particles + a slowly rotating chip (desktop only). */
export function initHero3D(canvas, { reduced }) {
  const isMobile = matchMedia('(max-width: 900px)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60); camera.position.z = 9;

  scene.add(new THREE.AmbientLight(0x99bbaa, 0.9));
  const d = new THREE.DirectionalLight(0xffe6b0, 2.2); d.position.set(3, 4, 5); scene.add(d);
  const e = new THREE.PointLight(0x10b981, 30, 18); e.position.set(-4, 1, 3); scene.add(e);

  // particles
  const N = isMobile ? 90 : 220;
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) pos.set([(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8 - 1], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d'); const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32);
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.06, map: new THREE.CanvasTexture(c), color: 0xd6b56d, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  scene.add(pts);

  // chip (desktop only)
  const chip = new THREE.Group();
  if (!isMobile) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.24), new THREE.MeshStandardMaterial({ color: 0x053b2e, metalness: 0.7, roughness: 0.35 }));
    const die = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 0.3), new THREE.MeshStandardMaterial({ color: 0x0b1f2e, emissive: 0x064e3b, emissiveIntensity: 0.9, metalness: 0.9, roughness: 0.25 }));
    const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.2, 2.2, 0.24)), new THREE.LineBasicMaterial({ color: 0xd6b56d, transparent: true, opacity: 0.7 }));
    const dieEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.15, 1.15, 0.3)), new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.8 }));
    chip.add(body, die, edge, dieEdge);
    const pinGeo = new THREE.BoxGeometry(0.1, 0.3, 0.05), pinMat = new THREE.MeshStandardMaterial({ color: 0xd6b56d, metalness: 0.9, roughness: 0.3 });
    const pins = new THREE.InstancedMesh(pinGeo, pinMat, 40); const m = new THREE.Matrix4(); let k = 0;
    for (let s = 0; s < 4; s++) for (let i = 0; i < 10; i++) {
      const o = -0.9 + i * 0.2, q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, (s * Math.PI) / 2));
      const p = [new THREE.Vector3(o, 1.2, 0), new THREE.Vector3(1.2, o, 0), new THREE.Vector3(o, -1.2, 0), new THREE.Vector3(-1.2, o, 0)][s];
      m.compose(p, q, new THREE.Vector3(1, 1, 1)); pins.setMatrixAt(k++, m);
    }
    chip.add(pins); chip.scale.setScalar(0.9); chip.rotation.set(0.9, -0.5, 0.2); scene.add(chip);
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    chip.position.set(Math.min(4.4, 2.5 * camera.aspect), -2.1, -1.5);
  }
  resize(); const ro = new ResizeObserver(resize); ro.observe(canvas);

  const mouse = { x: 0, y: 0 };
  const onMove = (ev) => { mouse.x = (ev.clientX / innerWidth - 0.5); mouse.y = (ev.clientY / innerHeight - 0.5); };
  addEventListener('pointermove', onMove, { passive: true });

  let visible = true, t0 = performance.now();
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 }); io.observe(canvas);
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || document.hidden || !canvas.clientWidth) return;
    const t = (now - t0) / 1000;
    pts.rotation.y = t * 0.02 + mouse.x * 0.2; pts.rotation.x = mouse.y * 0.1; pts.position.y = Math.sin(t * 0.4) * 0.15;
    chip.rotation.y = -0.5 + Math.sin(t * 0.35) * 0.35 + mouse.x * 0.4; chip.rotation.x = 0.9 + Math.cos(t * 0.3) * 0.15 + mouse.y * 0.25;
    chip.position.y = -2.1 + Math.sin(t * 0.8) * 0.12;
    renderer.render(scene, camera);
  }
  if (reduced) { resize(); renderer.render(scene, camera); } else requestAnimationFrame(frame);
  return { dispose() { ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove); renderer.dispose(); } };
}
