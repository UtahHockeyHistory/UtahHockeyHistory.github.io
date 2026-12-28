# Utah Hockey History Archive

Prototype static site for a source-linked archive of ice hockey and ice sports in Utah.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/

## Publish with GitHub Pages

1. Create a repository (recommended name: `utah-hockey-history`).
2. Push this folder's contents to the repository root.
3. In GitHub: Settings → Pages → Deploy from a branch → `main` / root.
4. Add a custom domain later if desired.

## Structure

- `index.html`, `styles.css`, `app.js` — static prototype
- `data/*.json` — events, facilities, teams, team histories, people, outdoor eras, sheet counts, sources
- `data.js` — generated browser copy of the JSON data so the prototype also works from `file://`
- `assets/` — publishable images only, with rights noted in captions/docs
- `docs/` — project plan, landscape check, collections map, monetization model

## Editorial standards

- Confidence labels: Verified, Reported, Unverified, Lead.
- Every claim should carry a source.
- Every photo should carry caption, date/place, holder, rights status, and source URL.
- Sponsors get visibility, never editorial control.
- Core history remains free.

## Status

Local prototype prepared Dec. 2026. Not yet published. Licensing, title/owner, payment links, and contribution workflow require owner approval before launch.
