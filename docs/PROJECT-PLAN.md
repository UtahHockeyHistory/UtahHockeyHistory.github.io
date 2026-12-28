# Utah Hockey History — GitHub Site and Repository Plan

Prepared Dec 28, 2026. Status: proposal, not yet published to GitHub.

## Concept

A public, source-linked historical archive of ice hockey and ice sports in Utah, from Indigenous shinny and settler skating to the Mammoth era, with deepest coverage of the lesser-known period before the Grizzlies, the 2002 Olympics, and the NHL.

Working title options:
- **Utah Hockey History Archive** (clear, archival, searchable)
- **Ice in Zion** (memorable; echoes the 1906 headline “Ice Sports Have Captured Zion”)
- **Zion on Ice**

Recommendation: site title “Utah Hockey History Archive,” with “Ice Sports Have Captured Zion” as the featured 1906 story. Repo name: `utah-hockey-history`.

## Hosting options

1. **Personal repo (fastest):** `joshadaniels/utah-hockey-history` → `joshadaniels.github.io/utah-hockey-history/`
2. **Dedicated organization (best long-term):** e.g. `UtahHockeyHistory/UtahHockeyHistory.github.io` → `utahhockeyhistory.github.io`. Better for contributors, succession, and a future custom domain such as `utahhockeyhistory.org`.
3. Keep the Muse Space as a shareable front door / summary that links to the GitHub archive as the permanent record.

Note: existing GitHub tokens are scoped to the election-dashboard and UTPolData repos only. A new repo will need either browser creation by Josh or a new fine-grained token scoped to the new repo/org. Nothing should be published until Josh approves the name, owner, and public/private choice.

## Site structure

- **Home** — story in brief, era cards, featured finds (1906 Herald, Hygeia, Cyprus/Magna, Zamboni), latest additions, open research questions.
- **Timeline** — filterable by era, category, place; every event source-linked; confidence labels.
- **Eras**
  - Indigenous shinny and settler skating
  - Natural ice and early organized hockey (1906–1948)
  - Hygeia and mid-century senior/college/school hockey (1949–1968)
  - Golden Eagles and the Salt Palace (1969–1994)
  - Grizzlies and the Olympic build (1994–2002)
  - Olympic legacy (2002–2024)
  - Mammoth / NHL era (2024–present)
- **Rinks & Ice Sheets**
  - Indoor facilities timeline and sheet-count chart (territorial era to present)
  - Lost rinks (Hygeia/Sugar House, Cyprus/Magna, Bountiful Bubble, Salt Palace)
  - Outdoor and natural-ice venues (ponds, Liberty Park, Mellen Rink lead, Park City Parrish rink, ice ribbons)
  - Facility pages: address/map, years, sheets, operators, tenants, photos, fate, sources
- **Teams**
  - Professional and senior/amateur (Icelanders, Seagulls, Golden Eagles, Grizzlies, Mammoth)
  - Junior (Mustangs, Outliers, Oilers, Yeti, Blades)
  - College (Utah, Utah State, Weber State, BYU, UVU)
  - High school and youth (1906 Salt Lake HS, UAHA/UHSH origins, modern programs)
  - Women's and girls' hockey
  - Adult, military, company/mining-town teams (research gaps labelled)
- **People** — players, coaches, organizers, rink builders, officials, historians; e.g. Willie Harris, Frank Zamboni.
- **Places** — Salt Lake City, Magna/Kearns, Sugar House, Park City, Logan, Ogden, Provo, Bountiful, Vernal, Cedar City/Enoch, Eureka, mining towns.
- **Ice Sports Beyond Hockey** — figure skating, speed skating, curling, sled hockey, broom hockey, ice carnivals, skating races.
- **Utah Connections** — Frank Zamboni of Eureka; 2002 Olympics; NHL arrival; Winter Classic/Hygeia jersey; Utahns in pro hockey.
- **Photos & Documents** — gallery with date, place, people, holder, rights status, and source link for every item; newspaper clippings with transcriptions.
- **Sources & Archives** — bibliography, archive research plan, how to cite, correction log.
- **Research Questions / Help Identify** — public wanted list: 1906 rink location, Mellen Rink, Ogden Cow Palace, Cyprus builder and HS team, Hygeia enclosure/demolition, pre-1990 women's/military/company teams, SLAHA/UAHA founding.
- **About & Contribute** — mission, standards, how to submit photos/memories/corrections.

## Repository / data model

Keep content as data, not only prose, so timelines, maps, and tables stay consistent:

- `data/facilities.json` (or CSV) — name, aliases, city, address, lat/long, type, opened, closed, sheets by period, operator, tenants, status, sources, confidence
- `data/teams.json` — name, aliases, years, level, league, home rink, place, notes, sources, confidence
- `data/events.json` — date, title, place, category, era, summary, sources, confidence
- `data/people.json`, `data/sources.json`, `data/photos.json`
- Markdown narrative pages for eras, facilities, teams, and people, generated or hand-written from the data where practical.
- `assets/photos/` only for images cleared for publication; metadata records holder and rights for every image.
- `research/` — notes, archive leads, OCR/transcriptions, unresolved questions. Clearly separated from published, verified pages.
- `CONTRIBUTING.md`, `SOURCES.md`, `CORRECTIONS.md`, `LICENSE` decisions (see below).

Confidence labels on every claim: **Verified** (primary/strong source), **Reported** (secondary source), **Unverified** (single/weak source), **Lead** (to investigate). Never present a lead as a fact.

## Technology recommendation

Static site on GitHub Pages, no database, durable and cheap:
- Option A: plain HTML/CSS/JS with JSON data files — maximum control, no build step, matches prior dashboard work.
- Option B: Jekyll (native to GitHub Pages) with collections for rinks/teams/people — easier Markdown authoring at scale.
- Recommendation: start plain and data-driven for the timeline/facility/team inventories; add Markdown narrative pages. Revisit a generator only if page count makes hand-maintenance painful.

Features to include: search, timeline filters, facility map, sheet-count chart, photo gallery with rights captions, source links on every claim, print-friendly pages, Open Graph images for Facebook sharing (e.g. the 1906 Herald image).

## Photos and rights policy

Four tiers, recorded per image:
1. **Public domain / NoC-US** — publish with credit (e.g. 1906 Salt Lake Herald via Utah Digital Newspapers).
2. **Permission granted** — publish with holder credit and permission note.
3. **Link only** — describe and link to the holder; do not copy (modern newspaper, NHL/team, many archive photos).
4. **Unknown rights** — do not publish; keep in research notes until cleared.

Every published photo gets: caption, date/place if known, photographer/holder, rights tier, and source URL.

## Licensing

Decide before launch: e.g. site text/data under CC BY 4.0 with attribution, code under MIT, photos under their individual rights. Public-domain newspaper material remains public domain.

## Launch sequence

1. Josh chooses: title, personal repo vs organization, public from day one or private until reviewed.
2. Create repo; add README, plan, data files seeded from the Dec 2026 research report, and the 1906 Herald images.
3. Build v1: Home, Timeline, Rinks, Teams, Zamboni connection, Photos, Sources, Research Questions.
4. Verify every date/link; label unverified items; publish via GitHub Pages; link the Muse Space to it.
5. Archive sprint: Utah Digital Newspapers (1906 follow-ups, Mellen Rink, shinny/ice polo), Marriott Library, Utah State Archives (Cyprus yearbooks), Park City Museum, BYU/USU/Weber State special collections.
6. Invite contributions: photos, programs, jerseys, memories — with rights and provenance captured at submission.

## Immediate research queue

- Where exactly was the Jan 6, 1906 game played? Mellen Rink? Liberty Park? Another named outdoor rink?
- Jan 7 afternoon game and Jan 21, 1906 follow-up: teams, venue, result.
- Hygeia Iceland: enclosure chronology, exact parcel, demolition date, founder/manager name spellings, photos (Tateoka P0923).
- Cyprus/Magna: builder/funder, enclosure, high-school team, closure and fate.
- Ogden “Cow Palace,” Bountiful Bubble and Cottonwood Heights opening years, Cedar City Glacier dates.
- SLAHA/UAHA founding; youth/high-school league origins; pre-1990 women's, military, and company/mining teams.
- Frank Zamboni page: Eureka birth, family, Idaho/California path, Iceland rink, Model A, Utah connections and any Utah Zamboni machines.
