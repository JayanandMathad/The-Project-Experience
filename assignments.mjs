import {crew} from './stories.mjs'
import {field} from './field.mjs'
// Each assignment follows a different service from its first user to handover.
// Partner entries correspond to the four milestones, in order.
export const cases=[
{
 place:'Pine Quay ferry terminal',
 teaser:'A rider pays twice for one crossing. Can you get a valid ticket onto the phone before boarding?',
 case:'Passengers buy a ferry ticket on their phones. At the pier, the signal cuts out between payment and ticket delivery. Some people pay twice. Others abandon the queue. Only 42 in every 100 first-time buyers finish with a pass the gate can read.',
 mandate:'Lead the mobile team through four two-week sprints. Get at least 85 in 100 new riders through the gate with one valid purchase before the summer timetable starts.',
 reason:'A paid order and a usable ticket are different things. The gate is where we find out whether we delivered.',
 approach:'Each fortnight, release a small change to riders and watch what happens at the pier. Nia orders the backlog. Leo and the developers decide how much they can finish.',
 limit:'You can arrange field trials and move people between support and testing. Sana approves fare changes or extra funds. Tom can halt boarding tests.',
 tension:'Marketing wants a rewards demo. The pier needs proof that a passenger can still board without a signal.',
 question:'Why does the sales report look better?',
 answer:'It counts payments. The gate counts journeys. A second payment can increase sales while leaving a family stuck outside.',
 options:['One team can help riders in person, but we learn about only one gate.','We compare two busy routes. Riders must recover a missing pass without help.'],
 board:['Tom Ellery','Pine Quay Ferries','Runs the morning boarding line. Can pause a trial if it holds a sailing.','Bring me to the gate at 05:40. Watching one family board tells us what the office demo misses.'],
 partners:[
 ['Anna Beck','Commuter representative','Harbour Riders Forum','Collects passenger reports from the first two sailings.','What happened after you paid?','My bank showed the charge, so I closed the app. At the gate there was no pass. I had to start again.','A first-time rider and an unregistered phone'],
 ['Luca Hale','Support desk lead','Pine Quay Digital','Trains agents to settle missing ticket calls before departure.','What do callers read back to you?','The receipt has a payment number. The help desk searches by ticket number. When a screen disappears, neither of us has both.','Two anonymised payment records'],
 ['Mara Feld','Test engineer','Quay Test Lab','Signs the test record for each gate version.','Where can we reproduce this?','Both gates use the last downloaded ticket list until the next sync. Our lab has only one reader.','A second reader and a disconnected test lane'],
 ['Owen Price','Refunds analyst','Pine Quay Finance','Reconciles purchases against cancellations and replacement passes.','Which claims keep coming back?','A phone transfer looks like a second passenger to the old system. The agents have to ask the same developer every Saturday.','A sample of reopened recovery cases']
 ]
},
{
 place:'Larkstone civic quarter',
 teaser:'The old lease ends in winter. A single shared crane could leave the town without a library.',
 case:'The library is losing its rented home. The council has promised a permanent building on the old car park, with reading rooms everyone can reach. The contractor has a design and a start date. No work has passed inspection yet.',
 mandate:'Coordinate the contractor, council and library staff. By week 48, get at least 90% of the planned work formally accepted and all essential spaces ready for readers.',
 reason:'We can finish minor items later. We cannot hand staff an inaccessible building, even if the contractor reports 100% complete.',
 approach:'Use approved drawings and a fixed sequence. The frame needs the foundations, the interior needs a roof, and staff need a tested building before opening.',
 limit:'You can resequence approved work and book inspections. The trust board controls design changes. The council can refuse the keys.',
 tension:'The steel yard and crane company have offered different dates. The council has already told schools when visits begin.',
 question:'Why can’t we rely on the contractor’s percentage?',
 answer:'Their certificate covers work they say they installed. The council counts only packages someone has inspected and accepted. Ask Iris to reconcile the two.',
 options:['Train the first group in the reading wing while facilities prepares the remaining rooms.','Move once, with all rooms available. Any missing inspection can hold the whole opening.'],
 board:['Helen Rowe','Larkstone Library Service','Takes custody of the building and grounds. Can refuse a handover without trained staff.','Walk me through a normal Monday. I want to see who opens up and who answers the first fault call.'],
 partners:[
 ['Ravi Sen','Council scheduler','Larkstone Council','Controls road access and shared crane reservations.','How much room is in the lifting plan?','The next project has the crane on Monday. We can switch our slot only if the other contractor agrees before Thursday.','A joint booking review with the crane operator'],
 ['Lena Ortiz','Project architect','Studio Elm','Maintains the approved drawings and records design changes.','What did the donor actually fund?','The furniture is in writing. The roof design, revised loads and extra review time are absent from the offer.','A marked-up scope comparison'],
 ['Cal Burke','Site foreman','Mere Works','Runs fit-out crews and signs daily installation reports.','Why do the figures differ?','My progress sheet includes rooms the council has not visited. Accounts also posts materials as soon as the trucks arrive.','An inspected-room ledger'],
 ['Alice Greer','Branch librarian','Larkstone Library Service','Organises the move and the first staffed shift.','Who is on duty at opening?','The caretaker who attended the demonstration is moving branches. My opening team still needs the actual keys and the fault number.','A rehearsal with Monday’s opening team']
 ]
},
{
 place:'Fernhill Ridge',
 teaser:'420 more homes are waiting for wind power. The planned access road crosses a working orchard.',
 case:'Fernhill already supplies 180 homes. To serve another 420, the cooperative needs new wind turbines connected to the grid and a billing service residents trust. The proposed delivery route crosses a community orchard just before harvest.',
 mandate:'Secure access, protect the grid appointment and test the service with households. Reach 600 homes with verified meter readings in 32 weeks.',
 reason:'A turbine turning on the ridge does not mean a household can see its usage or trust its first bill.',
 approach:'The grid appointment is fixed. While the construction team works towards it, residents try each version of the bill and ask for changes.',
 limit:'You can schedule trials and negotiate access. Landowners must agree to a revised route. The operator controls the connection and Inez approves new spending.',
 tension:'Growers want their harvest protected. A delay could cost the only available connection date.',
 question:'Do the current permits settle access?',
 answer:'They describe the original route. The orchard now extends past the line on that map. The people who manage the land need to see the revised plan.',
 options:['Prove the first bills with one valley before inviting the next. The second valley will wait.','Start both valleys together. Different meter models could need separate support.'],
 board:['Will Hart','Fernhill Growers','Negotiates vehicle access on behalf of the orchard members.','Meet me by the east gate with the delivery times. We can mark the paths the harvest crew needs.'],
 partners:[
 ['Kate Mossley','Grid coordinator','Highbank Grid','Checks site readiness and controls appointment changes.','Can the haulage date move?','You have a little room before our readiness review, but the access plan is part of the evidence we require.','A joint route and readiness review'],
 ['Theo Wade','Commissioning technician','Ridgetop Works','Coordinates connection testing with the utility.','Which test needs the live grid?','We can use dummy bills in the office. The connection certificate depends on an actual export reading at the turbine.','An attended live meter test'],
 ['Mei Lam','Data steward','Fernhill Cooperative','Approves access to household consumption records.','What did residents agree to share?','The form names daily totals for billing. The current help desk export also shows individual hours.','A comparison of consent forms and sample files'],
 ['Ed Holt','Resident volunteer','Lower Vale Forum','Hosts drop-in sessions for first-time meter users.','Who helps if a bill looks wrong?','The pilot team always answered. My neighbours still have that mobile number on their fridges. It stops working on Friday.','A resident-led support call']
 ]
},
{
 place:'Teal Basin distribution district',
 teaser:'The carrier reports 98% on time. Only 51% of orders reach the shelf before shoppers arrive.',
 case:'Across twelve shops, the carrier stops its clock at delivery. Shoppers judge the store at opening time. Pallets can sit between the loading bay and the aisle, so both the carrier’s 98% and the stores’ 51% can be true.',
 mandate:'Follow an order from truck to shelf. Bring complete orders on the shelf at opening from 51% to 93% in 16 weeks, using the existing depot.',
 reason:'On a promotion morning, the first customer to see an empty shelf has no reason to trust our delivery report.',
 approach:'Keep the carrier contract in force. Try a new handover at a few shops, measure shelf availability, then adjust the routine before each wave.',
 limit:'You can change receiving routines and train staff. Emil negotiates with the carrier. Mina must approve extra charges and changes to store coverage.',
 tension:'The carrier wants a paid midnight slot. The stores say no one is available to sign between shifts.',
 question:'Which handover matters to the customer?',
 answer:'Delivery tells us the truck arrived. Receiving tells us someone took custody. Only the shelf check tells us the customer could buy the whole order.',
 options:['Compare two shops closely. The rest keep their current routine for longer.','Move a region together for the promotion. Cover more handovers with the same trainers.'],
 board:['Sam Ortiz','Teal Basket nights','Represents the people unloading deliveries between shifts.','Show me who is scheduled at midnight. A delivery slot without someone to sign is just a parked truck.'],
 partners:[
 ['Lia Marsh','Carrier dispatcher','Willow Freight','Holds driver arrival records and the route schedule.','When do you stop the clock?','At the bay scan. Drivers can wait for a signature after that. My route report never sees when the boxes leave receiving.','A driver log paired with store timestamps'],
 ['Dan Cole','Receiving supervisor','Teal Basin depot','Books unloading teams against contracted slots.','When have we used a premium slot?','Two stores already receive early during holidays. The booking team keeps those reservations on a separate sheet.','A reconciliation of slots against the contract'],
 ['Ada Fox','Scanner developer','Counterline Systems','Maintains the receiving software and retry logs.','What happens when the signal drops?','The device resends the same receipt if it never sees the confirmation. The depot sees two messages for one pallet.','A controlled receipt replay'],
 ['Ben Mora','Opening shift assistant','Teal Basket stores','Checks the morning shelves against each delivery.','Who closes the exception overnight?','The night crew puts missing items on paper. The morning team starts a new list before anyone reads it.','A shift-to-shift exception drill']
 ]
},
{
 place:'Lantern Pier',
 teaser:'Two stages, one opening night. Last year the access queue missed the first act.',
 case:'Lantern Live has sold tickets for an outdoor festival on the pier. Last year some guests were still waiting for step-free entry when the first band finished. This year a storm could move the whole show into a smaller hall.',
 mandate:'Prepare two stages, a tested indoor alternative and a route everyone can use. Reach 92% opening readiness by the fixed show date in 12 weeks.',
 reason:'The audience paid for a full concert. Getting the band on stage is only part of that promise.',
 approach:'Plan backwards from the first note. Reserve venues, coordinate shared crews and rehearse the final running order. Changes need a single approved version.',
 limit:'You can assign rehearsals and book approved options. Rae controls the running order. The venue lead decides on a weather move. Jada approves extra scope.',
 tension:'The covered hall needs a commitment by Friday. The weather forecast arrives later, and the hall has fewer entrances.',
 question:'Can we count a reserved hall as ready?',
 answer:'A contract guarantees space. We still have to show how the audience gets inside, how artists move and who tells the volunteers which plan to use.',
 options:['Space out arrivals to ease pressure on entrances. Artists may need different call times.','Open both stages together. A single delay could put both entry queues under pressure.'],
 board:['Glen Kerr','Lantern Pier operations','Runs the entrance stewards and coordinates crowd movements.','Give my volunteers one changeover plan they can rehearse. Two versions in two group chats will not work.'],
 partners:[
 ['Eva Leigh','Artists’ representative','Pier Musicians Guild','Coordinates the arrival of performers and instruments.','What changes if the hall takes over?','The stage door becomes the loading door. Our first two bands would arrive at the same time as the sound equipment.','An indoor changeover with the first band'],
 ['Milo Dean','Lighting technician','Arc Stage Services','Schedules the lighting crew across both stages.','Are the two bookings independent?','There are two company names on the sheet. I freelance for both, and I am down to run both checks.','A crew-by-crew rehearsal list'],
 ['Faye Lane','Venue manager','Harbour Hall','Controls the fallback venue and its approved layout.','Where does the extra platform go?','The sponsor’s sketch uses the space where visitors turn towards the step-free entrance. We have no tested route around it.','A full entrance walkthrough'],
 ['Zoe Olsen','Volunteer lead','Friends of the Pier','Briefs volunteer ushers before doors open.','Which plan reached the ushers?','Both versions say final. One came from the artists and one from production. Our printed copies disagree by twenty minutes.','An acknowledgement from every usher captain']
 ]
},
{
 place:'North Reach interchange',
 teaser:'The train and bus both run on time. Eleven passengers still miss their connection.',
 case:'The railway, bus and tram operators sell separate tickets and protect separate timetables. Each can meet its own target while passengers get stranded. Only 47% of the journeys in the transfer trial work on one ticket.',
 mandate:'Lead the three operators through a joint fare and timetable programme. In 40 weeks, raise successful one-ticket transfers to 90%, including journeys that need assistance.',
 reason:'A traveller has one destination. We have to measure the whole trip, even when three companies share it.',
 approach:'The operators approve timetable changes on fixed dates. Between approvals, run live trials of transfer times, fare rules and passenger assistance.',
 limit:'You coordinate joint trials and service reviews. Operators own their timetables. The joint board settles tariff disputes. Ari approves extra funding.',
 tension:'All three operators want final say over fares. The last evening connection leaves little time for an assisted transfer.',
 question:'Why isn’t an app launch enough?',
 answer:'A download tells us a phone has the app. We need matched records that a person changed services on the same fare and reached the next vehicle.',
 options:['Trial one interchange and learn from complete journeys. Other lines will have to wait.','Coordinate all three operators immediately. Any fare exception needs joint agreement.'],
 board:['Kim Sun','North Reach Rider Council','Represents passengers who depend on connecting services.','Walk the last transfer with me at night. A lift closure changes which connection is possible.'],
 partners:[
 ['Raj Malik','Rail duty manager','Reach Rail','Coordinates the evening timetable and station decisions.','Who can settle a fare dispute?','My duty roster gives me authority to hold a train. The commercial agreement says something different about prices.','The three signed tariff delegations'],
 ['Liz Green','Bus scheduler','Cedar Bus','Plans the last departure and driver relief.','How was the walk originally timed?','It was measured from the station exit. The actual trip starts at the train door and sometimes includes the lift.','A timed walk with a passenger'],
 ['Noel Gray','Fare analyst','North Reach Tram','Validates fare combinations across ticket readers.','Which passengers did the trial include?','We issued full-price test passes to staff. Many riders on the evening route use discounted tickets.','A concession fare test across all readers'],
 ['Pia Hall','Passenger assistance lead','Loopline Partnership','Tracks missed transfers and books onward help.','Who sees the full journey afterwards?','Each operator closes its own case. We can match two legs if someone agrees to own the monthly report.','A joined sample of transfer outcomes']
 ]
}
]
export function cast(p){
 const d=field[p.id-1],s=cases[p.id-1],base=16+6*(p.id-1)
 const member=(idx,name,role,org,remit,line,question,record)=>({idx,name,role,org,remit,line,question,record})
 return [
 member(base,d[0],d[1],p.client,s.limit,d[2],s.question,s.answer),
 ...[0,1].map(n=>{const k=p.id*2+n,parts=d[17+n].split('|');return member(k,crew[k][0],crew[k][1],p.name+' delivery team',crew[k][2],parts[0], 'How do you work under pressure?',parts[1]+' '+parts[2])}),
 member(base+1,s.board[0],d[8],...s.board.slice(1)),
 ...s.partners.map(([name,role,org,bio,q,line,proof],n)=>member(base+2+n,name,role,org,bio,line,q,proof))
 ]
}

// Same order as the actions in each round. Only the chosen response is spoken.
const updates=[
[
['My pass was already on the phone as we went down the ramp. For once I could let my son scan it himself.','The pass worked, and now I have points. The two support teams sent me to each other when I asked about a refund.','I earned the points. I still missed the ferry while I waited for the pass to load.'],
['We watched both queues. The team agreed that a rider must be able to find a paid ticket after closing the app.','Both screens are live. My team now has to ask which version a rider sees before we can help.','It was fast in the demo. This morning a rider called with no confirmation number.'],
['We caught the duplicate at the second reader. I added that exact sequence to the next build test.','We matched the scans on paper. I still need to know what happens when the attendants leave.','The duplicate disappeared from the log. So did everyone with a dead signal.'],
['The replacement prompt sent the new phone to the original purchase. I can check for repeat calls next week.','An engineer took the Saturday queue. The same cases are already booked for Sunday.','The note went out on Monday. The rider changing phones at the pier on Saturday never saw it.']
],
[
['The first truck has the beams we need. I have written confirmation of a lift for the rest.','The whole shipment arrived for the original booking. I have a second invoice for express transport.','The paths look finished. The frame crew is still waiting for steel and the next crane slot.'],
['The trustees can now see what the terrace would add to cost and time before they vote.','They have two complete drawing sets. The extra design fee came through before the vote.','The foreman has already marked the space. The approved drawing still shows a different layout.'],
['We matched room numbers to the inspection sheets. Accounts can finally tell the trustees how much work is left.','The inspectors stayed late. I am still sorting out why the same work appears on three invoices.','The invoice report looks healthy. The council inspector has fewer rooms on the signed sheet.'],
['Monday’s team opened the doors without the contractor. I have a name to call about the outstanding claim.','We can open with a contractor on duty. Nobody on my rota has tried it alone yet.','The drawings arrived in my inbox. I am outside the building and the key is still with the installer.']
],
[
['The growers marked their harvest hours on the map. We have a route we can put in the readiness file.','I now have two routes to assess. We still need an agreement for whichever one the haulier uses.','The permit arrived. Our driver says the access he saw yesterday is different from the drawing.'],
['I have the export reading for the grid team. Residents can keep testing their bills without moving our slot.','Both crews made the appointment. The extra team charged for a full shift on the display.','The residents got their revision. My grid contact just offered our slot to the next site.'],
['We compared the sample to the consent form. The support team now receives only daily totals.','The feed is off. Now every household in the trial needs to be moved and tested again.','The screen is gone. I can still download the hourly file through the old report.'],
['I called during the evening shift. A local operator found my reading while the trainer listened.','The pilot team still answers. I asked who will take my call next quarter and nobody knew.','My neighbour followed the handbook. The number on the last page rang at an empty desk.']
],
[
['We followed a pallet together. Its bay scan was on time, but the receiving team was changing shifts. Now we both report shelf time.','The map shows the van at the right shop. I still cannot see who signed for the pallet.','My report is green again. The opening crew sent another photo of an empty shelf.'],
['Five runs already have a slot. The quote in front of us covers only the seven we need to add.','Every shop has a van. We are still paying for the five slots in our original contract.','The nearby shops are ready. The other seven are still sharing the late route.'],
['We traced the duplicate receipts to the retry queue. One person is checking every correction with the stores.','The clerks caught the duplicates by hand. I can still trigger the error by taking a scanner offline.','The first three shops are off the schedule. The same software is on the other nine scanners.'],
['Our night lead spotted the missing item, logged it and handed me one list at opening.','The vendor handled the first weekend. I still have the same question about our first shift alone.','The recording shows as watched. This morning we found two different lists for the same pallet.']
],
[
['The venue lead gave us a decision time. I can tell both bands which door to use if the weather turns.','We have indoor slots. Now I need the artists back for the extra set and a second sound check.','The hall released the booking. If the pier closes, I have nowhere to send the instruments.'],
['I finished the main stage and walked over to the second rig. Both teams had the same call sheet.','Both stages were lit on time. I still need to check the second crew’s settings against ours.','Each stage had someone present. Neither had enough people to run a full rehearsal.'],
['We walked the route with visitors. The sponsor has a new location and the turn is still clear.','The route is clear. The new deck has its own invoice and inspection date.','The sponsor has sent out seat numbers. We still have not agreed where that platform can go.'],
['Every sector lead read back the same first cue. We pulled the earlier copies from the doors.','The coordinators found the ushers. We have to repeat the run if the order changes again.','The website changed. My team is already at the gates with yesterday’s printed order.']
],
[
['I took a disputed fare to the joint board. This time one named person could record the decision.','The chair kept the meeting moving. The operators still disagree about who signs the price.','We printed the first fare. The other two operators have not agreed to honour it.'],
['We walked the connection with a passenger who needed the lift. The new timetable includes that part of the trip.','A spare vehicle collected the last riders. I now need a standby driver at every interchange.','My departure report improved. I watched a passenger reach the stop as the bus pulled away.'],
['The concession pass failed on the tram reader during the trial. We caught it before the fare went live.','The new app calculated the discount. There is a second set of fare rules to maintain.','The tariff team stopped testing. Riders still need separate tickets until the next timetable.'],
['I have an owner and a date for the first joint report. We will count the missed connections as well as the ones that worked.','The project office will call riders for three more months. We still need someone to take over afterwards.','Our launch email says the app is popular. The family who missed the last connection downloaded it too.']
]]
cases.forEach((s,i)=>s.updates=updates[i])
