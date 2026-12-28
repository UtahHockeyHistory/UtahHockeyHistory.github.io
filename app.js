const D = window.UHH_DATA;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Public-facing confidence labels
const LABELS = { Verified: ['Confirmed', 'confirmed'], Reported: ['Reported', 'reported'],
  Unverified: ['Still researching', 'researching'], Lead: ['Still researching', 'researching'] };
const badge = c => { const [text, cls] = LABELS[c] || [c, '']; return `<span class="badge ${cls}">${esc(text)}</span>`; };
const statusBadge = s => s === 'Operating' ? '<span class="badge operating">Still operating</span>'
  : s === 'Lost' ? '<span class="badge lost">Lost</span>' : badge(s);
const sourceLink = (url, text = 'Source') => url ? `<a class="source-link" href="${esc(url)}">${text} ↗</a>` : '';
const match = (item, q) => JSON.stringify(item).toLowerCase().includes(q);

function renderEvents() {
  const q = $('eventSearch').value.toLowerCase(), f = $('eventFilter').value;
  $('events').innerHTML = D.events
    .filter(e => (!f || e.category === f) && match(e, q))
    .map(e => `<div class="event"><time>${esc(e.date)}</time>${badge(e.confidence)}
      <h3>${esc(e.title)}</h3><p class="meta">${esc(e.place)} · ${esc(e.category)}</p>
      <p>${esc(e.summary)}</p>${sourceLink(e.source)}</div>`).join('')
    || '<p>No moments match your search yet.</p>';
}

function renderPeople() {
  const q = $('peopleSearch').value.toLowerCase(), f = $('peopleFilter').value.toLowerCase();
  $('peopleGrid').innerHTML = D.people
    .filter(x => (!f || match(x, f)) && match(x, q))
    .map(x => `<article><h3>${esc(x.name)}</h3>
      <p class="meta">${esc(x.role)} · ${esc(x.years)} · ${esc(x.place)}</p>
      <p>${esc(x.summary)}</p>${badge(x.confidence)} ${sourceLink(x.source)}</article>`).join('')
    || '<p>No one matches your search yet.</p>';
}

function renderFacilities() {
  const q = $('rinkSearch').value.toLowerCase(), f = $('rinkFilter').value;
  $('facilities').innerHTML = D.facilities
    .filter(x => (!f || x.status === f) && match(x, q))
    .map(x => `<article><h3>${esc(x.name)}</h3>
      <p class="meta">${esc(x.place)} · ${esc(x.type)}</p>
      <p><strong>${esc(x.opened)} – ${esc(x.closed)}</strong>${x.sheets ? ` · ${esc(x.sheets)} sheet${x.sheets > 1 ? 's' : ''}` : ''}</p>
      <p>${esc(x.notes)}</p>${statusBadge(x.status)} ${sourceLink(x.source)}</article>`).join('')
    || '<p>No rinks match your search yet.</p>';
}

function renderOutdoor() {
  $('outdoorGrid').innerHTML = D.outdoor.map(x => `<article><h3>${esc(x.title)}</h3>
    <p class="meta">${esc(x.years)} · ${esc(x.place)}</p><p>${esc(x.summary)}</p>
    ${badge(x.confidence)} ${sourceLink(x.source)}</article>`).join('');
}

function renderTeams() {
  const q = $('teamSearch').value.toLowerCase();
  $('teamHistories').innerHTML = D.team_histories
    .filter(x => match(x, q))
    .map(x => `<article><h3>${esc(x.name)}</h3>
      <p class="meta">${esc(x.years)} · ${esc(x.level)} · ${esc(x.home)}</p>
      <p>${esc(x.summary)}</p>${badge(x.confidence)} ${sourceLink(x.source)}</article>`).join('')
    || '<p>No teams match your search yet.</p>';
  $('teamGrid').innerHTML = D.teams
    .filter(x => match(x, q))
    .map(x => `<article><h3>${esc(x.name)}</h3>
      <p class="meta">${esc(x.years)} · ${esc(x.level)} · ${esc(x.place)}</p>
      <p>${esc(x.notes)}</p>${badge(x.confidence)} ${sourceLink(x.source)}</article>`).join('');
}

function renderChart() {
  const max = Math.max(...D.sheet_counts.map(x => x.sheets));
  $('sheetChart').innerHTML = D.sheet_counts.map(x =>
    `<div class="bar" title="${esc(x.year)}: ${esc(x.sheets)} sheets"><b>${esc(x.sheets)}</b>
     <i style="height:${Math.max(4, x.sheets / max * 130)}px"></i><span>${esc(x.year)}</span></div>`).join('');
}

function renderGallery() {
  const shown = D.photos.filter(x => x.publishable);
  $('photoGrid').innerHTML = shown.map(x => `<article>
    <a href="${esc(x.source_url || x.image_url)}"><img loading="lazy" src="${esc(x.image_url)}" alt="${esc(x.title)}"></a>
    <div class="photo-body"><h3>${esc(x.title)}</h3>
    <p>${esc(x.description || '')}</p>
    <p class="meta">${esc(x.credit || x.rights)}</p>${sourceLink(x.source_url, 'View original')}</div></article>`).join('');
}

function renderSources() {
  const card = s => `<a href="${esc(s.url)}"><strong>${esc(s.title)}</strong><span>${esc(s.holder)} — ${esc(s.notes)}</span></a>`;
  $('sources').innerHTML = D.sources.map(card).join('');
  const collections = D.sources.filter(s => /photo|museum|library|archive|collection/i.test(s.title + s.notes));
  $('collections').innerHTML = (collections.length ? collections : D.sources).map(card).join('');
}

[...new Set(D.events.map(e => e.category))].sort().forEach(c => {
  const o = document.createElement('option'); o.value = o.textContent = c; $('eventFilter').appendChild(o);
});
['eventSearch', 'eventFilter'].forEach(id => $(id).addEventListener('input', renderEvents));
['peopleSearch', 'peopleFilter'].forEach(id => $(id).addEventListener('input', renderPeople));
['rinkSearch', 'rinkFilter'].forEach(id => $(id).addEventListener('input', renderFacilities));
$('teamSearch').addEventListener('input', renderTeams);
renderEvents(); renderPeople(); renderFacilities(); renderOutdoor(); renderTeams();
renderChart(); renderGallery(); renderSources(); renderToday();

// Full-resolution pop-up for gallery and story images
const lightbox = $('lightbox');
function openLightbox(src, captionHtml, alt) {
  $('lightboxImg').src = src; $('lightboxImg').alt = alt || '';
  $('lightboxCaption').innerHTML = captionHtml || '';
  lightbox.hidden = false; document.body.style.overflow = 'hidden';
}
function closeLightbox() { lightbox.hidden = true; $('lightboxImg').src = ''; document.body.style.overflow = ''; }
lightbox.addEventListener('click', e => { if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
document.addEventListener('click', e => {
  const img = e.target.closest('.photos img, .story-img, .hero-figure img');
  if (!img) return;
  e.preventDefault();
  const card = img.closest('article, figure');
  const title = card?.querySelector('h3')?.textContent || img.alt;
  const credit = card?.querySelector('.meta, figcaption')?.textContent || '';
  const source = card?.querySelector('a[href^="http"]')?.href;
  openLightbox(img.src, `<strong>${esc(title)}</strong>${credit ? ' — ' + esc(credit) : ''}${source ? ` · <a href="${esc(source)}">View original</a>` : ''}`, img.alt);
});

function renderToday() {
  const grid = $('todayGrid'); if (!grid || !D.today) return;
  const cats = [...new Set(D.today.map(x => x.category))];
  const sel = $('todayFilter');
  if (sel && sel.options.length === 1) cats.forEach(c => { const o = document.createElement('option'); o.value = c; o.textContent = c; sel.appendChild(o); });
  const q = ($('todaySearch')?.value || '').toLowerCase();
  const f = sel?.value || '';
  grid.innerHTML = D.today
    .filter(x => (!f || x.category === f) && (!q || JSON.stringify(x).toLowerCase().includes(q)))
    .map(x => `<article class="card"><p class="meta">${esc(x.category)} · ${esc(x.meta)}</p><h3>${esc(x.name)}</h3><p>${esc(x.summary)}</p><p><a href="${esc(x.url)}">Official site</a></p></article>`)
    .join('') || '<p>No matches — try another search.</p>';
}
$('todaySearch')?.addEventListener('input', renderToday);
$('todayFilter')?.addEventListener('change', renderToday);
renderToday();
