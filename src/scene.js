import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────────
   Project tiles painted to canvas and wrapped around a 3D sphere
   ───────────────────────────────────────────────────────────── */

const TILE_W = 280;
const TILE_H = 350;

const TILE_THEMES = [
  { bg: '#ff5b35', fg: '#0b0b0c', accent: '#f4f1ea', title: 'NeuralRAG', kicker: 'ENTERPRISE RAG', kind: 'orbit', grid: false },
  { bg: '#111113', fg: '#f4f1ea', accent: '#ff5b35', title: 'RazorGuard', kicker: 'RISK CONTROL', kind: 'score', grid: true },
  { bg: '#0f1928', fg: '#f4f1ea', accent: '#7ea2ff', title: 'ChronoSpace', kicker: 'SPATIAL MEMORY', kind: 'depth', grid: false },
  { bg: '#efe7d8', fg: '#151412', accent: '#ff5b35', title: 'Translation Lab', kicker: 'BOHOK / BN → EN', kind: 'type', grid: true },
  { bg: '#d7ff3f', fg: '#0b0b0c', accent: '#0b0b0c', title: 'Multi-Agent', kicker: 'PLAN → REVIEW', kind: 'agents', grid: false },
  { bg: '#11130e', fg: '#f4f1ea', accent: '#d7ff3f', title: 'Fit Check', kicker: 'FACE ATTENDANCE', kind: 'scan', grid: false },
  { bg: '#17132a', fg: '#f4f1ea', accent: '#a78bfa', title: 'Fraud Engine', kicker: 'REAL-TIME ML', kind: 'bars', grid: true },
  { bg: '#6f8cff', fg: '#0b0b0c', accent: '#0b0b0c', title: 'Cloud Native', kicker: 'K8S / AZURE', kind: 'stack', grid: false },
  { bg: '#1b2822', fg: '#e9e2d2', accent: '#b9c99a', title: 'Acade Guard', kicker: 'ACADEMIC SIGNALS', kind: 'academic', grid: true },
  { bg: '#172625', fg: '#e6eee5', accent: '#a6c7b0', title: 'MedNexus', kicker: 'CARE NAVIGATION', kind: 'care', grid: false },
];

function mulberry32(seed) {
  return function random() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawTile(theme, tileNo) {
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  const sx = 240 / TILE_W;
  const sy = 300 / TILE_H;

  ctx.save();
  ctx.scale(sx, sy);
  ctx.beginPath();
  ctx.roundRect(5, 5, TILE_W - 10, TILE_H - 10, 20);
  ctx.clip();

  // Card stock
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, TILE_W, TILE_H);

  if (theme.grid) {
    ctx.strokeStyle = theme.fg;
    ctx.globalAlpha = 0.07;
    ctx.lineWidth = 1;
    for (let x = 20; x < TILE_W; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, TILE_H);
      ctx.stroke();
    }
    for (let y = 20; y < TILE_H; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(TILE_W, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // Soft offset glow behind the central artwork
  const glow = ctx.createRadialGradient(145, 160, 4, 145, 160, 130);
  glow.addColorStop(0, theme.accent);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = 0.13;
  ctx.fillStyle = glow;
  ctx.fillRect(0, 40, TILE_W, 250);
  ctx.globalAlpha = 1;

  ctx.textBaseline = 'alphabetic';

  /* ── Central artwork per tile kind ── */
  if (theme.kind === 'orbit') {
    const cx = 140;
    const cy = 160;
    ctx.strokeStyle = theme.accent;
    [32, 56, 82].forEach((r, i) => {
      ctx.globalAlpha = 0.75 - i * 0.2;
      ctx.lineWidth = i === 1 ? 2 : 1.2;
      ctx.setLineDash(i === 2 ? [5, 7] : []);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(cx + 56 * Math.cos(-0.72), cy + 56 * Math.sin(-0.72), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + 82 * Math.cos(2.2), cy + 82 * Math.sin(2.2), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.fg;
    ctx.font = '700 36px "Bricolage Grotesque Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('RAG', cx, cy + 12);
  }

  if (theme.kind === 'score') {
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const pts = [
      [24, 236], [58, 222], [86, 230], [116, 198], [146, 208], [174, 176], [204, 182], [254, 128],
    ];
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.fillStyle = theme.accent;
    pts.forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.fg;
    ctx.font = '700 70px "Bricolage Grotesque Variable", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('0.03', 140, 178);
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillStyle = theme.accent;
    ctx.fillText('LOW RISK / GRAPH SCORE', 140, 198);
  }

  if (theme.kind === 'depth') {
    for (let i = 2; i >= 0; i -= 1) {
      const dy = i * 24;
      ctx.beginPath();
      ctx.moveTo(68, 142 + dy);
      ctx.lineTo(202, 102 + dy);
      ctx.lineTo(232, 160 + dy);
      ctx.lineTo(98, 200 + dy);
      ctx.closePath();
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.14 + (2 - i) * 0.07;
      ctx.fill();
      ctx.globalAlpha = 0.85 - i * 0.16;
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(220, 104, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.fg;
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('OBSERVED / ESTIMATED', 24, 270);
  }

  if (theme.kind === 'type') {
    ctx.fillStyle = theme.fg;
    ctx.textAlign = 'center';
    ctx.font = '800 58px "Bricolage Grotesque Variable", sans-serif';
    ctx.fillText('BOHOK', 140, 176);
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(54, 192);
    ctx.lineTo(226, 192);
    ctx.stroke();
    ctx.fillStyle = theme.fg;
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillText('LOW-RESOURCE ≠ LOW SIGNAL', 140, 220);
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(224, 112, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  if (theme.kind === 'agents') {
    const cells = [
      [98, 118, 'P'], [182, 118, 'R'], [98, 202, 'C'], [182, 202, 'V'],
    ];
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(120, 139);
    ctx.lineTo(160, 139);
    ctx.moveTo(120, 201);
    ctx.lineTo(160, 201);
    ctx.moveTo(98, 140);
    ctx.lineTo(98, 180);
    ctx.moveTo(182, 140);
    ctx.lineTo(182, 180);
    ctx.stroke();
    ctx.globalAlpha = 1;
    cells.forEach(([x, y, letter]) => {
      ctx.fillStyle = theme.fg;
      ctx.beginPath();
      ctx.roundRect(x - 22, y - 22, 44, 44, 10);
      ctx.fill();
      ctx.fillStyle = theme.bg;
      ctx.font = '700 17px "Bricolage Grotesque Variable", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(letter, x, y + 6);
    });
    ctx.fillStyle = theme.accent;
    ctx.font = '500 9px "IBM Plex Mono", monospace';
    ctx.fillText('SHARED STATE / 4 ROLES', 140, 264);
  }

  if (theme.kind === 'scan') {
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 2.5;
    const corners = [
      [104, 104, 1, 1], [176, 104, -1, 1], [104, 226, 1, -1], [176, 226, -1, -1],
    ];
    corners.forEach(([x, y, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(x + dx * 16, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + dy * 16);
      ctx.stroke();
    });
    ctx.globalAlpha = 0.8;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.ellipse(140, 164, 38, 52, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(140, 152, 10, 0, Math.PI * 2);
    ctx.fillStyle = theme.accent;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(140, 186, 22, 0.15, Math.PI - 0.15);
    ctx.stroke();
    ctx.shadowColor = theme.accent;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(106, 162);
    ctx.lineTo(174, 162);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = theme.accent;
    ctx.fillText('MATCH 0.91 / PRESENT', 140, 250);
  }

  if (theme.kind === 'bars') {
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.fg;
    ctx.font = '700 66px "Bricolage Grotesque Variable", sans-serif';
    ctx.fillText('92%', 20, 184);
    ctx.fillStyle = theme.accent;
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillText('PRECISION', 24, 204);
    const heights = [36, 54, 42, 78, 64, 96, 72];
    heights.forEach((h, i) => {
      const x = 164 + i * 13;
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.35 + i * 0.09;
      ctx.beginPath();
      ctx.roundRect(x, 254 - h, 8, h, 3);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.moveTo(158, 256);
    ctx.lineTo(262, 256);
    ctx.strokeStyle = theme.fg;
    ctx.globalAlpha = 0.3;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  if (theme.kind === 'stack') {
    ctx.save();
    ctx.translate(140, 164);
    ctx.rotate(-0.3);
    for (let i = 2; i >= 0; i -= 1) {
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = [0.92, 0.38, 0.18][i];
      ctx.beginPath();
      ctx.roundRect(-68 + i * 8, -58 + i * 30, 136, 60, 12);
      ctx.fill();
      ctx.globalAlpha = 0.7;
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = theme.fg;
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EDGE → EVENTS → DATA', 140, 264);
  }

  if (theme.kind === 'quote') {
    const words = [['SHIP', theme.fg], ['LEARN', theme.fg], ['REPEAT', theme.accent]];
    ctx.textAlign = 'left';
    ctx.font = '800 54px "Bricolage Grotesque Variable", sans-serif';
    words.forEach(([word, color], i) => {
      ctx.fillStyle = color;
      ctx.fillText(word, 22, 112 + i * 58);
    });
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.8;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, 242);
    ctx.lineTo(126, 242);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  if (theme.kind === 'signal') {
    [148, 184, 220].forEach((cy, row) => {
      ctx.beginPath();
      for (let x = 14; x <= 266; x += 4) {
        const y = cy + Math.sin(x * 0.052 + row * 1.3) * (14 + row * 3);
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = row === 1 ? theme.accent : theme.fg;
      ctx.globalAlpha = row === 1 ? 0.95 : 0.4;
      ctx.lineWidth = row === 1 ? 3.2 : 1.8;
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.accent;
    [62, 154, 236].forEach((x) => {
      ctx.beginPath();
      ctx.arc(x, 184 + Math.sin(x * 0.052 + 1.3) * 17, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  if (theme.kind === 'academic') {
    ctx.fillStyle = theme.fg;
    ctx.font = '500 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('ACADEMIC SIGNALS', 24, 104);
    ctx.fillStyle = theme.accent;
    ctx.font = '400 49px "Instrument Serif", serif';
    ctx.fillText('EARLY', 24, 164);
    ctx.fillText('SUPPORT', 24, 210);
    const heights = [32, 54, 42, 72, 58, 88, 48];
    heights.forEach((h, i) => {
      ctx.fillStyle = theme.accent;
      ctx.globalAlpha = 0.36 + i * 0.07;
      ctx.fillRect(24 + i * 34, 264 - h, 19, h);
    });
    ctx.globalAlpha = 1;
    ctx.strokeStyle = theme.accent;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.moveTo(20, 266);
    ctx.lineTo(260, 266);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.font = '500 9px "IBM Plex Mono", monospace';
    ctx.fillStyle = theme.fg;
    ctx.fillText('GPA / ATTENDANCE / BACKLOGS', 24, 286);
  }

  if (theme.kind === 'care') {
    ctx.strokeStyle = theme.accent;
    ctx.lineWidth = 1.5;
    ctx.globalAlpha = 0.55;
    [46, 66, 86].forEach((r) => {
      ctx.beginPath();
      ctx.arc(140, 166, r, 0.15, Math.PI * 2 - 0.15);
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(140, 166, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#172625';
    ctx.fillRect(133, 146, 14, 40);
    ctx.fillRect(120, 159, 40, 14);
    ctx.fillStyle = theme.fg;
    ctx.font = '500 9px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TRIAGE / OCR / CARE', 140, 258);
    ctx.fillStyle = theme.accent;
    ctx.fillRect(28, 278, 52, 3);
  }

  /* ── Header and footer type ── */
  ctx.textAlign = 'left';
  ctx.fillStyle = theme.accent;
  ctx.font = '500 10px "IBM Plex Mono", monospace';
  ctx.fillText(theme.kicker, 20, 34);

  ctx.textAlign = 'right';
  ctx.fillStyle = theme.fg;
  ctx.globalAlpha = 0.62;
  ctx.fillText(`VD / ${String(tileNo).padStart(2, '0')}`, 260, 34);
  ctx.globalAlpha = 1;

  ctx.fillStyle = theme.accent;
  ctx.fillRect(20, 300, 22, 3);

  ctx.fillStyle = theme.fg;
  ctx.textAlign = 'left';
  ctx.font = '700 21px "Bricolage Grotesque Variable", sans-serif';
  ctx.fillText(theme.title, 20, 329);

  ctx.restore();
  return canvas;
}

/* ─────────────────────────────────────────────────────────────
   Three.js scene
   ───────────────────────────────────────────────────────────── */

export function initSphereScene({ canvas, hero, getAccent }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (error) {
    console.warn('WebGL is not available. Using the CSS fallback.', error);
    hero.classList.add('webgl-fallback');
    return { setAccent() {}, destroy() {} };
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(0, 0, 8.6);

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const accentMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(getAccent()),
    transparent: true,
    opacity: 0.38,
    toneMapped: false,
  });
  const accentDimMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(getAccent()),
    transparent: true,
    opacity: 0.18,
    toneMapped: false,
    depthWrite: false,
  });
  const accentDotMaterial = new THREE.MeshBasicMaterial({
    color: new THREE.Color(getAccent()),
    toneMapped: false,
  });

  /* Root group: the whole sphere */
  const group = new THREE.Group();
  group.position.set(2.35, 0.05, 0);
  group.scale.setScalar(0.88);
  scene.add(group);

  /* Dark core so gaps show deep black, not the background */
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(2.24, 48, 36),
    new THREE.MeshBasicMaterial({ color: 0x0d0d10, toneMapped: false }),
  );
  group.add(core);

  /* Faint wire halo on the sphere */
  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(2.42, 28, 20),
    new THREE.MeshBasicMaterial({
      color: new THREE.Color(getAccent()),
      wireframe: true,
      transparent: true,
      opacity: 0.07,
      toneMapped: false,
      depthWrite: false,
    }),
  );
  group.add(halo);

  /* Painted project plates */
  const RNG = mulberry32(22102004);
  const COUNT = 86;
  const RADIUS = 2.36;
  const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
  const tileGeometry = new THREE.PlaneGeometry(0.6, 0.75);
  const maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

  for (let i = 0; i < COUNT; i += 1) {
    const theme = TILE_THEMES[(i * 7 + 3) % TILE_THEMES.length];
    const tileCanvas = drawTile(theme, i + 1);
    const texture = new THREE.CanvasTexture(tileCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAnisotropy;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;

    const material = new THREE.MeshBasicMaterial({
      map: texture,
      side: THREE.FrontSide,
      alphaTest: 0.5,
      toneMapped: false,
    });

    const mesh = new THREE.Mesh(tileGeometry, material);
    const y = 1 - (i / (COUNT - 1)) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;

    mesh.position.set(
      Math.cos(theta) * ringRadius,
      y,
      Math.sin(theta) * ringRadius,
    ).multiplyScalar(RADIUS);

    const outward = mesh.position.clone().multiplyScalar(2);
    mesh.lookAt(outward);

    // A small, natural skew gives the grid a pasted-up, hand-set feel
    mesh.rotateZ((RNG() - 0.5) * 0.16);

    group.add(mesh);
  }

  /* Orbital rings, kept slightly outside the sphere */
  const ringGroup = new THREE.Group();
  ringGroup.rotation.set(1.08, 0.2, -0.18);
  scene.add(ringGroup);

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.08, 0.007, 6, 220), accentMaterial);
  ringGroup.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.005, 6, 220), accentDimMaterial);
  ringB.rotation.x = 0.65;
  ringB.rotation.y = 0.55;
  ringGroup.add(ringB);

  const satellite = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), accentDotMaterial);
  ringGroup.add(satellite);

  /* Dust / stars behind the sphere */
  const starCount = 260;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    starPositions[i * 3] = (RNG() - 0.5) * 19;
    starPositions[i * 3 + 1] = (RNG() - 0.5) * 12;
    starPositions[i * 3 + 2] = -2.5 - RNG() * 9;
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xf4f1ea,
      size: 0.022,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  scene.add(stars);

  /* Interaction state */
  let rotY = 0.55;
  let rotX = -0.06;
  let inertia = 0;
  let pointerX = 0;
  let pointerY = 0;
  let drag = null;
  let lastDx = 0;
  let ringTime = 0;
  let visible = true;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function pointerMove(event) {
    pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (event.clientY / window.innerHeight - 0.5) * 2;

    if (drag && event.pointerId === drag.id) {
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      rotY += dx * 0.0058;
      rotX = clamp(rotX + dy * 0.0032, -0.85, 0.85);
      lastDx = dx;
      inertia = clamp(dx * 0.0011, -0.07, 0.07);
      if (event.cancelable && event.pointerType === 'mouse') event.preventDefault();
    }
  }

  function pointerDown(event) {
    if (event.target.closest('a, button, input, textarea, select')) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    lastDx = 0;
    inertia = 0;
    hero.classList.add('is-dragging');
    if (hero.setPointerCapture) {
      try { hero.setPointerCapture(event.pointerId); } catch { /* noop */ }
    }
  }

  function pointerUp(event) {
    if (!drag || event.pointerId !== drag.id) return;
    inertia = clamp(lastDx * 0.0011, -0.07, 0.07);
    drag = null;
    hero.classList.remove('is-dragging');
    if (hero.releasePointerCapture) {
      try { hero.releasePointerCapture(event.pointerId); } catch { /* noop */ }
    }
  }

  hero.addEventListener('pointerdown', pointerDown);
  hero.addEventListener('pointermove', pointerMove);
  window.addEventListener('pointerup', pointerUp);
  window.addEventListener('pointercancel', pointerUp);

  /* Resize + layout */
  let width = 1;
  let height = 1;

  function layout() {
    if (width >= 1080) {
      group.position.set(width > 1600 ? 2.45 : 2.3, 0.05, 0);
      group.scale.setScalar(0.88);
    } else if (width >= 700) {
      group.position.set(0, 0.62, 0);
      group.scale.setScalar(0.7);
    } else {
      group.position.set(0, 1.05, 0);
      group.scale.setScalar(0.48);
    }
    ringGroup.position.copy(group.position);
    ringGroup.scale.setScalar(width >= 1080 ? 0.9 : width >= 700 ? 0.72 : 0.5);
  }

  function resize() {
    width = hero.clientWidth || window.innerWidth;
    height = hero.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    layout();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(hero);
  resize();
  window.addEventListener('resize', resize);

  if ('IntersectionObserver' in window) {
    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    }, { rootMargin: '80px' });
    visibilityObserver.observe(hero);
  }

  /* Render loop */
  let lastTime = performance.now();
  let rafId = 0;

  function render(now) {
    rafId = requestAnimationFrame(render);
    if (!visible) {
      lastTime = now;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!drag) {
      const auto = reduceMotion ? 0 : 0.1 * dt;
      rotY += auto + inertia;
      inertia *= 0.94;
    }

    group.rotation.y = rotY + (reduceMotion ? 0 : pointerX * 0.09);
    group.rotation.x = rotX + (reduceMotion ? 0 : pointerY * 0.055);
    halo.rotation.y = -now * 0.00003;

    if (!reduceMotion) {
      ringTime = now * 0.00035;
      satellite.position.set(Math.cos(ringTime) * 3.08, Math.sin(ringTime) * 3.08, 0);
      ringGroup.rotation.z = -0.18 + Math.sin(now * 0.00018) * 0.04;
      stars.rotation.z = now * 0.000008;
    }

    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(render);

  return {
    setAccent(color) {
      const c = new THREE.Color(color);
      accentMaterial.color.copy(c);
      accentDimMaterial.color.copy(c);
      accentDotMaterial.color.copy(c);
      halo.material.color.copy(c);
    },
    destroy() {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerup', pointerUp);
      window.removeEventListener('pointercancel', pointerUp);
      renderer.dispose();
    },
  };
}
