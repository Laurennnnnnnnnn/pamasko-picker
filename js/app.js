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
const S={type:'both',mode:'shuffle',count:1,speed:1,who:'',sound:true,log:[],cats:[]};
try{const d=JSON.parse(localStorage.getItem('pamasko')||'null');if(d){S.log=d.log||[];S.sound=d.sound!==false;S.cats=(Array.isArray(d.cats)?d.cats:[]).filter(c=>c&&c.id&&c.name&&Array.isArray(c.set))}}catch(e){}
const save=()=>{try{localStorage.setItem('pamasko',JSON.stringify({log:S.log,sound:S.sound,cats:S.cats}))}catch(e){}};
const pool=()=>ALL.filter(m=>m.on&&(S.type==='both'||(S.type==='coins')===(m.k==='c')));
const rnd=n=>{const a=new Uint32Array(1),lim=4294967296-4294967296%n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
const pick=()=>{const p=pool();return p[rnd(p.length)]};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

const kind={coins:'Coins',bills:'Bills',both:'Coins + bills'};
function render(){
 document.querySelectorAll('#who [data-custom]').forEach(b=>b.remove());
 $('#who').insertAdjacentHTML('beforeend',S.cats.map(c=>`<button data-custom data-w="${esc(c.id)}">${esc(c.name)}<small>${kind[c.type]||''}</small></button>`).join(''));
 $('#delcat').hidden=!S.cats.some(c=>c.id===S.who);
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
on('#who',b=>{disarm();$('#catmsg').textContent='';
 const c=S.cats.find(x=>x.id===b.dataset.w);
 $('#catname').value=c?c.name:'';
 if(c){S.who=c.id;S.type=c.type;S.count=c.count;ALL.forEach(m=>{if(c.type==='both'||(c.type==='coins')===(m.k==='c'))m.on=c.set.includes(m.id)});return}
 S.who=b.dataset.w;S.type=S.who==='carol'?'coins':'bills';
 const set={carol:['c100','c500','c1000','c2000'],inaanak:['b5000','b10000','b50000'],family:['b10000','b20000','b50000','b100000']}[S.who];
 ALL.forEach(m=>{if((m.k==='c')===(S.who==='carol'))m.on=set.includes(m.id)});S.count=S.who==='carol'?3:1});
$('#catform').addEventListener('submit',e=>{e.preventDefault();
 const name=$('#catname').value.trim(),say=t=>$('#catmsg').textContent=t,set=pool().map(m=>m.id);
 if(!name)return say('Type a category name first.');
 if(['carolers','inaanak','kamag-anak'].includes(name.toLowerCase()))return say('That name is already used. Try another one.');
 if(!set.length)return say('Turn on at least one amount first.');
 let c=S.cats.find(x=>x.name.toLowerCase()===name.toLowerCase());const old=!!c;
 if(!c){c={id:'u'+Date.now()};S.cats.push(c)}
 Object.assign(c,{name,type:S.type,count:S.count,set});S.who=c.id;save();render();say((old?'Updated: ':'Saved: ')+name)});
let delArmed=0;
function disarm(){clearTimeout(delArmed);delArmed=0;$('#delcat').textContent='Delete this category'}
$('#delcat').onclick=()=>{if(!delArmed){$('#delcat').textContent='Tap again to delete';delArmed=setTimeout(disarm,3000);return}
 disarm();S.cats=S.cats.filter(c=>c.id!==S.who);S.who='';$('#catname').value='';$('#catmsg').textContent='Category deleted.';save();render()};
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
function start(){if(!pool().length)return;stop();$('#stage').hidden=false;$('main').inert=true;scene.innerHTML='';$('#stage').classList.toggle('dashing',S.mode==='dash');GAMES[S.mode]()}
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
// decorations
const HUES=['#ff5a5f','#ffc83d','#5ad17a','#5ab8ff','#ff8ad8'];
const starPts=(cx,cy,R,r)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,d=i%2?r:R;return (cx+d*Math.cos(a)).toFixed(1)+','+(cy+d*Math.sin(a)).toFixed(1)}).join(' ');
function parol(c1,c2,w,drop){
 const tail=x=>`<g stroke-width="1.6" fill="none"><path d="M${x} ${drop+44}q-5 9 0 18" stroke="${c1}"/><path d="M${x} ${drop+44}v21" stroke="#fff6e4"/><path d="M${x} ${drop+44}q5 9 0 18" stroke="${c2}"/></g>`;
 return `<svg width="${w}" viewBox="0 0 60 ${drop+68}" style="animation-delay:-${drop/9}s"><path d="M30 0V${drop+4}" stroke="#b6cbe0"/>${tail(13)}${tail(47)}<circle cx="30" cy="${drop+28}" r="24" fill="none" stroke="${c2}" stroke-width="2.5"/><polygon points="${starPts(30,drop+28,26,11)}" fill="${c1}" stroke="#fff6e4" stroke-width="1.5"/><polygon points="${starPts(30,drop+28,13,6)}" fill="${c2}"/><circle cx="30" cy="${drop+28}" r="4" fill="#fff6e4"/></svg>`;
}
document.querySelectorAll('.lights').forEach(el=>el.innerHTML=Array.from({length:18},(_,i)=>`<i style="--b:${HUES[i%5]};margin-top:${(Math.abs(Math.sin(i*Math.PI/6))*9).toFixed(1)}px;animation-delay:-${(i%4)*.35}s"></i>`).join(''));
document.querySelectorAll('.flags').forEach(el=>el.innerHTML=`<svg viewBox="0 0 400 36" preserveAspectRatio="none"><path d="M0 2Q200 26 400 2" fill="none" stroke="#fff6e4"/>${Array.from({length:20},(_,i)=>{const x=i*20+2,y=t=>(2+48*t*(1-t)).toFixed(1);return `<path d="M${x} ${y(x/400)}L${x+16} ${y((x+16)/400)}L${x+8} ${+y((x+8)/400)+18}Z" fill="${HUES[i%5]}"/>`}).join('')}</svg>`);
document.querySelectorAll('.hang').forEach(el=>el.innerHTML=[['#ffc83d','#d93a3f',44,6],['#ff5a5f','#5ad17a',34,0],['#5ab8ff','#ffc83d',38,10],['#5ad17a','#ff8ad8',34,0],['#ff8ad8','#5ab8ff',44,6]].map(p=>parol(...p)).join(''));

function village(){
 const dot=(x,y,i,r=2.6)=>`<circle class="tw" cx="${x}" cy="${y}" r="${r}" fill="${HUES[i%5]}" style="animation-delay:-${(i%4)*.3}s"/>`;
 // house with capiz windows
 const capiz=(x,y)=>`<rect x="${x}" y="${y}" width="30" height="28" fill="#ffe3a1" stroke="#5a3b1c" stroke-width="2.5"/><path d="M${x+7.5} ${y}v28M${x+15} ${y}v28M${x+22.5} ${y}v28M${x} ${y+7}h30M${x} ${y+14}h30M${x} ${y+21}h30" stroke="#b9813c"/>`;
 const house=`<path d="M8 82 60 44 112 82Z" fill="#8c5d2c"/><rect x="18" y="82" width="84" height="46" fill="#b9813c"/>${capiz(25,90)}${capiz(65,90)}<path d="M24 128v14M96 128v14M60 128v14" stroke="#8c5d2c" stroke-width="5"/>${Array.from({length:11},(_,i)=>dot(14+i*9.2,84,i)).join('')}`;
 // belen
 const belen=`<polygon class="tw" points="${starPts(200,24,15,6)}" fill="#ffc83d"/><path d="M200 40v14" stroke="#ffc83d" stroke-dasharray="2 3"/><path d="M142 86 200 54 258 86" fill="none" stroke="#c8934f" stroke-width="9" stroke-linecap="round"/><path d="M152 84v58M248 84v58" stroke="#8c5d2c" stroke-width="6"/><circle cx="175" cy="103" r="8" fill="#e8b48a"/><path d="M175 110c-13 2-17 20-18 32h34c-1-12-4-30-16-32Z" fill="#4f7fd0"/><path d="M166 104c0-15 18-15 18 0" fill="none" stroke="#fff6e4" stroke-width="4"/><circle cx="226" cy="98" r="8" fill="#d9a074"/><path d="M226 106c-11 1-14 18-15 36h30c-1-18-4-35-15-36Z" fill="#8e6bb5"/><path d="M243 90v52" stroke="#e8c27a" stroke-width="3"/><path d="M187 128h28l-5 12h-18Z" fill="#a86f33"/><path d="M189 140l-4 6M213 140l4 6" stroke="#8c5d2c" stroke-width="3"/><ellipse cx="201" cy="126" rx="12" ry="5" fill="#fff6e4"/><circle cx="192" cy="123" r="4.5" fill="#e8b48a"/><path d="M185 131l-5-5M201 133v-3M217 131l5-5M193 134l-2-4M209 134l2-4" stroke="#ffc83d" stroke-width="2"/>`;
 const tree=`<rect x="333" y="130" width="12" height="14" fill="#8c5d2c"/><path d="M339 42 315 78h12l-22 28h13l-24 28h90l-24-28h13l-22-28h12Z" fill="#2f8a57"/><polygon class="tw" points="${starPts(339,38,11,4.5)}" fill="#ffc83d"/>${[[339,62],[328,76],[350,76],[336,92],[354,98],[320,102],[343,112],[308,126],[328,122],[360,122],[374,128]].map((p,i)=>dot(p[0],p[1],i,3.4)).join('')}<path d="M305 132h18v12h-18zM362 134h16v10h-16z" fill="#d93a3f"/><path d="M314 132v12M370 134v10" stroke="#ffc83d" stroke-width="3"/>`;
 const sky=[[20,18],[96,28],[130,12],[280,20],[300,48],[385,14],[262,40],[48,32]].map(([x,y],i)=>`<circle class="tw" cx="${x}" cy="${y}" r="1.6" fill="#fff6e4" style="animation-delay:-${i*.2}s"/>`).join('');
 return `<svg viewBox="0 0 400 156">${sky}<path d="M0 146Q100 134 200 143T400 142V156H0Z" fill="#1f4d3a"/>${house}${belen}${tree}</svg>`;
}
$('.village').innerHTML=village();

// tap a parol: spin, glow, sparkles and a chime
function sparkle(x,y){
 for(let i=0;i<14;i++){const s=document.createElement('i'),a=i/14*Math.PI*2,d=38+Math.random()*42;s.className='spark';s.style.cssText=`left:${x-7}px;top:${y-7}px;--b:${HUES[i%5]}`;document.body.append(s);
  s.animate([{transform:'translate(0,0) scale(.4)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(1.3) rotate(120deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.2}px,${Math.sin(a)*d*1.2+22}px) scale(0)`,opacity:0}],{duration:800,easing:'ease-out',fill:'forwards'}).onfinish=()=>s.remove()}
}
const busy=new WeakSet();
document.addEventListener('click',e=>{
 const p=e.target.closest('.hang svg,.parol');if(!p||busy.has(p))return;busy.add(p);
 const glow=n=>`drop-shadow(0 0 ${n}px #ffe27a)`;
 [988,1319,1568].forEach((f,i)=>beep(f,.3,i*.08));
 if(!calm){const r=p.getBoundingClientRect(),star=p.querySelector('polygon')||p;const c=p.classList.contains('parol')?r:star.getBoundingClientRect();sparkle(c.left+c.width/2,c.top+c.height/2)}
 const frames=calm?[{filter:glow(2)},{filter:glow(14)},{filter:glow(2)}]:[
  {transform:'rotate(0deg) rotateY(0deg) scale(1)',filter:glow(2)},
  {transform:'rotate(22deg) rotateY(360deg) scale(1.35)',filter:glow(16),offset:.35},
  {transform:'rotate(-16deg) rotateY(720deg) scale(1.2)',filter:glow(12),offset:.6},
  {transform:'rotate(8deg) rotateY(720deg) scale(1.05)',filter:glow(8),offset:.8},
  {transform:'rotate(0deg) rotateY(720deg) scale(1)',filter:glow(2)}];
 p.animate(frames,{duration:1100,easing:'ease-in-out'}).onfinish=()=>busy.delete(p);
});
render();
