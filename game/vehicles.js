// What drives on the hill roads and the sea road of Bangladesh. All of them stand in for the old station wagon, so none is longer or wider than it was (4.6 by 1.75 m): that is what the ride reckons with.
// y forward, x right, z up, wheels on z 0. colour TEAM takes the paint that the ride has drawn for this car.
import {Geo,M} from './geo.js';
import {mix} from './world.js';
const {cos,sin,PI}=Math;
const TEAM=[1,1,1],BLACK=[.020,.020,.022],DARK=[.055,.052,.048],CHROME=[.60,.60,.58],WOOD=[.22,.125,.055],GREEN=[.010,.150,.050],YELLOW=[.72,.42,.020],RED=[.50,.030,.022],BLUE=[.020,.095,.32],WHITE=[.62,.60,.55],HEAD=[1.5,1.35,.95],TAIL=[1.3,.05,.03],AMBER=[1.2,.45,.04];
const SKIN=[.20,.105,.060],HAIR=[.012,.010,.009];
const wheel=(g,x,y,r=.32,w=.09,hub=CHROME)=>{g.ring([x,y,r],r-w*.62,w*.62,BLACK,M.rubber,24,8,1.15);g.disc([x,y,r],r-w*1.05,w*.62,hub,M.metal,16);g.disc([x,y,r],r*.24,w*.85,BLACK,M.paint,10)};
const wheels=(g,x,F,B,r,w)=>{for(const s of[-1,1]){wheel(g,s*x,F,r,w);wheel(g,s*x,B,r,w)}};
const lamp=(g,x,y,z,r,c,s=1)=>{g.tube([[x,y-s*.03,z],[x,y+s*.012,z]],r*1.22,CHROME,M.metal,14);g.tube([[x,y,z],[x,y+s*.022,z]],r,c,M.lamp,14)};
// somebody who sits (or stands) there. c: shirt
const body=(g,[x,y,z],c,{stand=0,wheelAt=0,cap=null,arm=0}={})=>{if(stand){for(const s of[-1,1])g.tube([[x+s*.09,y,z],[x+s*.08,y,z+.82]],[.055,.085],[.05,.06,.09],M.skin,7);z+=.80}else{for(const s of[-1,1])g.tube([[x+s*.10,y,z+.08],[x+s*.11,y+.42,z+.10],[x+s*.11,y+.46,z-.32]],[.085,.070,.050],[.06,.065,.09],M.skin,7)}
  g.tube([[x,y,z],[x,y-.02,z+.28],[x,y,z+.46],[x,y+.01,z+.53]],[.145,.155,.175,.07],c,M.skin,9);g.egg([x,y+.025,z+.68],[.080,.098,.118],SKIN,M.skin);g.egg([x,y+.002,z+.725],[.088,.100,.088],cap||HAIR,M.skin,9,6);
  for(const s of[-1,1]){const S=[x+s*.19,y,z+.45];if(wheelAt)g.tube([S,[x+s*.25,y+.17,z+.22],[x+s*.13,wheelAt,z+.34]],[.052,.042,.034],SKIN,M.skin,6);else if(arm)g.tube([S,[x+s*.27,y+.06,z+.60],[x+s*.24,y+.10,z+.76]],[.052,.042,.034],SKIN,M.skin,6);else g.tube([S,[x+s*.24,y+.03,z+.20],[x+s*.12,y+.24,z+.12]],[.052,.042,.034],SKIN,M.skin,6)}};
const SHIRTS=[[.42,.10,.05],[.05,.20,.32],[.50,.46,.38],[.08,.24,.12],[.55,.32,.06],[.30,.06,.18]];
const plate=(g,y,z,s)=>{const w=.25,h=.062;g.pic(s>0?[[w,y,z+h],[-w,y,z+h],[-w,y,z-h],[w,y,z-h]]:[[-w,y,z+h],[w,y,z+h],[w,y,z-h],[-w,y,z-h]],[.502,.875,.496,.123])};
// a shell from cross-sections: y, then half width and height at the foot, at the shoulder and at the top
const hull=(g,L,c,m)=>{const a=g.n,rows=L.map(([y,w0,z0,w1,z1,w2,z2])=>{const h=[[w0,z0],[w1,z0+(z1-z0)*.45],[w1,z1],[w2,z2],[w2*.6,z2+.012],[0,z2+.018]];return[...h.map(([x,z])=>[-x,y,z]),...h.slice(0,-1).reverse().map(([x,z])=>[x,y,z])]});const n=rows[0].length;
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const p=rows[j][i],q=rows[j][i+1],r=rows[j+1][i+1],s=rows[j+1][i],e=[r[0]-p[0],r[1]-p[1],r[2]-p[2]],f=[s[0]-q[0],s[1]-q[1],s[2]-q[2]];let N=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...N)||1;N=N.map(x=>x/l);const mx=(p[0]+r[0])/2,mz=(p[2]+r[2])/2-.6;if(N[0]*mx+N[2]*mz<0)N=N.map(x=>-x);g.quad(...[p,q,r,s].map(v=>g.vert(v,N,c,m)))}
  for(const[r,s]of[[rows[0],-1],[rows.at(-1),1]]){const o=g.vert([0,r[0][1],(r[0][2]+r[3][2])/2],[0,s,0],c,m),b=g.n;r.forEach(p=>g.vert(p,[0,s,0],c,m));for(let i=0;i<n-1;i++)g.i.push(o,b+i,b+i+1);const z=g.vert(r[0],[0,s,0],c,m),q=g.vert(r[n-1],[0,s,0],c,m);g.i.push(o,z,q)}};

// ---------- চান্দের গাড়ি: the open jeep of Bandarban and Rangamati, a rail of bars over two benches, people standing at the back
function chander(){const g=new Geo();wheels(g,.70,1.38,-1.22,.37,.115);
  hull(g,[[2.05,.50,.52,.52,.98,.47,1.02],[1.98,.56,.48,.58,1.01,.52,1.06],[1.0,.62,.46,.64,1.05,.58,1.12],[.86,.64,.46,.66,1.06,.62,1.13]],TEAM,M.team);
  for(let i=-4;i<=4;i++)g.box([i*.075,2.062,.80],[.013,.012,.15],BLACK,M.paint);for(const s of[-1,1]){lamp(g,s*.40,2.07,.82,.085,HEAD);lamp(g,s*.70,1.93,.86,.036,AMBER);g.box([s*.72,1.38,.80],[.13,.50,.022],TEAM,M.team);g.box([s*.72,1.86,.68],[.13,.022,.13],TEAM,M.team);g.box([s*.72,.62,.42],[.12,.34,.022],DARK,M.paint)}
  g.box([0,2.18,.50],[.78,.05,.07],CHROME,M.metal);g.box([0,.45,.52],[.66,.46,.06],DARK,M.paint);
  g.box([0,.84,1.02],[.70,.035,.16],TEAM,M.team);g.sheet([-.66,.83,1.20],[.66,.83,1.20],[.62,.66,1.68],[-.62,.66,1.68],[0,0,0],M.glass);for(const p of[[[-.68,.83,1.18],[-.64,.65,1.71]],[[.68,.83,1.18],[.64,.65,1.71]],[[-.64,.65,1.71],[.64,.65,1.71]],[[-.68,.83,1.18],[.68,.83,1.18]],[[0,.835,1.2],[0,.655,1.70]]])g.tube(p,.022,TEAM,M.team,8);
  // the open back: low painted walls, benches, a frame of pipes and its canvas only over the driver
  for(const s of[-1,1]){g.box([s*.80,-1.02,.86],[.025,1.12,.26],TEAM,M.team);g.box([s*.815,-1.02,.98],[.022,1.10,.045],YELLOW,M.paint);g.box([s*.815,-1.02,.78],[.022,1.10,.035],RED,M.paint);g.box([s*.60,-1.05,.86],[.17,.98,.045],DARK,M.rubber);
    for(const y of[.05,-1.0,-2.08])g.tube([[s*.80,y,1.10],[s*.80,y,1.80],[s*.70,y,1.92],[0,y,1.96]],.021,CHROME,M.metal,8);g.tube([[s*.80,.05,1.80],[s*.80,-2.08,1.80]],.021,CHROME,M.metal,8);g.tube([[s*.80,.05,1.42],[s*.80,-2.08,1.42]],.017,CHROME,M.metal,8);g.tube([[s*.32,.05,1.955],[s*.32,-2.08,1.955]],.017,CHROME,M.metal,8);
    lamp(g,s*.70,-2.14,.72,.045,TAIL,-1);g.box([s*.80,.42,.80],[.022,.30,.28],TEAM,M.team);wheel;}
  g.box([0,-1.02,.58],[.80,1.12,.045],DARK,M.paint);g.box([0,-2.13,.80],[.80,.024,.22],TEAM,M.team);g.box([0,-2.158,.90],[.76,.006,.05],YELLOW,M.paint);g.box([0,-2.24,.48],[.74,.045,.055],CHROME,M.metal);
  g.sheet([-.72,.70,1.735],[.72,.70,1.735],[.74,-.05,1.935],[-.74,-.05,1.935],[.075,.105,.060],M.matte,[0,.2,.98]);g.sheet([-.72,.70,1.725],[.72,.70,1.725],[.74,-.05,1.925],[-.74,-.05,1.925],[.05,.07,.045],M.matte,[0,-.2,-.98]);
  g.tube(Array.from({length:17},(_,i)=>{const a=i/16*2*PI;return[.33+cos(a)*.18,.60+sin(a)*.05,1.20+sin(a)*.17]}),.013,BLACK,M.rubber,6,false);body(g,[.33,.10,.78],SHIRTS[2],{wheelAt:.56,cap:[.55,.53,.48]});body(g,[-.33,.10,.78],SHIRTS[1]);
  body(g,[-.42,-.35,.62],SHIRTS[0],{stand:1,arm:1});body(g,[.40,-.62,.62],SHIRTS[3],{stand:1,arm:1});body(g,[-.02,-.95,.62],SHIRTS[4],{stand:1,arm:1});body(g,[.54,-1.45,.92],SHIRTS[5]);body(g,[-.54,-1.62,.92],SHIRTS[1]);
  g.tube([[-.30,-1.9,.95],[.28,-1.9,.95]],[.22,.22],[.33,.24,.12],M.skin,9);plate(g,2.235,.50,1);plate(g,-2.29,.48,-1);return g.done()}

// ---------- সিএনজি: the green three-wheeler with its cage doors
function cng(){const g=new Geo(),C=GREEN;wheel(g,0,1.02,.235,.085);for(const s of[-1,1])wheel(g,s*.55,-.82,.235,.085);
  hull(g,[[1.27,.10,.42,.13,.70,.10,.86],[1.17,.27,.36,.30,.78,.22,.99],[.92,.42,.34,.45,.86,.38,1.06],[.62,.52,.32,.56,.92,.52,1.08]],C,M.paint);g.box([0,1.05,.52],[.16,.26,.03],C,M.paint);
  g.box([0,.0,.30],[.58,.66,.05],C,M.paint);for(const s of[-1,1]){g.box([s*.595,.22,.52],[.018,.42,.20],C,M.paint);g.box([s*.60,.22,.70],[.016,.42,.018],YELLOW,M.paint)}
  hull(g,[[-.42,.62,.34,.65,.96,.62,1.06],[-1.02,.62,.34,.65,.94,.60,1.02],[-1.26,.54,.36,.57,.86,.52,.92]],C,M.paint);
  // the windscreen and the roof of dark green canvas
  g.sheet([-.47,.64,1.07],[.47,.64,1.07],[.44,.42,1.60],[-.44,.42,1.60],[0,0,0],M.glass);for(const s of[-1,1]){g.tube([[s*.51,.65,1.05],[s*.475,.42,1.62]],.026,C,M.paint,8);g.tube([[s*.60,-.42,1.02],[s*.58,-.44,1.62]],.022,C,M.paint,8);g.tube([[s*.60,-.42,.72],[s*.60,.60,.72]],.014,C,M.paint,6);
    for(let i=0;i<8;i++){const y=-.36+i*.12;g.tube([[s*.605,y,.72],[s*.585,y,1.58]],.0055,CHROME,M.metal,4,false)}for(let i=0;i<5;i++)g.tube([[s*(.603-.004*i),-.42,.86+i*.16],[s*(.603-.004*i),.50-.07*i,.86+i*.16]],.0055,CHROME,M.metal,4,false)}
  hull(g,[[.56,.42,1.57,.47,1.62,.40,1.66],[.30,.55,1.56,.60,1.64,.50,1.72],[-.40,.58,1.55,.63,1.64,.52,1.74],[-1.02,.56,1.50,.60,1.60,.50,1.68],[-1.18,.52,1.40,.56,1.52,.46,1.56]],[.018,.055,.030],M.skin);
  hull(g,[[-1.04,.56,.96,.60,1.40,.56,1.56],[-1.20,.52,.92,.56,1.36,.52,1.50]],[.018,.055,.030],M.skin);g.sheet([-.26,-1.212,1.14],[.26,-1.212,1.14],[.25,-1.212,1.36],[-.25,-1.212,1.36],[0,0,0],M.glass,[0,-1,0]);
  lamp(g,0,1.275,.66,.075,HEAD);for(const s of[-1,1]){lamp(g,s*.34,1.05,.74,.032,AMBER);lamp(g,s*.44,-1.27,.70,.042,TAIL,-1);g.tube([[s*.50,.60,1.12],[s*.66,.66,1.20]],.007,BLACK,M.metal,5);g.egg([s*.70,.66,1.21],[.055,.014,.075],BLACK,M.paint,10,6)}
  g.box([0,-1.31,.40],[.52,.03,.035],YELLOW,M.paint);g.box([0,-.52,.66],[.52,.20,.07],[.10,.02,.015],M.rubber);g.box([0,-.70,.90],[.52,.05,.22],[.10,.02,.015],M.rubber);
  g.tube([[-.25,.60,.98],[.25,.60,.98]],.014,BLACK,M.rubber,8);body(g,[0,.16,.62],[.10,.16,.10],{wheelAt:.52});body(g,[-.25,-.48,.72],SHIRTS[4]);body(g,[.25,-.48,.72],SHIRTS[5]);
  g.pic([[-.30,-1.268,.60],[.30,-1.268,.60],[.30,-1.268,.45],[-.30,-1.268,.45]],[.502,.875,.496,.123]);return g.done()}

// ---------- টমটম: the battery rickshaw of Cox's Bazar, open on all sides, blue and red with a flat roof and fringes
function tomtom(){const g=new Geo(),C=BLUE;wheel(g,0,1.10,.26,.075);for(const s of[-1,1])wheel(g,s*.52,-.80,.26,.075);
  hull(g,[[1.34,.16,.44,.19,.74,.15,.90],[1.20,.34,.38,.38,.82,.30,1.02],[.90,.50,.34,.54,.90,.48,1.06],[.76,.54,.34,.57,.92,.52,1.06]],TEAM,M.team);
  g.box([0,-.18,.32],[.58,.98,.045],DARK,M.paint);for(const s of[-1,1]){g.box([s*.58,-.72,.56],[.02,.44,.22],TEAM,M.team);g.box([s*.598,-.72,.66],[.008,.42,.035],YELLOW,M.paint);g.box([s*.598,-.72,.50],[.008,.42,.022],WHITE,M.paint);
    for(const[y,z]of[[.72,1.04],[-.22,.36],[-1.12,.78]])g.tube([[s*.56,y,z],[s*.57,y-.03,1.72]],.018,CHROME,M.metal,8);g.tube([[s*.57,-.22,.92],[s*.57,-1.12,.92]],.014,CHROME,M.metal,6)}
  g.box([0,-1.14,.58],[.58,.022,.24],TEAM,M.team);g.box([0,-1.166,.68],[.54,.006,.035],YELLOW,M.paint);
  g.box([0,-.18,1.755],[.64,1.10,.028],TEAM,M.team);g.box([0,-.18,1.715],[.655,1.115,.016],YELLOW,M.paint);for(let i=0;i<22;i++){const y=.90-i*.103;for(const s of[-1,1])g.tri([s*.655,y,1.70],[s*.655,y-.103,1.70],[s*.655,y-.052,1.60],i%2?RED:YELLOW,M.skin,[s,0,0])}for(let i=0;i<12;i++){const x=-.63+i*.105;for(const y of[.935,-1.295])g.tri([x,y,1.70],[x+.105,y,1.70],[x+.052,y,1.60],i%2?RED:YELLOW,M.skin,[0,Math.sign(y),0])}
  g.sheet([-.50,.76,1.08],[.50,.76,1.08],[.49,.68,1.62],[-.49,.68,1.62],[0,0,0],M.glass);lamp(g,0,1.345,.70,.078,HEAD);for(const s of[-1,1]){lamp(g,s*.40,1.12,.80,.034,AMBER);lamp(g,s*.48,-1.17,.46,.040,TAIL,-1)}
  g.box([0,.05,.62],[.50,.16,.06],[.30,.03,.02],M.rubber);g.box([0,-.86,.62],[.50,.18,.06],[.30,.03,.02],M.rubber);g.box([0,-1.04,.86],[.50,.04,.18],[.30,.03,.02],M.rubber);g.tube([[-.24,.66,1.00],[.24,.66,1.00]],.013,BLACK,M.rubber,8);
  body(g,[0,.22,.70],SHIRTS[1],{wheelAt:.58});body(g,[-.26,-.82,.70],SHIRTS[0]);body(g,[.26,-.82,.70],[.55,.12,.30]);
  g.pic([[.46,1.0,1.0],[.46,1.0,1.0],[.46,1.0,1.0],[.46,1.0,1.0]],[0,0,0,0]);g.pic([[-.50,-1.302,1.86],[.50,-1.302,1.86],[.50,-1.302,1.79],[-.50,-1.302,1.79]],[.502,.755,.496,.115]);return g.done()}

// ---------- লোকাল বাস: short, tall, painted all round, luggage on its roof
function bus(){const g=new Geo();wheels(g,.70,1.42,-1.36,.36,.115);
  hull(g,[[2.27,.74,.42,.80,1.06,.78,1.12],[2.22,.80,.38,.84,1.08,.82,1.14],[-2.18,.80,.38,.84,1.08,.82,1.14],[-2.25,.76,.42,.80,1.06,.78,1.12]],TEAM,M.team);
  hull(g,[[2.24,.78,1.08,.80,1.30,.77,1.76],[2.12,.82,1.08,.83,1.40,.80,1.80],[-2.14,.82,1.08,.83,1.40,.80,1.80],[-2.22,.78,1.08,.80,1.30,.77,1.76]],[0,0,0],M.glass);
  hull(g,[[2.27,.78,1.74,.80,1.86,.72,1.95],[2.10,.82,1.74,.84,1.88,.76,2.02],[-2.10,.82,1.74,.84,1.88,.76,2.02],[-2.24,.78,1.74,.80,1.86,.72,1.95]],WHITE,M.paint);
  for(const s of[-1,1]){for(const y of[2.12,1.40,.70,0,-.70,-1.40,-2.12])g.box([s*.835,y,1.42],[.012,.035,.36],TEAM,M.team);g.box([s*.848,0,.98],[.010,2.16,.035],YELLOW,M.paint);g.box([s*.848,0,.88],[.010,2.16,.030],RED,M.paint);g.box([s*.848,0,.56],[.010,2.16,.030],BLUE,M.paint);
    for(let i=0;i<9;i++)g.disc([s*.852,1.85-i*.46,.73],.075,.006,i%2?YELLOW:RED,M.paint,8);for(const y of[1.42,-1.36])g.disc([s*.80,y,.40],.44,.052,BLACK,M.rubber,20);
    lamp(g,s*.60,2.285,.72,.095,HEAD);lamp(g,s*.76,2.24,.92,.036,AMBER);lamp(g,s*.70,-2.27,.78,.050,TAIL,-1);g.tube([[s*.82,2.16,1.72],[s*.98,2.30,1.60],[s*.98,2.30,1.40]],.012,BLACK,M.metal,5);g.box([s*.985,2.30,1.40],[.055,.018,.12],BLACK,M.paint)}
  g.box([0,2.30,1.42],[.022,.012,.34],TEAM,M.team);g.box([0,2.32,.42],[.82,.06,.09],CHROME,M.metal);g.box([0,-2.30,.42],[.80,.05,.08],CHROME,M.metal);for(let i=0;i<5;i++)g.box([0,2.292,.60+i*.075],[.40,.012,.014],CHROME,M.metal);
  g.pic([[.62,2.292,1.95],[-.62,2.292,1.95],[-.62,2.292,1.79],[.62,2.292,1.79]],[.502,.755,.496,.115]);g.pic([[-.62,-2.258,1.02],[.62,-2.258,1.02],[.62,-2.258,.86],[-.62,-2.258,.86]],[.502,.755,.496,.115]);plate(g,2.385,.42,1);plate(g,-2.355,.42,-1);
  for(const s of[-1,1]){g.tube([[s*.70,1.2,2.10],[s*.70,-1.9,2.10]],.014,CHROME,M.metal,6);for(const y of[1.2,.2,-.9,-1.9])g.tube([[s*.70,y,1.98],[s*.70,y,2.10]],.012,CHROME,M.metal,6)}
  g.box([-.30,.55,2.16],[.28,.38,.16],[.30,.20,.09],M.skin);g.box([.32,.40,2.12],[.26,.30,.12],[.07,.14,.26],M.skin);g.tube([[-.45,-.65,2.16],[.40,-.72,2.16]],.17,[.40,.33,.20],M.skin,10);g.egg([-.2,-1.35,2.15],[.34,.30,.18],[.14,.24,.05],M.skin);g.egg([.34,-1.40,2.14],[.25,.26,.17],[.42,.20,.04],M.skin);return g.done()}

// ---------- ট্রাক: yellow and painted with flowers and birds, bamboo or bricks on its bed
function truck(){const g=new Geo();wheels(g,.70,1.46,-1.28,.37,.125);const C=[.62,.30,.012];
  hull(g,[[2.27,.72,.52,.76,1.12,.72,1.20],[2.20,.78,.48,.82,1.18,.77,1.26],[.98,.78,.48,.82,1.18,.78,1.26],[.92,.76,.48,.80,1.16,.76,1.24]],C,M.paint);hull(g,[[2.20,.74,1.22,.75,1.42,.68,1.76],[2.06,.78,1.22,.78,1.45,.70,1.80],[1.0,.78,1.22,.78,1.45,.72,1.80],[.93,.76,1.22,.76,1.42,.70,1.78]],[0,0,0],M.glass);
  hull(g,[[2.26,.70,1.76,.76,1.86,.66,1.96],[2.05,.74,1.76,.80,1.88,.70,2.02],[1.0,.74,1.76,.80,1.88,.70,2.02],[.92,.72,1.76,.77,1.86,.66,1.96]],C,M.paint);
  for(const s of[-1,1]){for(const y of[2.12,.98])g.box([s*.775,y,1.50],[.016,.045,.30],C,M.paint);lamp(g,s*.56,2.285,.76,.098,HEAD);lamp(g,s*.74,2.24,.98,.036,AMBER);g.disc([s*.80,1.46,.42],.45,.05,BLACK,M.rubber,20);g.tube([[s*.78,2.16,1.70],[s*.96,2.28,1.60],[s*.96,2.28,1.38]],.012,BLACK,M.metal,5);g.box([s*.965,2.28,1.38],[.055,.018,.12],BLACK,M.paint);
    // the bed: planks between posts, a panel of paint on each
    g.box([s*.83,-.72,1.02],[.028,1.52,.30],TEAM,M.team);for(let i=0;i<5;i++){g.box([s*.845,.78-i*.75,1.04],[.035,.035,.36],WOOD,M.skin);if(i<4){g.box([s*.862,.405-i*.75,1.08],[.006,.29,.15],i%2?YELLOW:RED,M.paint);g.disc([s*.868,.405-i*.75,1.08],.10,.005,i%2?RED:WHITE,M.paint,8);g.disc([s*.873,.405-i*.75,1.08],.045,.005,YELLOW,M.paint,6)}}g.box([s*.862,-.72,.80],[.008,1.50,.025],WHITE,M.paint);lamp(g,s*.70,-2.29,.66,.050,TAIL,-1)}
  g.box([0,-.72,.66],[.82,1.52,.05],WOOD,M.skin);g.box([0,-2.24,1.02],[.82,.028,.30],TEAM,M.team);g.pic([[-.62,-2.272,1.14],[.62,-2.272,1.14],[.62,-2.272,.96],[-.62,-2.272,.96]],[.502,.755,.496,.115]);g.box([0,.86,1.30],[.80,.03,.42],C,M.paint);g.pic([[.60,2.29,1.95],[-.60,2.29,1.95],[-.60,2.29,1.80],[.60,2.29,1.80]],[.502,.755,.496,.115]);
  g.box([0,2.33,.46],[.80,.06,.09],[.40,.02,.015],M.paint);g.box([0,-2.30,.46],[.78,.04,.05],DARK,M.paint);for(let i=0;i<6;i++)g.box([0,2.288,.60+i*.07],[.36,.012,.014],CHROME,M.metal);plate(g,2.395,.46,1);plate(g,-2.345,.46,-1);
  // bamboo, tied, a little longer than the bed
  for(let i=0;i<26;i++){const r=Math.floor(i/7),x=-.62+(i%7)*.205+(r%2)*.10,z=.80+r*.17;g.tube([[x,.78,z+.02],[x+.02*((i*7)%5-2),-2.42+.10*((i*5)%4),z+.10]],[.072,.058],i%3?[.34,.33,.09]:[.22,.29,.07],M.skin,7)}for(const y of[.1,-1.5])g.tube([[-.80,y,1.30],[-.4,y,1.47],[.4,y,1.47],[.80,y,1.30]],.012,[.30,.24,.12],M.skin,5);
  body(g,[.34,1.22,.92],SHIRTS[0],{wheelAt:1.72});return g.done()}

// ---------- জিপ: the closed one that tourists hire
function jeep(){const g=new Geo();wheels(g,.70,1.36,-1.24,.38,.13);
  hull(g,[[2.12,.68,.54,.72,.98,.66,1.04],[2.02,.74,.50,.78,1.02,.72,1.08],[.92,.76,.48,.80,1.06,.76,1.13],[-1.98,.76,.48,.80,1.06,.76,1.12],[-2.06,.72,.52,.76,1.02,.72,1.08]],TEAM,M.team);
  hull(g,[[.96,.72,1.08,.74,1.12,.72,1.14],[.52,.74,1.08,.74,1.40,.66,1.66],[-1.86,.74,1.08,.74,1.40,.66,1.66],[-2.02,.71,1.08,.72,1.36,.64,1.60]],[0,0,0],M.glass);hull(g,[[.56,.62,1.64,.68,1.68,.62,1.72],[.40,.66,1.64,.71,1.70,.64,1.76],[-1.82,.66,1.64,.71,1.70,.64,1.76],[-1.98,.62,1.62,.68,1.67,.62,1.70]],WHITE,M.paint);
  for(const s of[-1,1]){g.tube([[s*.73,.94,1.12],[s*.665,.52,1.68]],.030,TEAM,M.team,8);for(const y of[-.45,-1.25,-1.95])g.tube([[s*.755,y,1.08],[s*.685,y,1.68]],.032,TEAM,M.team,8);lamp(g,s*.52,2.13,.84,.095,HEAD);lamp(g,s*.70,2.05,.84,.036,AMBER);lamp(g,s*.68,-2.08,.84,.045,TAIL,-1);for(const y of[1.36,-1.24])g.disc([s*.775,y,.42],.46,.055,BLACK,M.rubber,20);g.box([s*.82,.05,.46],[.05,.78,.03],DARK,M.metal);g.tube([[s*.60,.3,1.80],[s*.60,-1.7,1.80]],.014,BLACK,M.metal,6)}
  for(let i=-3;i<=3;i++)g.box([i*.085,2.122,.82],[.022,.012,.12],BLACK,M.paint);g.box([0,2.20,.52],[.80,.06,.08],DARK,M.metal);g.box([0,-2.16,.54],[.78,.05,.07],DARK,M.metal);{const y=-2.18;g.ring([0,0,0],.0001,.0001,BLACK,0,3,3);g.tube([[0,y+.05,.98],[0,y-.10,.98]],.33,BLACK,M.rubber,20);g.tube([[0,y-.10,.98],[0,y-.115,.98]],.17,CHROME,M.metal,14)}
  g.box([0,-.7,1.88],[.56,.80,.10],[.09,.12,.20],M.skin);plate(g,2.265,.52,1);plate(g,-2.215,.54,-1);body(g,[.34,.05,.78],SHIRTS[2],{wheelAt:.50});body(g,[-.34,.05,.78],SHIRTS[3]);return g.done()}

export const MAKE={chander,cng,tomtom,bus,truck,jeep};
// which of them drive where, the usual ones named more than once
export const WHERE={coast:['tomtom','cng','jeep','tomtom','bus','chander','truck'],canyon:['chander','jeep','chander','truck','bus','chander','cng'],forest:['cng','bus','chander','cng','truck','jeep','cng']};
