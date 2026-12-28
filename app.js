
const D=window.UHH_DATA;
const $=id=>document.getElementById(id);
const badge=c=>`<span class="badge ${String(c).toLowerCase()}">${c}</span>`;
function renderEvents(){
 const q=$('eventSearch').value.toLowerCase(), f=$('eventFilter').value;
 $('events').innerHTML=D.events.filter(e=>(!f||e.category===f)&&JSON.stringify(e).toLowerCase().includes(q))
 .map(e=>`<div class="event"><time>${e.date}</time> ${badge(e.confidence)}<h3>${e.title}</h3><p class="meta">${e.place} · ${e.category}</p><p>${e.summary}</p><a href="${e.source}">Source</a></div>`).join('')||'<p>No events match.</p>';
}
function renderFacilities(){
 const q=$('rinkSearch').value.toLowerCase(), f=$('rinkFilter').value;
 $('facilities').innerHTML=D.facilities.filter(x=>(!f||x.status===f)&&JSON.stringify(x).toLowerCase().includes(q))
 .map(x=>`<article><h3>${x.name}</h3><p class="meta">${x.place} · ${x.type}</p><p><strong>${x.opened} – ${x.closed}</strong> · ${x.sheets} sheet(s)</p><p>${x.notes}</p>${badge(x.status)}</article>`).join('')||'<p>No rinks match.</p>';
}
function renderTeams(){
 const q=$('teamSearch').value.toLowerCase();
 $('teamGrid').innerHTML=D.teams.filter(x=>JSON.stringify(x).toLowerCase().includes(q))
 .map(x=>`<article><h3>${x.name}</h3><p class="meta">${x.years} · ${x.level} · ${x.place}</p><p>${x.notes}</p>${badge(x.confidence)}</article>`).join('')||'<p>No teams match.</p>';
}
function renderChart(){
 const max=Math.max(...D.sheet_counts.map(x=>x.sheets));
 $('sheetChart').innerHTML=D.sheet_counts.map(x=>`<div class="bar" title="${x.year}: ${x.sheets} sheets"><b>${x.sheets}</b><i style="height:${Math.max(4,x.sheets/max*125)}px"></i><span>${x.year}</span></div>`).join('');
}
function renderSources(){
 $('sources').innerHTML=D.sources.map(s=>`<a href="${s.url}"><strong>${s.title}</strong><span>${s.holder} — ${s.notes}</span></a>`).join('');
}
[...new Set(D.events.map(e=>e.category))].sort().forEach(c=>{const o=document.createElement('option');o.value=o.textContent=c;$('eventFilter').appendChild(o)});
['eventSearch','eventFilter'].forEach(id=>$(id).addEventListener('input',renderEvents));
['rinkSearch','rinkFilter'].forEach(id=>$(id).addEventListener('input',renderFacilities));
$('teamSearch').addEventListener('input',renderTeams);
renderEvents();renderFacilities();renderTeams();renderChart();renderSources();

function renderPeople(){
 const q=$('peopleSearch').value.toLowerCase(), f=$('peopleFilter').value.toLowerCase();
 $('peopleGrid').innerHTML=D.people.filter(x=>(!f||JSON.stringify(x).toLowerCase().includes(f))&&JSON.stringify(x).toLowerCase().includes(q))
 .map(x=>`<article><h3>${x.name}</h3><p class="meta">${x.role} · ${x.years} · ${x.place}</p><p>${x.summary}</p>${badge(x.confidence)} <a href="${x.source}">Source</a></article>`).join('')||'<p>No people match.</p>';
}
function renderOutdoor(){
 $('outdoorGrid').innerHTML=D.outdoor.map(x=>`<article><h3>${x.title}</h3><p class="meta">${x.years} · ${x.place}</p><p>${x.summary}</p>${badge(x.confidence)}</article>`).join('');
}
function renderTeamHistories(){
 $('teamHistories').innerHTML=D.team_histories.map(x=>`<article><h3>${x.name}</h3><p class="meta">${x.years} · ${x.level} · ${x.home}</p><p>${x.summary}</p>${badge(x.confidence)}</article>`).join('');
}
['peopleSearch','peopleFilter'].forEach(id=>$(id).addEventListener('input',renderPeople));
renderPeople();renderOutdoor();renderTeamHistories();

function renderPhotos(){
 const q=$('photoSearch').value.toLowerCase(), f=$('photoFilter').value, r=$('photoRights').value;
 $('photoGrid').innerHTML=D.photos.filter(x=>(!f||x.category===f)&&(!r||(r==='publishable')===x.publishable)&&JSON.stringify(x).toLowerCase().includes(q))
 .map(x=>{
   const img=x.publishable?`<a href="${x.source_url||x.image_url}"><img loading="lazy" src="${x.image_url}" alt="${x.title.replaceAll('"','&quot;')}"></a>`:`<p class="meta">Image held at source until rights are cleared.</p>`;
   return `<article>${img}<h3>${x.title}</h3><p class="meta">${x.category} · ${x.query}</p><p>${x.description||''}</p><span class="badge ${x.publishable?'verified':'lead'}">${x.rights}</span> ${x.source_url?`<a href="${x.source_url}">View at source</a>`:''}</article>`;
 }).join('')||'<p>No images match.</p>';
}
['photoSearch','photoFilter','photoRights'].forEach(id=>$(id).addEventListener('input',renderPhotos));
renderPhotos();
