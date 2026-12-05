# Shreya Rathore — portfolio

A plain React + Vite website (no Framer). Colours, type, spacing, radii and shadows all come from
`src/styles/tokens.css`, which mirrors the Figma design system (Primitives / Color / Layout / Typography).

## Run it
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in dist/
```
Deploy: push this folder to GitHub and import it on Vercel or Netlify (framework: Vite). No settings needed.

## Where to change things
| What | File |
|---|---|
| Hero cut-outs, their colours and bubble lines | `src/data/hero.ts` (images in `public/img/hero/`) |
| Case studies in the notebook | `src/data/projects.ts` |
| Sites, process steps, tools, favourites, "made of" stories, contact links, availability | `src/data/content.ts` |
| Colours / type / spacing | `src/styles/tokens.css` (change Figma first, then mirror here) |

Anything in `[square brackets]` is a placeholder waiting for your own words or pictures.
Add a site screenshot by putting the image in `public/img/` and adding `shot: "/img/your-file.webp"` to that site in `content.ts`.

## Doodles and comments
They are sent to the URL in `VITE_FORM_ENDPOINT` (for example a free Formspree form).
Create a file called `.env` with:
```
VITE_FORM_ENDPOINT=https://formspree.io/f/your-id
```
Without it, the buttons still work but tell visitors that sending isn't switched on yet.
Nothing appears on the site automatically: you approve doodles and comments, then add them yourself.

## Sections (top to bottom)
SiteNav · Hero · AboutScrapbook · SelectedWork (ported from the Framer code) ·
Sites · Process · Toolbox · Favourites · Playground · MadeOf · Contact · Footer (built from the HTML design).
