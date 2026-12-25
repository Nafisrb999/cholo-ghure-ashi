// Shaders for what was added: painted metal, rubber, glass, leaves and signs, lit as everything else on the road is. Appended to WORLD (shaders.js).
// a point's four values: colour, and what it is made of (M in geo.js). sd: a number of its own, then what it is: z -1 a part of a bicycle, -2 -3 -4 the first, second, third car, else it stands still
export const PAINT=/*wgsl*/`
@vertex fn vsBikeS(v:VI,i:LI)->@builtin(position) vec4f{return F.sunR*vec4f(i.a.xyz+rq(i.q,(v.p-i.c.xyz)*i.a.w),1.);}
@vertex fn vsVeh(v:VI,@builtin(instance_index) ii:u32)->VO{let i=i32(ii);let a=F.carA[i];let g=F.carC[i].w;var o=fin(carW(a,g,v.p),carW(vec4f(0.,0.,0.,a.w),g,v.n),v.a,vec3f(0.,1.,-2.-f32(i)),vec4f(vec3f(up0()),1.));o.q=F.vpP*vec4f(carW(F.carB[i],g,v.p),1.);return o;}
@fragment fn fsPaint(o:VO)->FO{let gx=dpdx(o.a.xy)*F.cF.w;let gy=dpdy(o.a.xy)*F.cF.w;if(o.sd.z>-.5&&inTheWay(o.w,o.p.xy)){discard;}let V=normalize(F.cam.xyz-o.w);let L=F.sun.xyz;let E=F.sunE.rgb;var N=normalize(o.n);near_(F.brd.x,.5);let kd=i32(o.a.w+.5);let bike=o.sd.z<-.5&&o.sd.z>-1.5;let car=o.sd.z<-1.5;let ci=clamp(i32(-o.sd.z-1.5),0,2);
 var alb=o.a.rgb;var rg=.80;var f0=vec3f(.04);var coat=.35;var emi=vec3f(0.);var tr=0.;let dc=distance(F.cam.xyz,o.w);
 let n1=vn2(o.w.xy*2.7+o.w.z*1.9);let gr=fb2(o.a.xy*0.+o.w.xy*9.+o.w.z*7.3);
 if(kd==1||kd==7){rg=.30;coat=1.;
  if(kd==7){if(bike){alb=mix(vec3f(.012,.150,.062),vec3f(.040,.120,.300),step(.5,o.sd.x));}else if(car){let s=step(1.5,F.carC[ci].r);alb=F.carC[ci].rgb-vec3f(2.*s,0.,0.);}else{alb=mix(vec3f(.35,.05,.03),vec3f(.03,.16,.20),step(.5,fract(o.sd.x*7.1)));}}}
 else if(kd==2){rg=.27;f0=max(alb,vec3f(.05));alb=vec3f(0.);coat=1.;}
 else if(kd==3){rg=.72;}
 else if(kd==4){rg=.07;f0=vec3f(.07);coat=1.;alb=vec3f(.010,.013,.014);}
 else if(kd==5){rg=.25;coat=1.;emi=alb*1.15;alb=min(alb,vec3f(.8));}
 else if(kd==6){if(dot(N,V)<0.){N=-N;}tr=1.;rg=.55;coat=.22;alb*=mix(vec3f(.80,.88,.80),vec3f(1.22,1.10,.92),vn2(o.w.xy*1.7+o.w.z*2.3))*(.80+.40*fract(o.sd.x*5.7));}
 else if(kd==8){alb=textureSampleGrad(tArt,sW,o.a.xy,7,gx,gy).rgb;rg=.42;coat=.8;if(dot(N,V)<0.){N=-N;alb=vec3f(.16,.16,.16);}}
 else if(kd==9){rg=.62;coat=.5;}
 // dust of the road on whatever drives here
 if(car&&kd!=4&&kd!=5){let r=carP(ci,o.w-F.carA[ci].xyz);let k=sat(smoothstep(1.05,.18,r.z)*(.20+.80*gr)*.72);alb=mix(alb,vec3f(.27,.205,.140),k);f0=mix(f0,vec3f(.035),k);rg=mix(rg,.82,k);coat*=1.-.8*k;}
 else if(!bike&&kd==0){alb*=.72+.52*gr;}
 let nl=dot(N,L);var rs=shadowR(o.w,N,o.p.xy).x;if(bike&&kd==2){rs=mix(rs,1.,.25);}
 let sh=shadowW(o.w,N,noiseT(o.p.xy),6,select(1.,o.sd.y,o.sd.z>-.5&&kd!=8))*rs*select(1.,carS(o.w),!car);
 // the soft light: traced along the road for what moves, stored with it for what stands
 var am0=vec3f(0.);if(bike){let k=u32(o.sd.x+.5);am0=mix(lit(k,o.w,N),env(N,0)*clamp(lum3(soft(k,o.w,vec3f(0.,0.,1.)))/up0(),.1,1.2),.35);}else if(car){am0=soft(2u+u32(ci),o.w,N)+vec3f(.10,.085,.065)*up0()*sat(.4-N.z);}else{am0=lift(mix(o.l.rgb,env(N,0)*clamp(lum3(o.l.rgb)/up0(),.42,1.3),.6),o.w);}
 let open=clamp(lum3(am0)/up0(),.12,1.2);let nv=max(dot(N,V),.03);
 var c=(alb/PI*sat(select(nl,nl*.8+.2,tr>.5))+alb*vec3f(1.05,1.18,.50)*tr/PI*(sat(-nl)*.85+.55*pow(sat(dot(-V,L)),5.))+sunSpec(N,V,L,rg,f0)*coat)*E*sh;let am=alb*am0+envR(reflect(-V,N),rg)*envB(f0,rg,nv)*coat*open;c+=am+emi*mix(1.,.45,sh);
 var fo:FO;fo.v=vel(o,1.,shr(am,c)*select(1.,.6,tr>.5));fo.c=vec4f(fog(c,o.w),1.);return fo;}
`;
