import {portraits} from './portraits.mjs'
import * as T from './vendor/three.module.min.js'
import {crew} from './stories.mjs'
let renderer
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
export function stage(host,id,phase,cast,onMeet,dusk,info){
 const room=document.createElement('div')
 room.className='suite'+(dusk?' late':'')
 const person=n=>'<button data-a="'+(n?'person:'+n:'coach')+'"><img draggable="false" alt="" src="'+portraits[n]+'"><span>'+crew[n][0]+'</span></button>'
 room.innerHTML='<div class="wall"><section class="display"><div class="line"><strong>'+info.name+'</strong><span>'+info.tag+'</span></div><div class="feeds">'+(id?person(2*id)+person(2*id+1):person(0)+person(1))+
 '<button class="folder" data-a="'+(id?'docs':'map')+'"><img draggable="false" alt="" src="art/site'+(id||1)+'.webp"><span>'+(id?'Project file':'Projects')+'</span></button></div><div class="line readout">'+info.status+'</div></section></div>'
 host.prepend(room)
 const wall=room.querySelector('.wall'),display=room.querySelector('.display')
 let yaw=0,pitch=-.025,zoom=1,dead=false,drag,texture,canvas
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(),geo=new T.SphereGeometry(30,128,80).scale(-1,1,1)
 const uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+(uv.getX(i)-.5)*1.78,.5+(uv.getY(i)-.5)*1.38)
 const mat=new T.MeshBasicMaterial(),sphere=new T.Mesh(geo,mat)
 sphere.rotation.y=-Math.PI/2
 scene.add(sphere)
 try{renderer??=new T.WebGLRenderer({antialias:true,alpha:true})}catch{}
 if(renderer){
  canvas=renderer.domElement
  renderer.setPixelRatio(Math.min(2,devicePixelRatio))
  texture=new T.TextureLoader().load('art/room.webp',t=>{
   if(dead)return
   t.colorSpace=T.SRGBColorSpace
   mat.map=t;mat.needsUpdate=true
   room.prepend(canvas);draw()
  })
 }
 function draw(){
  const w=room.clientWidth,h=room.clientHeight
  if(!w||!h||dead)return
  const f=Math.min(w*.61,h*.8)*zoom
  room.style.backgroundSize=2*Math.PI*f/1.78+'px '+Math.PI*f/1.38+'px'
  room.style.backgroundPosition='calc(50% + '+yaw*f+'px) calc(50% + '+pitch*f+'px)'
  wall.style.perspective=f+'px'
  display.style.transform='rotateX('+pitch+'rad) rotateY('+yaw+'rad) translate3d(0,-184px,-1000px)'
  if(!canvas?.isConnected){
   display.style.transform='translate('+yaw*f+'px,'+(pitch-.184)*f+'px) scale('+f/1000+')'
   return
  }
  eye.aspect=w/h;eye.fov=360/Math.PI*Math.atan(h/(2*f))
  eye.rotation.set(-pitch,yaw,0,'YXZ')
  eye.updateProjectionMatrix()
  renderer.render(scene,eye)
 }
 function resize(){if(canvas)renderer.setSize(room.clientWidth,room.clientHeight,false);draw()}
 const observer=new ResizeObserver(resize);observer.observe(room);resize()
 function camera(n){
  if(!n){yaw=0;pitch=-.025;zoom=1}
  else zoom=clamp(zoom+n*.18,.85,1.65)
  draw()
 }
 function pan(x,y){
  yaw=clamp(yaw+x,-.94,.94);pitch=clamp(pitch+y,-.3,.38);draw()
 }
 room.tabIndex=0;room.setAttribute('aria-label','Meeting room. Drag or use arrow keys to look around. Home resets the view.')
 room.onkeydown=e=>{
  const dir={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1],w:[0,-1],s:[0,1],a:[1,0],d:[-1,0]}[e.key]
  if(dir){e.preventDefault();pan(dir[0]*.1,dir[1]*.1)}
  if(e.key==='Home')camera(0)
 }
 room.onfocusin=e=>{if(e.target.closest('button')&&e.target.matches(':focus-visible'))camera(0)}
 room.onpointerdown=e=>{
  if(e.target.closest('button'))return
  room.setPointerCapture(e.pointerId);drag=e
 }
 room.onpointermove=e=>{
  if(drag?.pointerId!==e.pointerId)return
  const f=Math.min(room.clientWidth*.61,room.clientHeight*.8)*zoom
  pan((e.clientX-drag.clientX)/f,(e.clientY-drag.clientY)/f);drag=e
 }
 room.onlostpointercapture=()=>drag=null
 room.onwheel=e=>{if(!e.ctrlKey){e.preventDefault();camera(-Math.sign(e.deltaY))}}
 return {web:!!renderer,camera,meet:onMeet,dispose(){
  dead=true;observer.disconnect();geo.dispose();mat.dispose();texture?.dispose();room.remove()
 }}
}
