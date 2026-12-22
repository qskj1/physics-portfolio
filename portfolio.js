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
  data:'M3 3v18h18M8 16v-5m5 5V6m5 10V9',check:'M4 12l5 5 11-11',
  pause:'M9 5v14M15 5v14',play:'M8 5v14l11-7z'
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
// Each entry is [project id, index into that project's skills].
const skillRows={
  data:[['Miqyas',1],['QualityScope',0],['DataPhys',1]],
  energy:[['ElectroLab',2],['PetroPhys',1],['ThermoScan',0]],
  materials:[['MaterialsLab',0],['CryoLab',0],['NanoLab',2]],
  medical:[['RadSafe',2],['BioPhys',1],['MedPhys',1]],
  optics:[['MicroscopyLab',0],['OptiBench',1],['AcoustiLab',0]],
  earth:[['GeoMag',0],['Seismo',2],['ClimateLab',2]]
};
// One project to open first for each kind of job.
const roles=[['Calibration','المعايرة','Miqyas'],['Quality','الجودة','QualityScope'],['Laboratory','المختبرات','RadSafe']];
// Display order. The first FEATURED projects are shown large and in the hero; they alternate
// striking visuals with calibration and quality work. The rest are mixed by field and look.
// The same order holds inside every field filter; unlisted projects go last.
const FEATURED=8;
const showcase=["Genesis","Miqyas","LaserLab","QualityScope","HydroLab","MicroscopyLab","RadSafe","MaterialsLab","DataPhys","AutoPhys","SensorLab","NuclearPower","Project-Infinity","SemiFab","ClimateLab","PetroPhys","AcceleratorLab","Spectra","SpaceLab","CoolTech","WaveLab","GeoMag","CryoLab","FluidLab","Seismo","BioPhys","AtmoLab","OptiBench","AstroSky","GridSim","MotionLab","Madar","MedPhys","NanoLab","ElectroLab","AcoustiLab","DesalLab","ThermoScan"];
const place=p=>{const i=showcase.indexOf(p.id);return i<0?showcase.length:i};
projects.sort((a,b)=>place(a)-place(b));
projects.forEach((p,i)=>p.featured=i<FEATURED);
let language=0, field='all', figure=0, open=false, playing=false, current, origin;
try {language=Number(localStorage.getItem('physPortfolio.language')==='ar')} catch {}
const tr=(en,ar)=>language?ar:en;
const findProject=id=>projects.find(p=>p.id===id);
const setPressed=(node,active)=>node.setAttribute('aria-pressed',String(active));
const tag=key=>`<span class="tag ${key}">${icon(key)} ${fields[key][language]}</span>`;
// Accept technical terms in both definite and indefinite forms.
const clean=value=>value.normalize('NFKD').toLowerCase().replace(/[\u0640\u064b-\u065f]/g,'').replace(/(^|\s)ال(?=[ء-ي]{3,})/gu,'$1').trim();

// Every app reads ?lang= and opens in the language chosen here.
const catalogLink=p=>p.src+'?lang='+tr('en','ar');
const shotOf=(p,suffix='')=>'shots/'+(p.release||p.id)+tr('','-ar')+suffix+'.webp';
const thumbOf=p=>'assets/thumbs/'+(p.release||p.id)+tr('','-ar')+'.webp';
const twoSizes=p=>`src="${thumbOf(p)}" srcset="${thumbOf(p)} 780w, ${shotOf(p)} 1440w"`;
const actions=p=>`<div class="cardActions">
          <button class="details" aria-label="${tr('View details for ','عرض تفاصيل ')+p.name}">${tr('View details','عرض التفاصيل')}${icon('right','flip')}</button>
          <a class="direct" target="_blank" rel="noopener" href="${catalogLink(p)}" aria-label="${tr('Open app in a new tab, ','افتح التطبيق في علامة تبويب جديدة، ')+p.name}">${tr('Open app','افتح التطبيق')}${icon('launch','flip')}</a>
        </div>`;
const number=i=>String(i+1).padStart(2,'0');
function renderFeatured(){
  $('featured').innerHTML=projects.slice(0,FEATURED).map((p,i)=>`<article class="feature ${p.field}" data-id="${p.id}">
      <div class="visual">
        <div class="frame"><div class="frameBar" aria-hidden="true"><b>${tr('FIG.','شكل')} ${number(i)}</b><span></span></div>
          <picture><source media="(max-width:560px)" srcset="${shotOf(p,'-mobile')}" width="390" height="600">
            <img loading="lazy" decoding="async" ${twoSizes(p)} sizes="(max-width:900px) 94vw, 800px" width="1440" height="900" alt="${p.name} · ${tr('app preview','معاينة التطبيق')}"></picture></div>
        <img class="phone" loading="lazy" decoding="async" src="${shotOf(p,'-mobile')}" width="390" height="844" alt="">
      </div>
      <div class="featureText">${tag(p.field)}
        <h3><bdi dir="ltr" lang="en">${p.name}</bdi></h3>
        <p>${p.summary[language]}</p>
        <div class="cardSkills">${p.skills[language].map(s=>'<span>'+s+'</span>').join('')}</div>
        ${actions(p)}
      </div>
    </article>`).join('');
}
function renderGallery(){
  const q=clean($('search').value);
  const byName=projects.find(p=>clean(p.name)===q||clean(p.id)===q||clean(p.release||'')===q&&q);
  const matches=projects.filter(p=>(field==='all'||p.field===field) &&
    (!q || (byName?p===byName:clean([p.name,...p.summary,...(p.note||[]),...p.skills.flat(),...fields[p.field]].join(' ')).includes(q))));
  $('count').textContent=matches.length;
  $('count').setAttribute('aria-label',tr(matches.length+' projects','عدد المشاريع المعروضة '+matches.length));
  $('gallery').hidden=$('tools').hidden=$('filters').hidden=!open;
  $('teaser').hidden=open;
  $('empty').hidden=!open||!!matches.length;
  $('toggleAll').setAttribute('aria-expanded',String(open));
  $('toggleAll').innerHTML='<span>'+(open?tr('Show fewer','عرض أقل'):tr(`See all ${projects.length} projects`,`عرض كل المشاريع (${projects.length})`))+'</span>'+icon(open?'up':'down');
  $('teaser').textContent=tr(`${projects.length-FEATURED} more projects, across the same ${Object.keys(skillRows).length} fields.`,`${projects.length-FEATURED} مشروعًا آخر في المجالات الـ${Object.keys(skillRows).length} نفسها.`);
  $('gallery').innerHTML=!open?'':matches.map(p=>`<article class="project" data-id="${p.id}">
      <div class="thumb"><img loading="lazy" decoding="async" src="${thumbOf(p)}" width="780" height="488" alt="${p.name} · ${tr('desktop preview','معاينة على الحاسوب')}"></div>
      <div class="cardText">${tag(p.field)}
        <h3><bdi dir="ltr" lang="en">${p.name}</bdi></h3>
        <p>${p.summary[language]}</p>
        ${actions(p)}
      </div>
    </article>`).join('');
}
function renderFields(){
  $('filters').innerHTML=Object.keys(fields).map(k=>`<button data-field="${k}" aria-pressed="${field===k}">${k==='all'?'':icon(k)}${fields[k][language]}</button>`).join('');
}
function selectField(key){
  field=key;open=open||key!=='all';
  all('#filters button').forEach(b=>setPressed(b,b.dataset.field===field));
  renderGallery();
}
const phone=matchMedia('(max-width:560px)');
phone.onchange=renderMatrix;
function renderMatrix(){
  // On phones each field folds, and only the first one starts open.
  const fold=phone.matches;
  $('matrix').innerHTML=Object.entries(skillRows).map(([k,refs],i)=>`<${fold?'details':'div'} class="skillRow"${fold&&!i?' open':''}>${fold?'<summary>':''}<h3>${tag(k)}</h3>${fold?icon('down')+'</summary>':''}<ul>${refs.map(([id,n])=>{
      const p=findProject(id);return `<li><button data-ref="${id}"><span>${p.skills[language][n]}<bdi dir="ltr" lang="en">${p.name}</bdi></span>${icon('right','flip')}</button></li>`
    }).join('')}</ul></${fold?'details':'div'}>`).join('');
}
function renderRoles(){
  $('roles').innerHTML=roles.map(([en,ar,id])=>{const p=findProject(id);return `<button data-ref="${id}"><small>${tr(en,ar)}</small>
      <b><bdi dir="ltr" lang="en">${p.name}</bdi>${icon('right','flip')}</b><span>${p.skills[language].join(tr(', ','، '))}</span></button>`}).join('');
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
  const src=shotOf(current,mobile?'-mobile':'');
  setPressed($('desktopShot'),!mobile);setPressed($('mobileShot'),mobile);
  $('shot').src=src;$('full').href=src;
  $('shot').alt=current.name+' · '+(mobile?tr('mobile screenshot','لقطة شاشة الجوال'):tr('desktop screenshot','لقطة شاشة الحاسوب'));
}
// Each project has its own address, such as #project/Miqyas, so it can be shared and Back closes it.
const linked=()=>findProject(location.hash.match(/^#project\/(.+)$/)?.[1]);
function syncAddress(){
  const p=linked();
  if(p)openDetail(p.id,document.querySelector(`[data-id="${p.id}"] .details`));
  else if($('detail').open)$('detail').close();
}
function openDetail(id,trigger){
  if(linked()?.id!==id)history.pushState({opened:true},'','#project/'+id);
  current=findProject(id);origin=trigger;
  $('projectName').textContent=current.name;
  $('category').innerHTML=tag(current.field);
  $('summary').textContent=current.summary[language];
  $('scope').textContent=current.note[language];
  $('keySkills').innerHTML=current.skills[language].map(s=>'<li>'+icon('check')+s+'</li>').join('');
  $('launch').href=catalogLink(current);
  $('projectPost').href='downloads/projects/'+(current.release||current.id)+'-'+tr('EN','AR')+'.jpg';
  showShot(matchMedia("(max-width: 560px)").matches);
  if(!$('detail').open)$('detail').showModal();
  $('detail').scrollTop=0;
  $('projectName').focus({preventScroll:true});
}
// Hero stack: the front card is figure 0..FEATURED-1, with the next two behind it.
function renderStack(){
  $('stack').innerHTML=projects.slice(0,FEATURED).map(p=>`<button class="sheet ${p.field}" data-ref="${p.id}" aria-label="${tr('View details for ','عرض تفاصيل ')+p.name}"><img decoding="async" width="1440" height="900" alt=""></button>`).join('');
}
function setFigure(delta=0) {
  figure=(figure+delta+FEATURED)%FEATURED;
  all('.sheet').forEach((sheet,i)=>{
    const depth=(i-figure+FEATURED)%FEATURED,p=projects[i],im=sheet.firstChild;
    sheet.dataset.depth=depth<3?depth:depth===FEATURED-1?'gone':'wait';
    sheet.tabIndex=depth?-1:0;
    if(depth)sheet.setAttribute('aria-hidden','true');else sheet.removeAttribute('aria-hidden');
    // Only the visible cards, and the one coming next, are downloaded.
    if(depth<4&&!im.src){im.sizes='(max-width:900px) 88vw, 620px';im.srcset=`${thumbOf(p)} 780w, ${shotOf(p)} 1440w`;im.src=thumbOf(p)}
  });
  $('figlabel').innerHTML=`<b>${tr('FIG.','شكل')} ${number(figure)}</b><bdi dir="ltr" lang="en">${projects[figure].name}</bdi>`;
}
let timer=0;
function setPlaying(on){
  playing=on;clearInterval(timer);
  if(on)timer=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight*.6&&!$('stack').matches(':hover,:focus-within')&&!document.documentElement.classList.contains('intro'))setFigure(1)},6000);
  window.heroWave?.pause(!on);
  $('cycle').innerHTML=icon(on?'pause':'play');
  $('cycle').setAttribute('aria-label',on?tr('Pause the motion','إيقاف الحركة'):tr('Play the motion','تشغيل الحركة'));
}
function renderLanguage(){
  document.documentElement.lang=tr('en','ar');document.documentElement.dir=tr('ltr','rtl');
  document.title=tr('Siraj Qutb · Physics graduate for calibration, quality and lab work','سراج قطب · خريج فيزياء للمعايرة والجودة والمختبرات');
  document.querySelector('meta[name=description]').content=tr('Siraj Qutb is a physics graduate in Saudi Arabia looking for calibration, quality or lab work. 38 interactive projects in measurement, simulation and data analysis, in English and Arabic.','سراج قطب خريج فيزياء في السعودية يبحث عن عمل في المعايرة أو الجودة أو المختبرات. 38 مشروعًا تفاعليًا في القياس والمحاكاة وتحليل البيانات، بالعربية والإنجليزية.');
  all('[data-ar]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=el.dataset[tr('en','ar')]});
  all('[data-label]').forEach(el=>{el.dataset.enLabel??=el.getAttribute('aria-label');el.setAttribute('aria-label',tr(el.dataset.enLabel,el.dataset.label))});
  $('language').innerHTML=icon('globe')+'<span lang="'+tr('ar','en')+'">'+tr('العربية','English')+'</span>';
  $('pdf').href='downloads/Siraj-Portfolio-'+tr('EN','AR')+'.pdf';
  $('search').placeholder=tr('Search projects…','ابحث في المشاريع…');
  renderFields();renderFeatured();renderGallery();renderMatrix();renderRoles();renderFiles();renderStack();setFigure();setPlaying(playing);window.renderCaliper?.();
}
$('projects').addEventListener('click',e=>{
  const trigger=e.target.closest('.details');
  if(trigger)openDetail(trigger.closest('[data-id]').dataset.id,trigger);
});
for(const id of ['matrix','stack','roles','bench'])$(id).addEventListener('click',e=>{
  const trigger=e.target.closest('[data-ref]');if(trigger)openDetail(trigger.dataset.ref,trigger);
});
$('desktopShot').onclick=()=>showShot(false);$('mobileShot').onclick=()=>showShot(true);
$('closeDetail').onclick=()=>$('detail').close();
$('detail').onclose=()=>{
  origin?.focus({preventScroll:true});
  if(!linked())return;
  if(history.state?.opened)history.back();else history.replaceState(null,'',location.pathname+location.search);
};
addEventListener('popstate',syncAddress);
$('detail').onclick=e=>{if(e.target===$('detail')){
  const b=e.target.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)e.target.close();
}};
$('filters').onclick=e=>{const b=e.target.closest('button');if(b)selectField(b.dataset.field)};
$('search').oninput=()=>{open=open||!!$('search').value.trim();renderGallery()};
$('toggleAll').onclick=()=>{
  open=!open;
  if(!open){$('search').value='';selectField('all');$('archive').scrollIntoView({block:'start'})}
  else{const top=$('allTitle').getBoundingClientRect().top;renderGallery();window.scrollBy({top:$('allTitle').getBoundingClientRect().top-top,behavior:'instant'});$('allTitle').focus({preventScroll:true})}
};
$('reset').onclick=()=>{$('search').value='';selectField('all');$('search').focus()};
function view(list){
  $('gallery').classList.toggle('list',list);setPressed($('listBtn'),list);setPressed($('gridBtn'),!list)
}
$('gridBtn').onclick=()=>view(false);$('listBtn').onclick=()=>view(true);
// Stepping by hand stops the slideshow and the wave behind it.
const step=delta=>{setPlaying(false);setFigure(delta)};
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('cycle').onclick=()=>setPlaying(!playing);
function menu(on){
  $('nav').classList.toggle('open',on);$('menu').setAttribute('aria-expanded',String(on));$('menu').innerHTML=icon(on?'close':'menu');
}
// The links come before the button in the page, so opening the menu moves focus to the first one.
$('menu').onclick=()=>{const on=!$('nav').classList.contains('open');menu(on);if(on)$('nav').querySelector('a').focus({preventScroll:true})};
document.addEventListener('click',e=>{if(!e.composedPath().includes($('menu'))&&$('nav').classList.contains('open'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){menu(false);$('menu').focus()}});
const pages=all('nav a');
function spy(){
  const active=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3?pages.at(-1):pages.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<120).at(-1);
  pages.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
$('language').onclick=()=>{
  const cards='.feature,.project',visible=all(cards).find(n=>n.getBoundingClientRect().bottom>90&&n.getBoundingClientRect().top<130)||all('main section').find(n=>n.getBoundingClientRect().bottom>90);
  const top=visible?.getBoundingClientRect().top, index=all(cards).indexOf(visible);
  language=1-language;
  try{localStorage.setItem('physPortfolio.language',tr('en','ar'))}catch{}
  renderLanguage();
  const ref=index<0?visible:all(cards)[index];
  if(ref&&scrollY>40)window.scrollBy({top:ref.getBoundingClientRect().top-top,behavior:'instant'});
  spy()
};
renderLanguage();spy();if(linked())syncAddress();window.addEventListener('scroll',spy,{passive:true});

// Hero statistics are computed from the catalog.
const stats={statProjects:projects.length,statFields:new Set(projects.map(p=>p.field)).size,statLanguages:2};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
for(const id in stats)$(id).textContent=stats[id];
if(!still)setPlaying(true);

// Featured screenshots turn slightly towards the cursor.
if(!still&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  let queued=false,event;
  addEventListener('pointermove',e=>{
    event=e;if(queued)return;queued=true;
    requestAnimationFrame(()=>{
      queued=false;
      const card=event.target.closest?.('.feature,.project,.file');if(!card)return;
      const b=card.getBoundingClientRect(),x=event.clientX-b.left,y=event.clientY-b.top;
      card.style.setProperty('--mx',x+'px');card.style.setProperty('--my',y+'px');
      card.style.setProperty('--ry',((x/b.width-.5)*7).toFixed(2)+'deg');card.style.setProperty('--rx',((.5-y/b.height)*5).toFixed(2)+'deg');
    });
  },{passive:true});
}

// Featured screenshots settle into place as they arrive. Nothing is ever hidden, so a fast scroller always sees content.
if(!still&&'IntersectionObserver' in window){
  const seen=new IntersectionObserver(entries=>{
    entries.filter(e=>e.isIntersecting).forEach(e=>{seen.unobserve(e.target);e.target.classList.remove('low')});
  });
  all('.visual').forEach(n=>{n.classList.add('low');seen.observe(n)});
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

