import * as THREE from 'three';
import './field-journal.css';

const NOTES = [
  {
    id: 'openenv',
    date: '2026 · BENGALURU',
    status: 'FINALIST TEAM',
    title: 'Meta × PyTorch OpenEnv',
    shortTitle: 'OPENENV / FINAL',
    summary: 'Our team reached the finalist group: the top 800 from more than 31,000 registrations. We travelled to Bengaluru for the in-person finale and built alongside the OpenEnv community.',
    detail: 'Team: Vivek Das, Kanishk Jaiswal and Kevin Ngangom. The public team posts describe the selection and the Bengaluru finale; this is recorded as a finalist experience, not a win.',
    href: 'https://www.linkedin.com/in/vivek-das-1127a0368/',
    hrefLabel: 'Open LinkedIn activity'
  },
  {
    id: 'codex',
    date: '2026 · AI BUILDERS',
    status: 'SHORTLISTED',
    title: 'OpenAI × Outskill',
    shortTitle: 'OMNI-FORGE / CODEX',
    summary: 'Shortlisted for the AI Builders Hackathon, in a cohort of 1,000 selected builders. I announced Omni-Forge: a compiler-minded agent workflow that represents an application plan as a DAG and checks it before execution.',
    detail: 'The post describes the proposed build direction—cycle detection, profiling and possible low-level kernel work. It is presented here as the idea I announced, not as a claim that every planned component shipped.',
    href: 'https://www.linkedin.com/in/vivek-das-1127a0368/',
    hrefLabel: 'Open LinkedIn activity'
  },
  {
    id: 'deepmind',
    date: '2026 · BENGALURU',
    status: 'SELECTED',
    title: 'Google DeepMind Hackathon',
    shortTitle: 'DEEPMIND / BENGALURU',
    summary: 'Selected for the Google DeepMind Bangalore Hackathon through Cerebral Valley. One more chance to build in a room full of people who care about the details.',
    detail: 'The public post announces selection and the Bengaluru event. It does not claim a placement or a winning result.',
    href: 'https://www.linkedin.com/posts/vivek-das-1127a0368_google-deepmind-bangalore-hackathon-cerebral-activity-7480666834946674690-VjLY',
    hrefLabel: 'Read the selection post'
  }
];

function makeMarkup() {
  const noteButtons = NOTES.map(function (note, index) {
    return '<button class="field-note" type="button" data-note-index="' + index + '" aria-pressed="' + (index === 0 ? 'true' : 'false') + '">' +
      '<span class="field-note-top"><span>RECORD 0' + (index + 1) + '</span><span>' + note.date + '</span></span>' +
      '<span class="field-note-title">' + note.title + '</span>' +
      '<span class="field-note-status">' + note.status + '</span>' +
      '<span class="field-note-summary">' + note.summary + '</span>' +
      '<span class="field-note-detail">' + note.detail + '</span>' +
      '<span class="field-note-link">' + note.hrefLabel + ' ↗</span>' +
      '</button>';
  }).join('');

  return '<div class="field-journal-inner">' +
    '<div class="field-journal-topline"><span>04 / FIELD JOURNAL</span><span>SELECTED MOMENTS · 2026</span></div>' +
    '<div class="field-journal-heading">' +
      '<div><p class="eyebrow">[ The work leaves traces ]</p><h2 class="field-journal-title">Not a trophy shelf.<br><em>A build log.</em></h2><p class="field-journal-intro">A few moments that pushed the work forward. The status is exact, the team is named, and an idea is not presented as a shipped product.</p></div>' +
      '<aside class="field-journal-portrait"><img src="/linkedin-avatar.jpg" alt="Vivek Das profile portrait" loading="lazy"><div><span>FIELD RESEARCHER</span><strong>Vivek Das</strong><small>KIIT · B.Tech CSE ’27 · India</small></div></aside>' +
    '</div>' +
    '<div class="field-journal-grid">' +
      '<div class="field-stage-wrap">' +
        '<div class="field-stage" data-field-stage>' +
          '<canvas class="field-canvas" data-field-canvas aria-label="Interactive 3D workbench showing three selected build milestones"></canvas>' +
          '<div class="field-stage-fallback" aria-hidden="true"><span>VD / FIELD NOTES</span><i></i><b>BUILD<br>TRACE</b></div>' +
          '<div class="field-stage-label"><span>OBJECT 04.01</span><span>THE BUILD ATLAS</span></div>' +
          '<button class="field-motion-toggle" type="button" data-field-motion aria-pressed="false">AUTO ROTATION · OFF</button>' +
          '<p class="field-stage-hint">Move to tilt · drag to turn · select a record to inspect</p>' +
        '</div>' +
        '<div class="field-index" role="group" aria-label="Select a field record">' +
          '<span class="field-index-label">CHOOSE A RECORD</span>' +
          '<button type="button" data-index-select="0" aria-pressed="true">01 / OPENENV</button>' +
          '<button type="button" data-index-select="1" aria-pressed="false">02 / CODEX</button>' +
          '<button type="button" data-index-select="2" aria-pressed="false">03 / DEEPMIND</button>' +
        '</div>' +
      '</div>' +
      '<div class="field-notes" data-field-notes>' + noteButtons + '</div>' +
    '</div>' +
    '<div class="field-journal-foot"><span>THE RULES I TRY TO KEEP</span><p>Show the baseline. Name the constraint. Separate what ran from what is still an idea. A good demo should survive a closer look.</p><a href="https://www.linkedin.com/in/vivek-das-1127a0368/" target="_blank" rel="noopener noreferrer">Follow the public build notes ↗</a></div>' +
  '</div>';
}

function makeTexture(note, index) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext('2d');
  const paper = index === 1 ? '#e3d7c3' : '#eee7d8';
  const ink = '#1f2824';
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#b8aa92';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 604, 384);
  ctx.fillStyle = '#8a5d3b';
  ctx.fillRect(38, 46, 58, 5);
  ctx.fillStyle = ink;
  ctx.font = '500 20px monospace';
  ctx.fillText('FIELD RECORD / 0' + (index + 1), 38, 91);
  ctx.fillStyle = '#8a5d3b';
  ctx.font = '600 18px monospace';
  ctx.fillText(note.status, 38, 142);
  ctx.fillStyle = ink;
  ctx.font = 'bold 49px Georgia, serif';
  const title = note.shortTitle.split(' / ');
  ctx.fillText(title[0], 38, 220);
  if (title[1]) ctx.fillText('/ ' + title[1], 38, 279);
  ctx.fillStyle = '#756b5c';
  ctx.font = '16px monospace';
  ctx.fillText(note.date, 38, 350);
  ctx.fillStyle = '#b45f3a';
  ctx.fillRect(38, 372, 104, 5);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function initWorkbench(section) {
  const stage = section.querySelector('[data-field-stage]');
  const canvas = section.querySelector('[data-field-canvas]');
  const motionButton = section.querySelector('[data-field-motion]');
  if (!stage || !canvas) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  let raf = 0;
  let visible = true;
  let autoRotate = !reducedMotion;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let targetY = 0;
  let targetX = 0;
  const cards = [];

  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x151916, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#151916');
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 7.2, 8.6);
    camera.lookAt(0, 0.18, 0);

    scene.add(new THREE.HemisphereLight(0xe9dfc8, 0x292c28, 2.05));
    const keyLight = new THREE.DirectionalLight(0xffe1bd, 2.6);
    keyLight.position.set(-4, 8, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xa7b5a5, 1.15);
    fillLight.position.set(5, 5, -4);
    scene.add(fillLight);

    const rig = new THREE.Group();
    scene.add(rig);

    const table = new THREE.Mesh(
      new THREE.BoxGeometry(7.65, 0.28, 4.72),
      new THREE.MeshStandardMaterial({ color: '#40382d', roughness: 0.9, metalness: 0.04 })
    );
    table.position.y = -0.08;
    rig.add(table);

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(7.54, 0.045, 4.61),
      new THREE.MeshStandardMaterial({ color: '#cbbda3', roughness: 0.96, metalness: 0 })
    );
    top.position.y = 0.085;
    rig.add(top);

    const paperGrain = new THREE.GridHelper(7.2, 24, '#8f826d', '#aa9d87');
    paperGrain.position.y = 0.112;
    paperGrain.material.transparent = true;
    paperGrain.material.opacity = 0.18;
    rig.add(paperGrain);

    const spine = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.12, 0.22),
      new THREE.MeshStandardMaterial({ color: '#6c4b35', roughness: 0.7, metalness: 0.08 })
    );
    spine.position.set(0, 0.19, -1.72);
    rig.add(spine);

    const railMaterial = new THREE.MeshStandardMaterial({ color: '#96724f', metalness: 0.58, roughness: 0.38 });
    [-3.45, 3.45].forEach(function (x) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 3.45), railMaterial);
      rail.position.set(x, 0.13, 0.02);
      rig.add(rail);
    });

    const pinMaterial = new THREE.MeshStandardMaterial({ color: '#b77a43', metalness: 0.72, roughness: 0.28 });
    const pinGeometry = new THREE.CylinderGeometry(0.035, 0.035, 0.03, 14);
    const cardX = [-2.24, 0, 2.24];

    NOTES.forEach(function (note, index) {
      const group = new THREE.Group();
      group.position.set(cardX[index], 0.17, -0.18);
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(2.08, 0.15, 1.62),
        new THREE.MeshStandardMaterial({ color: '#e8deca', roughness: 0.86, metalness: 0.03 })
      );
      group.add(base);

      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(1.98, 1.52),
        new THREE.MeshStandardMaterial({ map: makeTexture(note, index), roughness: 0.94, metalness: 0 })
      );
      face.rotation.x = -Math.PI / 2;
      face.position.y = 0.078;
      group.add(face);

      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(2.09, 0.16, 1.63)),
        new THREE.LineBasicMaterial({ color: '#977b59', transparent: true, opacity: 0.8 })
      );
      group.add(edge);

      [[-0.94, -0.68], [0.94, -0.68], [-0.94, 0.68], [0.94, 0.68]].forEach(function (pos) {
        const pin = new THREE.Mesh(pinGeometry, pinMaterial);
        pin.position.set(pos[0], 0.095, pos[1]);
        group.add(pin);
      });

      rig.add(group);
      cards.push(group);
    });

    const connectorMaterial = new THREE.MeshStandardMaterial({ color: '#a9653f', metalness: 0.62, roughness: 0.4 });
    const wirePoints = [
      new THREE.Vector3(-3.22, 0.18, 1.05),
      new THREE.Vector3(-2.5, 0.25, 1.42),
      new THREE.Vector3(-1.0, 0.22, 1.42),
      new THREE.Vector3(0, 0.27, 1.12),
      new THREE.Vector3(1.15, 0.22, 1.42),
      new THREE.Vector3(2.5, 0.25, 1.42),
      new THREE.Vector3(3.2, 0.18, 1.05)
    ];
    const connector = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wirePoints), 56, 0.018, 6, false),
      connectorMaterial
    );
    rig.add(connector);

    const centerToken = new THREE.Mesh(
      new THREE.CylinderGeometry(0.27, 0.32, 0.16, 32),
      new THREE.MeshStandardMaterial({ color: '#b45f3a', metalness: 0.34, roughness: 0.5 })
    );
    centerToken.position.set(0, 0.28, 1.72);
    rig.add(centerToken);

    const tokenRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.34, 0.018, 8, 48),
      railMaterial
    );
    tokenRing.rotation.x = Math.PI / 2;
    tokenRing.position.set(0, 0.38, 1.72);
    rig.add(tokenRing);

    const legMaterial = new THREE.MeshStandardMaterial({ color: '#242724', roughness: 0.94 });
    [[-3.35, -1.9], [3.35, -1.9], [-3.35, 1.9], [3.35, 1.9]].forEach(function (pos) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.85, 0.16), legMaterial);
      leg.position.set(pos[0], -0.61, pos[1]);
      rig.add(leg);
    });

    const ambientDots = new THREE.Group();
    for (let i = 0; i < 34; i += 1) {
      const angle = (i / 34) * Math.PI * 2;
      const radius = 4.35 + (i % 3) * 0.06;
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.018 + (i % 4) * 0.004, 8, 8),
        new THREE.MeshBasicMaterial({ color: i % 5 === 0 ? '#b45f3a' : '#c9bda7', transparent: true, opacity: 0.7 })
      );
      dot.position.set(Math.cos(angle) * radius, 0.24 + (i % 4) * 0.018, Math.sin(angle) * radius * 0.58);
      ambientDots.add(dot);
    }
    rig.add(ambientDots);

    function selectCard(index) {
      cards.forEach(function (card, i) {
        const active = i === index;
        card.position.y = active ? 0.31 : 0.17;
        card.scale.setScalar(active ? 1.045 : 1);
      });
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }

    function render() {
      if (!renderer) return;
      renderer.render(scene, camera);
    }

    function animate() {
      raf = requestAnimationFrame(animate);
      if (!visible || document.visibilityState === 'hidden') return;
      if (autoRotate) rig.rotation.y += 0.0012;
      rig.rotation.y += (targetY - rig.rotation.y) * 0.025;
      rig.rotation.x += (targetX - rig.rotation.x) * 0.025;
      render();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resize();

    function onPointerDown(event) {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.classList.add('is-dragging');
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event) {
      const rect = stage.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (dragging) {
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        rig.rotation.y += dx * 0.006;
        rig.rotation.x = THREE.MathUtils.clamp(rig.rotation.x + dy * 0.002, -0.12, 0.12);
        lastX = event.clientX;
        lastY = event.clientY;
      } else {
        targetY = THREE.MathUtils.clamp(pointerX * 0.14, -0.15, 0.15);
        targetX = THREE.MathUtils.clamp(pointerY * 0.035, -0.04, 0.04);
      }
      render();
    }

    function onPointerUp() {
      dragging = false;
      canvas.classList.remove('is-dragging');
    }

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerUp);

    const visibilityObserver = new IntersectionObserver(function (entries) {
      visible = entries[0] ? entries[0].isIntersecting : true;
      if (visible && !autoRotate) render();
    }, { rootMargin: '120px' });
    visibilityObserver.observe(stage);

    if (motionButton) {
      motionButton.textContent = autoRotate ? 'AUTO ROTATION · ON' : 'AUTO ROTATION · OFF';
      motionButton.setAttribute('aria-pressed', String(autoRotate));
      motionButton.addEventListener('click', function () {
        autoRotate = !autoRotate;
        motionButton.textContent = autoRotate ? 'AUTO ROTATION · ON' : 'AUTO ROTATION · OFF';
        motionButton.setAttribute('aria-pressed', String(autoRotate));
        if (autoRotate && !raf) animate();
        if (!autoRotate) {
          cancelAnimationFrame(raf);
          raf = 0;
          render();
        } else {
          animate();
        }
      });
    }

    if (autoRotate) animate();
    else render();

    section._fieldJournalCleanup = function () {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerUp);
      renderer.dispose();
      scene.traverse(function (object) {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(function (material) {
            if (material.map) material.map.dispose();
            material.dispose();
          });
        }
      });
    };

    section._fieldJournalSelect = selectCard;
  } catch (error) {
    stage.classList.add('field-stage--fallback');
    if (canvas) canvas.hidden = true;
    if (motionButton) motionButton.hidden = true;
  }
}

export function initFieldJournal() {
  const oldSection = document.getElementById('proof');
  if (!oldSection) return;

  const section = document.createElement('section');
  section.className = 'field-journal';
  section.id = 'proof';
  section.setAttribute('aria-labelledby', 'field-journal-title');
  section.innerHTML = makeMarkup();
  oldSection.replaceWith(section);

  const navLink = document.querySelector('.site-nav a[href="#proof"]');
  if (navLink) navLink.innerHTML = '<span>04</span> Field notes';

  const noteButtons = Array.from(section.querySelectorAll('[data-note-index]'));
  const indexButtons = Array.from(section.querySelectorAll('[data-index-select]'));

  function select(index) {
    noteButtons.forEach(function (button, i) {
      const active = i === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    indexButtons.forEach(function (button, i) {
      const active = i === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (section._fieldJournalSelect) section._fieldJournalSelect(index);
  }

  noteButtons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      select(index);
    });
    button.addEventListener('dblclick', function () {
      window.open(NOTES[index].href, '_blank', 'noopener,noreferrer');
    });
    button.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        window.open(NOTES[index].href, '_blank', 'noopener,noreferrer');
      }
    });
  });

  indexButtons.forEach(function (button, index) {
    button.addEventListener('click', function () {
      select(index);
    });
  });

  initWorkbench(section);
  select(0);

  const revealNodes = section.querySelectorAll('.field-journal-topline, .field-journal-heading, .field-journal-grid, .field-journal-foot');
  revealNodes.forEach(function (node) {
    node.classList.add('reveal');
    if (!('IntersectionObserver' in window)) node.classList.add('is-visible');
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealNodes.forEach(function (node) { observer.observe(node); });
  }

  window.addEventListener('pagehide', function () {
    if (section._fieldJournalCleanup) section._fieldJournalCleanup();
  }, { once: true });
}
