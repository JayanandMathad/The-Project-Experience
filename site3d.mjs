import * as T from './vendor/three.module.min.js'
const ink=0x203447,steel=0x647d89,white=0xf3f1e6,wood=0xc38c57,amber=0xf5aa3c,glass=0x467988,teal=0x178579,stone=0xb2b9ba,navy=0x152835
const unit=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,16),ball=new T.SphereGeometry(1,12,8),mats=new Map()
function mesh(parent,geo,col,x,y,z,w,h,d){
 if(!mats.has(col))mats.set(col,new T.MeshStandardMaterial({color:col,roughness:col===glass?.23:.77,metalness:col===steel?.36:.05}))
 const m=new T.Mesh(geo,mats.get(col))
 m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m
}
function group(parent,x,y,z){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
export function build(id,u,party=false,night=false){
 const scene=new T.Scene(),motion=[],site=group(scene,0,0,0)
 const box=(...a)=>mesh(site,unit,...a),pole=(c,x,y,z,r,h)=>mesh(site,round,c,x,y,z,r,h,r)
 const env=night?0x344961:0xcad9de
 scene.background=new T.Color(env)
 scene.add(new T.HemisphereLight(night?0x829dd6:0xfffaff,0x8795a3,night?1.12:1.75))
 const sun=new T.DirectionalLight(night?0xf9bd86:0xffeed6,night?1.6:2.5)
 sun.position.set(-7,13,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:40})
 sun.shadow.normalBias=.018;scene.add(sun)
 const lit=night?0xffbc65:glass
 box([1,5].includes(id)?0x508996:0x9cae9e,0,-.34,0,160,.32,160)
 box(steel,0,-.15,0,17,.24,10.6)
 box(id===3?0x90a574:0xcccec7,0,-.04,0,16.9,.09,10.5)
 for(let i=0;i<36;i++){
  const h=1+Math.sin(i*37)**2*4.8
  if(id!==3)box(i%2?0xa9bbc0:0xc0caca,i*2.35-40,h/2-.2,-17-i%4*1.6,2,h,3)
  else mesh(site,ball,0x789271,i*2.8-44,-1,-13-i%4*2,5,h*.65,5)
 }
 for(let x of [-7.8,7.8])for(let z of [-4,-2,1.3,3.8]){
  pole(wood,x,.65,z,.07,1.3)
  mesh(site,ball,0x476947,x,1.45,z,.49,.95,.49)
 }
 function ramp(a,b){return Math.max(0,Math.min(1,(u-a)/(b-a)))}
 function row(n,a,b,fn){for(let i=0;i<Math.floor(n*ramp(a,b)+1e-5);i++)fn(i)}
 function windowRow(x,y,z,n,step=1){for(let j=0;j<n;j++)box(lit,x+j*step,y,z,step*.8,.62,.045)}
 function truck(x,z,c=teal){
  const g=group(site,x,0,z),b=(...a)=>mesh(g,unit,...a)
  b(c,0,.81,0,2.1,1.04,1);b(white,1.39,.65,0,.62,.82,.98);b(glass,1.46,.86,0,.53,.35,1)
  for(const a of [-.68,1.29])for(const side of [-.49,.49])mesh(g,round,ink,a,.23,side,.23,.13,.23).rotation.x=Math.PI/2
  return g
 }
 if(id===2){
  // Foundations, lift sequence, weatherproof shell, fit-out and opening.
  box(0x9e8c76,0,.01,-.65,11,.05,6.6)
  row(20,0,1,i=>box(stone,-4.75+i%5*2.36,.13,-3.18+Math.floor(i/5)*1.7,2.31,.24,1.67))
  if(u<3){
   for(let j=0;j<12;j++){box(amber,-6.5,.28+j*.52,-3,.48,.06,.47);box(amber,-6.5,.3+j*.52,-3,.065,.69,.07).rotation.z=j%2?.69:-.69}
   for(let k of [-.21,.21])box(amber,-6.5+k,3,-3,.07,6,.1)
   box(amber,-3,6.2,-3,10.7,.24,.34);box(steel,-7.7,6,-3,1.15,.66,.69)
   box(ink,.85,4.95,-3,.032,2.5,.032);box(amber,.85,3.75,-3,.2,.29,.2)
  }
  row(18,1,1.58,i=>{let x=-5+i%6*2,z=-3.6+Math.floor(i/6)*3
   box(ink,x,1.71,z,.16,3,.18);box(steel,x,3.22,z,1.99,.15,.18)})
  row(12,1.58,2,i=>box(white,-5.22+i*.95,3.43,-.6,.951,.23,6.7))
  row(16,2,2.73,i=>{const x=-4.7+i%8*1.34,z=i<8?-3.52:2.41
   box(lit,x,1.7,z,1.33,2.88,.085);box(wood,x-.63,1.7,z,.14,3,.24)})
  row(12,2.7,3,i=>box(wood,i<6?-5.26:5.26,1.7,-3.12+i%6*1.02,.16,3,1))
  row(14,3,3.53,i=>box(white,-1.7+i%7*.56,.09,2.94+Math.floor(i/7)*.9,.55,.16,.89))
  if(u>=3.55){box(ink,0,2.64,2.97,4,.13,1.42);box(ink,0,1.36,2.52,1.8,2.52,.12);windowRow(-.42,1.6,2.61,2,.84)}
  row(10,3.5,4,i=>box(wood,-4.2+(i%5)*.49+(i>=5?6.4:0),.44,3.3,.46,.2,.62))
 }else if(id===3){
  row(15,0,1,i=>box(0xdac6a0,-7+i,.03,.38+Math.sin(i*.65),1.2,.06,1.55))
  for(let i=0;i<3;i++){
   let x=-5+i*5,z=-2.5+i%2*.9,h=4*ramp(1+i*.24,1.24+i*.24)
   if(u>.3+i*.2)pole(stone,x,.09,z,.77,.18)
   if(h>0)pole(white,x,h/2,z,.135,h)
   if(h>=3.99){
    box(white,x,4,z,.54,.42,.9)
    const hub=group(site,x,4,z+.54)
    for(let k=0;k<3;k++){
     const arm=group(hub,0,0,0);arm.rotation.z=k*2*Math.PI/3
     mesh(arm,unit,white,0,1.04,0,.145,2.06,.08);mesh(arm,unit,amber,0,2.03,0,.15,.17,.085)
    }
    motion.push(t=>hub.rotation.z=t*(.22+.48*ramp(2,3))+i)
   }
  }
  row(10,2,3,i=>{box(steel,-6+i*1.32,.46,2.35,1,.9,.72);box(teal,-6+i*1.32,.59,2.73,.65,.32,.06)})
  row(15,3,4,i=>box(amber,-6.7+i*.95,.08,1.78,.76,.045,.12))
 }else if(id===4){
  box(ink,0,.05,2.72,14,.1,2.7)
  for(let j=0;j<11;j++)box(white,-6+j*1.2,.11,2.8,.65,.02,.055)
  for(let x of [-4.6,0,4.6]){
   box(steel,x,1.67,-1.82,4.4,3.32,4.42);box(white,x,3.37,-1.82,4.58,.2,4.7)
   box(ink,x,1.3,.45,3.2,2.55,.14)
   for(let j=0;j<9;j++)box(stone,x-2+j*.5,2.96,.44,.03,.58,.12)
  }
  row(18,0,1,i=>box(amber,-6.1+i%6*.59+Math.floor(i/6)*4.6,.14,1.06,.52,.06,.25))
  row(3,1,2,i=>truck(-5+i*4.54,2.09))
  row(18,2,3,i=>box(wood,-5.78+i%3*.76+Math.floor(i/6)*4.6,.38+(Math.floor(i/3)%2)*.69,.75,.69,.66,.62))
  row(15,3,4,i=>box(teal,-5.99+i%5*.69+Math.floor(i/5)*4.6,2.9,.58,.6,.35,.12))
 }else if(id===5){
  box(0x95816d,0,.04,-.2,14,.08,8.5)
  for(const x of [-3.6,3.6]){
   row(10,0,1,i=>box(ink,x-2.7+i*.6,.38,-2,.59,.65,3.3))
   row(4,1,1.55,i=>box(steel,x+(i%2?2.77:-2.77),2.23,i<2?-3.6:-.4,.15,3.25,.15))
   if(u>=1.55){box(ink,x,3.91,-2,5.86,.24,3.65);box(navy,x,2.19,-3.43,5.52,3,.16)}
   row(10,1.55,2,i=>pole(i%2?amber:teal,x-2.25+i*.5,3.58,-.48,.13,.27))
   row(10,2,3,i=>box(white,x-2.35+i*.52,.48,.94,.46,.86,.09))
   row(10,3,4,i=>box([0x38bda3,0xffbc51,0xe68863][i%3],x-2.26+i*.5,2,-3.29,.43,1+Math.cos(i)*.56,.09))
  }
 }else if(id===6){
  for(let z of [-2.7,2.65]){
   box(ink,0,.04,z,14,.08,2)
   for(let i=0;i<17;i++)box(stone,-6.5+i*.8,.1,z,.17,.1,1.55)
   for(let a of [-.55,.55])box(steel,0,.18,z+a,14,.08,.08)
  }
  box(stone,0,.22,0,14,.44,3)
  row(12,0,1,i=>box(amber,-6+i*1.05,.46,-1.31,1,.04,.12))
  row(6,1,2,i=>{box(steel,-5+i*2,1.65,.4,.12,2.49,.12);box(white,-5+i*2,2.89,.4,2,.14,2.44)})
  row(8,2,3,i=>{box(teal,-4.85+i*1.38,.86,-.33,.33,.84,.59);box(ink,-4.85+i*1.38,1.32,-.33,.36,.15,.6)})
  row(3,3,4,i=>{let x=-4.3+i*4.35;box(white,x,1.17,-2.75,4.24,1.84,1.56);windowRow(x-1.6,1.47,-1.947,5,.79);box(teal,x,.62,-1.94,4.23,.22,.05)})
 }else{
  // Ferry terminal and a cutaway of the passenger app.
  box(ink,0,.02,0,14,.05,8)
  for(let i=0;i<3;i++){
   let x=-5.4+i*2.15
   box(steel,x,1.22,-1.8,.23,2.44,.22);box(white,x,2.5,-1.8,2.19,.13,3.15)
   box(steel,x,.64,-.12,.61,1.28,.8);box(u>2.9?teal:amber,x,1.31,-.12,.55,.1,.79)
  }
  box(navy,3.48,2.92,-.92,3.42,5.82,.38);box(white,3.48,2.91,-.7,3.15,5.38,.09)
  row(6,0,1,i=>box(steel,3.48,4.91-i*.24,-.63,2.46,.12,.04))
  row(10,1,2,i=>box(teal,2.39+i*.24,2.84,-.63,.24,.89,.06))
  row(8,2,3,i=>box(ink,2.46+i*.29,1.73,-.63,.12+i%2*.09,.77,.07))
  row(10,3,4,i=>box(teal,2.4+i*.24,.84,-.63,.24,.37,.09))
  row(16,0,4,i=>box(i<8?amber:teal,-6+i%8*.75,.09,1+Math.floor(i/8)*.72,.59,.05,.13))
 }
 for(let i=0;i<80;i++)box(i<u*20?teal:steel,-6.8+i*.172,.08,4.92,.14,.08,.14)
 const count=party?8:3
 for(let j=0;j<count;j++){
  const g=group(site,party?(j-3.5)*1.13:([-5.8,4.9,-2.36][j]),id===4?.12:0,party?3.92-Math.cos(j)*.25:3.72+j*.17)
  g.rotation.y=party?.38-j*.08:j*1.52
  const skin=[0xb17a52,0xe6b28a,0x855338,0xd59874][j%4],shirt=[teal,ink,amber,steel,white,0xa85442][j%6]
  for(let side of [-1,1]){
   mesh(g,unit,navy,side*.1,.34,0,.135,.68,.19)
   mesh(g,unit,ink,side*.1,.06,.04,.16,.12,.29)
   const arm=group(g,side*.228,1.08,0)
   mesh(arm,unit,shirt,0,-.214,0,.118,.45,.16)
   mesh(arm,ball,skin,0,-.49,0,.073,.11,.08)
   motion.push(t=>arm.rotation.z=side*(party?2.54+.42*Math.sin(t*5+j):.14+.09*Math.sin(t*1.8+j)))
  }
  mesh(g,unit,shirt,0,.896,0,.38,.54,.24)
  mesh(g,ball,skin,0,1.35,0,.153,.201,.16)
  mesh(g,ball,id===2||id===3?amber:ink,0,1.482,-.02,.173,.104,.182)
  if(party)motion.push(t=>g.position.y=(id===4?.12:0)+.16*Math.max(0,Math.sin(t*5+j)))
 }
 if(party)for(let i=0;i<55;i++){
  const strip=box([0xffc448,0x2fb79e,0xff7654,white][i%4],Math.sin(i*17)*6,0,3+Math.sin(i),.085,.19,.023)
  motion.push(t=>{strip.position.y=7-((t*1.41+i*.87)%7);strip.rotation.set(i+t*2,t*3,i+t)})
 }
 return {scene,motion}
}
let renderer,frame,cache,angle=.32,zoom=1,active
const camera=new T.OrthographicCamera(-1,1,1,-1,.1,120)
export function mount(host,id,u,party,dusk){
 cancelAnimationFrame(frame)
 if(!host){active=null;return}
 try{
  if(!renderer){
   const surface=document.createElement('canvas')
   if(!surface.getContext('webgl2',{antialias:true}))throw new Error('Use canvas')
   renderer=new T.WebGLRenderer({canvas:surface,antialias:true,alpha:false})
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  }
 }catch{renderer=software()}
 const key=[id,u,party,dusk].join('/')
 if(cache?.id!==id){angle=.32;zoom=1}
 if(key!==cache?.key){
  cache?.scene.traverse(o=>o.shadow?.dispose())
  cache={...build(id,u,party,dusk),key,id}
 }
 const canvas=renderer.domElement
 canvas.setAttribute('aria-label','Drag to orbit the project. Double tap to reset.')
 host.prepend(canvas)
 let drag,last=0
 function paint(t){
  if(!host.isConnected)return
  frame=requestAnimationFrame(paint)
  if(t-last<(party?55:100)||document.hidden)return
  last=t
  const w=host.clientWidth,h=host.clientHeight
  if(!w||!h)return
  const scale=Math.min(2,devicePixelRatio,1150/w)
  if(canvas.width!==Math.floor(w*scale)||canvas.height!==Math.floor(h*scale))renderer.setSize(w*scale,h*scale,false)
  const half=Math.max(id===3?7.2:id===2?6.95:6.25,10.45*h/w)/zoom
  Object.assign(camera,{top:half,bottom:-half,left:-half*w/h,right:half*w/h})
  camera.position.set(Math.sin(angle)*24,14.4,Math.cos(angle)*24);camera.lookAt(0,id===3?2.12:id===2?2.16:1.55,0);camera.updateProjectionMatrix()
  for(let fn of cache.motion)fn(t/1000)
  renderer.render(cache.scene,camera)
 }
 active=n=>{if(n===0){angle=.32;zoom=1}else zoom=Math.min(2.2,Math.max(.7,zoom+n*.18));last=-100}
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(drag!=null){angle+=(drag-e.clientX)*.009;drag=e.clientX;last=-100}}
 canvas.onlostpointercapture=()=>drag=null
 canvas.ondblclick=()=>active(0)
 paint(performance.now()+100)
}
export const cameraControl=n=>active?.(n)

// Project the same scene graph on devices where GPU acceleration is disabled.
function software(){
 const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d')
 const light=new T.Vector3(-7,13,7).normalize(),local=new T.Matrix4(),point=new T.Vector3()
 const corners=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]
 const sides=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[0,1,5,4],[3,7,6,2]]
 const palette=new Map()
 function tint(c,f){
  const k=c+'-'+f
  if(!palette.has(k))palette.set(k,'rgb('+[16,8,0].map(n=>Math.min(255,Math.round(((c>>n)&255)*f))).join(',')+')')
  return palette.get(k)
 }
 return {domElement,setSize(w,h){domElement.width=w;domElement.height=h},render(scene,camera){
  const w=domElement.width,h=domElement.height,s=h/(2*camera.top),night=scene.background.getHex()===0x344961
  camera.updateMatrixWorld();scene.updateMatrixWorld()
  const view=camera.matrixWorldInverse,items=[],shade=[]
  ctx.fillStyle=night?'#293949':'#b9ccce';ctx.fillRect(0,0,w,h)
  const project=(x,y,z,m)=>{point.set(x,y,z).applyMatrix4(m);return [w/2+s*point.x,h/2-s*point.y,point.z]}
  const add=(pts,color)=>{let rgb=color.match(/\d+/g).map(Number);items.push({pts,color:rgb[0]|rgb[1]<<8|rgb[2]<<16|0xff000000})}
  scene.traverse(m=>{
   if(!m.isMesh)return
   local.multiplyMatrices(view,m.matrixWorld)
   const pos=m.matrixWorld.elements,base=m.material.color.getHex(),gain=night?.66:1
   const x=pos[12],y=pos[13],z=pos[14]
   if(m.scale.x>100){ctx.fillStyle=tint(base,gain);ctx.fillRect(0,0,w,h);return}
   const layer=z<-10?-100:y<.03?-65+y*10:0
   if(m.geometry===ball){
    const p=project(0,0,0,local),rx=s*m.scale.x,ry=s*m.scale.y
    const ring=Array.from({length:12},(_,k)=>[p[0]+rx*Math.cos(k*Math.PI/6),p[1]+ry*Math.sin(k*Math.PI/6),p[2]])
    for(let i=0;i<12;i++)add([ring[i],ring[(i+1)%12],[p[0],p[1],p[2]+m.scale.x]],tint(base,gain*(.95-.17*Math.sin(i*Math.PI/6+.9))))
    return
   }
   if(y>.65&&z>-8&&m.scale.y>1.3&&m.scale.x<4){
    const a=Math.max(.08,m.scale.x*.48),b=m.scale.y*.38
    shade.push([[x-a,z],[x+a,z],[x+a+b,z-b],[x-a+b,z-b]].map(([i,j])=>project(i,.11,j,view)))
   }
   const pts=corners.map(([a,b,c])=>project(a*(m.geometry===round?1:.5),b*.5,c*(m.geometry===round?1:.5),local))
   for(let j=0;j<6;j++){
    const poly=sides[j].map(k=>pts[k]),[a,b,c]=poly
    if((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]))continue
    const n=point.set(0,0,0).setComponent([2,0,1][j>>1],j%2?1:-1).transformDirection(m.matrixWorld)
    const bright=night&&base===0xffbc65?1.12:gain*(.74+.46*Math.max(0,n.dot(light))+.1*n.y)
    add(poly,tint(base,Math.round(bright*20)/20),layer)
   }
  })
  // Scan-convert faces with a depth buffer. This also handles long roofs and inset screens.
  const buffer=ctx.getImageData(0,0,w,h),pixels=new Uint32Array(buffer.data.buffer),depth=new Float32Array(w*h).fill(-1e5)
  function polygon(poly,color){
   const yy=poly.map(p=>p[1]),y0=Math.max(0,Math.ceil(Math.min(...yy))),y1=Math.min(h,Math.ceil(Math.max(...yy)))
   for(let y=y0;y<y1;y++){
    let left=Infinity,right=-Infinity,z0,z1
    for(let i=0;i<poly.length;i++){
     const a=poly[i],b=poly[(i+1)%poly.length]
     if((a[1]<=y)===(b[1]<=y))continue
     const f=(y-a[1])/(b[1]-a[1]),x=a[0]+f*(b[0]-a[0]),z=a[2]+f*(b[2]-a[2])
     if(x<left){left=x;z0=z}
     if(x>right){right=x;z1=z}
    }
    const start=Math.max(0,Math.ceil(left)),end=Math.min(w,Math.ceil(right)),dz=(z1-z0)/(right-left)
    let z=z0+(start-left)*dz
    for(let j=y*w+start,to=y*w+end;j<to;j++,z+=dz)if(z>=depth[j]){
     depth[j]=z
     pixels[j]=color||(((pixels[j]&0xfefefe)>>>1)+((pixels[j]&0xfcfcfc)>>>2)|0xff000000)
    }
   }
  }
  for(const item of items)polygon(item.pts,item.color)
  for(const poly of shade)polygon(poly,0)
  ctx.putImageData(buffer,0,0)
 }}
}
