'use strict';
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const icons = {
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  pin:'<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  menu:'M3 6h18M3 12h18M3 18h18',down:'M12 4v16m-7-7 7 7 7-7',up:'M12 20V4m-7 7 7-7 7 7',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
  search:'<circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5.5 5.5"/>',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list:'M4 5h1m4 0h12M4 12h1m4 0h12M4 19h1m4 0h12',
  close:'M5 5l14 14M5 19 19 5',launch:'M6 18 18 6M6 6h12v12',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',desktop:'M3 4h18v13H3zM12 17v4m-5 0h10',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18.5h2"/>',
  energy:'M14 2 3.8 13h7L10 22 20.2 10h-7z',
  materials:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  medical:'<circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><path d="M8 12H2a10 10 0 0 1 5-8.66l3 5.2A4 4 0 0 0 8 12ZM16 12h6a10 10 0 0 0-5-8.66l-3 5.2A4 4 0 0 1 16 12ZM10 15.46l-3 5.2a10 10 0 0 0 10 0l-3-5.2a4 4 0 0 1-4 0Z"/>',
  optics:'M2 12c4.5 0 3.5-8 7-8s2.5 16 6 16 2.5-8 7-8',
  earth:'<circle cx="12" cy="12" r="8"/><path d="M4 13C-4 22 8 19 15 14S26 3 18 6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  linkedin:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-6.5M12 13.5c0-4 5-4 5 0V17"/>',
  data:'M3 3v18h18M8 16v-5m5 5V6m5 10V9',check:'M4 12l5 5 11-11'
};
function icon(name,cls='') {
  const drawing=icons[name];
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawing.startsWith('<')?drawing:'<path d="'+drawing+'"/>'}</svg>`;
}
all('[data-icon]').forEach(node=>node.outerHTML=icon(node.dataset.icon,node.className));
const fields={
  all:['All','الكل'],data:['Data & quality','البيانات والجودة'],energy:['Energy','الطاقة'],materials:['Materials','المواد'],
  medical:['Nuclear & life sciences','الفيزياء النووية والحيوية'],optics:['Optics & waves','البصريات والموجات'],
  earth:['Earth & space','الأرض والفضاء']
};
const figures=[['Wave interference','تداخل الموجات'],['Radial waves','موجات دائرية'],['Standing wave','موجة واقفة']];
// Each entry is [project id, index into that project's skills].
const skillRows={
  data:[['Miqyas',1],['QualityScope',0],['DataPhys',1]],
  energy:[['ElectroLab',2],['PetroPhys',1],['ThermoScan',0]],
  materials:[['MaterialsLab',0],['CryoLab',0],['NanoLab',2]],
  medical:[['RadSafe',2],['BioPhys',1],['MedPhys',1]],
  optics:[['MicroscopyLab',0],['OptiBench',1],['AcoustiLab',0]],
  earth:[['GeoMag',0],['Seismo',2],['ClimateLab',2]]
};
// Display order: the first eight form the Featured group and lead with calibration, uncertainty
// and quality work. The rest go visually striking first. Same-field projects are never back to
// back in Featured. The same order holds inside every field filter; unlisted projects go last.
const showcase=["Miqyas","MaterialsLab","QualityScope","RadSafe","DataPhys","MicroscopyLab","HydroLab","LaserLab","Genesis","NuclearPower","ClimateLab","AutoPhys","Project-Infinity","AcceleratorLab","PetroPhys","WaveLab","GeoMag","SemiFab","CoolTech","SpaceLab","BioPhys","FluidLab","Spectra","AtmoLab","CryoLab","Seismo","GridSim","MedPhys","Madar","ThermoScan","AstroSky","ElectroLab","NanoLab","OptiBench","MotionLab","AcoustiLab","SensorLab","DesalLab"];
const place=p=>{const i=showcase.indexOf(p.id);return i<0?showcase.length:i};
projects.sort((a,b)=>place(a)-place(b));
projects.forEach((p,i)=>p.featured=i<8);
let language=0, field='all', figure=0, current, origin;
try {language=Number(localStorage.getItem('physPortfolio.language')==='ar')} catch {}
const tr=(en,ar)=>language?ar:en;
const findProject=id=>projects.find(p=>p.id===id);
const setPressed=(node,active)=>node.setAttribute('aria-pressed',String(active));
const tag=key=>`<span class="tag ${key}">${icon(key)} ${fields[key][language]}</span>`;
// Accept technical terms in both definite and indefinite forms.
const clean=value=>value.normalize('NFKD').toLowerCase().replace(/[\u0640\u064b-\u065f]/g,'').replace(/(^|\s)ال(?=[ء-ي]{3,})/gu,'$1').trim();

// Every app reads ?lang= and opens in the language chosen here.
const catalogLink=p=>p.src+'?lang='+tr('en','ar');
function renderGallery(){
  const q=clean($('search').value);
  const byName=projects.find(p=>clean(p.name)===q||clean(p.id)===q||clean(p.release||'')===q&&q);
  const matches=projects.filter(p=>(field==='all'||p.field===field) &&
    (!q || (byName?p===byName:clean([p.name,...p.summary,...(p.note||[]),...p.skills.flat(),...fields[p.field]].join(' ')).includes(q))));
  $('count').textContent=matches.length;
  $('count').setAttribute('aria-label',tr(matches.length+' projects','عدد المشاريع المعروضة '+matches.length));
  $('gallery').innerHTML=matches.map((p,i)=>`${!q&&field==='all'&&(i===0||i===8)?`<h3 class="groupTitle">${i===0?tr("Featured","مشاريع مختارة"):tr("More projects","مشاريع أخرى")} <bdi>${i===0?"08":String(projects.length-8)}</bdi></h3>`:""}
    <article class="project${p.featured?' featured':''}" data-id="${p.id}">
      <div class="thumb"><img loading="${i<3?'eager':'lazy'}" decoding="async" src="assets/thumbs/${p.release||p.id}${tr('','-ar')}.webp" width="780" height="488" alt="${p.name} · ${tr('desktop preview','معاينة على الحاسوب')}"></div>
      <div class="cardText">${p.featured?`<span class="badge">${tr('Featured','مختار')}</span>`:''}${tag(p.field)}
        <h3><bdi dir="ltr">${p.name}</bdi></h3>
        <p>${p.summary[language]}</p>
        <div class="cardSkills">${p.skills[language].map(s=>'<span>'+s+'</span>').join('')}</div>
        <div class="cardActions">
          <button class="details" aria-label="${tr('View details for ','عرض تفاصيل ')+p.name}">${tr('View details','عرض التفاصيل')}${icon('right','flip')}</button>
          <a class="direct" target="_blank" rel="noopener" href="${catalogLink(p)}" title="${tr('Open app','افتح التطبيق')}" aria-label="${tr('Open app in a new tab, ','افتح التطبيق في علامة تبويب جديدة، ')+p.name}">${tr('Open app','افتح التطبيق')}${icon('launch','flip')}</a>
        </div>
      </div>
    </article>`).join('');
  for(const im of all('#gallery .thumb img')){
    im.addEventListener('error',()=>{im.src=im.getAttribute('src').replace('assets/thumbs/','shots/')},{once:true})
  }
  $('empty').hidden=!!matches.length;
  $('future').hidden=!upcoming.length||!!q||field!=='all';
  $('future').innerHTML='<span>'+tr('Coming soon','قريبًا')+'</span>'+upcoming.map(name=>'<bdi dir="ltr">'+name+'</bdi>').join('');
}
function renderFields(){
  $('filters').innerHTML=Object.keys(fields).map(k=>`<button data-field="${k}" aria-pressed="${field===k}">${k==='all'?'':icon(k)}${fields[k][language]}</button>`).join('');
}
function selectField(key){
  field=key;
  all('#filters button').forEach(b=>setPressed(b,b.dataset.field===field));
  renderGallery();
}
function renderMatrix(){
  const headings=language?['المجال','مثال ١','مثال ٢','مثال ٣']:['Field','Example 1','Example 2','Example 3'];
  $('matrix').innerHTML=`<table><thead><tr>${headings.map(s=>'<th scope="col">'+s+'</th>').join('')}</tr></thead>
    <tbody>${Object.entries(skillRows).map(([k,refs])=>`<tr><th scope="row">${tag(k)}</th>${refs.map(([id,n],i)=>{
      const p=findProject(id);return `<td><button data-ref="${id}"><small>${headings[i+1]}</small><span>${p.skills[language][n]}<bdi dir="ltr">${p.name}</bdi></span>${icon('right','flip')}</button></td>`
    }).join('')}</tr>`).join('')}</tbody></table>`;
}
function renderFiles(){
  const fileTypes=[
    [tr('Portfolio PDF','ملف الأعمال'),'Siraj-Portfolio','pdf','A4 · PDF'],
    [tr('LinkedIn banner','غلاف لينكدإن'),'Siraj-Banner','png','1584 × 396 · PNG'],
    [tr('Share image','صورة للمشاركة'),'Siraj-Share','png','1200 × 630 · PNG']
  ];
  $('files').innerHTML=fileTypes.map(([label,file,ext,size])=>`<article class="file">
      <img loading="lazy" src="assets/${file}-${tr('EN','AR')}.webp" width="720" height="320" alt="">
      <div><h3>${label}</h3><bdi dir="ltr">${size}</bdi>
      <div class="links">${[tr('EN','AR'),tr('AR','EN')].map(lang=>`<a download href="downloads/${file}-${lang}.${ext}" aria-label="${lang==='EN'?'English':'العربية'} · ${tr('Download ','تنزيل ')+label}">${icon('download')}<span lang="${lang.toLowerCase()}">${lang==='EN'?'English':'العربية'}</span></a>`).join('')}</div>
    </div></article>`).join('');
}
function showShot(mobile) {
  const src='shots/'+(current.release||current.id)+tr('','-ar')+(mobile?'-mobile':'')+'.webp';
  setPressed($('desktopShot'),!mobile);setPressed($('mobileShot'),mobile);
  $('shot').src=src;$('full').href=src;
  $('shot').alt=current.name+' · '+(mobile?tr('mobile screenshot','لقطة شاشة الجوال'):tr('desktop screenshot','لقطة شاشة الحاسوب'));
}
function openDetail(id,trigger){
  current=findProject(id);origin=trigger;
  $('projectName').textContent=current.name;
  $('category').innerHTML=tag(current.field);
  $('summary').textContent=current.summary[language];
  $('scope').textContent=current.note[language];
  $('keySkills').innerHTML=current.skills[language].map(s=>'<li>'+icon('check')+s+'</li>').join('');
  $('launch').href=catalogLink(current);
  $('projectPost').href='downloads/projects/'+(current.release||current.id)+'-'+tr('EN','AR')+'.jpg';
  showShot(matchMedia("(max-width: 560px)").matches);
  $('detail').showModal();
  $('detail').scrollTop=0;
  $('projectName').focus({preventScroll:true});
}
function setFigure(delta=0) {
  figure=(figure+delta+figures.length)%figures.length;
  window.heroWave?.set(figure);
  $('figlabel').innerHTML=`<b>${tr('FIG.','شكل')} 0${figure+1}</b><span>${figures[figure][language]}</span>`;
}
function renderLanguage(){
  document.documentElement.lang=tr('en','ar');document.documentElement.dir=tr('ltr','rtl');
  document.title=tr('Siraj Qutb — Physics graduate · Interactive scientific software','سراج قطب — خريج فيزياء · برمجيات علمية تفاعلية');
  document.querySelector('meta[name=description]').content=tr('Siraj Qutb is a physics graduate in Saudi Arabia building interactive scientific software: 38 bilingual projects in measurement, simulation and data analysis.','سراج قطب خريج فيزياء في السعودية يبني برمجيات علمية تفاعلية: ٣٨ مشروعًا ثنائي اللغة في القياس والمحاكاة وتحليل البيانات.');
  all('[data-ar]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=el.dataset[tr('en','ar')]});
  all('[data-label]').forEach(el=>{el.dataset.enLabel??=el.getAttribute('aria-label');el.setAttribute('aria-label',tr(el.dataset.enLabel,el.dataset.label))});
  $('language').innerHTML=icon('globe')+'<span lang="'+tr('ar','en')+'">'+tr('العربية','English')+'</span>';
  $('pdf').href='downloads/Siraj-Portfolio-'+tr('EN','AR')+'.pdf';
  $('search').placeholder=tr('Search projects…','ابحث في المشاريع…');
  renderFields();renderGallery();renderMatrix();renderFiles();setFigure();
}
$('gallery').addEventListener('click',e=>{
  const trigger=e.target.closest('.details');
  if(trigger)openDetail(trigger.closest('[data-id]').dataset.id,trigger);
});
$('matrix').addEventListener('click',e=>{
  const trigger=e.target.closest('[data-ref]');if(trigger)openDetail(trigger.dataset.ref,trigger);
});
$('desktopShot').onclick=()=>showShot(false);$('mobileShot').onclick=()=>showShot(true);
$('closeDetail').onclick=()=>$('detail').close();
$('detail').onclose=()=>origin?.focus({preventScroll:true});
$('detail').onclick=e=>{if(e.target===$('detail')){
  const b=e.target.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close();
}};
$('filters').onclick=e=>{const b=e.target.closest('button');if(b)selectField(b.dataset.field)};
$('search').oninput=renderGallery;
$('reset').onclick=()=>{$('search').value='';selectField('all');$('search').focus()};
function view(list){
  $('gallery').classList.toggle('list',list);setPressed($('listBtn'),list);setPressed($('gridBtn'),!list)
}
$('gridBtn').onclick=()=>view(false);$('listBtn').onclick=()=>view(true);
$('previous').onclick=()=>setFigure(-1);$('next').onclick=()=>setFigure(1);
function menu(on){
  $('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',String(on));$('menu').innerHTML=icon(on?'close':'menu');
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes($('menu'))&&$('nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}});
const pages=all('nav a');
function spy(){
  const active=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?pages.at(-1):pages.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<120).at(-1);
  pages.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
$('language').onclick=()=>{
  const visible=all('.project').find(n=>n.getBoundingClientRect().bottom>90&&n.getBoundingClientRect().top<130)||all('main section').find(n=>n.getBoundingClientRect().bottom>90);
  const top=visible?.getBoundingClientRect().top, id=visible?.dataset.id;
  language=1-language;
  try{localStorage.setItem('physPortfolio.language',tr('en','ar'))}catch{}
  renderLanguage();
  const ref=id?document.querySelector('[data-id="'+id+'"]'):visible;
  if(ref&&scrollY>40)window.scrollBy({top:ref.getBoundingClientRect().top-top,behavior:'instant'});
  spy()
};
renderLanguage();spy();window.addEventListener('scroll',spy,{passive:true});

// Hero statistics are computed from the catalog.
const stats={statProjects:projects.length,statFields:new Set(projects.map(p=>p.field)).size,statLanguages:2};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(const id in stats)$(id).textContent=stats[id];
function countUp(){
  const start=performance.now();
  (function tick(now){
    const k=Math.min((now-start)/1100,1),e=1-(1-k)**3;
    for(const id in stats)$(id).textContent=Math.round(stats[id]*e);
    if(k<1)requestAnimationFrame(tick);
  })(start);
}
if(!still){
  if(document.documentElement.classList.contains('intro'))window.addEventListener('introend',countUp,{once:true});
  else countUp();
}

// Cursor-following highlight on project cards.
$('gallery').addEventListener('pointermove',e=>{
  const card=e.target.closest('.project');if(!card)return;
  const b=card.getBoundingClientRect();
  card.style.setProperty('--mx',e.clientX-b.left+'px');card.style.setProperty('--my',e.clientY-b.top+'px');
});

// Reveal sections and cards as they scroll into view.
if(!still&&'IntersectionObserver' in window){
  const seen=new IntersectionObserver(entries=>{
    entries.filter(e=>e.isIntersecting).forEach((e,i)=>{
      const n=e.target;seen.unobserve(n);
      n.style.setProperty('--d',Math.min(i,5)*70+'ms');n.classList.add('in');
      n.addEventListener('transitionend',ev=>{if(ev.target===n)n.classList.remove('reveal','in')});
    });
  },{rootMargin:'0px 0px -6% 0px'});
  all('#about .wrap>*,.sectionTop,#filters,.project,.groupTitle,#future,#skills .wrap>*,#downloads>*,.file,#contact .wrap>*').forEach(n=>{n.classList.add('reveal');seen.observe(n)});
}

// Browsers can treat separate file:// URLs as distinct origins and open the
// destination instead of saving it. Create a same-origin Blob on demand.
function saveLocalFile(filename, type, base64){
  const bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));
  const href=URL.createObjectURL(new Blob([bytes],{type}));
  const link=document.createElement('a');
  link.download=filename;link.href=href;
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(href),30000);
}
document.addEventListener('click',event=>{
  const a=event.target.closest('a[download]');
  if(!a||!a.href.startsWith('file:')||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const filename=a.href.split('/').pop(),script=document.createElement('script');
  script.src='assets/save/'+filename+'.js';
  script.onload=()=>script.remove();
  script.onerror=()=>{script.remove();window.open(a.href,'_blank','noopener')};
  document.head.append(script);
});

