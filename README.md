# Vivek Das — 3D Engineering Portfolio

An editorial engineering portfolio built with Vite and Three.js. The visual language is an engineer's field journal: dark workshop surfaces, paper textures, measured typography, a rotating atlas of project plates, and a physical 3D desk where public milestones can be inspected.

## Experience

- **3D project atlas** — draggable, auto-rotating Three.js sphere wrapped with custom project plates.
- **Selected work** — filterable bento grid with case notes that describe the problem, implementation, stack, evidence, and links.
- **Field Journal** — a Three.js workbench with tactile milestone cards for Meta × PyTorch OpenEnv, OpenAI × Outskill, and Google DeepMind Bangalore. Select a record, drag the workbench, or turn auto-rotation off.
- **Signal lab** — an interactive canvas field that responds to pointer movement and tap pulses.
- **Editorial CV** — education, research, recognition, certifications, toolkit, and contact.
- **Accessibility and fallback** — semantic controls, keyboard selection, mobile layout, reduced-motion support, and a non-WebGL field-stage fallback.

## Run locally

    npm install
    npm run dev

Vite prints the local development URL (configured for port 3000).

Build and preview:

    npm run build
    npm run preview

## Project structure

    index.html                  Semantic page structure and content
    src/main.js                 Project data, case notes, filters, editions, boot
    src/scene.js                Three.js project sphere and project plates
    src/field-journal.js        Three.js field workbench and milestone interactions
    src/field-journal.css       Field Journal visual system and responsive rules
    src/lab.js                  Interactive signal-field canvas
    src/style.css               Main visual system and responsive styles
    public/                     Résumé, existing profile portraits, favicon
    worker.js                   Static asset worker for the Freebuff preview
    freebuff-site.json           Freebuff preview deployment manifest
    docs/CONTENT-AUDIT.md        Sources, claim boundaries, and content notes

## Content and evidence

The portfolio uses the existing repository portrait at public/linkedin-avatar.jpg; it does not scrape or rehost LinkedIn post images. LinkedIn post text is publicly indexed, but the profile's media is not reliably available without LinkedIn access. Public milestone links are supplied in the Field Journal.

Project case studies are written from the corresponding public repository READMEs where available. See the content audit for claim boundaries. In particular, BOHOK's Bengali and Marathi scores are explicitly identified as OPUS-MT baseline results, not fine-tuned-model results.

The Wall of Portfolios reference informed the emphasis on individual voice, strong typography, clear project storytelling, and meaningful interaction. This implementation is an original visual system; it does not copy its code, layouts, or portfolio assets.

## Edition parameter

Open a deterministic visual edition with one of these query parameters:

    ?edition=ember-grotesk
    ?edition=acid-serif
    ?edition=cobalt-grotesk
    ?edition=lilac-serif

The edition changes the accent ink and headline face. In the Field Journal, reduced-motion preferences disable automatic rotation by default.