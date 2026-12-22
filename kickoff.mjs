import {cases,cast} from './assignments.mjs'
import {field,clauses,mood,state} from './field.mjs'
import {ico,face,button as b,money} from './kit.mjs'
export const titles=['Ferry ticketing platform','Public library construction','Community wind farm','Retail replenishment','Waterfront music festival','Regional transit integration']
const first=x=>x.name.split(' ')[0]
const listen=i=>b('listen:'+i,ico('sound',17),'listen','aria-label="Listen to '+(i===-1?'briefing':i===-2?'reply':'speaker')+'"')
const label=(m,tag)=>'<span class="byline"><b>'+m.name+'</b><span>'+tag+' · '+m.role+'</span></span>'
export const speaker=(m,text,tag='Sponsor',play='')=>'<section class="voice"><div>'+face(m.idx,49)+label(m,tag)+play+'</div><p>“'+text+'”</p></section>'
export const missionLine=p=>cases[p.id-1].teaser
export const voiceIntro=p=>{
 const s=cases[p.id-1],d=field[p.id-1]
 return 'Welcome to '+p.client+'. I’m '+d[0]+', your sponsor. '+d[2]+' '+s.mandate+' Your budget is '+(p.budget*1000).toLocaleString('en-GB')+' euros. Review the project charter, then meet the people involved.'
}
const facts=p=>'<div class="keyfig"><div><span>'+p.metric+'</span><b>'+p.start+p.unit+' → '+p.target+p.unit+'</b></div><div><span>Budget</span><b>'+money(p.budget)+'</b></div><div><span>Deadline</span><b>'+p.weeks+' weeks</b></div></div>'
const status=r=>r.stage==='brief'?'Draft for review':r.path==null?'Original brief':'Authorised'
const signature=(p,r)=>'<div class="signatures"><div><small>Sponsor</small><span>'+field[p.id-1][0]+'</span>'+(r.stage==='brief'?r.path==null?'Proposed':'Offered for signature':'Authorised')+'</div><div><small>Project manager</small><span>'+(r.stage==='brief'?'Awaiting signature':'Accepted')+'</span>'+(r.stage==='brief'?'You':'You · Week 0')+'</div></div>'
export function charter(p,r){
 const s=cases[p.id-1],d=field[p.id-1],c=cast(p),legacy=r.stage!=='brief'&&r.path==null
 return `<article class="mandate">
 <div class="doclabel"><small>Project charter &nbsp; / &nbsp; TPE–0${p.id}</small><span>${status(r)}</span></div>
 <h2>${titles[p.id-1]}</h2><p class="clientline">${p.client} &nbsp; · &nbsp; ${s.place}</p>
 ${facts(p)}
 <h3>Why we need this project</h3><p>${s.case}</p>
 <h3>Your assignment as project manager</h3><p>${s.mandate}</p>
 <hr><h3>Scope and exclusions</h3><p>${d[5]}</p>
 <h3>How we will work · ${p.mode}</h3><p>${s.approach}</p>
 <ol class="schedule">${p.phases.map((v,i)=>'<li><span>Weeks '+(i*p.weeks/4+1)+'–'+(i+1)*p.weeks/4+'</span><b>'+v+'</b></li>').join('')}</ol>
 <h3>Who is involved</h3><p>${c[0].name} sponsors the work. ${c[1].name} and ${c[2].name} lead delivery. ${c[3].name} represents the ${c[3].org} perspective at the week ${p.weeks/2} review.</p>
 <p class="listnames">${c.slice(4).map(v=>v.name+' · '+v.role).join('<br>')}</p>
 <h3>Authority and escalation</h3><p>${s.limit}</p>
 <h3>First constraint</h3><p>${s.tension} ${d[7]}</p>
 <h3>How we measure success</h3><p>${d[4]} ${p.accept} Stay within ${money(p.budget)}, finish by week ${p.weeks} and keep team morale at 60% or higher.</p>
 ${legacy?'':'<h3>Acceptance and handover</h3><p>Bring '+d[14].replace(/^A /,'a ')+'. Confirm at least three checks including the final one. Close critical issues and name a service owner.</p>'}
 <h3>Delivery agreement</h3><p>${r.path==null?legacy?'Original delivery plan.':'Choose an approach with the sponsor before signing.':d[11+r.path]+'. '+s.options[r.path]}</p>
 ${r.partner!=null?'<p>Invited reviewer · '+c[4+r.partner].name+' for “'+p.phases[r.partner]+'”.</p>':''}
 ${signature(p,r)}</article>`
}
export const contact=(x,action,tag='',note='')=>b(action,face(x.idx,48)+'<span><small>'+tag+'</small><strong>'+x.name+'</strong><span>'+x.role+'</span>'+(note?'<em>'+note+'</em>':'')+'</span>'+ico('talk',17),'contact')
export function roster(p,r,prefix='colleague:'){
 const c=cast(p)
 return '<div class="staffgrid peoplegrid">'+c.map((x,i)=>contact(x,prefix+i,['Sponsor','Delivery lead','Delivery lead','Review board'][i]||p.period+' '+(i-3),i>0&&i<3?state(mood(r,i-1)):i>3&&r?.partner===i-4?'Invited to review':'')).join('')+'</div>'
}
export const launchable=r=>r.stage==='brief'&&[0,1].includes(r.path)&&Number.isInteger(r.partner)&&r.partner>=0&&r.partner<4&&r.intro===3
export function meeting(p,r,voice){
 const d=field[p.id-1],c=cast(p),s=cases[p.id-1],page=r.intro||0,cs=clauses(p)
 const listened=r.discussed||[],reply=r.reply,replyText=reply!=null?cs[reply][2]:''
 const art='<figure class="charterSite"><div class="buildview" style="background-image:url(art/site'+p.id+'.webp)"></div><figcaption>'+s.place+' · Drag to rotate</figcaption></figure>'

 const tab=(n,name)=>b('intro:'+n,name,page===n?'currenttab':'','aria-current="'+(page===n?'step':'false')+'" '+(n>1&&r.partner==null||n===3&&r.path==null?'disabled':''))
 const contactStack=b('intro:1','<span class="stack">'+c.slice(1,5).map(x=>face(x.idx,34)).join('')+'</span><b>Meet the team · 8 people →</b>','showteam')
 const left='<div class="letter">'+art+speaker(c[0],d[2],'Sponsor',voice?listen(-1):'')+contactStack+'</div>'
 const lead=(t,text)=>'<div class="introtitle"><h2>'+t+'</h2><p>'+text+'</p></div>'
 const ask=()=>'<div class="exchange"><small>Ask '+first(c[0])+' · Optional</small>'+(reply==null?'':'<div class="answer"><b>'+cs[reply][1]+'</b>'+(voice?listen(-2):'')+'<p>'+replyText+'</p></div>')+'<div class="ask">'+cs.map((item,k)=>b('ask:'+k,(listened.includes(k)?'✓ ':'')+item[1],reply===k?'asked':'')).join('')+'</div></div>'
 const prep=r.partner==null?'':c[4+r.partner]
 let content,action,help
 if(page===0){
 content='<div class="paperlayout">'+left+charter(p,r)+'</div>'
 action=b('intro:1','Meet the team →','primary')
 help='Review the draft. You’ll choose a reviewer and agree the rollout before signing.'
 }else if(page===1){
 content=lead('Who you’ll work with','Tap a person to hear their perspective. Your two leads stay with you throughout the project.')+
 '<section class="roleset"><div class="principals">'+c.slice(0,4).map((x,i)=>contact(x,'colleague:'+i,['Sponsor','Delivery lead','Delivery lead','Review board'][i])).join('')+'</div></section>'+
 '<div class="invitehead"><h3>Invite one guest reviewer</h3><p>Only one specialist can join the kickoff. They’ll bring evidence and cover a follow-up check at their milestone. You can still speak to everyone.</p></div>'+
 '<div class="invites">'+c.slice(4).map((x,k)=>'<article class="invite '+(k===r.partner?'chosen':'')+'">'+contact(x,'colleague:'+(4+k),p.period+' '+(k+1)+' · '+p.phases[k])+'<p>'+x.record+'</p>'+b('invite:'+k,k===r.partner?'✓ Invited':'Invite '+first(x),k===r.partner?'primary':'secondary','aria-pressed="'+(k===r.partner)+'"')+'</article>').join('')+'</div>'
 action=b('intro:2','Meet the sponsor →','primary',prep?'':'disabled')
 help=prep?prep.name+' will join the kickoff.':'Invite one guest reviewer.'
 }else if(page===2){
 content=lead('Sponsor meeting','Agree how to start. Your choice determines which problem the board will bring you in week '+p.weeks/2+'.')+
 '<div class="conference"><div class="dialogue">'+speaker(c[0],s.reason+' '+s.tension,'Sponsor',voice?listen(0):'')+speaker(c[3],c[3].line,'Review board',voice?listen(3):'')+ask()+'</div>'+
 '<div class="decisioncard"><small>Your first commitment</small><h3>How will you roll this out?</h3><p>'+s.limit+'</p>'+
 s.options.map((o,k)=>b('path:'+k,'<b>'+(r.path===k?'✓ ':'')+d[11+k]+'</b><span>'+o+'</span><span>Allow '+money(Math.round(p.budget*(k?.06:.035)))+' or '+(k?'two weeks':'one week')+' for a possible change.</span>','choice '+(r.path===k?'picked':''),'aria-pressed="'+(r.path===k)+'"')).join('')+
 (r.path!=null?'<p class="aid">'+c[0].name+' · I can back that plan. Bring '+prep.name+' to the kickoff and report back in week '+p.weeks/2+'.</p>':'')+
 b('inspect',ico('board',17)+'Read draft charter','link')+'</div></div>'
 action=b('intro:3','Review and sign →','primary',r.path==null?'disabled':'')
 help=r.path!=null?'Proposed · '+d[11+r.path]:'Choose one rollout with your sponsor.'
 }else{
 content='<div class="paperlayout"><div class="letter consent">'+speaker(c[0],'I’ll authorise '+money(p.budget)+' for '+p.weeks+' weeks. I expect you to bring any changes in scope or funding back to me.','Sponsor',voice?listen(0):'')+'<div><small>Agreed rollout</small><h3>'+d[11+r.path]+'</h3><p>'+s.options[r.path]+'</p><small>Guest reviewer</small><h3>'+prep.name+'</h3><p>'+prep.record+'</p>'+b('intro:2','Revise the agreement','link')+'</div></div>'+charter(p,r)+'</div>'
 action=b('accept',ico('yes',19)+'Sign charter & begin','primary');help='Your signature starts planning. The agreed charter stays in your project file.'
 }
 return `<section class="briefbody"><div class="lettertop"><div><small>${p.name} &nbsp; / &nbsp; ${p.industry} &nbsp; · &nbsp; ${p.mode}</small><h1>${titles[p.id-1]}</h1></div>${b('map','All projects','subtle')}</div>
 <div class="briefsteps">${tab(0,'1. Charter')+tab(1,'2. People')+tab(2,'3. Sponsor')+tab(3,'4. Sign')}</div>${content}</section>
 <div class="nextbar"><div>${page?b('intro:'+(page-1),'‹ Back','link'):''}<span>${help}</span>${action}</div></div>`
}
export function lineFor(p,r,n){
 const s=cases[p.id-1],c=cast(p)
 if(n===-1)return voiceIntro(p)
 if(n===-2)return clauses(p)[r.reply][2]
 if(n===0)return r.intro===3?'I’ll authorise '+p.budget*1000+' euros for '+p.weeks+' weeks. I expect you to bring any changes in scope or funding back to me.':s.reason+' '+s.tension
 return c[n].line
}
export function joinReview(p,r){
 if(r.stage!=='talk'&&r.stage!=='choose')return
 const i=r.log.length
 if(r.partner!==i)return
 r.proof??=[]
 if(!r.proof.includes(i))r.proof.push(i)
}
