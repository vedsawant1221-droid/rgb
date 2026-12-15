const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
/* smooth scroll */
let lenis=null;
if(window.Lenis&&!RM){lenis=new Lenis({duration:1.2});gsap.registerPlugin(ScrollTrigger);lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const go=h=>{const el=$(h);if(!el)return;lenis?lenis.scrollTo(el,{offset:0,duration:1.6}):el.scrollIntoView({behavior:RM?'auto':'smooth'})};
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();go(a.getAttribute('href'))}});
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),4200)};
/* hero scene */
(()=>{let s='<defs><radialGradient id="g"><stop offset="0" stop-color="#a855ff" stop-opacity=".9"/><stop offset=".6" stop-color="#2d6bff" stop-opacity=".25"/><stop offset="1" stop-opacity="0"/></radialGradient><filter id="b"><feGaussianBlur stdDeviation="6"/></filter></defs><ellipse cx="600" cy="360" rx="420" ry="260" fill="url(#g)"/>';
const cs=['#a855ff','#2d6bff','#b6ff00','#ff6a00'];
for(let i=0;i<9;i++){const k=i/9,w=1100*(1-k*.88),h=620*(1-k*.88),x=600-w/2,y=330-h/2;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${cs[i%4]}" stroke-width="${3-k*2}" opacity="${.9-k*.5}" filter="url(#b)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${cs[i%4]}" stroke-width="${1.6-k}" opacity="${.95-k*.4}"/>`}
for(let i=-8;i<=8;i++)s+=`<line x1="${600+i*30}" y1="410" x2="${600+i*210}" y2="700" stroke="#a855ff" opacity=".5"/>`;
for(let i=0;i<6;i++)s+=`<line x1="${600-(i*i*12+40)}" y1="${420+i*i*8}" x2="${600+(i*i*12+40)}" y2="${420+i*i*8}" stroke="#2d6bff" opacity=".5"/>`;
for(let i=0;i<3;i++)for(let j=0;j<3;j++)s+=`<rect x="${470+j*88}" y="${300+i*0+ (i?0:0)}" width="0" height="0"/>`;
[[470,300],[560,285],[650,300]].forEach(([x,y],i)=>s+=`<rect x="${x}" y="${y}" width="80" height="50" rx="3" fill="#07070e" stroke="${cs[i]}" stroke-width="2"/><rect x="${x+5}" y="${y+5}" width="70" height="40" fill="${cs[i]}" opacity=".35"/>`);
s+='<rect x="430" y="358" width="340" height="12" rx="3" fill="#0a0a14" stroke="#b6ff00"/><rect x="580" y="378" width="40" height="42" rx="12" fill="#ff6a00" opacity=".8"/>';
$('#heroSvg').innerHTML=s})();
/* particles */
(()=>{const c=$('#pc'),x=c.getContext('2d'),P=[],cs=['#a855ff','#2d6bff','#b6ff00','#ff6a00'];let W,H,on=true;
const rs=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
for(let i=0;i<70;i++)P.push({x:Math.random()*2000,y:Math.random()*1200,r:Math.random()*2+.5,v:Math.random()*.4+.1,c:cs[i%4]});
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(c);
(function f(){if(on){x.clearRect(0,0,W,H);P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}x.fillStyle=p.c;x.globalAlpha=.7;x.shadowColor=p.c;x.shadowBlur=12;x.beginPath();x.arc(p.x%W,p.y,p.r,0,7);x.fill()})}if(!RM)requestAnimationFrame(f)})()})();
/* marquee */
$('#mq').innerHTML=Array(2).fill(['Unlimited Fortnite™','4,000,000 RGB combinations','27 monitors','Snack rail','Zero daylight','Emergency gaming tunnel'].map(t=>`<span>${t}</span><i>✦</i>`).join('')).join('');
/* packages */
const PK=[{n:'The Starter Cave',a:'#2d6bff',p:24900,s:'18px',l:['Basic RGB lighting','Gaming desk','Triple monitors','Sound-dampened door'],cfg:{room:0,mon:3,eq:[],fl:0,wl:0,sc:2}},
{n:'The Sweaty Basement',a:'#b6ff00',p:89000,s:'10px',l:['8 monitors','Ergonomic throne','Wall-sized Fortnite™ display','Carbon-grid floor'],cfg:{room:1,mon:8,eq:[0,4],fl:1,wl:1,sc:0}},
{n:'The Final Boss',a:'#a855ff',p:249000,s:'6px',l:['Full underground dungeon','360° RGB lighting','Private snack station','Ridiculous equipment'],cfg:{room:1,mon:16,eq:[0,1,2,4],fl:2,wl:2,sc:1}},
{n:'The Billionaire Bunker',a:'#ff6a00',p:null,s:'3px',l:['Everything imaginable','27-monitor command centre','Emergency gaming tunnel','Your own weather'],cfg:{room:1,mon:27,eq:[0,1,2,3,4,5],fl:3,wl:3,sc:4}}];
$('#pk').innerHTML=PK.map((k,i)=>`<article class="card" style="--a:${k.a}"><span class="no">0${i+1}</span><div class="vis" style="--s:${k.s}"><b></b></div><h3>${k.n}</h3><ul>${k.l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="pr">${k.p?'from '+fmt(k.p):'On request'}</div><button class="btn" data-pk="${i}">Configure this →</button></article>`).join('');
/* features */
const FT=[['Unlimited Fortnite™','A lifetime subscription to the thing you were already doing.'],['4,000,000 RGB combinations','Four million ways to avoid choosing a colour.'],['Automated snack delivery','Pneumatic rail from pantry to palm. No hands leave the controller.'],['Gaming throne, built-in cooling','Peltier-chilled lumbar support for marathon sessions.'],['27-monitor command centre','Why look at one world when you can look at twenty-seven.'],['Soundproof rage room','Acoustically sealed. Your neighbours will never know.'],['24/7 gaming atmosphere','Circadian lighting tuned to permanent midnight.'],['Secret emergency gaming tunnel','Hidden route to your next lobby, should the stairs be compromised.']];
$('#ft').innerHTML=FT.map((f,i)=>`<div class="f"><span>0${i+1}</span><h3>${f[0]}</h3><p>${f[1]}</p></div>`).join('');
document.querySelectorAll('.f').forEach(e=>e.addEventListener('pointermove',m=>{const r=e.getBoundingClientRect();e.style.setProperty('--x',m.clientX-r.left+'px');e.style.setProperty('--y',m.clientY-r.top+'px')}));
/* configurator */
const ROOMS=[['Bedroom',18000],['Basement',32000],['Garage',26000],['Spare room',15000]],
SC=[['Toxic','#b6ff00'],['Ultraviolet','#a855ff'],['Plasma','#2d6bff'],['Magma','#ff6a00'],['Chroma','chroma']],
EQ=[['Cooled throne',6500],['Snack rail',12000],['Rage room',18000],['Emergency tunnel',45000],['Wall-size Fortnite™ display',22000],['Haptic floor',9000]],
FL=[['Obsidian',0],['Carbon grid',3000],['Mirror epoxy',5500],['Lava glass',9000]],WL=[['Concrete',0],['Hex panels',4000],['Circuit mural',6500],['Server-rack wall',11000]];
let C={room:1,mon:8,eq:[],fl:0,wl:0,sc:1},shown=0;
const grp=(t,k,a,multi)=>`<div><h4>${t}</h4><div class="opts">${a.map((o,i)=>`<button class="opt" data-k="${k}" data-i="${i}" aria-pressed="false">${o[0]}${o[1]?` · ${fmt(o[1])}`:''}</button>`).join('')}</div></div>`;
$('#ctl').innerHTML=grp('Room type','room',ROOMS)+`<div><h4>RGB colour scheme</h4><div class="opts">${SC.map((s,i)=>`<button class="sw" data-k="sc" data-i="${i}" style="--k:${s[1]=='chroma'?'conic-gradient(#f0f,#0ff,#ff0,#f0f)':s[1]}" aria-label="${s[0]}" title="${s[0]}" aria-pressed="false"></button>`).join('')}</div></div><div><h4>Monitors: <span id="mv"></span> × ${fmt(1450)}</h4><input type="range" id="mon" min="1" max="27" aria-label="Number of monitors"></div>`+grp('Gaming equipment','eq',EQ)+grp('Flooring','fl',FL)+grp('Wall design','wl',WL);
const price=()=>ROOMS[C.room][1]+C.mon*1450+C.eq.reduce((a,i)=>a+EQ[i][1],0)+FL[C.fl][1]+WL[C.wl][1];
const col=()=>SC[C.sc][1]=='chroma'?'#ff3df0':SC[C.sc][1];
function draw(){const c=col(),n=C.mon,cols=Math.ceil(Math.sqrt(n*1.7)),rows=Math.ceil(n/cols),aw=280,ah=150,w=Math.min(aw/cols,70),h=w*.62,gx=300-cols*w/2,gy=70+(ah-rows*h)/2;
let s=`<defs><pattern id="wp" width="24" height="24" patternUnits="userSpaceOnUse">${[`<rect width="24" height="24" fill="#111"/>`,`<path d="M12 2l9 5v10l-9 5-9-5V7z" fill="none" stroke="${c}" opacity=".5"/>`,`<path d="M0 12h8v8h8V4h8" fill="none" stroke="${c}" opacity=".6"/>`,`<rect x="2" y="2" width="20" height="8" fill="#000" stroke="${c}" opacity=".6"/><circle cx="6" cy="6" r="1.5" fill="${c}"/>`][C.wl]}</pattern><filter id="gl"><feGaussianBlur stdDeviation="5"/></filter><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset=".5" stop-color="#05050a"/></linearGradient></defs><rect width="600" height="380" fill="#030306"/><polygon points="40,20 560,20 560,300 40,300" fill="url(#wp)" opacity=".7"/><polygon points="0,0 40,20 40,300 0,380" fill="#07070d" stroke="${c}"/><polygon points="600,0 560,20 560,300 600,380" fill="#07070d" stroke="${c}"/><polygon points="0,380 40,300 560,300 600,380" fill="${['#0a0a0f','#14141c','#1b2230','#401006'][C.fl]}"/><polygon points="0,380 40,300 560,300 600,380" fill="url(#fg)"/>${C.fl==1?[...Array(6)].map((_,i)=>`<line x1="${100+i*80}" y1="300" x2="${i*120}" y2="380" stroke="${c}" opacity=".4"/>`).join(''):''}<rect x="40" y="20" width="520" height="280" fill="none" stroke="${c}" stroke-width="3" filter="url(#gl)"/><rect x="40" y="20" width="520" height="280" fill="none" stroke="${c}"/>`;
if(C.eq.includes(4))s+=`<rect x="60" y="30" width="480" height="30" fill="${c}" opacity=".35"/><text x="300" y="51" fill="#fff" font-size="16" text-anchor="middle" font-family="sans-serif">VICTORY ROYALE</text>`;
for(let i=0;i<n;i++){const x=gx+(i%cols)*w,y=gy+Math.floor(i/cols)*h;s+=`<rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" fill="${c}" opacity=".18" /><rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" fill="#050509" stroke="${c}" opacity=".95"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" fill="${c}" opacity="${.15+((i*37)%5)/14}"/>`}
s+=`<rect x="170" y="262" width="260" height="14" rx="3" fill="#0b0b14" stroke="${c}"/><rect x="280" y="282" width="40" height="46" rx="14" fill="${C.eq.includes(0)?c:'#222'}"/>`;
if(C.eq.includes(1))s+=`<line x1="60" y1="46" x2="60" y2="250" stroke="${c}" stroke-dasharray="4 4"/><circle cx="60" cy="250" r="6" fill="${c}"/>`;
if(C.eq.includes(2))s+=`<rect x="500" y="200" width="46" height="96" fill="#0c0c12" stroke="${c}"/><text x="523" y="252" fill="${c}" font-size="9" text-anchor="middle" font-family="sans-serif">RAGE</text>`;
if(C.eq.includes(3))s+=`<path d="M70 300v-40a14 14 0 0128 0v40z" fill="#000" stroke="${c}"/>`;
if(C.eq.includes(5))s+=`<ellipse cx="300" cy="345" rx="150" ry="12" fill="none" stroke="${c}" stroke-dasharray="3 5"/>`;
s+=`<text x="16" y="368" fill="${c}" font-size="11" font-family="sans-serif" letter-spacing="3">${ROOMS[C.room][0].toUpperCase()} · ${n}× SCREENS</text>`;
$('#pv').innerHTML=s;$('#pv').style.setProperty('--c',c);document.querySelector('#cfg').style.setProperty('--c',c);document.querySelector('.cg').style.setProperty('--c',c);
if(SC[C.sc][1]=='chroma')$('#pv').style.animation='hue 6s linear infinite';else $('#pv').style.animation='none'}
function upd(){document.querySelectorAll('#ctl [data-k]').forEach(b=>{const k=b.dataset.k,i=+b.dataset.i;b.setAttribute('aria-pressed',k=='eq'?C.eq.includes(i):C[k]==i)});$('#mon').value=C.mon;$('#mv').textContent=C.mon;draw();const p=price(),o={v:shown};gsap.to(o,{v:p,duration:.6,ease:'power3.out',onUpdate:()=>$('#tot').textContent=fmt(o.v)});shown=p;$('#tier').textContent=p<60000?'Class: Cosy Cave':p<200000?'Class: Sweaty Territory':p<600000?'Class: Final Boss':'Class: Villain Lair'}
$('#ctl').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,i=+b.dataset.i;if(k=='eq')C.eq=C.eq.includes(i)?C.eq.filter(x=>x!=i):[...C.eq,i];else C[k]=i;upd()});
$('#mon').addEventListener('input',e=>{C.mon=+e.target.value;upd()});
$('#pk').addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;C={...PK[+b.dataset.pk].cfg,eq:[...PK[+b.dataset.pk].cfg.eq]};upd();go('#cfg');toast(PK[+b.dataset.pk].n+' loaded into the configurator.')});
$('#res').addEventListener('click',()=>toast('Consultation "booked" for '+fmt(price())+'. This is a fictional company, so no engineers are coming.'));
upd();
/* process + testimonials */
$('#st').innerHTML=[['Book your bunker consultation','A calm human with a clipboard asks how deep you are willing to go.'],['Our elite engineers inspect your bedroom','Thermal scans, laser mapping and one very serious look at your carpet.'],['We transform your room','Excavation, acoustic sealing, four million lumens of RGB. Dust sheets included.'],['You never see daylight again','Handover includes a ceremonial blackout. Sunlight is now optional.']].map((s,i)=>`<div class="s"><div class="d">0${i+1}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('#ts').innerHTML=[['I descended in March. My family now communicates through the snack rail.','Gary "Unironically" Thompson','fictional customer · Final Boss'],['The rage room is soundproof, so I finally lost a build-fight in peace.','Priya N. Pixel','invented person · Sweaty Basement'],['My emergency gaming tunnel leads to the shed. Best decision I never needed.','Sir Reginald Lag III','made-up person · Billionaire Bunker']].map(t=>`<blockquote><p>“${t[0]}”</p><footer><b>${t[1]}</b><br>${t[2]}</footer></blockquote>`).join('');
/* final CTA burst */
$('#inf').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect(),cs=['#a855ff','#2d6bff','#b6ff00','#ff6a00'];toast('Installation initiated. Please surrender your daylight at the door. (Fictional!)');if(RM)return;for(let i=0;i<40;i++){const d=document.createElement('i');d.className='bit';d.style.background=cs[i%4];d.style.left=r.left+r.width/2+'px';d.style.top=r.top+r.height/2+'px';document.body.append(d);gsap.to(d,{x:gsap.utils.random(-260,260),y:gsap.utils.random(-220,260),rotation:gsap.utils.random(-540,540),opacity:0,duration:1.4,ease:'power3.out',onComplete:()=>d.remove()})}});
/* animation */
if(window.gsap&&!RM){gsap.registerPlugin(ScrollTrigger);
gsap.from('h1 .l span',{yPercent:110,duration:1.3,ease:'expo.out',stagger:.15,delay:.2});
gsap.from('.sub,.ctas,#hero .kick',{y:30,opacity:0,duration:1,stagger:.12,delay:.7,ease:'power3.out'});
gsap.to('.scene',{yPercent:12,scale:1.12,ease:'none',scrollTrigger:{trigger:'#hero',scrub:true,start:'top top',end:'bottom top'}});
gsap.from('.card',{y:80,opacity:0,duration:1,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'#pk',start:'top 80%'}});
gsap.from('.f',{opacity:0,y:40,stagger:.06,duration:.8,scrollTrigger:{trigger:'#ft',start:'top 80%'}});
gsap.from('.cg>*',{opacity:0,y:60,stagger:.15,duration:1,scrollTrigger:{trigger:'.cg',start:'top 80%'}});
document.querySelectorAll('.s').forEach((s,i)=>{gsap.from(s,{opacity:0,y:40,duration:.8,delay:i*.1,scrollTrigger:{trigger:s,start:'top 88%'}});gsap.to(s,{'--w':'100%',duration:1.2,delay:.3+i*.15,scrollTrigger:{trigger:s,start:'top 88%'}})});
gsap.from('blockquote',{opacity:0,y:50,stagger:.15,duration:.9,scrollTrigger:{trigger:'#ts',start:'top 80%'}});
gsap.from('#fin h2',{scale:.85,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'#fin',start:'top 60%'}});
gsap.to('#fin .big',{boxShadow:'0 0 120px 0 #b6ff00cc',repeat:-1,yoyo:true,duration:1.2})}
