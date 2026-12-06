// Ray tracing: ray-vs-segment reflection and ray-vs-circle checks.
export const W=960,H=540;
const BORDER=[[0,0,W,0],[W,0,W,H],[W,H,0,H],[0,H,0,0]];
export const spos=(s,t)=>{const k=Math.sin(s.sp*t+(s.ph||0));return[s.x+(s.ax||0)*k,s.y+(s.ay||0)*k]};
// All reflective segments at time t: border, bumpers (some spin), player mirrors.
export function segs(L,t,M){
  const o=BORDER.map(w=>w.slice());
  for(const [x1,y1,x2,y2,sp] of L.bumpers){
    const cx=(x1+x2)/2,cy=(y1+y2)/2,hx=(x2-x1)/2,hy=(y2-y1)/2,a=(sp||0)*t,c=Math.cos(a),s=Math.sin(a);
    const rx=hx*c-hy*s,ry=hx*s+hy*c;o.push([cx-rx,cy-ry,cx+rx,cy+ry]);
  }
  for(const m of M)o.push([m.x-40*Math.cos(m.a),m.y-40*Math.sin(m.a),m.x+40*Math.cos(m.a),m.y+40*Math.sin(m.a)]);
  return o;
}
function circ(px,py,dx,dy,max,cx,cy,r){
  const tp=(cx-px)*dx+(cy-py)*dy,qx=px+dx*tp-cx,qy=py+dy*tp-cy,d2=qx*qx+qy*qy;
  if(d2>=r*r||tp<0)return null;const t0=tp-Math.sqrt(r*r-d2);return t0>max?null:Math.max(t0,0);
}
export function trace(L,t,M){
  const S=segs(L,t,M),sh=L.shoals.map(s=>spos(s,t));
  let [px,py]=L.emit,dx=Math.cos(L.dir),dy=Math.sin(L.dir),b=0;
  const r={pts:[[px,py]],anodes:new Set(),buoys:[],cells:new Set()};
  for(let guard=0;guard<12;guard++){
    let best=1e4,bs=null;
    for(const s of S){
      const ex=s[2]-s[0],ey=s[3]-s[1],den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue;
      const tt=((s[0]-px)*ey-(s[1]-py)*ex)/den,u=((s[0]-px)*dy-(s[1]-py)*dx)/den;
      if(tt>1e-3&&u>=0&&u<=1&&tt<best){best=tt;bs=s}
    }
    let end=best,stop=false;
    sh.forEach((p,i)=>{const h=circ(px,py,dx,dy,end,p[0],p[1],L.shoals[i].r);if(h!==null){end=h;stop=true}}); // shoals absorb the beam
    L.anodes.forEach((a,i)=>{if(circ(px,py,dx,dy,end,a.x,a.y,a.r)!==null)r.anodes.add(i)});
    L.cells.forEach((q,i)=>{if(circ(px,py,dx,dy,end,q[0],q[1],12)!==null)r.cells.add(i)});
    if(b>0){const ev=[];L.buoys.forEach((q,i)=>{const h=circ(px,py,dx,dy,end,q[0],q[1],14);if(h!==null)ev.push([h,i])});
      ev.sort((a,c)=>a[0]-c[0]).forEach(e=>r.buoys.push(e[1]))} // buoys count only after a rebound
    px+=dx*end;py+=dy*end;r.pts.push([px,py]);
    if(stop||!bs||b>=8)break;
    const ex=bs[2]-bs[0],ey=bs[3]-bs[1],l=Math.hypot(ex,ey),nx=-ey/l,ny=ex/l,k=2*(dx*nx+dy*ny);
    dx-=k*nx;dy-=k*ny;b++;
  }
  return r;
}
