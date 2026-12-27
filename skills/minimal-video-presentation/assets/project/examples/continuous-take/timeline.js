// 120 bpm: one beat is half a second. Every act starts on a beat.
export const BEAT=.5,LEAD=.25,TAIL=.4;
/** route: how the dots travel INTO the act. settle: beats until the number stands still. */
export const ACTS=[
 {id:'title',beats:6,route:'',style:'loose',settle:0},
 {id:'workshops',beats:7,route:'funnel',style:'loose',settle:4.6},
 {id:'talks',beats:6,route:'horizon',style:'loose',settle:2.6},
 {id:'evening',beats:6,route:'spiral',style:'loose',settle:2.6},
 {id:'projects',beats:7,route:'arc',style:'sweep',settle:3.8},
 {id:'showcase',beats:6,route:'fall',style:'loose',settle:2.6},
 {id:'total',beats:16,route:'drift',style:'loose',settle:11.6}
].reduce((all,a)=>{const from=all.length?all[all.length-1].to:0;all.push({...a,from,to:from+a.beats*BEAT});return all;},/** @type {{id:string,beats:number,route:string,style:string,settle:number,from:number,to:number}[]} */([]));
export const DURATION=ACTS[ACTS.length-1].to,FPS=60;
/** @param {string} id */
export const act=id=>{const a=ACTS.find(x=>x.id===id);if(!a)throw Error(`Unknown act ${id}`);return a;};
// Closing act, in beats from its start.
export const FINALE={ignite:[1,2,3,4],flight:7,land:9.6};
export const EVENTS=[
 ...ACTS.slice(1).map((a,i)=>({time:a.from-LEAD,kind:'sweep',gain:.10,pan:i%2?.35:-.35})),
 ...ACTS.slice(1,-1).map((a,i)=>({time:a.from+a.settle*BEAT,kind:'tap',gain:.09,pan:i%2?-.2:.2})),
 ...FINALE.ignite.map((b,i)=>({time:act('total').from+b*BEAT,kind:'tap',gain:.06+.012*i,pan:[-.5,.5,-.2,.3][i]})),
 {time:act('total').from+FINALE.flight*BEAT,kind:'sweep',gain:.16,pan:0},
 {time:act('total').from+FINALE.land*BEAT+.15,kind:'thud',gain:.17,pan:0}
].sort((a,b)=>a.time-b.time);
