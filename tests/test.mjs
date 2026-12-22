import {projects,roles,crew,tasks,rounds,fresh,apply,proceed,win,due,outcome,planned,earned,support} from '../stories.mjs'
import {bank} from '../questions.mjs'
import {island,actor} from '../models.mjs'
import assert from 'node:assert/strict'
import {portraits} from '../portraits.mjs'
import {statSync} from 'node:fs'
for(const k of ['index.html','main.mjs','study.mjs','kit.mjs','seascape.mjs','style.css','stage.mjs','bay.svg'])assert.ok(statSync(''+k).size)
let tries=0
for(const p of projects){
 let won=0,total=0
 for(let r=0;r<4;r++)for(let s=r+1;s<4;s++)for(let path=0;path<81;path++){
 const a=fresh()
 a.plan=[r,s]
 for(let j=0;j<4;j++){
 a.stage='choose';a.heard=[0,1]
 const choice=Math.floor(path/3**j)%3
 apply(p,a,choice);apply(p,a,choice)
 assert.equal(a.log.length,j+1);assert.equal(a.stage,'result')
 assert.equal(a.log[j].talked.length,2)
 assert.equal(a.log[j].week,due(p,a))
 assert(a.log[j].week>(a.log[j-1]?.week||0))
 assert(earned(p,a)>0&&earned(p,a)<=p.budget)
 assert(planned(p,due(p,a))>0&&planned(p,due(p,a))<=100)
 if(j<3){
  for(let opt=0;opt<=2;opt++){
   const attempt=structuredClone(a)
   const got=support(p,attempt,opt)
   if(got){
    assert.equal(due(p,attempt),attempt.log[j].week)
    assert.equal(attempt.cost,attempt.log.reduce((n,x)=>n+x.price,0))
    assert(attempt.cost>a.cost&&attempt.cost<=p.budget)
    assert(outcome(p,attempt)>=outcome(p,a))
    assert.equal(support(p,attempt,0),false)
   }else assert.deepEqual(attempt,a)
  }
 }
 assert.equal(rounds[p.id-1][j].acts[choice].length,2)
 assert(tasks[a.log[j].task]&&Number.isFinite(a.cost)&&a.cost>0)
 assert(due(p,a)>0&&a.team>0&&outcome(p,a)>=p.start)
 proceed(a)
 }
 assert.equal(a.stage,'done')
 assert.equal(a.cost,a.log.reduce((x,v)=>x+v.price,0))
 if(path===0)assert(win(p,a))
 if(path===80){assert(!win(p,a));assert.equal(outcome(p,a),p.start)}
 if(win(p,a))won++
 total++;tries++
 }
 console.log(p.name,won,'winning paths out of',total)
}
for(let id=0;id<=6;id++)for(let k=id?0:2;k<=2;k++){
 assert(statSync(id ? 'art/site'+id+'.webp' : 'art/room.webp').size>1000)
 const model=island(id,k)
 model.updateMatrixWorld();model.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
}
for(let i=0;i<crew.length;i++){
 assert(portraits[i].startsWith('data:image/webp;base64,') && portraits[i].length>1000)
 const person=actor(i);for(let bone of ['head','legL','legR','armL','armR'])assert(person.getObjectByName(bone))
}
assert.equal(bank.length,108);assert.equal(new Set(bank.map(q=>q.text)).size,108)
for(let z of bank){assert.equal(new Set(z.options).size,3,z.text);assert(tasks[z.task]&&z.why)}
assert.equal(new Set(bank.map(q=>q.task)).size,26)
console.log('PASS',tries,'finished playthroughs, 19 sets, 14 characters, 108 exercises, 26 tasks')

import {field,clauses,mood,gate,decideGate,mediate,ready,verify,verified} from '../field.mjs'
let runs=0
for(const p of projects)for(const path of [0,1])for(const board of [0,1,2])for(const settle of [0,1,2])for(const check of [false,true])for(const listen of [false,true]){
 let r={...fresh(),path,plan:[0,2],proof:[0,1,2,3]}
 assert.equal(clauses(p).length,8)
 assert.equal(field[p.id-1].length,20)
 assert(gate(p,r).line!==gate(p,{...r,path:1-path}).line)
 for(let i=0;i<4;i++){
  r.stage='choose';r.heard=listen?[0,1]:[0];apply(p,r,0)
  if(check){verify(p,r,0);verify(p,r,0)}
  if(i===1){decideGate(p,r,board);decideGate(p,r,board)}
  if(i===2){mediate(p,r,settle);mediate(p,r,settle)}
  assert.equal(verified(r),check?i+1:0)
  assert.equal(r.log[i].week,due(p,r))
  assert.equal(r.cost,r.log.reduce((t,e)=>t+e.price,0))
  assert.equal(r.log[i].metric,outcome(p,r))
  proceed(r)
 }
 assert.equal(ready(r),check&&board!==2)
 if(!listen)assert(mood(r,1)<mood(r,0))
 runs++
}
console.log('PASS',runs,'board, conflict, acceptance and trust scenarios')

import {cases,cast} from '../assignments.mjs'
import {charter,meeting,joinReview,launchable,titles} from '../kickoff.mjs'
const allPeople=new Set()
for (const p of projects) {
 const members=cast(p)
 assert.equal(members.length,8)
 for (const x of members) {
   allPeople.add(x.name)
   assert.ok(x.role&&x.org&&x.line&&x.remit)
   assert.ok(portraits[x.idx].startsWith('data:image/webp;base64,') && portraits[x.idx].length>1000)
 }
 assert.equal(cases[p.id-1].partners.length,4)
 let first=fresh(),html=meeting(p,first,true)
 for(const t of ['Project charter',p.client,titles[p.id-1],p.start+p.unit+' → '+p.target+p.unit,cases[p.id-1].case,cases[p.id-1].mandate,members[0].name,field[p.id-1][5]])assert.ok(html.includes(t),t)
 assert.ok(!launchable(first))
 for(let partner=0;partner<4;partner++)for(const path of [0,1]){
  const r={...fresh(),discussed:[],partner,path,plan:[0,1]}
  for(const intro of [0,1,2,3]){
    r.intro=intro
    const text=meeting(p,r,true)
    assert.ok(!text.includes('undefined'));assert.equal(launchable(r),intro===3)
    if(intro===1)for(const m of members)assert.ok(text.includes(m.name))
  }
  for (let i=0;i<4;i++){
    r.stage='talk';r.heard=[0,1];joinReview(p,r);joinReview(p,r)
    assert.equal(r.proof?.includes(i)??false,i===partner)
    r.stage='choose';apply(p,r,i===partner?1:0)
    if(i===partner){
      let before=r.cost
      verify(p,r,true);assert.equal(r.cost,before);assert.ok(r.log[i].guest&&r.log[i].verified)
    }else{r.proof??=[];r.proof.push(i);verify(p,r,false)}
    if(i===1)decideGate(p,r,0)
    if(i===2)mediate(p,r,0)
    proceed(r)
  }
  assert.equal(verified(r),4);assert.ok(charter(p,r).includes('Authorised'));assert.equal(r.stage,'done')
 }
}
assert.equal(allPeople.size,48)
console.log('PASS 6 complete charters · 48 unique project roles and reviewer paths')
for(const p of projects)for(const [i,q] of rounds[p.id-1].entries()){
 const reactions=cases[p.id-1].updates[i]
 assert.equal(reactions.length,q.acts.length)
 assert.ok(reactions.every(x=>typeof x==='string'&&x.length>35))
}
import {board,render,step,settle,audit} from '../delivery.mjs'
for(const p of projects)for(const rapid of [true,false]){
 const r={...fresh(),path:0,plan:[0,1]}
 for(let i=0;i<4;i++){
 r.stage='choose';r.heard=[0,1]
 const w=board(p,r)
 audit(p,r,'-1');assert.ok(!w.checked)
 audit(p,r,String([45,27,2.5,10,9,155,.8,86,8,22,42,3,100,3400,672,75,14,25,500,6,1,5,15,87.6][4*(p.id-1)+i]));assert.ok(w.checked)
 step(p,r,'release');assert.ok(!w.closed)
 while(!w.closed){
 if(w.turn===2)step(p,r,"respond",0)
 assert.ok(w.turn<26)
 assert.ok(!render(p,r).includes('undefined'))
 for(let k=0;k<5;k++)if(rapid||!w.slots.length)step(p,r,'slot',k)
 step(p,r,'focus',rapid?1:2);step(p,r,'run');step(p,r,'release')
 }
 apply(p,r,0);settle(p,r);settle(p,r);proceed(r)
 }
 assert.equal(r.stage,'done');assert.equal(r.cost,r.log.reduce((n,x)=>n+x.price,0))
}
console.log('PASS delivery boards and financial reconciliation across 12 runs')
import {restart} from '../restart.mjs'
for(const p of projects)for(const stage of ['brief','plan','talk','choose','result','done']){
 const data={runs:{other:{stage:'plan'},[p.id]:{...fresh(),stage,partner:2,path:1,boards:[{}],cost:15,plan:[2,3],intro:3}},completed:{1:true}}
 restart(data,p)
 assert.deepEqual(data.runs.other,{stage:'plan'})
 assert.equal(data.completed[1],true)
 const {previous,visit,...reset}=data.runs[p.id]
 assert.deepEqual({...reset,visit},{...fresh(),visit:1});assert.equal(visit,1);assert.equal(Boolean(previous),stage==='done')
}
console.log('PASS 36 mission restart cases')

import {build} from '../site3d.mjs'
import {checkRecord,evidence} from '../acceptance.mjs'
import {actions} from '../decisions.mjs'
assert.equal(evidence.length,24)
assert.equal(actions.filter(([a,b,c])=>a.length>Math.max(b.length,c.length)).length,8)
for(const p of projects){
 const run={...fresh(),path:0,partner:0,plan:[2,3],proof:[0,1,2,3]}
 for(let i=0;i<4;i++){
  const w=board(p,run)
  run.stage='choose';run.heard=[0,1]
  while(!w.closed){
   assert(w.turn<8)
   if(w.turn===2){
    assert(render(p,run).includes('work:respond'))
    step(p,run,'run');assert.equal(w.turn,2)
    step(p,run,'respond',i<2?0:1)
    step(p,run,'respond',2);assert.equal(w.action.fee,0)
   }
   const available=k=>w.left[k]&&w.links[k].every(j=>!w.left[j])
   const a=[0,3,5].find(available),b=[1,2,4].find(available)
   if(a==null&&!w.lead)step(p,run,'swap')
   for(const k of [a,b])if(k!=null)step(p,run,'slot',k)
   step(p,run,'focus',[[3,0],[0,3],[0,3],[2,0,3],[3,0],[0,2,3]][p.id-1][w.turn]??2)
   step(p,run,'run');step(p,run,'release')
  }
  apply(p,run,0);settle(p,run)
  assert.equal(checkRecord(p,run,1),false)
  assert.equal(checkRecord(p,run,0),true)
  verify(p,run,0)
  if(i===1)decideGate(p,run,0)
  if(i===2)mediate(p,run,0)
  proceed(run)
 }
 assert(ready(run));run.handover={open:false}
 assert(win(p,run));assert(run.team<100)
 assert(!win(p,{...run,handover:{open:true}}))
 assert(!win(p,{...run,late:1}))
 for(let frame=0;frame<=16;frame++){
  const x=build(p.id,frame/4,frame===16,frame%2===0)
  x.motion.forEach(fn=>fn(1.7));x.scene.updateMatrixWorld()
  x.scene.traverse(m=>assert(m.matrixWorld.elements.every(Number.isFinite)))
 }
}
console.log('PASS 102 3D snapshots · 24 interrupted boards, evidence corrections and six accepted handovers')
import {pickVoice,profile} from '../voices.mjs'
const samples=['Daniel','Samantha','Bells','Microsoft David','Microsoft Zira','Unknown'].map(name=>({name,voiceURI:name,lang:'en-US'}))
for(const person of projects.flatMap(p=>cast(p))){
 const i=person.idx, female=profile(i)==='F'
 const voice=pickVoice(samples,i)
 assert((female?['Samantha','Microsoft Zira']:['Daniel','Microsoft David']).includes(voice.name))
 assert.equal(pickVoice([...samples].reverse(),i),voice)
 assert.equal(pickVoice([samples[female?0:1],samples[2],samples[5]],i),null)
 assert.equal(pickVoice([],i),null)
}
assert.equal(pickVoice(samples,0,{voiceF:'Daniel'}).name,'Microsoft Zira')
assert.equal(pickVoice(samples,3,{voiceM:'Unknown'}).name,'Unknown')
console.log('PASS 48 cast voices · reordered lists, missing voices and manual options')
