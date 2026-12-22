import './base.css';import './extra.css';
import {CASES,PROJECTS} from './data.js';import {makeLine} from './line.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>(x=clamp(x),x*x*x*(x*(x*6-15)+10));
const IMGS=window.IMG||{},src=k=>IMGS[k]||`/images/${k}.webp`;
const ext=(u,t,c='btn')=>`<a class="${c}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
const fileMode=location.protocol==='file:';

/* ---------- build from data ---------- */
$('.pin').insertAdjacentHTML('afterbegin',CASES.map(c=>`<article class="proj" data-bg="${c.bg}" style="--own:${c.bg}"><div class="ptext"><h3>${c.name}</h3><p class="what">${c.what}</p><p class="dec"><b>${c.decision[0]}.</b> ${c.decision[1]}</p><div class="cta"><a class="btn" href="/case-studies/${c.id}" data-shot>Read the case study</a>${c.link?ext(c.link[0],c.link[1],'link'):''}</div></div><figure><img data-img="${c.img}" alt="${c.alt}"></figure></article>`).join(''));
$('#jump').innerHTML=CASES.map(c=>`<button type="button">${c.name}</button>`).join('');
$('.ring').innerHTML=CASES.map((c,i)=>`<a class="cs" href="/case-studies/${c.id}" data-shot style="--own:${c.bg}" tabindex="-1" aria-hidden="true"><img data-img="${c.img}" alt="" draggable="false"><span><b>${c.name}</b></span></a>`).join('');
$('#glance').innerHTML=CASES.map(c=>`<li><a href="/case-studies/${c.id}" data-shot style="--own:${c.bg}"><img data-img="${c.img}" alt=""><b>${c.name}</b><span>${c.sum}</span><span class="g3">${c.facts[0][1]}</span><span class="g4">${c.facts[2][1]}</span></a></li>`).join('');
const all=[...CASES.map(c=>[c.name,c.sum,c.facts[3][1],c.facts[2][1].startsWith('Live')?'Live':c.facts[2][1]==='Running'?'In progress':'Complete',c.img,'/case-studies/'+c.id]),...PROJECTS];
$('#grid').innerHTML=all.map(([n,w,d,s,k,u],i)=>{const inner=`<span class="pic"><img data-img="${k}" alt=""></span><span class="row"><b>${n}</b><span class="st" data-s="${s}">${s}</span></span><span class="w">${w}</span><span class="w">${d}</span>${u?`<u>${u[0]==='/'?'Read the case study':u.includes('behance')?'View on Behance':u.includes('apple')?'View on the App Store':'View on Google Play'}</u>`:''}`;
  return `<li data-s="${s}" style="view-transition-name:g${i}">${u?`<a class="card" href="${u}" ${u[0]==='/'?'data-shot':'target="_blank" rel="noopener"'}>${inner}</a>`:`<div class="card">${inner}</div>`}</li>`}).join('');
const fill=(r=document)=>$$('[data-img]',r).forEach(i=>{if(!i.getAttribute('src')){i.src=src(i.dataset.img);i.decoding='async';if(!i.closest('#hero,.proj:first-child'))i.loading='lazy'}});fill();
if(fileMode)$$('a[href="/resume.pdf"]').forEach(a=>a.href='https://abdullah-al-jamil-portfolio.vercel.app/resume.pdf');

/* ---------- theme ---------- */
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const themeBtns=$$('.theme'),meta=document.querySelector('meta[name=theme-color]');
const setTheme=t=>{root.dataset.theme=t;meta.content=t==='dark'?'#0b1a2b':'#e8eef2';themeBtns.forEach(b=>b.setAttribute('aria-label',t==='dark'?'Switch to light theme':'Switch to dark theme'));store.set('theme',t)};
setTheme(store.get('theme')||'light');
themeBtns.forEach(b=>b.onclick=e=>{const n=root.dataset.theme==='dark'?'light':'dark';if(!document.startViewTransition||calm)return setTheme(n);
  root.style.setProperty('--cx',e.clientX+'px');root.style.setProperty('--cy',e.clientY+'px');root.dataset.move='theme';document.startViewTransition(()=>setTheme(n)).finished.finally(()=>delete root.dataset.move)});

/* ---------- demos ---------- */
const DEMO={
 tow(b){const s=[['Where are you?','Your location is pinned for you.','Use this location'],['Your price','One fixed fee, shown before you commit.','Accept the fee'],['Ready to go','A nearby operator is waiting for your request.','Confirm the tow'],['Help is on the way','That was three taps. Now you can watch the truck arrive.','Start again']];let n=0;
  b.innerHTML=`<div class="phone"><svg viewBox="0 0 300 300" aria-hidden="true"><rect width="300" height="300" fill="#dfe8ee"/><path d="M-10 70 310 40M-10 170 310 150M-10 260 310 270M60-10 80 310M170-10 160 310M250-10 262 310" stroke="#fff" stroke-width="15" fill="none"/><rect x="184" y="64" width="54" height="72" rx="6" fill="#bfe3c8"/><path id="rt" d="M22 264 70 263 77 165 164 158" fill="none" stroke="#4d1bb3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/><g class="pinm"><path d="M164 158c-22-28-26-36-26-48a26 26 0 0 1 52 0c0 12-4 20-26 48z" fill="#ff4a26"/><circle cx="164" cy="110" r="9" fill="#fff"/></g><g class="truck"><rect x="-17" y="-11" width="34" height="22" rx="5" fill="#0d1d30"/><rect x="3" y="-7" width="9" height="14" rx="2" fill="#ffb52e"/></g></svg><div class="sheet" aria-live="polite"><h4></h4><p></p><button class="btn" type="button"></button><div class="dots"><i></i><i></i><i></i></div></div></div>`;
  const go=()=>{b.dataset.n=n;$('h4',b).textContent=s[n][0];$('p',b).textContent=s[n][1];$('button',b).textContent=s[n][2];$$('.dots i',b).forEach((d,i)=>d.classList.toggle('on',i<n))};$('button',b).onclick=()=>{n=(n+1)%4;go()};go()},
 avora(b){const R={'Team owner':['Rosters','Contracts','Trades','Draft picks'],'Commissioner':['League rules','Teams','Draft oversight','League operations'],'Super admin':['Users','Leagues','Platform settings']};
  b.innerHTML=`<div class="seg">${Object.keys(R).map(k=>`<button type="button">${k}</button>`).join('')}</div><ul class="tiles">${['Rosters','League rules','Users','Contracts','Draft oversight','Trades','Leagues','Teams','Draft picks','Platform settings','League operations'].map(t=>`<li>${t}</li>`).join('')}</ul>`;
  const go=k=>{$$('.seg button',b).forEach(x=>x.setAttribute('aria-pressed',x.textContent===k));$$('li',b).forEach(l=>l.classList.toggle('on',R[k].includes(l.textContent)))};$$('.seg button',b).forEach(x=>x.onclick=()=>go(x.textContent));go('Team owner')},
 gps(b){const st=['Prayed for','Invited','Visited'];let cur=0;b.innerHTML=`<div class="seg">${st.map(k=>`<button type="button">${k}</button>`).join('')}</div><div class="street">${Array.from({length:10},(_,i)=>`<button type="button" class="home" aria-label="Home ${i+1}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 24 24 6l19 18v18H5z"/><path class="d" d="M19 42V29h10v13"/></svg></button>`).join('')}</div><p class="count" aria-live="polite"></p>`;
  const seg=$$('.seg button',b),count=()=>{const n=$$('.home[data-s]',b).length;$('.count',b).textContent=n?`${n} of 10 homes reached`:'No homes marked yet'};
  const pick=i=>{cur=i;seg.forEach((x,j)=>x.setAttribute('aria-pressed',j===i))};seg.forEach((x,i)=>x.onclick=()=>pick(i));
  $$('.home',b).forEach((h,i)=>h.onclick=()=>{if(h.dataset.s==cur)delete h.dataset.s;else h.dataset.s=cur;h.setAttribute('aria-label',`Home ${i+1}`+(h.dataset.s?`, ${st[cur].toLowerCase()}`:''));count()});pick(0);$$('.home',b).slice(0,3).forEach(h=>h.dataset.s=0);count()},
 money(b){const T=['Users','Hunts','Deals','Perks','Merchandise','Subscriptions'],P=[[8,62,-14],[46,8,9],[70,52,-8],[22,18,16],[40,70,-5],[62,28,12]];
  b.innerHTML=`<div class="mess">${T.map((t,i)=>`<span style="--x:${P[i][0]}%;--y:${P[i][1]}%;--r:${P[i][2]}deg;--i:${i}">${t}</span>`).join('')}</div><button class="btn" type="button">Put it in order</button>`;
  $('button',b).onclick=e=>{const o=b.classList.toggle('sorted');e.target.textContent=o?'Mix it up again':'Put it in order'}},
 tech(b){const Q=[['Pick a course',['UI/UX design','Digital marketing','AI agents']],['Choose how to pay',['Pay in full','Instalments']],['Pay with',['bKash','Nagad','Card']]];let n=0,a=[];
  const go=()=>{b.innerHTML=`<div class="enrol"><div class="bar"><i style="width:${n/3*100}%"></i></div><div aria-live="polite">${n<3?`<h4>${Q[n][0]}</h4><div class="opts">${Q[n][1].map(o=>`<button type="button">${o}</button>`).join('')}</div>`:`<h4>You’re enrolled</h4><p>${a[0]}, ${a[1].toLowerCase()} with ${a[2]}.</p><div class="opts"><button type="button">Start again</button></div>`}</div></div>`;
   $$('button',b).forEach(x=>x.onclick=()=>{if(n>2){n=0;a=[]}else{a.push(x.textContent);n++}go();$('button',b).focus({preventScroll:true})})};go()}};

/* ---------- case study page ---------- */
const detail=$('#case'),CH=['The problem','The decision','Why it works','Try it','What I designed'];
function renderCase(c){const i=CASES.indexOf(c),nx=CASES[(i+1)%CASES.length];detail.style.setProperty('--own',c.bg);
  detail.innerHTML=`<div class="chero"><div class="ctext"><a class="back" href="/case-studies">All case studies</a><p class="kicker">Case study ${i+1} of ${CASES.length}</p><h1 class="title" tabindex="-1">${c.name.replace('Para El','Para<br>El')}</h1><p class="what">${c.what}</p><ul class="chips">${c.facts.map(([k,v])=>`<li><span>${k}</span>${v}</li>`).join('')}</ul>${c.link?ext(...c.link):''}</div><figure class="shot"><img data-img="${c.img}" alt="${c.alt}"></figure></div>
  <div class="cbody"><nav class="rail" aria-label="Chapters">${CH.map((t,k)=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</nav><div class="chapters">
  ${[c.problem,c.decision,c.why].map(([h,t],k)=>`<section class="ch ch${k}" data-k="${k}"><p class="n">0${k+1}</p><div><h2>${CH[k]}</h2><h3>${h}</h3><p>${t}</p></div></section>`).join('')}
  <section class="try" data-k="3"><div><h2 class="widen">${c.demo[0]}</h2><p>${c.demo[1]}</p></div><div class="demo d-${c.id}"></div></section>
  <section class="made" data-k="4"><h2>What I designed</h2><ul>${c.made.map(x=>`<li>${x}</li>`).join('')}</ul></section></div></div>
  <a class="next" href="/case-studies/${nx.id}" data-shot style="--own:${nx.bg}"><span><span>Next case study</span><b>${nx.name}</b></span><img data-img="${nx.img}" alt=""></a>`;
  fill(detail);DEMO[c.id]($('.demo',detail));
  $$('.rail button',detail).forEach(b=>b.onclick=()=>{const t=$(`[data-k="${b.dataset.k}"]:not(button)`,detail);scrollTo({top:t.getBoundingClientRect().top+scrollY-110,behavior:calm?'auto':'smooth'})});
  const sh=$('.shot',detail);if(matchMedia('(hover: hover)').matches&&!calm){sh.onpointermove=e=>{const r=sh.getBoundingClientRect();sh.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-10+'deg');sh.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg')};sh.onpointerleave=()=>{sh.style.removeProperty('--rx');sh.style.removeProperty('--ry')}}}

/* ---------- routing ---------- */
const tabs=$$('.tabs a'),views=$$('main>.view'),order=['home','case-studies','projects','services','about','contact'],scrolls={};
const ALIAS={resume:'about',testimonials:'home',blogs:'case-studies'};
const titles={home:['Abdullah Al Jamil, Product Designer in Dhaka','Abdullah Al Jamil designs digital products that make complex things feel simple. Sr. UX/UI Designer at Spark Tech Agency, with five apps live on Google Play and the App Store.'],'case-studies':['Case studies, Abdullah Al Jamil','Five product design case studies, from the problem to the decision that solved it.'],projects:['Projects, Abdullah Al Jamil','Seventeen product design projects across healthcare, sport, travel, weddings and games.'],services:['Services, Abdullah Al Jamil','UX/UI design, front-end development, landing pages, AI chatbots, mockup videos and digital marketing.'],about:['About, Abdullah Al Jamil','A product designer with a computer science degree, leading UX at Spark Tech Agency in Dhaka.'],contact:['Contact, Abdullah Al Jamil','Email, WhatsApp or a message. Based in Dhaka, Bangladesh, working remotely and on site.']};
const desc=$('meta[name=description]');
const path=()=>fileMode?(location.hash.slice(1)||'/'):location.pathname;
let here=null,viaClick=false,clicked=null,lastY=0,moved=true,heads=[];
const parse=()=>{let [v='',id]=path().replace(/^\/+|\/+$/g,'').split('/');v=ALIAS[v]||v||'home';const tab=order.includes(v)?v:'home';const c=tab==='case-studies'&&CASES.find(x=>x.id===id);return{tab,c,key:c?tab+'/'+c.id:tab,depth:c?1:0}};
function nav(p){if(fileMode){location.hash=p}else{history.pushState(null,'',p);route()}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href');
  if(!h||h[0]!=='/'||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||/\.\w+$/.test(h))return;
  if(a.closest('#wheel')&&wheelDragged){e.preventDefault();return}
  e.preventDefault();viaClick=true;clicked=a.hasAttribute('data-shot')?($('img',a)||$('figure img',a.closest('.proj'))):null;nav(h)});
addEventListener(fileMode?'hashchange':'popstate',route);
function pill(anim=true){const t=$('.tabs a[aria-current]'),p=$('.tabs .pill');if(!t)return;const l=t.offsetLeft,r=t.parentElement.offsetWidth-l-t.offsetWidth,pl=parseFloat(p.style.left)||0;p.dataset.dir=l>pl?'r':'l';p.style.transition=anim?'':'none';p.style.left=l+'px';p.style.right=r+'px'}
function show(n,y){
  if(n.c)renderCase(n.c);const id=n.c?'case':n.tab;
  views.forEach(v=>v.hidden=v.id!==id);document.body.dataset.view=id;
  tabs.forEach(a=>a.dataset.tab===n.tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));pill();
  const [t,d]=n.c?[n.c.name+' case study, Abdullah Al Jamil',n.c.what]:titles[n.tab];document.title=t;desc.content=d;
  scrollTo({top:y||0,behavior:'instant'});heads=$$('.widen',$('#'+id));moved=true;observe();if(id==='case-studies')layoutWheel()}
const focusTitle=()=>$('.view:not([hidden]) h1')?.focus({preventScroll:true});
function route(){
  const n=parse(),o=here;if(o&&o.key===n.key){viaClick=false;scrollTo({top:0,behavior:calm?'auto':'smooth'});return}
  if(o)scrolls[o.key]=lastY;const y=viaClick?0:scrolls[n.key];viaClick=false;here=n;
  if(!o||calm||!document.startViewTransition){show(n,y);if(o)focusTitle();return}
  const fwd=o.tab===n.tab?n.depth>=o.depth:order.indexOf(n.tab)>order.indexOf(o.tab);
  const img=clicked&&n.c?clicked:null;clicked=null;if(img)img.style.viewTransitionName='shot';
  root.dataset.move=img?'open':fwd?'next':'prev';
  const vt=document.startViewTransition(()=>{if(img)img.style.viewTransitionName='';show(n,y);if(img)$('.shot img',detail).style.viewTransitionName='shot'});
  vt.finished.finally(()=>{delete root.dataset.move;const s=$('.shot img',detail);if(s)s.style.viewTransitionName='';focusTitle()})}
addEventListener('scroll',()=>{lastY=scrollY;moved=true},{passive:true});addEventListener('resize',()=>{moved=true;pill(false);layoutWheel()});

/* ---------- the line ---------- */
let hero=calm?1:0,target=hero,proc=calm?1:0,procT=proc,touched=false;
const pointer={x:0,y:0,sx:0,sy:0};addEventListener('pointermove',e=>{pointer.x=e.clientX/innerWidth*2-1;pointer.y=e.clientY/innerHeight*2-1},{passive:true});
const slider=$('#simplify'),h1=$('#headline'),heroEl=$('#hero');
const paintHero=()=>{h1.style.setProperty('--w',75+hero*41);heroEl.style.setProperty('--p',hero);heroEl.classList.toggle('simple',hero>.92);if(!touched||document.activeElement!==slider)slider.value=Math.round(hero*100)};
slider.addEventListener('input',()=>{touched=true;target=slider.value/100});if(!calm){if(window.__splashActive)addEventListener('splash:done',()=>setTimeout(()=>{if(!touched)target=1},300),{once:true});else setTimeout(()=>{if(!touched)target=1},window.__splashActive===false?300:1300)}
$('#toStores').onclick=()=>$('#stores').scrollIntoView({behavior:calm?'auto':'smooth'});
let line=null;try{line=makeLine(src('me'),pointer)}catch{root.classList.add('nogl')}
const hosts=$$('[data-form]'),seen=new Map();const io=new IntersectionObserver(es=>es.forEach(e=>seen.set(e.target,e.intersectionRatio)),{threshold:[0,.15,.5]});
function observe(){hosts.forEach(h=>{io.unobserve(h);seen.set(h,0);io.observe(h)})}

/* ---------- home deck ---------- */
const work=$('#work'),cards=$$('.proj'),jumps=$$('#jump button'),wide=matchMedia('(min-width: 900px) and (min-height: 560px)');let cur=-1,deckOn=null;
function deck(){const on=wide.matches&&!calm;
  if(on!==deckOn){deckOn=on;work.classList.toggle('deck',on);cur=-1;if(!on)cards.forEach(c=>{c.inert=false;c.style.zIndex='';$('figure',c).style.cssText='';$('.ptext',c).style.cssText=''})}
  if(!on)return;const r=work.getBoundingClientRect(),span=r.height-innerHeight;if(r.bottom<-50||r.top>innerHeight+50)return;
  const raw=clamp(-r.top/span)*(cards.length-1),b=Math.floor(raw),t=b+ss((raw-b-.22)/.56),enter=clamp(r.top/innerHeight);
  cards.forEach((c,i)=>{const d=i-t,f=$('figure',c),x=$('.ptext',c);c.style.zIndex=20-i;
    if(d>=0){f.style.transform=`translate3d(${d*3}%,${-d*19*(1-enter*.9)+enter*30}%,${-d*260}px) rotateX(${pointer.sy*-3+enter*28}deg) rotateY(${-9+pointer.sx*6}deg)`;f.style.opacity=clamp(3.4-d)}
    else{f.style.transform=`translate3d(${d*-6}%,${-d*115}%,${-d*260}px) rotateX(${d*48}deg) rotateY(-9deg)`;f.style.opacity=clamp(1.9+d*1.9)}
    const o=clamp(1-Math.abs(d)*2.6);x.style.opacity=o;x.style.visibility=o>.01?'visible':'hidden';x.style.transform=`translateY(${d*46}px)`});
  const n=Math.round(t);if(n!==cur){cur=n;work.style.setProperty('--stage',cards[n].dataset.bg);cards.forEach((c,i)=>c.inert=i!==n);jumps.forEach((j,i)=>j.setAttribute('aria-current',i===n))}}
jumps.forEach((j,i)=>j.onclick=()=>scrollTo({top:work.offsetTop+i/(cards.length-1)*(work.offsetHeight-innerHeight),behavior:'smooth'}));

/* ---------- case study wheel ---------- */
const wheel=$('#wheel'),ringEl=$('.ring',wheel),cs=$$('.cs',ringEl),wi=$('.wi'),STEP=360/CASES.length;
let ang=0,tgt=0,R=0,active=-1,drag=null,wheelDragged=false;
function layoutWheel(){if(!cs[0].offsetWidth)return;const w=cs[0].offsetWidth;R=Math.round(w/2/Math.tan(Math.PI/CASES.length)+w*.12);cs.forEach((c,i)=>c.style.transform=`rotateY(${i*STEP}deg) translateZ(${R}px)`);paintWheel(true)}
function paintWheel(force){ringEl.style.transform=`translateZ(${-R}px) rotateY(${-ang}deg)`;
  cs.forEach((c,i)=>{let d=((i*STEP-ang)%360+540)%360-180;const k=Math.cos(d*Math.PI/180);c.style.opacity=.25+.75*ss((k+.4)/1.4);c.style.filter=`saturate(${.4+.6*ss((k+.2)/1.2)})`});
  const n=((Math.round(ang/STEP)%CASES.length)+CASES.length)%CASES.length;
  if(n!==active||force){active=n;const c=CASES[n];cs.forEach((x,i)=>{const on=i===n;x.tabIndex=-1;x.setAttribute('aria-hidden',!on)});
    wi.innerHTML=`<p class="kicker">${n+1} of ${CASES.length}</p><h2>${c.name}</h2><p>${c.sum}</p><p class="meta">${c.facts[0][1]}. ${c.facts[2][1]}.</p><a class="btn" href="/case-studies/${c.id}">Read the case study</a>`;
    wi.style.setProperty('--own',c.bg);wi.classList.remove('in');void wi.offsetWidth;wi.classList.add('in')}}
const turn=d=>{tgt=Math.round(tgt/STEP+d)*STEP};
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1);
wheel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){turn(1);e.preventDefault()}else if(e.key==='ArrowLeft'){turn(-1);e.preventDefault()}else if(e.key==='Enter'){$('a',wi).click()}});
wheel.addEventListener('pointerdown',e=>{drag={x:e.clientX,a:tgt,id:e.pointerId};wheelDragged=false});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6&&!wheelDragged){wheelDragged=true;wheel.setPointerCapture?.(drag.id)}if(wheelDragged)tgt=drag.a-dx*(360/(R*2*Math.PI))*1.1});
addEventListener('pointerup',e=>{if(!drag)return;drag=null;if(wheelDragged){tgt=Math.round(tgt/STEP)*STEP;setTimeout(()=>wheelDragged=false,0)}else{const c=e.target.closest?.('.cs');if(c){const i=cs.indexOf(c);if(i!==active){let d=((i*STEP-tgt)%360+540)%360-180;tgt+=d}}}});
cs.forEach(c=>c.addEventListener('click',e=>{if(cs.indexOf(c)!==active)e.preventDefault()},true));

/* ---------- project filter and tilt ---------- */
const items=$$('#grid>li'),filters=$$('#filters button');
filters.forEach(f=>{const k=f.dataset.f;$('span',f).textContent=k?items.filter(i=>i.dataset.s===k).length:items.length;
  f.onclick=()=>{const go=()=>{filters.forEach(x=>x.setAttribute('aria-pressed',x===f));items.forEach(i=>i.hidden=!!k&&i.dataset.s!==k)};
    if(!document.startViewTransition||calm)return go();root.dataset.move='sort';document.startViewTransition(go).finished.finally(()=>delete root.dataset.move)}});
const hover=matchMedia('(hover: hover)').matches&&!calm;
if(hover){$$('.card .pic').forEach(p=>{p.addEventListener('pointermove',e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.firstChild.style.transform=`rotateY(${x*16}deg) rotateX(${y*-14}deg) scale(1.04)`});p.addEventListener('pointerleave',()=>p.firstChild.style.transform='')});
  $$('.sv').forEach(s=>{s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();s.style.setProperty('--mx',(e.clientX-r.left)+'px');s.style.setProperty('--my',(e.clientY-r.top)+'px');s.style.transform=`perspective(1200px) rotateX(${((e.clientY-r.top)/r.height-.5)*-5}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*6}deg)`});s.addEventListener('pointerleave',()=>s.style.transform='')})}

/* ---------- reveal on scroll ---------- */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');rv.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.sv,.capgrid>div,.ab,.intro,.princ li,.methods li,.mapcard,#form,.glance li').forEach(x=>calm?x.classList.add('seen'):rv.observe(x));

/* ---------- scroll-linked ---------- */
const steps=$$('#steps li'),bar=$('.progress i');
function onScroll(){const v=here.c?'case':here.tab;
  if(v==='services'){const mid=innerHeight*.55;let a=0;steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<mid)a=i});steps.forEach((s,i)=>s.classList.toggle('on',i===a));const f=steps[0].getBoundingClientRect(),l=steps.at(-1).getBoundingClientRect();procT=calm?1:clamp((mid-f.top)/(l.top-f.top))}
  if(v==='case'&&$('.chero',detail)){const H=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${clamp(scrollY/H)})`;let k=-1;$$('.chapters>[data-k]',detail).forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=+s.dataset.k});$$('.rail button',detail).forEach(b=>b.toggleAttribute('aria-current',+b.dataset.k===k));
    const ch=$('.chero',detail).getBoundingClientRect();detail.style.setProperty('--hp',clamp(-ch.top/ch.height))}
  if(calm)return;heads.forEach(h=>{const t=h.getBoundingClientRect().top;if(t<innerHeight*1.2&&t>-300)h.style.setProperty('--w',75+41*ss((innerHeight-t)/(innerHeight*.55)))});
  if(v==='projects')items.forEach(i=>{if(i.hidden)return;const t=i.getBoundingClientRect().top,q=1-ss((innerHeight*1.04-t)/(innerHeight*.34));i.firstChild.style.transform=q>.001?`perspective(1100px) translateY(${q*60}px) rotateX(${q*-32}deg)`:''})}

/* ---------- loop ---------- */
let T=0,last=performance.now();
function frame(now){const dt=Math.min((now-last)/1000,.05);last=now;
  if(!calm){T+=dt;pointer.sx+=(pointer.x-pointer.sx)*Math.min(1,dt*4);pointer.sy+=(pointer.y-pointer.sy)*Math.min(1,dt*4)}
  hero+=(target-hero)*Math.min(1,dt*(touched?9:1.5));if(Math.abs(target-hero)<.002)hero=target;proc+=(procT-proc)*Math.min(1,dt*5);
  if(here.tab==='home'&&!here.c){paintHero();deck()}
  if(here.tab==='case-studies'&&!here.c&&Math.abs(tgt-ang)>.01){ang+=(tgt-ang)*(calm?1:Math.min(1,dt*(drag?18:7)));paintWheel()}
  if(moved){onScroll();moved=false}
  if(line&&!here.c){let h=null,b=.02;for(const [k,v] of seen)if(v>b){b=v;h=k}if(h)line.draw(h,h.dataset.form==='ring'?hero:proc,T,dt,calm)}
  requestAnimationFrame(frame)}

/* ---------- contact ---------- */
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('aljamil248@gmail.com');$('#say').textContent='Email address copied.'}catch{$('#say').textContent='Copying is blocked here. Select the address instead.'}};
$$('.kinds button').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
$('#form').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),k=$$('.kinds [aria-pressed=true]').map(b=>b.textContent);
  location.href='mailto:aljamil248@gmail.com?subject='+encodeURIComponent((k.length?k.join(', '):'Project enquiry')+' from '+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n'+d.get('name')+'\n'+d.get('email'));
  $('#sent').textContent='Your email app should open with this message ready to send.'});
function clock(){const n=new Date(),p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Dhaka'}).formatToParts(n).map(x=>[x.type,x.value]));
  const diff=6+n.getTimezoneOffset()/60,a=Math.abs(diff),h=Number.isInteger(a)?a:a.toFixed(1);$('#clock').textContent=`${p.hour}:${p.minute} local time, `+(diff===0?'the same as yours':`${h} hour${a===1?'':'s'} ${diff>0?'ahead of':'behind'} you`)}
clock();setInterval(clock,15000);

if(fileMode&&location.hash.startsWith('#/')===false&&location.hash)history.replaceState(null,'',location.pathname);
route();requestAnimationFrame(frame);document.fonts.ready.then(()=>{pill(false);layoutWheel()});
