// The same choices are used in live cases and exam practice. Keep the consequences paired.
export const actions=`Pilot saved passes on one commuter crossing.|Staff a parallel team for both features.|Trial loyalty first and log connectivity feedback.
Test both flows against a shared rider goal.|Maintain separate flows for the two rider groups.|Ask design to optimise for checkout speed.
Hold the build and retest duplicate scans.|Cover the pilot with manual scan reconciliation.|Restrict trial entry to online passes for now.
Test the recovery prompt and measure repeat calls.|Extend weekend engineering cover for one month.|Send riders a weekly guide to common issues.
Split the critical steel lot and rebook its lift.|Expedite the full order to keep the crane slot.|Advance landscaping to protect crew utilisation.
Submit a change request with impact estimates.|Fund a complete terrace design for board review.|Reserve terrace space while awaiting board approval.
Reforecast final cost using inspected work.|Add shifts to clear the inspection queue.|Base this forecast on invoiced progress.
Schedule operator training, sign-off and a claims review.|Extend contractor operations for the first month.|Transfer the drawings and schedule public opening.
Walk the route and agree farm delivery times.|Survey a second route across the ridge.|Issue the permit with the original timetable.
Keep connection fixed and iterate the display.|Add a team to finish all screens before connection.|Align commissioning with the final feedback cycle.
Suspend detail sharing and check the approved feed.|Suspend the pilot and procure another platform.|Hide the detailed view pending a data review.
Trial live calls with each local shift champion.|Extend pilot support through the next quarter.|Collect signed manuals from each shift lead.
Trace orders and agree on a single shelf metric.|Install live trailer tracking across all routes.|Measure routes against contracted arrival times.
Enforce reserved slots and price the seven gaps.|Book a dedicated night fleet for all twelve stores.|Keep base terms and prioritise five nearby shops.
Isolate the batch for a joint reconciliation.|Add receipt checks by a clerk in every shop.|Move affected shops to the final rollout wave.
Pair shifts for a drill led by night staff.|Buy vendor cover for the opening weekends.|Track viewing of the recorded shift briefing.
Hold the hall and agree on a venue switch trigger.|Move indoors and book an additional performance.|Hold the outdoor venue until next week’s forecast.
Sequence the rigs around the main rehearsal.|Hire another crew to rig the stages in parallel.|Split the crew evenly between both stages.
Agree a sponsor location clear of the route.|Fund a premium deck beyond the access route.|Revisit placement during the final inspection.
Issue one version and verify receipt by sector.|Send extra coordinators with updated print packs.|Update the timetable on the public ticket site.
Set tariff authority and escalation with the board.|Appoint an external chair for each tariff meeting.|Ask the largest operator for a provisional tariff.
Pilot timed connections and track transfers.|Fund standby vehicles after the last service.|Tighten departure targets across all lines.
Assess affected trips and prioritise fare tests.|Build a separate concession app for launch.|Move integration to the next timetable change.
Name a service owner for transfer reviews.|Retain the project office for quarterly surveys.|Close against downloads and launch feedback.`.split('\n').map(s=>s.split('|'))

// Each interruption offers a time, capacity or evidence trade-off. Impact is posted once on release.
const calls=`Two staff accounts appear in the passenger sample. The next ferry leaves in ten minutes.|Rebuild the sample from gate logs|Recruit passengers on the next boat|Pay for a second observer
Weekend volunteers pulled out. Most refund calls come from weekend passengers.|Invite weekday commuters instead|Rebook a weekend trial|Bring in a weekend research panel
A spare reader runs behind the pier clock. The retry window is shorter than that drift.|Compare both clocks and replay the trace|Extend the test slot to repeat both runs|Hire a calibrated test rig
Half the callers lost their original handset. The help article assumes they still have it.|Rehearse recovery on borrowed devices|Hold the release for a caller workshop|Buy a supervised device lab
The second truck needs a separate unloading slot. The crane crew leaves at noon.|Resequence the two morning loads|Reserve the following morning|Buy a second unloading window
The donor wants a commitment before trustees vote. Only trustees can extend scope.|Prepare a conditional donor letter|Convene trustees for an extra review|Buy a rapid independent estimate
The invoice includes materials in storage. The contract recognises installed work only.|Split stored stock from installed value|Arrange a second site count|Hire an independent quantity surveyor
The caretaker transfers on Friday. The deputy has never opened the building.|Run a shadow opening before Friday|Delay the drill until the deputy starts|Pay for on-site contractor cover
Fruit collection overlaps the delivery convoy. Farmers share one access lane.|Use the remaining afternoon window|Move deliveries past harvest day|Rent a nearby holding yard
The operator moved its grid review forward. Meter graphics still have open comments.|Separate the connection evidence|Move the internal demonstration|Fund a parallel evidence team
A help desk queue contains a historic export with detailed readings.|Isolate the file and trace its recipients|Pause transfers for an expanded audit|Fund an independent access review
Two champions share a shift. The evening team has no live support.|Rotate a champion into the evening|Extend the shadowing period|Hire a relief operator
Store clocks use local time. Dispatch logs use depot time.|Reconcile timestamps for a sample|Observe a fresh overnight run|Commission a full log conversion
A booked carrier slot falls inside shift change. The bay has no relief crew.|Stagger the receiving break|Rebook the slot with the carrier|Fund an overlapping shift
A store has reordered stock from inflated scan counts.|Hold the reorder for a physical count|Recount the affected aisle overnight|Bring in an independent count crew
Night workers cannot attend the daytime drill. The morning truck cannot wait.|Split practice across shift handovers|Repeat the exercise next evening|Buy backfill for a dedicated drill
The backup hall closes before the last set. The closing artist has a fixed departure.|Reorder sets with the artist liaison|Rehearse a shorter indoor running order|Pay for a hall extension
A technician appears on two rehearsal lists at the same time.|Separate sound and lighting calls|Reserve another rehearsal window|Contract a second technician
The sponsor sold premium seats before the accessible route was checked.|Hold seats while mapping alternatives|Schedule a full seating review|Hire a temporary seating designer
Two cue sheets share a revision number. The stage manager has the signed copy.|Reconcile copies with the signed sheet|Pause for a sector briefing|Fund a runner for each sector
One director sent a delegate without voting rights. The tariff vote needs a quorum.|Collect a written delegation|Reconvene with voting directors|Fund a facilitated remote session
The lift is unavailable on the trial evening. The step-free detour adds seven minutes.|Time the detour with a rider|Repeat the trial after lift service|Arrange an accessible shuttle trial
A qualifying pilot passenger paid full fare. The receipt and reader disagree.|Reconcile the receipt and reader log|Repeat the concession sample|Commission a full fare audit
A bus route code changed during the journey audit. The old code now hides transfers.|Map old codes to the new route|Collect a clean follow-up sample|Fund a full timetable reconciliation`.split('\n').map(s=>s.split('|'))
export function incident(id,i){return calls[4*(id-1)+i]}
export const layouts=[
 [[3,4,4,3,3],[[],[],[1],[0],[2,3]]],
 [[4,3,5,3,3],[[],[],[0,1],[1],[2,3]]],
 [[3,5,4,3,3],[[],[],[1],[0],[2,3]]],
 [[4,3,4,4,3],[[],[],[0,1],[0],[2,3]]],
 [[3,3,5,4,3],[[],[],[0],[1],[2,3]]],
 [[4,4,3,3,4],[[],[],[1],[0,1],[2,3]]]
]
export function response(p,r,w){
 const i=r.log.length, row=incident(p.id,i)
 const cost=Math.max(1,Math.round(p.budget*.018))
 const exposed=!r.proof?.includes(i),staffed=r.plan.includes(i)
 const effects=[
 [0,staffed?-1:-4,exposed||p.id===1&&i===1?-4:1,0,staffed?'Your early preparation frees a lead.':'One lead absorbs the extra work.'],
 [0,1,2,staffed?0:1,staffed?'The reserved window covers the review.':'The additional review moves the milestone.'],
 [cost,0,2,0,'Outside support protects the schedule.']
 ]
 return effects.map(([fee,team,gain,delay,note],n)=>({title:row[n+1],fee,team,gain,delay,note}))
}

// Early commitments affect the cost of the same staffing decision across industries.
export const windows=[
 ['The commuter panel meets in cycle 1. Bring in the reviewer then or lose a week recruiting riders.',3,'Missed commuter panel'],
 ['The crane slot must be insured in cycle 1. Prevent rework then or lose a week rebooking the lift.',0,'Crane rebooking'],
 ['The grid operator attends only in cycle 2. Bring in the reviewer then or wait a week for a return visit.',3,'Missed grid review',2],
 ['Two receiving shifts overlap in cycle 1. Coach the first lead then or allow a week to reconcile shift records.',2,'Shift handover repeated'],
 ['The venue releases crew holds after cycle 2. Prevent rework in that cycle or spend a week arranging replacements.',0,'Replacement crew booking',2],
 ['A timetable team needs a briefing in cycle 2. Coach the first lead then or allow a week for timetable corrections.',2,'Timetable corrections',2]
]
