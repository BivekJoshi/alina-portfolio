# Alina Maharjan — Advocate Portfolio

A professional, single-page portfolio website for **Alina Maharjan, LL.M. (Advocate)**, built with React + Vite.

Design: a classic legal aesthetic — deep navy with brass/gold accents, Playfair Display serif headings over a clean Inter body — conveying trust, authority, and professionalism.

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

## 🗂️ Project structure

```
public/
  favicon.svg                 # scales-of-justice site icon
  portrait-placeholder.svg    # shown until alina.jpg is added
src/
  components/                 # one file per section
    Navbar.jsx  Hero.jsx  About.jsx  Practice.jsx
    Experience.jsx  Education.jsx  Achievements.jsx
    Contact.jsx  Footer.jsx  Icons.jsx
  data/
    profile.js               # ← single source of truth for all content
  hooks/
    useScrollReveal.js        # scroll-into-view reveal animation
  App.jsx                     # composes the page
  App.css                     # component styles
  index.css                   # design tokens + reset
  main.jsx                    # entry point
```

## 🌐 Deploying

The build output in `dist/` is a static site — deploy it to **Netlify**,
**Vercel**, **GitHub Pages**, or any static host. With Netlify/Vercel, point the
build command to `npm run build` and the publish directory to `dist`.
