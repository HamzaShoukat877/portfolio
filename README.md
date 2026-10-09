<div align="center">

# Hamza Shoukat | Developer Portfolio

**A fast, animated portfolio for a full-stack engineer, built with Next.js, TypeScript, Tailwind CSS and Framer Motion.**

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)

[Live demo](https://hamza-shoukat.vercel.app) · [LinkedIn](https://www.linkedin.com/in/hamza-shoukat-2a676b238/) · [GitHub](https://github.com/HamzaShoukat877)

</div>

<!-- Add a screenshot or GIF: save it as docs/preview.png and uncomment the line below.
![Portfolio preview](docs/preview.png)
-->

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Customization](#customization)
- [Animation reference](#animation-reference)
- [Accessibility and performance](#accessibility-and-performance)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [About the projects](#about-the-projects)
- [License](#license)
- [Contact](#contact)

## Features

**Motion and interaction**
- Intro loader with a 0 to 100 counter that slides away to reveal the page
- Masked word-by-word hero headline and a floating, typing code window
- Smooth, inertial scrolling with scroll-linked effects: progress bar, hero exit, parallax, a text sentence that lights up word by word, and a skills ticker that reacts to scroll speed
- Custom cursor that grows over links and shows "View" over project cards
- Spotlight cards, magnetic buttons, count-up stats and image wipe reveals

**Design and UX**
- Dark and light themes with a toggle, following the system setting on the first visit and remembering the choice afterwards
- Calm navy, blue and teal palette driven by CSS variables
- Fully responsive layout, from phones to wide desktops

**Engineering**
- App Router, TypeScript and Tailwind CSS
- All content lives in one data file, so updating the site never means touching the layout code
- Small, single-purpose components and a reusable smooth-scroll hook
- Honors `prefers-reduced-motion`

## Tech stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 14 (App Router), React 18 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3, CSS variables for theming |
| Animation | Framer Motion 11, Lenis (smooth scrolling) |
| Fonts | Manrope and Inter via `next/font` |
| Hosting | Vercel (any static or Node host works) |

## Architecture

```mermaid
flowchart TD
  P[page.tsx] --> BG[Background]
  P --> PL[Preloader]
  P --> CU[Cursor]
  P --> H[Header + ThemeToggle]
  P --> M[main]
  M --> HE[Hero + CodeCard]
  M --> MA[Marquee]
  M --> ST[Statement]
  M --> AB[About + Portrait]
  M --> PR[Projects]
  PR --> PC[ProjectCard]
  M --> SK[Stack]
  M --> CO[Contact + Magnet]
  D[(data.ts)] --> HE & MA & AB & PR & SK & CO
  SS[useSmoothScroll] --> P
```

`page.tsx` only assembles the page. Content comes from `data.ts`, and the shared building blocks (`Reveal`, `Spot`, `Parallax`, `Count`, `Magnet`) are reused across sections.

## Project structure

```text
.
├── app/
│   ├── components/      # Hero, About, Projects, ProjectCard, Stack, Contact,
│   │                    # Preloader, Cursor, Parallax, Reveal, Spot, Magnet, ...
│   ├── hooks/
│   │   └── useSmoothScroll.ts
│   ├── data.ts          # links, skills, experience, projects, code sample
│   ├── globals.css      # theme variables and shared effects
│   ├── layout.tsx       # fonts, metadata, theme init script
│   └── page.tsx         # page composition
├── public/
│   ├── projects/        # project illustrations (.svg) and image prompts
│   ├── me.jpg           # portrait
│   └── resume.pdf       # downloadable resume
├── tailwind.config.ts
├── postcss.config.js
└── package.json
```

## Getting started

**Prerequisites:** Node.js 18.17 or newer and npm.

```bash
git clone https://github.com/HamzaShoukat877/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Customization

| To change | Edit |
| --- | --- |
| Links, skills, experience, projects, code sample | `app/data.ts` |
| Hero, statement, about and contact text | `Hero.tsx`, `Statement.tsx`, `About.tsx`, `Contact.tsx` in `app/components/` |
| Colors (light and dark) | CSS variables at the top of `app/globals.css` |
| Fonts and page title | `app/layout.tsx` |
| Intro loader length | `duration` in `app/components/Preloader.tsx` |
| Portrait and resume | `public/me.jpg` and `public/resume.pdf` |

**Add a project** by adding an entry to `PROJECTS` in `app/data.ts`:

```ts
{ s: "my-app", n: "My App", t: "Next.js, TypeScript", d: "One-line description.", h: 210 }
```

- `s` is the image slug. The site shows `public/projects/my-app.jpg` if it exists, otherwise `my-app.svg`.
- `h` is the hue used for the fallback gradient.
- `href` is optional and makes the card link to a live site.

**Change the theme** by editing the RGB values in `globals.css`:

```css
:root { --bg: 248 250 252; --fg: 15 23 42; --acc: 37 99 235; --acc2: 15 118 110; }
.dark { --bg: 11 15 25;   --fg: 226 232 240; --acc: 96 165 250; --acc2: 45 212 191; }
```

## Animation reference

| Effect | File | Built with |
| --- | --- | --- |
| Intro loader | `Preloader.tsx` | Framer Motion |
| Masked hero headline | `Hero.tsx` | Framer Motion |
| Typing code window | `CodeCard.tsx` | React state, Framer Motion |
| Hero fade on scroll | `Hero.tsx` | `useScroll`, `useTransform` |
| Smooth scrolling | `hooks/useSmoothScroll.ts` | Lenis |
| Parallax | `Parallax.tsx` | `useScroll`, `useTransform` |
| Scroll-lit sentence | `Statement.tsx` | `useScroll`, `useTransform` |
| Speed-reactive ticker | `Marquee.tsx` | `useVelocity`, `useAnimationFrame` |
| Count-up numbers | `Count.tsx` | `animate`, `useInView` |
| Spotlight cards | `Spot.tsx`, `globals.css` | CSS variables, pointer position |
| Magnetic buttons | `Magnet.tsx` | `useSpring` |
| Custom cursor | `Cursor.tsx` | `useSpring`, pointer events |
| Image wipe reveals | `ProjectCard.tsx`, `Portrait.tsx` | `clip-path` animation |
| Progress bar and glow | `Background.tsx` | `useScroll`, CSS |
| Theme switch | `ThemeToggle.tsx`, `layout.tsx` | CSS variables, `localStorage` |

## Accessibility and performance

- Motion respects `prefers-reduced-motion`: the loader and custom cursor are skipped, smooth scrolling is off and the ticker stops.
- Touch devices keep their normal cursor.
- Keyboard focus is visible, and interactive controls have accessible labels.
- Fonts are self-hosted through `next/font`, and the project artwork is lightweight SVG.
- After deploying, check the live site with [PageSpeed Insights](https://pagespeed.web.dev/) or Chrome Lighthouse.

## Deployment

**Vercel (recommended)**

1. Push this repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Next.js is detected automatically.
3. Press **Deploy**. Every push to `main` redeploys the site.

Netlify and Cloudflare Pages also work. Add a custom domain from your hosting dashboard.

## Roadmap

- [ ] Show the intro loader once per session
- [ ] Lazy-load project images and use `next/image` for photos
- [ ] Reduce the cost of blur effects on low-end devices
- [ ] Add a contact form
- [ ] Add a short blog or case-study section

## About the projects

Client project names, logos and screenshots are intentionally withheld. Project cards use generic names and illustrations, and describe the work in general terms.

## License

The source code is released under the [MIT License](LICENSE). The portrait, resume and written content are personal and are not licensed for reuse.

## Contact

**Hamza Shoukat**, full-stack engineer

- LinkedIn: [hamza-shoukat](https://www.linkedin.com/in/hamza-shoukat-2a676b238/)
- GitHub: [@HamzaShoukat877](https://github.com/HamzaShoukat877)
- Email: [hamzashoukat129@gmail.com](mailto:hamzashoukat129@gmail.com)
