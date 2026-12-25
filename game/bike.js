// The bicycle: its parts, how it leans and skids, and how somebody sits on it. It takes the place of the longboard: the ride itself (game.js) is as it was.
// The bicycle's own frame: x right, y forward, z up, the road at z 0, its middle under the cranks.
import {clamp,mix,sst,nrm,sub,add,mul,dot,cross} from './world.js';
import {rotv,xf,qm,arc,about} from './motion.js';
import {Geo,M} from './geo.js';
const {sin,cos,abs,min,max,sqrt,atan2,PI}=Math;
const spin=(a,g)=>{const s=sin(g/2);return[cos(g/2),a[0]*s,a[1]*s,a[2]*s]},len=a=>Math.hypot(a[0],a[1],a[2]),part=(e,n)=>{const k=dot(e,n);return nrm(sub(e,mul(n,k)))};
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
const turnBy=(p,r,y)=>qm(spin(Z,y),qm(spin(Y,r),spin(X,p)));
const hinged=(a,g,b,h)=>{a=nrm(a);b=nrm(b);const q=arc(a,b),c=part(rotv(q,g),b),e=part(h,b);return qm(spin(b,atan2(dot(cross(c,e),b),dot(c,e))),q)};
// ---------- measures
const R=.345,REAR=[0,-.47,R],FRONT=[0,.66,R],BB=[0,-.04,.31],CRANK=.172,CROWN=[0,.475,.69],STEER=nrm(sub(CROWN,FRONT)),BAR=[0,.44,.90],GRIP=[.325,.405,.935],PEDAL=.135,SEAT=[0,-.232,.888];
const DECK=.26;   // how high the plate hangs that stands for the bicycle in the soft shade on the road
const BLACK=[.018,.018,.020],GREY=[.42,.43,.45],TEAM=[1,1,1];
export function parts(){
  const frame=new Geo(),fork=new Geo(),wheel=new Geo(),crank=new Geo(),pedal=new Geo();
  {const g=frame,ht=[0,.41,.812],hb=[0,.468,.703],st=[0,-.178,.665],T=M.team;
    g.tube([hb,ht],.030,TEAM,T,14);g.tube([[0,.452,.715],[0,.25,.545],BB],[.030,.031,.029],TEAM,T,14);g.tube([[0,.425,.79],[0,.12,.735],st],[.023,.020,.018],TEAM,T,12);g.tube([BB,st,[0,-.196,.715]],[.021,.019,.019],TEAM,T,12);
    g.disc([0,BB[1],BB[2]],.032,.044,BLACK,M.paint);
    for(const s of[-1,1]){g.tube([[s*.030,-.075,.312],[s*.058,-.25,.325],[s*.066,REAR[1],R]],[.013,.011,.010],TEAM,T,8);g.tube([[s*.016,-.172,.645],[s*.050,-.30,.51],[s*.066,REAR[1],R]],[.010,.009,.009],TEAM,T,8)}
    g.tube([[0,-.188,.69],[0,-.250,.850]],.0145,BLACK,M.metal,12);
    // the saddle: long nose, wide back
    {const L=[[.035,.010,.020],[0,.017,.026],[-.06,.022,.030],[-.13,.036,.034],[-.19,.066,.038],[-.235,.074,.038],[-.262,.055,.030]],a=g.n,n=12;L.forEach(([y,w,h])=>{for(let k=0;k<=n;k++){const t=k/n*2*PI,x=cos(t)*w,z=sin(t)*h*(sin(t)<0?.75:.5);g.vert([x,SEAT[1]+.115+y,SEAT[2]-.012+z],nrm([cos(t)/w,0,sin(t)/h]),BLACK,M.rubber)}});for(let j=0;j<L.length-1;j++)for(let k=0;k<n;k++){const b=a+j*(n+1)+k;g.quad(b,b+1,b+n+2,b+n+1)}}
    // chain and rear cogs on the right
    for(const o of[.088,-.088])g.tube([[.052,BB[1],BB[2]+o],[.052,REAR[1],R+o*.42]],.0045,[.20,.19,.17],M.metal,4);for(let i=0;i<5;i++)g.disc([.040+i*.0045,REAR[1],R],.050-i*.0065,.0012,[.13,.13,.13],M.metal,18);
    g.tube([[.056,REAR[1]+.01,R-.04],[.062,REAR[1]+.045,R-.095],[.056,REAR[1]+.03,R-.15]],[.012,.010,.012],BLACK,M.paint,8);
    // bottle, bell-red lamp under the saddle
    g.tube([[0,.045,.455],[0,.185,.575]],[.034,.034],[.70,.10,.05],M.paint,12);g.box([0,-.248,.775],[.016,.012,.022],[1.4,.05,.03],M.lamp)}
  {const g=fork,T=M.team;g.tube([add(CROWN,mul(STEER,-.005)),add(CROWN,mul(STEER,.02))],.032,BLACK,M.paint,14);
    const up=add(CROWN,mul(STEER,.135));g.tube([add(CROWN,mul(STEER,.12)),add(CROWN,mul(STEER,.225))],.021,BLACK,M.paint,12);g.tube([add(CROWN,mul(STEER,.195)),BAR],[.018,.020],BLACK,M.paint,10);
    for(const s of[-1,1]){const o=[s*.064,0,0],c=add(CROWN,o),a=add(FRONT,o),mid=add(mul(c,.48),mul(a,.52));g.tube([c,mid],.0165,GREY,M.metal,12);g.tube([add(mul(c,.58),mul(a,.42)),a],[.023,.019],TEAM,T,12);g.tube([add(CROWN,[0,0,.004]),c],.024,BLACK,M.paint,10)}
    g.tube([add(FRONT,[-.07,0,0]),add(FRONT,[.07,0,0])],.009,GREY,M.metal,8);
    const B=s=>[[0,BAR[1],BAR[2]],[s*.06,BAR[1],BAR[2]],[s*.13,BAR[1]-.004,BAR[2]+.030],[s*.22,BAR[1]-.018,BAR[2]+.036],[s*.385,BAR[1]-.045,BAR[2]+.034]];for(const s of[-1,1]){g.tube(B(s),.0125,BLACK,M.metal,10);g.tube([[s*.262,GRIP[1]+.0135,GRIP[2]],[s*.388,GRIP[1]-.010,GRIP[2]]],.0175,s<0?[.05,.05,.05]:[.05,.05,.05],M.rubber,12);
      g.tube([[s*.235,GRIP[1]+.02,GRIP[2]-.004],[s*.250,GRIP[1]+.055,GRIP[2]-.020],[s*.325,GRIP[1]+.062,GRIP[2]-.030]],.0055,GREY,M.metal,6);g.tube([[s*.225,GRIP[1]+.03,GRIP[2]],[s*.10,GRIP[1]+.13,GRIP[2]-.05],[s*.035,.50,.76]],.0032,BLACK,M.rubber,5)}
    // a round bell, as every bicycle here has one, and a front lamp
    g.lathe([-.165,BAR[1]-.008,BAR[2]+.050],[[.026,0],[.027,.008],[.022,.018],[.012,.024],[0,.026]],[.78,.77,.74],M.metal,14);g.tube([[0,BAR[1]+.030,BAR[2]-.012],[0,BAR[1]+.078,BAR[2]-.012]],[.021,.026],BLACK,M.paint,12);g.disc([0,0,0],.0001,.0001,BLACK,0,3)}
  {const g=wheel;g.ring([0,0,0],R-.028,.028,[.020,.020,.021],M.rubber,48,10,.95);
    // knobs on the tread
    for(let i=0;i<54;i++){const a=i/54*2*PI,c=cos(a),s=sin(a);for(const x of i%2?[-.016,.016]:[0]){const r=R-.001-abs(x)*.25,w=.0045,t=[0,-s,c],o=[0,c,s],p=add(mul(o,r),[x,0,0]);const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>add(add(p,[u*.007,0,0]),mul(t,v*w)));g.sheet(...q,[.03,.03,.03],M.rubber,o)}}
    g.ring([0,0,0],R-.066,.0125,BLACK,M.paint,48,8,.95);g.ring([0,0,0],R-.066,.0131,TEAM,M.team,48,4,.55);
    g.tube([[-.055,0,0],[-.030,0,0],[-.026,0,0],[.026,0,0],[.030,0,0],[.055,0,0]],[.014,.026,.016,.016,.026,.014],BLACK,M.metal,14);
    for(let i=0;i<20;i++){const a=i/20*2*PI,b=a+(i%4<2?.42:-.42),x=i%2?.028:-.028;g.tube([[x,cos(b)*.022,sin(b)*.022],[x*.2,cos(a)*(R-.074),sin(a)*(R-.074)]],.0013,[.62,.62,.62],M.metal,3,false)}
    g.ring([-.040,0,0],.082,.0075,[.55,.55,.55],M.metal,30,4,.14);for(let i=0;i<5;i++){const a=i/5*2*PI;g.tube([[-.040,cos(a)*.015,sin(a)*.015],[-.040,cos(a+.4)*.078,sin(a+.4)*.078]],.003,[.5,.5,.5],M.metal,4,false)}
    g.ring([0,0,0],.012,.004,GREY,M.metal,8,4)}
  // the cranks stand upright here, the right one up
  {const g=crank;for(const s of[-1,1]){g.tube([[s*.062,0,0],[s*.078,0,s*CRANK*.5],[s*.090,0,s*CRANK]],[.017,.011,.013],[.10,.10,.11],M.metal,10);g.tube([[s*.088,0,s*CRANK],[s*(PEDAL+.045),0,s*CRANK]],.005,GREY,M.metal,6)}
    g.ring([.052,0,0],.082,.0068,[.12,.12,.12],M.metal,36,4,.35);for(let i=0;i<4;i++){const a=i/4*2*PI+.4;g.tube([[.054,cos(a)*.014,sin(a)*.014],[.053,cos(a)*.078,sin(a)*.078]],.008,[.10,.10,.11],M.paint,6)}}
  {const g=pedal;for(const y of[-.045,.045])g.box([0,y,0],[.046,.005,.009],BLACK,M.paint);for(const x of[-.046,.046])g.box([x,0,0],[.005,.045,.009],BLACK,M.paint);g.box([0,0,0],[.046,.011,.008],BLACK,M.paint);for(const y of[-.045,.045])g.box([0,y*1.13,0],[.028,.001,.007],[1.1,.42,.04],M.lamp)}
  return[frame,fork,wheel,wheel,crank,pedal,pedal].map(g=>g.done())}
export const KINDS=7,SPIN=[2,3];   // SPIN: the wheels. how they turn is left out of the blur, or at speed they would smear away
// ---------- how it is ridden
const ease=(x,to,k,dt)=>x+(to-x)*(1-Math.exp(-k*dt)),wrap=a=>a-2*PI*Math.round(a/2/PI);
class State{constructor(){this.t=null;this.crank=PI/2;this.roll=0;this.s=0;this.up=0;this.d=0;this.side=1;this.steer=0;this.lean=0;this.out=0;this.pump=0}
  // v: a rider as the ride shows him. everything follows from it and is only smoothed here
  to(v,k){const jump=this.t===null||v.t<this.t||v.t-this.t>.3,dt=jump?0:v.t-this.t;this.t=v.t;const d=clamp(v.depth||0,0,1),sd=v.side||1;if(jump){this.up=v.up??0;this.d=d;this.side=sd;this.lean=v.lean||0;this.s=v.s;this.out=d;this.steer=0}
    const go=clamp(v.s-this.s,-1,3);this.s=v.s;if(!v.fall)this.roll+=go/R;this.roll%=2*PI*64;
    this.up=ease(this.up,v.up??0,14,dt);this.d=ease(this.d,d,18,dt);if(d>.02)this.side=ease(this.side,sd,14,dt);else if(this.d<.05)this.side=sd;this.lean=ease(this.lean,v.lean||0,16,dt);this.out=ease(this.out,sst(.35,.9,d),8,dt);
    this.steer=ease(this.steer,clamp(-(v.lean||0)*.10-(this.d*this.side)*.55,-.7,.7),12,dt);
    // he pedals when he sits up and rolls slowly enough for it. else the cranks stand level, the outer foot down in a skid
    const work=this.up*(1-this.d)*sst(25,17,v.v||0)*(v.fall?0:1);this.pump=ease(this.pump,work,5,dt);if(this.pump>.04)this.crank=wrap(this.crank+dt*8.6*this.pump);if(this.pump<.5){const rest=this.d>.25?(this.side>0?PI*.02:PI*.98):PI/2,a=[rest,rest-(this.d>.25?0:PI)].map(r=>wrap(r-this.crank)).reduce((a,b)=>abs(b)<abs(a)?b:a);this.crank=wrap(this.crank+a*(1-Math.exp(-7*(1-this.pump*2)*dt)))}return this}}
// the frame of the bicycle in the rider's own frame: it leans about the line on which its tyres stand, and in a skid it turns across the road
const lie=S=>{const lean=S.lean*1.05+S.d*S.side*.52,yaw=S.d*S.side*.82;const q=qm(spin(Z,-yaw),spin(Y,lean)),c=rotv(spin(Z,-yaw),[0,.12*S.d,0]);return{q,p:[-c[0]*.4,.05*S.d,0]}};
export class Rider{
  constructor(fig,names,J){this.f=fig;this.J=J;this.S=[new State(),new State()];const b=n=>names.indexOf(n);this.foot=['l','r'].map(k=>[b('foot_'+k),b('ball_'+k)]);this.fing=['l','r'].map(k=>['index','middle','ring','pinky'].map(f=>[1,2,3].map(i=>b(`${f}_0${i}_${k}`))));this.thumb=['l','r'].map(k=>[1,2,3].map(i=>b(`thumb_0${i}_${k}`)));this.wheels=['wheel_fl','wheel_fr','wheel_bl','wheel_br'].map(b);this.deck=b('deck');this.names=names;this.last=[null,null];this.away=[null,null]}
  // all bones of a rider on his bicycle, in his own frame
  pose(v,which){const f=this.f,Q=f.Q,S=this.S[which].to(v,which),L=v.life||{},B=lie(S);this.B=B;for(const q of Q)q.set([0,0,0,1,0,0,0]);   // at rest he faces the other way: turned round
    const u=S.up,d=S.d,sd=S.side,ph=S.crank,l=L.body||[0,0,0],h=L.head||[0,0,0],w=L.d||[0,0,0],push=S.pump*sin(ph),
      hip=[.010*push+.35*clamp(w[0],-.08,.08)-.05*d*sd,mix(-.335,-.262,u)-.05*d+.4*clamp(w[1],-.06,.06),mix(1.030,1.030,u)-.02*d+.35*clamp(w[2],-.09,.06)],
      p0=mix(-.62,-.40,u)-.05*d,p3=mix(-1.24,-.80,u)+.16*d+.30*clamp(l[0],-.3,.3),roll=-.22*S.lean-.30*d*sd+.35*clamp(l[1],-.3,.3)-.03*push,yaw=-.10*S.steer+.16*d*-sd+.25*clamp(l[2],-.4,.4);
    const at=f.back.map(([b,j])=>xf(Q[b],j)),W=[0,.35,.72,1].map(k=>turnBy(mix(p0,p3,k),mix(roll*.25,roll,k),mix(yaw*.2,yaw,k))),to=[hip];for(let i=1;i<4;i++)to[i]=add(to[i-1],rotv(W[i-1],sub(at[i],at[i-1])));
    const go=(i,x)=>add(to[i],rotv(W[i],sub(x,at[i])));
    // legs: hips, pedals, knees
    const leg=f.legs.map(g=>({S:xf(Q[g.th],g.S),E:xf(Q[g.th],g.E),W:xf(Q[g.ft],g.W),K:xf(Q[g.ca],g.E),F:xf(Q[g.ca],g.W)}));
    f.legs.forEach((g,j)=>{const x=j?1:-1,a=ph+(j?0:PI),out=(x===Math.sign(sd))?S.out:0,ped=[x*PEDAL,BB[1]+sin(a)*CRANK,BB[2]+cos(a)*CRANK],hipj=go(0,leg[j].S),tilt=mix(-.10-.22*cos(a-.6)*S.pump,-.06,1-S.pump)-.05,
        sole=[leg[j].W[0],leg[j].W[1]+.125,-.016],free=[x*.40,.42,.30+.06*sin(v.t*3.1)];
      const RF=qm(spin(Z,-x*.07-x*.35*out),spin(X,mix(tilt,.30,out))),foot=[0,1,2].map(i=>mix(ped[i]+(i===2?.012:0),free[i],out)),W1=add(foot,rotv(RF,sub(leg[j].W,sole)));
      const v0=sub(W1,hipj),l0=len(v0),D=clamp(l0,.30,g.A+g.B-.004),n=mul(v0,1/l0),W2=add(hipj,mul(n,D)),c=clamp((g.A*g.A+D*D-g.B*g.B)/(2*g.A*D),-1,1),k=part([x*mix(.16,.30,out)+x*.10*(1-u),1,.35],n),E1=add(hipj,add(mul(n,g.A*c),mul(k,g.A*sqrt(1-c*c)))),h1=cross(n,k);
      about(Q[g.th],hinged(sub(leg[j].E,leg[j].S),X,sub(E1,hipj),h1),leg[j].S,hipj);about(Q[g.ca],hinged(sub(leg[j].F,leg[j].K),X,sub(W2,E1),h1),leg[j].K,E1);for(const b of this.foot[j])about(Q[b],RF,leg[j].W,W2)});
    // back, neck, head, shoulders
    const N=xf(Q[f.neck],f.J.neck_01),H=xf(Q[f.head],f.J.head),cs=f.arms.map(a=>xf(Q[a.cl],a.C)),N1=go(3,N),look=mix(.16,.03,u)+.35*clamp(h[0],-.3,.3),Rn=turnBy(mix(p3,look,.55),roll*.5,h[2]*.5),H1=add(N1,rotv(Rn,sub(H,N)));
    about(Q[f.root],W[0],at[0],to[0]);f.back.forEach(([b],i)=>about(Q[b],W[i],at[i],to[i]));const C1=cs.map(c=>go(3,c));for(const b of f.upper){const s=f.sideOf[b];about(Q[b],W[3],cs[s],C1[s])}about(Q[f.neck],Rn,N,N1);about(Q[f.head],turnBy(look,-.45*(S.lean+.5*d*sd)+.3*h[1],h[2]),H,H1);
    // hands on the bar, wherever it is turned to
    const T=spin(STEER,S.steer),turn=p=>add(CROWN,rotv(T,sub(p,CROWN)));
    f.arms.forEach((a,i)=>{const x=i?1:-1,g=turn([x*GRIP[0],GRIP[1],GRIP[2]]),al=rotv(T,nrm([-x*.10,.90,mix(-.42,-.30,u)])),r=hinged(a.along,a.palm,al,rotv(T,[0,-.35,-1])),k=this.k??=[0,1].map(j=>{const A=f.arms[j],m=f.skel.J[this.fing[j][1][0]];return add(add(mul(A.W,.14),mul(m,.86)),mul(A.palm,.030))}),wt=sub(g,rotv(r,sub(k[i],a.W)));
      f.reach(Q,a,wt,r,x*mix(.75,.45,u));
      const ax=nrm(rotv(r,cross(a.along,a.palm))),bend=(l,A)=>l.forEach((b,j)=>{const o=xf(Q[b],f.skel.J[b]),q=spin(ax,A[j]);for(const c of l.slice(j))about(Q[c],q,o,o)});this.fing[i].forEach((l,n)=>bend(l,n?[1.05,1.25,.75]:[.62,.85,.5]));bend(this.thumb[i],[.55,.35,.3])});
    // what stands for the board: a plate, and wheels where the tyres stand
    Q[this.deck].set([1,0,0,0,0,0,DECK]);const J=f.skel.J;this.wheels.forEach((b,i)=>{const x=i&1?.03:-.03,p=i<2?FRONT:REAR,c=J[b];Q[b].set([1,0,0,0,x-c[0],p[1]-c[1],.036-c[2]])});
    for(let b=0;b<Q.length;b++)about(Q[b],B.q,[0,0,0],B.p);return Q}
  // the parts of one bicycle in the world: for each its place and its turn (w x y z). m: the rider's frame there. land: how high the ground is at a place
  place(v,which,m,land){const S=this.S[which],ax=[0,1,2].map(j=>nrm([m[j*4],m[j*4+1],m[j*4+2]])),k=len([m[4],m[5],m[6]]),O=quat(ax),B=v.fall?this.fallen(v,which,m,O,k,land):(()=>{this.away[which]=null;const b=lie(S);return{p:add([m[12],m[13],m[14]],mul(rotv(O,b.p),k)),q:qm(O,b.q)}})();
    const T=spin(STEER,S.steer),P=(p,q)=>[...add(B.p,mul(rotv(B.q,p),k)),k,...qm(B.q,q)],I=[1,0,0,0],st=(p,q)=>P(add(CROWN,rotv(T,sub(p,CROWN))),qm(T,q)),w=spin(X,-S.roll),c=spin(X,-S.crank),ped=a=>[0,BB[1]+sin(a)*CRANK,BB[2]+cos(a)*CRANK],r=ped(S.crank),l=ped(S.crank+PI),lock=S.d>.5||v.fall?spin(X,-(S.held??=S.roll)):(S.held=undefined,w);
    return[P([0,0,0],I),st([0,0,0],I),st(FRONT,w),P(REAR,lock),P(BB,c),P([-PEDAL,l[1],l[2]],spin(X,-.12)),P([PEDAL,r[1],r[2]],spin(X,-.12))]}
  // thrown down it slides on along the road by itself, turning, and comes to lie on its side
  fallen(v,which,m,O,k,land){let a=this.away[which];const f=v.fall,t=v.t;if(!a||a.f!==f){const b=lie(this.S[which]);a=this.away[which]={f,t,p:add([m[12],m[13],m[14]],mul(rotv(O,b.p),k)),q:qm(O,b.q),v:mul(f.v,.80),h:0,w:(this.S[which].side||1)*2.6,r:0,z:0};const c=f.car;if(c)a.v=add(mul(f.v,-.12),mul(c,.55));else if(f.out)a.v=add(a.v,mul(f.out,1.2));a.v[2]=0;a.s=Math.sign(this.S[which].lean||f.out?.[0]||1)||1;a.z0=a.p[2]}
    let dt=clamp(t-a.t,0,.1);a.t=t;const sp=len(a.v),stop=max(0,sp-(3.2+sp*.12)*dt);if(sp>.01)a.v=mul(a.v,stop/sp);a.p[0]+=a.v[0]*dt;a.p[1]+=a.v[1]*dt;const g=land?.(a.p[0],a.p[1],a.p[2]+.6)??a.p[2];a.p[2]=g>a.p[2]?g:max(g,a.p[2]-(a.fz=(a.fz||0)+9.8*dt)*dt);if(a.p[2]<=g+.001)a.fz=0;a.h+=a.w*min(1,stop/8)*dt;a.r=ease(a.r,1,4.2,dt);
    return{p:add(a.p,[0,0,.05*a.r]),q:qm(spin(Z,a.h),qm(a.q,spin(Y,a.s*1.36*sst(0,1,a.r))))}}
}
const quat=([a,b,c])=>{const t=a[0]+b[1]+c[2];let q;if(t>0){const s=sqrt(t+1)*2;q=[s/4,(b[2]-c[1])/s,(c[0]-a[2])/s,(a[1]-b[0])/s]}else if(a[0]>b[1]&&a[0]>c[2]){const s=sqrt(1+a[0]-b[1]-c[2])*2;q=[(b[2]-c[1])/s,s/4,(b[0]+a[1])/s,(c[0]+a[2])/s]}else if(b[1]>c[2]){const s=sqrt(1+b[1]-a[0]-c[2])*2;q=[(c[0]-a[2])/s,(b[0]+a[1])/s,s/4,(c[1]+b[2])/s]}else{const s=sqrt(1+c[2]-a[0]-b[1])*2;q=[(a[1]-b[0])/s,(c[0]+a[2])/s,(c[1]+b[2])/s,s/4]}return q};
