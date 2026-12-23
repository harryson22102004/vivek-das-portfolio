# Vivek Das — 3D Portfolio

A dark, 3D portfolio for Vivek Das, built with Vite and Three.js.

The design mixes three ideas:

- A rotating 3D sphere wrapped in project plates.
- A bento work grid with filters and full case-note pop-ups.
- An editorial paper section and a "Reprint" control that changes the ink colour and headline font.

## Live preview

[Open the current preview](https://vivek-das-portfolio-lclty3-preview.freebuff.site/)

## What is inside

- Hero with a draggable, auto-rotating Three.js project sphere.
- Eight selected project case notes with metrics, stack, source links, and live demos where public.
- Interactive "Shockwave Field" canvas lab.
- Resume section with experience, education, research papers, recognition, certifications, and toolkit.
- Public LinkedIn activity notes.
- Contact links, email copy button, and a downloadable PDF résumé.
- Responsive mobile layout and reduced-motion support.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:3000`).

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```text
index.html              Page structure and content
src/main.js             Project data, case notes, filters, editions
src/scene.js            Three.js sphere, tile painting, drag interaction
src/lab.js              Canvas dot-field experiment
src/style.css           Full visual system and responsive styles
public/                 Résumé PDF, profile photo, favicon
worker.js               Static asset worker for the Sites preview
freebuff-site.json      Preview deployment manifest
```

## Content sources

- Résumé PDF supplied by Vivek Das.
- Public GitHub profile: [harryson22102004](https://github.com/harryson22102004)
- Public LinkedIn profile: [vivek-das-1127a0368](https://www.linkedin.com/in/vivek-das-1127a0368/)
- Live project links found through public GitHub repositories.

The Vercel dashboard is login-protected, so its project list is not included. Only live links that are public through GitHub are shown.

## Edition parameter

The site picks a random print edition on a new visit. You can link to a specific one:

```text
?edition=ember-grotesk
?edition=acid-serif
?edition=cobalt-grotesk
?edition=lilac-serif
```

Available inks: `ember`, `acid`, `cobalt`, `lilac`. Available faces: `grotesk`, `serif`.
