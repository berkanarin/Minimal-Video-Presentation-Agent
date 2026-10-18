import {test} from 'node:test';import assert from 'node:assert/strict';
import {firstArrival,frameAt,velocityAt} from '../lib/story.mjs';
test('sound arrival is derived from actual pose and follows a changed duration',()=>{
 const cue=duration=>firstArrival(t=>Math.abs(100-100*Math.min(1,t/duration)),{from:0,to:duration,tolerance:0,rate:240});
 assert.equal(cue(1),1);assert.equal(cue(2),2);assert.equal(frameAt(cue(2)),120);
 assert.throws(()=>firstArrival(()=>10,{from:0,to:1,tolerance:1}));
});
test('velocity audit detects a position-matched but discontinuous seam',()=>{
 const a=t=>({x:10*t,y:2*t}),b=t=>({x:0,y:0});
 assert.ok(Math.abs(velocityAt(a,0).x-10)<1e-8);assert.equal(velocityAt(b,0).x,0);
 assert.deepEqual(a(0),b(0));assert.notEqual(velocityAt(a,0).x,velocityAt(b,0).x);
});
