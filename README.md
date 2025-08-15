# React + Tailwind Portfolio (No Vite)

Pure **Create React App** + **TailwindCSS** portfolio template with simple reveal-on-scroll animations using Intersection Observer and Tailwind transitions.

## Quick Start

```bash
npm install
npm start
```

If Tailwind styles don't load initially, run:

```bash
npx tailwindcss init -p
```

## Customize

- Edit branding in:
  - `src/components/NavBar.js` (site name)
  - `src/sections/Hero.js` (headline, CTA)
  - `src/sections/About.js` (bio)
  - `src/sections/Skills.js` (skills list)
  - `src/data/projects.js` (projects)
  - `src/sections/Contact.js` (email/links)

## Deploy
- **Vercel** or **Netlify**: run `npm run build` and upload `build/`.
