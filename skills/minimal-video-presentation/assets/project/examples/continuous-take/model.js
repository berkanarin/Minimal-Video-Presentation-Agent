/** @typedef {{id:string,label:string,value:number}} Group */
/** @typedef {{title:string,unit:string,source:string,closing:string,groups:Group[]}} Input */
const IDS=['workshops','talks','evening','projects','showcase'];
/** One dot is one record. All groups share one unit, so the closing total is a real sum.
 * @param {unknown} raw @returns {Input & {total:number}} */
export function validateData(raw){
 if(!raw||typeof raw!=='object')throw Error('Expected a data object');
 const d=/** @type {Input} */(raw);
 for(const key of /** @type {const} */(['title','unit','source','closing']))if(typeof d[key]!=='string'||!d[key].trim()||d[key].length>60)throw Error(`${key}: supply 1..60 characters`);
 if(!Array.isArray(d.groups)||d.groups.length!==IDS.length)throw Error(`This film needs ${IDS.length} groups`);
 d.groups.forEach((g,i)=>{
  if(!g||g.id!==IDS[i])throw Error(`Group ${i+1} must be "${IDS[i]}"; each figure belongs to one group`);
  if(typeof g.label!=='string'||!g.label.trim()||g.label.length>28)throw Error('Labels need 1..28 characters');
  if(!Number.isSafeInteger(g.value)||g.value<24||g.value>900)throw Error('Values must be integers from 24 to 900; one dot is one record');
 });
 return{...d,total:d.groups.reduce((s,g)=>s+g.value,0)};
}
