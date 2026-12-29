// 120 bpm: a beat is half a second, a bar two seconds, the film exactly 16 bars.
export const BEAT=.5,LEAD=.25,TAIL=.4,FPS=60;
/** route: how the dots travel INTO the act. */
export const ACTS=[
 {id:'hook',beats:8,route:'',style:'loose'},
 {id:'read',beats:4,route:'spiral',style:'loose'},
 {id:'nights',beats:10,route:'funnel',style:'loose'},
 {id:'writers',beats:8,route:'arc',style:'sweep'},
 {id:'share',beats:4,route:'wave',style:'loose'},
 {id:'hands',beats:15,route:'funnel',style:'loose'},
 {id:'close',beats:15,route:'burst',style:'loose'}
].reduce((all,a)=>{const from=all.length?all[all.length-1].to:0;all.push({...a,from,to:from+a.beats*BEAT});return all;},/** @type {{id:string,beats:number,route:string,style:string,from:number,to:number}[]} */([]));
export const DURATION=ACTS[ACTS.length-1].to;
/** @param {string} id */
export const act=id=>{const a=ACTS.find(x=>x.id===id);if(!a)throw Error(`Unknown act ${id}`);return a;};
// Beats from the start of each act.
export const HOOK={line:1.2,crowd:4};
export const NIGHTS={aside:1.2,first:2.4,swap:5.6,settle:1.6};
export const WRITERS={leave:2.2,spread:1.1};
export const HANDS={first:2.6,gap:.75};
export const CLOSE={line:[1,1.5,2,2.5,3],question:4.8,leave:9.2,burst:11};
/** Seconds of the polarity change, before and after the act starts. */
export const DIVE=[-.25,.45];
/** @param {number} parts */
export const events=parts=>[
 {time:HOOK.crowd*BEAT,kind:'thud',gain:.2,pan:0},
 ...ACTS.slice(1).map((a,i)=>({time:a.from-LEAD,kind:'sweep',gain:a.id==='hands'?.2:.09,pan:i%2?.3:-.3})),
 {time:act('nights').from+(NIGHTS.swap+NIGHTS.settle)*BEAT,kind:'tap',gain:.12,pan:.2},
 {time:act('writers').from+WRITERS.leave*BEAT,kind:'sweep',gain:.1,pan:0},
 ...Array.from({length:parts},(_,i)=>({time:act('hands').from+(HANDS.first+i*HANDS.gap)*BEAT,kind:i===parts-1?'thud':'tap',gain:i===parts-1?.26:.07+.006*i,pan:i%2?.5:-.5})),
 {time:act('close').from+CLOSE.question*BEAT,kind:'tap',gain:.1,pan:0},
 {time:act('close').from+(CLOSE.burst-1.6)*BEAT,kind:'sweep',gain:.16,pan:0},
 {time:act('close').from+CLOSE.burst*BEAT,kind:'thud',gain:.3,pan:0}
].sort((a,b)=>a.time-b.time);
