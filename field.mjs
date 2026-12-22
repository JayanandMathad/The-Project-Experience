import {crew,outcome,due,rounds} from './stories.mjs'
import {money} from './kit.mjs'
export const field=[
['Sana Holt','Director of passenger services','Yesterday a parent bought a pass on the jetty. The signal dropped. She paid again while the queue watched. I want that moment gone.',
'Ferry riders, pier staff and the refunds desk','Count a first purchase only when the gate can read the pass. Exclude staff trials.','Deliver offline tickets and recovery on a replacement phone. Loyalty points and new fare types are out.',
'Try a small release every two weeks. Gate observations can overturn our backlog order.','A replayed ticket might scan twice. The gate lead can pause the trial.','Pier supervisor','A gate log shows two entries for a single ticket. I need a reproducible test before the next sailing.','An extra ferry joins the route tomorrow. Can we invite its passengers without losing weekend support?',
'One pier with staff on call','Two routes with self-service recovery','Rider completion logs','A rider receipt, an offline scan and the refunds log','Run a disconnected gate test','Compare receipts across the two routes',
'Riders deserve an honest promise.|I test assumptions in front of customers.|Show me a rider who completed the journey.',
'I cover the first departure at 5 am.|I push back when a quick fix creates weekend work.|Give me the failure logs before the meeting.',
['The demo phone still has a staff account.','Two confirmation emails arrive twelve seconds apart.','Two entries share one ticket ID.','Most reset requests follow a phone change.']],
['Rory Lin','Library trust chair','Our lease expires in winter. Last time we moved the collection twice. I need a library the staff can actually open on Monday.',
'Library staff, the council and the works contractor','Only inspected, accepted packages count. The council can withhold handover if access is incomplete.','Provide reading rooms, utilities and an accessible entrance. A café and roof terrace need separate approval.',
'Freeze the drawings before tender. Every later design change goes through the trust board.','A lost crane slot can delay the roof. The site manager owns the lift sequence.','Facilities lead','My training slot disappeared when deliveries moved. The contractor is offering one replacement date.','The school wants an early tour. Only the reading wing has completed its walkthrough.',
'Reading wing first','One opening across the whole site','Signed inspection packages','A witnessed opening drill, keys register and claims owner','Protect a training day','Reserve a joint walkthrough',
'Every missed lift costs my crew a shift.|I favour direct conversations on site.|Bring a sequence I can walk through.',
'I have to defend every invoice to trustees.|I check assumptions before backing a change.|Bring accepted quantities and unit rates.',
['The crane booking lapses before the second delivery.','The donor letter contains no terrace funding.','Three invoices cover the same finishing work.','The key register has no named custodian.']],
['Inez Shah','Cooperative chair','I promised neighbours a share of the electricity. The first letter they received showed lorries crossing their orchard.',
'Growers, grid operator and cooperative members','Count connected households with a verified meter reading. An invitation to subscribe is insufficient.','Connect turbines and show daily consumption. Fine-grained household histories are outside our agreement.',
'Hold the grid date fixed. Test billing and onboarding with small groups while the physical works progress.','One grid appointment remains. Our engineer must confirm readiness a fortnight ahead.','Growers’ delegate','An orchard delivery is now due during the harvest. We can offer a service road if the access agreement is revised.','The village beyond the ridge wants to join. Its meters have different settings.',
'One valley before expansion','Two valleys in parallel','Verified connections','A test bill, connection approval and an operator on duty','Hold an access workshop','Run a second meter trial',
'My family uses the access road.|I ask the quietest resident to speak first.|Bring a map and delivery times.',
'I own a fixed connection date.|I separate technical dependencies from preferences.|Show the grid checklist.',
['The route map predates the orchard extension.','The connection offer expires on Friday.','Support can still download hourly readings.','Two shifts have no trained operator.']],
['Mina Vale','Retail operations director','A shopper sent me a picture of an empty aisle. Our carrier report for that same store is green. Tell me where the hour goes.',
'Night crews, store managers and the carrier','Measure complete orders on the shelf at opening. The final scan belongs to the store.','Fix receiving, scans and training across twelve stores. No new distribution centre.',
'Keep the carrier agreement as a constraint. Trial the new receiving routine in waves.','Retries may inflate stock. A store lead must verify exceptions before each expansion.','Night shift delegate','Our new slot lands during a shift change. The driver has nobody to hand the pallet to.','Three more stores want the new routine for a promotion. Their crews missed the scanner trial.',
'Pilot with two stores','Roll out by region','Opening stock checks','A shelf audit, scanner retry and night shift demonstration','Reschedule receiving cover','Send out a mobile training crew',
'I negotiate the carrier agreement.|I defend a supplier until I see timestamps.|Show where custody changed.',
'My team answers to shoppers.|I challenge depot targets that hide empty aisles.|Walk the store before opening.',
['The first pallet sat unsigned for 68 minutes.','Five premium slots appear in the existing contract.','A scanner retry has the original transaction number.','The training register ends at 6 pm.']],
['Jada Wells','Festival director','Our last concert opened on time, but the access queue missed the first act. This time every entrance is part of the show.',
'Local performers, ushers, neighbours and access volunteers','Count rehearsed opening checks. An untested fallback venue cannot pass.','Deliver two stages, step-free entry and a weather fallback. No extra sponsor platform.',
'Work backwards from the performance. Agree the run sheet and control changes through the producer.','Bad weather can close the pier. The venue lead owns the switch decision.','Venue steward','The covered hall has lost one entrance. We can stagger sets if artists accept a new call sheet.','An artist offers a second performance. Transport volunteers can stay for only one set.',
'Staggered admission','Simultaneous opening','Rehearsal record','A verified route, fallback drill and acknowledged show order','Book another access rehearsal','Add an overflow steward team',
'I promised local bands a proper sound check.|I negotiate around fixed cues.|Bring a revised run sheet.',
'My guests need the same experience.|I ask people to test the route themselves.|Show me an access rehearsal.',
['The indoor hold expires before the weather forecast.','The two crew sheets list the same names.','The platform footprint covers the turning space.','Two versions carry the same revision number.']],
['Ari Cole','Regional mobility chair','I watched the last bus leave as a train pulled in. Each operator met its own target. Eleven people were still standing on the platform.',
'Three operators, passengers and assistance staff','Count journeys where the connection was made on one ticket, including assisted journeys.','Integrate transfers, fare rules and assistance. Fleet replacement is outside the programme.',
'Keep timetable approvals fixed. Pilot fare rules and transfer windows between board reviews.','Conflicting tariff rights can stop the trial. Refer disputes to the joint board.','Rider council chair','A lift closure adds seven minutes at the pilot station. We need a new transfer test with assisted travellers.','A new line wants to join before the timetable freeze. It uses a different fare code.',
'One interchange pilot','Three operators at launch','Matched journey records','A concession fare test, assisted transfer and monthly benefits owner','Run an assisted journey','Fund a joint fare rehearsal',
'I represent passengers changing lines.|I try competing options against the same journey.|Bring door-to-door timings.',
'I have to keep three services moving.|I ask who is authorised before committing crews.|Show a named decision owner.',
['Two operators claim the same tariff decision.','The last transfer allows just two minutes.','One in four fares uses a concession.','The dashboard counts downloads only.']]
]
export function clauses(p){
 const [name,role,story,people,metric,scope,method,risk]=field[p.id-1]
 return [
 ['Business need','What happened?',story,p.brief],
 ['Outcome','How do we count success?',metric,p.metric+' · '+p.start+p.unit+' → '+p.target+p.unit+'. '+metric],
 ['Scope','What can we leave out?',scope,scope],
 ['Delivery','Why this approach?',method,p.mode+' · '+method],
 ['People','Who could stop us?',people+' all have a stake. Listen to '+field[p.id-1][8].toLowerCase()+' before the midpoint review.',people+'. '+crew[p.id*2][0]+' and '+crew[p.id*2+1][0]+' lead delivery.'],
 ['Exposure','What worries you most?',risk,risk],
 ['Acceptance','What evidence will you sign?',p.accept+' Bring me the handover evidence and someone who can own it.',p.accept+' Evidence required. '+field[p.id-1][14]+'.'],
 ['Authority','What can I authorise?','You control '+money(p.budget)+' for '+p.weeks+' weeks. I approve changes to scope and funding. Protect the team and bring me any exceptions halfway through.',money(p.budget)+' · '+p.weeks+' weeks · morale floor 60%. Sponsor approval for additional funding and scope.']
 ]
}
export const mood=(r,n)=>Math.max(0,Math.min(100,65+(r?.log||[]).reduce((a,e)=>a+(e.talked.includes(n)?5:-9)+(e.k===2?-8:e.k===1&&n===1?-5:1),0)+(r?.repair===n?12:0)))
export const state=x=>x>=78?'Confident':x>=60?'Engaged':x>=45?'Cautious':'Frustrated'
export function gate(p,r){
 let d=field[p.id-1],wide=r.path===1
 return {speaker:d[8],line:d[wide?10:9],title:d[wide?16:15],fee:Math.round(p.budget*(wide?.06:.035)),week:wide?2:1}
}
export function adjust(p,r,price,delay,morale,gain,memo){
 let e=r.log.at(-1),old=r.team,before=r.late
 r.cost+=price;r.late=Math.max(0,r.late+delay);r.team=Math.min(100,Math.max(0,r.team+morale));r.earned+=gain
 e.price+=price;e.spent=r.cost;e.slip+=r.late-before;e.week=due(p,r);e.team=r.team;e.trust+=r.team-old;e.metric=outcome(p,r)
 e.notes=[...(e.notes||[]),memo]
}
export function decideGate(p,r,k){
 if(r.log.length!==2||r.review||r.stage!=='result')return
 let g=gate(p,r),d=field[p.id-1],prepared=verified(r)>=2,weak=Math.min(mood(r,0),mood(r,1))<50
 let routes=[
 [g.fee,0,weak?-3:1,r.path?7:4,g.title+'. A separate crew covered the work.'],
 [0,g.week,5,prepared?8:4,'Revised sequence. '+(prepared?'The evidence helped both leads agree on a fix.':'The team repeated the investigation before agreeing.')],
 [0,0,-6,-4,'Deferred the request. The issue stays with the receiving team.']]
 let [cost,time,team,gain,note]=routes[k]
 r.review={k,note,request:g.line};adjust(p,r,cost,time,team,gain,note)
}
export const disputes=[
 ['I need riders on the next ferry to try the fix.','I cannot be at the pier and cover support tonight.','Split the trial across two sailings','Hire weekend support'],
 ['If we lose the walkthrough today, we lose the contractor.','I cannot sign an invoice for rooms nobody inspected.','Inspect rooms by wing with a shared checklist','Book another inspection team'],
 ['Residents expect a meter clinic in the village.','My only trainer is due at the grid review.','Pair a local champion with the trainer','Bring in a temporary trainer'],
 ['Those extra deliveries need the experienced shift leads.','They are the only people who can train the night crew.','Rotate leads through the two busiest stores','Buy a night of carrier cover'],
 ['The main stage needs the full crew for sound check.','The same people promised to rehearse step-free entry.','Stagger checks around the access walk','Contract a second stage crew'],
 ['We should repeat the assisted transfer with real passengers.','The last train is already committed to the fare test.','Use one journey to run both tests','Charter a separate trial service']
]
export function mediate(p,r,n){
 if(r.stage!=='result'||r.log.length!==3||r.settlement)return
 let trust=Math.min(mood(r,0),mood(r,1)),a=disputes[p.id-1],choice=[a[2],a[3],'Have the sponsor set the priority'][n]
 const time=n===0&&trust<60?1:0,cost=n===1?Math.round(p.budget*.045):0
 r.repair=n===0?(mood(r,0)<mood(r,1)?0:1):null
 r.settlement=choice+'. '+[time?'We lost a week repairing the working relationship.':'Both leads made a shared plan without losing time.','Cover freed both leads. The fee came from the remaining budget.','The sponsor settled the date. Both leads felt overruled.'][n]
 adjust(p,r,cost,time,[3,1,-8][n],[2,3,-2][n],r.settlement)
}
export const tests=[
 ['Scan a paid pass in a tunnel','Reconcile a payment retry','Repeat a duplicate scan','Restore a pass on a new phone'],
 ['Witness the beam delivery','Reconcile the approved drawings','Match invoices to inspected rooms','Have facilities open the building'],
 ['Walk the orchard route','Confirm a live grid reading','Check the exported meter file','Have operators resolve a test call'],
 ['Time a pallet to the shelf','Reconcile reserved carrier slots','Retry the same receipt','Observe a night shift exception'],
 ['Time the indoor switch','Run both lighting checks','Walk the step-free route','Confirm the running order with ushers'],
 ['Trace a tariff dispute to its owner','Time an assisted connection','Validate the concession ticket','Check the first monthly review date']
]
export const verified=r=>r.log.filter(e=>e.verified).length
export function verify(p,r,extra){
 let e=r.log.at(-1),i=r.log.length-1
 if(!e||e.verified||r.stage!=='result')return
 let gap=!r.proof?.includes(i)||e.k!==0
 if(gap&&!extra)return
 let price=gap&&r.partner!==i?Math.round(p.budget*.025):0
 if(price&&price+r.cost>p.budget)return
 e.guest=gap&&r.partner===i;e.verified=tests[p.id-1][i]
 adjust(p,r,price,0,gap?-2:0,0,(gap?(e.guest?'Guest review and retest':'Extra work and retest'):'Witnessed check')+' · '+e.verified)
}
export function ready(r){return verified(r)>=3&&!!r.log.at(-1)?.verified&&r.review?.k!==2&&!r.log.some(e=>e.k===2&&!e.verified)}
