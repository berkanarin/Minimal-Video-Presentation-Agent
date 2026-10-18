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
