import {trace} from './src/physics.js';import {LEVELS} from './src/levels.js';
const R=Math.PI/12;
for(const L of LEVELS){const n=L.mirrors.length,ok=new Set();
 for(let k=0;k<24**n;k++){let q=k;const M=L.mirrors.map(m=>{const a=q%24;q=Math.floor(q/24);return{x:m.x,y:m.y,a:a*R}});
  for(const t of [0,1.2,2.4,3.6])trace(L,t,M).buoys.forEach(i=>ok.add(i));}
 console.log(L.name,'reachable buoys:',[...ok].sort().map(i=>i+1).join(','),'of',L.buoys.length);}
