const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ===== EDIT YOUR CONTENT HERE ===== */
const PHOTO='images/photo.jpg'; /* your photo file, put it in frontend/images/ */
const ROLES=['3rd Year BSIT Student','Web Developer'];
/* Certificates: images live in certificates/ (<id>.jpg and <id>-thumb.jpg) */
const CERTS=[
{id:'ai-fundamentals-ibm',t:'AI Fundamentals with IBM SkillsBuild',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'computer-hardware-basics',t:'Computer Hardware Basics',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'create-digital-content',t:'Create Digital Content, Communicate and Collaborate Online',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'creating-compelling-reports',t:'Creating Compelling Reports',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'digital-awareness',t:'Digital Awareness',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'english-for-it-1',t:'English for IT 1',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'english-for-it-2',t:'English for IT 2',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'it-customer-support-basics',t:'IT Customer Support Basics',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'operating-systems-basics',t:'Operating Systems Basics',c:'Cisco Networking Academy',d:'Nov 2025'},
{id:'operating-systems-support',t:'Operating Systems Support',c:'Cisco Networking Academy',d:'Nov 2025'},
{id:'using-computer-mobile-devices',t:'Using Computer and Mobile Devices',c:'Cisco Networking Academy',d:'Dec 2025'},
{id:'analysis-business-systems',t:'Analysis for Business Systems',c:'Coursera',d:'Sep 2026'},
{id:'data-warehousing-integration',t:'Data Warehousing and Integration Part 1',c:'Coursera',d:'Sep 2026'},
{id:'digital-marketing-ecommerce',t:'Foundations of Digital Marketing and E-commerce',c:'Coursera',d:'Sep 2026'},
{id:'overview-important-protocols',t:'Overview of Important Protocols',c:'Coursera',d:'Dec 2026'},
{id:'network-architecture-fundamentals',t:'Network Architecture Fundamentals',c:'Coursera',d:'Dec 2026'},
{id:'ccna-networking-basics',t:'CCNA: Networking Basics, Switching, Addressing, and Routing',c:'Coursera',d:'Dec 2026'},
{id:'js-algorithms-data-structures',t:'Legacy JavaScript Algorithms and Data Structures V7',c:'freeCodeCamp',d:'Dec 2025'},
{id:'intro-modern-ai',t:'Introduction to Modern AI',c:'DICT-ITU DTC Initiative',d:'Jul 2026'},
{id:'intro-data-science',t:'Introduction to Data Science',c:'DICT-ITU DTC Initiative',d:'Jul 2026'},
{id:'data-analytics-essentials',t:'Data Analytics Essentials',c:'DICT-ITU DTC Initiative',d:'Jul 2026'},
{id:'industrial-networking-essentials',t:'Industrial Networking Essentials',c:'DICT-ITU DTC Initiative',d:'Jul 2026'},
{id:'network-addressing-troubleshooting',t:'Network Addressing and Basic Troubleshooting',c:'DICT-ITU DTC Initiative',d:'Jul 2026'},
{id:'networking-devices-initial-config',t:'Networking Devices and Initial Configuration',c:'DICT-ITU DTC Initiative',d:'Jul 2026'},
{id:'networking-packet-tracer',t:'Exploring Networking with Cisco Packet Tracer',c:'DICT-ITU DTC Initiative',d:'Jun 2026'},
{id:'iot-packet-tracer',t:'Exploring Internet of Things with Cisco Packet Tracer',c:'DICT-ITU DTC Initiative',d:'Jun 2026'},
{id:'network-defense',t:'Network Defense',c:'Cisco Networking Academy',d:'Jun 2026'},
{id:'network-support-security',t:'Network Support and Security',c:'Cisco Networking Academy',d:'Jun 2026'},
{id:'hour-of-code-ai-oceans',t:'Hour of Code: AI for Oceans',c:'Code.org',d:'Oct 2025'},
];
/* Graphics Design projects: images live in projects/ (<id>.jpg and <id>-thumb.jpg).
   To add one: put the two images in projects/, then add a line here. */
const PROJECTS=[
{id:'logo-design',t:'Logo Design',c:'Logo & Branding',d:'2026'},
{id:'volleyball-poster',t:'Poster',c:'Poster & Layout',d:'2026'},
{id:'tumbler-mockup',t:'Tumbler',c:'Mockups',d:'2026'},
{id:'polo-shirt-mockup',t:'Polo Shirt',c:'Mockups',d:'2026'},
{id:'coffee-mug-mockup',t:'Coffee Mug',c:'Mockups',d:'2026'},
{id:'brand-identity-logo',t:'Brand/Identity Logo',c:'Logo & Branding',d:'2026'},
{id:'baguio-brochure',t:'Brochure',c:'Poster & Layout',d:'2026'},
{id:'vogue-magazine',t:'Magazine',c:'Poster & Layout',d:'2026'},
].map(p=>({...p,src:`projects/${p.id}.jpg`,thumb:`projects/${p.id}-thumb.jpg`}));
/* ================================== */
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
/* loader */
(()=>{let n=0,w=['Create','Design','Build','Ship'],t0=performance.now();const dur=reduce?10:1800;
(function f(t){n=Math.min(100,Math.round((t-t0)/dur*100));$('#ldn').textContent=String(n).padStart(3,'0');$('#ldb').style.width=n+'%';$('#ldw').textContent=w[Math.min(3,n/26|0)];
n<100?requestAnimationFrame(f):setTimeout(()=>{$('#ld').classList.add('off');$$('#hero .rv').forEach((e,i)=>setTimeout(()=>e.classList.add('in'),i*110))},250)})(t0)})();
/* theme: circular reveal animation */
const setTheme=(t,x,y)=>{const d=document.documentElement;
const apply=()=>{d.dataset.theme=t;$('#th').innerHTML=`<span class="ic">${t=='dark'?'☾':'☀'}</span> ${t=='dark'?'Dark':'Light'}`;store.set('theme',t)};
if(!document.startViewTransition||reduce){apply();return}
const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
document.startViewTransition(apply).ready.then(()=>d.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:750,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'}))};
$('#th').onclick=e=>{const b=e.currentTarget.getBoundingClientRect();setTheme(document.documentElement.dataset.theme=='dark'?'light':'dark',b.left+b.width/2,b.top+b.height/2)};
if(store.get('theme')=='light'){document.documentElement.dataset.theme='light';$('#th').innerHTML='<span class="ic">☀</span> Light'}
/* matrix rain */
(()=>{const c=$('#rain'),x=c.getContext('2d'),ch='01{}[]<>/=+$#ABCDEFGHJKLMNPQRSTUVWXYZ';let cols,dr,fs=16;
const rs=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;cols=Math.ceil(c.width/fs);dr=Array.from({length:cols},()=>Math.random()*-40)};rs();addEventListener('resize',rs);
let last=0;(function f(t){if(t-last>70){last=t;const dk=document.documentElement.dataset.theme=='dark';x.fillStyle=dk?'rgba(7,7,8,.14)':'rgba(244,244,241,.14)';x.fillRect(0,0,c.width,c.height);x.font=fs+'px JetBrains Mono, monospace';
dr.forEach((y,i)=>{x.fillStyle=Math.random()>.97?getComputedStyle(document.documentElement).getPropertyValue('--ac'):(dk?'#6b6b73':'#9a9aa2');x.fillText(ch[Math.random()*ch.length|0],i*fs,y*fs);dr[i]=y*fs>c.height&&Math.random()>.975?0:y+1})}
if(!reduce)requestAnimationFrame(f)})(0)})();
/* role rotator */
if(!reduce){let i=0;setInterval(()=>{const r=$('#role');r.style.opacity=0;setTimeout(()=>{r.textContent=ROLES[++i%ROLES.length];r.style.opacity=1},300)},2600);$('#role').style.transition='opacity .3s'}
/* portrait: tilt + upload */
const P=$('#port'),pi=P.querySelector('img');
P.onmousemove=e=>{if(reduce)return;const r=P.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;P.style.transform=`perspective(800px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`;P.style.setProperty('--mx',(x+.5)*100+'%');P.style.setProperty('--my',(y+.5)*100+'%')};
P.onmouseleave=()=>P.style.transform='';
const bd=$('#badge');
const setPort=u=>{pi.src=u;pi.style.display='block';P.querySelector('.ph').style.display='none';bd.querySelector('img').src=u;bd.querySelector('img').hidden=false;bd.classList.add('has')};
if(PHOTO){pi.onerror=()=>{pi.style.display='none';P.querySelector('.ph').style.display='grid';bd.classList.remove('has')};setPort(PHOTO)}
/* glow + progress + nav */
addEventListener('pointermove',e=>{$('#glow').style.left=e.clientX+'px';$('#glow').style.top=e.clientY+'px'});
addEventListener('scroll',()=>{$('#prog').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';$('#top').style.opacity=scrollY>600?1:0},{passive:true});
$('#top').onclick=()=>scrollTo({top:0});
const navio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+e.target.id))}),{rootMargin:'-45% 0px -50%'});
$$('section').forEach(s=>navio.observe(s));
/* reveal + counters */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');rio.unobserve(e.target);
e.target.querySelectorAll('[data-n]').forEach(b=>{const n=+b.dataset.n;let i=0;const id=setInterval(()=>{b.textContent=++i;if(i>=n)clearInterval(id)},900/n)})}),{threshold:.15});
const watch=()=>$$('section:not(#hero) :is(.card:not(.pcard),h2,.lead,.stats,.facts,.ex button):not(.in)').forEach(e=>{e.classList.add('rv');rio.observe(e)});
/* chips helper */
function chips(el,list,cb,first){el.innerHTML='';list.forEach((l,i)=>{const b=document.createElement('button');b.className='chip'+(i==0?' on':'');b.textContent=l;b.onclick=()=>{[...el.children].forEach(c=>c.classList.remove('on'));b.classList.add('on');cb(l)};el.append(b)})}
$('#mq2').innerHTML=Array(8).fill('<span class="big">Building the future</span><span class="big" style="color:var(--mut)">✦</span>').join('');
/* certificates */
const cs=$('#cstat');if(cs)cs.dataset.n=CERTS.length;
const FIXED=CERTS.map(c=>({...c,type:'image/jpeg',src:`certificates/${c.id}.jpg`,thumb:`certificates/${c.id}-thumb.jpg`,fixed:true}));
let cf='All';const allc=()=>FIXED;
const lab=c=>c.d?c.d+' · '+c.c:(c.i||'Issuer')+' · '+c.c;
function drawCerts(){const cats=['All',...new Set(allc().map(c=>c.c))];
chips($('#cfl'),cats,l=>{cf=l;grid()});[...$('#cfl').children].forEach(b=>b.classList.toggle('on',b.textContent==cf));grid()}
function grid(){const l=allc().filter(c=>cf=='All'||c.c==cf);
$('#cg').innerHTML=l.length?l.map(c=>`<article class="card cert" tabindex="0" data-id="${c.id}"><div class="th">${c.type.startsWith('image')?`<img src="${c.thumb||c.src}" alt="${esc(c.t)}" loading="lazy">`:'PDF'}</div><div class="bd"><span class="mono">${esc(lab(c))}</span><h3>${esc(c.t)}</h3></div></article>`).join(''):'<p class="empty">No certificates in this category.</p>';
$$('.cert').forEach(el=>{const c=allc().find(x=>x.id==el.dataset.id);el.onclick=()=>{
$('#lbc').innerHTML=c.type.startsWith('image')?`<img src="${c.src}" alt="${esc(c.t)}">`:`<iframe src="${c.src}" title="${esc(c.t)}"></iframe>`;$('#lbt').textContent=c.t+' · '+(c.d||c.i||c.c);lb.showModal()};el.onkeydown=e=>{if(e.key=='Enter')el.click()}});watch()}
lb.onclick=e=>{if(e.target==lb)lb.close()};
drawCerts();
watch();

/* projects: slow right-to-left slider */
let pcat='All';const PT=$('#jtr');
function slide(){const l=PROJECTS.filter(p=>pcat=='All'||p.c==pcat);
const half=Array.from({length:Math.max(1,Math.ceil(8/l.length))},()=>l).flat(),all=[...half,...half];
PT.innerHTML=all.map(p=>{return `<article class="card pcard" tabindex="0" data-id="${esc(p.id)}"><div class="th"><img src="${esc(p.thumb)}" alt="${esc(p.t)}" loading="lazy" draggable="false"></div><div class="bd"><span class="mono">${esc(p.c+' · '+p.d)}</span><h3>${esc(p.t)}</h3></div></article>`}).join('');
PT.querySelectorAll('.pcard').forEach((el,i)=>{if(i>=half.length){el.setAttribute('aria-hidden','true');el.tabIndex=-1;el.querySelector('img').alt=''}});
PT.style.setProperty('--dur',half.length*7+'s');PT.style.animation='none';PT.offsetWidth;PT.style.animation='';
$$('.pcard').forEach(el=>{const p=PROJECTS.find(x=>x.id==el.dataset.id);el.onclick=()=>openP(p);el.onkeydown=e=>{if(e.key=='Enter')el.click()}})}
function openP(p){$('#lbc').innerHTML=`<img src="${esc(p.src)}" alt="${esc(p.t)}">`;$('#lbt').textContent=p.t+' · '+p.d;lb.showModal()}
chips($('#jfl'),['All',...new Set(PROJECTS.map(p=>p.c))],l=>{pcat=l;slide()});slide();
/* email: opens a ready-to-send compose window */
const MAIL='nielbasas1@gmail.com',SUBJ=encodeURIComponent('Hello Niel'),BODY=encodeURIComponent('Hi Niel,\n\n');
const MOBILE=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
$$('[data-mail]').forEach(a=>{if(MOBILE){a.href=`mailto:${MAIL}?subject=${SUBJ}&body=${BODY}`}else{a.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${SUBJ}&body=${BODY}`;a.target='_blank';a.rel='noopener'}});
