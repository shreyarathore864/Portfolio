# CLAUDE.md — Shreya Rathore's portfolio

Read this first. It is the hand-over from the long design-and-build chat in claude.ai.

## Who and what
- Owner: Shreya, final-year B.Tech CSE student (JECRC University, Jaipur), UI/UX designer, still early in her design journey.
- This is her story-driven "paper world" portfolio: a real coded website (React 18 + Vite + TypeScript, plain CSS). **No Framer, no Figma-designing.** The Framer code she supplied was ported to plain React.

## How to work with her (standing rules)
- Reply in **English** (she asked to stop Hinglish).
- **Change only what she asks.** Don't redesign, rename or "improve" other things.
- **Never invent personal details.** Anything in `[square brackets]` is a placeholder for her own words, links or pictures. Keep them.
- Fix and review your own work without making her report every small detail.
- Act as her design teacher: explain the reasoning behind choices and give honest feedback.
- Don't claim Figma and code auto-sync. They are mirrored by hand.
- She is on Windows (PowerShell), project at `D:\portforilo\portfolio-site`. Node.js is installed; `npm install` already ran.

## Commands
```
npm run dev      # http://localhost:5173
npm run build    # tsc --noEmit && vite build — run before saying a change is done
```

## Design system (follow exactly — it comes from her Figma file)
- All colours, type, spacing, radii and shadows are CSS variables in `src/styles/tokens.css`. Use `var(--token)`; **don't hard-code hex values** in components.
- Headings: **Patrick Hand** (matches her Figma design system). Body and small text: **Schoolbell** (handwriting). Self-hosted in `public/fonts/`, declared in `base.css`. Body font chosen to match the reference site taliahhh.com (Dec 2026); Figma body font is still Nunito until she updates it. The hero keeps Patrick Hand / Nunito (Framer-tuned).
- Headings are Title case (no all-caps). Section headings are always left-aligned.
- Type scale (desktop/tablet/mobile): section title 56/44/36, card title 26/24/22, eyebrow 20/19/18, body 19/18/17, small 16/16/15, label 14/14/13. Use these tokens only; don't add new sizes.
- Section padding: `--section-y` 80/64/48 for every section.
- Buttons: primary `.btn-default` (one main action per section), secondary `.btn-outline`, tertiary text link `ScribbleLink` / `.link-tertiary` (heading font, red, arrow).
- Palette: red `#E5262C` (primary), deep red `#B92727`, ink `#141414`, paper `#F7F4EE`, secondary `#F1EADC`, note `#FFFDF8`.
- Look: paper grain, hard ink shadows (`--shadow-hard-*`), hand-drawn scribbles, taped notes.
- Breakpoints: desktop ≥1024, tablet 600–1023, mobile <600 (token blocks in `tokens.css`).
- If a token must change, it changes in Figma first, then is mirrored in `tokens.css`.
- Six hero tones exist in code only (`--hero-tone-1..6`); not yet added to Figma.

## Layout
`src/App.tsx` renders, top to bottom:
SiteNav · Hero · AboutScrapbook · SelectedWork (these four ported from her Framer code) · Sites · Process · Toolbox · Favourites · Playground · MadeOf · Contact · Footer (these built from her HTML design).

| What | Where |
|---|---|
| Hero pictures, their tone colours and speech-bubble lines | `src/data/hero.ts` (images in `public/img/hero/`) |
| Hero layout and settings (poster scale, top space, etc.) | defaults in `src/sections/Hero.tsx` (large Framer port — edit with care) |
| Case studies | `src/data/projects.ts` |
| Work binder (notebook) | `src/sections/SelectedWork.tsx`; images `public/img/stickers/binder.webp` (desktop spread) and `binder-cut.webp` (phone/tablet, left page) |
| Sites, steps, tools, favourites, "made of", contact, availability | `src/data/content.ts` |
| Form sending | `src/lib/submit.ts` (uses `VITE_FORM_ENDPOINT`) |
| Shared UI (buttons, badges, fields, `.ph` placeholder) | `src/components/ui/` |
| Sections | `src/sections/<Name>.tsx` + `.css` |

Hero defaults currently match her latest Framer settings: characterX 4; poster scale 1.24 / 0.97 / 0.99 and top space 152 / 108 / 38 (desktop / tablet / mobile). Picture order: waving, pink shirt, mirror selfie, hands on hips, head tilted, portrait; bubbles: "Hi There!!", "Cool Right?!", "Say Cheese", "I'm Shreya", "Design Enthusiast", "Leave Your Comments!".

## Behaviour notes
- Doodles (Playground) and comments are posted to `VITE_FORM_ENDPOINT` (e.g. Formspree) via `.env`. Nothing is published automatically; she approves and adds them by hand.
- Mobile must not scroll sideways (`overflow-x: clip` on html/body). Check 390px and 820px after layout changes.
- Respect keyboard focus, the skip link and `prefers-reduced-motion`.

## Open items
- Set up the form endpoint (`VITE_FORM_ENDPOINT`).
- Replace `[bracketed]` placeholders: projects, stories, email/links, availability.
- Add site screenshots (`shot` field in `content.ts`) and project cover images.
- Optional: merge Toolbox and "Things I'm made of" (design suggestion made; she hasn't decided).
- Figma Desktop/Mobile landing frames still have a character-image placeholder; no tablet frame yet.
