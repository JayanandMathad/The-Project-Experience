import {fresh,outcome,due} from './stories.mjs'
import {money} from './kit.mjs'
export function restart(data,p){
 const old=data.runs[p.id]
 const previous=old.stage==='done'
  ? outcome(p,old)+p.unit+' · '+money(old.cost)+' · '+old.team+'% morale · week '+due(p,old)
  : old.previous
 data.runs[p.id]={...fresh(),previous,visit:(old.visit||0)+1}
}
