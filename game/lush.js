// The dry golden hills turned into wet green ones: changes to the shaders of the still world, put in after a road's own (main.js, dress).
export function lush(name,s){const swap=(a,b)=>{if(!s.includes(a))throw new Error('lush: not in the shaders: '+a);s=s.replace(a,()=>b)},hill=name!=='coast';
  // ground: 3 was dead grass and is a lawn now, 1 was stony soil: red earth in the hills, sand by the sea
  if(name!=='forest'){swap('return textureSampleGrad(tG,sW,uv,l,ga,gb).rgb;}',`var c=textureSampleGrad(tG,sW,uv,l,ga,gb).rgb;let m=dot(c,vec3f(.2126,.7152,.0722));if(l==3){c=m*vec3f(.66,1.13,.30)*.92;}else if(l==1){c=m*${hill?'vec3f(1.42,.86,.52)':'vec3f(1.22,1.03,.74)*1.22'};}else if(l==5){c=mix(c,m*${hill?'vec3f(1.36,.90,.60)':'vec3f(1.18,1.02,.78)'},.7);}return c;}`);
    swap('alb=mix(vec3f(lum3(alb))*vec3f(1.06,1.,.88),alb,.28);','alb=mix(vec3f(lum3(alb))*vec3f(1.06,1.,.88),alb,.88);');
    swap('alb=mix(alb,vec3f(.318,.232,.112)*(.42+1.15*tu)','alb=mix(alb,vec3f(.125,.200,.052)*(.42+1.15*tu)')}
  // blades of grass
  swap('let N=normalize(mix(normalize(o.n),vec3f(0.,0.,1.),max(ff*.6,nf*.45)))','{let l=lum3(alb);let dry=smoothstep(.70,.86,vn2(o.w.xy*.33+51.))*.55;alb=mix(mix(l*vec3f(.60,1.16,.26),l*vec3f(.98,1.12,.34),vn2(o.w.xy*.21+9.)),alb,dry)*.86;}let N=normalize(mix(normalize(o.n),vec3f(0.,0.,1.),max(ff*.6,nf*.45)))');
  // leaves
  swap('return a*mix(vec3f(1.),mix(vec3f(.80,.86,.98),vec3f(1.24,1.12,.92),k),lf);}','a*=mix(vec3f(1.),mix(vec3f(.80,.86,.98),vec3f(1.24,1.12,.92),k),lf);let gl=lum3(a)*mix(vec3f(.52,1.20,.30),vec3f(.86,1.14,.34),fract(b*3.7))*1.18;return mix(a,gl,lf*.86);}');
  // the hills behind: forest in every fold, grass on the ridges
  swap(' let lb=mix(mix(vec3f(.046,.052,.026)',' {let l=lum3(alb);alb=mix(l*mix(vec3f(.58,1.10,.30),vec3f(.88,1.12,.40),n2),alb,.14)*.88;}\n let lb=mix(vec3f(.82,1.22,.72),vec3f(.62,1.30,.62),n1)*mix(mix(vec3f(.046,.052,.026)');
  swap('var veg=smoothstep(.66,.84,grow+',`var veg=smoothstep(${hill?'.40,.62':'.52,.72'},grow+`);
  // out of the valleys of the hills rises mist, thick enough that the sea far below lies under clouds
  if(name==='canyon')swap('let k=1.-exp(-e);var hz','let k=1.-exp(-e-smoothstep(-14.,-95.,P.z-F.cam.z)*smoothstep(110.,620.,d)*(.25+1.5*smoothstep(.34,.66,fb2(P.xy*.0031+vec2f(F.t.x*.004,3.)))));var hz');
  if(name==='forest')swap('let alb=t*(.80+.35*b);let sh','let alb=mix(t,vec3f(lum3(t))*vec3f(1.18,1.10,.94),.72)*mix(vec3f(1.25),vec3f(.95,1.18,.72),.6*smoothstep(.45,.75,vn2(o.w.xy*3.+o.w.z*.7)))*(.85+.4*b);let sh');
  return s}
