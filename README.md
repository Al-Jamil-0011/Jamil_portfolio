# Abdullah Al Jamil — Portfolio

Vite + vanilla JavaScript + Three.js. No framework, no backend.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Deploy on Vercel

1. Push this folder to a GitHub repo (or replace the files in your current portfolio repo).
2. In Vercel, import the repo. Vercel detects **Vite** automatically:
   build command `npm run build`, output folder `dist`.
3. `vercel.json` already sends every page (`/about`, `/case-studies/tow`, …) to `index.html`,
   so direct links and refreshes work. Old links like `/resume` open the About page.

## Before you go live

- Put your resume at `public/resume.pdf` (the "Download my resume" button links to `/resume.pdf`).
- If your domain is not `abdullah-al-jamil-portfolio.vercel.app`, change it in `index.html`
  (canonical, og:url, og:image), `public/sitemap.xml` and `public/robots.txt`.

## Where to edit things

| What | File |
|---|---|
| Case studies (text, facts, links) | `src/data.js` → `CASES` |
| Other projects on the Projects tab | `src/data.js` → `PROJECTS` |
| Page text: hero, services, about, contact | `index.html` |
| Interactive demos inside case studies | `src/main.js` → `DEMO` |
| The 3D line and its shapes | `src/line.js` → `FORMS` |
| Colours, fonts, spacing | `src/base.css` (variables at the top), `src/extra.css` |

## Images

Project images live in `public/images/` as `.webp`, referenced by name in `src/data.js`
(for example `img:'tow'` → `public/images/tow.webp`). They were cropped from your current thumbnails;
export real screens from Figma at about 1600 px wide and keep the same file names for a sharper result.
`me.webp` is the round portrait used in the hero, the About page and the map pin.
`og.jpg` is the preview shown when the link is shared on LinkedIn or Facebook.

## Notes

- The contact form opens the visitor's email app with the message filled in. To receive messages
  directly instead, connect a service such as Formspree in `src/main.js` (search for `#form`).
- Motion respects the "reduce motion" setting on the visitor's device.
