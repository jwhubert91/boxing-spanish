# Boxeo

A mobile-first PWA that teaches the fundamentals of boxing and the Spanish a coach uses, for English speakers. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Run it

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123.

## Put it on a phone

Host the folder on any static HTTPS host (GitHub Pages, Netlify, Cloudflare Pages). Open the URL on the phone, then Share → Add to Home Screen (iOS) or menu → Install app (Android). It works offline after the first load.

## Files

- `data.js` — the curriculum: terms, lessons, combinations
- `boxer.js` — the animated SVG boxer (poses and moves)
- `app.js` — screens, lesson engine, review scheduling, saved progress
- `sw.js` — offline cache. Bump `CACHE` when you ship changes.

Progress is stored in `localStorage` under `boxeo.v1`.
