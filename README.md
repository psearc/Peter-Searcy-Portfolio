# Peter Searcy portfolio V2

AI Automation & Digital Marketing Specialist. Static HTML, CSS and JavaScript for GitHub Pages.

This branch is a review preview. Do not merge into main or change GitHub Pages settings without Peter's explicit approval. The live website remains at the original main commit while V2 is reviewed.

## Preview locally

With Python 3 installed, run these commands from the repository root.

```sh
python3 scripts/build.py
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://localhost:8765/. The server needs no package installation. Relative links support both localhost and the GitHub Pages repository path. Use browser device emulation for mobile review. To preview on a phone on the same trusted local network, use `--bind 0.0.0.0` and open the computer's LAN address on port 8765.

## Editable source

- `src/home.html` contains the homepage, original hero and voice demo.
- `src/projects.json` supplies the four case studies and additional project cards.
- `assets/site.css` extends the original styling and includes responsive layouts.
- `assets/site.js` preserves the original waveform and audio controls.
- `assets/fonts/` contains the original locally hosted font files.
- `src/credentials.json` is empty. No certifications are rendered until earned and verified.
- `scripts/build.py` generates index.html, the case-study pages and the sitemap using only Python's standard library.
- `scripts/check.py` checks document structure, internal links, privacy constraints and asset preservation.

The generated HTML is committed for GitHub Pages. Edit the source and rebuild. The legacy `add-meta.py` command delegates to the new build to avoid stale metadata.

## Social image

`og-image.png` uses the original branding and waveform with the updated Specialist headline. To regenerate, install the optional development dependency with `npm install` and run `node scripts/share-image.cjs`. The website itself has no npm dependency.

## Documentation

- `docs/BACKUP-AND-RESTORE.md` contains the original commit, backup links and restoration steps.
- `docs/EVIDENCE-CHECKLIST.md` lists project artifacts needed before expanding technical claims.
- `docs/PROJECT-README-TEMPLATE.md` is a reusable technical documentation template.
- `docs/FUTURE-CONTENT.md` explains adding genuine screenshots, finished projects and earned credentials.
- `docs/VALIDATION.md` records the checks actually performed for this preview.

## Content boundaries

The voice call is a prerecorded simulation. The job-research scheduler is paused. Shared-agent work is human-directed. Diagrams identify design versus execution. Private customer and application data are not published. No resume PDF or resume link is included.
