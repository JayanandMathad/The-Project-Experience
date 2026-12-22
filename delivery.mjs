import {incident,response,layouts,windows} from './decisions.mjs'
import {cast} from './assignments.mjs'
import {rounds} from './stories.mjs'
import {adjust,field,tests} from './field.mjs'
import {button as b,face,money} from './kit.mjs'
const lines=`Interview missed sailings|Trace dropped payments|Prototype stored pass|Recruit first-time riders|Test in tunnel|Measure queue times|Two regulars used staff accounts in the trial
Map refund calls|Link receipt to ticket|Compare confirmation screens|Recruit low-signal users|Validate checkout|Translate receipts|Support lost its weekend test volunteers
Reserve second reader|Reproduce duplicate entry|Reconcile scan history|Negotiate pilot boundary|Run disconnected trial|Publish gate telemetry|The spare reader has a different clock setting
Classify reset cases|Rebuild phone transfer|Test lost-device recovery|Train weekend agents|Observe a recovery call|Refresh user guides|The original handset is unavailable in half the cases
Confirm steel quantities|Check delivery access|Sequence lifts|Negotiate crane window|Inspect first lot|Reschedule landscaping|The second truck needs a separate unloading slot
Review donor terms|Check drawing revisions|Price structural changes|Consult trustees|Record scope ruling|Secure furniture storage|Donor wants written commitments before the vote
Walk completed rooms|Match duplicate invoices|Recalculate cost forecast|Meet contractor|Validate installed value|Review supplier rebates|Invoices include materials still in storage
Collect access records|Check operating guides|Resolve missing keys|Assign claims owner|Test morning opening|Archive supplier manuals|The trained caretaker is moving branches
Meet orchard growers|Survey loading route|Redraw access plan|Confirm harvest windows|Sign access record|Mark alternate routes|A fruit collection overlaps the delivery
Confirm connection slot|Test export readings|Separate billing trial|Arrange operator cover|Witness commissioning|Prototype bill layout|Grid team moved its readiness review forward
Review household consent|Trace hourly exports|Restrict support reports|Brief pilot households|Validate approved totals|Simplify bill labels|An old export remains in the help desk queue
Recruit local champions|Map shift coverage|Rehearse escalation|Run meter clinic|Observe evening support|Prepare translations|Two champions share the same shift
Shadow morning staff|Match driver timestamps|Measure handover delay|Agree shelf measure|Audit complete orders|Map alternate bays|The depot and shops use different time zones
Read slot agreement|Reconcile reservations|Price uncovered routes|Check night cover|Confirm signed bookings|Compare flexible rates|A reserved slot falls during shift change
Interview receiving staff|Replay scanner retry|Isolate suspect receipts|Name correction owner|Count physical stock|Improve scanner prompts|One shop has already reordered from faulty counts
Survey night workers|Review missing records|Build exception drill|Pair shift leads|Observe store opening|Record refresher clips|Night workers cannot attend daytime training
Hold indoor option|Compare capacities|Plan changeover|Agree weather deadline|Rehearse venue switch|Reserve shuttle|Hall access ends before the last set
Confirm artist calls|Compare crew names|Sequence lighting tests|Book stage access|Witness both rehearsals|Plan extra encore|A technician appears on two supplier lists
Walk guest route|Measure turning space|Map platform impact|Negotiate sponsor space|Verify access route|Print wayfinding cards|The sponsor has already sold premium tickets
Collect call sheets|Trace revision owner|Merge running orders|Brief usher captains|Check sector replies|Update ticket site|Two sheets show the same revision date
Read delegations|Compare operator rights|Draft dispute process|Bring operators together|Record joint decision|Map future services|A director sent a delegate without voting rights
Interview late riders|Time lift detour|Model transfer window|Check driver hours|Trial assisted journey|Improve station signs|The lift is unavailable on the trial evening
Confirm concession terms|Audit reader settings|Test discounted transfer|Negotiate test scope|Witness fare reconciliation|Localise ticket text|A pilot pass was issued at full price
Interview stranded riders|Join trip records|Validate transfer rate|Appoint service owner|Rehearse monthly review|Prepare launch report|Two operators use different passenger identifiers`.split('\n').map(l=>l.split('|'))
const deps=[[],[],[1],[0],[2,3],[]]
export function board(p,r){
 const i=r.log.length
 r.boards??=[]
 const [units,links]=layouts[p.id-1]
 return r.boards[i]??={links:[...links,[]],base:units.reduce((a,b)=>a+b)+1,left:[...units,3].map((x,k)=>x+Number(k===(p.id+i+r.visit)%4)),turn:0,slots:[],history:[],cost:0,spirit:0,focus:null}
}
const fee=p=>Math.max(1,Math.round(p.budget*.009))
const clear=w=>w.left.slice(0,5).every(n=>!n)
const open=(w,k)=>w.left[k]>0&&(w.links||deps)[k].every(j=>!w.left[j])
const estimate=(p,r,w)=>w.left.reduce((n,x,k)=>n+(k<5?x:0),0)
export function step(p,r,cmd,n){
 const w=board(p,r),i=r.log.length,t=lines[(p.id-1)*4+i],people=cast(p)
 if(w.closed)return
 if(w.links&&w.turn>=2&&w.response==null){
  if(cmd==='respond'&&Number.isInteger(n)&&n>=0&&n<=2){
   w.response=n;w.action=response(p,r,w)[n]
   w.cost+=w.action.fee;w.spirit+=w.action.team
  }
  return
 }
 if(cmd==='slot'){
 if(!open(w,n))return
 if(w.slots.includes(n))w.slots=w.slots.filter(x=>x!==n)
 else if(w.slots.length<2)w.slots.push(n)
 }
 if(cmd==='focus')w.focus=n
 if(cmd==='run'&&w.slots.length&&w.focus!=null){
 const f=w.focus
 const [,required,reason,deadline=1]=windows[p.id-1]
 if(w.links&&w.turn+1===deadline&&f!==required)w.missed=reason
 let note=[],issue=w.turn===1&&!w.protected
 if(f===0)w.protected=true
 if(f===1){w.cost+=fee(p);w.spirit-=2}
 if(f===2&&!w.coached){w.spirit+=2;w.coached=true}
 if(f===3)w.reviewed=true
 for(const [j,k] of w.slots.entries()){
 const owner=[0,1,1,0,1,0][k],lead=j===0?w.lead||0:1-(w.lead||0)
 const skill=owner===lead?1:0
 const effort=Math.max(1,2+skill+Number(f===1)-Number(issue&&f!==0&&j===0)-Number(f===2&&j===0))
 const used=Math.min(effort,w.left[k]);w.left[k]-=used
 note.push(people[lead+1].name+' · '+t[k]+' · '+used+' units'+(!w.left[k]?' complete':' left '+w.left[k]))
 }
 if(issue&&f!==0){w.left[2]+=2;note.push(t[6]+'. Two units of rework added to C.')}
 if(w.turn===2&&!w.reviewed){w.left[3]+=1;note.push(people[3].name+' requested another review of D.')}
 w.history.push({note,f,order:w.slots.slice()});w.turn++;w.slots=[];w.focus=null
 }
 if(cmd==='swap')w.lead=1-(w.lead||0)
 if(cmd==='release'&&clear(w))w.closed=true
}
export function settle(p,r){
 const w=r.boards?.[r.log.length-1];if(!w?.closed||w.posted)return
 w.posted=true
 const delay=Math.max(0,w.turn-6)+(w.action?.delay||0)+(w.missed?1:0),gain=(!w.left[5]?1:0)+(w.reviewed?0:-3)+(w.action?.gain||0)
 if(w.action)r.log.at(-1).intervention=w.action.title+' · '+w.action.note+(w.missed?' '+w.missed+' added one week.':'')
 adjust(p,r,w.cost,delay,Math.max(-r.team,w.spirit-Math.max(0,w.turn-5)),gain,'Work plan · '+w.turn+' cycles, '+money(w.cost)+' extra, '+delay+' weeks lost. '+(!w.left[5]?'Optional work delivered.':'Optional scope parked.'))
}
const focusNames=['Prevent rework','Buy extra capacity','Coach the first lead','Bring in the reviewer']
export function render(p,r){
 const w=board(p,r),i=r.log.length,t=lines[(p.id-1)*4+i],c=cast(p),q=rounds[p.id-1][i],done=clear(w),leads=[c[1+(w.lead||0)],c[2-(w.lead||0)]]
 const need=estimate(p,r,w)
 const [hint,required,reason,deadline=1]=windows[p.id-1]
 const reserved=w.links&&w.turn+1<deadline&&p.id===3
 const choice=(a,title,sub,active,disabled=false)=>b(a,'<b>'+title+'</b><span>'+sub+'</span>','choice '+(active?'picked':''),disabled?'disabled':'')
 if(w.links&&w.turn>=2&&w.response==null){
 const opts=response(p,r,w),shift=(p.id+i+r.visit)%3
 return '<div class="delivery"><small>Cycle 2 · Decision needed</small><h3>'+incident(p.id,i)[0]+'</h3><p>'+c[4+i].name+' needs a response before the team can continue. '+(r.plan.includes(i)?'Your plan includes cover for this phase.':'No reserve window was booked.')+'</p><div class="choices">'+[0,1,2].map(j=>{
 const k=(j+shift)%3,a=opts[k]
 return choice('work:respond-'+k,a.title,[a.fee?money(a.fee):'Internal team',a.delay?'1 extra week':'Keep schedule',a.team<0?'Extra workload':a.team?'Recovery time':'Regular hours'].join(' · '))
 }).join('')+'</div></div>'
 }
 const record=h=>'<p><b>'+focusNames[h.f]+'</b><br>'+h.note.join('<br>')+'</p>'
 return `<div class="delivery">
 <div class="facts"><div>Cycle<b>${w.turn+1} / 6</b></div><div>Required<b>${need} units</b></div><div>Added fees<b>${money(w.cost)}</b></div></div>
 ${w.links&&w.turn<deadline?'<p class="aid"><b>Time window</b> · '+hint+'</p>':w.missed?'<p class="aid">'+w.missed+' · 1 week added to forecast</p>':''}
 ${w.action?'<p class="aid">'+w.action.title+' · '+w.action.note+'</p>':''}
 ${w.turn?'<details open><summary>Last cycle</summary>'+record(w.history.at(-1))+'</details>':'<p>'+q.problem+'</p>'}
 <div class="aid">${face(c[i+4].idx,38)}<b>${c[i+4].name}</b> · ${w.turn<2?'A field report is due after cycle 2. '+(w.protected?'Rework buffer in place.':'Reserve time now to absorb rework.'):w.turn===2&&!w.reviewed?'The review is due this cycle. Without it D needs another unit.':field[p.id-1][19][i]}</div>
 <p>${done?'Required work complete. Release now or finish optional work.':w.turn>=6?'Each additional cycle adds one week to your forecast.':'Select up to two ready items in order. The sixth cycle is your deadline. Each lead delivers 2 units, or 3 in their specialty. Unfinished work carries over.'}</p>
 ${done?b('work:release','Release for team decision','primary'):''}
 <div class="split"><strong>1 · Assign work</strong>${b('work:swap','Swap leads','link')}</div>
 <p>${leads.map((x,j)=>x.name+' → '+(t[w.slots[j]]||'Available')).join('<br>')}</p>
 <div class="workgrid">${w.left.map((l,k)=>choice('work:slot-'+k,String.fromCharCode(65+k)+' · '+t[k],!l?'Complete':(k===5?'Optional · ':'')+l+' units · '+c[[1,2,2,1,2,1][k]].name+(open(w,k)?'':' · Needs '+(w.links||deps)[k].map(j=>'ABCDEF'[j]).join(' + ')),w.slots.includes(k),!open(w,k)||w.slots.length===2&&!w.slots.includes(k))).join('')}</div>
 <h3>2 · Spend your management time</h3>
 <div class="workgrid">${focusNames.map((x,k)=>choice('work:focus-'+k,x,['Prevent the cycle 2 interruption',money(fee(p))+' · +1 unit per lead · −2 morale',w.coached?'−1 unit for first lead · coaching already credited':'+2 morale once · −1 unit for first lead','Prevent extra review work by cycle 3 and protect benefits'][k],w.focus===k,k===0&&(w.protected||w.turn>1||w.links&&p.id===5&&w.turn===0)||k===3&&(w.reviewed||reserved))).join('')}</div>
 <details><summary>Delivery log · ${w.turn}</summary>${w.history.map(record).join('')}<p>Optional work adds one benefit unit. Fees and morale changes post when you make the milestone decision. The milestone check is “${tests[p.id-1][i]}”.</p></details>
 <div class="runbar">${b('work:run','Run cycle '+(w.turn+1),'primary',!w.slots.length||w.focus==null?'disabled':'')}${done?b('work:release','Release work','secondary'):''}</div></div>`
}
const checks=[
['Gate trial','100 attempts include 20 staff tests. Of 48 successful scans, 12 were staff.','Real rider success (%)',45,'Divide 36 rider scans by 80 rider attempts, then multiply by 100.'],
['Support ledger','42 tickets concern payment. 9 duplicate cases and 6 staff tickets are separate exclusions.','Unique customer cases',27,'Subtract both exclusions from the total.'],
['Reader comparison','40 retries generated four duplicate entries. The next run had 80 retries with two duplicates.','New duplicate rate (%)',2.5,'Use only the second sample. Divide two by eighty and multiply by 100.'],
['Repeat calls','Before the fix, 24 of 120 riders called back. Afterwards 9 of 90 called back.','Drop in percentage points',10,'Subtract the second rate from the first rate.'],
['Lift calendar','Steel arrives in 3 weeks. Lifting takes 2 more, roofing another 4. Landscaping takes 6 weeks in parallel from today.','Earliest completion (weeks)',9,'Take the longer of the steel chain and landscaping.'],
['Donor letter','Terrace design costs €42k, construction €165k and review €18k. Furniture saves €70k already budgeted.','Net increase (€k)',155,'Add new costs then deduct the furniture saving.'],
['Fit-out ledger','Planned value €2m. Accepted value €1.8m. Actual cost €2.25m.','Cost performance index',0.8,'Divide accepted value by actual cost.'],
['Handover index','48 packages submitted. 3 rejected and 2 awaiting review. 50 packages in scope.','Accepted share (%)',86,'Divide accepted packages by all 50.'],
['Access plan','Two trucks per hour. Access from 7 to 10 and 14 to 16. One hour is reserved for harvest.','Daily truck capacity',8,'Deduct harvest time before multiplying by two.'],
['Connection date','Slot on day 42 requires readiness 14 days earlier. Testing takes 6 days before readiness.','Latest start day',22,'Subtract both lead times from 42.'],
['Meter audit','Of 180 records, 36 contain hourly details, 12 lack consent and 6 have both problems.','Records with either problem',42,'Remove the overlap once.'],
['Shift roster','Each of 3 shifts needs 4 trained staff. Current cover is 6, 2 and 3. Nobody can move shifts.','Unfilled positions',3,'Add shortages without offsetting them against surplus.'],
['Bay timestamps','Arrived 04:32. Signed 05:40. Stocked 06:12. Store opened 06:00.','Arrival to shelf (minutes)',100,'Include both the signing delay and stocking time.'],
['Carrier quote','12 shops. Five already covered. Extra runs cost €400 each plus one €600 setup fee.','Incremental cost (€)',3400,'Pay only for uncovered shops and one setup.'],
['Retry log','240 scans include 16 duplicate messages. Each valid message represents 3 units.','Actual stock received',672,'Remove retry messages before multiplying.'],
['Training attendance','36 day and 24 night staff. 33 day and 12 night staff passed the drill.','Overall pass rate (%)',75,'Use combined counts rather than averaging rates.'],
['Hall contract','Cancellation exposure €80k with 30% probability. A €10k option removes that exposure.','Expected net saving (€k)',14,'Expected loss less option fee.'],
['Crew schedule','Setup takes 90 minutes per stage, with a 25 minute transfer. One crew starts at 08:00.','Minutes past 11:00 at finish',25,'Compare both setups plus travel with 180 minutes.'],
['Guest layout','The test layout has 560 places. The route takes 48 places and staff need 12 more.','Available guest places',500,'Deduct both reserved areas.'],
['Acknowledgements','18 sectors. 14 replies received, including two repeat messages from sectors already counted.','Missing sectors',6,'Count unique acknowledgements.'],
['Voting agreement','The board needs 75% of 12 delegates. Eight have voting authority today.','Additional delegates needed',1,'Find three quarters of twelve first.'],
['Connection log','Arrival 22:41. Bus leaves 22:49. Walk takes 6 minutes plus a 7 minute lift diversion.','Minimum hold (minutes)',5,'Subtract the available window from the full walk.'],
['Fare sample','A quarter of 320 trips qualify for a concession. 12 of these were charged full fare.','Concession error rate (%)',15,'Use eligible trips as the denominator.'],
['Journey audit','Of 500 journeys, 470 matched on one ticket. 32 of those missed the connection.','Successful transfer rate (%)',87.6,'Count matched journeys that connected, divided by all journeys.']
]
export function audit(p,r,value){
 const w=board(p,r),a=checks[(p.id-1)*4+r.log.length]
 if(value!=null&&value.trim()){
 w.attempts=(w.attempts||0)+1
 w.checked=Math.abs(Number(value.trim().replace(',','.'))-a[3])<.001
 }
 return '<div class="aid"><small>'+a[0]+'</small><p>'+a[1]+'</p><label>'+a[2]+'<input id="audit" inputmode="decimal" type="text" autocomplete="off"></label>'+b('work:audit','Verify calculation','secondary')+(w.attempts?'<p>Check your figures. '+a[4]+'</p>':'')+'</div>'
}
