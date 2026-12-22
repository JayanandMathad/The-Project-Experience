// The reviewer needs a record that tests the stated claim, not a proxy.
export const evidence=`The gate reader has no signal. Which record shows the pilot worked?|A purchased pass opens the offline gate|A saved QR code displays in airplane mode|The image can display even when the gate refuses the ticket. Verify entry with a paid pass.
A customer hit Pay twice. What settles the complaint?|Two retries linked to a single settled charge|One confirmation appears on the passenger phone|A single receipt can conceal duplicate charges. Reconcile the payment ledger.
A rider retries at the same reader. Which log closes the defect?|One admission and one rejected replay|Two scans linked to one ticket number|One ticket number can still admit two passengers. Count admissions.
A commuter has lost their handset. Which test proves recovery?|Replacement works and old access expires|Replacement shows the original ticket|Check that only one valid pass remains in circulation.
The steel truck reached site. What clears the first lot?|Signed count and grade against the order|Recorded arrival and signed transport note|Delivery time alone says nothing about the specified material.
A terrace appears in a drawing revision. Which record governs the build?|Authorised revision matched to board minutes|Latest drawing acknowledged by the donor|The donor can request a change. The board controls the baseline.
The contractor reports 90% complete. Which value belongs in earned value?|Budgeted value of inspected, accepted rooms|Invoices paid for materials and installation|Earned value measures approved scope delivered at its budgeted value.
Facilities has all keys. Which evidence proves operational readiness?|Caretaker opens all areas without assistance|Contractor demonstrates the full opening routine|A demonstration by the contractor cannot show independent operation.
Two orchard owners share an access lane. Which record lets deliveries begin?|Both growers sign the route and time slots|The carrier accepts the revised route map|Carrier availability does not establish access rights.
Which reading proves energy is reaching the grid?|Operator confirms export at the connection|Turbine controller records local generation|Generation can occur before export is authorised or connected.
The dashboard hides detailed usage. Which evidence closes the privacy issue?|Sample outbound files against approved fields|Check the household screen after the update|A hidden field can still leave the system in an export.
Which test demonstrates that local support is ready?|Evening staff resolve a call without the pilot|Day staff demonstrate every escalation step live|The evening shift must be able to operate independently.
A carrier claims success before opening. Which record supports the store goal?|Complete order shelved before doors open|All cartons signed for at the receiving bay|A signed carton can sit in receiving for hours.
All twelve shops need service. What confirms slot coverage?|Named bay and shift confirmations for all 12|An invoice covering the seven additional runs|Paying a fee cannot confirm that a bay or shift is available.
A scanner sends a duplicate message. Which result passes?|Two identical scans add one physical receipt|Two scan events appear in the device log|Count the inventory movement, not the incoming events.
Which result demonstrates shift readiness?|Night staff clear a failed scan unaided|Each employee opens the full training video|Attendance is different from the ability to handle an exception.
A weather warning arrives. Which rehearsal validates the backup?|Full move completes inside the agreed window|Venue lead confirms the hall is available|The venue can be available while the transfer takes too long.
One technician covers both rigs. Which check protects the rehearsal?|Both tests finish with travel time included|Both bookings fit the equipment hire period|Shared staff need time to move between stages.
A platform moved after the route check. What is valid evidence now?|A complete step-free walk with the new layout|The original access plan with all changes marked|Retest the actual route after the layout changes.
Two schedules circulated. Which evidence closes the update?|Every sector confirms the same revision ID|The latest schedule shows eighteen opens|Repeated opens can come from the same sector.
A tariff dispute crosses operators. What demonstrates valid governance?|A test dispute reaches the authorised voter|All operators receive the new escalation chart|Walk a case through the agreed authority chain.
A passenger uses the lift detour. Which check proves a connection?|Assisted rider boards before the bus departs|The train reaches the hub inside tolerance|The customer needs the complete journey to work.
A discount appears on screen. Which record validates the fare?|Eligible transfer settles at the reduced rate|Reader recognises the correct concession category|Validate the amount charged through settlement.
The project team leaves next week. What secures benefits tracking?|Service owner accepts a dated review meeting|Project team distributes its final monthly report|A final report does not name who will act on future results.`.split('\n').map(s=>s.split('|'))
export function checkRecord(p,r,n){
 const e=r.log.at(-1),i=r.log.length-1
 if(!e||e.verified||e.recorded||r.stage!=='result'||![0,1].includes(n))return
 e.attempts=(e.attempts||0)+1
 e.recorded=n===0
 return e.recorded
}
