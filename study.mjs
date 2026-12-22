import {tasks,rounds,projects,domain} from './stories.mjs'
import {bank,mix} from './questions.mjs'
import {button as b,ico,meter,pct} from './kit.mjs'
export function study({data,save,show,close,trophy,notice}){
 let tick,vote,filter='All topics'
 const opt=(act,t,sel=false)=>b('exam:'+act,t,'option choice '+(sel?'picked':''),'aria-pressed="'+sel+'"')
 const main=(act,t,disable=false)=>b('exam:'+act,t,'primary',disable?'disabled':'')
 const tab=(act,t)=>b('exam:'+act,t)
 function home(){
 clearInterval(tick)
 if(data.test){resume();return}
 let missed=Object.entries(data.mistakes||{}).filter(x=>x[1]).length
 show('Exam practice',`<p>Practise with ${bank.length} original exercises, including scenarios from all six projects, concept checks and calculation variants. Answers stay hidden until submission.</p>
 <small>Choose a focus</small><div class="pills">${['All topics','People','Process','Business Environment'].map((n,i)=>b('exam:filter'+i,n,n===filter?'on':'secondary')).join('')}</div>
 ${main('start','Five questions')}${tab('mock','Timed practice · 20 questions in 25 min')}${missed?tab('miss','Review missed questions ('+missed+')'):''}${data.lastTest?tab('review','See last results'):''}
 <p class="fine">This independent study bank covers 26 task areas. It does not predict an exam result.</p>`,'Independent PMP practice')
 }
 function start(action){
 const t=action==='mock',pool=(action==='miss'?bank.filter(z=>data.mistakes[z.id]):bank.filter(z=>filter==='All topics'||domain(z.task)===filter))
 if(!pool.length)return home()
 const qs=mix(pool).slice(0,t?20:5).map(z=>({id:z.id,order:mix([0,1,2]),answer:null}))
 data.test={qs,pos:0,ends:t?Date.now()+1500000:0};save();resume()
 }
 function resume(){
 clearInterval(tick)
 const a=data.test;if(!a)return home()
 if(a.ends&&Date.now()>=a.ends)return finish(true)
 const u=a.qs[a.pos],z=bank[u.id],n=a.qs.length,count=a.qs.filter(v=>v.answer!==null).length
 const all=a.pos===n-1
 show('Question '+(a.pos+1)+' of '+n,`<div class="split"><small>${z.kind}</small><b id="timer">${count} marked</b></div>
 ${meter(count,n)}<p><b>${z.text}</b></p>
 <div class="choices">${u.order.map(i=>opt('pick'+i,z.options[i],u.answer===i)).join('')}</div>
 <div class="actions">${a.pos>0?tab('prev','Previous'):''}${all?main('submit','Submit all '+n,count<n):main('next','Next question',u.answer===null)}</div>
 ${a.ends?tab('submit','Finish timed practice'):''}${tab('end','End practice early')}`,'Exam practice')
 if(a.ends){
 const clock=()=>{if(!data.test)return;let left=Math.ceil((a.ends-Date.now())/1000);let timer=document.getElementById('timer');if(left<=0){clearInterval(tick);if(timer)finish(true);return}if(timer)timer.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' left'}
 clock();tick=setInterval(clock,500)
 }
 }
 function finish(expired=false){
 clearInterval(tick)
 const a=data.test;if(!a)return
 let n=0;data.mistakes??={}
 for(let u of a.qs){
 let z=bank[u.id],right=u.answer===0
 if(right)n++
 data.mistakes[u.id]=!right
 if(u.answer!==null)data.mastery[z.task]=true
 let k=data.answers[z.task]??={total:0,good:0}
 k.total++;if(right)k.good++
 }
 data.lastTest={qs:a.qs,n,expired};data.test=null;data.past.push(n+'/'+a.qs.length)
 trophy(8);if(n===a.qs.length)trophy(9);save();review()
 }
 function review(){
 const a=data.lastTest;if(!a)return home()
 let by=['People','Process','Business Environment'].map(k=>[k,a.qs.filter(v=>domain(bank[v.id].task)===k)]).filter(x=>x[1].length)
 show(a.n+' / '+a.qs.length+' correct',`<p>${a.expired?'Time is up. ':''}Open a question to compare your answer and the reasoning.</p>
 <div class="facts">${by.map(([k,L])=>'<div>'+k+'<b>'+L.filter(u=>u.answer===0).length+'/'+L.length+'</b></div>').join('')}</div>
 ${a.qs.map((u,i)=>{const z=bank[u.id];return `<details><summary>${u.answer===0?'✓':'Review'} · ${i+1}. ${tasks[z.task]}</summary><p>${z.text}</p><p>Your choice · ${z.options[u.answer]||'Not answered'}</p><p><strong>Suggested answer</strong> · ${z.options[0]}</p><p>${z.why}</p></details>`}).join('')}${main('home','Back to Exam practice')}`,'Answer review')
 }
 function table(){
 vote={id:Math.floor(Math.random()*24),count:2,list:[],order:mix([0,1,2])}
 show('Group session','<p>Gather around one phone. Each player gets a private turn to make the same project decision. Compare your choices after everyone votes.</p><div class="choices">'+[2,3,4,5,6].map(i=>tab('party'+i,i+' players')).join('')+'</div>','Pass and play')
 }
 function group(ready){
 const v=vote,i=Math.floor(v.id/4),z=rounds[i][v.id%4],tag=projects[i].name+' · Group session'
 if(v.list.length===v.count){
 trophy(10);save()
 show('Discuss your calls','<p>'+z.problem+'</p>'+v.order.map(k=>'<div class="lesson"><small>'+v.list.filter(n=>n===k).length+' of '+v.count+' votes</small><p><strong>'+z.acts[k][0]+'</strong></p><p>'+z.acts[k][1]+'</p></div>').join('')+'<h3>'+z.concept+'</h3><p>'+z.lesson+'</p>'+main('group','Another case'),tag);return
 }
 let who='Player '+(v.list.length+1)
 if(!ready){show('Pass to '+who,'<p>Keep earlier choices private until everyone has voted.</p>'+main('ready','I’m ready'),tag);return}
 show(z.headline,'<p>'+z.problem+' '+z.lines[0]+'</p><div class="choices">'+v.order.map(k=>opt('vote'+k,z.acts[k][0])).join('')+'</div>',tag+' · '+who)
 }
 return function run(a,v){
 if(a==='practice'||v==='home')home()
 else if(a==='round'||v==='group')table()
 else if(v.startsWith('party')){vote.count=+v.at(-1);group(true)}
 else if(v==='ready')group(true)
 else if(v.startsWith('vote')){vote.list.push(+v.at(-1));group(false)}
 else if(v.startsWith('filter')){filter=['All topics','People','Process','Business Environment'][+v.at(-1)];home()}
 else if(['start','mock','miss'].includes(v))start(v)
 else if(v==='submit')finish()
 else if(v==='review')review()
 else if(v==='end'){clearInterval(tick);show('End this practice?','<p>Unsubmitted answers in this set will be discarded.</p>'+main('resume','Keep practising')+tab('cancel','Discard this set'),'Exam practice')}
 else if(v==='cancel'){data.test=null;save();home()}
 else if(data.test){
 let t=data.test;if(v.startsWith('pick'))t.qs[t.pos].answer=+v.at(-1)
 if(v==='prev')t.pos--
 if(v==='next')t.pos++
 save();resume()
 }
 }
}
