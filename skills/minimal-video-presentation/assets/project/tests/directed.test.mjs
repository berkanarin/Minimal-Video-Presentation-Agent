import {test} from 'node:test';import assert from 'node:assert/strict';
import {ACTS,CONTACT,patchAt,ENDPOINTS,DURATION,EVENTS} from '../examples/second-life-directed/timeline.js';
import {groupPose,openingAnchor,proofCamera,targetAt} from '../examples/second-life-directed/scene.js';
import {MODEL} from '../examples/second-life-directed/model.js';
test('acts cover the master and leave explicit reading windows',()=>{
 assert.equal(ACTS[0].from,0);assert.equal(ACTS.at(-1).to,DURATION);
 ACTS.forEach((a,i)=>{if(i)assert.equal(a.from,ACTS[i-1].to);assert.ok(a.read[0]>=a.from&&a.read[1]<=a.to&&a.read[1]-a.read[0]>=1.5);});
});
test('detail carries the actual parts-source unit to the next act',()=>{
 const id=MODEL.categories[0].value+MODEL.categories[1].value,p=groupPose(id),c=proofCamera(15);
 assert.ok(Math.abs(960+(p.x-c.x)*c.z-ENDPOINTS.macroIn.x)<1e-8);assert.ok(Math.abs(540+(p.y-c.y)*c.z-ENDPOINTS.macroIn.y)<1e-8);
 const anchor=openingAnchor(4);assert.deepEqual({x:anchor.x,y:anchor.y},ENDPOINTS.populationIn);
});
test('contact sound follows closure of the same arc used on screen',()=>{
 const p=patchAt(CONTACT),error=Math.hypot(p.x-1240,p.y-548)+256*Math.abs(p.scale-1)+256*Math.abs(p.angle);
 assert.ok(error<=.5);assert.equal(EVENTS.find(e=>e.id==='gap-contact').frame,Math.round(CONTACT*60));
 assert.ok(targetAt(25).scale>0);assert.equal(MODEL.categories.reduce((s,c)=>s+c.value,0),MODEL.total);
});
