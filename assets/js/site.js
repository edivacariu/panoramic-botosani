/* Panoramic Botoșani – funcții comune tuturor paginilor */
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(+n).toLocaleString('ro-RO',{minimumFractionDigits:1,maximumFractionDigits:2});
const ST={disponibil:'Disponibil',rezervat:'Rezervat',vandut:'Vândut'};
const NIV=['Parter','Etaj 1','Etaj 2'];
const ICON={arrow:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>',
  left:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>',
  right:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>',
  close:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13"/></svg>',
  menu:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 6h16M2 14h16"/></svg>',
  logo:'<img class="lg" src="assets/img/logo-180.png" alt="" width="42" height="42">'};

/* ---------- date derivate ---------- */
const apts=APARTAMENTE.map((a,i)=>({...a,i,ord:i,util:Math.round((a.loc+a.neloc)*100)/100,extM:a.ext[1],
  tip:a.bloc==='A'?(a.camere===3?'A-3':'A-2'):(a.nivel?'D-E':'D-P')}));
apts.forEach(a=>{a.extTxt=`${a.ext[0]} ${fmt(a.ext[1])} m²`;});
const byId=Object.fromEntries(apts.map(a=>[a.id,a]));
const label=a=>a.bloc==='A'?a.nume:'Ap. '+a.nume;
const bname=b=>b==='A'?'Bloc':'Duplex '+b.slice(1);
const nv=a=>a.bloc==='A'?NIV[a.nivel]:(a.nivel?'Etaj':'Parter');
const levFor=b=>b==='A'?NIVELE_A:NIVELE_C;
const VB={A:'20 30 1510 1200',C:'0 20 1600 1240'};
const BSLUG={A:'bloc',D1:'duplex-1',D2:'duplex-2'},SLUGB={'bloc':'A','duplex-1':'D1','duplex-2':'D2'};
const TIPURI_INFO={
  'A-2':{t:'2 camere',s:'Bloc',rep:'ap2'},'A-3':{t:'3 camere',s:'Bloc',rep:'ap1'},
  'D-P':{t:'3 camere, parter',s:'Duplex',rep:'c3'},'D-E':{t:'3 camere, etaj',s:'Duplex',rep:'c1'}};
const rcap=id=>(RENDERS.find(r=>r[0]===id)||['',''])[1];
const rimg=id=>`assets/img/renders/${id}.jpg`;
const telHref='tel:'+CONFIG.telefon.replace(/\s+/g,'');
const waHref=t=>CONFIG.whatsapp?`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`:'';
const ICON_WA='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
const ICON_TEL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>';
const callBtns=(t,cls='b-ink',cls2='b-line')=>`<a class="btn ${cls}" href="${telHref}">${ICON_TEL} Sună: ${esc(CONFIG.telefon)}</a>${CONFIG.whatsapp?`<a class="btn ${cls2}" href="${esc(waHref(t))}" target="_blank" rel="noopener">${ICON_WA} WhatsApp</a>`:''}`;

/* decupaj din planul real, cu apartamentul evidențiat; aripa înclinată a blocului se rotește drept */
function cropSVG(a,pad=40,opt={}){const N=levFor(a.bloc)[a.nivel];if(!N)return '';const p=N.poly[a.poz],ang=a.bloc==='A'&&a.poz>=2?-30:0,r=ang*Math.PI/180;
  const rp=p.map(([x,y])=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]);
  const xs=rp.map(v=>v[0]),ys=rp.map(v=>v[1]),x0=Math.min(...xs)-pad,y0=Math.min(...ys)-pad,w=Math.max(...xs)-x0+pad,h=Math.max(...ys)-y0+pad;
  const d=p.map((v,i)=>(i?'L':'M')+v.join(' ')).join('')+'Z';
  return `<svg viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" ${opt.square?'preserveAspectRatio="xMidYMid meet"':''} role="img" aria-label="Planul ${esc(label(a))}"><g transform="rotate(${ang})">
    <image href="${N.img}" width="${N.w}" height="${N.h}"/><path d="M-3000 -3000H5000V5000H-3000Z${d}" fill-rule="evenodd" fill="#fff" fill-opacity=".86"/>
    <path d="${d}" fill="none" stroke="#17191c" stroke-width="4"/></g></svg>`;}
/* planul întregului nivel, cu un apartament evidențiat */
function floorSVG(a){const N=levFor(a.bloc)[a.nivel];const p=N.poly[a.poz];const d=p.map((v,i)=>(i?'L':'M')+v.join(' ')).join('')+'Z';
  return `<svg viewBox="${VB[a.bloc==='A'?'A':'C']}" role="img" aria-label="${esc(label(a))} pe planul nivelului"><image href="${N.img}" width="${N.w}" height="${N.h}"/>
    <path d="M-3000 -3000H5000V5000H-3000Z${d}" fill-rule="evenodd" fill="#fff" fill-opacity=".55"/><path d="${d}" fill="#9a6c45" fill-opacity=".14" stroke="#9a6c45" stroke-width="6"/></svg>`;}

/* ---------- antet, meniu, subsol ---------- */
const NAV=[['proiecte.html','Proiecte','proiecte'],['despre.html','Despre noi','despre'],['galerie.html','Galerie','galerie'],['contact.html','Contact','contact']];
const PROJ_MENU=[['stancesti.html','Panoramic Stâncești','În vânzare'],['manastirea-doamnei.html','Panoramic Mănăstirea Doamnei','Finalizat și locuit'],['proiecte.html','Toate proiectele','']];
const ST_GROUP=['stancesti','apartamente','apartament','tur','proiect'];
const MD_GROUP=['md','mdtur'];
const MD_SUB=[['manastirea-doamnei.html','Prezentare','md'],['manastirea-doamnei.html#apartamente','Apartamente','x'],['tur-manastirea-doamnei.html','Tur virtual','mdtur'],['galerie.html#manastirea-doamnei','Galerie','x']];
const ST_SUB=[['stancesti.html','Prezentare','stancesti'],['apartamente.html','Apartamente','apartamente'],['tur-virtual.html','Tur virtual','tur'],['proiect.html','Despre proiect','proiect']];
function chrome(page,over){
  const inProj=k=>k==='proiecte'&&(page==='proiecte'||MD_GROUP.includes(page)||ST_GROUP.includes(page));
  const nav=NAV.map(([h,t,k])=>k==='proiecte'?`<div class="dd"><a href="${h}"${inProj(k)?' aria-current="page"':''} aria-haspopup="true">${t} <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></a><div class="ddm">${PROJ_MENU.map(([u,n,st])=>`<a href="${u}"><b>${n}</b>${st?`<span>${st}</span>`:''}</a>`).join('')}</div></div>`:`<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('');
  const hdr=document.createElement('header');hdr.className='hdr'+(over?' over':'');
  hdr.innerHTML=`<div class="wrap"><a class="logo" href="index.html" aria-label="Panoramic Botoșani, pagina principală">${ICON.logo}<b>Panoramic</b><span>Botoșani</span></a>
    <nav class="nav" aria-label="Navigare principală">${nav}</nav><a class="htel" href="${telHref}">${ICON_TEL}<span>${esc(CONFIG.telefon)}</span></a><a class="btn b-ink" href="contact.html">Programare vizionare</a>
    <button class="menuBtn" aria-label="Meniu" aria-expanded="false" aria-controls="mnav">${ICON.menu}</button></div>`;
  document.body.prepend(hdr);
  const PG=ST_GROUP.includes(page)?['Panoramic Stâncești','stancesti.html',ST_SUB]:MD_GROUP.includes(page)?['Panoramic Mănăstirea Doamnei','manastirea-doamnei.html',MD_SUB]:null;
  if(PG){const sb=document.createElement('nav');sb.className='psub';sb.setAttribute('aria-label',PG[0]);
    sb.innerHTML=`<div class="wrap"><a class="pn" href="${PG[1]}">${PG[0]}</a><div class="ps">${PG[2].map(([h,t,k])=>`<a href="${h}"${k===page?' aria-current="page"':''}>${t}</a>`).join('')}</div></div>`;
    const first=over?document.querySelector('main>section'):null;if(first)first.after(sb);else{const mn=document.querySelector('main');mn.prepend(sb);}}
  const m=document.createElement('div');m.className='mnav';m.id='mnav';m.setAttribute('aria-hidden','true');
  m.innerHTML=`<div class="top"><a class="logo" href="index.html">${ICON.logo}<b>Panoramic</b></a><button class="ibtn" aria-label="Închide meniul">${ICON.close}</button></div>
    <nav aria-label="Meniu">${[['index.html','Acasă'],['stancesti.html','Panoramic Stâncești'],['apartamente.html','Apartamente','s'],['tur-virtual.html','Tur virtual','s'],['manastirea-doamnei.html','Mănăstirea Doamnei'],['tur-manastirea-doamnei.html','Tur virtual','s'],['despre.html','Despre noi'],['galerie.html','Galerie'],['contact.html','Contact']].map(([h,t,c])=>`<a href="${h}"${c?' class="sub"':''}>${t}</a>`).join('')}</nav>
    <div class="foot"><a class="btn b-white" href="${telHref}">${ICON_TEL} Sună: ${esc(CONFIG.telefon)}</a>${CONFIG.whatsapp?`<a class="btn b-ghost" href="${esc(waHref('Bună ziua, aș dori detalii despre '+CONFIG.nume+'.'))}" target="_blank" rel="noopener">${ICON_WA} WhatsApp</a>`:''}<span>Program: ${esc(CONFIG.program)}</span></div>`;
  document.body.append(m);
  const mb=$('.menuBtn',hdr),open=o=>{m.classList.toggle('on',o);m.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)$('.ibtn',m).focus();else mb.focus();};
  mb.onclick=()=>open(true);$('.ibtn',m).onclick=()=>open(false);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on'))open(false);});
  const sc=()=>hdr.classList.toggle('scrolled',scrollY>40);addEventListener('scroll',sc,{passive:true});sc();
  const f=document.createElement('footer');f.className='ftr';
  f.innerHTML=`<div class="wrap"><div class="grid">
    <div><p class="big">Un altfel de „acasă”.</p><a class="btn b-white" href="contact.html" style="margin-top:28px">Programare vizionare ${ICON.arrow}</a></div>
    <div><h4>Panoramic Stâncești</h4><ul><li><a href="stancesti.html">Prezentare</a></li><li><a href="apartamente.html">Apartamente</a></li><li><a href="tur-virtual.html">Tur virtual</a></li><li><a href="proiect.html">Despre proiect</a></li></ul></div>
    <div><h4>Panoramic</h4><ul><li><a href="despre.html">Despre noi</a></li><li><a href="proiecte.html">Proiecte</a></li><li><a href="manastirea-doamnei.html">Mănăstirea Doamnei</a></li><li><a href="galerie.html">Galerie</a></li></ul></div>
    <div><h4>Contact</h4><ul><li><a href="${telHref}">${esc(CONFIG.telefon)}</a></li>${CONFIG.whatsapp?`<li><a href="${esc(waHref('Bună ziua, aș dori detalii despre '+CONFIG.nume+'.'))}" target="_blank" rel="noopener">WhatsApp</a></li>`:''}${CONFIG.email?`<li>${esc(CONFIG.email)}</li>`:''}<li>Program: ${esc(CONFIG.program)}</li></ul>${socialHTML()}</div></div>
    <div class="bot"><span>© ${new Date().getFullYear()} ${esc(CONFIG.nume)} · Dezvoltator și constructor: SC Interior Innovation SRL · <a href="confidentialitate.html">Politica de confidențialitate</a></span><span>Randările și imaginile de interior au caracter orientativ. Suprafețele provin din proiectele de arhitectură.</span></div></div>`;
  document.body.append(f);
}

/* ---------- apariție la derulare ---------- */
function reveal(){const els=$$('.rv');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e));}

/* ---------- lightbox (imagini și planuri) ---------- */
let LB=null;
function lightbox(){if(LB)return LB;const el=document.createElement('div');el.className='lb';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Vizualizare mărită');
  el.innerHTML=`<div class="top"><span class="lbc"></span><p></p><button class="ibtn lbp" aria-label="Anterioara">${ICON.left}</button><button class="ibtn lbn" aria-label="Următoarea">${ICON.right}</button><button class="ibtn lbx" aria-label="Închide">${ICON.close}</button></div><div class="body"></div><div class="thumbs"></div>`;
  document.body.append(el);let list=[],k=0,back=null;
  const show=()=>{const it=list[k];$('p',el).textContent=it.cap;$('.lbc',el).textContent=list.length>1?`${k+1} / ${list.length}`:'';const b=$('.body',el);b.classList.toggle('plan',!!it.html);
    b.innerHTML=it.html||`<img src="${it.src}" alt="${esc(it.cap)}" class="fi">`;$('.lbp',el).hidden=$('.lbn',el).hidden=list.length<2;
    const th=$('.thumbs',el);th.hidden=list.length<2||list.some(x=>x.html);if(!th.hidden){th.innerHTML=list.map((x,i)=>`<button data-k="${i}" aria-label="Imaginea ${i+1}"${i===k?' aria-current="true"':''}><img src="${x.src}" alt="" loading="lazy"></button>`).join('');const c=th.children[k];if(c)c.scrollIntoView({block:'nearest',inline:'center'});}};
  const close=()=>{el.hidden=true;document.body.style.overflow='';if(back)back.focus();};
  const step=d=>{k=(k+d+list.length)%list.length;show();};
  $('.thumbs',el).addEventListener('click',e=>{const t=e.target.closest('button[data-k]');if(t){k=+t.dataset.k;show();}});$('.lbx',el).onclick=close;$('.lbp',el).onclick=()=>step(-1);$('.lbn',el).onclick=()=>step(1);
  el.addEventListener('click',e=>{if(e.target===$('.body',el))close();});
  document.addEventListener('keydown',e=>{if(el.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);});
  let tx=null;el.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});el.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>60&&list.length>1)step(dx<0?1:-1);tx=null;});
  LB={open(items,i=0){list=items;k=i;back=document.activeElement;show();el.hidden=false;document.body.style.overflow='hidden';$('.lbx',el).focus();}};return LB;}
const openRenders=(ids,i)=>lightbox().open(ids.map(r=>({src:rimg(r),cap:rcap(r)})),i);

/* ---------- formular de contact ---------- */
function bindForm(form,ctx){form.addEventListener('submit',e=>{e.preventDefault();const out=$('.out',form);const fd=new FormData(form);
  const g=k=>(fd.get(k)||'').toString().trim();
  const txt=[`Bună ziua, aș dori o vizionare la ${CONFIG.nume}.`,`Nume: ${g('Nume')}`,`Telefon: ${g('Telefon')}`,`Apartament: ${g('Apartament')}`,`Programare: ${g('Programare')}`,g('Mesaj')?`Mesaj: ${g('Mesaj')}`:''].filter(Boolean).join('\n');
  const href=waHref(txt);
  out.innerHTML=`<p class="msg" role="status">Mesajul a fost pregătit în WhatsApp. Apăsați „Trimite” pentru a-l transmite. Dacă WhatsApp nu s-a deschis, <a href="${esc(href)}" target="_blank" rel="noopener">deschideți-l de aici</a> sau sunați la <a href="${telHref}"><b>${esc(CONFIG.telefon)}</b></a>.</p>`;
  const w=window.open(href,'_blank','noopener');if(!w)location.href=href;});}
function formHTML(sel){const opts=apts.filter(a=>a.stare!=='vandut').map(a=>`<option value="${esc(label(a))}"${sel===a.id?' selected':''}>${esc(label(a))} · ${bname(a.bloc)} · ${a.camere} camere · ${fmt(a.util)} m²</option>`).join('');
  return `<form class="form" novalidate><div class="two"><label>Nume și prenume<input name="Nume" required autocomplete="name"></label><label>Telefon<input name="Telefon" type="tel" required autocomplete="tel"></label></div>
      <div class="two"><label>Apartament de interes<select name="Apartament"><option value="Încă nu știu">Încă nu știu</option>${opts}</select></label>
   <label>Când v-ar conveni?<select name="Programare"><option>În timpul săptămânii</option><option>Sâmbătă</option></select></label></div>
   <label>Mesaj (opțional)<textarea name="Mesaj"></textarea></label>
   <label class="chk"><input type="checkbox" required name="Acord" value="da"> <span>Sunt de acord să fiu contactat în legătură cu această cerere. <a href="confidentialitate.html">Politica de confidențialitate</a></span></label>
   <div><button class="btn b-ink" type="submit">${ICON_WA} Trimiteți pe WhatsApp</button></div><p class="note">Cererea se trimite pe WhatsApp, la ${esc(CONFIG.telefon)}. Ne puteți și suna direct.</p><div class="out"></div></form>`;}
function formValid(form){form.addEventListener('submit',e=>{if(!form.checkValidity()){e.preventDefault();e.stopImmediatePropagation();form.reportValidity();}},true);}

function setHash(h){try{history.replaceState(null,'','#'+h);}catch(_){}}

/* ===================== mișcare & finisaj ===================== */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let IO=null;
function io(){if(IO)return IO;IO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');IO.unobserve(e.target);}}),{rootMargin:'0px 0px -10% 0px',threshold:.01}):null;return IO;}
function splitHead(h){if(h.dataset.sp)return;h.dataset.sp=1;let i=0;
  const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(t);return;}const w=document.createElement('span');w.className='w';const wi=document.createElement('span');wi.className='wi';wi.style.setProperty('--i',i++);wi.textContent=t;w.append(wi);f.append(w);});c.replaceWith(f);}else if(c.nodeType===1&&c.tagName!=='BR')walk(c);});};
  walk(h);h.classList.add('split');}
function motion(){const o=io();
  $$('main h1, main h2, .band h2').forEach(h=>{if(h.closest('.lb'))return;splitHead(h);if(o&&!RM)o.observe(h);else h.classList.add('in');});
  $$('main .ph, main .planBox, main .px, main .sg button, main .mg2 .t, main .stg button, main .jg button, main .masonry button, main .roomgrid .room, main .qband').forEach(p=>{if(p.dataset.rv||p.closest('.hgal'))return;p.dataset.rv=1;p.classList.add('rimg');if(o&&!RM)o.observe(p);else p.classList.add('in');});
  $$('.rv').forEach(e=>{if(o&&!RM)o.observe(e);else e.classList.add('in');});
  $$('main .nums b, .hero .facts b, .hx .facts b, .px .fx b, .apr b').forEach(b=>{if(b.dataset.ct)return;b.dataset.ct=1;const m=b.textContent.trim().match(/^(\d+)(.*)$/);if(!m||RM||+m[1]>=1000||+m[1]<2)return;const end=+m[1],rest=m[2];b.textContent='0'+rest;
    const run=()=>{const t0=performance.now(),d=1400;const st=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);b.textContent=Math.round(end*e)+rest;if(k<1)requestAnimationFrame(st);};requestAnimationFrame(st);};
    if(o){const ob=new IntersectionObserver(es=>{if(es[0].isIntersecting){run();ob.disconnect();}});ob.observe(b);}else run();});
}
function reveal(){motion();}
/* paralaxă */
function parallax(){if(RM)return;const els=$$('.hero>img, .band>img');if(!els.length)return;els.forEach(e=>e.dataset.par=1);let tk=false;
  const up=()=>{tk=false;const vh=innerHeight;els.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const p=(r.top+r.height/2-vh/2)/vh;e.style.transform=`translate3d(0,${(-p*8).toFixed(2)}%,0)`;});};
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(up);}},{passive:true});addEventListener('resize',up);up();}
/* antet: se ascunde la derulare în jos */
function hdrAuto(){const h=$('.hdr');if(!h)return;let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;h.classList.toggle('hide',y>y0&&y>240&&!document.body.style.overflow);y0=y;},{passive:true});}
/* tranziție între pagini */
function transitions(){if(RM)return;const pt=document.createElement('div');pt.className='pt';pt.innerHTML='<img src="assets/img/logo.png" alt="">';document.body.append(pt);requestAnimationFrame(()=>requestAnimationFrame(()=>pt.classList.add('out')));
  addEventListener('pageshow',e=>{if(e.persisted){pt.className='pt out';}});
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
    const href=a.getAttribute('href');if(!/^[\w-]+\.html(#[\w-]*)?$/.test(href))return;
    const [file]=href.split('#'),cur=location.pathname.split('/').pop()||'index.html';if(file===cur)return;
    e.preventDefault();pt.className='pt pre';requestAnimationFrame(()=>{pt.className='pt in';setTimeout(()=>{location.href=href;},430);});});}
/* derulare lină (doar pe calculator, cu rotița mouse-ului) */
function smoothScroll(){if(RM||!matchMedia('(pointer:fine)').matches)return;let tgt=scrollY,cur=scrollY,run=false;
  const loop=()=>{cur+=(tgt-cur)*.11;if(Math.abs(tgt-cur)<.5){cur=tgt;run=false;}scrollTo(0,cur);if(run)requestAnimationFrame(loop);};
  addEventListener('wheel',e=>{if(e.ctrlKey||document.body.style.overflow==='hidden'||e.deltaX||(e.deltaMode===0&&Math.abs(e.deltaY)<50&&!run))return;let n=e.target;while(n&&n!==document.body){const st=getComputedStyle(n);if(/(auto|scroll)/.test(st.overflowY+st.overflowX)&&(n.scrollHeight>n.clientHeight+1||n.scrollWidth>n.clientWidth+1))return;n=n.parentElement;}
    e.preventDefault();if(!run){tgt=cur=scrollY;}tgt=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,tgt+e.deltaY*(e.deltaMode===1?40:1)));if(!run){run=true;requestAnimationFrame(loop);}},{passive:false});
  addEventListener('scroll',()=>{if(!run){tgt=cur=scrollY;}},{passive:true});}
/* la trecerea mouse-ului peste o imagine: voal discret și „Vezi” */
function hoverView(){if(!matchMedia('(hover:hover)').matches)return;const SEL='main .ph, main .sg button, main .mg2 button, main .mg4 button, main .stg button, main .jg button, main .masonry button, main .roomgrid .room, main .planImg';
  const add=()=>$$(SEL).forEach(e=>{if(e.dataset.hv||e.querySelector('video'))return;e.dataset.hv=1;e.classList.add('hv');const t=document.createElement('span');t.className='hvv';t.setAttribute('aria-hidden','true');t.textContent=e.matches('a')?'Descoperă':'Vezi';e.append(t);});
  add();new MutationObserver(()=>add()).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});}
/* cursor personalizat (calculator) – nefolosit */
function cursor(){if(RM||!matchMedia('(pointer:fine)').matches)return;const c=document.createElement('div');c.className='cur';c.innerHTML='<span>Vezi</span>';document.body.append(c);
  addEventListener('mousemove',e=>{c.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;c.classList.add('on');},{passive:true});document.addEventListener('mouseleave',()=>c.classList.remove('on'));
  const VIEW='.ph, .px, .room, .sg button, .mg2 button, .mg4 button, .stg button, .jg button, .masonry button, .hgal figure button, .planImg, .roomgrid .room, a.ph';
  document.addEventListener('mouseover',e=>{const t=e.target;c.classList.toggle('view',!!t.closest(VIEW)&&!t.closest('.lb'));c.classList.toggle('link',!t.closest(VIEW)&&!!t.closest('a,button,select,input,textarea,label,[role=button]'));});
  addEventListener('mousedown',()=>c.classList.add('down'));addEventListener('mouseup',()=>c.classList.remove('down'));}
/* intro la prima vizită */
function intro(){if(RM)return;let seen=false;try{seen=sessionStorage.getItem('pb-intro')==='1';sessionStorage.setItem('pb-intro','1');}catch(_){}if(seen)return;
  const d=document.createElement('div');d.className='intro';d.setAttribute('aria-hidden','true');d.innerHTML=`<div class="mk">${ICON.logo}<b>Panoramic</b></div><div class="bar"><i></i></div>`;document.body.append(d);document.body.style.overflow='hidden';
  setTimeout(()=>{d.classList.add('done');document.body.style.overflow='';setTimeout(()=>d.remove(),1200);},1650);}
/* bară fixă de contact pe telefon */
function mobileCta(){const b=document.createElement('div');b.className='mcta';b.innerHTML=`<a class="btn b-ink" href="${telHref}">${ICON_TEL} Sună</a>${CONFIG.whatsapp?`<a class="btn b-white" href="${esc(waHref('Bună ziua, aș dori detalii despre '+CONFIG.nume+'.'))}" target="_blank" rel="noopener">${ICON_WA} WhatsApp</a>`:''}`;document.body.append(b);
  const t=()=>b.classList.toggle('on',scrollY>innerHeight*.6);addEventListener('scroll',t,{passive:true});t();}
/* tragere cu mouse-ul pe galerii orizontale */
function dragScroll(el){let x0=null,s0=0,mv=false;el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;x0=e.clientX;s0=el.scrollLeft;mv=false;});
  addEventListener('pointermove',e=>{if(x0===null)return;const dx=e.clientX-x0;if(Math.abs(dx)>4){mv=true;el.classList.add('drag');}el.scrollLeft=s0-dx;});
  addEventListener('pointerup',()=>{x0=null;el.classList.remove('drag');});el.addEventListener('click',e=>{if(mv){e.preventDefault();e.stopPropagation();mv=false;}},true);}
/* pornire comună */
const _chrome=chrome;
chrome=function(page,over){_chrome(page,over);transitions();hdrAuto();mobileCta();setTimeout(hoverView,0);if(page==='acasa')intro();setTimeout(()=>{motion();parallax();},0);};

/* ---------- hărți ---------- */
const mapsLink=q=>{const P=typeof PROIECTE!=='undefined'&&PROIECTE.find(p=>p.plusCode===q);return P&&P.lat?`https://www.google.com/maps/search/?api=1&query=${P.lat},${P.lng}`:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;};
const mapsEmbed=q=>`https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
/* pe domeniul propriu harta se încarcă direct; în previzualizare apare imaginea cu link */
const canEmbed=()=>/^https?:$/.test(location.protocol)&&!/claude|localhost|127\.0\.0\.1/.test(location.hostname);
/* hartă fixă (OpenStreetMap) cu punctul proiectului; apăsarea deschide Google Maps sau Waze */
const gDir=(la,ln)=>`https://www.google.com/maps/dir/?api=1&destination=${la},${ln}`;
const wazeL=(la,ln)=>`https://waze.com/ul?ll=${la},${ln}&navigate=yes`;
function locCard(P,z=15){const n=2**z,xt=(P.lng+180)/360*n,r=P.lat*Math.PI/180,yt=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n;
  const x0=Math.floor(xt)-3,y0=Math.floor(yt)-3,px=(xt-x0)*256,py=(yt-y0)*256;let t='';
  for(let j=0;j<7;j++)for(let i=0;i<7;i++)t+=`<img src="https://tile.openstreetmap.org/${z}/${x0+i}/${y0+j}.png" alt="" loading="lazy" style="left:${i*256}px;top:${j*256}px" onerror="this.closest('.lmap').classList.add('off')">`;
  return `<div class="lmap"><a class="tl2" href="${esc(gDir(P.lat,P.lng))}" target="_blank" rel="noopener" aria-label="Traseu în Google Maps: ${esc(P.nume)}"><div class="tiles" style="left:calc(50% - ${px.toFixed(0)}px);top:calc(50% - ${py.toFixed(0)}px)">${t}</div>
    <span class="pin" aria-hidden="true"><svg viewBox="0 0 40 52"><path d="M20 51s17-17.5 17-30A17 17 0 0 0 3 21c0 12.5 17 30 17 30z"/><circle cx="20" cy="21" r="6.5"/></svg></span>
    <span class="lbl2"><b>${esc(P.nume)}</b><span>${esc(P.plusCode)}</span></span><span class="osm">© OpenStreetMap</span></a>
    <div class="nav2"><a class="btn b-ink" href="${esc(gDir(P.lat,P.lng))}" target="_blank" rel="noopener">${ICON_PIN} Google Maps</a><a class="btn b-line" href="${esc(wazeL(P.lat,P.lng))}" target="_blank" rel="noopener">${ICON_PIN} Waze</a></div></div>`;}
const SOC_I={Facebook:'<path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/>',
 Instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1"/>',
 TikTok:'<path d="M15.5 3c.4 2.2 1.8 3.7 4 3.9v3.2c-1.5 0-2.9-.4-4-1.2v6.3c0 3.2-2.5 5.8-5.7 5.8S4 18.4 4 15.2s2.6-5.7 5.8-5.7c.3 0 .6 0 .9.1v3.3c-.3-.1-.6-.2-.9-.2-1.4 0-2.5 1.1-2.5 2.5s1.1 2.5 2.5 2.5 2.5-1.1 2.5-2.6V3z"/>'};
function socialHTML(cls='soc'){return typeof SOCIAL==='undefined'?'':`<div class="${cls}">${SOCIAL.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SOC_I[n]}</svg></a>`).join('')}</div>`;}
const ICON_PIN='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 15s5-4.8 5-8.5A5 5 0 0 0 3 6.5C3 10.2 8 15 8 15z"/><circle cx="8" cy="6.5" r="1.8"/></svg>';
function mapBox(q,img,alt){const P=PROIECTE.find(p=>p.plusCode===q);if(P&&P.lat)return locCard(P);return canEmbed()?`<div class="map"><iframe src="${esc(mapsEmbed(q))}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Hartă: ${esc(q)}"></iframe></div>`
  :`<a class="ph ar43" href="${esc(mapsLink(q))}" target="_blank" rel="noopener" aria-label="Google Maps: ${esc(q)}"><img src="${img}" alt="${esc(alt)}" loading="lazy"><span class="zoomTag">Hartă</span></a>`;}
/* ---------- interioare pe apartament ---------- */
const ORD=['Living','Bucătărie','Dormitor matrimonial','Dormitor','Dressing','Baie mare','Baie 1'];
function interiorRooms(a){const L=[];ORD.forEach(n=>{const s=a.spatii.find(x=>x[0]===n);if(s&&INTERIOR[n])L.push({n:n==='Baie 1'?'Baie':n,m:s[1],fin:s[2],img:`assets/img/interior/${INTERIOR[n]}.jpg`});});
  if(a.bloc==='A'&&a.nivel>0)L.push({n:'Terasă',m:a.ext[1],fin:a.ext[2],img:`assets/img/interior/${INTERIOR_TERASA}.jpg`});return L;}
const AI_NOTE='Imagini realizate cu AI, comune pentru toate apartamentele. Au caracter orientativ: mobilierul, finisajele și proporțiile camerelor pot diferi. Suprafețele exacte sunt în tabelul apartamentului.';
function openInterior(a,i){const L=interiorRooms(a);lightbox().open(L.map(r=>({src:r.img,cap:`${r.n} · imagine AI orientativă`})),i);}

/* curte: true (fără suprafață) sau număr de m² */
const curteM=a=>typeof a.curte==='number'?a.curte:0;
const curteTxt=a=>a.curte?('Curte proprie'+(curteM(a)?' '+fmt(curteM(a))+' m²':'')):'';

/* stări afișate sau nu (CONFIG.arataStari) */
const SS=CONFIG.arataStari!==false;
const pillHTML=a=>SS?`<span class="pill p-${a.stare}">${ST[a.stare]}</span>`:'';

/* ---------- dotări ---------- */
const DI={cheie:'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',pardoseala:'<path d="M3 19h18M5 15c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0M5 10c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0"/>',
 ac:'<rect x="3" y="5" width="18" height="7" rx="1.5"/><path d="M6 9h12M7 15v2M12 15v4M17 15v2"/>',
 geam:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9.3 3v18M14.6 3v18"/>',
 fonic:'<path d="M4 9v6h3l5 4V5L7 9H4z"/><path d="M16 9l5 6M21 9l-5 6"/>',
 interfon:'<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="8" r="2"/><path d="M9 13h6M9 16h6"/>',
 bariera:'<path d="M4 21V9M4 11h17M7 11l2-2M11 11l2-2M15 11l2-2M2 21h4"/>',
 camera:'<path d="M3 8l12-3 2 5-12 3z"/><path d="M9 12l1 4H6M17 10l3 2"/>',
 parcare:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M10 17V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
 terasa:'<path d="M3 21h18M5 21v-8h14v8M3 13h18M8 13V9M12 13V7M16 13V9"/>',
 curte:'<path d="M12 21v-6M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM3 21h18"/>',
 verde:'<path d="M6 21c0-8 4-14 13-15-1 9-7 13-13 15zM6 21c3-4 6-7 9-9"/>',
 joaca:'<path d="M4 21L8 4h8l4 17M8 4h8M10 10v6M14 10v6M9 16h6"/>',
 arhitectura:'<path d="M3 21h18M5 21V8l7-4v17M12 9h7v12M8 11h1M8 15h1M15 13h1M15 17h1"/>'};
const dIcon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DI[k]||''}</svg>`;
function teraseEtaj(){const L=apts.filter(a=>a.nivel>0).map(a=>a.ext[1]);return `între ${fmt(Math.min(...L))} și ${fmt(Math.max(...L))} m²`;}
const dDet=d=>d.d==='TERASE_ETAJ'?teraseEtaj():(d.d||'');
function dotariGrid(L,exp){return `<div class="dot">${L.map(d=>`<div class="di">${dIcon(d.ic)}<div><b>${esc(d.t)}</b>${dDet(d)?`<span style="display:block;margin-top:6px">${esc(dDet(d))}</span>`:''}</div></div>`).join('')}${exp?`<div class="di exp"><p>${esc(EXPERIENTA)}</p><a href="proiecte.html">Proiectele Panoramic</a></div>`:''}</div>`;}
