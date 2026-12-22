import {portraits} from './portraits.mjs'
import {english,pickVoice} from './voices.mjs'
const icons={
 map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17 M15 5v17',
 office:'M4 21V4h11v17 M15 10h5v11 M2 21h20 M8 8h3 M8 12h3 M8 21v-5h3v5',
 group:'M16 21v-2a6 6 0 00-6-6H8a6 6 0 00-6 6v2 M13 6.5a4 4 0 11-8 0 4 4 0 018 0 M17 3a4 4 0 010 7 M18 14a5 5 0 014 5v2',
 learn:'M3 4a12 12 0 019 2 12 12 0 019-2v15a12 12 0 00-9 2 12 12 0 00-9-2z M12 6v15',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 cup:'M7 3h10v6a5 5 0 01-10 0z M7 5H3v2q0 5 5 5 M17 5h4v2q0 5-5 5 M12 14v5 M7 21h10 M10 19h4',
 music:'M9 17V5l12-3v12 M9 9l12-3 M9 17a3.5 3 0 11-7 0 3.5 3 0 017 0 M21 14a3.5 3 0 11-7 0 3.5 3 0 017 0',
 sound:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6 M19 6q6 6 0 12',
 off:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6 M16 15l6-6',
 menu:'M4 6h16M4 12h16M4 18h16',close:'M6 6l12 12M6 18L18 6',
 yes:'M4 13l5 5L20 6',play:'M7 4v16l13-8z', redo:'M4 10a8.6 8.6 0 118 11 8 8 0 01-8-5 M4 4v6h6',
 talk:'M21 11a9 8 0 01-9 8H9l-5 3 .7-6A8 8 0 013 11a9 8 0 0118 0 M8 11h.2M12 11h.2M16 11h.2',
 pin:'M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1116 0 M15 10a3 3 0 11-6 0 3 3 0 016 0',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 sun:'M17 12a5 5 0 11-10 0 5 5 0 0110 0 M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
 moon:'M21 14A9 9 0 1110 3a8 8 0 0011 11',
 board:'M9 4H5v17h14V4h-4 M9 2h6v4H9z M9 11h6M9 16h6',
 graph:'M4 3v18h17M8 16v-3 M13 16V9M18 16V5',
 clock:'M21 12a9 9 0 11-18 0 9 9 0 0118 0 M12 6v6l4 2',
 ring:'M21 12a9 9 0 11-18 0 9 9 0 0118 0 M16 12a4 4 0 11-8 0 4 4 0 018 0 M5.5 5.5l3.5 3.5M15 15l3.5 3.5M5.5 18.5L9 15M15 9l3.5-3.5',
 flag:'M5 22V4c4-5 8 5 15 0v10c-7 5-11-5-15 0',
}
export const ico=(k,n=22)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(['play'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
export const face=(i,sz=60)=>'<img class="face" alt="" width="'+sz+'" height="'+sz+'" src="'+portraits[i]+'">'
export const button=(a,txt,cls='secondary',more='')=>'<button class="'+cls+'" data-a="'+a+'" '+more+'>'+txt+'</button>'
export const iconBtn=(a,k,title,cls='round')=>button(a,ico(k),cls,'aria-label="'+title+'" title="'+title+'"')
export const money=n=>(n<0?'−':'')+'€'+(Math.abs(n)>=1000?+(Math.abs(n)/1000).toFixed(3)+'m':Math.abs(n).toLocaleString('en-GB')+'k')
export const pct=(n,total)=>Math.round(n/Math.max(1,total)*100)
export const meter=(v,cap=100)=>'<span class="meter"><i style="width:'+Math.min(100,pct(v,cap))+'%"></i></span>'
export function audio(opt){
 let ctx,timer,master,step=0,mode=0,last='',speaker=0
 const synth=window.speechSynthesis
 function enable(){try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume()?.catch(()=>{});master.gain.value=opt.volume/100}catch{}}
 function note(m,len,vol,delay=0,wave='sine'){
 if(!ctx||document.hidden)return
 let n=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+delay
 n.type=wave;n.frequency.value=440*2**((m-69)/12)
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(vol,t+.023);gain.gain.exponentialRampToValueAtTime(.0001,t+len)
 n.connect(gain);gain.connect(master);n.start(t);n.stop(t+len+.01)
 }
 function tune(){
 const i=step++%32,b=[0,5,-3,7][Math.floor(i/8)]+[60,62,55,59,57,65,58][mode]
 if(i%8===0){note(b-12,1.67,.092);note(b+7,1.34,.039);note(b+12,1.16,.031)}
 if(i%2===0||i===15)note(b+[0,7,12,16,19,7,12,19][(i+(mode*3)+Math.floor(i/8))%8],.68,.053,0,'triangle')
 }
 function music(m=mode){mode=m;clearInterval(timer);step=0;if(!opt.music)return;enable();tune();timer=setInterval(tune,[211,167,245,219,179,156,193][mode])}
 let pending
 function stop(){pending=null;synth?.cancel()}
 function voicesForSettings(group){return english(synth?.getVoices()||[],group)}
 function play(i,t,force){
  const voice=pickVoice(synth.getVoices(),i,opt)
  if(!voice){
   if(force)document.dispatchEvent(new Event('voiceunavailable'))
   return
  }
  const u=new SpeechSynthesisUtterance(t)
  u.voice=voice;u.lang=voice.lang;u.rate=.95+i%3*.02;u.pitch=1;u.volume=.96;synth.speak(u)
 }
 synth?.addEventListener?.('voiceschanged',()=>{
  if(pending&&synth.getVoices().length){const args=pending;pending=null;play(...args)}
 })
 function speak(i,t,force=false){
 last=t;speaker=i;stop()
 if(!opt.voice&&!force)return
 if(!synth||!window.SpeechSynthesisUtterance)return
 if(!synth.getVoices().length){
  pending=[i,t,force]
  const current=pending
  setTimeout(()=>{if(pending===current){pending=null;play(i,t,force)}},900)
  return
 }
 play(i,t,force)

 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return {enable,stop,speak,voicesForSettings,music,replay(){speak(speaker,last,true)},success(){enable();[60,64,67,72].forEach((m,i)=>note(m,.71,.1,.085*i))},tap(){if(opt.fx){enable();note(71,.128,.077)}},voices:!!synth}
}
