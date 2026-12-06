import{W,H,trace,segs,spos}from'./physics.js';import{LEVELS}from'./levels.js';
const C=document.getElementById('c'),X=C.getContext('2d'),D=Math.PI/180;C.width=W;C.height=H;
let S,scene='menu',mute=false,au,last=0,best={};
try{best=JSON.parse(localStorage.getItem('fs')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('fs',JSON.stringify(best))}catch(e){}};
const open=i=>i==0||best[i-1]>0;
function beep(f,d=.12,ty='sine'){if(mute)return;try{au=au||new AudioContext();const o=au.createOscillator(),g=au.createGain();o.type=ty;o.frequency.value=f;g.gain.value=.05;g.gain.exponentialRampToValueAtTime(1e-4,au.currentTime+d);o.connect(g);g.connect(au.destination);o.start();o.stop(au.currentTime+d)}catch(e){}}
function start(i){const L=LEVELS[i];S={i,L,m:L.mirrors.map(q=>({x:q.x,y:q.y,a:q.a*D})),charge:L.charge,moves:L.moves,heat:L.anodes.map(()=>0),peak:0,next:0,t:0,beam:false,sel:0,prev:0,cells:new Set(),hit:null};scene='play'}
function end(w){scene=w?'win':'fail';S.beam=false;if(w){S.stars=1+(S.charge>S.L.charge*.4)+(S.peak<60);best[S.i]=Math.max(best[S.i]||0,S.stars);save();beep(880,.5)}else beep(120,.6,'sawtooth')}
function rot(d,fine){if(S.moves<=0||scene!=='play')return;S.m[S.sel].a+=d*(fine?5:15)*D;S.moves--;S.charge-=1;beep(300,.05)}
function update(dt){
  S.t+=dt;const L=S.L;S.hit=(S.beam||S.prev>0)?trace(L,S.t,S.m):null;if(S.prev>0)S.prev-=dt;
  L.anodes.forEach((a,i)=>{let h=S.heat[i];
    if(S.beam&&S.hit.anodes.has(i))h+=L.heatRate*(a.pulse?1+Math.max(0,Math.sin(S.t*2.5))*1.2:1)*dt;else h-=8*dt;
    S.heat[i]=Math.max(0,h);S.peak=Math.max(S.peak,S.heat[i]);if(S.heat[i]>=100&&scene==='play'){S.crack=i;end(false)}});
  if(S.beam&&scene==='play'){S.charge-=L.drain*dt;
    for(const b of S.hit.buoys)if(b===S.next){S.next++;beep(520+S.next*90,.3)}
    for(const c of S.hit.cells)if(!S.cells.has(c)){S.cells.add(c);S.charge=Math.min(L.charge,S.charge+15);beep(900,.15)}
    if(S.next>=L.buoys.length)end(true);else if(S.charge<=0)end(false)}
}
const ln=(a,b,c,w)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke()};
const bar=(x,y,w,v,c)=>{X.fillStyle='#222';X.fillRect(x,y,w,9);X.fillStyle=c;X.fillRect(x,y,w*Math.max(0,Math.min(1,v)),9)};
const txt=(s,x,y,sz=16,c='#e8d9b0',al='left')=>{X.font=sz+'px monospace';X.fillStyle=c;X.textAlign=al;X.fillText(s,x,y)};
function draw(){
  X.globalCompositeOperation='source-over';X.fillStyle='#0a0e14';X.fillRect(0,0,W,H);
  if(scene==='menu')return menu();
  const L=S.L;
  segs(L,S.t,S.m).forEach((s,i)=>{const nb=L.bumpers.length,mi=i-4-nb;
    ln([s[0],s[1]],[s[2],s[3]],i<4?'#7a5c2a':mi<0?'#b8602e':(mi===S.sel?'#9ff':'#4cc'),i<4?3:mi<0?5:6)});
  X.fillStyle='#fff';X.beginPath();X.arc(L.emit[0],L.emit[1],9,0,7);X.fill();
  L.cells.forEach((q,i)=>{if(!S.cells.has(i)){X.fillStyle='#fd4';X.beginPath();X.arc(q[0],q[1],8,0,7);X.fill()}});
  L.anodes.forEach((a,i)=>{const h=S.heat[i]/100,sh=h>.75?Math.sin(S.t*60)*3:0;
    X.fillStyle=`hsl(${40-40*h},90%,${25+35*h}%)`;X.shadowColor=`hsl(${30-30*h},100%,50%)`;X.shadowBlur=8+30*h;
    X.fillRect(a.x-a.r*.6+sh,a.y-a.r,a.r*1.2,a.r*2);X.shadowBlur=0});
  L.shoals.forEach(s=>{const p=spos(s,S.t);X.fillStyle='rgba(40,200,190,.35)';X.beginPath();
    X.ellipse(p[0],p[1],s.r,s.r*.7+Math.sin(S.t*4)*2,0,0,7);X.fill()});
  L.buoys.forEach((q,i)=>{X.strokeStyle=i<S.next?'#4f6':'#586';X.lineWidth=3;X.shadowColor='#4f6';X.shadowBlur=i<S.next?20:0;
    X.beginPath();X.arc(q[0],q[1],14,0,7);X.stroke();X.shadowBlur=0;txt(i+1,q[0],q[1]+5,14,i<S.next?'#4f6':'#9a9','center')});
  if(S.hit){X.globalCompositeOperation='lighter';
    S.hit.pts.forEach((p,i,a)=>{if(i){X.setLineDash(S.beam?[]:[6,8]);X.shadowColor='#f90';X.shadowBlur=S.beam?18:0;
      ln(a[i-1],p,S.beam?'#ffb347':'#865',S.beam?4:2);if(S.beam&&i<a.length-1){X.fillStyle='#fe9';X.beginPath();X.arc(p[0],p[1],5+Math.random()*4,0,7);X.fill()}}});
    X.setLineDash([]);X.shadowBlur=0;X.globalCompositeOperation='source-over'}
  X.fillStyle='rgba(0,0,0,.12)';for(let y=0;y<H;y+=3)X.fillRect(0,y,W,1);
  txt(`${S.i+1}. ${L.name}`,16,24,18);txt('Charge',16,46,12);bar(70,38,200,S.charge/L.charge,'#fb3');
  txt(`Moves ${S.moves}`,290,46,14);txt('Heat',380,46,12);L.anodes.forEach((a,i)=>bar(420+i*70,38,60,S.heat[i]/100,'#f54'));
  txt(`Next buoy: ${Math.min(S.next+1,L.buoys.length)}/${L.buoys.length}`,W-16,24,14,'#9fa','right');
  txt('A/D rotate (Shift=fine) · Tab/click select · Space beam · R preview · Backspace restart · Esc menu · M mute',W/2,H-10,11,'#876','center');
  if(S.i===0&&scene==='play')txt(L.hint,W/2,H-28,12,'#cdb','center');
  if(scene!=='play'){X.fillStyle='rgba(0,0,0,.7)';X.fillRect(0,0,W,H);const w=scene==='win';
    txt(w?'LANE CHARTED!':(S.crack!==undefined&&S.heat[S.crack]>=100?'ANODE CRACKED':'FILAMENT DEAD'),W/2,230,44,w?'#4f6':'#f54','center');
    if(w)txt('★'.repeat(S.stars)+'☆'.repeat(3-S.stars),W/2,285,40,'#fd4','center');
    txt(w?(S.i<LEVELS.length-1?'Enter / click: next level':'All levels cleared! Enter: menu'):'Enter / click: retry   ·   Esc: menu',W/2,340,18,'#ddd','center')}
}
function menu(){txt('FILAMENT SEXTANT',W/2,120,52,'#ffb347','center');
  txt('Align mirrors. Rebound the tungsten beam onto the buoys. Keep the anodes cool.',W/2,165,16,'#cdb','center');
  txt('Click / tap a level or press 1-4',W/2,200,14,'#9ab','center');
  LEVELS.forEach((L,i)=>{const x=90+i*200,y=270,ok=open(i);X.strokeStyle=ok?'#4cc':'#444';X.lineWidth=2;X.strokeRect(x,y,170,120);
    txt(ok?`Level ${i+1}`:'🔒 Locked',x+85,y+35,18,ok?'#fff':'#777','center');txt(L.name,x+85,y+62,12,'#cdb','center');
    txt('★'.repeat(best[i]||0)+'☆'.repeat(3-(best[i]||0)),x+85,y+100,22,'#fd4','center')})}
function act(){if(scene==='win')S.i<LEVELS.length-1?start(S.i+1):scene='menu';else if(scene==='fail')start(S.i)}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='m')mute=!mute;
  if(scene==='menu'){const n=+e.key;if(n>=1&&n<=4&&open(n-1))start(n-1);if(k==='enter')start(0);return}
  if(k==='escape')scene='menu';
  if(scene!=='play'){if(k==='enter')act();return}
  if(k===' '){S.beam=!S.beam;e.preventDefault()}
  if(k==='tab'){S.sel=(S.sel+1)%S.m.length;e.preventDefault()}
  if(k==='a'||k==='arrowleft')rot(-1,e.shiftKey);if(k==='d'||k==='arrowright')rot(1,e.shiftKey);
  if(k==='r'&&S.charge>2){S.charge-=2;S.prev=1.5}
  if(k==='backspace')start(S.i)});
C.addEventListener('pointerdown',e=>{const r=C.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
  if(scene==='menu'){LEVELS.forEach((L,i)=>{const bx=90+i*200;if(open(i)&&x>bx&&x<bx+170&&y>270&&y<390)start(i)});return}
  if(scene!=='play')return act();
  let bi=-1,bd=45;S.m.forEach((q,i)=>{const d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;bi=i}});
  if(bi>=0)S.sel=bi;else if(y>H-80)S.beam=!S.beam;else rot(x<W/2?-1:1,false)});
(function loop(ts){const dt=Math.min(.05,(ts-last)/1e3||0);last=ts;if(scene==='play')update(dt);draw();requestAnimationFrame(loop)})(0);
