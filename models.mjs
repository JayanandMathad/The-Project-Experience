import * as T from './vendor/three.module.min.js'
const pi=Math.PI,s=Math.sin,c=Math.cos,TAU=2*pi
let seed=17
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const white='fff9e6',cream='ffe5ad',red='ea4834',coral='ff7044',yellow='ffbd34',blue='248ec1',mint='24b699',navy='172e46',dark='13273a',pane='245068',glass='5bc4cc',wood='b1633d',oak='e7ab67',stone='9ca6aa',foam='72e7db',grass='91ca4e'
let geos=new Map(),mats=new Map()
function geo(key,f){if(!geos.has(key))geos.set(key,f());return geos.get(key)}
function mat(k){if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:'#'+k,roughness:.82}));return mats.get(k)}
export function G(p,x=0,y=0,z=0,a=0){let m=new T.Group();m.position.set(x,y,z);m.rotation.y=a;p?.add(m);return m}
function add(p,mesh,k,x,y,z,w=1,h=1,d=1){
 const m=new T.Mesh(mesh,mat(k));m.position.set(x,y,z);m.scale.set(w,h,d);p.add(m);return m
}
function B(p,k,x,y,z,w,h,d,a=0){let m=add(p,geo('b',()=>new T.BoxGeometry()),k,x,y,z,w,h,d);m.rotation.y=a;return m}
function O(p,k,x,y,z,w,h=w,d=w,r=0){return add(p,geo('o'+r,()=>r<2?new T.IcosahedronGeometry(1,r):new T.SphereGeometry(1,16,12)),k,x,y,z,w,h,d)}
function C(p,k,x,y,z,r,h,t=1,n=16){return add(p,geo('c'+n+','+t,()=>new T.CylinderGeometry(t,1,1,n)),k,x,y,z,r,h,r)}
function F(p,k,x,y,z,r,h,t=1,n=16){let m=C(p,k,x,y,z,r,h,t,n);m.rotation.x=pi/2;return m}
function L(p,k,x,y,z,u,v,w,r=.04,t=1,n=9){let q=new T.Vector3(u-x,v-y,w-z),m=C(p,k,(u+x)/2,(y+v)/2,(z+w)/2,r,q.length(),t,n);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.normalize());return m}
function tree(p,x,y,z,h=1.6,type=0){
 let g=G(p,x,y,z,rand()*TAU);g.scale.setScalar(h)
 C(g,wood,0,.25,0,.048,.5,.75,7)
 if(type===1){for(let i=0;i<3;i++)C(g,['157d57','319857','6abc50'][i],0,.38+i*.19,0,.262-i*.043,.5,0,9)}
 else if(type===2){O(g,'15765a',0,.59,0,.155,.54,.155,1);O(g,'2d9656',0,.8,0,.144,.43,.144,1)}
 else{let k=[['288d57','62b84c','9cc947'],['17775b','289467','58b74e'],['58a13a','95c940','c7d642'],['ed8134','ffb331','ffce39']][type===3?3:Math.floor(rand()*3)];O(g,k[0],0,.54,0,.32,.334,.32,1);O(g,k[1],0,.72,0,.33,.32,.33,1);O(g,k[2],.14,.77,.1,.208,.22,.21,1)}
}
function bush(p,x,y,z,h=.32){
 O(p,'218456',x,y+.37*h,z,h,h*.91,h,1);O(p,'57b74c',x+h*.52,y+.67*h,z,h*.75,h*.8,h*.81,1)
 for(let j=0;j<3;j++)O(p,j===0?yellow:white,x+rand()*1.25*h-.51*h,y+(1.05+rand()*.45)*h,z+h*.5,.13*h)
}
function shape(p,k,points,base,height,f=1){
 let g=new T.BufferGeometry(),v=[],idx=[]
 for(let i=0;i<points.length;i++){
  const [x,z]=points[i],j=i*2,b=(j+2)%(points.length*2)
  v.push(x,base,z,x*f,base+height,z*f)
  idx.push(j,j+1,b,b,j+1,b+1)
  if(i>0&&i<points.length-1)idx.push(1,b+1,j+1, 0,j,b)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();return add(p,g,k,0,0,0)
}
const ring=(r,d,n=36,z=0)=>Array.from({length:n},(_,i)=>{let a=TAU*i/n,k=.98+.038*rand();return [Math.sign(c(a))*Math.pow(Math.abs(c(a)),.75)*r*k,Math.sign(s(a))*Math.pow(Math.abs(s(a)),.75)*d*k+z]})
function base(p,id){
 let pts=ring(5.43,4.35)
 shape(p,'9ea29a',pts,-.18,.88,.99);shape(p,'e6b877',pts,.57,.3,1.005);shape(p,grass,pts,.84,.16,.99)
 let path=ring(4.44,3.55,32,.08)
 shape(p,id===0?'e5c798':id===1?'ddc89b':id===2?'f4d395':id===3?'ffc875':'a3cc63',path,.995,.02,.99)
 for(let i=0;i<51;i++){
  let a=i*TAU/51,k=1+rand()*.065,x=Math.sign(c(a))*Math.pow(Math.abs(c(a)),.76)*5.35*k,z=Math.sign(s(a))*Math.pow(Math.abs(s(a)),.76)*4.27*k
  let r=.23+rand()*.47
  let m=O(p,['97a4a8','a29991','798a95','baa688','859399'][i%5],x,.17,z,r,r*(.5+rand()*.8),r*.85);m.rotation.y=i
  if(i%4===0)O(p,'80929e',x*1.065,.08,z*1.09,r*.44)
 }
 for(let sign of [-1,1]){
  for(let i=0;i<5;i++){
   let x=sign*(4.68-.077*i*i),z=1.4-i*1.25
   if(id!==1||sign===-1||i>2)tree(p,x,1,z,1.2+rand()*1.25,id===2||id===4?1:i%3)
   bush(p,x+.21,1,z+.41,.26+rand()*.18)
  }
  for(let i=0;i<4;i++)bush(p,sign*(3.74-.38*i),1,3+i*.332,.28)
 }
 for(let i=0;i<7;i++)bush(p,-1.7+.55*i,1,-3.94,.37)
 for(let i=0;i<30;i++){
  let x=rand()*6.8-3.4,z=.3+rand()*2.9
  B(p,id===4?'92c356':'edb977',x,1.016,z,.1+.2*rand(),.004,.055)
 }
}
function window(p,x,y,z,w,h){
 B(p,white,x,y,z,w+.14,h+.14,.12)
 B(p,pane,x,y,z+.065,w,h,.05)
 B(p,'44839b',x,y-.09,z+.094,w*.91,h*.58,.017)
 B(p,white,x,y,z+.12,.05,h,.035)
 B(p,white,x,y+.12,z+.12,w,.036,.035)
 B(p,white,x,y-h/2,z+.12,w+.17,.075,.22)
}
function home(p,x,z,w,d,h,wall,roof,a=0,style=0){
 let g=G(p,x,1,z,a)
 B(g,wall,0,h/2,0,w,h,d)
 B(g,white,0,.13,0,w+.09,.26,d+.08)
 B(g,white,0,h-.06,0,w+.14,.16,d+.13)
 for(let sign of [-1,1]){
  B(g,white,(w/2-.06)*sign,h/2,d/2,.12,h,.095)
  let t=G(g,sign*w/2,0,0,sign*pi/2)
  window(t,0,h*.54,0,d*.57,h*.53)
  window(g,sign*w*.315,h*.54,d/2,w*.235,h*.5)
 }
 B(g,white,0,.66,d/2,.78,1.38,.13)
 B(g,style?navy:mint,0,.63,d/2+.088,.632,1.26,.08)
 B(g,glass,0,.876,d/2+.14,.463,.52,.025)
 O(g,yellow,.225,.47,d/2+.17,.055)
 if(style!==2){
  const high=d*.37,up=Math.atan(high/(d*.5)),len=Math.hypot(d*.5,high)
  for(let i=0;i<8;i++)B(g,wall,0,h+i*high/8,0,w-.075,high*.24,d*(1-i/8))
  for(let sign of [-1,1]){
   let m=B(g,roof,0,h+high*.5,sign*d*.25,w+.44,.161,len+.44)
   m.rotation.x=up*sign
   for(let i=0;i<=(w+.33)/.259;i++)B(g,roof,-(w+.33)*.5+i*.259,h+high*.5+.086,sign*d*.25,.048,.041,len+.47).rotation.x=up*sign
  }
  L(g,roof,-w*.5-.27,h+high+.1,0,w*.5+.27,h+high+.1,0,.113)
  if(style===0){B(g,white,w*.35,h+high,-.3,.32,.8,.42);B(g,roof,w*.35,h+high+.36,-.3,.43,.17,.51)}
 }else{B(g,roof,0,h+.1,0,w+.42,.23,d+.36);B(g,white,0,h+.26,0,w+.2,.08,d+.17)}
 return g
}
function bench(p,x,z,a,co=wood){
 let g=G(p,x,1,z,a)
 for(let i of [-1,1]){B(g,navy,i*.55,.2,0,.08,.42,.45);B(g,navy,.55*i,.5,-.23,.075,.63,.08)}
 for(let i=0;i<3;i++)B(g,co,0,.419,-.18+.18*i,1.47,.07,.155)
 for(let i=0;i<2;i++)B(g,co,0,.56+i*.176,-.21,1.47,.14,.08)
}
function flag(p,x,z,color,h=2.38){
 C(p,white,x,1+h/2,z,.043,h);O(p,yellow,x,1+h,z,.086, .086,.086,1)
 B(p,color,x+.37,h+.655,z,.756,.45,.048);B(p,white,x+.37,h+.65,z+.026,.73,.079,.014)
}
function light(p,x,z){
 C(p,navy,x,1.77,z,.036,1.6);C(p,navy,x,1.19,z,.084,.4);C(p,navy,x,2.52,z,.142,.16)
 O(p,'fff6bc',x,2.719,z,.18,.224,.18,2);C(p,navy,x,2.94,z,.212,.18,.15,8)
}
function pier(p,x,z,a=0,w=1.6,d=2.1){
 let g=G(p,x,1,z,a)
 for(let i=0;i<d/.25;i++)B(g,i%2?oak:'eab77a',0,-.04,-d/2+i*.25,w,.14,.24)
 for(let sign of [-1,1])for(let i=-1;i<=1;i++){
 let k=G(g,(w/2-.06)*sign,0,i*(d-.18)/2-.08)
 C(k,wood,0,-.39,0,.104,1.29);C(k,white,0,.23,0,.116,.14)
 }
}
function boat(p,x,y,z,a=0,sc=1,sail=false){
 const g=G(p,x,y,z,a);g.scale.setScalar(sc)
 let h=[[-1.85,-.56],[.95,-.56],[1.55,-.34],[1.96,0],[1.55,.34],[.95,.56],[-1.85,.56]]
 shape(g,navy,h,-.1,.312,1.04);shape(g,white,h,.211,.416,1.07);shape(g,blue,h,.304,.117,1.06)
 B(g,oak,-.37,.64,0,2.9,.05,1)
 if(!sail){
  B(g,white,-.18,.95,0,2.49,.62,1);B(g,white,-.01,1.44,0,1.6,.38,.96)
  for(let i=0;i<7;i++)for(let j of [-1,1])B(g,pane,-1.221+i*.35,.98,.511*j,.259,.26,.048)
  B(g,pane,0,1.47,0,1.608,.254,.994)
  B(g,red,-.18,1.31,0,2.84,.113,1.23);B(g,white,0,1.673,0,1.848,.12,1.15)
  C(g,navy,-1,1.54,0,.225,.46);C(g,coral,-1,1.804,0,.235,.13);C(g,navy,.2,1.94,0,.03,.56)
  for(let j of [-1,1])for(let i of [-1.6,1.08])F(g,navy,i,.54,.616*j,.16,.076)
 }else{
 C(g,wood,0,1.82,0,.044,2.53)
 for(let i=0;i<22;i++)B(g,i>16?coral:white,-.69+.03*i,.854+i*.1,0,1.33-i*.06,.102,.06)
 }
 return g
}
function cab(p,x,y,z,a,col){
 let g=G(p,x,y,z,a)
 B(g,col,0,.38,0,1.83,.41,.81);B(g,navy,.05,.721,0,1.24,.354,.72);B(g,col,.066,.92,0,1.32,.104,.83)
 for(let i of [-1,1]){B(g,white,-.928,.4,i*.24,.054,.15,.19)
 for(let j of [-1,1]){F(g,dark,i*.577,.229,.39*j,.21,.15);F(g,white,i*.577,.229,.47*j,.101,.032);B(g,col,i*.53,.745,.36*j,.076,.42,.043)}}
}
function parasol(p,x,z,col,h=1.64,r=.91){
 C(p,wood,x,1+h*.5,z,.04,h)
 for(let i=0;i<10;i++){
 let m=add(p,geo('w'+i,()=>new T.CylinderGeometry(.047,1,.43,1,1,true,TAU*i/10,TAU/10)),i%2?col:white,x,1+h,z,r,1,r)
 m.material.side=T.DoubleSide
 }
 O(p,white,x,1+h+.24,z,.095)
}
function planter(p,x,z){C(p,coral,x,1.218,z,.211,.435,1.34);C(p,'a85031',x,1.46,z,.314,.08);bush(p,x,1.518,z,.339)}


// The seven sets share a common walkable stage in front of the scenery.
function display(p,x,y,z,w=2,h=1.35,col=navy,board=false){
 const g=G(p,x,y,z)
 B(g,navy,0,0,0,w+.12,h+.12,.17)
 B(g,board?white:col,0,0,.1,w,h,.045)
 B(g,board?navy:white,-w*.22,h*.37,.139,w*.45,h*.06,.025)
 for(let i=0;i<4;i++){
 let k=[mint,coral,yellow,blue][i]
 if(board){
 B(g,k,w*(-.34+i*.22),0,.14,w*.18,h*.43,.02)
 for(let j=0;j<2;j++)B(g,white,w*(-.34+i*.22),h*(.085-j*.14),.16,w*.127,h*.063,.016)
 }else{
 let a=[.17,.43,.32,.6][i];B(g,k,w*(-.34+i*.22),h*(-.34+a/2),.138,w*.147,h*a,.03)
 }
 }
 return g
}
function desk(p,x,z,a,screen=true){
 let g=G(p,x,1,z,a)
 B(g,oak,0,.758,0,1.96,.122,.93)
 for(let i of [-1,1]){B(g,navy,.85*i,.383,0,.075,.766,.75)}
 if(screen){
 B(g,navy,0,.95,0,.1,.36,.07);B(g,navy,0,.837,0,.4,.037,.27)
 display(g,0,1.33,-.04,1.02,.58);B(g,'455475',0,.852,.29,.715,.04,.21)
 }
 C(g,white,.759,.95,.19,.108,.23);C(g,wood,.759,1.07,.19,.096,.008)
 B(g,white,-.754,.85,.044,.34,.08,.431,.2)
}
function office(p,id,stage){
 const h=3.45,k=id?blue:mint
 B(p,'cc9667',0,1.035,-.34,8.66,.102,5.87)
 for(let i=0;i<23;i++)B(p,i%2?'f0c894':'efc590',0,1.095,2.41-.25*i,8.65,.025,.244)
 B(p,'fff2cd',0,2.705,-3.22,8.72,h,.213);B(p,k,0,4.443,-3.22,8.78,.125,.26)
 for(let side of [-1,1]){
 let g=G(p,4.254*side,1,-1.7,-side*pi/2)
 B(g,'edddbe',0,1.702,0,3.01,3.41,.2)
 window(g,0,1.95,.105,2.57,2.1)
 B(g,k,0,h,0,3.22,.13,.26)
 }
 B(p,k,0,2.731,-3.07,3.4,3.21,.17)
 if(id===1){
 // App mockups and a wall of sprint cards
 display(p,-2.945,2.949,-3.02,1.91,1.666,white,true)
 display(p,2.921,2.98,-3.02,1.99,1.666,white,true)
 for(let j=-1;j<2;j++){
 let t=G(p,j*.986,2.988,-2.85)
 B(t,navy,0,0,0,.894,1.705,.16)
 B(t,['25d8bc','ffac32','ed6c56'][j+1],0,0,.102,.764,1.519,.04)
 B(t,navy,0,.67,.13,.35,.103,.015)
 F(t,white,0,.211,.157,.215,.035)
 B(t,white,0,-.262,.157,.508,.113,.025);B(t,white,0,-.462,.157,.344,.064,.03)
 }
 for(let a of [-1,1])desk(p,2.562*a,-1.792,-a*.22)
 if(stage>0){for(let j=0;j<stage*3;j++)B(p,[coral,yellow,mint][j%3],(j%3-1)*.92,1.847-Math.floor(j/3)*.286,-2.908,.535,.226,.083)}
 }else{
 display(p,0,3.117,-2.96,2.77,1.808)
 for(let a of [-1,1]){
 let t=G(p,2.92*a,1.11,-2.69)
 for(let j=0;j<5;j++){
 B(t,wood,0,.107+j*.614,0,2.102,.112,.635)
 for(let i=0;i<6&&j<4;i++){
 let h=.256+.24*rand()
 B(t,[cream,coral,blue,navy,yellow,mint][(i+j)%6],-.8+i*.243,.167+.614*j+h/2,.016,.208,h,.48)
 }}
 for(let j of [-1,1])B(t,wood,j*1.024,1.337,0,.1,2.626,.626)
 }
 desk(p,0,-1.597,0,false)
 B(p,navy,0,2.053,-1.78,1.07,.585,.094)
 B(p,navy,0,1.849,-1.567,1.058,.064,.55)
 B(p,glass,0,2.08,-1.711,.953,.465,.05)
 }
 for(let j of [-1,1]){planter(p,3.803*j,-.4);bench(p,3.81*j,1.682,-j*1.45,k)}
 B(p,id?'317eae':'289984',0,1.113,.456,5.75,.019,2.897)
 for(let i of [-1,1])B(p,'91dfce',0,1.127,.456+i*1.327,5.49,.01,.045)
 flag(p,-4.686,2,k)
}
function tower(p,stage){
 let steel='f6aa21',h=5.41,g=G(p,-2.8,1,-1.744,-.107);g.scale.y=.847
 B(g,stone,0,.132,0,.984,.28,.912)
 for(let i of [-1,1])for(let j of [-1,1])B(g,steel,i*.27,h/2,.253*j,.107,h,.105)
 for(let j=0;j<8;j++){
 B(g,steel,0,j*.63+.41,0,.64,.113,.63)
 for(let i of [-1,1]){L(g,steel,.26*i,.351+j*.63,.254,-.26*i,.94+j*.63,.254,.042);L(g,steel,-.254,.344+j*.63,.26*i,-.254,.94+j*.63,-.26*i,.055)}
 }
 B(g,steel,1.312,h,0,5.833,.217,.472)
 B(g,steel,1.312,h+.406,0,5.833,.086,.206)
 for(let j=0;j<13;j++)L(g,steel,-1.52+j*.45,h+.068,.1,-1.07+j*.45,h+.4,.1,.05)
 B(g,navy,-1.18,h-.195,0,.79,.617,.587)
 B(g,steel,.507,h-.33,.161,.729,.665,.72)
 B(g,pane,.507,h-.279,.539,.539,.372,.04)
 B(g,steel,0,h+.76,0,.185,1.522,.198)
 L(g,navy,-1.452,h+.39,0,0,h+1.481,0,.029);L(g,navy,0,h+1.481,0,3.95,h+.411,0,.029)
 L(g,dark,2.003,h,0,2.003,3.62+stage*.51,0,.026)
 B(g,steel,2.003,3.55+stage*.51,0,.238,.329,.21);B(g,red,2,3.26+stage*.51,0,.134,.225,.129)
 let m=G(p,1.57,1.056,-1.8)
 B(m,'b2b9bc',0,.175,0,3.681,.277,2.517)
 for(let j=0;j<stage+1;j++){
 for(let i of [-1,0,1])for(let a of [-1,1])B(m,stage===2?white:'e9ae72',i*1.613,.681+j*.99,a*1.051,.18,1.053,.228)
 if(j>0||stage>0)B(m,stage===2?'53b8c2':'4987ad',0,.763+j*.99,0,3.164,.832,1.957)
 B(m,white,0,1.211+j*.99,0,3.731,.17,2.479)
 }
 for(let j=0;j<4;j++)B(p,wood,-3.477,1.155+j*.156,.314,1.185,.127,.71)
 for(let j of [-1,1]){
 let g=G(p,j*3.47,1.07,2.077);B(g,navy,0,.051,0,.331,.1,.331);C(g,coral,0,.261,0,.172,.434,.198,8);C(g,white,0,.294,0,.114,.11,.73)
 }
 cab(p,-2.921,1.1,2.911,-.04,yellow)
}
function wind(p,x,z,k,r){
 const g=G(p,x,1,z,.23);g.scale.setScalar(k)
 C(g,white,0,1.911,0,.225,3.82,.5)
 C(g,'168686',0,.252,0,.24,.52,.935)
 F(g,white,0,3.799,0,.215,.743)
 let blade=G(g,0,3.8,.386);blade.name='rotor'
 for(let i=0;i<3;i++){let b=G(blade);b.rotation.z=TAU*i/3+r;C(b,white,0,1.019,0,.164,1.952,.214,7);C(b,red,0,1.91,0,.046,.175,.74,7)}
 O(blade,white,0,0,.081,.271,.271,.258,2);F(blade,red,0,0,.316,.085,.064)
}
function farm(p,stage){
 wind(p,-1.85,-1.876,1.07,-.38)
 if(stage>=1)wind(p,1.688,-2.796,.745,.619)
 if(stage===2)wind(p,3.505,-1.333,.58,-.265)
 home(p,.691,-1.09,2.473,1.465,1.411,white,'107773',.056,1)
 for(let sign of [-1,1]){
 for(let j=0;j<2;j++){
 let g=G(p,sign*3.572,1.72,.071+1.281*j,sign*.134)
 C(g,navy,0,-.347,0,.074,.708)
 let t=G(g);t.rotation.x=-.96;B(t,white,0,0,0,1.499,1.16,.071)
 for(let x=0;x<3;x++)for(let y of [-1,1])B(t,'165184',-.479+x*.48,y*.277,.05,.444,.511,.054)
 }}
 for(let i=0;i<11;i++){let x=i*.49-2.44;bush(p,x,1.048,3.386+rand()*.275,.18)}
}
function logistics(p,stage){
 let g=home(p,-.65,-2.038,5.055,2.253,2.357,'badeda',coral,.047,1)
 for(let i=-1;i<2;i++){
 B(g,navy,i*1.451,.896,1.323,1.26,1.69,.13)
 for(let j=0;j<(stage>0?4:9);j++)B(g,'81a4ac',i*1.451,1.598-j*.167,1.424,1.18,.142,.067)
 B(g,yellow,i*1.451,1.973,1.341,.499,.16,.152)
 }
 for(let side of [-1,1]){
 let u=G(p,side*3.58,1.03,-.095,-side*.773)
 for(let j=0;j<2;j++)for(let k=0;k<2;k++){
 B(u,wood,.584*j,.314+k*.624,0,.568,.598,.602);B(u,oak,.584*j,.314+k*.624,0,.123,.601,.61)
 B(u,cream,.584*j,.39+k*.624,.315,.243,.107,.041)
 }}
 let van=G(p,1.959,1.068,3.066,-.15)
 B(van,navy,0,.452,0,2.871,.211,1.126)
 B(van,stage===2?mint:yellow,.516,1.024,0,1.953,1.233,1.13)
 B(van,white,-.917,.793,0,.85,.995,1.164)
 B(van,navy,-.951,1.108,0,.856,.446,1.203);B(van,white,-.897,1.386,0,.981,.113,1.243)
 for(let i of [-1,1])for(let j of [-1,1]){F(van,dark,i*.913,.308,j*.554,.304,.166);F(van,stone,i*.913,.308,j*.654,.164,.049)}
 B(van,white,.534,1.139,.576,.478,.478,.041,.09)
 cab(p,-2.745,1.08,2.885,.19,coral)
}
function festival(p,stage){
 const g=G(p,0,1,-1.783)
 B(g,navy,0,.309,0,5.458,.617,2.19)
 B(g,'6334a1',0,1.758,-.66,5.413,2.4,.173)
 B(g,'d65e9c',0,3.2,0,5.939,.29,2.627)
 for(let j of [-1,1]){
 C(g,navy,j*2.568,1.746,.849,.103,2.865)
 for(let i of [1,2]){B(g,dark,j*2.047,i*.766+.115,.731,.609,.76,.648);F(g,'586378',j*2.049,i*.766+.155,1.071,.248,.055)}
 flag(p,j*3.867,.507,j===-1?yellow:red,3)
 parasol(p,3.542*j,2.348,j===1?red:mint,1.799,.877)
 }
 for(let j=0;j<9;j++){F(g,[coral,yellow,glass][j%3],-2.209+.55*j,2.868,1.092,.131,.275)}
 F(g,yellow,0,1.964,-.517,.759,.092)
 for(let i of [-1,1]){F(g,'c23b77',.133+i*.255,1.722,-.441,.143,.092);B(g,'c23b77',.25+i*.255,1.955,-.44,.076,.489,.137)}
 B(g,'c23b77',.246,2.211,-.437,.587,.135,.141)
 if(stage>0){F(g,coral,0,1.152,.379,.509,.479);F(g,white,0,1.149,.625,.418,.04)
 for(let j of [-1,1]){C(g,navy,.923*j,1.113,.057,.032,1.162);C(g,yellow,.923*j,1.66,.057,.332,.076,.45)}}
 if(stage===2)for(let i=-4;i<=4;i++)O(g,['ff86ad','ffd351','40efcf'][Math.abs(i)%3],i*.68,3.67+.27*c(i),.17,.334,.423,.334,1)
 for(let k of [-1,1]){
 L(p,navy,3.923*k,3.878,.499,2.135*k,4.231,-1.043,.022)
 for(let i=0;i<5;i++)C(p,[red,yellow,blue][i%3],k*(3.92-.35*i),3.619+i*.084,.501-i*.303,.13,.396,0,3).rotation.z=pi
 }
}
function station(p,stage){
 const g=G(p,0,1,-1.959)
 B(g,navy,0,.22,0,8.045,.381,2.257)
 for(let i of [-1,1]){B(g,stone,0,.42,i*.497,8.254,.094,.108);B(g,mint,3.28*i,1.646,-.834,.165,2.707,.173)}
 B(g,white,0,3,-.48,7.44,.257,2.162);B(g,mint,0,3.174,-.48,7.585,.114,2.226)
 for(let j=-1;j<=stage-1;j++){
 let t=G(g,2.24*j,.517,0)
 B(t,white,0,.787,0,2.205,1.086,1.288)
 B(t,'0b7d88',0,.331,0,2.241,.291,1.303)
 B(t,navy,0,.974,0,2.227,.553,1.312)
 B(t,coral,0,1.325,0,2.206,.148,1.346)
 for(let i of [-1,1]){
 B(t,white,i*.448,.821,.666,.161,.922,.06)
 F(t,navy,i*.611,.207,.506,.214,.22)
 F(t,white,i*.611,.207,.633,.1,.06)
 }
 B(t,yellow,0,.79,.704,.647,1.015,.057);B(t,navy,0,.943,.742,.453,.534,.043)
 }
 F(g,navy,0,3.034,.747,.599,.24);F(g,white,0,3.034,.892,.513,.074)
 B(g,navy,0,3.19,.938,.058,.337,.036);B(g,navy,.114,3.048,.938,.276,.058,.04)
 for(let i of [-1,1]){bench(p,i*3.621,.752,-1.083*i,coral);light(p,3.564*i,2)}
 for(let j=0;j<13;j++)B(p,white,-2.77+j*.467,1.034,3.064,.252,.023,.606)
}
export function island(id,stage=2){
 seed=7182+id
 let p=G()
 base(p,id)
 if(id<2)office(p,id,stage)
 else [tower,farm,logistics,festival,station][id-2](p,stage)
 if(id>1 && id!==5)flag(p,-4.084,1.346,id===3?mint:coral,1.833)
 return p
}
export {boat}


// Articulated figures. Local +Z faces the viewer.
export const cast=[
 ['a65636','22182a','119585',0],['efb184','372638','536cd4',1],
 ['ce8057','241932','df5351',2],['6b362a','16162c','1699ae',3],
 ['955535','30222a','ff882b',4],['ebb58c','ac531e','327db9',5],
 ['7d412b','251c2a','308757',0],['e3a377','24182c','f49721',4],
 ['b56140','271d22','4666ad',6],['f1bf8d','864023','129985',2],
 ['653324','150f22','b74475',3],['d98760','382028','9d60d7',0],
 ['e8b183','453235','267890',5],['905336','1a1725','ed7035',6]
]
export function actor(id){
 let [skin,hair,shirt,type]=cast[id]
 const p=G(),b=G(p);b.name='body'
 let head=G(b,0,1.304,0);head.name='head'
 const even=id%2===0
 for(let j of [-1,1]){
  let leg=G(b,j*.122,.514,0)
  leg.name=j===1?'legR':'legL'
  C(leg,navy,0,-.183,0,.098,.37,1.09)
  O(leg,dark,0,-.412,.048,.12,.099,.156,2)
  O(leg,white,0,-.466,.046,.122,.043,.157,2)
  let arm=G(b,j*.232,.841,0);arm.rotation.z=j*.165
  arm.name=j===1?'armR':'armL'
  O(arm,shirt,0,-.134,0,.105,.209,.118,2)
  O(arm,skin,0,-.342,.04,.083,.122,.095,2)
  O(head,skin,j*.37,-.068,.011,.078,.099,.068,2)
  if([0,2,5].includes(type))O(head,yellow,j*.387,-.164,.036,.034,.044,.038,1)
 }
 C(b,shirt,0,.696,0,.25,.444,.888).scale.z=.172
 C(b,skin,0,.956,0,.116,.22)
 O(b,white,0,.903,.102,.127,.1,.054,2)
 for(let i of [-1,1]){
  L(b,navy,i*.13,.946,.12,0,.71,.183,.017)
  if(type===4||type===5)B(b,cream,i*.155,.694,.144,.054,.363,.023)
 }
 B(b,white,0,.68,.193,.109,.133,.037)
 B(b,mint,0,.717,.216,.09,.024,.01)
 O(head,skin,0,0,0,.385,.392,.361,2)
 O(head,skin,0,-.093,.325,.061,.05,.058,2)
 for(let i of [-1,1]){
  O(head,dark,.145*i,-.041,.331,.033,.055,.029,2)
  O(head,white,.142*i,-.025,.356,.011,.014,.009,1)
  L(head,hair,.092*i,.067,.331,.206*i,.065,.3,.018)
 }
 L(head,'652d2c',-.078,-.162,.317,0,-.183,.325,.012)
 L(head,'652d2c',0,-.183,.325,.078,-.162,.317,.012)
 O(head,hair,0,.142,-.068,.41,.328,.376,2)
 if(type===0||type===2||type===5){
 O(head,hair,0,.011,-.18,.434,.483,.303,2)
 O(head,hair,-.142,.274,.158,.291,.153,.213,2).rotation.z=.44
 O(head,hair,.204,.259,.12,.201,.174,.209,2)
 if(type===0)O(head,hair,.054,.479,-.131,.199,.204,.208,2)
 if(type===2)for(let i of [-1,1])O(head,hair,i*.317,-.155,-.077,.121,.38,.195,2)
 }
 if(type===1||type===6){
 O(head,hair,-.05,.293,.123,.387,.173,.221,2).rotation.z=-.143
 for(let i of [-1,1])O(head,hair,i*.337,.115,.083,.069,.154,.118,2)
 }
 if(type===3||type===0)for(let i=0;i<10;i++)O(head,hair,.285*c(i*.628),.249,.243*s(i*.628),.153,.163,.144,1)
 if([0,3,6].includes(type)){
  for(let i of [-1,1]){
  add(head,geo('lens',()=>new T.TorusGeometry(.117,.017,6,24)),navy,i*.15,-.044,.36)
  L(head,navy,i*.269,-.017,.361,i*.377,0,.008,.015)}
  L(head,navy,-.047,-.044,.364,.047,-.044,.364,.014)
 }
 if(type===4||type===5){
  const k=type===4?yellow:white
  O(head,k,0,.225,-.021,.441,.294,.437,2)
  O(head,k,0,.173,.065,.49,.063,.517,2)
  B(head,k,0,.443,0,.089,.187,.417)
  F(head,navy,0,.314,.407,.057,.024)
 }
 return p
}

