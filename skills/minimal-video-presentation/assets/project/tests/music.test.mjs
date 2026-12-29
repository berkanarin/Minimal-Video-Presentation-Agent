import test from 'node:test';import assert from 'node:assert/strict';
import {planFit,fitTrack,mixDown} from '../lib/music.mjs';
const RATE=8000;
/** A click on every downbeat; its height identifies the bar. */
function clicks(bars,bpm,offset,tail){const bar=240/bpm,n=Math.round((offset+bars*bar+tail)*RATE),c=new Float32Array(n);for(let b=0;b<=bars;b++){const i=Math.round((offset+b*bar)*RATE);if(i<n)c[i]=(b+1)/100;}return c;}
for(const[name,film,sign]of [['shorter',32,1],['the same length',50,0],['longer',62,-1]])test(`a film ${name}: downbeats stay on the grid and the ending survives`,()=>{
 const src=clicks(24,120,.25,2),plan=planFit({track:src.length/RATE,film,bpm:120,offset:.25}),[o]=fitTrack([src],RATE,plan,{fade:.01});
 assert.equal(Math.sign(plan.shiftBars),sign);assert.equal(o.length,film*RATE);assert.ok(plan.spare>=-1e-6&&plan.spare<plan.bar);
 const hits=[...o.keys()].filter(i=>o[i]>0);for(const i of hits)assert.ok(Math.abs(i/RATE%2)<1.5/RATE||Math.abs(i/RATE%2-2)<1.5/RATE,`${i/RATE}`);
 assert.equal(hits.length,film/2);assert.ok(Math.abs(o[hits[0]]-.01)<1e-6);assert.ok(Math.abs(o[hits.at(-1)]-.25)<1e-6,'last downbeat of the track closes the film');
});
test('impossible fits are refused',()=>{for(const o of [{track:20,film:200,bpm:120},{track:20,film:10,bpm:0},{track:20,film:10,bpm:120,offset:30},{track:60,film:32,bpm:120,cutBar:16}])assert.throws(()=>planFit(o));});
test('mixing never passes the ceiling and leaves quiet mixes alone',()=>{
 const m=[Float32Array.of(.8,-.8)],e=[Float32Array.of(.8,-.1)];assert.ok(Math.max(...mixDown(m,e)[0].map(Math.abs))<=.8401);assert.deepEqual(mixDown([Float32Array.of(.1,.2)],null)[0],Float32Array.of(.1,.2));
});
