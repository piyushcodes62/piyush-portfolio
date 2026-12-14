# Piyush Barnawal — Personal Portfolio

A production-ready, responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS and Lucide icons.

**Piyush Barnawal — Aspiring Data Analyst | Business Intelligence | Web Development**

## Sections

- Hero with introduction, headline, description and three calls to action
- About with narrative and education details
- Work with four project cards, genuine screenshots and a keyboard-accessible screenshot lightbox
- Skills grouped into seven categories
- Resume with automatic file detection, a direct download link and a development upload area
- Let's Connect with contact channels and a validated mailto-based contact form

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

On Windows PowerShell, if `npm.ps1` execution is restricted, use `npm.cmd install` and `npm.cmd run dev`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript checks only |
| `npm run resume:import -- <path-to-pdf>` | Copy a resume PDF into `public/resume/` |

## Resume

The genuine resume is committed at `public/resume/Piyush_Barnawal_Resume.pdf` and is read-only for visitors — the Resume section shows only **Download Resume** and **Open PDF**. No resume content is generated or fabricated by the site.

To replace it in a future update, put the new PDF at `public/resume/Piyush_Barnawal_Resume.pdf` (or run `npm run resume:import -- C:\path\to\resume.pdf`), commit and push. The build generates `public/resume/status.json` from the presence of that file, so all buttons update automatically after deployment.

## Screenshot authenticity

All project images in `public/images/` were taken from Piyush's own work:

- `public/images/olist/` — genuine Power BI report exports from `powerBI REPORTS_SS` and Python EDA charts from `outputs/` in [Olist_Ecommerce_Analysis](https://github.com/piyushcodes62/Olist_Ecommerce_Analysis).
- `public/images/saveyourlife/` — screenshots captured from the live application at [saveyourlife-app.netlify.app](https://saveyourlife-app.netlify.app/) and its demo profile.

The HR Analytics and Banking Analytics cards use labelled placeholders because no genuine screenshots or links were provided. No stock photos, AI-generated dashboards or invented statistics are used.

## Deployment

The output is a static site in `dist/`. Deploy it to Netlify, Vercel, GitHub Pages or any static host.

```bash
npm run build
```

- **Netlify:** drag `dist/` onto Netlify Drop, or connect the repo with build command `npm run build` and publish directory `dist`.
- **Vercel:** import the repo; Vite is detected automatically.
- **GitHub Pages:** upload the contents of `dist/` (or use a deploy workflow).

Add the resume PDF before building so it is copied into `dist/resume/`.

This repository is connected to Vercel: every push to `main` triggers a production deployment automatically at https://piyush-barnawal.vercel.app.

## Accessibility and UX notes

- Semantic HTML, skip link, labelled controls and visible focus states
- Smooth scrolling with `scroll-margin-top` for the fixed header
- Light/dark theme toggle persisted in local storage, with system preference as the default
- Entrance animations respect `prefers-reduced-motion`
- Responsive navigation with a mobile menu and active-section highlighting
- Contact form validates input and opens the visitor's email client; it does not claim to send data
- SEO metadata and an SVG favicon in `index.html`

## Project structure

```text
src/
  components/   Reusable UI sections and helpers
  data/         Project and skill content
  lib/          Theme, resume detection and shared site data
  App.tsx       Page composition
  index.css     Tailwind layers and shared component classes
public/
  images/       Genuine project screenshots
  resume/       Place the resume PDF here
  favicon.svg
scripts/
  import-resume.mjs
vite.config.ts  React plugin + dev-only resume upload endpoint
```
