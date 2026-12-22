// Animated sea chart, painted from a fixed seed and live tide clock.
const el=document.querySelector('#waves'),c=el.getContext('2d')
let w,h,d,crests=[],isles=[],routes=[],night=false,weather='',last=-1000
export const quiet=matchMedia('(prefers-reduced-motion: reduce)').matches
function resize(){
 d=Math.min(devicePixelRatio,1.6);w=innerWidth;h=innerHeight;el.width=w*d;el.height=h*d;c.setTransform(d,0,0,d,0,0)
 let seed=7;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 crests=Array.from({length:Math.min(600,w*h/2200)},()=>[rand()*w,rand()*h,rand()*8+1,rand()*6.28])
 trace()
}
export function trace(){
 isles=Array.from(document.querySelectorAll('.island')).map(a=>{let b=a.getBoundingClientRect();return [b.x+b.width*.5,b.y+b.height*.619,b.width*.46,b.height*.31]})
 routes=w<=680&&h>w?[0,1,3,2,4,5]:[0,1,2,5,4,3]
}
export function sky(dark,rain){night=dark;weather=rain;document.body.classList.toggle('dusk',night);document.body.classList.toggle('wet',!!weather);trace()}
function blob(x,y,a,b,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
function vessel(x,y,a,sc,t){
 c.save();c.translate(x,y);c.rotate(a);c.scale(sc,sc)
 c.strokeStyle='#c0fffa85';c.lineWidth=1.6
 for(let j=0;j<4;j++)for(let s of [-1,1]){
 c.beginPath();let l=-8-j*9-(t*9)%9;c.moveTo(l,s*(5-l*.19));c.lineTo(l-5,s*(5-(l-5)*.19));c.stroke()}
 blob(1,4,15,6,'#00497355')
 c.fillStyle='#153f53';c.beginPath();c.moveTo(-14,-6);c.lineTo(7,-6);c.lineTo(17,0);c.lineTo(7,6);c.lineTo(-14,6);c.fill()
 c.fillStyle='#fff9e2';c.fillRect(-13,-5,21,9);c.fillStyle='#ed6845';c.fillRect(-10,-4,9,7)
 c.fillStyle='#194461';c.fillRect(2,-4,3,6)
 c.restore()
}
function draw(ms){
 requestAnimationFrame(draw)
 if(document.querySelector('.hub,.workspace')||document.hidden||ms-last<(quiet?500:1000/25))return
 last=ms;let t=quiet?0:ms*.001
 c.clearRect(0,0,w,h)
 for(let j=0;j<7;j++){
 c.beginPath();c.moveTo(-30,j*h*.18)
 for(let i=0;i<30;i++){
 let x=i*w/28;c.lineTo(x,j*h*.18+Math.sin(j*.9+i*.6+t*.08)*h*.043+Math.cos(i*.32)*36)}
 c.lineTo(w+20,h+5);c.lineTo(-5,h+5);c.fillStyle=j%2?'#15fbdb09':'#042b790a';c.fill()
 }
 for(let [x,y,a,b] of isles){
 if(a<1)continue
 let g=c.createRadialGradient(x,0,0,x,0,a*1.35)
 g.addColorStop(0,'#1ad1b7');g.addColorStop(.68,'#45e2c6bd');g.addColorStop(1,'#27cfcc00')
 c.save();c.translate(0,y);c.scale(1,b/a);blob(x,0,a*1.36,a*1.36,g);blob(x+4,0,a*.97,a*.98,'#09647b91')
 for(let j=0;j<2;j++){
 c.beginPath()
 for(let n=0;n<=90;n++){
 let q=n/90*Math.PI*2,r=a*(1.008+j*.101+.018*Math.sin(t+q*4)+.037*Math.sin(q*7+x))
 c.lineTo(x+Math.cos(q)*r,Math.sin(q)*r)}
 c.setLineDash([12,5,2,13,31,9]);c.lineWidth=j?1.5:3;c.lineDashOffset=t*5;c.strokeStyle=j?'#cbfff958':'#ecfff7a6';c.stroke()
 } c.restore()
 }
 if(isles.length>=6){
 c.save();c.strokeStyle='#e3fdf2be';c.lineWidth=2.2;c.setLineDash([5,8]);c.lineDashOffset=-t*4;c.lineCap='round'
 for(let i=0;i<5;i++){
 let [x,y,a]=isles[routes[i]],[u,v]=isles[routes[i+1]];c.beginPath();c.moveTo(x,y)
 c.bezierCurveTo(x+(u-x)*.48+a*(i===2?.7:0),y-a*.74,u-(u-x)*.34,v+a*.7,u,v);c.stroke()
 }
 c.restore()
 }
 for(let [x,y,l,v] of crests){
 let f=Math.sin(t*.91+v);c.strokeStyle='rgba(233,255,255,'+(.18+f*.115)+')';c.lineWidth=1.6;c.beginPath();c.moveTo(x+f*4,y);c.lineTo(x+f*4+l*1.7,y-.9);c.stroke()
 if(l>8&&f>.78){let s=(f-.78)*22;c.fillStyle='#fffbdede';c.beginPath();c.moveTo(x-s,y);c.lineTo(x-.23*s,y-s*.28);c.lineTo(x,y-1.42*s);c.lineTo(x+.26*s,y-.24*s);c.lineTo(x+s,y);c.lineTo(x+s*.18,y+s*.29);c.lineTo(x,y+s*1.4);c.lineTo(x-s*.22,y+s*.32);c.fill()}
 }
 for(let i=0;i<3;i++)vessel((w*(.19+i*.352)+t*9)%(w+100)-50,h*[.476,.863,.128][i]+Math.sin(.21*t+i)*11,.08*Math.cos(t*.21+i),w>690?.98:.64,t)
 for(let j=0;j<5;j++){
 let x=((t*19+j*19+w*.545)%(w+120))-30,y=h*.32+Math.cos(t*.41)*16+Math.abs(j-2)*14
 c.strokeStyle='#fcffff';c.lineWidth=2.1;c.lineCap='round';c.beginPath();let a=Math.cos(t*2.7+j)*2;c.moveTo(x-6,y-2-a);c.lineTo(x,y+1);c.lineTo(x+6,y-2-a);c.stroke()
 }
}
resize();addEventListener('resize',resize);requestAnimationFrame(draw)

