import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/manrope';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './style.css';
import { initFieldJournal } from './field-journal.js';

import { initSphereScene } from './scene.js';
import { initSignalField } from './lab.js';

/* ─────────────────────────────────────────────────────────────
   Edition system: 4 ink colours × 2 headline faces
   ───────────────────────────────────────────────────────────── */

const INKS = [
  { id: 'ember', name: 'Ember', color: '#ff5b35', rgb: '255, 91, 53' },
  { id: 'acid', name: 'Acid', color: '#d7ff3f', rgb: '215, 255, 63' },
  { id: 'cobalt', name: 'Cobalt', color: '#7c96ff', rgb: '124, 150, 255' },
  { id: 'lilac', name: 'Lilac', color: '#c8a7ff', rgb: '200, 167, 255' },
];

const FACES = [
  {
    id: 'grotesk',
    name: 'Grotesk',
    font: '"Bricolage Grotesque Variable", sans-serif',
    weight: '700',
    style: 'normal',
    tracking: '-0.065em',
    line: '0.80',
  },
  {
    id: 'serif',
    name: 'Serif',
    font: '"Instrument Serif", serif',
    weight: '400',
    style: 'italic',
    tracking: '-0.025em',
    line: '0.86',
  },
];

const EDITIONS = INKS.flatMap((ink) =>
  FACES.map((face) => ({
    key: `${ink.id}-${face.id}`,
    ink,
    face,
  })),
);

let currentEdition = 0;
let sceneController = null;
let labController = null;

function applyEdition(index, { updateUrl = true } = {}) {
  const total = EDITIONS.length;
  currentEdition = ((index % total) + total) % total;
  const edition = EDITIONS[currentEdition];
  const root = document.documentElement;

  root.style.setProperty('--accent', edition.ink.color);
  root.style.setProperty('--accent-rgb', edition.ink.rgb);
  root.style.setProperty('--headline-font', edition.face.font);
  root.style.setProperty('--headline-weight', edition.face.weight);
  root.style.setProperty('--headline-style', edition.face.style);
  root.style.setProperty('--headline-tracking', edition.face.tracking);
  root.style.setProperty('--headline-line', edition.face.line);

  const label = `Edition ${String(currentEdition + 1).padStart(2, '0')} · ${edition.ink.name} / ${edition.face.name}`;
  document.querySelectorAll('[data-edition-label]').forEach((node) => {
    node.textContent = label;
  });
  document.querySelectorAll('[data-edition-name]').forEach((node) => {
    node.textContent = `${edition.ink.name} / ${edition.face.name}`;
  });

  if (sceneController) sceneController.setAccent(edition.ink.color);
  if (labController) labController.setAccent(edition.ink.color);

  try {
    sessionStorage.setItem('vd-edition', edition.key);
  } catch {
    /* Session storage can be blocked; the edition still works for this page. */
  }

  if (updateUrl) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('edition', edition.key);
      window.history.replaceState(null, '', url);
    } catch {
      /* History updates are optional. */
    }
  }
}

function chooseInitialEdition() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = EDITIONS.findIndex((edition) => edition.key === params.get('edition'));
  if (fromUrl >= 0) return fromUrl;

  try {
    const stored = sessionStorage.getItem('vd-edition');
    const fromSession = EDITIONS.findIndex((edition) => edition.key === stored);
    if (fromSession >= 0) return fromSession;
  } catch {
    /* Ignore blocked storage. */
  }

  return Math.floor(Math.random() * EDITIONS.length);
}

/* ─────────────────────────────────────────────────────────────
   Project data
   ───────────────────────────────────────────────────────────── */

const PROJECTS = [
  {
    id: 'neuralrag',
    no: '01',
    title: 'NeuralRAG',
    kind: 'AI Systems',
    year: '2026',
    category: 'ai',
    size: 'xl',
    art: 'rag',
    flag: 'Featured build',
    desc: 'Enterprise RAG that answers with evidence, not guesses.',
    tagline: 'Grounded answers. Parallel retrieval. Zero guesswork.',
    stack: ['FastAPI', 'React', 'LangChain', 'LangGraph', 'FAISS', 'AWS'],
    metrics: [
      ['Async', 'streaming responses'],
      ['Parallel', 'multi-agent retrieval'],
      ['Grounded', 'rerank + cite'],
    ],
    problem:
      'Useful knowledge is trapped in long documents. A plain chatbot skips the evidence and invents the rest. I wanted a retrieval pipeline that stays fast under real questions and keeps every answer tied to source material.',
    built:
      'An end-to-end RAG system with document ingestion, semantic chunking, vector retrieval, reranking, and grounded LLM generation. I added async FastAPI streaming and LangGraph multi-agent orchestration so retrieval branches run in parallel and answer latency stays low.',
    note: 'Built as a production-style portfolio system. The core stack is described in my résumé; the public code is available on request.',
    links: [
      { label: 'GitHub profile', href: 'https://github.com/harryson22102004', external: true },
      { label: 'Ask me about NeuralRAG', href: 'mailto:vivekdas2004.agt@gmail.com?subject=NeuralRAG%20question', external: false },
    ],
  },
  {
    id: 'razorguard',
    no: '02',
    title: 'RazorGuard',
    kind: 'Trust & Safety',
    year: '2026',
    category: 'product',
    size: 'wide',
    art: 'razor',
    flag: 'Live demo',
    desc: 'A risk control plane for agentic checkout. Entity graph, causal replay, human gate, audit chain.',
    tagline: 'When 37 first-day checkouts share 4 IPs, the cash-out is the refund.',
    stack: ['TypeScript', 'Next.js', 'Entity graph', 'Causal replay', 'SHA-256 audit'],
    metrics: [
      ['~97%', 'precision on test fixture'],
      ['~99%', 'recall on test fixture'],
      ['0%', 'recall without graph features'],
    ],
    problem:
      'Payment fraud does not arrive one suspicious order at a time. A ring can look harmless in isolation and only becomes obvious across shared devices, tokens, addresses, and refund behaviour. The Razorpay AI Buildathon Track 02 brief asked for an AI risk manager that works in that world.',
    built:
      'A merchant-side graph and scoring engine with an interactive proof suite, identity graph, causal replay, policy counterfactuals, UAP agent passports, and a human-gated response. Every money action is bounded and written to a SHA-256 hash chain. A graph ablation shows recall drops to zero without cluster features.',
    note: 'Built on a synthetic, test-mode fixture for the Razorpay AI Buildathon — not live Razorpay production volume. Scores come from the deterministic time-split evaluation included in the repository.',
    links: [
      { label: 'Open live demo', href: 'https://razorguard.vercel.app', external: true },
      { label: 'View source', href: 'https://github.com/harryson22102004/razorguard', external: true },
    ],
  },
  {
    id: 'chronospace',
    no: '03',
    title: 'ChronoSpace',
    kind: 'Spatial AI',
    year: '2026',
    category: 'ai',
    size: 'tall',
    art: 'chrono',
    desc: 'Step into a photograph while keeping what is observed, estimated, and imagined apart.',
    tagline: 'A photograph is a window. ChronoSpace lets you step inside — honestly.',
    stack: ['Next.js', 'TypeScript', 'Python', 'Depth Anything V2', 'Docker'],
    metrics: [
      ['Local', 'depth estimation'],
      ['Per-region', 'provenance records'],
      ['Clamped', '3D view'],
    ],
    problem:
      'Turning a flat photo into a 3D scene usually hides a big question: which pixels are real, which are guessed, and which are invented? For memory and evidence, that distinction matters more than spectacle.',
    built:
      'An evidence-aware spatial memory. Upload a photograph and a local vision service estimates relative depth with Depth Anything V2 Small, splits regions, and opens a clamped 3D view. Each region keeps a provenance record — observed, estimated, generated, or human testimony. A Truth Lens recolours the mesh to match, and a spatial agent can only answer from those records.',
    note: 'The optional Meta Model API path activates only when a key is supplied and consent is given. The local engine runs without it.',
    links: [
      { label: 'View source', href: 'https://github.com/harryson22102004/chronospace', external: true },
    ],
  },
  {
    id: 'agents',
    no: '04',
    title: 'Multi-Agent AI',
    kind: 'Agent Systems',
    year: '2026',
    category: 'ai',
    size: 'std',
    art: 'agents',
    desc: 'Planner, researcher, coder, and reviewer agents that share state and hand work to each other.',
    tagline: 'Four specialist agents. One shared state.',
    stack: ['Python', 'LangGraph', 'GPT-4', 'FastAPI', 'REST APIs'],
    metrics: [
      ['4', 'specialist agent roles'],
      ['Shared', 'state + task delegation'],
      ['Modular', 'FastAPI services'],
    ],
    problem:
      'A single model prompt tries to plan, research, write code, and review at the same time. Quality drops when one context has to hold every role and no step checks another.',
    built:
      'A collaborative system with planner, researcher, coder, and reviewer agents. Each role has a clear job, works through shared state, and delegates tasks through coordinated workflows. Modular FastAPI services expose research synthesis, reasoning, coding, and automated review.',
    links: [
      { label: 'View source', href: 'https://github.com/harryson22102004/Multi-Agent-Collaborative-AI-System', external: true },
    ],
  },
  {
    id: 'bohok',
    no: '05',
    title: 'BOHOK',
    kind: 'Language Research',
    year: '2026',
    category: 'ai',
    size: 'std',
    art: 'bohok',
    paper: true,
    desc: 'Data-centric machine translation for underrepresented Indian and indigenous languages.',
    tagline: 'Low-resource does not mean low value.',
    stack: ['Python', 'Hugging Face', 'OPUS-MT', 'pytest'],
    metrics: [
      ['22.58', 'BLEU · Bengali → English'],
      ['27.32', 'BLEU · Marathi → English'],
      ['19', 'passing tests'],
    ],
    problem:
      'Most translation tooling is optimised for a handful of high-resource languages. Indian and indigenous languages are often left with small scratch models that produce unusable output — and nobody measures the gap honestly.',
    built:
      'A data audit, preparation pipeline, CPU training pilot, and reproducible evaluation suite. Bengali → English and Marathi → English scores are from the unmodified Helsinki-NLP OPUS-MT baselines on a 40-sentence OPUS-100 sample; they are not fine-tuned-model results. The separate scratch pilot for low-resource languages remains exploratory, with weak held-out scores documented in the repository.',
    note: 'The 22.58 / 44.22 Bengali and 27.32 / 39.29 Marathi BLEU / chrF++ scores are OPUS-MT baseline results on a 40-sentence OPUS-100 sample—not a claim of fine-tuning or production translation quality. The low-resource scratch pilot is explicitly marked as not yet usable.',
    links: [
      { label: 'View source', href: 'https://github.com/harryson22102004/bohok', external: true },
      { label: 'Model checkpoint', href: 'https://huggingface.co/vivekharry/bohok-indic-translation', external: true },
    ],
  },
  {
    id: 'fitcheck',
    no: '06',
    title: 'Fit Check',
    kind: 'Computer Vision',
    year: '2026',
    category: 'product',
    size: 'std',
    art: 'fit',
    flag: 'Live demo',
    desc: 'Face-recognition attendance with late rules, daily records, and CSV + PDF reports.',
    tagline: 'A webcam, a face match, and a register that maintains itself.',
    stack: ['FastAPI', 'SQLite', 'face-api.js', 'Jinja2', 'ReportLab'],
    metrics: [
      ['Face', 'recognition attendance'],
      ['1 row', 'per student per day'],
      ['CSV + PDF', 'report exports'],
    ],
    problem:
      'Manual attendance is slow, easy to game, and hard to report on. A simple face match is not enough — the system also has to know what counts as present, late, or absent.',
    built:
      'A smart attendance system with webcam enrolment and face matching. It enforces one row per student per day, applies Present / Late / Absent logic against configurable class windows, and exports CSV and PDF reports. The local app uses SQLite and needs no cloud account.',
    links: [
      { label: 'Open live demo', href: 'https://fit-check-neon.vercel.app', external: true },
      { label: 'View source', href: 'https://github.com/harryson22102004/fit-check', external: true },
    ],
  },
  {
    id: 'fraud',
    no: '07',
    title: 'Fraud Engine',
    kind: 'ML Systems',
    year: '2026',
    category: 'ai',
    size: 'std',
    art: 'fraud',
    desc: 'Imbalanced classification with real-time API serving, under 100 ms per prediction.',
    tagline: '92% precision, without making the user wait.',
    stack: ['Python', 'XGBoost', 'Flask', 'Redis', 'scikit-learn'],
    metrics: [
      ['92%', 'precision'],
      ['<100 ms', 'prediction latency'],
      ['Real-time', 'API serving'],
    ],
    problem:
      'Fraud data is heavily imbalanced. A model can look accurate by saying “not fraud” every time, and a slow model is useless at the moment a transaction is authorised.',
    built:
      'An end-to-end fraud detection pipeline with feature engineering, imbalanced classification, and a real-time serving API. Redis caching keeps inference fast, while precision, recall, F1, and ROC/PR analysis show where the model actually earns its keep.',
    links: [
      { label: 'View source', href: 'https://github.com/harryson22102004/Real-time-Fraud-Detection-System', external: true },
    ],
  },
  {
    id: 'cloud',
    no: '08',
    title: 'Cloud Native Core',
    kind: 'Distributed Systems',
    year: '2026',
    category: 'systems',
    size: 'wide',
    art: 'cloud',
    desc: 'Event-driven microservices with RabbitMQ, containers, Kubernetes, and automated CI/CD.',
    tagline: 'Loose services. Reliable delivery.',
    stack: ['.NET Core', 'Azure', 'Docker', 'Kubernetes', 'RabbitMQ', 'GitHub Actions'],
    metrics: [
      ['Event-driven', 'RabbitMQ messaging'],
      ['Containerised', 'Docker + Kubernetes'],
      ['Automated', 'GitHub Actions CI/CD'],
    ],
    problem:
      'A single service becomes a bottleneck when orders, payments, and notifications need to scale on their own schedules. Failures in one path should not stop the rest of the system.',
    built:
      'A containerised, event-driven microservices application. Services communicate through RabbitMQ, run on Kubernetes, and ship through GitHub Actions pipelines. The architecture keeps order processing and downstream work decoupled and independently deployable.',
    links: [
      { label: 'View source', href: 'https://github.com/harryson22102004/Cloud-Native-Microservices-App', external: true },
    ],
  },

  {
    id: 'acadeguard',
    no: '09',
    title: 'Acade Guard',
    kind: 'Education Intelligence',
    year: '2026',
    category: 'product',
    size: 'wide',
    art: 'acade',
    flag: 'Profile-listed project',
    desc: 'Student-risk signals from grades, attendance, and backlogs.',
    tagline: 'An early-warning system for academic support — not a verdict.',
    stack: ['Python API', 'Machine Learning', 'Role-based UI', 'Vercel'],
    metrics: [
      ['GPA + attendance', 'student signals'],
      ['High / medium / low', 'risk classification'],
      ['Counselling', 'intervention workflow'],
    ],
    problem:
      'Academic risk is rarely visible in a single number. A change in attendance, a backlog, and a falling GPA can point to a student who needs support before the semester is lost.',
    built:
      'The public LinkedIn project entry describes a full-stack system that analyses GPA, attendance, and backlogs with a trained machine-learning model. It includes role-based administrator and student dashboards, high / medium / low risk labels, AI-generated intervention suggestions, and a counselling-management workflow backed by a serverless Python API.',
    note: 'Listed in the public LinkedIn Projects section. No public source repository or demo link was attached to the profile entry at review time.',
    links: [
      { label: 'LinkedIn project listing', href: 'https://www.linkedin.com/in/vivek-das-1127a0368/', external: true },
    ],
  },
  {
    id: 'mednexus',
    no: '10',
    title: 'MedNexus',
    kind: 'Healthcare Product',
    year: '2026',
    category: 'product',
    size: 'std',
    art: 'mednexus',
    flag: 'Profile-listed project',
    desc: 'A unified workspace for symptom triage, health documents, and care navigation.',
    tagline: 'Connect a symptom, a document, and the next useful step.',
    stack: ['React / Vite', 'FastAPI', 'Gemini workflows', 'OCR'],
    metrics: [
      ['Symptom triage', 'health information'],
      ['Prescription OCR', 'document intake'],
      ['Care-finding', 'navigation tools'],
    ],
    problem:
      'Health information can be scattered across symptoms, reports, prescriptions, and different care-finding tools. The project listing frames MedNexus as one place to bring those workflows together.',
    built:
      'The public LinkedIn project entry describes a React / Vite frontend with a FastAPI backend and Gemini-powered workflows for symptom triage, medical-file analysis, prescription OCR, drug-interaction checking, disease-detection and genomics insights, and care-finding. It also describes a live health-check experience.',
    note: 'Listed in the public LinkedIn Projects section. This is a portfolio project description, not a claim of clinical validation, regulatory clearance, or diagnostic use; no public source repository was linked in the profile entry.',
    links: [
      { label: 'LinkedIn project listing', href: 'https://www.linkedin.com/in/vivek-das-1127a0368/', external: true },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   Card artwork
   ───────────────────────────────────────────────────────────── */

function artFor(type) {
  switch (type) {
    case 'rag':
      return `
        <div class="art art-rag">
          <div class="rag-grid" aria-hidden="true"></div>
          <span class="art-kicker">Retrieve · rerank · reason</span>
          <div class="rag-orbit rag-orbit--a" aria-hidden="true"></div>
          <div class="rag-orbit rag-orbit--b" aria-hidden="true"></div>
          <div class="rag-orbit rag-orbit--c" aria-hidden="true"></div>
          <div class="rag-core" aria-hidden="true">RAG</div>
          <i class="rag-node rag-node--a" aria-hidden="true"></i>
          <i class="rag-node rag-node--b" aria-hidden="true"></i>
          <i class="rag-node rag-node--c" aria-hidden="true"></i>
        </div>`;

    case 'razor':
      return `
        <div class="art art-razor">
          <div class="razor-grid" aria-hidden="true"></div>
          <svg class="razor-graph" viewBox="0 0 320 210" fill="none" aria-hidden="true">
            <g stroke="rgba(244,241,234,.28)" stroke-width="1">
              <path d="M42 154 L98 74 L152 112 L210 48 L278 92"/>
              <path d="M98 74 L108 164 L170 178 L242 148 L278 92"/>
              <path d="M152 112 L170 178"/>
              <path d="M210 48 L242 148"/>
              <path d="M42 154 L108 164"/>
            </g>
            <g fill="#ff5b35">
              <circle cx="42" cy="154" r="5"/>
              <circle cx="152" cy="112" r="6"/>
              <circle cx="278" cy="92" r="5"/>
              <circle cx="242" cy="148" r="5"/>
            </g>
            <g fill="#f4f1ea">
              <circle cx="98" cy="74" r="4"/>
              <circle cx="210" cy="48" r="4"/>
              <circle cx="108" cy="164" r="4"/>
              <circle cx="170" cy="178" r="4"/>
            </g>
            <circle cx="152" cy="112" r="17" stroke="rgba(255,91,53,.55)" stroke-width="1"/>
            <circle cx="152" cy="112" r="30" stroke="rgba(255,91,53,.22)" stroke-width="1" stroke-dasharray="4 6"/>
          </svg>
          <div class="razor-score">
            <span>Graph score</span>
            <strong>0.03</strong>
            <em>Low risk</em>
          </div>
        </div>`;

    case 'chrono':
      return `
        <div class="art art-chrono">
          <span class="art-kicker">Observed / estimated / imagined</span>
          <div class="chrono-stack" aria-hidden="true">
            <i class="chrono-layer" style="--i: 0"></i>
            <i class="chrono-layer" style="--i: 1"></i>
            <i class="chrono-layer" style="--i: 2"></i>
            <i class="chrono-layer" style="--i: 3"></i>
            <i class="chrono-layer" style="--i: 4"></i>
            <span class="chrono-dot"></span>
          </div>
          <div class="chrono-legend" aria-hidden="true">
            <span><i></i> Real pixels</span>
            <span><i></i> Guesswork</span>
          </div>
        </div>`;

    case 'agents':
      return `
        <div class="art art-agents">
          <div class="agents-cluster" aria-hidden="true">
            <span class="agent-chip agent-chip--plan"><b>01</b>Planner</span>
            <span class="agent-chip agent-chip--research"><b>02</b>Researcher</span>
            <span class="agent-chip agent-chip--code"><b>03</b>Coder</span>
            <span class="agent-chip agent-chip--review"><b>04</b>Reviewer</span>
            <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M58 24 H142 M58 78 H142 M42 38 V64 M160 38 V64" fill="none" stroke="rgba(255,91,53,.55)" stroke-width="1.4" stroke-dasharray="4 5"/>
            </svg>
          </div>
        </div>`;

    case 'bohok':
      return `
        <div class="art art-bohok art--paper">
          <div class="bohok-rules" aria-hidden="true"></div>
          <span class="bohok-word" aria-hidden="true">BOHOK</span>
          <span class="bohok-stamp" aria-hidden="true">bn → en<br />22.58 BLEU</span>
        </div>`;

    case 'fit':
      return `
        <div class="art art-fit">
          <span class="art-kicker">Face match / 0.91</span>
          <div class="fit-scanner" aria-hidden="true">
            <i class="fit-corner fit-corner--tl"></i>
            <i class="fit-corner fit-corner--tr"></i>
            <i class="fit-corner fit-corner--bl"></i>
            <i class="fit-corner fit-corner--br"></i>
            <span class="fit-head"></span>
            <span class="fit-shoulders"></span>
            <span class="fit-line"></span>
          </div>
        </div>`;

    case 'fraud':
      return `
        <div class="art art-fraud">
          <span class="art-kicker">Real-time inference</span>
          <div class="fraud-metric" aria-hidden="true"><strong>92%</strong><span>precision</span></div>
          <div class="fraud-bars" aria-hidden="true">
            <i style="--h: 34%"></i><i style="--h: 58%"></i><i style="--h: 46%"></i><i style="--h: 76%"></i><i style="--h: 62%"></i><i style="--h: 94%"></i><i style="--h: 72%"></i><i style="--h: 84%"></i>
          </div>
          <span class="fraud-latency" aria-hidden="true"><i></i> &lt;100 ms</span>
        </div>`;

    case 'cloud':
      return `
        <div class="art art-cloud">
          <div class="cloud-grid" aria-hidden="true"></div>
          <div class="cloud-blocks" aria-hidden="true">
            <span class="cloud-block cloud-block--a"><i>API</i></span>
            <span class="cloud-block cloud-block--b"><i>QUEUE</i></span>
            <span class="cloud-block cloud-block--c"><i>WORKER</i></span>
            <span class="cloud-block cloud-block--d"><i>DATA</i></span>
            <svg viewBox="0 0 260 170" preserveAspectRatio="none">
              <path d="M78 42 H170 M78 42 L118 92 M170 42 L158 110 M118 92 H158" fill="none" stroke="rgba(124,150,255,.7)" stroke-width="1.5" stroke-dasharray="5 6"/>
            </svg>
          </div>
        </div>`;

    case 'acade':
      return `
        <div class="art art-acade">
          <span class="art-kicker">EARLY SUPPORT / NOT A VERDICT</span>
          <div class="acade-report">
            <div class="acade-report-head"><b>ACADEMIC SIGNALS</b><span>01 / 03</span></div>
            <div class="acade-score"><strong>RISK</strong><em>CLASSIFIER</em></div>
            <div class="acade-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div class="acade-labels"><span>ATTENDANCE</span><span>GPA</span><span>BACKLOGS</span></div>
            <div class="acade-route"><span>SUPPORT SIGNAL</span><b>→ COUNSELLING</b></div>
          </div>
        </div>`;

    case 'mednexus':
      return `
        <div class="art art-mednexus">
          <span class="art-kicker">CARE INFORMATION / ONE WORKSPACE</span>
          <div class="mednexus-orbit" aria-hidden="true"></div>
          <div class="mednexus-cross" aria-hidden="true"><i></i><b></b></div>
          <div class="mednexus-panel">
            <span>INTAKE / 001</span>
            <strong>MED<span>NEXUS</span></strong>
            <div><i>01</i> SYMPTOM TRIAGE</div>
            <div><i>02</i> PRESCRIPTION OCR</div>
            <div><i>03</i> CARE NAVIGATION</div>
          </div>
        </div>`;

    default:
      return '';
  }
}

/* ─────────────────────────────────────────────────────────────
   Render work grid
   ───────────────────────────────────────────────────────────── */

const workGrid = document.getElementById('work-grid');
const workCount = document.getElementById('work-count');

function cardTemplate(project) {
  const stack = project.stack.slice(0, 3).map((item) => `<li>${item}</li>`).join('');
  return `
    <article
      class="bento-card bento-card--${project.id} bento-card--${project.size}${project.paper ? ' bento-card--paper' : ''}"
      data-category="${project.category}"
      data-project="${project.id}"
      tabindex="0"
      role="button"
      aria-label="Open case note for ${project.title}"
    >
      ${artFor(project.art)}
      ${project.flag ? `<span class="card-flag">${project.flag}</span>` : ''}
      <div class="bento-meta">
        <span>[ ${project.no} ]</span>
        <span>${project.kind} · ${project.year}</span>
      </div>
      <div class="bento-body">
        <h3 class="bento-title">${project.title}</h3>
        <p class="bento-desc">${project.desc}</p>
        <ul class="tag-row" aria-label="Main stack">${stack}</ul>
        <span class="bento-cta">Read case note <span class="arrow" aria-hidden="true">↗</span></span>
      </div>
    </article>`;
}

function renderWork() {
  if (!workGrid) return;

  const moreCard = `
    <article class="bento-card bento-card--wide bento-card--more" data-category="extra">
      <div class="art art-more" aria-hidden="true">
        <span class="more-count">OPEN</span>
        <span class="more-orbit"></span>
      </div>
      <div class="bento-meta">
        <span>[ + ]</span>
        <span>Open archive · GitHub</span>
      </div>
      <div class="bento-body">
        <h3 class="bento-title">The archive keeps growing.</h3>
        <p class="bento-desc">An open archive of experiments in compilers, CUDA, LLMs, vision, systems, and the web.</p>
        <a class="bento-cta" href="https://github.com/harryson22102004" target="_blank" rel="noopener noreferrer">
          Browse all repositories <span class="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </article>`;

  workGrid.innerHTML = PROJECTS.map(cardTemplate).join('') + moreCard;

  workGrid.querySelectorAll('[data-project]').forEach((card) => {
    const open = () => openCase(card.dataset.project);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   Filters
   ───────────────────────────────────────────────────────────── */

function initFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-button'));
  if (!buttons.length || !workGrid) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      buttons.forEach((other) => {
        const active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });

      let visible = 0;
      workGrid.querySelectorAll('.bento-card').forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' ? true : category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });

      if (workCount) {
        workCount.textContent = `Showing ${String(visible).padStart(2, '0')} of ${String(PROJECTS.length).padStart(2, '0')}`;
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   Case dialog
   ───────────────────────────────────────────────────────────── */

const dialog = document.getElementById('case-dialog');
const caseContent = document.getElementById('case-content');
let lastFocused = null;

function openCase(id) {
  const project = PROJECTS.find((item) => item.id === id);
  if (!project || !dialog || !caseContent) return;

  lastFocused = document.activeElement;

  const metrics = project.metrics
    .map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`)
    .join('');

  const stack = project.stack.map((item) => `<li>${item}</li>`).join('');

  const links = project.links
    .map(
      (link) =>
        `<a class="case-link${link.external ? '' : ' case-link--ghost'}" href="${link.href}"${
          link.external ? ' target="_blank" rel="noopener noreferrer"' : ''
        }>${link.label} <span aria-hidden="true">${link.external ? '↗' : '→'}</span></a>`,
    )
    .join('');

  caseContent.innerHTML = `
    <button class="case-close" type="button" aria-label="Close case note">
      <span>Close</span> <i aria-hidden="true">✕</i>
    </button>
    <div class="case-head">
      <p class="case-kicker">[ ${project.no} ] — ${project.kind} · ${project.year}</p>
      <h2 class="case-title" id="case-title">${project.title}</h2>
      <p class="case-tagline">${project.tagline}</p>
    </div>
    <div class="case-metrics">${metrics}</div>
    <div class="case-cols">
      <div>
        <h3><span>01</span> The problem</h3>
        <p>${project.problem}</p>
      </div>
      <div>
        <h3><span>02</span> What I built</h3>
        <p>${project.built}</p>
      </div>
    </div>
    <div class="case-stack">
      <span>Stack</span>
      <ul>${stack}</ul>
    </div>
    ${project.note ? `<p class="case-note"><span aria-hidden="true">↳</span> ${project.note}</p>` : ''}
    <div class="case-links">${links}</div>
  `;

  caseContent.querySelector('.case-close').addEventListener('click', () => dialog.close());

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  document.body.classList.add('modal-open');
  caseContent.scrollTop = 0;
}

if (dialog) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   UI: header, menu, reveal, toast, copy email
   ───────────────────────────────────────────────────────────── */

function initHeader() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.menu-label').textContent = 'Menu';
    document.body.classList.remove('menu-open');
  };

  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    document.body.classList.toggle('menu-open', open);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) close();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000 && nav.classList.contains('is-open')) close();
  });
}

function initReveal() {
  const items = Array.from(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  items.forEach((item) => observer.observe(item));
}

let toastTimer = 0;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

function initCopyEmail() {
  const button = document.getElementById('copy-email');
  if (!button) return;

  button.addEventListener('click', async () => {
    const email = button.dataset.email || 'vivekdas2004.agt@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      button.classList.add('is-copied');
      button.querySelector('span').textContent = '✓';
      showToast('Email copied to clipboard.');
      window.setTimeout(() => {
        button.classList.remove('is-copied');
        button.querySelector('span').textContent = '⧉';
      }, 2200);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

/* ─────────────────────────────────────────────────────────────
   Boot
   ───────────────────────────────────────────────────────────── */

async function boot() {
  document.documentElement.classList.add('js');

  try {
    await document.fonts.ready;
  } catch {
    /* Fonts fall back cleanly. */
  }

  document.getElementById('year')?.replaceChildren(String(new Date().getFullYear()));

  renderWork();
  initFilters();
  initHeader();
  initMenu();
  initCopyEmail();
  initFieldJournal();
  initReveal();

  // Start with Ember / Grotesk before WebGL paints so the first frame matches.
  applyEdition(chooseInitialEdition(), { updateUrl: true });

  const hero = document.getElementById('top');
  const sphereCanvas = document.getElementById('sphere-canvas');
  if (hero && sphereCanvas) {
    sceneController = initSphereScene({
      canvas: sphereCanvas,
      hero,
      getAccent: () => EDITIONS[currentEdition].ink.color,
    });
  }

  labController = initSignalField({
    canvas: document.getElementById('lab-canvas'),
    readout: document.getElementById('lab-readout'),
    resetButton: document.getElementById('lab-reset'),
    getAccent: () => EDITIONS[currentEdition].ink.color,
  });

  document.querySelectorAll('[data-reprint]').forEach((button) => {
    button.addEventListener('click', () => {
      applyEdition(currentEdition + 1, { updateUrl: true });
    });
  });
}

boot();
