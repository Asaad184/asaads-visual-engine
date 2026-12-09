'use strict';

const paths = {
  home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book:'M12 7c-3-3-7-3-10-2v14c3-1 7-1 10 2 3-3 7-3 10-2V5c-3-1-7-1-10 2zm0 0v14',
  task:'M9 5H5v16h14V5h-4M9 3h6v4H9zm0 11 2 2 4-5',
  layers:'m12 3 10 5-10 5L2 8zm-9 9 9 5 9-5M3 16l9 5 9-5',
  chart:'M4 3v17h17M8 16v-3m5 3V9m5 7V5',
  target:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4 8-8m-4 0h4v4',
  file:'M6 3h8l4 4v14H6zm8 0v5h5m-10 5h6m-6 4h6',
  arrow:'M4 12h15m-6-6 6 6-6 6',
  back:'M20 12H5m6-6-6 6 6 6',
  chevron:'m9 6 6 6-6 6',
  play:'m9 5 11 7-11 7z',
  pause:'M9 5v14m6-14v14',
  clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5v5l3 2',
  spark:'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z',
  check:'m5 12 4 4L19 6',
  motion:'M2 12h4l3-7 5 14 3-7h5',
  still:'M2 12h20',
  moon:'M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z',
  sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4',
  audio:'M3 9v6h4l5 4V5L7 9zm13 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10',
  menu:'M4 6h16M4 12h16M4 18h16',
  close:'m6 6 12 12M6 18 18 6',
  external:'M14 4h6v6m0-6-9 9m7-1v8H4V6h8',
  replay:'M3 10a9 9 0 1 1 1 7M3 4v6h6'
};
const icon = (name) => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const nav = [
  ['Start','uebersicht','Übersicht','home'],
  ['Lernen','module','Lernmodule','book'],
  ['Lernen','uebungen','Übungen','task'],
  ['Lernen','tests','Prüfungssimulation','target'],
  ['Lernen','kartei','Lernkarten','layers'],
  ['Auswertung','fortschritt','Lernfortschritt','chart'],
  ['Auswertung','fehleranalyse','Fehleranalyse','target'],
];
const pdf = 'assets/source/Deutsch_AS3_AS7_School_PDF_01-25_geloest.pdf';
const photo = {
  source:'https://www.pexels.com/photo/woman-in-black-long-sleeve-shirt-sitting-having-interview-4226115/',
  license:'https://www.pexels.com/license/'
};
const moduleArt = {
  bewerbung:'Salbeigrüne Bewerbungsmappe mit Blatt und rotem Stift',
  anschreiben:'Briefpapier mit Briefumschlag und farbigen Markierungen',
  anrede:'Zwei Sprechblasen in Salbeigrün und Creme',
  test:'Klemmbrett mit grünen Häkchen neben einer Uhr',
  lebenslauf:'Lebenslauf mit Porträtsymbol und Zeitleiste',
  email:'Zwei Briefumschläge mit rotem Antwortpfeil',
  das:'Rote Anführungszeichen auf hellem Papier'
};
const external = [
  ['Den perfekten Lebenslauf erstellen','Bundesagentur für Arbeit','https://www.arbeitsagentur.de/bildung/bewerbung/lebenslauf','lebenslauf'],
  ['Bewerbung schreiben','Bundesagentur für Arbeit','https://www.arbeitsagentur.de/bildung/bewerbung/anschreiben','anschreiben']
];
const main = document.querySelector('#main');
const aside = document.querySelector('#sidebar');
const topbar = document.querySelector('#topbar');
const storageKey = 'asaads-deutsch-studio-v1';
const emptyState = () => ({results:{}, complete:{}, cards:{}, drafts:{}, checks:{}, last:'', motion:null, theme:null, exam:null});
let state = emptyState();
let storageAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved && typeof saved === 'object') state = {...state, ...saved};
} catch { storageAvailable = false; }
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const colorPreference = matchMedia('(prefers-color-scheme: dark)');
const motionAllowed = () => !preference.matches && state.motion !== false;
const save = () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageAvailable = false;
    const info = document.querySelector('#save-info');
    if (info) info.textContent = 'Speichern ist in diesem Browserfenster nicht verfügbar.';
  }
};
const esc = (value) => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const fmt = (n) => String(n).padStart(2,'0');
const pRef = (n) => `<a class="source" href="${pdf}#page=${n}" target="_blank" rel="noopener">S. ${fmt(n)} ${icon('external')}</a>`;
const btn = (label, action, kind='secondary', i='') => `<button class="action ${kind}" type="button" data-do="${action}">${i ? icon(i) : ''}${label}</button>`;
const link = (label, route, kind='secondary', i='') => `<a class="action ${kind}" href="#${route}">${i ? icon(i) : ''}${label}</a>`;
const route = () => (location.hash.slice(1).split('/').filter(Boolean));
const mod = (id) => modules.find(m => m.id === id);
const progressCount = () => Object.values(state.complete).filter(Boolean).length;
const num = (length, i) => (i + length) % length;
let filter = 'Alle';
let moduleId = '';
let stepIndex = 0;
let sequence = null;
let visibleSection = false;
let diagramObserver;
let mediaObserver;
let quiz = null;
const cardTopics = ['bewerbung','anschreiben','anrede','email','lebenslauf','test','das'];
const cards = cardTopics.flatMap(topic => [
  ...flashes.flatMap(([prompt,answer,page],i) =>
    mod(topic).pages.includes(page) ? [{id:String(i), topic, page, prompt, answer:[[answer,false]]}] : []),
  ...pdfFlashcards.filter(card=>card.topic===topic)
]);
let cardId = cards[0].id;
let revealed = false;
let cardTopic = 'all';
let cardSource = 'all';
let openCardsOnly = false;
let cardMode = 'practice';
let cardSearch = '';
let recentExam = null;
let recentReview = '';
let menuOpen = false;
let activeRoute = '';
let examInterval;

function applyMotion() {
  document.documentElement.dataset.motion = motionAllowed() ? 'on' : 'off';
  const button = document.querySelector('#motion-button');
  if (button) {
    button.setAttribute('aria-pressed', String(motionAllowed()));
    button.title = preference.matches ? 'Reduzierte Bewegung ist in den Systemeinstellungen aktiv' : 'Animationen ein- oder ausschalten';
    button.innerHTML = icon(motionAllowed() ? 'motion' : 'still');
  }
  if (!motionAllowed()) {
    stopSequence();
    const video = document.querySelector('video');
    if (video) video.pause();
  }
}
function applyTheme() {
  const dark = (state.theme || (colorPreference.matches ? 'dark' : 'light')) === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  const button = document.querySelector('#theme-button');
  if (button) {
    button.setAttribute('aria-pressed',String(dark));
    button.title = dark ? 'Heller Modus' : 'Dunkler Modus';
    button.innerHTML = icon(dark ? 'sun' : 'moon');
  }
}
function chrome(active, title) {
  const count = progressCount();
  aside.innerHTML = `<a class="brand" href="#uebersicht"><span class="brand-mark">${icon('book')}</span><span><strong>ASAADS TOOLS</strong><small>Deutsch-Lernstudio</small></span></a>
  <nav aria-label="Hauptnavigation">
   ${['Start','Lernen','Auswertung'].map(group=>`<div class="nav-label">${group}</div><div class="nav-group">${nav.filter(n=>n[0]===group).map(([,id,name,i])=>`<a class="nav-link" href="#${id}" ${active===id?'aria-current="page"':''}>${icon(i)}${name}</a>`).join('')}</div>`).join('')}
  </nav>
  <div class="nav-foot"><a class="nav-link" href="#quellen" ${active==='quellen'?'aria-current="page"':''}>${icon('file')}Quellen &amp; Lizenzen</a>
   <div class="sidebar-meter"><header><span>Dein Lernfortschritt</span><span>${Math.round(count / modules.length * 100)} %</span></header>
   <progress value="${count}" max="${modules.length}" aria-label="Abgeschlossene Lernmodule"></progress><p>${count} von ${modules.length} Modulen abgeschlossen</p></div></div>`;
  topbar.innerHTML = `<div class="top-crumb"><button class="icon-button" id="menu-button" data-do="menu" aria-label="Navigation öffnen" aria-controls="sidebar" aria-expanded="false">${icon('menu')}</button><span class="top-root">Lernstudio</span><span class="top-divider">${icon('chevron')}</span><span>${esc(title)}</span></div>
    <div class="top-tools"><span class="pill top-tag">${icon('book')} Deutsch · AS 3 &amp; AS 7</span><button class="icon-button" id="motion-button" data-do="motion" aria-label="Animationen"></button><button class="icon-button" id="theme-button" data-do="theme" aria-label="Dunkelmodus"></button></div>`;
  setMenu(menuOpen);
  applyMotion();
  applyTheme();
}
function updateMeter() {
  const meter = aside.querySelector('.sidebar-meter');
  const count = progressCount();
  meter.querySelector('header span:last-child').textContent = Math.round(count / modules.length * 100) + ' %';
  meter.querySelector('progress').value = count;
  meter.querySelector('p').textContent = `${count} von ${modules.length} Modulen abgeschlossen`;
}
function setMenu(open, focus=false) {
  menuOpen = open;
  aside.classList.toggle('open', open);
  const menu = document.querySelector('#menu-button');
  if (!menu) return;
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Navigation schließen' : 'Navigation öffnen');
  if (open && !document.querySelector('.mobile-overlay')) {
    const overlay = document.createElement('button');
    overlay.className = 'mobile-overlay';
    overlay.dataset.do = 'close-menu';
    overlay.setAttribute('aria-label','Navigation schließen');
    overlay.tabIndex = -1;
    aside.after(overlay);
  }
  if (!open) document.querySelector('.mobile-overlay')?.remove();
  if (focus) (open ? aside.querySelector('.brand') : menu).focus();
}
function pageIntro(title, desc, badge='') {
  return `<header class="page-heading">${badge}<h1>${title}</h1><p>${desc}</p></header>`;
}
const modulesTitle = (label, sub, right='') => `<div class="section-title"><div><h2>${label}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>`;
function card(m) {
  const pages = m.id === 'anrede' ? 'S. 07–12, 14' : m.pages.length === 1 ? 'S. '+fmt(m.pages[0]) : 'S. '+fmt(m.pages[0])+'–'+fmt(m.pages.at(-1));
  const tag = m.id === 'test' ? 'Prüfung' : m.type;
  return `<a href="#module/${m.id}" class="card"><div class="card-art"><img src="assets/images/${m.id}-studio.webp" width="687" height="423" loading="lazy" decoding="async" alt="${moduleArt[m.id]}"></div><div class="card-body"><span class="tag">${tag}</span><h3>${m.card}</h3><p>${m.desc}</p><div class="card-meta"><span>${icon('clock')} ${m.time} Min.</span><span class="card-pages">${pages}</span>${state.complete[m.id]?`<span aria-label="Abgeschlossen">${icon('check')}</span>`:''}<span class="card-arrow">${icon('arrow')}</span></div></div></a>`;
}
function quick(name, desc, target, i) {
  return `<a class="quick" href="#${target}"><span class="quick-icon">${icon(i)}</span><div><h3>${name}</h3><p>${desc}</p></div>${icon('chevron')}</a>`;
}
function home() {
  const latest = mod(state.last);
  main.innerHTML = `
  <section class="hero" aria-labelledby="welcome"><div class="hero-text">
    <span class="pill">${icon('spark')} 25 Arbeitsblattseiten</span>
    <h1 id="welcome">Deutsch lernen.<span>Schritt für Schritt.</span></h1>
    <p>Vom ersten Anschreiben bis zum Einstellungstest. Entdecke die Arbeitsblätter AS 3 und AS 7 mit anschaulichen Erklärungen und interaktiven Übungen.</p>
    <div class="hero-actions"><a class="action primary" href="#module/${latest?.id || 'bewerbung'}">${latest ? 'Weiterlernen' : 'Lernen starten'} ${icon('arrow')}</a>${link('Lernmodule ansehen','module','secondary','book')}</div>
  </div><img class="hero-art" src="assets/images/lernstudio.webp" width="1200" height="800" fetchpriority="high" alt="Arbeitsblätter mit rotem Stift und salbeigrünen Anführungszeichen"></section>
  ${modulesTitle('Lernmodule','Wähle ein Thema und lerne in deinem Tempo.',`<a href="#module" class="text-link">Alle Module ${icon('arrow')}</a>`)}
  <div class="cards home-cards">${modules.slice(0,4).map(card).join('')}</div>
  ${modulesTitle('Wissen festigen','')}
  <div class="quick-grid">${quick('Lernkarten','Prüfungsstoff und Original-Lösungen wiederholen','kartei','layers')}${quick('Prüfungssimulation','Aufgaben aus dem Einstellungstest bearbeiten','tests','target')}</div>`;
}
function moduleList() {
  main.innerHTML = pageIntro('Lernmodule','Sieben Themen aus den Deutsch-Arbeitsblättern. Zu jedem Modul gehören eine visuelle Erklärung, Übungen und die Originalseiten.')+
    `<div class="pills" aria-label="Module filtern">${['Alle','Schreiben','Grammatik'].map(f=>`<button class="filter" type="button" data-do="filter" data-value="${f}" aria-pressed="${f===filter}">${f}</button>`).join('')}</div>
    <div class="cards" id="module-grid" style="margin-top:16px">${modules.filter(m=>filter==='Alle'||m.type===filter).map(card).join('')}</div>`;
}
function modulePage(m) {
  if (moduleId !== m.id) { moduleId = m.id; stepIndex = 0; }
  state.last = m.id;
  save();
  const sources = m.pages.map(pRef).join('');
  const extra = external.find(item=>item[3]===m.id);
  main.innerHTML = `<a class="text-link return" href="#module">${icon('back')} Alle Lernmodule</a>`+
    pageIntro(esc(m.title), esc(m.lead), `<span class="tag">${m.topic}</span>`)+
    `<div class="content-columns"><div>
    <section class="panel" id="visual"><h2>${m.visual}</h2><div id="steps"></div></section>
    ${m.id==='lebenslauf'? `<section class="panel"><h2>Unterschied chronologisch und antichronologisch</h2><div class="pills"><button class="filter" type="button" data-do="compare" data-value="forward" aria-pressed="true">Chronologisch</button><button class="filter" type="button" data-do="compare" data-value="reverse" aria-pressed="false">Antichronologisch</button></div><ol class="compare" id="timeline" aria-live="polite"></ol>${pRef(17)}</section>` : ''}
    ${m.id==='anrede'? `<section class="panel"><h2>Personalpronomen</h2><div class="table-scroll"><table><caption>Tabelle zu den Personalpronomen im Nominativ, Akkusativ und Dativ</caption><thead><tr><th scope="col">Person</th><th scope="col">Nominativ</th><th scope="col">Akkusativ</th><th scope="col">Dativ</th></tr></thead><tbody>${pronouns.map(([name,...forms])=>`<tr><th scope="row">${name}</th>${forms.map(value=>`<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${pRef(14)}</section>` : ''}
    ${videoPanel(m)}
    <section class="panel"><h2>Merke dir</h2>${m.notes.map(([title,text,page])=>`<div class="note"><h3>${esc(title)}</h3><p>${esc(text)}</p>${pRef(page)}</div>`).join('')}</section>
    <section class="panel"><h2>Üben und anwenden</h2><p>${m.quiz.length} Fragen mit direkter Rückmeldung.</p><div class="row-actions">${link('Übung starten','uebungen/'+m.id,'primary','play')}${m.id==='test'?link('Zur Prüfungssimulation','tests'):''}</div></section>
    ${m.writing ? writingPanel(m) : ''}
    ${worksheetPanels(m.id)}
    ${bluePanels(m)}
    </div><aside class="panel module-aside" aria-label="Material zum Modul"><img src="assets/images/${m.id}-studio.webp" width="687" height="423" loading="lazy" alt="${moduleArt[m.id]}"><h2>Arbeitsblätter</h2><p>Originale aus dem Schulmaterial</p><div class="page-links">${sources}</div><div class="module-jumps"><a class="source" href="#module/${m.id}/medien">${icon('play')} Video und Hörfassung</a><a class="source" href="#kartei/${m.id}">${icon('layers')} Lernkarten zum Thema</a>${blueReference(m.pages.find(page=>bluePages[page]?.lesson===m.id), 'Blaue Original-Lösungen')}</div>
    ${extra? `<details><summary>Externe Ergänzung</summary><p><a class="source" href="${extra[2]}" target="_blank" rel="noopener">${extra[0]} ${icon('external')}</a></p><p class="muted">${extra[1]}</p></details>`:''}</aside></div>`;
  drawSteps();
  if (m.id==='lebenslauf') drawTimeline('forward');
  observeVisual();
}
function mediaFile(id) {
  return id === 'das' ? 'das-oder-dass' : id;
}
function videoPanel(m) {
  const media = lessonMedia[m.id];
  const file = mediaFile(m.id);
  return `<section class="panel lesson-media" id="lesson-media" tabindex="-1">
    <h2>${esc(media.title)}</h2><p>Auf Deutsch · B2 · Mit Untertiteln</p>
    <div class="media-box" id="media-box"><img src="assets/video/${file}-poster.webp" width="960" height="540" alt="Vorschau des Lernvideos" loading="lazy">${btn('Lernvideo laden','load-video','primary','play')}</div>
    <div class="row-actions" id="video-actions" hidden>${btn('Video neu starten','replay-video','secondary','replay')}</div>
    <div class="audio-panel"><h3>${icon('audio')} Hörfassung</h3><audio id="lesson-audio" controls preload="none" aria-label="Hörfassung: ${esc(media.title)}"><source src="assets/audio/${m.id}.mp3" type="audio/mpeg"></audio><a class="source" href="assets/audio/${m.id}.mp3" download>MP3 herunterladen</a></div>
    <details><summary>Text zum Video und zur Hörfassung</summary><ol>${media.voice.map(([title,,spoken])=>`<li><strong>${esc(title)}.</strong> ${esc(spoken)}</li>`).join('')}</ol></details>
    <div class="page-links" aria-label="Grundlage der Medien">${media.pages.map(pRef).join('')}</div>
  </section>`;
}
function loadVideo() {
  const box = document.querySelector('#media-box');
  const media = lessonMedia[moduleId];
  const file = mediaFile(moduleId);
  box.innerHTML = `<video controls playsinline preload="metadata" poster="assets/video/${file}-poster.webp" aria-label="Lernvideo: ${esc(media.title)}"><source src="assets/video/${file}.mp4" type="video/mp4"><track kind="captions" label="Deutsch" srclang="de" src="assets/video/${file}.de.vtt" default><a href="assets/video/${file}.mp4" download>Video herunterladen</a></video>`;
  const video = box.querySelector('video');
  video.tabIndex = 0;
  video.focus();
  if (motionAllowed()) video.play().catch(()=>{});
  if ('IntersectionObserver' in window) {
    mediaObserver = new IntersectionObserver(([entry])=>{if (!entry.isIntersecting) video.pause();}, {threshold:0.1});
    mediaObserver.observe(box);
  }
  document.querySelector('#video-actions').hidden = false;
}
function blueReference(page, label='Original-Lösung', group='') {
  const record = bluePages[page];
  if (!record) return '';
  const route = 'module/'+record.lesson+'/blau-'+fmt(page)+(group===''?'':'-'+group);
  return `<a class="source blue-reference" href="#${route}">${label} · S. ${fmt(page)}</a>`;
}
function renderBlueText(section) {
  const paragraphs = [];
  for (const [paragraph, parts] of section.rows) {
    const row = parts.map(part=>{
      if (typeof part === 'string') return esc(part);
      const [text, underline, column] = part;
      return `${column?`<span class="mark-column" title="${column==='R'?'Richtig':'Falsch'}">${column}</span> `:''}<span class="blue-ink${underline?' underline':''}">${esc(text)}</span>`;
    }).join('');
    if (section.flow && !paragraph && paragraphs.length) paragraphs[paragraphs.length - 1] += ' '+row;
    else paragraphs.push(row);
  }
  return paragraphs.map(row=>`<p>${row}</p>`).join('');
}
function bluePanels(m) {
  const pages = m.pages.filter(n=>bluePages[n]?.lesson===m.id);
  if (!pages.length) return '';
  return `<section class="panel blue-panel" id="blue-solutions">
    <div class="quiz-head"><h2>Blaue Original-Lösungen</h2><a href="#quellen/blau" class="source">Prüfliste</a></div>
    <p>Salbeigrüne Hervorhebungen zeigen den blauen Originaltext der Schul-PDF. Öffne die Seite zu deiner Aufgabe.</p>
    ${pages.map(n=>{
      const page = bluePages[n];
      return `<details class="blue-page" id="blau-${fmt(n)}"><summary>S. ${fmt(n)} <span class="muted">· ${page.count} ${page.count===1?'Eintrag':'Einträge'}</span></summary>
        ${page.sections.map((section,i)=>`<section class="blue-region" id="blau-${fmt(n)}-${i}" tabindex="-1"><h3>${esc(section.title)}</h3><div class="blue-transcript ${section.flow?'flow':''}">${renderBlueText(section)}</div></section>`).join('')}
        ${n===6 ? '<details><summary>Originalausschnitt mit Brief und Randnotizen</summary><img src="assets/source/seite-06-aufbau.webp" width="1056" height="1032" loading="lazy" alt="Originalausschnitt des Anschreibens mit zwölf blauen Randbeschriftungen."></details>' : ''}
        <div class="page-links">${pRef(n)}</div></details>`;
    }).join('')}
  </section>`;
}
function blueTarget(detail) {
  if (!/^blau-\d{2}(?:-\d+)?$/.test(detail || '')) return null;
  const target = document.getElementById(detail);
  const page = target?.closest('details.blue-page');
  if (!page) return null;
  page.open = true;
  return target===page ? page.querySelector('summary') : target;
}
function focusSection(target) {
  target.scrollIntoView({block:'start',behavior:motionAllowed()?'smooth':'instant'});
  target.focus({preventScroll:true});
}
function drawTimeline(value) {
  const stations = ['Grundschule','Weiterführende Schule','Berufskolleg'];
  document.querySelector('#timeline').innerHTML = (value==='forward' ? stations : stations.reverse()).map(s=>`<li>${s}</li>`).join('');
  document.querySelectorAll('[data-do="compare"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.value===value)));
}
function drawSteps(focusAction) {
  const m = mod(moduleId);
  const [name,example,detail] = m.steps[stepIndex];
  const buttons = m.steps.map(([title],i)=>`<button type="button" data-do="step" data-value="${i}" aria-pressed="${i===stepIndex}">${esc(title)}</button>`).join('');
  const illustration = m.id==='bewerbung' && stepIndex===2
    ? `<figure class="step-photo"><img src="assets/images/vorstellungsgespraech.webp" width="720" height="480" loading="lazy" decoding="async" alt="Eine Bewerberin sitzt im Vorstellungsgespräch zwei Personen gegenüber."><figcaption><a href="${photo.source}" target="_blank" rel="noopener">Foto: Anna Shvets · Pexels</a></figcaption></figure>` : '';
  const compare = m.id==='das' ? `<p class="replacement"><span>Ersatzprobe</span> ${[
    'Dieses Praktikum hat mir wirklich gut gefallen.',
    'Dieses hat mein Freund gesagt – ich nicht.',
    'Mein Handy, welches ich neu gekauft habe, ist schon kaputt.',
    'Keine passende Ersatzform.'
  ][stepIndex]}</p>` : '';
  const holder = document.querySelector('#steps');
  if (!holder) return;
  holder.innerHTML = `
    <div class="${m.id==='anschreiben'?'diagram brief':m.id==='lebenslauf'?'diagram':'step-list'}" aria-label="Schritte auswählen">${buttons}</div>
    <div class="step-scene" aria-live="${sequence?'off':'polite'}"><div class="step-content"><span class="tag">Schritt ${stepIndex+1} von ${m.steps.length} · ${esc(name)}</span><strong>${esc(example)}</strong><p>${esc(detail)}</p>${compare}${illustration}</div></div>
    <div class="row-actions step-controls">${btn('Zurück','previous-step','ghost','back')}
    ${motionAllowed() ? btn(sequence ? 'Ablauf pausieren' : 'Ablauf abspielen','play-steps','secondary',sequence?'pause':'play') : ''}
    ${btn(stepIndex===m.steps.length-1 ? 'Von vorn' : 'Weiter','next-step','secondary',stepIndex===m.steps.length-1?'replay':'arrow')}</div>`;
  if (focusAction) holder.querySelector(focusAction)?.focus();
}
function observeVisual() {
  const visual = document.querySelector('#visual');
  visibleSection = true;
  if (!visual || !('IntersectionObserver' in window)) return;
  diagramObserver = new IntersectionObserver(([entry]) => {
    visibleSection = entry.isIntersecting;
    if (!visibleSection && sequence) { stopSequence(); drawSteps(); }
  }, {threshold:0.18});
  diagramObserver.observe(visual);
}
function stopSequence() { clearInterval(sequence); sequence = null; }
function playSteps() {
  if (sequence) { stopSequence(); drawSteps('[data-do="play-steps"]'); return; }
  if (!motionAllowed() || !visibleSection) return;
  const length = mod(moduleId).steps.length;
  stepIndex = 0;
  sequence = setInterval(()=>{
    if (!visibleSection || document.hidden || !motionAllowed() || stepIndex===length-1) stopSequence();
    else stepIndex++;
    const focused = document.activeElement?.dataset.do === 'play-steps';
    drawSteps(focused ? '[data-do="play-steps"]' : undefined);
  },5200);
  drawSteps('[data-do="play-steps"]');
}
function writingPanel(m) {
  const data = m.writing;
  return `<section class="panel" id="schreibaufgabe"><h2>Schreibaufgabe</h2><p>${esc(data.prompt)}</p>
    <label for="draft"><strong>Dein Entwurf</strong></label><textarea id="draft" data-draft="${m.id}" spellcheck="false">${esc(state.drafts[m.id] || '')}</textarea>
    <p id="save-info" class="muted" role="status">${storageAvailable ? 'Entwürfe werden in diesem Browser gespeichert.' : 'Speichern ist in diesem Browserfenster nicht verfügbar.'}</p>
    <details><summary>Entwurf selbst prüfen</summary><div class="checklist">${data.criteria.map((line,i)=>`<label><input type="checkbox" data-criterion="${m.id}-${i}" ${state.checks[m.id+'-'+i]?'checked':''}>${esc(line)}</label>`).join('')}</div></details>
    <details><summary>Musterlösung ansehen</summary><div class="sample">${esc(data.sample)}</div><div class="page-links">${blueReference(m.id==='anschreiben'?6:m.id==='email'?13:16)} ${pRef(m.id==='anschreiben'?6:m.id==='email'?13:16)}</div></details></section>`;
}
const worksheetBlueGroups = {anrede:[0,1,2,0,1,0,1,2],das:[0,0,0]};
function worksheetPanels(id) {
  if (!worksheets[id]) return '';
  return `<section class="panel"><h2>Arbeitsblatt-Training</h2>${worksheets[id].map((w,j)=>`<details><summary>${esc(w.title)} · S. ${fmt(w.page)}</summary>
    <form data-worksheet="${id}-${j}">
    ${w.kind==='mark' ? `<p>Markiere die passenden Pronomen.${id==='anrede'&&j===0?' Laut Hinweis auf S. 09 sind es sieben.':''}</p><div class="word-grid">${w.words.map((word,i)=>`<button type="button" data-do="mark-word" data-value="${i}" aria-pressed="false">${esc(word)}</button>`).join('')}</div>` :
    `<p>${w.kind==='type'?'Ergänze das Wort und bestimme die Wortart.':'Ergänze die Lücken. Achte auf Groß- und Kleinschreibung.'}</p><div class="worksheet">${w.rows.map((item,k)=>typeof item==='string'?esc(item):
    `<input class="answer-input" name="gap-${k}" aria-label="Wort in Lücke ${(k+1)/2}" autocomplete="off" spellcheck="false" maxlength="24">${w.kind==='type'?`<select name="type-${k}" aria-label="Wortart in Lücke ${(k+1)/2}"><option value="">Wortart</option><option value="A">Artikel</option><option value="DP">Demonstrativpronomen</option><option value="RP">Relativpronomen</option><option value="K">Konjunktion</option></select>`:''}`).join('')}</div>`}
    <div class="row-actions form-actions"><button class="action primary" type="submit">Prüfen</button><button class="action secondary" type="reset">Zurücksetzen</button> ${pRef(w.page)} ${blueReference(w.page,'Original-Lösung', worksheetBlueGroups[id]?.[j] ?? '')}</div><div class="worksheet-result" role="status"></div></form></details>`).join('')}</section>`;
}
function practiceList() {
  main.innerHTML = pageIntro('Übungen','Überprüfe dein Wissen mit direkter Rückmeldung oder bearbeite eine Schreibaufgabe.')+
    `<div class="list-panels">${modules.map(m=>`<section class="panel"><div class="quiz-head"><div><h2>${m.card}</h2><p class="muted">${m.quiz.length} Fragen · ${m.topic}</p></div><div class="row-actions">${link('Übung starten','uebungen/'+m.id,'primary','play')}${m.writing ? link('Schreibaufgabe','module/'+m.id+'/schreiben') : ''}</div></div></section>`).join('')}</div>`;
}
const quizKey = (id,i) => 'q:'+id+':'+i;
const examKey = (id,i) => 'exam:'+id+':'+i;
function grade(item, given) {
  return item.options ? given===String(item.correct) : String(given ?? '').trim().normalize('NFC')===item.answer;
}
function solution(item) { return item.options ? item.options[item.correct] : (item.answer || 'Feld leer lassen'); }
function record(key, ok, answer) {
  const prior = state.results[key];
  state.results[key] = {ok, answer, attempts:(prior?.attempts || 0)+1, mistakes:(prior?.mistakes || 0)+Number(!ok)};
}
function questionFields(item, name, value, locked=false, allowBlank=false) {
  if (item.options) {
    return `<div class="options" role="group" aria-label="Antwortmöglichkeiten">${item.options.map((choice,i)=>`<label class="option ${locked && item.correct===i ? 'good' : locked && value===String(i) ? 'bad' : ''}"><input type="radio" name="${name}" value="${i}" ${value===String(i)?'checked':''} ${locked?'disabled':''}> ${esc(choice)}</label>`).join('')}</div>`;
  }
  return `<label for="${name}" class="muted">${allowBlank ? 'Korrektur' : 'Deine Antwort'}</label><input id="${name}" class="answer-input" name="${name}" value="${esc(value ?? '')}" autocomplete="off" spellcheck="false" maxlength="160" ${locked?'readonly':''}>`;
}
function practicePage(m, index=0, review=false) {
  if (!quiz || quiz.id!==m.id || quiz.review!==review || (review&&quiz.index!==index)) quiz = {id:m.id,index,answered:null,done:false,review,round:[]};
  const item = m.quiz[quiz.index];
  const answered = quiz.answered;
  main.innerHTML = `<a class="text-link return" href="#${review?'fehleranalyse':'uebungen'}">${icon('back')} ${review?'Zur Fehleranalyse':'Alle Übungen'}</a>`+
    pageIntro(esc(m.card),review?'Wiederhole diese Frage und überprüfe deine Antwort.':'Prüfe deine Antwort und lies die Erklärung dazu.', '<span class="tag">Übung</span>')+
    (quiz.done ? `<section class="panel"><h2>Übung abgeschlossen</h2><p>${quiz.round.filter(Boolean).length} von ${quiz.round.length} Fragen richtig. Dein Bearbeitungsstand steht unter Lernfortschritt.</p><div class="row-actions">${btn('Erneut üben','restart-quiz')}${link('Zum Lernmodul','module/'+m.id,'primary','book')}${link('Fehleranalyse','fehleranalyse')}</div></section>` :
    `<section class="panel"><div class="quiz-head"><span class="tag">Frage ${quiz.index+1} von ${m.quiz.length}</span>${pRef(item.page)}</div>
      <h2 class="question" id="quiz-prompt" tabindex="-1">${esc(item.prompt)}</h2>
      <form data-quiz aria-labelledby="quiz-prompt">${questionFields(item,'reply',answered?.value,Boolean(answered))}
      ${answered ? `<div class="result ${answered.ok?'':'wrong'}" id="quiz-feedback" tabindex="-1" role="status"><strong>${answered.ok?'Richtig.':'Lösung: '+esc(solution(item))+'.'}</strong> ${esc(item.reason)}<div>${blueReference(item.page)}</div></div>` : '<div id="quiz-feedback" role="status"></div>'}
      <div class="row-actions form-actions">${answered ? (review ? link('Zur Fehleranalyse','fehleranalyse','primary','arrow') : btn(quiz.index===m.quiz.length-1?'Ergebnis ansehen':'Nächste Frage','next-question','primary','arrow'))+' '+btn('Noch einmal','retry-question') : '<button type="submit" class="action primary">Antwort prüfen</button>'}</div></form></section>`);
}
function checkQuiz(form) {
  if (!quiz || quiz.answered) return;
  const m = mod(quiz.id);
  const item = m.quiz[quiz.index];
  const value = new FormData(form).get('reply');
  if (value===null || !value.trim()) {
    document.querySelector('#quiz-feedback').textContent = 'Wähle eine Antwort aus oder gib sie ein.';
    return;
  }
  const ok = grade(item,value);
  quiz.round[quiz.index] = ok;
  quiz.answered = {ok,value};
  record(quizKey(m.id,quiz.index),ok,value);
  save();
  practicePage(m,quiz.index,quiz.review);
  document.querySelector('#quiz-feedback')?.focus();
}
function examList() {
  const current = state.exam;
  main.innerHTML = pageIntro('Prüfungssimulation','Bearbeite die Aufgaben aus dem Einstellungstest. Die Lösungen erscheinen nach der Abgabe.')+
    `<div class="list-panels">${exams.map(e=>`<section class="panel"><div class="quiz-head"><div><h2>${e.title}</h2><p class="muted">${e.desc}</p><p class="muted">${e.items.length} Aufgaben · ${e.duration?e.duration/60+' Minuten':'Ohne Zeitlimit'} · ${pRef(e.items[0].page)}</p></div>
    ${link(current?.id===e.id ? 'Fortsetzen' : 'Test öffnen','tests/'+e.id,'primary','play')}</div></section>`).join('')}</div>`;
}
function examPage(e) {
  if (recentExam?.id===e.id) { examResults(e); return; }
  const current = state.exam?.id===e.id ? state.exam : null;
  main.innerHTML = `<a class="text-link return" href="#tests">${icon('back')} Alle Tests</a>`+
    pageIntro(e.title,e.desc,'<span class="tag">Einstellungstest</span>')+
    (current ? `<div class="timer"><span>${e.duration?'Verbleibende Zeit':'Ohne Zeitlimit'}</span><output id="exam-clock"></output></div><form data-exam="${e.id}" class="panel">
       ${e.items.map((item,i)=>`<fieldset class="exam-item"><legend>${esc(item.prompt)}</legend>${questionFields(item,'test-'+i,current.answers[i],false,true)}</fieldset>`).join('')}
       <button class="action primary" type="submit">Test abgeben</button></form>` :
      `<section class="panel"><h2>Bereit für den Test?</h2><p>${e.items.length} Aufgaben · ${e.duration?e.duration/60+' Minuten':'Ohne Zeitlimit'}</p>
      ${state.exam?'<p>Beim Start wird der andere laufende Test abgegeben.</p>':''}
      ${btn('Test starten','start-exam','primary','play')}</section>`);
  clearInterval(examInterval);
  if (current && e.duration) {
    updateExamClock(e);
    if (state.exam?.id===e.id) examInterval = setInterval(()=>updateExamClock(e),250);
  }
}
function updateExamClock(e) {
  const clock = document.querySelector('#exam-clock');
  if (!clock || state.exam?.id!==e.id) return;
  const remaining = Math.max(0,Math.ceil((state.exam.ends-Date.now())/1000));
  clock.value = fmt(Math.floor(remaining/60))+':'+fmt(remaining%60);
  clock.parentElement.classList.toggle('warning',remaining<=30);
  if (!remaining) finishExam(e,true);
}
function startExam(e) {
  if (state.exam && state.exam.id!==e.id) {
    const other = exams.find(test=>test.id===state.exam.id);
    if (other) finishExam(other, false, false);
  }
  recentExam = null;
  state.exam = {id:e.id,ends:e.duration ? Date.now()+e.duration*1000 : null,answers:{}};
  save(); examPage(e);
  document.querySelector('[data-exam] input')?.focus();
}
function finishExam(e, timedOut=false, show=true) {
  if (state.exam?.id!==e.id) return;
  clearInterval(examInterval);
  const {answers} = state.exam;
  const checks = e.items.map((item,i)=>{
    const value = answers[i] ?? '';
    const ok = grade(item,value);
    record(examKey(e.id,i),ok,value);
    return ok;
  });
  recentExam = {id:e.id,answers,checks,timedOut};
  state.exam = null;
  save();
  if (show) { examResults(e); document.querySelector('#exam-score')?.focus(); }
}
function examResults(e) {
  const {answers,checks,timedOut} = recentExam;
  main.innerHTML = `<a class="text-link return" href="#tests">${icon('back')} Alle Tests</a>`+
    pageIntro(e.title,timedOut?'Die Bearbeitungszeit ist abgelaufen. Deine Antworten wurden ausgewertet.':'Deine Antworten wurden ausgewertet.')+
    `<section class="panel"><h2 id="exam-score" tabindex="-1">${checks.filter(Boolean).length} von ${e.items.length} richtig</h2>
    ${e.items.map((item,i)=>`<div class="note"><h3>${esc(item.prompt)}</h3><div class="result ${checks[i]?'':'wrong'}"><strong>${checks[i]?'Richtig.':'Lösung: '+esc(solution(item))+'.'}</strong> ${esc(item.reason)}</div><p>Deine Antwort: ${esc(item.options ? (item.options[answers[i]] || 'Keine Antwort') : (answers[i] || 'Feld leer gelassen'))}</p>${pRef(item.page)} ${blueReference(item.page,'Original-Lösung',e.id==='schreibweise'?Number(i>2):Number(e.id==='satz'))}</div>`).join('')}
    <div class="row-actions">${btn('Erneut starten','restart-exam','secondary','replay')}${link('Fehleranalyse','fehleranalyse','primary')}</div></section>`;
}
function cardsInScope() {
  return cards.filter(card=>
    (cardTopic==='all'||card.topic===cardTopic) &&
    (cardSource==='all'||cardSource===(card.group==null?'basics':'pdf')) &&
    (!openCardsOnly||!state.cards[card.id])
  );
}
const cardCountKnown = () => cards.filter(card=>state.cards[card.id]).length;
const cardAnswerText = card => card.answer.map(([text])=>text).join('');
function renderCardAnswer(card) {
  const marks = card.answer.map(([text,underlined])=>underlined?`<u>${esc(text)}</u>`:esc(text)).join('');
  return `<span class="card-text">${marks}</span>${card.note?`<span class="card-note">${esc(card.note)}</span>`:''}`;
}
function referenceCards() {
  const container = document.querySelector('#card-reference');
  if (!container) return;
  const query = cardSearch.trim().toLocaleLowerCase('de');
  const results = cardsInScope().filter(card=>[
    mod(card.topic).card, card.section, card.prompt, cardAnswerText(card), card.note, 'S. '+fmt(card.page)
  ].filter(Boolean).join(' ').toLocaleLowerCase('de').includes(query));
  container.innerHTML = results.length ? cardTopics.map(topic=>{
    const group = results.filter(card=>card.topic===topic);
    if (!group.length) return '';
    return `<section class="panel reference-topic"><h2>${mod(topic).card} <span class="tag">${group.length}</span></h2>
      ${group.map(card=>`<details class="reference-card"><summary><span class="card-text">${esc(card.prompt)}</span><span class="muted">S. ${fmt(card.page)}</span></summary>
        <div class="reference-answer">${renderCardAnswer(card)}<div class="row-actions">${pRef(card.page)}${card.group==null?'':blueReference(card.page,'Original-Lösung',card.group)}</div></div></details>`).join('')}</section>`;
  }).join('') : '<p class="panel">Keine Karten passen zu deiner Suche oder den gewählten Filtern.</p>';
  document.querySelector('#card-result-count').textContent = results.length+' Treffer';
}
function cardsPage(restoreFocus='') {
  const choices = cardsInScope();
  const item = choices.find(card=>card.id===cardId) || choices[0];
  if (item?.id!==cardId) { cardId = item?.id; revealed = false; }
  const known = cardCountKnown();
  const topics = [['all','Alle Themen'], ...cardTopics.map(id=>[id,mod(id).card])];
  main.innerHTML = pageIntro('Lernkarten','Übe nach Thema oder schlage die Lösungen aus dem Prüfungsstoff nach.')+
    `<section class="panel card-controls" aria-label="Lernkarten auswählen">
      <div class="card-controls-header"><p>${cards.length} Karten · ${pdfFlashcards.length} Original-Lösungen · ${known} gewusst</p>
        <div class="pills" aria-label="Ansicht">
          <button type="button" class="filter" data-do="card-mode" data-value="practice" aria-pressed="${cardMode==='practice'}">Üben</button>
          <button type="button" class="filter" data-do="card-mode" data-value="reference" aria-pressed="${cardMode==='reference'}">Nachschlagen</button>
        </div></div>
      <div class="card-filters">
        <label for="card-topic">Thema</label><select class="answer-input" id="card-topic">
          ${topics.map(([id,label])=>`<option value="${id}" ${id===cardTopic?'selected':''}>${esc(label)} (${id==='all'?cards.length:cards.filter(card=>card.topic===id).length})</option>`).join('')}
        </select>
        <label for="card-source">Kartentyp</label><select class="answer-input" id="card-source">
          ${[['all','Alle Karten'],['pdf','Original-Lösungen'],['basics','Grundwissen']].map(([id,label])=>`<option value="${id}" ${id===cardSource?'selected':''}>${label}</option>`).join('')}
        </select>
        <button class="filter" type="button" data-do="card-filter" aria-pressed="${openCardsOnly}">Offene Karten</button>
      </div>
      ${cardMode==='reference'?`<div class="card-search"><label for="card-search">Fragen und Lösungen durchsuchen</label><input id="card-search" class="answer-input" type="search" value="${esc(cardSearch)}" placeholder="z. B. Lebenslauf, Kaffeekochen oder S. 21"><p id="card-result-count" class="muted" role="status"></p></div>`:''}
    </section>
    ${cardMode==='reference'?'<div id="card-reference"></div>':`<section class="panel">
    ${!item ? '<p>Für diese Auswahl sind keine Karten offen. Wähle ein anderes Thema oder passe den Filter an.</p>' : `
      <div class="card-controls-header"><span class="tag">Karte ${choices.indexOf(item)+1} / ${choices.length}</span>
        <div class="row-actions">${pRef(item.page)}${item.group==null?'':blueReference(item.page,'Original-Lösung',item.group)}</div></div>
      <p class="card-section-label">${esc(mod(item.topic).card)}${item.section?' · '+esc(item.section):''}${state.cards[item.id]?' · Gewusst':''}</p>
      <div class="study-layout"><img src="assets/images/kartei-studio.webp" width="687" height="423" alt="Gestapelte Lernkarten mit Fragezeichen" loading="lazy">
        <button class="study-card ${revealed?'revealed':''}" type="button" data-do="flip-card"><span class="card-side">${revealed?'Antwort · Frage anzeigen':'Frage · Antwort anzeigen'}</span>${revealed?renderCardAnswer(item):`<span class="card-text">${esc(item.prompt)}</span>`}</button></div>
      <div class="row-actions">${btn('Vorherige','card-prev','ghost','back')}${btn(revealed?'Frage anzeigen':'Antwort zeigen','flip-card','secondary')}${btn('Nächste','card-next','ghost','arrow')}</div>
      ${revealed?`<div class="row-actions form-actions">${btn('Noch üben','card-repeat')}${btn('Gewusst','card-known','primary','check')}</div>`:''}`}
    </section>`}`;
  if (cardMode==='reference') referenceCards();
  if (restoreFocus) (main.querySelector(restoreFocus)||main.querySelector('#card-topic')).focus({preventScroll:true});
}
function moveCard(direction) {
  const choices = cardsInScope();
  const index = choices.findIndex(card=>card.id===cardId);
  cardId = choices[num(choices.length,index+direction)]?.id;
  revealed = false;
}
function progressPage() {
  const stats = Object.values(state.results);
  main.innerHTML = pageIntro('Lernfortschritt','Hier siehst du deine bearbeiteten Module, beantworteten Fragen und gewussten Lernkarten.')+
    `<div class="stat-grid">${[[progressCount()+'/'+modules.length,'Module abgeschlossen'],[stats.length,'Aufgaben bearbeitet'],[cardCountKnown()+'/'+cards.length,'Karten gewusst']].map(([n,l])=>`<div class="panel"><span class="stat-number">${n}</span>${l}</div>`).join('')}</div>
    <div class="list-panels">${modules.map(m=>`<section class="panel"><div class="quiz-head"><div><h2>${m.card}</h2><p class="muted">${m.quiz.filter((_,i)=>state.results[quizKey(m.id,i)]?.ok).length} von ${m.quiz.length} zuletzt richtig</p></div>
    ${link(state.complete[m.id]?'Abgeschlossen':'Zum Modul','module/'+m.id,'secondary',state.complete[m.id]?'check':'arrow')}</div></section>`).join('')}</div><p id="save-info" class="muted">${storageAvailable?'Der Lernstand wird in diesem Browser gespeichert.':'Speichern ist in diesem Browserfenster nicht verfügbar.'}</p>`;
}
function errorsPage() {
  const errors = Object.entries(state.results).filter(([,r])=>r.mistakes);
  main.innerHTML = pageIntro('Fehleranalyse','Sieh dir Aufgaben mit früheren Fehlern an und wiederhole sie.')+
    (!errors.length ? `<section class="panel"><h2>Noch keine Fehler erfasst</h2><p>Sobald du eine Aufgabe falsch beantwortest, erscheint sie hier mit Lösung und Erklärung.</p>${link('Zu den Übungen','uebungen','primary','task')}</section>` :
    `<div class="list-panels">${errors.map(([key,r])=>{
      const [type,id,i] = key.split(':');
      const group = type==='q'?mod(id)?.quiz:exams.find(e=>e.id===id)?.items;
      const item = group?.[i];
      if (!item) return '';
      return `<section class="panel"><div class="quiz-head"><span class="tag${r.ok?'':' alert'}">${r.ok?'Zuletzt richtig':'Weiter üben'} · ${r.mistakes} ${r.mistakes===1?'Fehler':'Fehler'}</span>${pRef(item.page)}</div><h3 style="margin-top:10px">${esc(item.prompt)}</h3>
      <p><strong>Lösung: ${esc(solution(item))}.</strong> ${esc(item.reason)}</p>
      ${link('Erneut versuchen',type==='q'?'uebungen/'+id+'/'+i:'fehleranalyse/'+id+'/'+i,'secondary','replay')}</section>`;
    }).join('')}</div>`);
}
function reviewExam(e,index) {
  const item=e.items[index];
  const report = recentReview===examKey(e.id,index) ? state.results[recentReview] : null;
  main.innerHTML = `<a class="text-link return" href="#fehleranalyse">${icon('back')} Zur Fehleranalyse</a>`+
    pageIntro('Aufgabe wiederholen',e.desc)+`<section class="panel"><h2 class="question">${esc(item.prompt)}</h2>${pRef(item.page)}
    <form data-review="${e.id}-${index}">${questionFields(item,'review-answer',report?.answer,Boolean(report),!item.options)}
    ${report ? `<div class="result ${report.ok?'':'wrong'}" role="status" id="review-feedback" tabindex="-1"><strong>${report.ok?'Richtig.':'Lösung: '+esc(solution(item))+'.'}</strong> ${esc(item.reason)}</div>${link('Zur Fehleranalyse','fehleranalyse')}` : '<button class="action primary form-actions" type="submit">Antwort prüfen</button><div role="status" id="review-feedback"></div>'}</form></section>`;
}
function sourcesPage() {
  main.innerHTML = pageIntro('Quellen &amp; Lizenzen','Arbeitsblätter, Mediennachweise und Downloads für das Deutsch-Lernstudio.')+
    `<section class="panel"><h2>Deutsch · Arbeitsblätter 01 / 25 bis 25 / 25</h2><p>Deutsch_AS3_AS7_School_PDF_01-25_geloest.pdf · vom Nutzer bereitgestellte Schulfassung mit Lösungen. Sie ist die fachliche Grundlage für die Module und Aufgaben.</p>
    <div class="row-actions"><a class="action primary" href="${pdf}" target="_blank" rel="noopener">${icon('file')} Arbeitsblätter öffnen</a><a class="action secondary" href="${pdf}" download>PDF herunterladen</a></div>
    <div class="page-links">${Array.from({length:25},(_,i)=>pRef(i+1)).join('')}</div></section>
    <section class="panel"><h2>Ergänzende Links</h2><p>Verweise auf die Bundesagentur für Arbeit zu Anschreiben und Lebenslauf. Die Inhalte der verlinkten Seiten gehören nicht zum Bewertungsmaßstab der Übungen.</p>
    <ul>${external.map(([title,author,url])=>`<li><a class="source" href="${url}" target="_blank" rel="noopener">${title} · ${author} ${icon('external')}</a></li>`).join('')}</ul></section>
    <section class="panel" id="blue-audit" tabindex="-1"><h2>Prüfliste der blauen PDF-Einträge</h2>
    <p>${Object.values(bluePages).reduce((sum,page)=>sum+page.count,0)} Einträge auf ${Object.keys(bluePages).length} von 25 Seiten. Die 14 Unterstreichungen auf S. 09 zählen jeweils mit ihrem zugehörigen Wort als ein Eintrag.</p>
    <div class="table-scroll"><table class="audit-table"><caption>Abgleich aller 25 PDF-Seiten</caption><thead><tr><th scope="col">Seite</th><th scope="col">Blaue Einträge</th><th scope="col">Davon unterstrichen</th><th scope="col">Lektion</th></tr></thead>
    <tbody>${Array.from({length:25},(_,i)=>{const page=bluePages[i+1];return `<tr><th scope="row">${pRef(i+1)}</th><td>${page?.count || 0}</td><td>${page?.underlines || 0}</td><td>${page?blueReference(i+1,mod(page.lesson).card):'—'}</td></tr>`;}).join('')}</tbody></table></div>
    <a class="source" href="BLAU-AUDIT.md" download>Prüfprotokoll herunterladen</a></section>
    <section class="panel"><h2>Illustrationen, Videos, Audio und Schrift</h2><p>Das Foto zum Vorstellungsgespräch stammt von <a class="source" href="${photo.source}" target="_blank" rel="noopener">Anna Shvets / Pexels</a> unter der <a class="source" href="${photo.license}" target="_blank" rel="noopener">Pexels License</a>.</p><p>Die neuen Illustrationen wurden für das Lernstudio mit OpenAI ImageGen erstellt. Die Lernvideos und Hörfassungen basieren auf den Arbeitsblättern. Gesprochen mit Thorsten-Voice (Piper). Inter steht unter der SIL Open Font License 1.1.</p><a class="source" href="MEDIA-LIZENZEN.md" download>Vollständigen Mediennachweis herunterladen</a></section>`;

}
function checkWorksheet(form) {
  const [id,index] = form.dataset.worksheet.split('-');
  const w = worksheets[id][index];
  let total=0;
  let correct=0;
  let extras=0;
  const result = form.querySelector('.worksheet-result');
  const wrong = [];
  if (w.kind==='mark') {
    const selected = [...form.querySelectorAll('[aria-pressed=true]')].map(b=>Number(b.dataset.value));
    const hits = selected.filter(i=>w.answers.includes(i)).length;
    extras = selected.length-hits;
    total=w.answers.length; correct=hits;
    result.textContent = `${hits} von ${total} Zielwörtern gefunden${extras ? ', '+extras+' weitere markiert' : ''}. ${hits===total&&!extras?'Alles richtig.':'Lösung in Reihenfolge: '+w.answers.map(i=>w.words[i].replace(/[,.!?]+$/,'')).join(', ')+'.'}`;
  } else {
    w.rows.forEach((row,i)=>{
      if (!Array.isArray(row)) return;
      const answer = form.elements['gap-'+i];
      const wordOK=answer.value.trim()===row[0];
      const field = form.elements['type-'+i];
      const typeOK = !field || field.value===row[1];
      answer.classList.toggle('good',wordOK); answer.classList.toggle('bad',!wordOK);
      answer.setAttribute('aria-invalid',String(!wordOK));
      if (field) {
        field.classList.toggle('good',typeOK); field.classList.toggle('bad',!typeOK);
        field.setAttribute('aria-invalid',String(!typeOK));
      }
      total++; correct+=Number(wordOK&&typeOK);
      if (!wordOK || !typeOK) wrong.push(`${(i+1)/2}: ${row.join(' · ')}`);
    });
    result.textContent = `${correct} von ${total} Lücken richtig. ${wrong.length?'Lösungen: '+wrong.join(', ')+'.':'Alles richtig.'}`;
  }
  result.className='worksheet-result result' + (correct===total&&!extras ? '' : ' wrong');
}
function render(moveFocus=false) {
  const [section='uebersicht',id, detail] = route();
  const next = section+'/'+(id || '')+'/'+(detail || '');
  if (section==='module' && activeRoute.startsWith('module/'+id+'/')) {
    const destination = detail==='medien' ? document.querySelector('#lesson-media')
      : detail==='schreiben' ? document.querySelector('#draft') : blueTarget(detail);
    if (destination || !detail) {
      activeRoute = next;
      if (destination) focusSection(destination);
      else {
        window.scrollTo({top:0,left:0,behavior:'instant'});
        main.focus({preventScroll:true});
      }
      return;
    }
  }
  if (activeRoute!==next) { quiz=null; recentReview=''; activeRoute=next; }
  if (section!=='tests' || !id) recentExam=null;
  stopSequence();
  clearInterval(examInterval);
  diagramObserver?.disconnect();
  mediaObserver?.disconnect();
  setMenu(false);
  const m = mod(id);
  const e = exams.find(test=>test.id===id);
  if (state.exam?.ends && state.exam.ends<=Date.now() && !(section==='tests'&&e?.id===state.exam.id)) {
    const expired = exams.find(test=>test.id===state.exam.id);
    if (expired) finishExam(expired, true, false);
  }
  const label = nav.find(n=>n[1]===section)?.[2] || (section==='quellen'?'Quellen & Lizenzen':'Übersicht');
  chrome(section, section==='module'&&m ? m.card : section==='tests'&&e ? e.title : label);
  document.title = (section==='uebersicht'?'Deutsch-Lernstudio':label+' · Deutsch-Lernstudio')+' · ASAADS TOOLS';
  if (section==='module'&&m) modulePage(m);
  else if (section==='module') moduleList();
  else if (section==='uebungen'&&m) {
    const reviewIndex = Number(detail);
    const review = detail!==undefined&&Number.isInteger(reviewIndex)&&m.quiz[reviewIndex];
    practicePage(m, review ? reviewIndex : 0, Boolean(review));
  } else if (section==='uebungen') practiceList();
  else if (section==='tests'&&e) examPage(e);
  else if (section==='tests') examList();
  else if (section==='kartei') {
    cardTopic = cardTopics.includes(id) ? id : 'all';
    cardsPage();
  }
  else if (section==='fortschritt') progressPage();
  else if (section==='fehleranalyse'&&e&&e.items[detail]) reviewExam(e,Number(detail));
  else if (section==='fehleranalyse') errorsPage();
  else if (section==='quellen') sourcesPage();
  else home();
  if (moveFocus) {
    let target = null;
    if (section==='module') {
      target = detail==='schreiben' ? document.querySelector('#draft')
        : detail==='medien' ? document.querySelector('#lesson-media') : blueTarget(detail);
    }
    if (section==='quellen' && detail==='blau') target = document.querySelector('#blue-audit');
    if (target) focusSection(target);
    else {
      window.scrollTo({top:0,behavior:'instant'});
      main.focus({preventScroll:true});
    }
  }
}
document.addEventListener('click', event => {
  if (event.target.closest('.skip')) {
    event.preventDefault();
    main.focus();
    main.scrollIntoView();
    return;
  }
  if (event.target.closest('.sidebar a') && menuOpen) setMenu(false);
  const button = event.target.closest('button[data-do]');
  if (!button) return;
  const action = button.dataset.do;
  const value = button.dataset.value;
  const [,id] = route();
  const m = mod(id);
  const e = exams.find(test=>test.id===id);
  switch (action) {
    case 'menu': setMenu(!menuOpen,true); break;
    case 'close-menu': setMenu(false,true); break;
    case 'theme':
      state.theme = document.documentElement.dataset.theme==='dark' ? 'light' : 'dark';
      save(); applyTheme(); break;
    case 'motion':
      state.motion = !motionAllowed();
      save(); applyMotion();
      if (document.querySelector('#steps')) drawSteps();
      break;
    case 'filter':
      filter=value;
      document.querySelectorAll('[data-do="filter"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===value)));
      document.querySelector('#module-grid').innerHTML=modules.filter(item=>filter==='Alle'||item.type===filter).map(card).join('');
      break;
    case 'step':
      stopSequence(); stepIndex=Number(value); drawSteps('[data-do="step"][data-value="'+value+'"]'); break;
    case 'previous-step':
    case 'next-step':
      stopSequence(); stepIndex=num(m.steps.length,stepIndex+(action==='next-step'?1:-1)); drawSteps('[data-do="'+action+'"]'); break;
    case 'play-steps': playSteps(); break;
    case 'compare': drawTimeline(value); break;
    case 'load-video': loadVideo(); break;
    case 'replay-video': {
      const video=document.querySelector('video');
      if (video) { video.currentTime=0; video.play().catch(()=>{}); }
      break;
    }
    case 'mark-word':
      button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));
      break;
    case 'next-question':
      if (quiz.index+1===m.quiz.length) {
        quiz.done=true;
        state.complete[m.id]=true;
        save(); updateMeter();
      } else {
        quiz.index++;
        quiz.answered=null;
      }
      practicePage(m);
      (document.querySelector('#quiz-prompt') || main).focus();
      break;
    case 'retry-question':
      quiz.answered=null;
      practicePage(m,quiz.index,quiz.review);
      document.querySelector('[name="reply"]')?.focus();
      break;
    case 'restart-quiz':
      quiz=null; practicePage(m); document.querySelector('#quiz-prompt')?.focus(); break;
    case 'start-exam':
    case 'restart-exam': startExam(e); break;
    case 'card-mode':
      cardMode=value; revealed=false; cardsPage('[data-do="card-mode"][data-value="'+value+'"]'); break;
    case 'card-filter':
      openCardsOnly=!openCardsOnly; revealed=false; cardsPage('[data-do="card-filter"]'); break;
    case 'flip-card':
      revealed=!revealed; cardsPage('.study-card'); break;
    case 'card-prev':
    case 'card-next':
      moveCard(action==='card-next'?1:-1); cardsPage('[data-do="'+action+'"]'); break;
    case 'card-known':
    case 'card-repeat': {
      const choices = cardsInScope();
      const position = choices.findIndex(card=>card.id===cardId);
      if (position<0) break;
      state.cards[cardId]=action==='card-known';
      if (openCardsOnly&&action==='card-known') {
        const remaining = cardsInScope();
        cardId = remaining[position % remaining.length]?.id;
        revealed=false;
      } else moveCard(1);
      save(); cardsPage('.study-card'); break;
    }
  }
});
document.addEventListener('submit', event => {
  const form=event.target;
  if (!form.matches('[data-quiz],[data-exam],[data-review],[data-worksheet]')) return;
  event.preventDefault();
  if (form.matches('[data-quiz]')) checkQuiz(form);
  if (form.matches('[data-worksheet]')) checkWorksheet(form);
  if (form.matches('[data-exam]')) {
    const e=exams.find(test=>test.id===form.dataset.exam);
    if (e) finishExam(e, Boolean(state.exam?.ends&&Date.now()>=state.exam.ends));
  }
  if (form.matches('[data-review]')) {
    const [id,index]=form.dataset.review.split('-');
    const e=exams.find(test=>test.id===id);
    const item=e.items[index];
    const value=new FormData(form).get('review-answer');
    if (item.options && value===null) { document.querySelector('#review-feedback').textContent='Wähle eine Antwort aus.'; return; }
    recentReview=examKey(id,index);
    record(recentReview,grade(item,value),value);
    save(); reviewExam(e,Number(index)); document.querySelector('#review-feedback')?.focus();
  }
});
document.addEventListener('input', ({target})=>{
  if (target.id==='card-search') { cardSearch=target.value; referenceCards(); }
  if (target.dataset.draft) {
    state.drafts[target.dataset.draft]=target.value;
    save();
  }
  const examForm=target.closest('[data-exam]');
  if (examForm?.dataset.exam===state.exam?.id && target.name?.startsWith('test-')) {
    if (state.exam.ends && Date.now() >= state.exam.ends) {
      finishExam(exams.find(e=>e.id===state.exam.id),true);
      return;
    }
    state.exam.answers[target.name.slice(5)]=target.value;
    save();
  }
});
document.addEventListener('play', ({target})=>{
  if (target.matches('audio')) document.querySelector('video')?.pause();
  if (target.matches('video')) document.querySelector('audio')?.pause();
}, true);
document.addEventListener('change', ({target})=>{
  if (target.id==='card-topic'||target.id==='card-source') {
    if (target.id==='card-topic') cardTopic=target.value;
    else cardSource=target.value;
    revealed=false;
    cardsPage('#'+target.id);
  }
  if (target.dataset.criterion) { state.checks[target.dataset.criterion]=target.checked; save(); }
});
document.addEventListener('reset', ({target})=>{
  if (!target.matches('[data-worksheet]')) return;
  target.querySelectorAll('[aria-pressed=true]').forEach(b=>b.setAttribute('aria-pressed','false'));
  target.querySelectorAll('.good,.bad').forEach(b=>{b.classList.remove('good','bad');b.removeAttribute('aria-invalid');});
  const result=target.querySelector('.worksheet-result');
  result.textContent='';
  result.className='worksheet-result';
});
document.addEventListener('keydown', event=>{
  if (event.key==='Escape'&&menuOpen) setMenu(false,true);
});
document.addEventListener('visibilitychange',()=>{
  if (!document.hidden) return;
  if (sequence) { stopSequence(); drawSteps(); }
  document.querySelector('video')?.pause();
});
preference.addEventListener('change',()=>{
  applyMotion();
  if (document.querySelector('#steps')) drawSteps();
});
colorPreference.addEventListener('change',applyTheme);
window.addEventListener('hashchange',()=>render(true));
render(Boolean(location.hash));
