import test from 'node:test';import assert from 'node:assert/strict';
import {counterValue,ratioValue,accumulate} from '../lib/counters.mjs';
test('counting is monotone, bounded and exact at arbitrary source endpoints',()=>{
 for(const [from,to,d] of [[0,137,0],[540,3.8,1],[-7.25,2.125,3],[.003,.007,2],[0,0,0]]){
  let previous=from;for(let t=0;t<=4;t+=.013){const n=counterValue(t,from,to,1,3,d);assert.ok(n>=Math.min(from,to)&&n<=Math.max(from,to));assert.ok(to>=from?n>=previous:n<=previous);previous=n;}
  assert.equal(counterValue(-1,from,to,1,3,d),from);assert.equal(counterValue(5,from,to,1,3,d),to);
 }
});
test('time seeks do not affect values and changing units rescales endpoints',()=>{
 const a=counterValue(1.7,0,14.82,1,3,2);counterValue(9,0,14.82,1,3,2);assert.equal(counterValue(1.7,0,14.82,1,3,2),a);
 assert.equal(counterValue(4,0,14820,1,3),1000*counterValue(4,0,14.82,1,3,2));
});
test('ratio clock has exact endpoints and conserves reciprocal bar relation',()=>{
 for(const [from,to] of [[1,540/3.8],[8,1],[.2,.4]]){assert.equal(ratioValue(0,from,to,1,3),from);assert.equal(ratioValue(4,from,to,1,3),to);for(let t=1;t<3;t+=.03){const r=ratioValue(t,from,to,1,3);assert.ok(Math.abs((1600/r)*r-1600)<1e-8);}}
});
test('invalid time, precision and ratio domains fail explicitly',()=>{
 for(const f of [()=>counterValue(0,0,1,2,1),()=>counterValue(NaN,0,1,0,1),()=>counterValue(0,Infinity,1,0,1),()=>counterValue(0,0,1,0,1,-1),()=>counterValue(0,0,1,0,1,1.5),()=>ratioValue(0,0,2,0,1),()=>ratioValue(0,-1,2,0,1)])assert.throws(f);
});
test('parts build the exact total, never fall back, and report each arrival',()=>{
 const parts=[420,380,0,510.5,.1,.2],o={start:1,gap:.3,travel:.18},sum=parts.reduce((a,b)=>a+b,0);
 assert.equal(accumulate(.99,parts,o).value,0);assert.equal(accumulate(.99,parts,o).since,Infinity);
 let last=0;for(let t=0;t<4;t+=.01){const r=accumulate(t,parts,o);assert.ok(r.value>=last-1e-9&&r.value<=sum+1e-9);last=r.value;}
 const mid=accumulate(1.29,parts,o);assert.equal(mid.arrived,1);assert.ok(Math.abs(mid.value-420)<1e-9);
 const end=accumulate(9,parts,o);assert.equal(end.value,sum);assert.equal(end.arrived,parts.length);assert.ok(Math.abs(end.end-2.68)<1e-9);
 for(const bad of [[],[-1,2],[NaN]])assert.throws(()=>accumulate(1,bad,o));assert.throws(()=>accumulate(1,parts,{start:0,gap:0}));
});
