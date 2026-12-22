import {roles,crew,tasks,domain,projects,rounds,fresh,outcome,due,win,endText,apply,proceed,planned,earned,supportOptions,support} from './stories.mjs'
import {ico,face,button as b,iconBtn as ib,money,meter,pct,audio} from './kit.mjs'
import {trace,sky} from './seascape.mjs'
import {study} from './study.mjs'
const $=q=>document.querySelector(q),bar=$('#bar'),world=$('#world'),guide=$('#guide'),sheet=$('#sheet'),panel=$('#panel')
const key='projectBay.1'
let data,available=true
try{data=JSON.parse(localStorage.getItem(key))}catch{}
data??={runs:{},completed:{},last:1,mastery:{},answers:{},past:[],trophies:[],opt:{fx:false,voice:true,music:false,volume:46,dusk:false},talked:[],events:[]}
// Rebuild the old finish-only promotion record from recoverable successful handovers.
if(!data.earnedRanks){
 const wins=projects.filter(p=>data.runs[p.id]?.stage==='done'&&win(p,data.runs[p.id]))
 data.completed=Object.fromEntries(wins.map(p=>[p.id,true]))
 data.trophies=data.trophies.filter(n=>n<3||n>7||n===7&&wins.length===6||n!==7&&wins.some(p=>n!==5||data.runs[p.id].team>=90))
 data.earnedRanks=true
}
const sound=audio(data.opt)
let id=-1,p,r,level,envId=0,timer,audioText='',activeSheet='',confirmPlan=[],enabled=false
const pick=()=>r?.log.length||0,round=()=>rounds[id-1]?.[Math.min(3,pick())],finished=()=>Object.keys(data.completed).length,rank=()=>roles[Math.min(5,Math.floor(finished()*5/6+.49))]
function notice(t){let n=$('#notice');n.textContent=t;n.className='up';clearTimeout(timer);timer=setTimeout(()=>n.className='',2700)}
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch{if(available)notice('Storage unavailable. Progress lasts for this tab.');available=false}}
let siteModule,siteTicket=0
function siteLevel(){
 const i=pick(),w=r.boards?.[i]
 if(i===4||!w)return i
 return i+Math.max(0,Math.min(.96,.96*(1-w.left.slice(0,5).reduce((a,b)=>a+b,0)/(w.base||18))))
}
function siteCard(large=false){
 const u=Math.max(pick(),siteLevel()),winNow=r.stage==='done'&&win(p,r)
 const w=r.boards?.[pick()],i=Math.min(3,Math.floor(u))
 const stage=winNow?'Team celebration':r.stage==='done'?'Handover review':u===4?'Awaiting handover':p.name+' · '+p.phases[i]
 const label=winNow?'All commitments met':w?.turn?'Cycle '+w.turn+' · '+(w.closed?'Ready for decision':'Work in progress'):pick()+' of 4 phases delivered'
 return '<section class="buildcard '+(large?'large':'')+'"><div class="buildview" style="background-image:url(art/site'+id+'.webp)"></div><div class="buildcap"><span><small>'+label+'</small><strong>'+stage+'</strong></span><b>'+Math.floor(25*u)+'% work</b></div><div class="buildbar"><i style="width:'+u*25+'%"></i></div>'+(large?'<div class="timeline">'+[0,1,2,3,4].map(k=>b('snapshot:'+k,k?'Phase '+k:'Start',k===u?'current':'',k>pick()?'disabled':'')).join('')+b('snapshot:5','Live','')+'</div><div class="teamdock">'+[2*id,2*id+1].map(n=>b('person:'+n,face(n,32)+crew[n][0])).join('')+b('docs','Project file')+'</div>':'')+'</section>'
}
function refreshScene(){
 const ticket=++siteTicket
 queueMicrotask(async()=>{
  if(ticket!==siteTicket)return
  const host=(sheet.open?panel:world).querySelector('.buildview')
  if(!host){siteModule?.mount(null);return}
  siteModule??=await import('./site3d.mjs')
  if(ticket!==siteTicket||!host.isConnected)return
  const u=host.dataset.frame==null?Math.max(pick(),siteLevel()):Number(host.dataset.frame)
  siteModule.mount(host,id,u,r.stage==='done'&&win(p,r)&&u===4,data.opt.dusk)
 })
}
function close(){
 if(p&&world.querySelector('.onSite .buildcard')){
  world.querySelector('.buildcard').outerHTML=siteCard(true)
 }
 refreshScene();sound.stop();activeSheet='';sheet.close();panel.innerHTML=''}
function show(title,html,tag='The Project Experience',type=''){
 refreshScene();sound.stop();activeSheet=title;sheet.className=type;panel.innerHTML=`<div class="paperhead"><div><small>${tag}</small><h2>${title}</h2></div>${ib('close','close','Close','close')}</div><div class="inside">${html}</div>`
 if(!sheet.open)sheet.showModal()
 if($('#notice').className==='up'&&$('#notice').textContent.startsWith('Trophy')){let tag=document.createElement('span');tag.className='award';tag.textContent=$('#notice').textContent;panel.querySelector('.paperhead>div').append(tag);setTimeout(()=>tag.remove(),2600)}
 panel.querySelector('.inside').scrollTop=0
}
function say(i,t){audioText=t;sound.speak(i,t)}
sheet.addEventListener('cancel',e=>{e.preventDefault();close()})
sheet.addEventListener('click',e=>{if(e.target===sheet){let box=panel.getBoundingClientRect();if(e.clientX<box.x||e.clientX>box.right||e.clientY<box.y||e.clientY>box.bottom)close()}})
function talkBox(i,t,label=crew[i][1]){
 return `<article class="speaker">${face(i)}<div><small>${label}</small><h3>${crew[i][0]}</h3></div>${sound.voices?ib('hear','sound','Read aloud','close'):''}<p>${t}</p></article>`
}
const btn=(a,t,k)=>b(a,(k?ico(k,19):'')+t,'primary')
const record=(idx)=>data.runs[idx]
function place(idx){let s=record(idx);return s?s.stage==='done'?'Replay':s.stage==='brief'&&!s.intro?'Start':'Resume':'Start'}
import {restart} from './restart.mjs'
function nav(){
 let buttons=[['map','board','Projects'],['hq','office','Office'],['practice','learn','Practice'],['progress','graph','Progress']]
 bar.innerHTML=`<button class="logo" data-a="map" aria-label="The Project Experience portfolio"><img src="bay.svg" alt=""><span>The Project <em>Experience</em></span></button>
 <nav>${buttons.map(([a,ic,t])=>b(a,ico(ic,20)+'<span>'+t+'</span>',a==='map'&&id<0||a==='hq'&&id===0?'on':'')).join('')}</nav>
 <div class="toptools">${p?b('restart',ico('redo',16)+'Restart mission','restart'):''}${ib('sound',data.opt.music?'music':data.opt.voice||data.opt.fx?'sound':'off','Audio settings')}${ib('menu','menu','Main menu')}</div>`
}
function trophy(tag){
 if(data.trophies.includes(tag))return
 data.trophies.push(tag);notice('Milestone reached · '+medals[tag][0]);if(data.opt.fx)sound.success()
}
const medals=[['First steps','Speak to a project lead'],['On the record','Agree your first project charter'],['Hear both sides','Consult two colleagues on one issue'],['First handover','Meet all project commitments'],['Within budget','Finish under budget'],['Team champion','Finish with at least 90 morale'],['On the dot','Finish on schedule'],['All-rounder','Meet all commitments on six projects'],['Exam explorer','Complete a practice set'],['Sharp eye','Answer a full set correctly'],['Around the table','Reveal a group case'],['Second opinion','Replay a completed project']]
import {cases,cast} from './assignments.mjs'
import {titles as contracts,contact,speaker,roster,meeting,missionLine,lineFor,charter,launchable,joinReview} from './kickoff.mjs'
const cover=i=>'<img alt="" class="sitephoto" src="art/site'+i+'.webp">'
function resumeBrief(){
 const member=cast(p)[0],s=cases[id-1]
 const checkpoint=r.stage==='done'?'You finished this project. Your debrief and replay are available.':'You have made '+pick()+' of 4 decisions. Your plan and results are saved.'
 show('Project charter',speaker(member,dossier()[2],'Sponsor',sound.voices?ib('hear','sound','Read aloud','close'):'')+
 '<h3>'+contracts[id-1]+'</h3><p>'+s.mandate+'</p><p class="aid">'+checkpoint+'</p>'+
 btn('resume',r.stage==='done'?'View debrief':'Continue saved project')+charter(p,r),p.client+' · Your saved project','record')
 say(member.idx,dossier()[2]+' '+s.mandate+' '+checkpoint)
}
function map(){
 const next=record(data.last)?.stage!=='done'?data.last:projects.find(a=>!data.completed[a.id])?.id||1

 world.className='hub';world.scrollTop=0
 world.innerHTML=`<section class="deck"><div class="deckhead"><div><small>Project management practice</small><h1>Project portfolio</h1></div>
 <button class="rankbox" data-a="progress">${ico('flag',22)}<span>${rank()}${meter(finished(),6)}</span><b>${finished()}/6</b></button></div>
 <div class="missions">${projects.map(a=>{
 let s=record(a.id),done=s?.stage==='done',prog=s&&(s.stage!=='brief'||s.intro)&&!done
 return `<button class="mission m${a.id} ${a.id===next?'now':''}" data-a="visit:${a.id}">
 <div class="art">${cover(a.id)}${done?(win(a,s)?'<b>Delivered</b>':'<b>Retry available</b>'):prog?s.stage==='brief'?'<b>Charter · '+(s.intro+1)+'/4</b>':'<b>Resume · '+s.log.length+'/4</b>':next===a.id?'<b>Suggested start</b>':''}</div>
 <div class="info"><small>${a.name} &nbsp; / &nbsp; ${a.industry}</small><strong>${contracts[a.id-1]}</strong><span class="teaser">${missionLine(a)}</span><span>${a.mode} &nbsp; · &nbsp; ${a.weeks} weeks &nbsp; · &nbsp; ${money(a.budget)}</span><span class="opencharter">${done?'View debrief':prog?s.stage==='brief'?'Continue charter':'Resume project':'Read project charter'} →</span></div></button>`
 }).join('')}</div>
 <section class="extra"><small>Learning resources</small>
 <div class="shortcuts">${[['practice','learn','Exam practice','108 exercises'],['round','group','Group session','2–6 players'],['progress','graph','Progress',data.trophies.length+' / 12 milestones']].map(([a,k,n,h])=>b(a,ico(k,24)+'<div>'+n+'<span>'+h+'</span></div>','shortcut')).join('')}</div></section>
 <div class="footnote">${b('coach',ico('ring',16)+'Getting started','help')}<span>${available?'Saved on this device':'Temporary session'}</span></div></section>`
 guide.innerHTML=''
 sky(data.opt.dusk,false)
}
function visit(n,quiet=false){
 refreshScene()
 if(!quiet)close()
 id=n;let ticket=++envId
 level?.dispose();level=null
 p=projects[id-1];r=id>0?(data.runs[id]??=fresh()):null
 if(id>0){data.last=id;joinReview(p,r);save()}
 nav();sound.music(Math.max(0,id))
 if(id<0){map();return}
 guide.innerHTML=''
 if(r?.stage==='brief'){sky(data.opt.dusk,false);opening(r.intro||0,!quiet);return}
 let phase=id?pick()<2?0:pick()===2?1:2:2
 world.className='field';world.scrollTop=0
 const rolesNow=id?[0,1].map(n=>[crew[2*id+n][0].split(' ')[0],!r.heard.includes(n)&&r.stage==='talk']):[]
 world.innerHTML=`<div id="view"><div class="stageTitle"><small>${p?p.mode+' · '+p.industry:'The Project Experience'}</small><h1>${p?'Project '+p.name:'Project office'}</h1></div>
 <div class="camera">${ib('time',data.opt.dusk?'moon':'sun','Day or evening')+ib('zoom:1','plus','Zoom in')+ib('zoom:-1','minus','Zoom out')+ib('zoom:0','pin','Reset camera')}</div>
 <div class="mist"></div><div id="how">Drag to look around</div></div><aside id="task"></aside>`
 guide.innerHTML=''
 sky(data.opt.dusk,!!(p&&[2,3,5].includes(id)&&pick()===1))
 task()
if(p){
 $('#view').classList.add('onSite')
 $('#view').insertAdjacentHTML('afterbegin',siteCard(true))
 level={meet,camera:n=>siteModule?.cameraControl(n),dispose:()=>siteModule?.mount(null)}
 refreshScene()
 return
 }
 import('./stage.mjs').then(({stage})=>{
 if(ticket!==envId)return
 level=stage($('#view'),id,phase,rolesNow,meet,data.opt.dusk,p?{
 name:p.name,tag:'Week '+due(p,r)+' / '+p.weeks,
 status:p.metric+'   '+outcome(p,r)+p.unit+'   ·   Spent '+money(r.cost)
 }:{name:'The Project Experience',tag:'Office',status:finished()+' of 6 projects completed'})
 if(level.web)$('#how').textContent='Drag to look around · Select a portrait'
 })
}
function task(){
 let aside=$('#task')
 if(!aside)return
 if(!p){
 aside.innerHTML=`<small>Project office</small><h2>${rank()}</h2><p>${finished()} of 6 projects completed</p>${meter(finished(),6)}
 <div class="officeList">${btn('coach','Meet your coach','talk')+b('people',ico('group')+'Team directory')+b('round',ico('ring')+'Group session')+b('progress',ico('cup')+'Achievements')+b('map',ico('map')+'Choose a project')}</div>`;return}
 let i=pick(),q=round(),j=r.heard.includes(0)?1:0,done=r.stage==='done'
 let [t,desc,action,title]=({

 plan:['Plan the work',cases[id-1].mandate+' Choose two risks to prepare for.','planning','Plan the work'],
 talk:[q.headline,q.problem,'walk:'+j,'Talk to '+crew[id*2+j][0].split(' ')[0]],
 choose:[q.headline,q.problem,'choose',board(p,r).closed?'Make the call':'Open delivery board'],
 result:[i===4?'Final review':'Review the impact','Your team acted on your decision. Review what changed before moving on.','result','See consequences'],
 done:[endText(p,r),'Your debrief is ready. See what worked and what you could try next.','report','View debrief']
 })[r.stage]
 aside.innerHTML=`<div class="ribbon"><small>${done?'Handover':p.period+' '+Math.min(4,i+(r.stage==='result'?0:1))+' of 4'}</small><b>Week ${due(p,r)} / ${p.weeks}</b></div>
 <div class="steps">${[0,1,2,3].map(n=>'<i class="'+(n<i?'full':n===i?'today':'')+'"></i>').join('')}</div>
 <div class="measure"><div><span>${p.metric}</span><strong>${outcome(p,r)}${p.unit} <i>/ ${p.target}${p.unit}</i></strong></div><div><span>Spent</span><strong>${money(r.cost)}</strong></div><div><span>Morale</span><strong>${r.team}%</strong></div></div>
 <div class="current"><h2>${t}</h2><p>${desc}</p></div>
 <div class="calls">${btn(action,title,r.stage==='talk'||r.stage==='brief'?'talk':'board')}${r.stage==='choose'&&r.heard.length===1?b('walk:'+j,'Ask '+crew[id*2+j][0].split(' ')[0]):''}</div>
  ${r.stage==='talk'||r.stage==='choose'?fieldLink():''}
 <div class="tools">${b('inspect',ico('learn',18)+'Charter','link')+b('docs',ico('board',18)+'Project file','link')+b('people',ico('group',18)+'Team','link')+b('coach',ico('ring',18)+'Coach','link')}</div>`
}
import {field,clauses,mood,state,gate,decideGate,adjust} from './field.mjs'
const dossier=()=>field[id-1]
function opening(page=0,read=true,keep=false){
 if(!p||r.stage!=='brief'||![0,1,2,3].includes(page)||page>1&&r.partner==null||page===3&&r.path==null)return
 const scroll=world.scrollTop
 if(!keep)$('#notice').className=
 close();r.intro=page;r.discussed??=[];save()
 world.className='kickoff'
 world.innerHTML=meeting(p,r,sound.voices)
 refreshScene()
 world.scrollTop=keep?scroll:0
 if(read&&page!==1)say(cast(p)[0].idx,lineFor(p,r,page===0?-1:0))
 if(read&&page===1)say(0,'Your two leads stay with you. Choose one guest to bring evidence and cover a follow-up check. You can speak to everyone.')
}
function brief(){
 show('Project charter',charter(p,r)+(r.stage==='brief'?btn('close','Back to briefing'):b('docs','Project file')),p.name+' · '+p.client,'record')
}
function fieldLink(){
 const i=pick(),x=cast(p)[i+4]
 return b('colleague:'+(4+i),face(x.idx,38)+'<span><small>'+(r.partner===i?'Guest review · Evidence ready':r.proof?.includes(i)?'Evidence collected':'Field interview')+'</small><b>'+x.name+'</b> · '+x.role+'</span>'+ico('talk',17),'fieldlink')
}
function colleague(k,project=p,external=false){
 const x=cast(project)[k],a=external?record(project.id):r,d=field[project.id-1],s=cases[project.id-1],lead=k===1||k===2,n=k-4,idx=a?.log?.length||0,live=!external&&['talk','choose'].includes(a?.stage),here=live&&n===idx
 if(!external&&lead&&live){close();meet(project.id*2+k-1);return}
 const q=k===0?s.question:lead?x.question:k===3?'How should we involve you?':x.question
 const answer=k===0?s.answer:lead?x.record:x.line
 const progress=lead?'<p>'+state(mood(a,k-1))+' · Trust '+mood(a,k-1)+'/100 · Consulted on '+(a?.log||[]).filter(e=>e.talked.includes(k-1)).length+' decisions</p>':''
 const aid=n>=0?'<div class="lesson"><small>'+project.period+' '+(n+1)+' · '+project.phases[n]+'</small><p>'+x.record+'</p>'+(a?.proof?.includes(n)?'<p><b>On file</b> · '+d[19][n]+'</p>':'')+'</div>':''
 const sponsor=k===0?'<p>'+s.limit+'</p>':''
 const board=k===3&&a?.path!=null&&idx>=2?'<p>'+gate(project,a).line+'</p>':''
 const taking=!external&&a.stage==='brief'&&a.intro===1&&n>=0
 const bio=k===0?d[2]:x.remit
 const identity='<section class="voice"><div>'+face(x.idx,52)+'<span class="byline"><b>'+x.role+'</b><span>'+x.org+'</span></span>'+(sound.voices?ib('hear','sound','Read aloud','close'):'')+'</div><p>'+(k===0||lead?'“'+bio+'”':bio)+'</p></section>'
 show(x.name,identity+progress+'<h3>'+q+'</h3><p>“'+answer+'”</p>'+sponsor+board+aid+
 (here?btn('interview','Review field evidence','board'):taking?btn('invite:'+n,a.partner===n?'Keep as guest reviewer':'Invite to kickoff'):external?btn('visit:'+project.id,place(project.id)+' '+project.name):k===0?btn('inspect','Read project charter'):'')+
 (external?b('directory:'+project.id,'Back to team'):b('close','Return','link')),project.name+' / '+x.role)
 say(x.idx,(k===0?d[2]+' ':'')+answer)
}

function inspect(){
 if(pick()>3||!['talk','choose'].includes(r.stage))return
 let d=dossier(),i=pick(),finding=d[19][i]
 r.proof??=[]
 if(!r.proof.includes(i))r.proof.push(i)
 save()
 show(d[13],`<small>Evidence 0${i+1} · ${p.phases[i]}</small>${speaker(cast(p)[4+i],finding,'Field record',sound.voices?ib('hear','sound','Read aloud','close'):'')}<div class="lesson"><small>From the charter</small><p>${d[4]}</p></div><p>After you decide, ask the team to demonstrate the result. Verify both early checks for a stronger case at the board.</p>${r.stage==='choose'?btn('choose',board(p,r).closed?'Return to the decision':'Open delivery board'):btn('walk:0','Talk to '+crew[id*2][0])}`,p.client)
 say(cast(p)[4+i].idx,finding)
}

import {disputes,mediate} from './field.mjs'
function negotiate(){
 const a=disputes[id-1],strained=Math.min(mood(r,0),mood(r,1))<60
 show('Two promises, one team',`<div class="quotes">${[0,1].map(n=>'<div>'+face(2*id+n,46)+'<span><b>'+crew[2*id+n][0]+' · '+state(mood(r,n))+'</b><br>'+a[n]+'</span></div>').join('')}</div>
 <p>${strained?'A lead who felt excluded has asked for a week to renegotiate duties.':'Your leads are willing to replan together today.'} You have ${money(p.budget-r.cost)} left.</p>
 <div class="choices">${[a[2],a[3]+' · '+money(Math.round(p.budget*.045)),'Ask the sponsor to choose a priority'].map((v,n)=>b('mediate:'+n,v,'choice')).join('')}</div>`,'Team meeting · '+p.name)
 say(id*2,a[0])
}
function checkpoint(){
 const d=dossier(),g=gate(p,r),prep=verified(r)>=2
 show('The midpoint review',`<small>${d[11+r.path]} · Week ${due(p,r)}</small>${speaker(cast(p)[3],g.line,'Board',sound.voices?ib('hear','sound','Read aloud','close'):'')}
 <div class="lesson"><small>${d[0]} · Sponsor</small><p>${r.late?'We are already '+r.late+' weeks behind.':r.cost>p.budget*.52?'We have used more than half the funding.':'Our date is holding.'} ${prep?'You verified both checks. We can focus the rework.':'I’m missing field evidence. Allow for a repeat investigation.'}</p></div>
 <p>${money(p.budget-r.cost)} left · ${r.team}% morale</p>
 <div class="choices">${[g.title+' · '+money(g.fee),'Move the next milestone · '+g.week+(g.week===1?' week':' weeks'),'Record the exception for handover'].map((s,i)=>b('gate:'+i,s,'choice')).join('')}</div>`,'Review board · '+p.name)
 say(cast(p)[3].idx,g.line)
}
function signoff(){
 const d=dossier(),checks=verified(r),ok=ready(r)
 show('Handover hearing',`<h3>${d[0]} · Sponsor</h3><p>${p.accept}</p><div class="lesson"><small>Required evidence</small><p>${d[14]}</p></div>
 <p>${checks} of 4 field checks submitted. ${r.review?.k===2?'Your deferred request is still open.':''}</p>
 ${r.log.map((e,i)=>'<p>'+(e.verified?'✓ Confirmed · ':'Open · ')+tests[id-1][i]+'</p>').join('')}
 <p>${ok?'The evidence is sufficient. Choose who will monitor benefits.':'We need three confirmed checks including the final one and no critical issues. Assign an owner to complete open work or fund a corrective sprint and audit.'}</p>
 ${[0,1].map(n=>b('owner:'+n,crew[id*2+n][0]+' · '+state(mood(r,n)),'choice '+(r.owner===n?'picked':''))).join('')}
 ${r.owner!=null?btn('closeout:0',ok?'Transfer ownership':'Hand over with open actions')+(!ok?b('closeout:1','Correct and audit · '+money(Math.round(p.budget*.03))+' and 1 week'):''):''}`,'Acceptance · '+p.name)
}
function finishGate(n){
 if(r.stage!=='result'||pick()!==4||r.handover||r.owner==null)return
 let trust=mood(r,r.owner),ok=ready(r)
 if(n)adjust(p,r,Math.round(p.budget*.03),1,0,2,'Corrective sprint and independent closeout audit')
 r.handover={owner:crew[id*2+r.owner][0],open:!(ok||n),audit:!!n,trust}
 if(trust<60)adjust(p,r,0,0,-5,-3,'The new owner was left out of earlier decisions. Transition work reduced benefits.')
 wrap()
}
function wrap(){
 proceed(r)
 if(r.stage==='done'){
 if(win(p,r)){data.completed[id]=true;trophy(3);if(r.cost<=p.budget)trophy(4);if(r.team>=90)trophy(5);if(!r.late)trophy(6);if(finished()===6)trophy(7)}
 }
 save();visit(id);if(r.stage==='done')report()
}
function plan(){
 show(p.board,`<p><b>Charter signed · ${p.client}</b></p><p>${cases[id-1].mandate}</p><p>${r.partner!=null?cast(p)[r.partner+4].name+' will cover a follow-up check for “'+p.phases[r.partner]+'”. ':''}You have two early work slots. Pick the risks to prepare for. Each preparation cuts costs and can recover a week of delay. Tap a selected card again to free a slot.</p>
 <div class="choices">${p.prep.map((name,i)=>b('prep:'+i,'<b>'+name+'</b><span>'+p.period+' '+(i+1)+' · '+p.risks[i]+'</span>','choice '+(confirmPlan.includes(i)?'picked':''),'aria-pressed="'+confirmPlan.includes(i)+'"')).join('')}</div><div class="split"><strong>${confirmPlan.length} / 2 slots</strong>${b('commit','Confirm plan','primary',confirmPlan.length!==2?'disabled':'')}</div>`,p.name+' · Capacity')
}
function meet(i){
 if(!i){coach();return}
 if(!p||i===1||i<2*id||i>2*id+1){profile(i);return}
 if(r.stage==='brief'){opening(0);return}
 if(r.stage==='plan'){confirmPlan=[];plan();return}
 if(r.stage==='result'){result();return}
 if(r.stage==='done'){report();return}
 let n=i-2*id
 if(!r.heard.includes(n))r.heard.push(n)
 if(!data.talked.includes(i))data.talked.push(i)
 trophy(0);if(r.heard.length===2)trophy(2)
 r.stage='choose';save();task()
 let q=round(),prior=r.log.at(-1),line=(pick()===3&&r.settlement?r.settlement+' ':'')+(prior&&!prior.talked.includes(n)?'You left me out of the last call on '+p.phases[pick()-1].toLowerCase()+'. ':prior&&prior.k===0?'Last time we agreed to '+rounds[id-1][pick()-1].acts[0][0].toLowerCase()+' ':'')+(pick()===2&&r.review?r.review.note+' ':'')+(prior?.support?'The extra help came through. ':r.team<60?'We’re stretched thin. ':prior?.k===2?'We’re still catching up. ':prior?.k===1?'We need to watch spending. ':'')+q.lines[n]
 show(q.headline,talkBox(i,line,crew[i][1]+' · '+state(mood(r,n)))+`<p>${q.problem}</p>${fieldLink()}<div class="actions">${r.heard.length<2?b('walk:'+(1-n),'Ask '+crew[2*id+1-n][0].split(' ')[0]):''}${btn('choose',board(p,r).closed?'Make the call':'Open delivery board')}</div>`,p.name+' · '+p.period+' '+(pick()+1))
 say(i,line)
}
import {board,render,step,settle,audit} from './delivery.mjs'
function work(v=''){
 if(!['talk','choose'].includes(r.stage))return
 const [cmd,num]=v.split('-'),w=board(p,r),scroll=panel.querySelector('.inside')?.scrollTop||0
 if(cmd==='audit')audit(p,r,$('#audit')?.value)
 if(w.checked)step(p,r,cmd,Number(num))
 save();task()
 if(w.closed){if(r.stage==='choose')choose();else meet(2*id);return}
 show(p.phases[pick()],w.checked?siteCard()+render(p,r):'<p>'+round().problem+'</p><p>Check the field report before committing the team. Enter the number only.</p>'+audit(p,r),p.name+' · '+p.period+' '+(pick()+1)+' / Delivery','record')
 if(['slot','focus','swap'].includes(cmd))panel.querySelector('.inside').scrollTop=scroll
}
function choose(){
 if(r.stage!=='choose')return
 if(!board(p,r).closed)return work()
 let q=round(),keys=[0,1,2].sort((a,b)=>Math.sin((a+1)*673+(id*51+pick()*17+r.visit)*2.5)-Math.sin((b+1)*673+(id*51+pick()*17+r.visit)*2.5))
 show(q.headline,`<p>${q.problem}</p><div class="quotes">${r.heard.map(n=>'<div>'+face(id*2+n,38)+'<span><b>'+crew[id*2+n][0]+' · '+crew[id*2+n][1]+'</b><br>'+q.lines[n]+'</span></div>').join('')}</div>
 ${fieldLink()}${r.proof?.includes(pick())?'<p class="aid">'+dossier()[19][pick()]+'</p>':b('check',ico('board',18)+'Check evidence · '+dossier()[13])}
 <small>Choose an action · ${money(p.budget-r.cost-board(p,r).cost)} remaining</small>
 <div class="choices">${keys.map(k=>b('select:'+k,q.acts[k][0],'choice option')).join('')}</div>
 ${r.heard.length===1?b('walk:'+(1-r.heard[0]),'Get the other viewpoint','link'):''}`,p.name+' · Decision '+(pick()+1))
}
function commit(k){
 if(!p||r.stage!=='choose')return
 if(!board(p,r).closed)return work()
 apply(p,r,k);settle(p,r)
 let entry=r.log.at(-1);data.mastery[entry.task]=true
 if(r.review&&pick()===3&&r.review.k===2)adjust(p,r,0,1,-2,0,'The deferred request interrupted this phase.')
 save();visit(id,true);result()
}
const signed=n=>n>0?'+'+n:String(n)
function recover(){
 if(r.stage!=='result'||r.support||pick()===4)return
 show('Deploy support',`<p>You can bring in extra help once before the final round. The cost comes out of your project budget. Select an action to apply it now.</p>
 <div class="facts"><div>Remaining<b>${money(p.budget-r.cost)}</b></div><div>Delay<b>${r.late} wk</b></div><div>Morale<b>${r.team}%</b></div></div>
 <div class="choices">${supportOptions(p,r).map((a,i)=>b('aid:'+i,'<b>'+a.title+' · '+money(a.cost)+'</b><span>'+(!a.ok?i===2?'Already on schedule':'Already at maximum':r.cost+a.cost>p.budget?'Outside your budget':a.effect)+'</span>','choice',a.ok&&r.cost+a.cost<=p.budget?'':'disabled')).join('')}</div>
 ${b('result','Keep support for later','secondary')}`,p.name+' · One use per run')
}
import {tests,verified,verify,ready} from './field.mjs'
import {evidence,checkRecord} from './acceptance.mjs'
function witness(){
 const i=pick()-1,e=r.log[i],t=tests[id-1][i]
 if(e.verified||r.path==null)return e.verified?'<p class="aid">✓ Evidence accepted · '+e.verified+'</p>':''
 const gap=e.k!==0||!r.proof?.includes(i),price=r.partner===i?0:Math.round(.025*p.budget)
 const [problem,pass,proxy,reason]=evidence[(id-1)*4+i]
 const order=Math.sin(27*id+17*i+r.visit*43)>0?[0,1]:[1,0]
 if(!e.recorded)return `<section class="witness"><small>Acceptance · ${verified(r)}/4 confirmed</small><h3>${problem}</h3>
 ${e.attempts?'<p role="status">'+reason+' Select the stronger record to continue.</p>':''}
 <div class="choices">${order.map(k=>b('record:'+k,[pass,proxy][k],'choice')).join('')}</div>
 <p class="fine">Moving on leaves this check open.</p></section>`
 return `<section class="witness"><p>${reason}</p><small>Acceptance check · ${verified(r)}/4 confirmed</small><h3>${t}</h3>
 <p>${gap?(e.k!==0?'The chosen action left an exception.':'There is no field record for comparison.')+(r.partner===i?' '+cast(p)[i+4].name+' is covering the retest at no extra charge. It still costs two morale points.':' A follow-up costs '+money(price)+' and two morale points.'):'The field record and your action agree. Have the team demonstrate the result.'}</p>
 ${gap&&r.cost+price>p.budget?'<p>No funds left for a retest. Record the exception for handover.</p>':b('verify:'+(gap?1:0),gap?(r.partner===i?'Use guest review':'Fund the follow-up'):'Witness and record','secondary')}
 <p class="fine">Moving on leaves this check open. Handover needs three confirmations including the last one, with no critical exceptions.</p></section>`
}
function result(){
 let i=pick()-1,e=r.log[i],q=rounds[id-1][i],a=q.acts[e.k]
 const response=cast(p)[4+i],reaction=cases[id-1].updates[i][e.k]
 show('Week '+e.week+' · '+p.phases[i],`${siteCard()}<p><b>${a[0]}</b></p>${speaker(response,reaction,'Field update',sound.voices?ib('hear','sound','Read aloud','close'):'')}<div class="facts"><div>${p.unit?'Gain':'Homes'}<b>${signed(e.metric-e.old)}${p.unit?' pts':''}</b></div><div>Cost<b>${money(e.price)}</b></div><div>Morale<b>${signed(e.trust)}</b></div><div>Delay<b>${signed(e.slip)} wk</b></div></div><p>${e.memo}</p>${e.intervention?'<p>'+e.intervention+'</p>':''}${(e.notes||[]).map(v=>'<p class="aid">'+v+'</p>').join('')}<div class="lesson"><small>${q.concept}</small><p>${a[1]} ${q.lesson}</p></div>${witness()}${e.support?'<div class="aid">Support applied · '+e.support+'</div>':!r.support&&i<3?b('support',ico('group',18)+'Explore support options','secondary'):''}${btn('next',i===3?r.path==null?'Finish and debrief':'Review handover':i===2&&!r.settlement&&r.path!=null?'Resolve a team conflict':i===1&&!r.review&&r.path!=null?'Meet the review board':'Continue to '+p.period.toLowerCase()+' '+(i+2),'yes')}`,'Project '+p.name+' · Outcome')
 say(response.idx,reaction)
}
function report(){
 let previous=r.previous,hrefNext=projects.find(a=>!data.completed[a.id]&&a.id!==id)
 show(endText(p,r),`${siteCard()}<p><b>${win(p,r)?'Your team delivered '+p.name+'.':'This attempt did not earn a promotion.'}</b></p><p>${p.metric} went from <b>${p.start}${p.unit}</b> to <b>${outcome(p,r)}${p.unit}</b>. Your target was ${p.target}${p.unit}. You spent <b>${money(r.cost)}</b> of ${money(p.budget)} in ${due(p,r)} weeks.</p>
 ${trend()}${r.partner!=null?'<p class="aid">Guest reviewer · '+cast(p)[4+r.partner].name+' supplied the evidence for '+p.phases[r.partner].toLowerCase()+'. '+(r.log[r.partner]?.guest?'The guest review saved '+money(Math.round(.025*p.budget))+' on a follow-up.':'No funded retest was used at that milestone.')+'</p>':''}<div class="facts"><div>${r.cost>p.budget?'Over budget':'Remaining'}<b>${money(Math.abs(p.budget-r.cost))}</b></div><div>Delay<b>${r.late} wk</b></div><div>Morale<b>${r.team}%</b></div></div>
 <p>${r.handover?.open?'The handover has unresolved conditions. ':''}${win(p,r)?'You protected the outcome, budget, date and team.':(outcome(p,r)<p.target?'The benefits fell short. ':'')+(r.cost>p.budget?'Your spending exceeded sponsor authority. ':'')+(r.team<60?'The team needs recovery time. ':'')+(r.late?'The handover moved beyond the agreed date. ':'')}</p>
 ${previous?'<p class="lesson">Last run · '+previous+'</p>':''}
 ${r.handover?'<h3>Benefits owner · '+r.handover.owner+'</h3><p>'+state(r.handover.trust)+' · '+(r.handover.open?'Conditional transfer. Complete the missing checks and resolve outstanding requests.':'Evidence accepted. Review '+p.metric.toLowerCase()+' after 30 days.')+'</p><p>'+dossier()[4]+'</p>':''}
 ${r.review?'<details><summary>Midpoint commitment</summary><p>'+r.review.request+'</p><p>'+r.review.note+'</p></details>':''}${r.settlement?'<details><summary>Team agreement</summary><p>'+r.settlement+'</p></details>':''}${r.handover?'<h3>Acceptance register</h3><p>'+(r.handover.audit?'Open items cleared by the corrective sprint and audit.':'Confirmed during delivery · '+verified(r)+'/4')+'</p>'+r.log.map((e,i)=>'<p>'+(e.verified?'✓ ':r.handover.audit?'Audited · ':'Unverified · ')+tests[id-1][i]+'</p>').join(''):''}<h3>Decision review</h3>${journal()}<div class="actions">${b('retry','Replay '+p.name)}${hrefNext?btn('visit:'+hrefNext.id,'Try '+hrefNext.name):btn('progress','Your progress')}</div>`,'Project '+p.name+' · '+rank())
}
function journal(){return r.log.map((e,i)=>{
 let q=rounds[id-1][i]
 return `<details><summary>${q.headline} · ${money(e.price)}</summary><p>${q.acts[e.k][0]} ${q.acts[e.k][1]}</p>${e.intervention?'<p>'+e.intervention+'</p>':''}${(e.notes||[]).map(x=>'<p>'+x+'</p>').join('')}${e.attempts>1?'<p>Evidence review · '+evidence[(id-1)*4+i][3]+'</p>':''}${e.support?'<p>'+e.support+'</p>':''}${e.k!==0?'<p><b>Try instead</b> · '+q.acts[0][0]+'</p>':''}<p><b>${q.concept}</b> · ${q.lesson}</p></details>`}).join('')||'<p>Your decisions will appear here as you go.</p>'}
function trend(){
 let nums=[p.start,...r.log.map(a=>a.metric)],lim=p.target-p.start
 let points=nums.map((n,i)=>[26+332*(i?r.log[i-1].week:0)/Math.max(p.weeks,due(p,r)),94-(n-p.start)*67/lim])
 return `<div class="trend"><small>${p.metric}</small><svg viewBox="0 0 386 126" role="img" aria-label="${nums.join(', ')}"><path d="M22 27h342" stroke="#42999b" stroke-dasharray="4 4"/><polyline fill="none" stroke="#07847d" stroke-width="4" points="${points.map(v=>v.join(',')).join(' ')}"/>${points.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#087676"/><text x="'+x+'" y="'+(y<18?y+21:y-10)+'">'+nums[i]+p.unit+'</text><text x="'+x+'" y="120">'+(i?'W'+r.log[i-1].week:'Start')+'</text>').join('')}</svg></div>`
}

function workingFile(){
 if(id===1){
  const remaining=[40,...r.log.map((e,i)=>Math.round(40*(1-r.log.slice(0,i+1).reduce((a,d)=>a+[1,.9,.55][d.k],0)/4)))]
  const path=remaining.map((v,i)=>[26+i*83,92-1.6*v])
  return `<details><summary>Sprint burndown · ${remaining.at(-1)} points left</summary>
  <div class="trend"><small>Work remaining</small><svg viewBox="0 0 386 126" role="img" aria-label="Points remaining · ${remaining.join(', ')}"><path d="M26 28L358 92" stroke="#67878e" stroke-width="2" stroke-dasharray="6 4"/><polyline fill="none" stroke="#07847d" stroke-width="4" points="${path.map(v=>v.join(',')).join(' ')}"/>${path.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#087676"/><text x="'+x+'" y="'+(y-10)+'">'+remaining[i]+'</text>').join('')}${[0,1,2,3,4].map(i=>'<text x="'+(26+i*83)+'" y="115">'+(i?'S'+i:'Start')+'</text>').join('')}</svg></div>
  <p>The dashed line is the plan for 40 story points. The solid line tracks what remains after testing. Fewer points means less work left. Rider checkout is tracked separately.</p></details>`
 }
 if(id===2)return `<details><summary>Work breakdown structure</summary><p>Each package has an outcome the council can check. The schedule shows when it is due.</p><div class="packs">${['Site · Ground report and base','Envelope · Steel frame and roof','Reading rooms · Fixtures and utilities','Handover · Guides and signed records'].map((v,i)=>'<div><b>1.'+(i+1)+' '+v.split(' · ')[0]+'</b>'+v.split(' · ')[1]+'</div>').join('')}</div></details>`
 return ''
}
function docs(){
 const ev=earned(p,r),pv=Math.round(p.budget*planned(p,due(p,r))/100)
 const tail=pick()?Math.round(p.budget*r.cost/Math.max(1,ev)):p.budget
 show('Project file',`${r.path==null&&r.stage!=='brief'?'<p class="aid">You started before sponsor negotiations were introduced. Finish this run and replay to negotiate a new charter.</p>':''}<p>${p.client} · ${p.mode} · ${p.weeks} weeks</p>
 <div class="facts"><div>Budget<b>${money(p.budget)}</b></div><div>Spent<b>${money(r.cost)}</b></div>${pick()===4?'<div>Variance<b>':'<div>Forecast<b>'}${money(pick()===4?p.budget-r.cost:tail)}</b></div></div>
 ${trend()}
 ${b('inspect',r.stage==='brief'?'Read draft charter':r.path==null?'Original brief':'Open signed charter')}
 <details><summary>Field records · ${r.proof?.length||0}/4 · Verified ${verified(r)}/4</summary>${(r.proof||[]).map(i=>'<p>'+dossier()[19][i]+'</p>').join('')||'<p>Use Check evidence before making a decision.</p>'}</details>
 <details><summary>Charter and acceptance</summary><p>${p.brief}</p><p>${p.accept}</p><b>${r.stage==='brief'?'Awaiting acceptance':'Agreed with '+dossier()[0]}</b></details>
 <details open><summary>${p.board} · ${pick()} / 4</summary>
 ${p.phases.map((name,i)=>`<div class="planline"><b>${name}</b><span>${i<pick()?'Done':i===pick()&&r.plan.length?'In progress':'Queued'}</span><div class="gantt"><i style="margin-left:${i*25}%;background:${i<pick()?'#159f88':i===pick()?'#ffb453':'#b4c5cc'}">W${i*p.weeks/4+1}–${(i+1)*p.weeks/4}</i></div></div>`).join('')}
 <p>${id===2?'The frame depends on foundations, then fit-out and acceptance follow. This chain sets the opening date. ':''}Planned finish in week ${p.weeks}. ${r.late?'Current delay of '+r.late+(r.late===1?' week.':' weeks.'):'On schedule.'}</p></details>
 ${workingFile()}<details><summary>Risk register</summary>${p.risks.map((v,i)=>'<p><b>'+v+'</b> · '+crew[2*id+i%2][0]+'<br>'+(i<pick()?(r.log[i].k===2?'Issue recorded':'Reviewed')+' in week '+r.log[i].week:r.plan.includes(i)?'Prepared · '+p.prep[i]:'Monitor at next review')+'</p>').join('')}</details>
 <details><summary>Earned value</summary><p>Planned value ${money(pv)} · Earned value ${money(ev)} · Actual cost ${money(r.cost)}</p><p>In this exercise, accepted work earns a share of the budget. The baseline weights each phase by budget and accounts for time elapsed.</p>${pick()?'<p>Cost efficiency (EV / AC) <b>'+(ev/r.cost).toFixed(2)+'</b><br>Schedule efficiency (EV / PV) <b>'+(ev/pv).toFixed(2)+'</b></p><p>Below 1 means behind plan or above cost. The forecast uses current cost efficiency while work is under way.</p>':'<p>Indices appear once work is accepted.</p>'}</details>
 <details><summary>Delivery history</summary>${(r.boards||[]).map((w,i)=>'<h3>'+p.phases[i]+'</h3>'+w.history.map((h,j)=>'<p>Cycle '+(j+1)+' · '+h.note.join('<br>')+'</p>').join('')).join('')}</details>
 <details><summary>Decisions and lessons</summary>${journal()}</details>
 ${r.plan.length&&r.stage!=='done'&&pick()<4?b('change','Request a change','secondary'):''}`,'Project '+p.name)
}
function change(){
 const i=Math.min(pick(),3)
 if(r.change){show('Change register','<p>'+r.change+'</p>'+b('docs','Project file'));return}
 show('Request a change',`<p>The sponsor can move one unused preparation slot to another upcoming risk. Completed phases stay closed. Budget and deadlines stay fixed.</p>${r.plan.some(k=>k>=i)&&r.stage!=='result'?p.prep.map((s,k)=>k>=i&&!r.plan.includes(k)?b('move:'+k,'Prioritise '+s+' instead of '+p.prep[r.plan.findLast(a=>a>=i)],'choice'):'').join('')||'<p>All remaining phases are covered.</p>':'<p>No open slots to move right now.</p>'}${b('docs','Project file','link')}`,'Sponsor review')
}
function coach(){
 let note=!p?'Start with any project. Ask the team for evidence, then make a call. Decisions carry into the next phase. I’ll help you make sense of the result.':r.stage==='brief'?'Read the draft charter. Invite one reviewer, talk to the sponsor, choose your rollout and sign. You can ask about any terms you find unclear.':r.stage==='plan'?'Choose two risks to prepare for. You can later request one change to an unused slot in your project file.':r.stage==='done'?'Replay this project to test a different approach. Your last result stays in the debrief.':r.stage==='result'?'Review what happened before the next checkpoint. Check your forecast in the project file.':'Who sees the problem differently? Ask both colleagues, compare their evidence and think about how your decision affects the next phase.'
 show('Project guidance',talkBox(0,note)+`<h3>Getting started</h3><p>Start with the project charter. Meet the team, agree on a rollout with the sponsor and sign. Check records before decisions. Your team remembers who you consult. Reach the project target on time, stay within budget and keep morale at 60% or higher.</p><p>Select a team member to talk. In a project, drag the 3D site to rotate it. Compare completed phases and return to Live to see current work. Site progress tracks delivery, while the charter target measures results. Select a lead below the model to talk.</p>${p?btn('docs','Open project file'):btn('map','View projects')}`,'Field guide')
 say(0,note)
}
function directory(a){
 show(contracts[a.id-1],roster(a,record(a.id),'directoryPerson:'+a.id+'-')+btn('visit:'+a.id,place(a.id)+' '+a.name),'8 people · '+a.client,'record')
}
function people(){
 if(p){show('Team and stakeholders',roster(p,r)+b('coach','Meet your coach'),p.name+' · 8 people','record');return}
 show('People by project','<div class="directoryindex">'+projects.map(a=>b('directory:'+a.id,cover(a.id)+'<span><strong>'+contracts[a.id-1]+'</strong><span>'+a.client+' · 8 people</span></span>','contact')).join('')+'</div>'+b('coach','Meet your coach'),'48 people · Project office')
}

function profile(i){
 if(!i){coach();return}
 let a=projects[Math.floor(i/2)-1]
 show(a.name,talkBox(i,crew[i][2])+'<p>'+field[a.id-1][17+i%2].split('|').join(' ')+'</p>'+btn('visit:'+a.id,'Visit '+a.name),'Team profile')
 say(i,crew[i][2])
}
function progress(){
 const done=finished(),logs=Object.values(data.runs).flatMap(x=>x.log)
 show('Your progress',`<h3>${rank()}</h3>${meter(done,6)}<div class="facts"><div>Projects<b>${done}/6</b></div><div>Tasks seen<b>${Object.keys(data.mastery).length}/26</b></div><div>Milestones<b>${data.trophies.length}/12</b></div></div>
 <p>Only on-time, accepted projects within budget that meet their target and keep morale at 60% or higher count towards promotion. Replays keep earlier wins.</p><h3>Project history</h3>${projects.map(a=>b('visit:'+a.id,'<span>'+a.name+'</span>'+meter(record(a.id)?.log.length||0,4)+'<strong>'+(record(a.id)?.stage==='done'?'Review':place(a.id))+'</strong>','tracker')).join('')}
 <h3>Achievements</h3><div class="medals">${medals.map(([title,sub],i)=>'<div class="'+(data.trophies.includes(i)?'won':'')+'">'+ico(i%2?'cup':'star',24)+'<div><b>'+title+'</b><span>'+sub+'</span></div></div>').join('')}</div>
 <h3>Practice by domain</h3><p>Ticks show tasks you’ve encountered. Accuracy counts submitted exam answers only.</p>
 ${[0,8,18].map(k=>{
 let arr=tasks.map((v,n)=>[v,n]).filter(([v,n])=>domain(n)===domain(k)),total=arr.reduce((s,[v,n])=>s+(data.answers[n]?.total||0),0),good=arr.reduce((s,[v,n])=>s+(data.answers[n]?.good||0),0)
 return '<details><summary>'+domain(k)+' · '+(total?pct(good,total)+'% correct':'No answers yet')+'</summary>'+arr.map(([v,n])=>'<p>'+(data.mastery[n]?'✓ ':'○ ')+v+' · '+(data.answers[n]?data.answers[n].good+'/'+data.answers[n].total:'–')+'</p>').join('')+'</details>'
 }).join('')}
 ${data.past.length?'<h3>Recent practice</h3><p>'+data.past.slice(-6).reverse().join(' · ')+'</p>':''}${btn('practice','Practice','learn')}`,available?'Saved on this device':'Temporary session')
}
document.addEventListener('voiceunavailable',()=>notice('No matching voice. Choose a voice in Audio settings.'))
function refreshVoices(){
 for(const el of panel.querySelectorAll('select[data-cast]')){
  el.replaceChildren(new Option('Automatic match',''))
  for(const v of sound.voicesForSettings(el.dataset.cast.at(-1)))el.add(new Option(v.name+' · '+v.lang,v.voiceURI))
  el.value=data.opt[el.dataset.cast]||''
  el.onchange=()=>{sound.stop();data.opt[el.dataset.cast]=el.value;save()}
 }
}
window.speechSynthesis?.addEventListener?.('voiceschanged',refreshVoices)
function settings(){
 show('Sound and display',`<div class="setting">Character voices ${b('toggle:voice',data.opt.voice?'On':'Off',data.opt.voice?'on':'secondary','aria-pressed="'+data.opt.voice+'"')}</div>
 <p>${sound.voices?'Characters use matching English voices on this device. If a match is missing, choose a voice below or read the dialogue.':'Your browser has no speech service. All dialogue is shown on screen.'}</p>
 ${sound.voices?['Female','Male'].map((name,k)=>'<div class="casting"><label>'+name+' voice<select data-cast="voice'+name[0]+'"></select></label>'+b('testvoice:'+k,'Preview '+name.toLowerCase(),'secondary')+'</div>').join(''):''}
 <div class="setting">Background music ${b('toggle:music',data.opt.music?'On':'Off',data.opt.music?'on':'secondary','aria-pressed="'+data.opt.music+'"')}</div>
 <div class="setting">Sound effects ${b('toggle:fx',data.opt.fx?'On':'Off',data.opt.fx?'on':'secondary','aria-pressed="'+data.opt.fx+'"')}</div>
 <label class="volume">Music and effects <output>${data.opt.volume}%</output><input type="range" min="0" max="100" step="1" value="${data.opt.volume}" aria-label="Music and effects volume"></label>
 <div class="setting">Lighting ${b('toggle:dusk',data.opt.dusk?'Evening':'Daylight')}</div>`,'Preferences')
 refreshVoices()
}
function menu(){
 show('The Project Experience',`<div class="menulist">${[['map','board','Projects'],['hq','office','Office'],['people','group','People'],['practice','learn','Practice'],['round','talk','Group session'],['progress','graph','Progress'],['coach','ring','Coach'],['sound','music','Sound and display']].map(([a,k,n])=>b(a,ico(k)+n)).join('')}</div>
 <p>${available?'Progress saves in this browser on this device.':'Storage is disabled. Your progress lasts until this tab closes.'} No account required.</p><p class="fine">An independent practice game. All clients, people and outcomes are fictional. Questions are original exercises. The Project Experience is not affiliated with or endorsed by PMI.</p>`,'Main menu')
}
const exams=study({data,save,show,close,trophy,notice})
function dispatch(a,v){
 let n=+v
 if(a==='snapshot'&&p){
 const view=$('.buildview')
 if(!view||n!==5&&n>pick())return
 if(n===5){visit(id);return}
 view.dataset.frame=n
 const cap=$('.buildcap')
 cap.innerHTML='<span><small>Past view · '+p.name+'</small><strong>'+(n?p.phases[n-1]:'Before work started')+'</strong></span><b>'+25*n+'%</b>'
 $('.buildbar i').style.width=25*n+'%'
 document.querySelectorAll('.timeline button').forEach((el,k)=>el.classList.toggle('current',k===n))
 refreshScene()
 }
 else if(a==='map')visit(-1)
 else if(a==='hq')visit(0)
 else if(a==='visit'){
  visit(n)
  if(r.stage!=='brief'&&r.intro==null&&!r.reintroduced){r.reintroduced=true;save();resumeBrief()}
  else if(r.stage==='done')report()
 }
 else if(a==='resume'){close();if(r?.stage==='done')report()}
 else if(a==='close')close()
 else if(a==='zoom')level?.camera(n)
 else if(a==='people')people()
 else if(a==='directory')directory(projects[n-1])
 else if(a==='directoryPerson'){const [project,k]=v.split('-').map(Number);colleague(k,projects[project-1],true)}
 else if(a==='menu')menu()
 else if(a==='progress')progress()
 else if(a==='sound')settings()
 else if(a==='coach')coach()
 else if(a==='testvoice')sound.speak(n?3:0,n?'I’m Leo, the mobile engineer. Let’s check the pilot results.':'I’m Maya, your coach. Let’s review your project charter.',true)
 else if(a==='toggle'||a==='time'){
 let field=a==='time'?'dusk':v
 data.opt[field]=!data.opt[field];save()
 if(field==='music')sound.music(Math.max(0,id))
 if(field==='dusk')visit(id,true);else nav()
 if(a==='toggle')settings()
 }
 else if(a==='hear')sound.replay()
 else if(a==='person'){
 if(p&&n>1){close();if(level)level.meet(n);else meet(n)}
 else profile(n)
 }
 else if(['practice','exam','round'].includes(a))exams(a,v)
 else if(!p)return
 else if(a==='intro')opening(n)
 else if(a==='listen'){const speakerId=cast(p)[Math.max(0,n)].idx;sound.speak(speakerId,lineFor(p,r,n),true)}
 else if(a==='colleague')colleague(n)
 else if(a==='interview')inspect()
 else if(a==='invite'&&r.stage==='brief'&&n>=0&&n<4){
  r.partner=n;opening(1,false,true)
  const reviewer=cast(p)[4+n]
  say(reviewer.idx,reviewer.line)
  notice(reviewer.name+' will join the kickoff.')
 }
 else if(a==='ask'&&r.stage==='brief'){
  if(!r.discussed.includes(n))r.discussed.push(n)
  r.reply=n;opening(2,false,true)
  world.querySelector('.answer')?.scrollIntoView({block:'nearest'});say(cast(p)[0].idx,lineFor(p,r,-2))
 }
 else if(a==='inspect')brief()
 else if(a==='path'&&r.stage==='brief'){r.path=n;opening(2,false,true);say(cast(p)[0].idx,cases[id-1].options[n])}

 else if(a==='check'&&r.stage==='choose')inspect()
 else if(a==='mediate'){mediate(p,r,n);save();task();result()}
 else if(a==='gate'){decideGate(p,r,n);save();task();result()}
 else if(a==='owner'){r.owner=n;save();signoff()}
 else if(a==='closeout')finishGate(n)
 else if(a==='accept'&&launchable(r)){trophy(1);r.stage='plan';save();visit(id);confirmPlan=[];plan()}
 else if(a==='planning'){confirmPlan=[];plan()}
 else if(a==='prep'){
 if(confirmPlan.includes(n))confirmPlan=confirmPlan.filter(k=>k!==n)
 else if(confirmPlan.length<2)confirmPlan.push(n)
 else {const msg=panel.querySelector('.split strong');msg.textContent='Tap a selected card to free a slot';msg.setAttribute('role','status');return}
 plan()
 }
 else if(a==='commit'&&confirmPlan.length===2&&r.stage==='plan'){r.stage='talk';r.plan=[...confirmPlan];save();visit(id)}
 else if(a==='walk'){let idx=2*id+n;close();if(level)level.meet(idx);else meet(idx)}
 else if(a==='work')work(v)
 else if(a==='choose')choose()
 else if(a==='select')commit(n)
 else if(a==='record'){checkRecord(p,r,n);save();result();const section=panel.querySelector('.witness');section?.scrollIntoView({block:'nearest'})}
 else if(a==='verify'&&r.log.at(-1)?.recorded){verify(p,r,n);save();task();result()}
 else if(a==='support')recover()
 else if(a==='aid'){if(support(p,r,n)){save();task();result()}}
 else if(a==='result')result()
 else if(a==='next'){if(pick()===2&&!r.review&&r.path!=null)checkpoint();else if(pick()===3&&!r.settlement&&r.path!=null)negotiate();else if(pick()===4&&r.path!=null)signoff();else wrap()}
 else if(a==='report')report()
 else if(a==='docs')docs()
 else if(a==='change')change()
 else if(a==='move'){
 let j=r.plan.findLastIndex(i=>i>=pick())
 if(!r.change&&j>=0){r.change='Sponsor approved. '+p.prep[r.plan[j]]+' replaced by '+p.prep[n]+'.';r.plan[j]=n;save()}change()
 }
 else if(a==='restart'){
 show('Restart mission?', '<p><b>'+contracts[id-1]+'</b> will return to its opening charter. This attempt’s plan, decisions and work board will be cleared.</p><p>Other missions, earned milestones and practice history will stay saved.</p>'+b('close','Keep playing')+btn('resetMission','Restart mission','redo'),p.name)
 }
 else if((a==='resetMission'&&activeSheet==='Restart mission?')||(a==='retry'&&r.stage==='done')){
 if(r.stage==='done')trophy(11)
 restart(data,p);confirmPlan=[];save();visit(id)
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');if(!el||el.disabled)return
 if(!enabled){enabled=true;sound.enable();if(data.opt.music)sound.music(Math.max(0,id))}
 sound.tap()
 const [a,...v]=el.dataset.a.split(':');dispatch(a,v.join(':'))
})
document.addEventListener('input',e=>{if(e.target.type==='range'){data.opt.volume=+e.target.value;panel.querySelector('output').value=e.target.value+'%';sound.enable();save()}})
visit(-1)

