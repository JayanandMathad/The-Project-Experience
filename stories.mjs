import {actions} from './decisions.mjs'
export const roles=['Junior Project Manager','Project Manager','Senior Project Manager','Programme Manager','Portfolio Manager','Head of Project Management']
export const crew=[
 ['Maya Reed','PMO coach','I’ll ask what you know, what you’re assuming and who has to live with the result.'],
 ['You','Project lead','Your choices shape each project. Check the facts and follow each project through to handover.'],
 ['Nia Bell','Product owner','I watch riders at the gate. That tells me more than a feature request.'],
 ['Leo Park','Mobile engineer','I want a small release I can support when the first ferry leaves.'],
 ['Amir Das','Site manager','A free crane slot won’t help if the steel is still in the yard.'],
 ['Iris Vale','Cost planner','I’ll show you what the work is worth against what we have spent.'],
 ['Tia Brooks','Community lead','The households beside the ridge know more about this place than our maps do.'],
 ['Ken Ito','Grid engineer','A turbine is useful when the grid can take its power.'],
 ['Emil Noor','Distribution lead','Ask the night shift before you change the cut-off time.'],
 ['Bea Silva','Store manager','The delivery van is only the halfway point. I need stock on the shelf.'],
 ['Rae Webb','Festival producer','There’s one opening night. We can change the show. Sunset is fixed.'],
 ['Jules West','Access coordinator','I bring the people who will use our spaces into the rehearsal.'],
 ['Rin Chen','Transit planner','A seamless transfer matters more than a new symbol on a map.'],
 ['Dev Roy','Operations director','A pilot only works if someone owns the service on Monday morning.']
]
export const tasks=['Shared vision','Conflict resolution','Team leadership','Stakeholder involvement','Expectations and success criteria','Responding to concerns','Knowledge handover','Communication channels','Integrated delivery planning','Scope boundaries','Delivering value','Resource capacity','Purchasing and contracts','Financial control','Quality and acceptance','Schedule logic','Performance analysis','Closing a project','Governance and authority','Compliance obligations','Change decisions','Issue resolution','Risk response','Continuous learning','Adoption and training','External change']
export const domain=n=>n<8?'People':n<18?'Process':'Business Environment'
const data=[
[1,'Pulse','Software','Agile','The ticket in your pocket','First-time riders abandon a ferry pass app at checkout. Give commuters a pass they can use in poor signal before the summer timetable starts.','Riders completing checkout','%',42,85,80,8,'Sprint','A rider can buy and show a valid pass on a patchy connection.','Pine Quay Digital','Offline prototype|Gate interviews|Test automation|Support playbook','Blocked payments|Poor signal|False scans|Handover gaps','Product backlog','Observe checkout|Build a thin slice|Test at the pier|Release and support'],
[2,'Skyline','Construction','Predictive','A library before winter','Build a public library on a former car park. The council has promised reading rooms before winter. You have a design, a contractor and one shared crane.','Work accepted','%',0,90,5000,48,'Phase','The council signs off the accessible reading rooms, utilities and handover pack.','Larkstone Trust','Steel reservation|Extra survey|Independent checks|Training day','Late steel|Scope creep|Cost overrun|Missing keys','Work breakdown','Foundations|Frame and roof|Interior fit-out|Owner acceptance'],
[3,'Evergreen','Clean energy','Hybrid','Light up the ridge','Connect a hillside wind project while residents help shape a flexible energy service. Civil works follow a fixed plan. The customer offer changes after each pilot.','Homes served','',180,600,1600,32,'Stage','The grid operator accepts the connection and households can read their usage.','Fernhill Cooperative','Listening session|Grid reservation|Meter pilot|Local training','Local objections|Grid delays|Bad readings|Low adoption','Dependency plan','Agree access|Connect turbines|Validate meters|Transfer operations'],
[4,'Velocity','Retail logistics','Hybrid','The empty shelf problem','Store deliveries hit the depot on time, yet shoppers still find empty shelves. Redesign the receiving process across a network of independent shops.','Orders on shelf on time','%',51,93,260,16,'Wave','Stores confirm a full order is available to shoppers by opening time.','Teal Basket','Night audit|Carrier option|Scanner trial|Shift mentors','Hidden queues|Missed slots|Wrong counts|Shift resistance','Rollout plan','Trace the delay|Reset carrier slots|Pilot scanning|Roll out to stores'],
[5,'Spotlight','Live events','Predictive','One night on the pier','Open a waterfront music festival for the town. The public date is fixed. Keep local performers, access and the neighbourhood agreement in the plan.','Opening readiness','%',0,92,420,12,'Act','The promoter accepts the rehearsed show, the access route and the fallback venue.','Lantern Live','Venue option|Extra crew|Access rehearsal|Backup sound','Weather loss|Crew clashes|Access gaps|Sound failure','Show schedule','Secure a venue|Book production|Rehearse entry|Open the show'],
[6,'Metro','Public transport','Hybrid','One journey, three operators','Three operators are integrating timetables, fares and accessible connections. Turn competing projects into one programme that works for riders.','Successful transfers','%',47,90,2400,40,'Release','A passenger can transfer on one ticket with reliable assistance at each interchange.','Loopline Partnership','Joint steering|Transfer study|Fare pilot|Benefit tracking','Veto conflicts|Missed connections|Fare changes|Lost benefits','Programme roadmap','Agree authority|Test transfers|Integrate fares|Measure benefits']
]
export const projects=data.map(([id,name,industry,mode,title,brief,metric,unit,start,target,budget,weeks,period,accept,client,prep,risks,board,phases])=>({id,name,industry,mode,title,brief,metric,unit,start,target,budget,weeks,period,accept,client,prep:prep.split('|'),risks:risks.split('|'),board,phases:phases.split('|')}))
export const cases=[
[
[10,'A prettier checkout?','The sponsor wants loyalty points ready for the first demo. The team has room for one feature.',
'I saw seven of ten riders give up when a tunnel cut the signal. No one asked about points.',
'We can store a signed pass locally. Another team could build the loyalty screen at a premium.',
'Deliver value in small slices','Test the smallest useful result with the people who experience the problem.',
'Pilot saved passes on one commuter crossing.|Riders show their passes in the tunnel. A small test catches a sync delay before rollout.',
'Buy a second team to release both features.|More riders finish the journey, but the teams spend extra days merging releases.',
'Launch loyalty first and log connectivity feedback.|The demo wins applause. Riders still lose their passes and call support.'],
[1,'Two versions of done','Design wants a shorter checkout. Support insists the confirmation screen must stay.',
'Our interviews show that passengers fear paying twice. One tap less is not our only goal.',
'I can show both flows to the next group. A permanent split will double our test cases.',
'Resolve conflict together','Find the shared need behind opposing requests. Agree a way to test it.',
'Run both flows with riders and agree a shared test.|Both teams accept a compact receipt that riders can find again.',
'Fund two permanent flows for separate rider groups.|Choice helps some users, but maintenance grows and the disagreement survives.',
'Let the design lead select the fastest flow.|Checkout is shorter. Refund calls spike as riders miss their receipt.'],
[14,'A pass scans twice','A test gate accepts the same pass twice. The publicity team has already booked a launch.',
'The invite says early access. We have permission to limit this release to one pier.',
'Four of forty retries produced duplicate entries. We can repeat those tests before opening.',
'Quality at the source','Acceptance tests define working software. Fix the cause before expanding a pilot.',
'Hold the affected build and repeat the failing tests.|A retry fix passes the gate test and the pilot reopens with a clean history.',
'Hire attendants to reconcile the pilot scans by hand.|The pilot carries on with extra staff. The retry defect remains in the queue.',
'Turn off offline entry for all trial passengers.|Duplicates stop, but tunnel riders return to the ticket office.'],
[23,'The release keeps paging us','Most riders have switched. Each weekend, the same support question interrupts the developers.',
'Most callers changed phones and cannot find their pass. The FAQ uses an old screenshot.',
'We keep answering the same message. The next sprint has space for one small change.',
'Learn from the last sprint','A retrospective creates an improvement the team can try and measure next time.',
'Test a recovery prompt and track repeat contacts.|The team fixes the confusing step and checks call volume after each release.',
'Extend weekend engineering support for a month.|Callers get faster answers while the underlying problem stays in the app.',
'Send a weekly troubleshooting note to all riders.|Most people ignore the message until it is too late to use it.']
],[
[15,'Steel slips by three weeks','Steel is late. The crane is booked, landscaping is ready and the council expects the same opening date.',
'The frame needs the steel. Roofing needs the frame. Landscaping has four weeks of float.',
'Our supplier can split the shipment. Bringing the entire order by express costs much more.',
'Critical path','A delay on the longest dependent chain moves completion. Work with float can wait.',
'Split the critical steel lot and rebook the lift.|The crew closes the critical gap while landscaping uses some of its float.',
'Expedite the full order and retain the crane.|The frame goes up early. Express charges use much of your remaining reserve.',
'Bring landscaping forward to keep crews working.|The grounds look finished while the roof waits for the frame.'],
[20,'The mayor’s new terrace','A donor offers furniture if you add a terrace. Drawings are already approved.',
'The slab design does not cover a terrace. We need an engineering review before changing it.',
'The board meets tomorrow. It can approve scope changes after seeing the schedule and cost effects.',
'Integrated change control','Assess the whole change and get the right authority to decide before updating a baseline.',
'Model the impacts and take a change request to the board.|The donor accepts a separate follow-on project. The reading room keeps its opening date.',
'Commission a complete alternative design for the board.|A detailed option reduces uncertainty, but design fees rise before a decision.',
'Reserve space in the current layout pending approval.|Installers pause work against conflicting drawings. Revisions pile up.'],
[16,'Halfway, or behind?','The fit-out contractor sends its own accounts. Its plan was €2m. Accepted work was worth €1.8m and invoices reached €2.25m.',
'The crew reports hours, not completed rooms. Two floors are still missing inspection records.',
'The contractor spent more than it earned. The treasurer wants a forecast for this work package.',
'Earned value','Compare earned value to spend and to plan. Here cost efficiency is 0.80 and schedule efficiency is 0.90.',
'Reconcile accepted work and reforecast the remaining cost.|The review uncovers repeated finish work. You fund a targeted recovery plan.',
'Buy overtime to clear every remaining inspection.|Rooms move forward, but the cost trend worsens as all teams go on overtime.',
'Report progress against invoices issued to date.|The forecast looks healthy until the council compares it with unfinished rooms.'],
[17,'A building without keys','Reading rooms are ready. Facilities has no equipment training and one subcontractor still has an open claim.',
'The operator can attend a walkthrough on Thursday. The defect list already has owners.',
'The sponsor will accept a signed exceptions register. Final payment depends on agreed closeout.',
'Transition and closure','Confirm acceptance, ownership of open work, knowledge transfer and contract closure.',
'Arrange training, signed acceptance and a claims review.|Facilities runs the walkthrough and signs for the building with a named claims owner.',
'Retain the contractor to operate the first month.|The library opens on time. Temporary support raises cost and delays internal ownership.',
'Send the drawings and book the public opening.|Opening week stalls when facilities cannot operate the new systems.']
],[
[3,'The line on the map','The access road draws objections. Preliminary permits exist, but vehicles would cross a community orchard.',
'Growers use that lane on market days. They offered another access window at the last meeting.',
'The main contractor can change delivery slots until Friday. An entirely new road takes longer.',
'Stakeholder engagement','Bring affected people into decisions while practical alternatives remain available.',
'Walk the route with growers and agree delivery windows.|The orchard stays open. Growers and drivers have a named point of contact.',
'Commission a second access route across the ridge.|A second route reduces interference. Survey fees consume part of the contingency.',
'Send the permit with the original delivery calendar.|Growers challenge the timing. A new review holds up deliveries.'],
[8,'The grid window closes','The grid operator offers one connection slot. The billing app is still changing after each customer trial.',
'Residents want to test different displays. They can do that without a live grid connection.',
'We can validate the interface now. A missed window adds a month to commissioning.',
'Tailor the delivery approach','Link fixed milestones to flexible work through explicit dependencies and interface checks.',
'Keep the grid milestone and iterate the display separately.|The interface passes. Residents continue shaping the screen between releases.',
'Fund a second crew to finish every screen before the slot.|The demonstration goes live, but extra work goes into screens customers later discard.',
'Align connection with the last customer feedback cycle.|The display improves while turbines wait for the next grid appointment.'],
[19,'Readings without permission','The trial sends detailed household consumption to the support dashboard. The agreement covers totals only.',
'Participants consented to daily totals. They are still interested in the trial if we respect that limit.',
'We can switch to totals today and hold detailed records for the privacy lead’s review.',
'Compliance boundaries','Contain the issue, consult the accountable reviewer and verify the agreed limits before continuing.',
'Pause detail sharing and validate the approved feed.|The pilot resumes with daily totals after the reviewer confirms the revised settings.',
'Stop the entire trial and purchase a replacement platform.|The data flow stops. A procurement cycle delays customer benefits.',
'Remove the dashboard view and schedule a later review.|The hidden feed is still sending fine-grained records. Customer trust drops.'],
[24,'A handover nobody wants','Operators say they cannot support the new household service after the pilot team leaves.',
'Two local volunteers answer most questions already. They want to teach others.',
'We can open a practice account for every support shift and track unresolved cases.',
'Adoption planning','People need time, support and a way to demonstrate confidence in their new responsibilities.',
'Pair local champions with shifts and test real support calls.|Operators resolve sample calls on their own and take ownership of the service.',
'Keep the pilot team on retainer through the next quarter.|Service stays stable at a premium, while the local team has less time to practise.',
'Issue the manuals and collect signatures from shift leads.|The paperwork is complete. Unanswered cases accumulate in the first week.']
],
[
[4,'Green reports, empty aisles','The carrier claims 98% on-time delivery. Store managers still report stockouts at opening.',
'We count a trailer when it reaches the depot gate. Nobody clocks how long it waits inside.',
'A customer cannot buy a box at the depot. Our first two hours are when we lose the most sales.',
'Shared success measures','Agree on the outcome and the measurement point before optimising a process.',
'Trace sample orders to shelves and agree one service measure.|Both teams now see the gap between arrival and stocking. The overnight queue becomes visible.',
'Purchase live trailer tracking for every route.|You can see arrivals precisely, but still need store staff to explain most gaps.',
'Use the carrier contract as the performance standard.|The report stays green while store complaints continue.'],
[12,'The midnight price','A carrier asks for a premium to deliver at midnight. Your agreement already reserves some early slots.',
'Our contract covers five early deliveries. The carrier priced all twelve as new work.',
'Only the seven busiest shops need extra cover. My receiving crew can stagger the rest.',
'Contract administration','Check obligations against the demand gap before negotiating an adjustment.',
'Enforce reserved slots and price the seven additional runs.|You preserve existing rights and agree a short trial for the extra routes.',
'Buy a dedicated midnight fleet for all twelve stores.|Arrival improves quickly. You pay twice for five of the slots.',
'Retain the base contract and prioritise the five nearest shops.|Nearby shops recover. The busiest sites still have no early replenishment.'],
[21,'The scanner counts double','Three stores report two items received for every one delivered. A chain-wide rollout starts tomorrow.',
'A retry posts a second receipt. We can split affected batches out of tomorrow’s release.',
'My shelves look full in the system. The replenishment order for the next truck just vanished.',
'Issue ownership','An event that has already occurred needs containment, an owner and a verified fix.',
'Isolate the batch and assign a joint reconciliation lead.|Stock is corrected and the retry fix is proven at the affected stores first.',
'Add a receiving clerk at each shop to check receipts.|The manual check catches most duplicates. Labour cost rises across the chain.',
'Move affected stores to the end of the rollout.|New stores inherit the retry problem because nobody corrected it.'],
[6,'Night shift left behind','Your day team is ready. Night staff were absent from the training shifts.',
'Experienced pickers can coach in pairs for two nights without changing the route plan.',
'Let the night lead demonstrate an exception. Watching a training video will not prove it works.',
'Transfer knowledge','Let the receiving team practise and demonstrate the work before handing it over.',
'Pair crews and let night leads run a sample exception.|Both shifts can handle missing crates without calling the pilot team.',
'Buy vendor coverage for the first two weekends.|Experts carry the weekend load. Local crews still need a rehearsal.',
'Circulate the recording and confirm it was opened.|The first mixed pallet waits until the day staff come back.']
],[
[22,'Storm over the harbour','Storms may force the outdoor show inside. A smaller covered hall is available until Friday.',
'We can hold the hall for a deposit. The performers need a decision two days before the show.',
'The hall fits the priority audience and has a step-free entrance. We would need staggered sets.',
'Risk responses','Choose a response, a named owner and an observable trigger before uncertainty becomes an issue.',
'Hold the hall and agree when the venue lead will switch.|The hall stays available. Everyone knows when a decision is due.',
'Move all sets indoors and add an extra performance.|The weather risk falls. Two performances consume the production reserve.',
'Keep the outdoor venue and revisit the forecast next week.|The option expires. A late move will involve a venue search.'],
[11,'One crew, two stages','The lighting crew is double-booked. Both stages want the same technicians on Friday morning.',
'The smaller stage has half a day of float. The headline rehearsal cannot move.',
'The access walk needs the main stage clear by lunch, but the side stage can stay closed.',
'Resource levelling','Use available float to resolve competing demands before extending the end date.',
'Sequence both rigs around the fixed main rehearsal.|The same crew handles both stages and the access walk starts at lunch.',
'Bring in another specialist crew to work in parallel.|Both stages finish early. You pay a premium for short-notice specialists.',
'Give both stages half of the crew for the morning.|Neither team completes a rig before lunch. The rehearsal is pushed back.'],
[9,'More seats, less space','A sponsor wants another viewing platform where the agreed access route runs.',
'The sponsorship agreement promises visibility. It does not specify another platform.',
'The access route is a signed acceptance condition. We can offer an alternative viewing area.',
'Scope and acceptance','Protect approved requirements while looking for an alternative that serves the underlying need.',
'Protect the route and negotiate a different sponsor area.|A shared viewing area meets the visibility commitment and passes the rehearsal.',
'Commission a separate premium deck outside the route.|Both groups get a dedicated area. The stage budget takes a substantial hit.',
'Defer the discussion until the last venue inspection.|The sponsor orders signs for a platform that cannot be accepted.'],
[7,'Two versions of the show','The weather has changed. Artists and ushers are circulating different running orders.',
'The printed sheet is already out of date. Every stage lead has access to the operations channel.',
'Some ushers have radios only. I can collect confirmations from each sector lead.',
'Closed-loop communication','A sent message is not proof of understanding. Confirm who received the latest decision.',
'Issue one version and collect acknowledgments by sector.|Every stage confirms the new timings. Guests receive a consistent message.',
'Dispatch extra coordinators with updated printed packs.|Most teams are reached in person. Reprinting and runners add cost.',
'Publish the new timetable on the ticket website.|Visitors see the change before the ushers. Queues build at the wrong doors.']
],[
[18,'Three operators, three vetoes','All operators support a joint pass. Each believes it can set the final tariff.',
'The operators agree on the passenger outcome. Nobody has documented who can decide a dispute.',
'The regional board can approve programme rules. Each operator owns its own service procedures.',
'Decision rights','Define decision limits, escalation and accountability across organisations before a dispute stalls delivery.',
'Have the board agree authority and a tariff escalation path.|The first dispute has an owner and a decision date. Operators keep local service control.',
'Contract an outside chair to facilitate every tariff meeting.|Meetings improve, but the chair still needs authority from the board.',
'Let the largest operator announce a preliminary tariff.|Smaller operators suspend the trial until their rights are settled.'],
[0,'The missing five minutes','Each line meets its own punctuality goal. Passengers still miss the last connection.',
'Most missed transfers happen at a single interchange. We need five minutes for the accessible route.',
'Holding every train would disrupt the full network. A single timetable change is within our remit.',
'A common vision','Optimise the whole passenger journey and give all teams a common definition of success.',
'Pilot a timed connection and measure completed journeys.|A shared measure exposes the real bottleneck. More riders make the last train.',
'Fund network-wide standby vehicles after the last service.|More people get home, but the extra fleet is expensive to maintain.',
'Raise the on-time departure target on all lines.|More trains leave on time while connecting passengers are still on the platform.'],
[25,'A new regional fare rule','A new concession takes effect before launch. The pilot has only been tested on full fares.',
'Affected riders make up one trip in four. They can test a new rule this week.',
'The operator board can move a cosmetic feature into the next release to free up testing time.',
'External change','Translate an external requirement into impact, priority and verified acceptance.',
'Assess affected journeys and swap in concession testing.|The updated pilot passes with concession riders before the deadline.',
'Commission a dedicated concession app for launch.|Coverage is possible, but the second system doubles operator training.',
'Postpone the entire integration until the next timetable.|The old fare stays in place. Operators miss a chance to deliver the compliant pilot.'],
[5,'A promise after handover','The sponsor wants to announce success using app downloads. Operators say the promised benefit is easier transfers.',
'We can compare completed connections by route and survey riders who need assistance.',
'We can own a monthly review after closure if the board assigns one service manager now.',
'Benefits ownership','Agree who will verify the promised outcome once the temporary project team leaves.',
'Name a service owner and schedule transfer-outcome reviews.|Operators accept the baseline and a timetable for correcting missed transfers.',
'Retain the project office for another quarter of surveys.|You get a rich data set, but the permanent review owner is still undecided.',
'Close using app downloads and positive launch feedback.|The release lands. Nobody can show how many journeys actually improved.']
]]
export const rounds=cases.map((group,id)=>group.map(([task,headline,problem,a,b,concept,lesson,...acts],i)=>({task,headline,problem,lines:[a,b],concept,lesson,acts:acts.map((v,k)=>[actions[id*4+i][k],v.split('|')[1]])})))
export const fresh=()=>({team:74,cost:0,late:0,earned:0,heard:[],plan:[],log:[],stage:'brief',seen:[],visit:0})
export const outcome=(p,r)=>Math.min(p.unit?100:p.target+125,Math.round(p.start+(p.target-p.start)*Math.max(0,r.earned)/100))
export const due=(p,r)=>Math.round(p.weeks*r.log.length/4)+r.late
export const win=(p,r)=>!r.handover?.open&&r.log.length===4&&outcome(p,r)>=p.target&&r.team>=60&&r.cost<=p.budget&&r.late===0
export const endText=(p,r)=>r.handover?.open?'Conditional handover':win(p,r)?'All commitments met':outcome(p,r)>=p.target?'Target reached with trade-offs':'Recovery needed'
// Each project has its own cost curve, benefit curve, cost and value of premium alternatives,
// unresolved delays, and mitigation value. Costs are in thousands of euros.
const models=[
 [[20,24,32,24],[32,22,29,17],[9,9,5,7],[1,-3,1,-1],[1,1,1,1],[4,2,4,2]],
 [[24,35,29,12],[18,33,32,17],[10,7,13,6],[4,-2,3,-2],[3,2,2,1],[4,2,4,3]],
 [[13,47,24,16],[12,45,24,19],[8,11,15,6],[1,-3,-5,2],[2,4,2,2],[2,6,3,3]],
 [[12,28,31,29],[17,28,25,30],[11,12,8,7],[-5,5,0,-1],[1,2,2,1],[3,4,5,2]],
 [[27,36,22,15],[24,27,23,26],[14,6,15,4],[2,5,4,1],[2,1,1,1],[6,2,3,3]],
 [[15,29,38,18],[15,34,32,19],[7,14,13,9],[-3,3,1,-3],[3,1,3,2],[5,4,4,2]]
]
export function planned(p,week){
 const t=week*4/p.weeks
 return models[p.id-1][0].reduce((a,v,i)=>a+v*Math.min(1,Math.max(0,t-i)),0)
}
export function earned(p,r){
 return Math.round(p.budget*r.log.reduce((a,e,i)=>a+models[p.id-1][0][i]*[1,.89,.54][e.k],0)/100)
}
function wScale(r,n){return r.boards?.[n]?.links?.length ? .87 : .96}
export function apply(p,r,k){
 const n=r.log.length
 if(n>=4||!Number.isInteger(k)||k<0||k>2||r.stage!=='choose')return
 const prep=r.plan.includes(n), both=r.heard.length===2,prev=r.log.at(-1),late=prev?.k===2&&!prep
 const old=outcome(p,r)
 const [cost,value,extra,boost,delay,protect]=models[p.id-1]
 const price=Math.round(p.budget*(.89*cost[n]+(k===1?extra[n]:k===2?-3:0)+(prep?-protect[n]*.6:1)+(late?2.5:0))/100)
 const trust=[1,-3,-9][k]+(both?1:-1)-(prep?0:1)-(late?2:0)+(k===2?1-delay[n]:0)
 const change=k===2?Math.max(1,delay[n]-(prep?1:0)):k===1&&p.id===3&&n===2?1:prep||k===1?-1:0
 const memo=late?'The unresolved issue from the last review used part of your reserve.':prep?'Early work on “'+p.prep[n]+'” reduced this phase’s cost.':prev?.k===1?'The last decision used extra funds. Check the forecast before committing more.':'The team handled this without advance preparation.'
 const before=r.late,morale=r.team
 r.cost+=price;r.late=Math.max(0,r.late+change);r.team=Math.max(0,Math.min(100,r.team+trust))
 r.earned+=Math.round(value[n]*[wScale(r,n),.79,.08][k])+(k===1?boost[n]:0)+(prep?Math.min(2,protect[n]):0)+(both?1:0)-(late?4:0)-(k===2?5:0)
 r.earned=Math.max(0,r.earned)
 r.log.push({k,old,metric:outcome(p,r),price,trust:r.team-morale,slip:r.late-before,task:rounds[p.id-1][n].task,memo,week:Math.round(p.weeks*(n+1)/4)+r.late,talked:[...r.heard],spent:r.cost,team:r.team})
 r.heard=[];r.stage='result'
}
const trials=['Test with commuters','Bring in a fit-out inspector','Host a meter clinic','Run a second store pilot','Add a dress rehearsal','Trial the transfer with riders']
export function supportOptions(p,r){
 const gain=[7,5,8,9,6,7][p.id-1]
 const testGain=outcome(p,{...r,earned:r.earned+gain})-outcome(p,r)
 const cost=x=>Math.round(x*p.budget/100)
 return [
 {title:trials[p.id-1],cost:cost(6),effect:'+'+testGain+(p.unit?' percentage points':' homes')+' · −3 morale',gain,team:-3,time:0,ok:testGain>0},
 {title:'Call in a relief crew',cost:cost(4),effect:'+'+Math.min(100-r.team,12)+' morale',team:12,gain:0,time:0,ok:r.team<100},
 {title:'Book a parallel shift',cost:cost(7),effect:'Recover 1 week · −4 morale',team:-4,time:-1,gain:0,ok:r.late>0}
 ]
}
export function support(p,r,i){
 if(r.stage!=='result'||r.support||r.log.length===4||!r.log.length)return false
 const a=supportOptions(p,r)[i]
 if(!a?.ok||r.cost+a.cost>p.budget)return false
 const e=r.log.at(-1),prior=r.team
 r.support=a.title;r.cost+=a.cost;r.late+=a.time;r.earned+=a.gain;r.team=Math.min(100,Math.max(0,r.team+a.team))
 e.price+=a.cost;e.trust+=r.team-prior;e.spent=r.cost;e.team=r.team;e.metric=outcome(p,r);e.week=due(p,r);e.slip+=a.time
 e.support=a.title+' · €'+a.cost+'k · '+a.effect
 return true
}
export function proceed(r){if(r.stage==='result')r.stage=r.log.length===4?'done':'talk'}

