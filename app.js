const D = window.UHH_DATA;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LABELS = { Verified: ['Confirmed','confirmed'], Reported: ['Reported','reported'],
  Unverified: ['Still researching','researching'], Lead: ['Still researching','researching'] };
const badge = c => { const [text, cls] = LABELS[c] || [c,'']; return `<span class="badge ${cls}">${esc(text)}</span>`; };
const statusBadge = s => s === 'Operating' ? '<span class="badge operating">Still operating</span>'
  : s === 'Lost' ? '<span class="badge lost">Lost</span>' : badge(s);
const sourceLink = (url, text='Source') => url ? `<a class="source-link" href="${esc(url)}">${text} ↗</a>` : '';
const match = (item,q) => JSON.stringify(item).toLowerCase().includes(q);
const clip = (s,n=220) => { s=String(s??''); return s.length>n ? s.slice(0,n).trimEnd()+'…' : s; };
const more = s => String(s??'').length>220 ? ' <span class="more-link">Read more</span>' : '';

// Detail pop-up: long cards open full text in a modal instead of stretching the page
function openDetail(html){ const m=$('detailModal'); if(!m) return; $('detailBox').innerHTML=html; m.hidden=false; document.body.style.overflow='hidden'; }
function closeDetail(){ const m=$('detailModal'); if(!m) return; m.hidden=true; document.body.style.overflow=''; }
document.addEventListener('click', e=>{
  const m=$('detailModal');
  if(m && !m.hidden && (e.target===m || e.target.closest('#detailModal .lightbox-close'))){ closeDetail(); return; }
  if(e.target.closest('a,button,input,select,img')) return;
  const card=e.target.closest('.cards article, .timeline .event');
  if(card && card.dataset.detail) openDetail(card.dataset.detail);
});
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeDetail(); closeLightbox(); }});
const detailAttr = html => ` data-detail="${esc(html)}" tabindex="0" role="button" aria-label="Open details"`;

const EVENT_IMAGES = [
  [/1906|University Club|Salt Lake High School/i,'assets/1906-herald-full-column.jpg'],
  [/golden eagles|salt palace/i,'assets/salt-palace-1990.jpg'],
  [/olympic|2002|cauldron/i,'assets/olympic-cauldron-2002.jpg'],
  [/grizzlies|turner cup/i,'assets/doug-doull-grizzlies-2004.jpg'],
  [/mammoth|nhl|winter classic/i,'assets/delta-center-2023.jpg'],
  [/zamboni/i,'assets/zamboni-patent-1953.jpg'],
  [/oval|speed skating/i,'assets/olympic-oval-2012.jpg'],
  [/peaks ice arena/i,'assets/peaks-arena-2017.jpg'],
  [/maverik|e center|west valley/i,'assets/maverik-center-2017.jpg'],
];
const eventImage = e => e.image || (EVENT_IMAGES.find(([re])=>re.test(e.title+' '+e.summary+' '+e.place))||[])[1];
const yearOf = e => { const m=String(e.date).match(/(1[89]\d\d|20\d\d)/); return m?+m[1]:0; };

function eventHtml(e){
  const img=eventImage(e);
  const full=`${img?`<img class="detail-img" src="${img}" alt="">`:''}<time>${esc(e.date)}</time> ${badge(e.confidence)}<h3>${esc(e.title)}</h3><p class="meta">${esc(e.place)} · ${esc(e.category)}</p><p>${esc(e.summary)}</p>${sourceLink(e.source)}`;
  return `<div class="event"${detailAttr(full)}><time>${esc(e.date)}</time>${badge(e.confidence)}
    <h3>${esc(e.title)}</h3><p class="meta">${esc(e.place)} · ${esc(e.category)}</p>
    <p>${esc(clip(e.summary))}${more(e.summary)}</p>${sourceLink(e.source)}</div>`;
}
function renderEvents(){
  if(!$('events')) return;
  const q=$('eventSearch').value.toLowerCase(), f=$('eventFilter').value, era=$('eraFilter')?.value||'';
  const [lo,hi]=era?era.split('-').map(Number):[0,9999];
  $('events').innerHTML=D.events.filter(e=>(!f||e.category===f)&&yearOf(e)>=lo&&yearOf(e)<=hi&&match(e,q)).map(eventHtml).join('')
    || '<p>No moments match your search yet.</p>';
}
function renderTeaser(){
  if(!$('eventTeaser')) return;
  const picks=[1895,1906,1949,1963,1969,1996,2002,2024];
  const chosen=picks.map(y=>D.events.find(e=>yearOf(e)===y)).filter(Boolean);
  $('eventTeaser').innerHTML=chosen.map(eventHtml).join('');
}
const ACCENTS=[[/golden eagles/i,'accent-eagles'],[/grizzlies/i,'accent-grizzlies'],[/mammoth|ryan and ashley smith/i,'accent-mammoth'],
 [/larry h\. miller/i,'accent-jazz'],[/art teece/i,'accent-eagles'],[/icelanders|seagulls/i,'accent-icelanders']];
const accentClass=t=>(ACCENTS.find(([re])=>re.test(t))||[])[1]||'';
function cardHtml(title,meta,body,extra,source){
  const full=`<h3>${esc(title)}</h3><p class="meta">${esc(meta)}</p><p>${esc(body)}</p>${extra||''} ${sourceLink(source)}`;
  return `<article class="${accentClass(title)}"${detailAttr(full)}><h3>${esc(title)}</h3><p class="meta">${esc(meta)}</p>
    <p>${esc(clip(body))}${more(body)}</p>${extra||''} ${sourceLink(source)}</article>`;
}
function renderPeople(){
  if(!$('peopleGrid')) return;
  const q=$('peopleSearch').value.toLowerCase(), f=$('peopleFilter').value.toLowerCase();
  $('peopleGrid').innerHTML=D.people.filter(x=>(!f||match(x,f))&&match(x,q))
    .map(x=>cardHtml(x.name,`${x.role} · ${x.years} · ${x.place}`,x.summary,badge(x.confidence),x.source)).join('')
    || '<p>No one matches your search yet.</p>';
}
function renderFacilities(){
  if(!$('facilities')) return;
  const q=$('rinkSearch').value.toLowerCase(), f=$('rinkFilter').value;
  $('facilities').innerHTML=D.facilities.filter(x=>(!f||x.status===f)&&match(x,q))
    .map(x=>cardHtml(x.name,`${x.place} · ${x.type} · ${x.opened} – ${x.closed}${x.sheets?` · ${x.sheets} sheet${x.sheets>1?'s':''}`:''}`,x.notes,statusBadge(x.status)+` <a href="rink-${x.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}.html">Venue history →</a>`,x.source)).join('')
    || '<p>No rinks match your search yet.</p>';
}
function renderOutdoor(){
  if(!$('outdoorGrid')) return;
  $('outdoorGrid').innerHTML=D.outdoor.map(x=>cardHtml(x.title||x.era,`${x.years} · ${x.place||''}`,x.summary,badge(x.confidence)+(x.link_url?` <a class="source-link" href="${esc(x.link_url)}">${esc(x.link_text||'Watch')}</a>`:''),x.source)).join('');
}
function renderTeams(){
  if(!$('teamHistories')) return;
  const q=$('teamSearch').value.toLowerCase();
  $('teamHistories').innerHTML=D.team_histories.filter(x=>match(x,q))
    .map(x=>cardHtml(x.name,`${x.years} · ${x.level} · ${x.home}`,x.summary,badge(x.confidence),x.source)).join('')
    || '<p>No teams match your search yet.</p>';
  $('teamGrid').innerHTML=D.teams.filter(x=>match(x,q))
    .map(x=>cardHtml(x.name,`${x.years} · ${x.level} · ${x.place}`,x.notes,badge(x.confidence),x.source)).join('');
}
function renderChart(){
  if(!$('sheetChart')) return;
  const max=Math.max(...D.sheet_counts.map(x=>x.sheets));
  $('sheetChart').innerHTML=D.sheet_counts.map(x=>
    `<div class="bar" title="${esc(x.year)}: ${esc(x.sheets)} sheets"><b>${esc(x.sheets)}</b>
     <i style="height:${Math.max(4,x.sheets/max*130)}px"></i><span>${esc(x.year)}</span></div>`).join('');
}
function renderGallery(){
  if(!$('photoGrid')) return;
  $('photoGrid').innerHTML=D.photos.filter(x=>x.publishable).slice().sort((a,b)=>(a.year||9999)-(b.year||9999)).map(x=>`<article>
    <a href="${esc(x.source_url||x.image_url)}"><img loading="lazy" src="${esc(x.image_url)}" alt="${esc(x.title)}"></a>
    <div class="photo-body"><h3>${esc(x.title)}</h3><p>${esc(clip(x.description||'',160))}</p>
    <p class="meta">${esc(x.credit||x.rights)}</p>${sourceLink(x.source_url,'View original')}</div></article>`).join('');
}
function renderSources(){
  if(!$('sources')) return;
  const card=s=>`<a href="${esc(s.url)}"><strong>${esc(s.title)}</strong><span>${esc(s.holder)} — ${esc(s.notes)}</span></a>`;
  $('sources').innerHTML=D.sources.map(card).join('');
  const collections=D.sources.filter(s=>/photo|museum|library|archive|collection/i.test(s.title+s.notes));
  if($('collections')) $('collections').innerHTML=(collections.length?collections:D.sources).map(card).join('');
}
if($('eventFilter')) [...new Set(D.events.map(e=>e.category))].sort().forEach(c=>{
  const o=document.createElement('option'); o.value=o.textContent=c; $('eventFilter').appendChild(o); });
[['eventSearch','input',renderEvents],['eventFilter','input',renderEvents],['eraFilter','change',renderEvents],
 ['peopleSearch','input',renderPeople],['peopleFilter','input',renderPeople],
 ['rinkSearch','input',renderFacilities],['rinkFilter','input',renderFacilities],
 ['teamSearch','input',renderTeams]].forEach(([id,ev,fn])=>$(id)?.addEventListener(ev,fn));
renderEvents(); renderTeaser(); renderPeople(); renderFacilities(); renderOutdoor(); renderTeams();
renderChart(); renderGallery(); renderSources();

// Full-resolution pop-up for gallery and story images
function openLightbox(src,captionHtml,alt){ const l=$('lightbox'); if(!l) return;
  $('lightboxImg').src=src; $('lightboxImg').alt=alt||''; $('lightboxCaption').innerHTML=captionHtml||'';
  l.hidden=false; document.body.style.overflow='hidden'; }
function closeLightbox(){ const l=$('lightbox'); if(!l||l.hidden) return;
  l.hidden=true; $('lightboxImg').src=''; document.body.style.overflow=''; }
document.addEventListener('click',e=>{
  const l=$('lightbox');
  if(l && !l.hidden && (e.target===l || e.target.closest('#lightbox .lightbox-close'))){ closeLightbox(); return; }
  const img=e.target.closest('.photos img, .story-img, .hero-figure img, .detail-img');
  if(!img) return;
  e.preventDefault();
  const card=img.closest('article, figure, .detail-box');
  const title=card?.querySelector('h3')?.textContent||img.alt;
  const credit=card?.querySelector('.meta, figcaption')?.textContent||'';
  const source=card?.querySelector('a[href^="http"]')?.href;
  openLightbox(img.src,`<strong>${esc(title)}</strong>${credit?' — '+esc(credit):''}${source?` · <a href="${esc(source)}">View original</a>`:''}`,img.alt);
});
