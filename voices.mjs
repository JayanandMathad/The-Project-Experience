// Fixed cast directions, indexed by portrait ID. Never derive casting from array order.
const profiles=[
 'FMFMMFFM','MFFMFMMF','FMFMFMMF',
 'MFMFFMFM','FMFMFMFM','FMFMFFMF','MFMF'
].join('')
export const profile=i=>profiles[i]
const banks={
 F:/\b(samantha|ava|allison|susan|victoria|karen|tessa|moira|fiona|serena|veena|zoe|kate|stephanie|catherine|nicky|shelley|zira|aria|jenny|sonia|libby|natasha|hazel|sara|michelle|susan|heera|neerja|female)\b/i,
 M:/\b(daniel|alex|tom|aaron|evan|fredrick|oliver|lee|rishi|arthur|nathan|gordon|david|mark|guy|ryan|george|christopher|eric|roger|ravi|prabhat|male)\b/i
}
export function english(list,group){
 return list.filter(v=>(!group||!banks[group==='F'?'M':'F'].test(v.name))&&/^en([-_]|$)/i.test(v.lang)&&!/Albert|Bells|Bad News|Boing|Jester|Kathy|Wobble|Organ|Bubbles|Whisper|Zarvox|Bahh|Fred|Cellos|Trinoids|Good News|Junior|Superstar|Grandma|Grandpa|Hysterical|Rocko|Ralph|Princess|Deranged/i.test(v.name))
}
export function pickVoice(list,i,opt={}){
 const group=profile(i)
 if(!group)return null
 const vs=english(list,group),choice=opt['voice'+group]
 const match=vs.find(v=>v.voiceURI===choice&&choice)
 if(match)return match
 const rank=v=>4*Number(/^en[-_]US/i.test(v.lang))+2*Number(/premium|enhanced|natural/i.test(v.name))+Number(v.localService)
 const pool=vs.filter(v=>banks[group].test(v.name)&&!banks[group==='F'?'M':'F'].test(v.name))
 .sort((a,b)=>rank(b)-rank(a)||a.name.localeCompare(b.name))
 const usa=pool.filter(v=>/^en[-_]US/i.test(v.lang))
 const voices=usa.length?usa:pool
 return voices.length?voices[Math.floor(i/2)%Math.min(voices.length,4)]:null
}
