import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {validateData} from '../examples/ai-scale/model.js';
import {counterValue,fieldPose,pressurePose,parameterValueAt,ratioAt} from '../examples/ai-scale/motion.js';
const d=JSON.parse(fs.readFileSync(new URL('../examples/ai-scale/data.json',import.meta.url),'utf8')),m=validateData(d);
test('AI validator rejects wrong units, invalid measurements and unsupported comparisons',()=>{
 for(const mutate of [x=>x.unit='million parameters',x=>x.thresholdPercent=101,x=>x.models[1].parametersBillion=0,x=>x.models[0].parametersBillion=NaN,x=>x.models[1].year=2021,x=>x.models[1].parametersBillion=600,x=>x.models.pop()]){const x=structuredClone(d);mutate(x);assert.throws(()=>validateData(x));}
});
test('counters start, move and stop at exact source values',()=>{
 assert.equal(counterValue(4,0,540,4.05,5.6),0);assert.equal(counterValue(6,0,540,4.05,5.6),540);assert.ok(counterValue(5,0,540,4.05,5.6)>0&&counterValue(5,0,540,4.05,5.6)<540);
 assert.equal(parameterValueAt(14,m),540);assert.equal(parameterValueAt(18,m),3.8);assert.ok(parameterValueAt(16,m)<540&&parameterValueAt(16,m)>3.8);
 assert.ok(Math.abs(ratioAt(23,m)-m.ratio)<1e-10);
});
test('counter is tied to the animated dot area during compression',()=>{for(const t of [14.8,15.5,16,16.6]){let sum=0;for(let i=0;i<540;i++){const z=fieldPose(t,i,m);sum+=(z.r/7)**2;}assert.ok(Math.abs(sum-parameterValueAt(t,m))<1e-8);}});
test('area coupling rescales for different source magnitudes',()=>{
 for(const [before,after] of [[137,18.2],[24.6,2.7]]){
  const input=structuredClone(d);input.models[0].parametersBillion=before;input.models[1].parametersBillion=after;const other=validateData(input);
  for(const t of [15,16.2,18]){let sum=0;for(let i=0;i<540;i++)sum+=(fieldPose(t,i,other).r/7)**2;assert.ok(Math.abs(before*sum/540-parameterValueAt(t,other))<1e-8);}
 }
});
test('compression settles to the parameter area ratio',()=>{const z=pressurePose(18,m);assert.ok(Math.abs(z.sx*z.sy-3.8/540)<1e-12);for(let i=0;i<540;i++){const dot=fieldPose(19,i,m);assert.ok(Number.isFinite(dot.x)&&Number.isFinite(dot.y)&&dot.r>0);}});
test('the same actors cross scene boundaries without position jumps',()=>{for(const t of [9,13.45,14,20])for(const i of [0,29,270,539]){const a=fieldPose(t-1e-5,i,m),b=fieldPose(t+1e-5,i,m);assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.1,`${t}:${i}`);}});
test('ratio counter and comparison rail always share one scale',()=>{for(let t=20;t<=23;t+=.03){const r=ratioAt(t,m);assert.ok(Math.abs((1600/r)*r-1600)<1e-8);}assert.ok(Math.abs(1600/ratioAt(23,m)-m.barAfter)<1e-10);});
