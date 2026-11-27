const $=s=>document.querySelector(s);
// v = value in centavos
const BILLS=[
 {v:2000,c:'#ee9a45',d:'#5c2c05',w:'DALAWAMPUNG PISO',f:'New Generation paper note',on:false},
 {v:5000,c:'#e8706d',d:'#4d0d10',w:'LIMAMPUNG PISO',f:'Visayan leopard cat · Taal Lake',on:true},
 {v:10000,c:'#ab94d6',d:'#2c1656',w:'SANDAANG PISO',f:'Palawan peacock-pheasant · Mayon',on:true},
 {v:20000,c:'#7fbf83',d:'#0f3d1d',w:'DALAWANDAANG PISO',f:'New Generation paper note',on:false},
 {v:50000,c:'#f2cc4c',d:'#4d3700',w:'LIMANDAANG PISO',f:'Visayan spotted deer',on:true},
 {v:100000,c:'#7bb8e6',d:'#08315a',w:'SANLIBONG PISO',f:'Philippine eagle · Sampaguita',on:false}];
const COINS=[
 {v:25,h:'SENTIMO',cls:'small',on:false},
 {v:100,h:'RIZAL',cls:'small',on:true},
 {v:500,h:'BONIFACIO',cls:'nona',on:true},
 {v:1000,h:'MABINI',cls:'',on:true},
 {v:2000,h:'QUEZON',cls:'bi',on:true}];
BILLS.forEach(m=>{m.k='b';m.id='b'+m.v});COINS.forEach(m=>{m.k='c';m.id='c'+m.v});
const ALL=[...COINS,...BILLS];
const peso=v=>'₱'+(v/100).toLocaleString('en-PH',{minimumFractionDigits:v%100?2:0});
const label=m=>(m.v<100?m.v+'¢':peso(m.v))+(m.v===2000?(m.k==='b'?' bill':' coin'):'');
function art(m){
 if(m.k==='c')return `<div class="coin ${m.cls}" role="img" aria-label="${label(m)} play coin"><div><i>PILIPINAS</i><b>${m.v<100?m.v:m.v/100}</b><i>${m.v<100?'SENTIMO':'PISO<br>'+m.h}</i></div></div>`;
 const n=m.v/100,id='w'+m.v;
 return `<div class="bill" style="--c:${m.c};--d:${m.d}" role="img" aria-label="${peso(m.v)} play bill"><svg viewBox="0 0 160 68" preserveAspectRatio="none"><defs><pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4 4 0 8 4 4 8Z" fill="none" stroke="${m.d}" stroke-width=".8"/><circle cx="4" cy="4" r="1" fill="#fff"/></pattern></defs><rect y="14" width="30" height="38" fill="url(#${id})" opacity=".55"/><g transform="translate(74 38)" fill="#fff" opacity=".4">${[0,45,90,135,180,225,270,315].map(a=>`<ellipse cy="-14" rx="6" ry="13" transform="rotate(${a})"/>`).join('')}<circle r="6"/></g></svg><span class="r">REPUBLIKA NG PILIPINAS</span><span class="n">${n}</span><span class="f">${m.f}</span><span class="w">${m.w}</span><span class="s">₱${n}</span><span class="p">PLAY MONEY</span></div>`;
}
const S={type:'both',mode:'shuffle',count:1,speed:1,who:'',sound:true,log:[]};
try{const d=JSON.parse(localStorage.getItem('pamasko')||'null');if(d){S.log=d.log||[];S.sound=d.sound!==false}}catch(e){}
const save=()=>{try{localStorage.setItem('pamasko',JSON.stringify({log:S.log,sound:S.sound}))}catch(e){}};
const pool=()=>ALL.filter(m=>m.on&&(S.type==='both'||(S.type==='coins')===(m.k==='c')));
const rnd=n=>{const a=new Uint32Array(1),lim=4294967296-4294967296%n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
const pick=()=>{const p=pool();return p[rnd(p.length)]};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

function render(){
 for(const[g,k]of[['#type','t'],['#mode','m'],['#speed','s'],['#who','w']])
  document.querySelectorAll(g+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[k])===String(S[{t:'type',m:'mode',s:'speed',w:'who'}[k]])));
 $('#speed').hidden=S.mode!=='dash';
 $('#chips').innerHTML=ALL.filter(m=>S.type==='both'||(S.type==='coins')===(m.k==='c')).map(m=>`<button data-id="${m.id}" aria-pressed="${m.on}">${label(m)}</button>`).join('');
 $('#count').textContent=S.count;
 const p=pool().map(m=>m.v);
 $('#range').textContent=p.length?`Possible: ${peso(Math.min(...p)*S.count)} to ${peso(Math.max(...p)*S.count)}`:'';
 $('#play').disabled=!p.length;$('#warn').hidden=!!p.length;
 $('#log').innerHTML=S.log.length?S.log.map(g=>`<li><span>${esc(g.name)}</span><b>${peso(g.v)}</b></li>`).join(''):'<li class="fine">Saved gifts will show here.</li>';
 $('#sum').textContent=peso(S.log.reduce((a,g)=>a+g.v,0));
 $('#mute').setAttribute('aria-pressed',S.sound);$('#mute').textContent=S.sound?'Sound on':'Sound off';
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const on=(sel,fn)=>$(sel).addEventListener('click',e=>{const b=e.target.closest('button');if(b){fn(b);render()}});
on('#type',b=>{S.type=b.dataset.t;S.who=''});
on('#mode',b=>S.mode=b.dataset.m);
on('#speed',b=>S.speed=+b.dataset.s);
on('#who',b=>{S.who=b.dataset.w;S.type=S.who==='carol'?'coins':'bills';
 const set={carol:['c100','c500','c1000','c2000'],inaanak:['b5000','b10000','b50000'],family:['b10000','b20000','b50000','b100000']}[S.who];
 ALL.forEach(m=>{if((m.k==='c')===(S.who==='carol'))m.on=set.includes(m.id)});S.count=S.who==='carol'?3:1});
on('#chips',b=>{const m=ALL.find(x=>x.id===b.dataset.id);m.on=!m.on;S.who=''});
$('#minus').onclick=()=>{S.count=Math.max(1,S.count-1);render()};
$('#plus').onclick=()=>{S.count=Math.min(5,S.count+1);render()};
$('#mute').onclick=()=>{S.sound=!S.sound;save();render()};
let armed=0;
$('#clear').onclick=e=>{const b=e.target;if(!armed){b.textContent='Tap again to clear';armed=setTimeout(()=>{armed=0;b.textContent='Clear list'},3000);return}clearTimeout(armed);armed=0;b.textContent='Clear list';S.log=[];save();render()};

let ac;
function beep(f,d=.09,t=0){if(!S.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.15,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}}

const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=$('#fx'),cx=cv.getContext('2d');let bits=[],fxOn=false;
function confetti(n=170){if(calm)return;cv.width=innerWidth;cv.height=innerHeight;
 for(let i=0;i<n;i++){const side=i%2;bits.push({x:side?cv.width:0,y:cv.height*.75,vx:(side?-1:1)*(2+Math.random()*9),vy:-(7+Math.random()*13),r:Math.random()*6,vr:Math.random()*.4-.2,w:5+Math.random()*7,c:['#ffc83d','#d93a3f','#7bb8e6','#7fbf83','#fff6e4'][i%5]})}
 if(!fxOn){fxOn=true;requestAnimationFrame(drawFx)}}
function drawFx(){cx.clearRect(0,0,cv.width,cv.height);
 bits=bits.filter(b=>b.y<cv.height+20);
 for(const b of bits){b.vy+=.32;b.vx*=.985;b.vy=Math.min(b.vy,5);b.x+=b.vx;b.y+=b.vy;b.r+=b.vr;cx.save();cx.translate(b.x,b.y);cx.rotate(b.r);cx.fillStyle=b.c;cx.fillRect(-b.w/2,-3,b.w,6);cx.restore()}
 if(bits.length)requestAnimationFrame(drawFx);else fxOn=false}

const scene=$('#scene');let timers=[],raf=0;
const later=(f,ms)=>timers.push(setTimeout(f,ms));
function stop(){timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf)}
function close(){stop();bits=[];$('#stage').hidden=true;$('main').inert=false;$('#play').focus()}
$('#close').onclick=close;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#stage').hidden)close()});
function start(){if(!pool().length)return;stop();$('#stage').hidden=false;$('main').inert=true;scene.innerHTML='';GAMES[S.mode]()}
$('#play').onclick=start;
const draw=()=>Array.from({length:S.count},pick);

function result(got){
 stop();const total=got.reduce((a,m)=>a+m.v,0);
 scene.innerHTML=`<p class="say">Maligayang Pasko!</p><div class="win">${got.map((m,i)=>`<div style="animation-delay:${i*.12}s">${art(m)}</div>`).join('')}</div><p class="amt" aria-live="polite">${peso(total)}</p>
 <input id="name" maxlength="30" placeholder="Name (optional)" aria-label="Recipient name"><div class="acts"><button id="keep" aria-pressed="true">Save to gift list</button><button id="again">Play again</button></div>`;
 [523,659,784,1047].forEach((f,i)=>beep(f,.25,i*.1));confetti();
 $('#again').onclick=start;
 $('#keep').onclick=()=>{S.log.push({name:$('#name').value.trim()||'Gift '+(S.log.length+1),v:total});save();render();close()};
}

const GAMES={
 shuffle(){
  scene.innerHTML='<p class="say" id="say">Shuffling…</p><div class="cards" id="cards"></div>';
  let spots=Array.from({length:9},(_,i)=>[(i%3)*104,Math.floor(i/3)*140-40+40]);
  const n=9,need=S.count,got=[];let ready=false;
  const els=spots.map(()=>{const b=document.createElement('button');b.className='env';b.textContent='★';b.setAttribute('aria-label','Envelope');$('#cards').append(b);return b});
  $('#cards').style.height='408px';
  const place=p=>els.forEach((e,i)=>e.style.transform=`translate(${p[i][0]}px,${p[i][1]}px)`);
  place(spots);
  for(let r=1;r<=9;r++)later(()=>{place(r%3?shuf([...spots]):spots.map(()=>[104,140]));beep(300+r*40,.05)},r*270);
  later(()=>{place(spots);ready=true;$('#say').textContent=need>1?`Pick ${need} envelopes`:'Pick one envelope'},2700);
  els.forEach(e=>e.onclick=()=>{if(!ready||got.length>=need)return;e.disabled=true;e.style.opacity=.35;got.push(pick());beep(700);
   if(got.length===need){ready=false;later(()=>result(got),400)}else $('#say').textContent=`Pick ${need-got.length} more`});
 },
 egg(){
  const cracks=['M100 40 88 70 108 86 94 108','M94 108 66 118 54 142 34 136M108 86 134 96 142 120','M94 108 112 132 98 158 118 184M134 96 164 130 150 150 174 160','M66 118 74 160 50 178M88 70 58 82 46 108'];
  scene.innerHTML=`<p class="say" id="say">Tap the egg to break it!</p><button id="egg" aria-label="Tap the egg"><svg viewBox="0 0 200 250"><path d="M100 10C52 10 18 96 18 150c0 58 36 90 82 90s82-32 82-90C182 96 148 10 100 10Z" fill="#fff1d2" stroke="#ffc83d" stroke-width="5"/><path d="M30 178l23-18 23 18 24-18 24 18 23-18 23 18" fill="none" stroke="#d93a3f" stroke-width="8"/><path id="crack" fill="none" stroke="#5a3b1c" stroke-width="4" stroke-linejoin="round"/></svg></button>`;
  let hits=0;const egg=$('#egg');
  egg.onclick=()=>{if(hits>=5)return;hits++;beep(180+hits*60);egg.classList.remove('hit');void egg.offsetWidth;egg.classList.add('hit');
   $('#crack').setAttribute('d',cracks.slice(0,hits).join(''));
   $('#say').textContent=hits<5?`${5-hits} more tap${hits<4?'s':''}!`:'Boom!';
   if(hits===5){confetti(60);later(()=>result(draw()),450)}};
 },
 confetti(){
  scene.innerHTML='<p class="say">May surprise ka!</p><button class="gift" id="gift">Tap to pop</button>';
  $('#gift').onclick=e=>{e.target.disabled=true;confetti(240);let i=0;
   const roll=()=>{const m=pick();scene.innerHTML=`<p class="say">Ano kaya?</p><div class="win">${art(m)}</div>`;beep(400+i*25,.05);if(++i<16)later(roll,60+i*9);else later(()=>result(draw()),300)};roll()};
 },
 dash(){
  const got=[],p=pool(),need=S.count;
  scene.innerHTML=`<div class="hud" id="hud" aria-live="polite">Catch ${need}!</div>`;
  let bag=[];const nextM=()=>{if(!bag.length)bag=shuf([...p]);return bag.pop()};
  const W=()=>scene.clientWidth,H=()=>scene.clientHeight;
  function launch(o){o.m=nextM();o.el.innerHTML=art(o.m);o.el.setAttribute('aria-label','Catch '+label(o.m));
   const dir=Math.random()<.5?1:-1,sp=(calm?110:330+Math.random()*260)*S.speed;
   o.w=o.el.offsetWidth;o.h=o.el.offsetHeight;o.x=dir>0?-o.w-Math.random()*W()*.6:W()+Math.random()*W()*.6;
   o.y=60+Math.random()*Math.max(40,H()-o.h-70);o.vx=dir*sp;o.vy=(Math.random()-.5)*sp*.5;o.a=Math.random()*30-15}
  const items=Array.from({length:Math.max(7,Math.min(11,p.length*2))},()=>{const el=document.createElement('button');el.className='fly';scene.append(el);const o={el};launch(o);
   const grab=()=>{if(got.length>=need)return;got.push(o.m);beep(880);
    $('#hud').textContent=`Caught ${got.length} of ${need}: ${peso(got.reduce((a,m)=>a+m.v,0))}`;
    if(got.length===need)result(got);else launch(o)};
   el.addEventListener('pointerdown',e=>{e.preventDefault();grab()});
   el.addEventListener('click',e=>{if(e.detail===0)grab()});return o});
  let last=performance.now();
  (function tick(t){const dt=Math.min(.04,Math.max(0,(t-last)/1000));last=t;
   for(const o of items){o.x+=o.vx*dt;o.y+=o.vy*dt;
    if(o.y<50||o.y>H()-o.h){o.vy*=-1;o.y=Math.max(50,Math.min(H()-o.h,o.y))}
    if((o.vx>0&&o.x>W())||(o.vx<0&&o.x<-o.w))launch(o);
    o.el.style.transform=`translate(${o.x}px,${o.y}px) rotate(${o.a}deg)`}
   raf=requestAnimationFrame(tick)})(last);
 }
};
render();
