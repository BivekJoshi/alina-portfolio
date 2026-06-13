# Alina Maharjan — Advocate Portfolio

A professional, interactive single-page portfolio for **Alina Maharjan, LL.M. (Advocate)**, built with React + Vite.

Design: a premium **Emerald & Gold** legal aesthetic — deep emerald green with prestige-gold accents on warm ivory, Playfair Display serif headings over a clean Inter body — conveying trust, balance, and authority.

**Stack:** React 19 · Vite · Tailwind CSS v4 · Framer Motion · Three.js (React Three Fiber + drei).

## ✨ Sections

- **Hero** — name, title, tagline, portrait, key stats, and call-to-action buttons
- **About** — professional profile, core competencies, and strengths
- **Practice Areas** — six focused service cards
- **Experience** — a vertical timeline of professional roles + training & courses
- **Education** — degrees, languages, and interests
- **Achievements** — leadership roles and recognition (JCI, municipality)
- **Contact** — phone, email, and office, with quick action buttons

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## 📸 Adding the photograph

Place the professional headshot in the `public/` folder, named exactly:

```
public/alina.jpg
```

It appears in the hero portrait. Until it's added, a styled placeholder is shown
automatically (no broken image). For best results use a portrait-orientation photo
(roughly 4:5), with the face in the upper portion of the frame.

To add a downloadable CV, drop a PDF at `public/Alina-Maharjan-CV.pdf`.

## ✏️ Editing the content

**All text lives in one file:** [`src/data/profile.js`](src/data/profile.js).
Update names, roles, descriptions, experience, education, etc. there — no need to
touch the components.

## 🎬 Animations

Built with [**Framer Motion**](https://motion.dev) (`motion`). Reusable building
blocks live in `src/animations/`:

- `variants.js` — shared transition presets (`fadeUp`, `fadeLeft`, `scaleIn`, `stagger`, …)
- `motion.jsx` — `<Reveal>`, `<StaggerGroup>` / `<StaggerItem>`, and an animated `<CountUp>`

Highlights: navbar slide-in, hero staggered entrance, count-up stats, a self-drawing
gold timeline, scroll-reveal on every section, spring hover on cards/buttons, a top
scroll-progress bar, and **3D tilt-on-cursor cards** (practice areas + achievements).
All motion respects `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`.

## 🪐 3D hero scene (Three.js)

`src/three/HeroScene.jsx` renders an interactive WebGL scene behind the hero —
floating gold + emerald shapes and a drifting gold-dust particle field that follow
the mouse with a smooth parallax. It is:

- **Lazy-loaded** as a separate chunk (`React.lazy`), so it never blocks first paint.
- **Guarded** — skipped for `prefers-reduced-motion` users and screens ≤ 640 px.

## 🎨 Theme & Tailwind

The Emerald & Gold palette is defined once in `src/index.css` as CSS variables and
exposed to Tailwind v4 via `@theme` (`bg-emerald-900`, `text-gold-500`, `font-serif`, …).
Change the brand colours in that one block to re-theme the whole site.

## 🗂️ Project structure

```
public/
  favicon.svg                 # scales-of-justice site icon
  alina.jpg                   # hero portrait (add your photo here)
src/
  animations/
    variants.js               # motion transition presets
    motion.jsx                # Reveal / Stagger / CountUp components
  components/                 # one file per section
    Navbar.jsx  Hero.jsx  About.jsx  Practice.jsx
    Experience.jsx  Education.jsx  Achievements.jsx
    Contact.jsx  Footer.jsx  ScrollProgress.jsx  Icons.jsx
  three/
    HeroScene.jsx             # interactive Three.js hero background
  data/
    profile.js               # ← single source of truth for all content
  App.jsx                     # composes the page
  App.css                     # component styles
  index.css                   # design tokens + reset
  main.jsx                    # entry point
```

## 🌐 Deploying

The build output in `dist/` is a static site — deploy it to **Netlify**,
**Vercel**, **GitHub Pages**, or any static host. With Netlify/Vercel, point the
build command to `npm run build` and the publish directory to `dist`.
