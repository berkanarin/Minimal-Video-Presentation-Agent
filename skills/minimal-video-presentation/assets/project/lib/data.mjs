/** @typedef {{id:string,label:string,value:number}} Category */
/** @typedef {{title:string,unit:string,source:string,closing:string,categories:Category[]}} Input */
/** Starter scope: 2..6 integer categories, at most 600 individual dots.
 * @param {unknown} raw @returns {Input & {total:number}} */
export function validateData(raw) {
 if(!raw || typeof raw!=='object') throw Error('Expected a data object.');
 const d=/** @type {Input} */(raw);
 for(const key of /** @type {const} */(['title','unit','source','closing'])) {
  if(typeof d[key]!=='string'||!d[key].trim()||d[key].length>180) throw Error(`${key}: supply 1..180 characters.`);
 }
 if(!Array.isArray(d.categories)||d.categories.length<2||d.categories.length>6) throw Error('Starter needs 2..6 categories.');
 const ids=new Set();
 for(const c of d.categories) {
  if(!c||typeof c.id!=='string'||!/^[a-z][a-z0-9-]*$/.test(c.id)||ids.has(c.id)) throw Error('Category IDs must be unique lowercase slugs.');
  ids.add(c.id);
  if(typeof c.label!=='string'||!c.label.trim()||c.label.length>32) throw Error('Labels need 1..32 characters.');
  if(!Number.isSafeInteger(c.value)||c.value<0) throw Error('Values must be nonnegative safe integers; no implicit rounding.');
 }
 const total=d.categories.reduce((s,c)=>s+c.value,0);
 if(total<1||total>600) throw Error('Starter total must be 1..600. Use an explicitly documented aggregation for larger data.');
 return {...d,total};
}
