/** @param {number} t @param {number} start @param {number} end */
function phase(t,start,end){
 if(![t,start,end].every(Number.isFinite)||end<=start)throw Error('Counter needs finite time and end > start');
 const x=Math.max(0,Math.min(1,(t-start)/(end-start)));return x*x*x*(x*(x*6-15)+10);
}
/**
 * Seek-safe count in either direction. Source endpoints remain exact; precision
 * controls transitional states only. Format the final display explicitly.
 * @param {number} t @param {number} from @param {number} to
 * @param {number} start @param {number} end @param {number} [decimals]
 */
export function counterValue(t,from,to,start,end,decimals=0){
 if(![from,to].every(Number.isFinite))throw Error('Counter values must be finite');
 if(!Number.isInteger(decimals)||decimals<0||decimals>8)throw Error('Counter precision must be an integer from 0 to 8');
 const k=phase(t,start,end);if(k===0)return from;if(k===1)return to;
 const f=10**decimals,raw=from+(to-from)*k;
 return Math.max(Math.min(from,to),Math.min(Math.max(from,to),Math.round(raw*f)/f));
}
/**
 * A positive ratio and its reciprocal chart can share this clock. No zero or
 * negative domain: use counterValue and a signed chart for those data.
 * @param {number} t @param {number} from @param {number} to
 * @param {number} start @param {number} end
 */
export function ratioValue(t,from,to,start,end){
 if(![from,to].every(n=>Number.isFinite(n)&&n>0))throw Error('Ratio counter requires positive finite endpoints');
 const k=phase(t,start,end);if(k===0)return from;if(k===1)return to;
 return Math.exp(Math.log(from)+(Math.log(to)-Math.log(from))*k);
}
/**
 * A total built by its parts: part i arrives at start + i*gap and adds its own value
 * during `travel` seconds. Before the first arrival the value is 0; after the last it is the exact sum.
 * Parts must share one unit and must not overlap.
 * @param {number} t @param {number[]} parts @param {{start:number,gap:number,travel?:number}} timing
 * @returns {{value:number,total:number,arrived:number,since:number,end:number}} since: seconds since the latest arrival (Infinity before any)
 */
export function accumulate(t,parts,{start,gap,travel=.18}){
 if(!parts.length||!parts.every(n=>Number.isFinite(n)&&n>=0))throw Error('Accumulation needs finite, nonnegative parts');
 if(![t,start].every(Number.isFinite)||!(gap>0&&travel>0))throw Error('Accumulation needs finite times and positive gap and travel');
 const total=parts.reduce((s,n)=>s+n,0),last=start+(parts.length-1)*gap,end=last+travel;
 let value=0,arrived=0;for(let i=0;i<parts.length&&t>=start+i*gap;i++){arrived++;value+=parts[i]*phase(t,start+i*gap,start+i*gap+travel);}
 return{value:t>=end?total:value,total,arrived,since:arrived?t-start-(arrived-1)*gap:Infinity,end};
}
