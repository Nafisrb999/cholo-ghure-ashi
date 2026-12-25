// Small mesh builder for everything that was added for Bangladesh: bicycle, vehicles, plants, houses.
// A vertex is ten numbers, like all others of this game: place, direction, then colour and what it is made of (M). x right, y forward, z up, metres.
import {cross,nrm,sub,add,mul} from './world.js';
export const M={matte:0,paint:1,metal:2,rubber:3,glass:4,lamp:5,leaf:6,team:7,sign:8,skin:9};
const {sin,cos,PI,min,max,abs}=Math;
export class Geo{
  constructor(){this.v=[];this.i=[];this.n=0;this.T=null}
  // everything built inside f is moved: turned about z by h, scaled by k, then put at p
  at(p,h,k,f){const T=this.T,c=cos(h),s=sin(h);this.T={p:q=>{const r=[p[0]+k*(q[0]*c-q[1]*s),p[1]+k*(q[0]*s+q[1]*c),p[2]+k*q[2]];return T?T.p(r):r},n:q=>{const r=[q[0]*c-q[1]*s,q[0]*s+q[1]*c,q[2]];return T?T.n(r):r}};f(this);this.T=T;return this}
  vert(p,n,c,m){if(this.T){p=this.T.p(p);n=this.T.n(n)}this.v.push(...p,...n,c[0],c[1],c[2],m);return this.n++}
  quad(a,b,c,d){this.i.push(a,b,c,a,c,d)}
  // a flat piece with four corners
  sheet(a,b,c,d,col,m=0,n=nrm(cross(sub(b,a),sub(d,a)))){this.quad(...[a,b,c,d].map(p=>this.vert(p,n,col,m)))}
  tri(a,b,c,col,m=0,n=nrm(cross(sub(b,a),sub(c,a)))){this.i.push(...[a,b,c].map(p=>this.vert(p,n,col,m)))}
  // a picture from signs.png: x, y, w, h in shares of it. corners: upper left, upper right, lower right, lower left as one reads it
  pic(q,[x,y,w,h]){const n=nrm(cross(sub(q[3],q[0]),sub(q[1],q[0]))),t=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];this.quad(...q.map((p,i)=>this.vert(p,n,[t[i][0],t[i][1],0],M.sign)))}
  box(c,h,col,m=0){for(let a=0;a<3;a++)for(const s of[-1,1]){const u=(a+1)%3,v=(a+2)%3,n=[0,0,0];n[a]=s;this.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>{const p=c.slice();p[a]+=s*h[a];p[u]+=x*h[u];p[v]+=y*h[v];return this.vert(p,n,col,m)}))}return this}
  // a round bar along points. r: one radius, or one for each point
  tube(P,r,col,m=0,n=8,cap=true){const R=i=>Array.isArray(r)?r[i]:r;let U=null;const rings=P.map((p,i)=>{const d=nrm(sub(P[min(i+1,P.length-1)],P[max(0,i-1)]));let u=U?sub(U,mul(d,U[0]*d[0]+U[1]*d[1]+U[2]*d[2])):cross(d,abs(d[2])>.8?[1,0,0]:[0,0,1]);u=U=nrm(u);const w=cross(d,u),a=this.n;for(let k=0;k<=n;k++){const t=k/n*2*PI,e=add(mul(u,cos(t)),mul(w,sin(t)));this.vert(add(p,mul(e,R(i))),e,typeof col==='function'?col(i):col,m)}return{a,d}});
    for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++)this.quad(rings[j].a+k,rings[j].a+k+1,rings[j+1].a+k+1,rings[j+1].a+k);
    if(cap)for(const[j,s]of[[0,-1],[P.length-1,1]]){if(R(j)<.004)continue;const e=mul(rings[j].d,s),c=typeof col==='function'?col(j):col,o=this.vert(P[j],e,c,m),b=this.n;for(let k=0;k<=n;k++){const t=k/n*2*PI,d=rings[j].d;let u=cross(d,abs(d[2])>.8?[1,0,0]:[0,0,1]);u=nrm(u);const w=cross(d,u);this.vert(add(P[j],add(mul(u,cos(t)*R(j)),mul(w,sin(t)*R(j)))),e,c,m)}for(let k=0;k<n;k++)this.i.push(o,b+k,b+k+1)}return this}
  // turned on a lathe round the upright through c. L: [radius, height]...
  lathe(c,L,col,m=0,n=16){const a=this.n;L.forEach(([r,z],i)=>{const p=L[max(0,i-1)],q=L[min(L.length-1,i+1)],d=[q[1]-p[1],p[0]-q[0]],l=Math.hypot(...d)||1;for(let k=0;k<=n;k++){const t=k/n*2*PI;this.vert([c[0]+cos(t)*r,c[1]+sin(t)*r,c[2]+z],[cos(t)*d[0]/l,sin(t)*d[0]/l,d[1]/l],typeof col==='function'?col(i):col,m)}});for(let j=0;j<L.length-1;j++)for(let k=0;k<n;k++){const b=a+j*(n+1)+k;this.quad(b,b+1,b+n+2,b+n+1)}return this}
  // a ring that stands upright and turns about x: a tyre, a rim
  ring(c,R,r,col,m=0,n=32,k=8,flat=1){const a=this.n;for(let i=0;i<=n;i++){const t=i/n*2*PI;for(let j=0;j<=k;j++){const q=j/k*2*PI,e=[sin(q),cos(t)*cos(q),sin(t)*cos(q)];this.vert([c[0]+sin(q)*r*flat,c[1]+cos(t)*(R+cos(q)*r),c[2]+sin(t)*(R+cos(q)*r)],e,col,m)}}for(let i=0;i<n;i++)for(let j=0;j<k;j++){const b=a+i*(k+1)+j;this.quad(b,b+1,b+k+2,b+k+1)}return this}
  // a disc across x
  disc(c,r,w,col,m=0,n=18){this.tube([[c[0]-w,c[1],c[2]],[c[0]+w,c[1],c[2]]],r,col,m,n);return this}
  egg(c,e,col,m=0,n=10,k=7){const a=this.n;for(let j=0;j<=k;j++){const f=j/k*PI;for(let i=0;i<=n;i++){const t=i/n*2*PI,d=[sin(f)*cos(t),sin(f)*sin(t),cos(f)];this.vert([c[0]+d[0]*e[0],c[1]+d[1]*e[1],c[2]+d[2]*e[2]],nrm([d[0]/e[0],d[1]/e[1],d[2]/e[2]]),col,m)}}for(let j=0;j<k;j++)for(let i=0;i<n;i++){const b=a+j*(n+1)+i;this.quad(b,b+1,b+n+2,b+n+1)}return this}
  done(){return{v:new Float32Array(this.v),i:new Uint32Array(this.i)}}
}
// the same row of numbers every time: what is built looks alike in every ride
export const dice=(n=1)=>()=>{n=(n*48271+11)%2147483647;return n/2147483647};
