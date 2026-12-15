{
const NAMES=["Purple calla lily", "White iris", "Blue iris", "Red spider lily", "Yellow orchid", "Pink orchid", "Orange orchid", "Moth orchid", "Striped tulips", "Parrot tulips", "Pink poppy", "Red anemones", "Orange lily", "Spotted lilies", "Orange alstroemeria", "White lotus", "Pink protea", "Bird of paradise", "Anthuriums", "Ragged robin", "Purple scabiosa", "Pink columbine", "Purple columbine", "Bleeding heart", "Pink azalea", "Orange hibiscus", "Rainbow flower", "Venus flytrap", "Yellow pansy", "Pink hydrangea", "Purple cosmos", "Lily of the valley", "Sweet pea", "Red hibiscus", "Red ranunculus", "Cherry blossom", "Wild rose", "Cream zinnia", "Pink astrantia", "Golden coreopsis", "Blue lacecap hydrangea", "Blush rose", "White plum blossom", "Blue delphinium", "Purple anemone", "White viola", "Purple petunia", "Plum hellebore", "Pink clarkia", "Magenta bougainvillea", "Orange nasturtium", "Red geranium", "Red corn poppy", "White nigella", "Blue pansy", "Forget-me-not", "Blue squill", "Snake's head fritillary", "Scarlet pimpernel", "Dandelion", "Sunflower", "Pink peony", "Burgundy dahlia", "Lavender", "Pink camellia", "Magnolia", "Gardenia", "Purple foxglove", "Yellow snapdragon", "Coral gladiolus", "Daffodil", "Purple hyacinth", "Striped crocus", "Snowdrop", "Bluebell", "White chrysanthemum", "Red carnation", "Marigold", "Blue cornflower", "Passionflower", "White jasmine", "Plumeria", "Pink echinacea", "Purple allium", "Yellow freesia", "Blue sea holly", "Fuchsia", "Coral gerbera", "Purple aster", "White daisy", "Yellow tulip", "Blue morning glory", "Striped amaryllis", "Blue agapanthus", "Purple lilac", "Pink lupine", "Red hot poker", "Yellow mimosa", "White lisianthus", "Pink bee balm"];

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],id=s=>document.getElementById(s);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=860;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const play=(el,k,o)=>{const a=el.animate(k,{fill:'both',easing:'cubic-bezier(.45,.05,.25,1)',...o,duration:calm?1:o.duration,delay:calm?0:o.delay||0});return a.finished.then(()=>{a.commitStyles();a.cancel()}).catch(()=>{})};
const TIER=[['Fresh','Under 1 h'],['Tired','1 to 2 h'],['Fading','2 to 4 h'],['Dry','4 to 5 h']];






const S={f:62,dear:'',msg:'',hand:false,from:'',to:'',h:0,at:2.6,now:'home',mode:'loop',sealed:false};
const A=()=>S.from,B=()=>S.to,M=()=>S.msg;
const tier=h=>h<1?0:h<2?1:h<4?2:h<5?3:4;
const look=h=>{const p=[[0,0],[.5,0],[1.5,1],[3,2],[4.5,3],[5,4]];for(let i=1;i<p.length;i++)if(h<=p[i][0])return p[i-1][1]+(p[i][1]-p[i-1][1])*(h-p[i-1][0])/(p[i][0]-p[i-1][0]);return 4};
const hm=h=>{let m=Math.max(1,Math.ceil(h*60));return (m>=60?Math.floor(m/60)+' h ':'')+(m%60)+' min'};
const today=()=>new Date().toLocaleDateString('en-US',{month:'long',day:'numeric'});

/* living flower */
function flower(el,f,stage){
  if(+el.dataset.f!==f){el.dataset.f=f;el.style.setProperty('--sx',f===9?'-21%':f===15?'21%':'0%');el.classList.toggle('cutL',f===9&&el.classList.contains('gone'));el.classList.toggle('cutR',f===15&&el.classList.contains('gone'));
    el.innerHTML='<div class="stamp"><div class="pp"></div><div class="fl"><i></i><i></i></div></div>';el.setAttribute('role','img');el.setAttribute('aria-label',NAMES[f-1]+' stamp');for(const i of el.querySelectorAll('i'))i.style.backgroundImage=`url(f/${f}.webp)`}
  const [a,b]=el.querySelectorAll('i'),n=Math.min(3,Math.floor(stage)),t=stage-n;a.style.backgroundPosition=n*25+'% 0';b.style.backgroundPosition=(n+1)*25+'% 0';a.style.opacity=Math.min(1,2-2*t);b.style.opacity=Math.min(1,2*t);
}
const thumb=(f,lazy)=>`<img src="t/${f}.webp" width="412" height="576" alt="" draggable="false"${lazy?' loading="lazy"':''}>`;
const open=()=>{const o=[];for(let i=1;i<101;i++)o.push(i);let s=41;for(let i=o.length-1;i>0;i--){s=s*16807%2147483647;const j=s%(i+1);[o[i],o[j]]=[o[j],o[i]]}return o};
let DECK=open();

/* views */
const say=t=>{const e=id('toast');e.textContent=t;e.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>e.classList.remove('on'),2600)};
const ENTER={},LEAVE={};
function go(v,push=true){if(!id('v-'+v))v='home';const was=S.now;S.now=v;LEAVE[was]&&was!==v&&LEAVE[was]();document.body.dataset.v=v;for(const e of $$('.view'))e.classList.toggle('on',e.id==='v-'+v);
  id('seg').hidden=v!=='home';id('mine').hidden=['text','stage','envelope','letter','died','flowers'].includes(v);const el=id('v-'+v);el.scrollTop=0;ENTER[v]&&ENTER[v](was);
  if(push&&!incoming)history.replaceState(null,'','#'+(v==='home'?S.mode:v))
  const h=el.querySelector('h1');h&&h.tabIndex===-1&&h.focus({preventScroll:true})}


document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;if(b.dataset.go==='home'&&(incoming||outgoing||S.now==='write'||S.now==='address')){location.replace(location.pathname+'?new='+Date.now());return}go(b.dataset.go)});

/* homepage: endless pile */
const loop=id('loop'),world=id('world');let ox=0,oy=0,vx=0,vy=0,live=new Map,spare=[],touched=false,raf=0;
const C=()=>innerWidth<=600?{w:158,h:222,s:172}:{w:232,h:318,s:258};
const rnd=(i,j,k)=>{let n=Math.imul(i*73856093^j*19349663^k*83492791,1274126177);n^=n>>>15;return((n>>>0)%1000)/1000};
const mod=(a,n)=>(a%n+n)%n;
function lay(first){const c=C(),W=loop.clientWidth,H=loop.clientHeight,i0=Math.floor(ox/c.w)-1,i1=Math.floor((ox+W)/c.w)+1,j0=Math.floor(oy/c.h)-2,j1=Math.floor((oy+H)/c.h)+1,seen=new Set;
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i+','+j;seen.add(k);if(live.has(k))continue;
    const f=DECK[mod(i+j*13,DECK.length)],r=(rnd(i,j,1)-.5)*26,w=c.s*(.88+rnd(i,j,2)*.2),x=i*c.w+(rnd(i,j,3)-.5)*c.w*.34-w*.06,y=j*c.h+mod(i,2)*c.h*.46+(rnd(i,j,4)-.5)*c.h*.26;
    const e=spare.pop()||document.createElement('button');e.className='st';e.tabIndex=0;if(+e.dataset.f!==f||!e.firstChild){e.dataset.f=f;e.innerHTML=thumb(f)+`<b>${esc(NAMES[f-1])}</b>`;e.setAttribute('aria-label',NAMES[f-1])}
    e.style.width=w+'px';e.style.setProperty('--r',r+'deg');e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;
    if(first){const dx=ox+W/2-x-w/2,dy=oy+H/2-y-w*.7,a=-r*Math.PI/180;e.style.setProperty('--dx',dx*Math.cos(a)-dy*Math.sin(a)+'px');e.style.setProperty('--dy',dx*Math.sin(a)+dy*Math.cos(a)+'px');e.style.setProperty('--dr',(rnd(j,i,5)-.5)*70+'deg');e.style.setProperty('--d',Math.hypot(dx,dy)*.45+'ms')}
    world.append(e);live.set(k,e)}
  for(const [k,e] of live)if(!seen.has(k)){e.remove();spare.push(e);live.delete(k)}
  world.style.transform=`translate3d(${-ox}px,${-oy}px,0)`}
function tick(){raf=0;if(S.now!=='home'||S.mode!=='loop')return;if(!P){if(!touched&&!calm){vx=.35;vy=.18}ox+=vx;oy+=vy;if(touched){vx*=.95;vy*=.95}}if(Math.abs(vx)+Math.abs(vy)>.02||P){lay();}if(P||Math.abs(vx)+Math.abs(vy)>.02)raf=requestAnimationFrame(tick)}
const wake=()=>{raf||(raf=requestAnimationFrame(tick))};
let P=null,dragged=false;const touch=()=>{if(!touched){touched=true;vx=vy=0;setTimeout(()=>id('hint').style.opacity=0,900)}};
// Short overlapping sweeps and irregular creases, for the opening and paper movement.
const sound=id('sound')
let audio,master,noise,enabled=true,lastSweep=-Infinity
try{enabled=localStorage.getItem('paper-audio')!=='off'}catch{}
function soundState(){
 sound.setAttribute('aria-pressed',String(enabled))
 sound.title=enabled?'Mute paper sounds':'Enable paper sounds'
 if(master)master.gain.setTargetAtTime(enabled ? .52 : 0,audio.currentTime,.012)
}
soundState()
let pendingSwipe=0,openingPending=enabled
function playOpening(){
 if(!openingPending||!enabled||document.hidden||!noise||audio?.state!=='running')return
 openingPending=false
 pendingSwipe=0
 rustle(.75,true)
}
function startPaper(gesture=false){
 if(!enabled||document.hidden)return
 armPaper(gesture)
 playOpening()
}
function armPaper(gesture=false){
 if(!enabled)return
 try{
  if(!audio||audio.state==='closed'){
   lastSweep=-Infinity
   const Context=window.AudioContext||window.webkitAudioContext
   if(!Context){sound.hidden=true;return}
   audio=new Context()
   master=audio.createGain();master.connect(audio.destination);soundState()
   audio.addEventListener('statechange',()=>{
    playOpening()
    if(audio.state==='running'&&pendingSwipe>performance.now()){
     pendingSwipe=0
     rustle(.65)
    }
   })
   noise=audio.createBuffer(1,audio.sampleRate,audio.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  }
  if(audio.state!=='running'){
   audio.resume().then(playOpening).catch(()=>{})
   if(gesture){
    const unlock=audio.createBufferSource()
    unlock.buffer=audio.createBuffer(1,1,audio.sampleRate)
    unlock.connect(master);unlock.start()
   }
  }
 }catch{
  // A fresh user gesture may succeed even when startup failed.
  if(!noise){audio=null;master=null}
 }
}
function rustle(speed,opening=false){
 if(!enabled||!noise||(!opening&&(S.now!=='home'||S.mode!=='loop'))||speed<.025||document.hidden)return
 if(audio.state!=='running'){pendingSwipe=performance.now()+550;return}
 pendingSwipe=0
 openingPending=false
 const now=audio.currentTime,v=Math.min(1,Math.sqrt(speed/2))
 if(now-lastSweep<.145-.063*v)return
 lastSweep=now
 const random=Math.random
 function fold(delay,length,hz,q,volume){
  const source=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
  source.buffer=noise
  const t=now+delay
  filter.type='bandpass';filter.Q.value=q
  filter.frequency.setValueAtTime(hz,t)
  filter.frequency.exponentialRampToValueAtTime(hz*(.48+random()*.32),t+length)
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(volume,t+length*.16)
  gain.gain.exponentialRampToValueAtTime(.0001,t+length)
  source.connect(filter).connect(gain).connect(master)
  source.start(t,random()*.65,length)
 }
 const strength=(.045+.13*v)*(matchMedia("(pointer: coarse)").matches?1.5:1)
 fold(0,.22+random()*.08,850+random()*550,.85,strength)
 fold(.018,.16+random()*.07,2300+random()*1100,1.2,strength*.48)
 for(let i=0;i<5;i++)fold(random()*.115,.012+random()*.04,1600+random()*3600,1.6,strength*(.2+random()*.6))
}
sound.addEventListener('click',()=>{
 enabled=!enabled;soundState()
 try{localStorage.setItem('paper-audio',enabled?'on':'off')}catch{}
 openingPending=enabled
 pendingSwipe=0
 if(enabled)startPaper(true)
})
// Some browsers grant audio only on release. Listen across all views.
for(const event of ['pointerdown','pointerup','touchstart','touchend','keydown','click']){
 document.addEventListener(event,e=>{
  if(e.target.closest?.('#sound')||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return
  if(openingPending||audio?.state!=='running')startPaper(true)
 },{capture:true,passive:true})
}
document.addEventListener('visibilitychange',()=>startPaper())
addEventListener('pageshow',()=>startPaper())

loop.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('#sound'))return;P={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,t:e.timeStamp,id:e.pointerId};dragged=false;vx=vy=0;wake()});
addEventListener('pointermove',e=>{if(!P||e.pointerId!==P.id)return;if(!dragged&&Math.hypot(e.clientX-P.sx,e.clientY-P.sy)<7)return;if(!dragged){dragged=true;touch();loop.classList.add('drag')}const dx=P.x-e.clientX,dy=P.y-e.clientY;ox+=dx;oy+=dy;const dt=Math.max(8,e.timeStamp-P.t);rustle(Math.hypot(dx,dy)/dt);vx=vx*.4+dx/dt*16*.6;vy=vy*.4+dy/dt*16*.6;P.x=e.clientX;P.y=e.clientY;P.t=e.timeStamp});
const up=e=>{if(!P||e.pointerId!==P.id)return;if(e.timeStamp-P.t>90)vx=vy=0;P=null;loop.classList.remove('drag');wake()};addEventListener('pointerup',up);addEventListener('pointercancel',up);
loop.addEventListener('wheel',e=>{e.preventDefault();armPaper();rustle(Math.hypot(e.deltaX,e.deltaY)/24);touch();vx=vy=0;ox+=e.shiftKey?e.deltaY:e.deltaX;oy+=e.shiftKey?0:e.deltaY;lay()},{passive:false});
addEventListener('keydown',e=>{if(S.now!=='home'||S.mode!=='loop')return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();armPaper();rustle(.65);touch();vx=d[0]*16;vy=d[1]*16;wake()}});
loop.addEventListener('click',e=>{const b=e.target.closest('.st');if(b&&!dragged)choose(+b.dataset.f,b.firstChild)});
const relay=()=>{for(const e of live.values())e.remove();live.clear();spare=[];lay()};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{relay();wake()},150)});

/* homepage: grid */
function shuffledGrid(deck){
  const order=[...deck];
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order;
}
function grid(){id('cells').innerHTML=shuffledGrid(DECK).map(f=>`<button data-f="${f}">${thumb(f,1)}${esc(NAMES[f-1])}</button>`).join('');
  id('tray').innerHTML=DECK.map(f=>`<button data-f="${f}" aria-pressed="false" aria-label="${esc(NAMES[f-1])}" title="${esc(NAMES[f-1])}">${thumb(f,1)}</button>`).join('')}
id('cells').addEventListener('click',e=>{const b=e.target.closest('button');b&&choose(+b.dataset.f,b.firstChild)});
id('q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();let n=0;for(const b of id('cells').children){const s=b.textContent.toLowerCase().includes(q);b.hidden=!s;n+=s}id('none').hidden=n>0});
function mode(m){S.mode=m;id('loop').hidden=m!=='loop';id('grid').hidden=m!=='grid';for(const b of $$('[data-m]'))b.setAttribute('aria-pressed',b.dataset.m===m);if(m==='loop'){relay();wake()}}
id('seg').addEventListener('click',e=>{const m=e.target.dataset.m;if(m&&m!==S.mode){mode(m);const t=m==='grid'?[...id('cells').children].slice(0,18):[...live.values()].map(x=>x.firstChild);if(!calm)t.forEach((x,i)=>x.animate([{opacity:0,translate:'0 40px',scale:.9},{opacity:1,translate:'0 0',scale:1}],{duration:480,delay:i*18,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1)'}));history.replaceState(null,'','#'+m)}});
ENTER.home=()=>{const n=open();if(n.length!==DECK.length){DECK=n;grid();relay()}S.sealed=false;wake()};

/* pick a stamp */
async function choose(f,img){S.f=f;const a=img.getBoundingClientRect();go('write');const t=small()?$(`#tray [data-f="${f}"] img`):id('pick').firstChild;if(!t||calm)return;
  await new Promise(r=>requestAnimationFrame(r));const b=t.getBoundingClientRect(),pad=small()?0:b.width*.0722,bw=b.width+pad*2,c=document.createElement('div');c.innerHTML=thumb(f);const g=c.firstChild;g.style.cssText=`position:fixed;z-index:50;left:${b.left-pad}px;top:${b.top-pad}px;width:${bw}px;height:auto;transform-origin:0 0`;document.body.append(g);t.style.opacity=0;
  await g.animate([{transform:`translate(${a.left-b.left+pad}px,${a.top-b.top+pad}px) scale(${a.width/bw})`},{transform:`translate(${(a.left-b.left)*.4}px,${(a.top-b.top)*.4-40}px) scale(${(a.width/bw+1)/2*1.15}) rotate(-5deg)`,offset:.5},{transform:'none'}],{duration:720,easing:'cubic-bezier(.4,0,.2,1)'}).finished;t.style.opacity='';g.remove()}
function chosen(flip){const p=id('pick');if(!p.firstChild){p.innerHTML='<div class="stw"></div>'}const s=p.firstChild;const set=()=>{flower(s,S.f,0);id('pickn').textContent=NAMES[S.f-1]};
  if(flip&&!calm){s.animate([{transform:'perspective(900px) rotateY(0)'},{transform:'perspective(900px) rotateY(90deg)'}],{duration:190,easing:'ease-in'}).finished.then(()=>{set();s.animate([{transform:'perspective(900px) rotateY(-90deg)'},{transform:'none'}],{duration:260,easing:'ease-out'})})}else set();
  for(const b of id('tray').children)b.setAttribute('aria-pressed',+b.dataset.f===S.f)}
id('tray').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&+b.dataset.f!==S.f){S.f=+b.dataset.f;chosen(1)}});

/* write */
ENTER.write=()=>{chosen();id('date').textContent=today();S.sealed=false;const b=$(`#tray [data-f="${S.f}"]`);if(b){const t=$('.tray');if(small())t.scrollLeft=b.offsetLeft-t.clientWidth/2+33;else t.scrollTop=b.offsetTop-200}const d=$('#v-write .board');d.classList.remove('drop');void d.offsetWidth;d.classList.add('drop')};
const fit=()=>{const m=id('msg');let g=0;while(m.scrollHeight>m.clientHeight+4&&m.value&&g++<400)m.value=m.value.slice(0,-1);S.msg=m.value.trim()};
id('msg').addEventListener('input',fit);id('dear').addEventListener('input',e=>S.dear=e.target.value.trim());
$('.tog').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.hand=b.dataset.h==='1';for(const x of $$('.tog button'))x.setAttribute('aria-pressed',x===b);id('ed').classList.toggle('hand',S.hand);fit()});
id('next').addEventListener('click',()=>{if(!S.msg){id('msg').focus();say('Write a few words first');return}if(S.dear&&!S.to)S.hintTo=S.dear;go('address')});

/* envelope */
const SEAL=c=>`<svg class="${c}" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="g${c}" cx=".35" cy=".3"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ddd0b9"/></radialGradient></defs><path d="M50 3c14-2 25 4 34 13 9 8 14 21 13 34 1 14-5 26-14 35-9 8-20 13-33 12-14 1-26-4-35-13C6 75 2 63 3 50 2 36 8 25 16 16 25 7 37 2 50 3Z" fill="url(#g${c})"/><circle cx="50" cy="50" r="37" fill="#e9dfcc" stroke="#bfae92" stroke-width="1.2"/><circle cx="51" cy="51.4" r="37" fill="none" stroke="#fffdf6" stroke-width="1.6"/><g fill="#f7f0e1" stroke="#b5a284" stroke-width="1">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 50 50)" d="M50 47c-9-7-9-20 0-27 9 7 9 20 0 27Z"/>`).join('')}<circle cx="50" cy="50" r="5.5" fill="#d8c9ad"/></g></svg>`;
function envelope(el,edit){el.innerHTML=`<div class="turn"><div class="face ft"><img class="o" src="a/open.webp" alt="" draggable="false"><div class="ad fm">From: ${edit?'<input id="from" maxlength="16" placeholder="your name" autocomplete="off" aria-label="From">':`<span>${esc(A())}</span>`}</div><div class="ad to">To: ${edit?'<input id="to" maxlength="22" placeholder="their name" aria-label="To" autocomplete="off">':`<span>${esc(B())}</span>`}</div><div class="stw"></div></div>
<div class="face bk"><div class="ins"></div><div class="note"></div><img class="pk" src="a/pocket.webp" alt="" draggable="false"><div class="flap"><i class="fi"></i><i class="fo"></i></div><img class="cl" src="a/closed.webp" alt="Sealed envelope" draggable="false"><div class="seal">${SEAL('L')}${SEAL('R')}</div></div></div>${edit?'<button id="tip" aria-label="Close the envelope" hidden></button>':''}`;flower(el.querySelector('.ft .stw'),S.f,0)
}
const flapTo=async(el,opening)=>{const f=el.querySelector('.flap'),i=el.querySelector('.fi'),o=el.querySelector('.fo'),R=a=>({transform:`perspective(1100px) rotateX(${a}deg)`});
  if(opening){f.style.zIndex=3;i.style.opacity=0;o.style.opacity=1;await play(f,[R(0),R(90)],{duration:330,easing:'ease-in'});f.style.zIndex=0;i.style.opacity=1;o.style.opacity=0;await play(f,[R(90),R(180)],{duration:380,easing:'ease-out'})}
  else{f.style.zIndex=0;i.style.opacity=1;o.style.opacity=0;await play(f,[R(180),R(90)],{duration:360,easing:'ease-in'});f.style.zIndex=3;i.style.opacity=0;o.style.opacity=1;await play(f,[R(90),R(0)],{duration:420,easing:'cubic-bezier(.2,.7,.3,1)'})}};
const ready=()=>{const ok=!!(S.from&&S.to);id('tip').hidden=!ok;id('adh').textContent=ok?'Ready to send':'Who is it for?';id('adp').textContent=ok?'Tap the glowing tip to close the envelope':S.to?'Add your name on the From line':'Tap the To line to add your friend'};
ENTER.address=()=>{const el=id('envA');el.classList.remove('shut');el.style.cssText='';S.to=S.to||S.hintTo||'';envelope(el,true);id('to').value=S.to;el.querySelector('.flap').style.transform='perspective(1100px) rotateX(180deg)';el.querySelector('.fo').style.opacity=0;el.querySelector('.cl').style.opacity=0;el.querySelector('.seal').style.opacity=0;id('from').value=S.from;id('send').hidden=true;id('back').hidden=false;id('adp').hidden=false;ready();
  id('from').addEventListener('input',e=>{S.from=e.target.value.trim();ready()});id('from').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});id('to').addEventListener('input',e=>{S.to=e.target.value.trim();ready()});id('tip').addEventListener('click',seal)};
async function seal(){const el=id('envA'),t=el.querySelector('.turn');id('tip').hidden=true;id('back').hidden=true;id('adp').textContent=' ';id('adh').textContent='Sealing';
  await play(t,[{transform:'rotateY(0)'},{transform:'rotateY(90deg) scale(1.03)'},{transform:'rotateY(180deg)'}],{duration:1000});await wait(160);el.classList.add('shut');await flapTo(el,false);if(S.now!=='address')return;
  await play(el.querySelector('.cl'),[{opacity:0},{opacity:1}],{duration:180});const s=el.querySelector('.seal');await play(s,[{opacity:0,transform:'scale(2.1) rotate(-14deg)'},{opacity:1,transform:'scale(.94)',offset:.75},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.5,0,.8,.4)'});if(!calm)t.animate([{transform:'rotateY(180deg)'},{transform:'rotateY(180deg) scale(.985)'},{transform:'rotateY(180deg)'}],{duration:240});
  id('adh').textContent='Sealed';id('adp').textContent='Your five hours start when you create the link.';id('send').textContent='Create link for '+S.to;id('send').hidden=false;id('send').focus({preventScroll:true})}

id('back').addEventListener('click',()=>go('write'));






















/* the stamp dissolves, the flower stays */
const SAY=['You caught it at its freshest','You caught it just as it got tired','You caught it while it was fading','You caught it just in time'];
let run=0;ENTER.stage=async()=>{const me=++run,w=id('flw'),k=tier(S.at)%4;id('stg').classList.remove('show');w.className='';w.innerHTML='<div class="stw"></div>';const s=w.firstChild;flower(s,S.f,look(S.at));id('sth').textContent=A()+' sent you a flower';
  id('strip').innerHTML=TIER.map((t,i)=>`<div class="${i===k?'on':''}"><i style="background-image:url(f/${S.f}.webp);background-position:${i*25}% 0"></i>${t[0]}<small>${t[1]}</small></div>`).join('');
  await wait(900);if(me!==run||S.now!=='stage')return;await dissolve(w,s);if(me!==run)return;if(S.f===9)s.classList.add('cutL');if(S.f===15)s.classList.add('cutR');w.classList.add('big');s.classList.add('big');if(tier(S.at)>1)s.classList.add('bright');id('sth').textContent=SAY[k];id('stg').classList.add('show');id('readNote').disabled=false;
  };
async function dissolve(w,s){const im=new Image;im.src='a/stamp.webp';try{await im.decode()}catch(e){}if(calm){s.classList.add('gone');return}
  const W=s.clientWidth,H=s.clientHeight,m=Math.min(170,innerWidth*.3),d=Math.min(2,devicePixelRatio||1),c=document.createElement('canvas');c.width=(W+m*2)*d;c.height=(H+m*2)*d;c.style.cssText=`left:${-m}px;top:${-m}px;width:${W+m*2}px;height:${H+m*2}px;z-index:-1`;w.style.zIndex=0;w.append(c);const g=c.getContext('2d');g.scale(d,d);
  const z=Math.max(5,W/40),bits=[];for(let x=0;x<W;x+=z)for(let y=0;y<H;y+=z)bits.push({x,y,t:(1-x/W)*1100+Math.random()*420+y/H*160,a:Math.random()*2-1,b:Math.random()});
  const draw=t=>{g.clearRect(0,0,W+m*2,H+m*2);const kx=im.width/W,ky=im.height/H;for(const p of bits){const q=(t-p.t)/900;if(q>=1)continue;let X=p.x+m,Y=p.y+m,Z=z+.6;if(q>0){const e=q*q;X+=e*m*(.35+p.b*.9);Y+=(p.a*.5-.45)*e*m+Math.sin(q*5+p.b*6)*6*q;Z=z*(1-q*.75);g.globalAlpha=1-q}else g.globalAlpha=1;g.drawImage(im,p.x*kx,p.y*ky,z*kx,z*ky,X,Y,Z,Z)}};
  draw(0);s.classList.add('gone');const t0=performance.now();await new Promise(r=>{const f=n=>{draw(n-t0);n-t0<2650?requestAnimationFrame(f):r()};requestAnimationFrame(f)});c.remove()}

/* turn the envelope */
let rot=0;ENTER.envelope=()=>{const el=id('envB');envelope(el,false);el.classList.add('shut');el.querySelector('.seal').style.opacity=1;rot=0;spin();id('enh').textContent='A letter for you';id('openl').disabled=false;tickTime();fitAddress();if(!calm)el.animate([{transform:'translateY(60px) rotate(-5deg)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:'cubic-bezier(.2,.9,.3,1)'})};
function fitAddress(){
 for(const line of $$('#envB .ad')){
   line.style.fontSize=''
   if(line.scrollWidth>line.clientWidth+1)line.style.fontSize=(parseFloat(getComputedStyle(line).fontSize)*line.clientWidth/line.scrollWidth*.98)+'px'
 }
}
addEventListener('resize',fitAddress)
document.fonts.ready.then(fitAddress)
const spin=()=>id('envB').querySelector('.turn').style.transform=`rotateY(${rot}deg)`;
{const el=id('envB');let d=null;el.addEventListener('pointerdown',e=>{if(id('openl').disabled)return;d={x:e.clientX,r:rot,m:0};el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',e=>{if(d){d.m=e.clientX-d.x;rot=d.r+d.m*.55;spin()}});
 const end=()=>{if(id("openl").disabled){d=null;return}if(!d)return;const tap=Math.abs(d.m)<6,a=rot;let b=Math.round((rot+Math.sign(d.m)*50*(Math.abs(d.m)>24))/180)*180;if(Math.abs(d.m)<=24)b=d.r;if(tap)b=d.r+180;d=null;rot=b;play(el.querySelector('.turn'),[{transform:`rotateY(${a}deg)`},{transform:`rotateY(${b}deg)`}],{duration:tap?800:480,easing:'cubic-bezier(.2,.8,.3,1)'}).then(spin)};el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
id('openl').addEventListener('click',async()=>{
 const age=Math.max(0,Date.now()-start)
 if(age>=maxAge)return go('died')
 S.at=age/3600000
 id('openl').disabled=true
 id('left').style.opacity=0
 id('enh').style.opacity=0
 id('openl').style.opacity=0
 const el=id('envB'),t=el.querySelector('.turn');
 for(const animation of t.getAnimations())animation.cancel()
 spin()
 if(mod(rot,360)!==180){const a=rot;rot=a+180;await play(t,[{transform:`rotateY(${a}deg)`},{transform:`rotateY(${rot}deg)`}],{duration:700})}
  const [l,r]=el.querySelectorAll('.seal svg');play(l,[{transform:'none',opacity:1},{transform:'translate(-60%,50%) rotate(-38deg)',opacity:0}],{duration:560});await play(r,[{transform:'none',opacity:1},{transform:'translate(60%,60%) rotate(34deg)',opacity:0}],{duration:560});
  await play(el.querySelector('.cl'),[{opacity:1},{opacity:0}],{duration:160});el.classList.add('opening');el.style.translate='0 '+(el.clientWidth*.24)+'px';await flapTo(el,true);const n=el.querySelector('.note');await play(n,[{transform:'none'},{transform:'translateY(-62%)'}],{duration:850});await wait(250);if(S.now==='envelope'){saveStamp();go('stage')}});

/* read */
const letter=()=>`<span class="dt">${esc(S.date||today())}</span><span class="dr">Dear ${esc(S.dear||B())},</span><div class="ms" style="height:calc(var(--p)*19)">${esc(M())}</div><span class="fr">From ${esc(A())}</span>`;
ENTER.letter=()=>{id('rd').className='in'+(S.hand||!S.msg?' hand':'');id('rd').innerHTML=letter();id('toOp').textContent='My flowers';const b=$('#v-letter .board');b.classList.remove('drop');void b.offsetWidth;b.classList.add('drop')};



























const demo=new URLSearchParams(location.search).get('demo')==='receive'&&!location.hash
const incoming=demo?['demo','sample-poppy']:location.hash.startsWith('#letter/')?location.hash.split('/'):null
let outgoing='',start=0
const encode=b=>btoa(String.fromCharCode(...b)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
const decode=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
const keyFor=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])
const home=location.origin+location.pathname
const maxAge=18000000
const metadata=(f,time)=>new TextEncoder().encode(f+'|'+time)
async function pack(note,f,time){
 const raw=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12))
 const plain=new TextEncoder().encode(JSON.stringify(note))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:metadata(f,time)},await keyFor(raw),plain)
 return home+'#letter/'+encode(iv)+'/'+encode(raw)+'/'+f+'/'+time.toString(36)+'/'+encode(new Uint8Array(cipher))
}
function inspectLink(parts,now){
 const f=Number(parts[3]),time=parseInt(parts[4],36)
 if(parts.length!==6||parts[1].length!==16||parts[2].length!==22||!Number.isInteger(f)||f<1||f>100||!Number.isSafeInteger(time)||time<1||time>now+300000||!/^[A-Za-z0-9_-]{22,12000}$/.test(parts[5]))throw Error('Invalid letter')
 return {f,time,age:Math.max(0,now-time),expired:now-time>=maxAge}
}
async function unpack(parts,now){
 const {f,time,expired}=inspectLink(parts,now)
 if(expired)throw Error('Expired')
 const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(parts[1]),additionalData:metadata(f,time)},await keyFor(decode(parts[2])),decode(parts[5]))
 return JSON.parse(new TextDecoder().decode(data))
}
function smsLink(url,apple){
 return 'sms:'+(apple?'&':'?')+'body='+encodeURIComponent('I sent you a flower. Open it before it fades.\n'+url)
}
async function share(url,text){
 if(navigator.share)try{await navigator.share({text,url});return}catch(e){if(e.name==='AbortError')return}
 await copy(text+' '+url)
}
async function copy(s){
 try{await navigator.clipboard.writeText(s);say('Copied. Paste it into a message.')}catch{prompt('Copy this message',s)}
}
id('send').onclick=async()=>{
 const b=id('send');b.disabled=true;b.textContent='Creating link…'
 try{
 const {from,to,dear,msg,hand,f}=S
 start=Date.now()
 outgoing=await pack({from,to,dear,msg,hand,date:today()},f,start)
 go('sent')
 }catch{say('Could not create the link. Please try again.');b.disabled=false;b.textContent='Try again'}
}
ENTER.sent=()=>{
 flower(id('sentst'),S.f,0)
 id('peek').href=smsLink(outgoing,/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1))
 id('share').hidden=!navigator.share
 id('sentp').textContent='Choose '+B()+' in Messages, then tap Send. Anyone with the link can read it. The flower fades after five hours.'
}
id('share').onclick=()=>share(outgoing,'I sent you a flower. Open it before it fades.')
id('copy').onclick=()=>copy(outgoing)
const historyKey='received-stamps-v1'
function stamps(){try{return JSON.parse(localStorage.getItem(historyKey)||'[]').filter(x=>Number.isInteger(x.f)&&x.f>=1&&x.f<=100)}catch{return []}}
ENTER.flowers=()=>{
 const list=stamps()
 id('mfp').textContent=list.length?'Stamps you’ve received in this browser.':'Flowers you open here will appear in this album.'
 id('mf').innerHTML=list.map(x=>'<div>'+thumb(x.f,true)+esc(NAMES[x.f-1])+'<br><small>'+esc(new Date(x.time).toLocaleDateString())+'</small></div>').join('')
 id('reset').hidden=!list.length
}
id('reset').onclick=()=>{if(confirm('Clear received stamps on this browser?')){localStorage.removeItem(historyKey);ENTER.flowers()}}
ENTER.died=()=>{flower(id('dst'),S.f,4);id('dp').textContent='Five hours have passed. The letter faded with the flower.'}
id('again').onclick=()=>share(home,'I missed your flower. Send me another?')
async function receive(){
 const b=id('open');b.disabled=true
 try{
 const info=inspectLink(incoming,Date.now())
 if(S.now!=='text')return
 S.f=info.f;start=info.time
 if(info.expired)return go('died')
 const note=await unpack(incoming,Date.now())
 for(const k of ['from','to','msg','dear','date'])S[k]=String(note[k]||'')
 S.hand=!!note.hand;S.at=info.age/3600000
 if(Date.now()-start>=maxAge)return go('died')
 go('envelope')
 }catch{b.hidden=false;b.disabled=false;id('problem').textContent='Couldn’t open this letter. Make sure you have the entire link.'}
}
function saveStamp(){
 if(demo)return
 const list=stamps()
 if(!list.some(x=>x.id===incoming[1])){
 try{localStorage.setItem(historyKey,JSON.stringify([{f:S.f,time:Date.now(),id:incoming[1]},...list]));say('Stamp saved to My flowers')}catch{say('This browser could not save the stamp')}
 }
}
function tickTime(){
 if(!start)return
 const h=Math.max(0,(Date.now()-start)/3600000)
 if(S.now==='envelope'&&!id('openl').disabled){
 if(h>=5)return go('died')
 id('left').textContent=hm(5-h)+' left to open · Drag to turn over'
 }
 if(S.now==='sent'){
 flower(id('sentst'),S.f,look(h))
 if(h>=5){id('sentp').textContent='This link has expired.';id('share').hidden=id('copy').hidden=id('peek').hidden=true}
 }
}
setInterval(tickTime,1000);document.addEventListener('visibilitychange',tickTime)
id('open').onclick=receive
addEventListener('hashchange',()=>location.reload())
if(demo){
 start=Date.now()
 Object.assign(S,{f:11,from:'Mia',to:'Kyla',dear:'Kyla',msg:'I saw these on my walk and thought of you.\n\nCoffee on Sunday?',at:0})
 go('envelope',false)
}else if(incoming){go('text',false);receive()}
else{grid();loop.classList.add('spill');lay(true);setTimeout(()=>loop.classList.remove('spill'),2200);wake();if(location.hash==='#grid')mode('grid');else if(location.hash==='#flowers')go('flowers',false)}
startPaper()
}
