/** @param {any} d */
export function validateData(d){
 const text=/** @param {unknown} s @param {number} max @param {string} at */(s,max,at)=>{if(typeof s!=='string'||!s.trim()||s.length>max)throw Error(`${at}: supply 1..${max} characters`);};
 const count=/** @param {unknown} n @param {number} a @param {number} b @param {string} at */(n,a,b,at)=>{if(!Number.isSafeInteger(n)||Number(n)<a||Number(n)>b)throw Error(`${at}: whole number from ${a} to ${b}`);};
 if(!d||typeof d!=='object')throw Error('Expected a data object');
 text(d.source,60,'source');if(d.hook?.length!==2)throw Error('hook: two lines');d.hook.forEach((/** @type {string} */s)=>text(s,34,'hook'));
 for(const k of ['read','share']){text(d[k]?.line,34,`${k}.line`);text(d[k]?.name,34,`${k}.name`);}
 text(d.nights?.name,22,'nights.name');count(d.nights.first?.value,200,2000,'nights.first');count(d.nights.second?.value,1,99999,'nights.second');text(d.nights.first.unit,14,'unit');text(d.nights.second.unit,14,'unit');
 text(d.writers?.name,28,'writers.name');text(d.writers.unit,14,'unit');count(d.writers.value,24,99,'writers.value');
 const h=d.hands;text(h?.name,22,'hands.name');text(h.unit,14,'unit');count(h.value,500,6000,'hands.value');if(!(h.parts?.length>=4&&h.parts.length<=12))throw Error('hands.parts: 4..12 parts');
 for(const[n,v]of h.parts){text(n,14,'part');count(v,1,6000,n);}
 const sum=h.parts.reduce((/** @type {number} */s,/** @type {[string,number]} */p)=>s+p[1],0);if(sum!==h.value)throw Error(`hands: the parts add up to ${sum}, but the total says ${h.value}`);
 text(d.close?.line,34,'close.line');text(d.close.question,34,'close.question');text(d.close.mark,26,'close.mark');return d;
}
