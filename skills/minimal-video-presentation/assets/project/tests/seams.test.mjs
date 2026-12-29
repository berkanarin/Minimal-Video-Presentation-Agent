import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {ROUTES,travel,pairActors,byAngle,handoffRadius,latticeFill,litAt,ripple,swarm,seedOf,dive,coverRadius} from '../lib/seams.mjs';
import {validateData} from '../examples/continuous-take/model.js';
import {buildFigures,SITES} from '../examples/continuous-take/figures.js';
import {createFilm} from '../examples/continuous-take/motion.js';
import {ACTS,DURATION,LEAD,TAIL,EVENTS,FINALE,BEAT} from '../examples/continuous-take/timeline.js';
const raw=JSON.parse(fs.readFileSync(new URL('../examples/continuous-take/data.json',import.meta.url),'utf8')),data=validateData(raw);
const block=n=>latticeFill((x,y)=>x>400&&x<1500&&y>380&&y<700,[300,250,1620,830],n);
const film=createFilm(buildFigures(data.groups.map(g=>g.value),data.total,block)),near=(p,q,e)=>Math.hypot(p[0]-q[0],p[1]-q[1])<e;
test('every route leaves and arrives exactly, without a jump at either end',()=>{
 const a=[420,310],b=[1500,790];
 for(const name of Object.keys(ROUTES))for(const i of [0,7,99]){const o={seed:seedOf(i)};
  assert.deepEqual(travel(name,0,a,b,o),a);assert.deepEqual(travel(name,1,a,b,o),b);
  assert.ok(near(travel(name,1e-4,a,b,o),a,1.5),`${name} start`);assert.ok(near(travel(name,1-1e-4,a,b,o),b,1.5),`${name} end`);
  for(let k=0;k<=1;k+=.05)assert.ok(travel(name,k,a,b,o).every(Number.isFinite),name);}
 assert.throws(()=>travel('teleport',.5,a,b));
});
test('pairing uses every dot of both figures when their counts differ',()=>{
 const make=n=>Array.from({length:n},(_,i)=>[(i*173)%1920,(i*311)%1080]);
 for(const [m,n] of [[5,200],[200,5],[64,64]])for(const order of [undefined,p=>byAngle(p,[960,540])]){const q=pairActors(make(m),make(n),order);assert.equal(q.length,Math.max(m,n));assert.equal(new Set(q.map(x=>x.from)).size,m);assert.equal(new Set(q.map(x=>x.to)).size,n);}
 assert.throws(()=>pairActors([],make(2)));
});
test('ink moves between figures instead of piling up',()=>{
 assert.equal(handoffRadius(20,3,0,50,900),20);assert.equal(handoffRadius(20,3,1,50,900),3);
 for(const k of [.3,.5,.7]){const ink=900*handoffRadius(20,3,k,50,900)**2,want=50*400+(900*9-50*400)*k;assert.ok(Math.abs(ink-want)<1e-6);}
});
test('lattice places exactly the requested number of dots, all inside',()=>{for(const n of [1,24,617,1188]){const {points,spacing}=latticeFill((x,y)=>Math.hypot(x-500,y-500)<300,[200,200,800,800],n);assert.equal(points.length,n);assert.ok(spacing>0&&points.every(([x,y])=>Math.hypot(x-500,y-500)<300));}});
test('no single place owns the finale',()=>{
 const first=SITES.filter(s=>s.at<FINALE.ignite[0]*BEAT+.1);assert.ok(first.length>=3);
 assert.ok(Math.max(...first.map(s=>s.x))-Math.min(...first.map(s=>s.x))>800);
 for(const s of SITES)assert.ok(litAt([s.x,s.y],SITES)<=s.at);
 assert.equal(ripple([0,0],SITES,-1),0);
 const p=swarm([10,20],[900,700],0,0,0),q=swarm([10,20],[900,700],1,1,2);assert.ok(near([p.x,p.y],[10,20],1e-9)&&near([q.x,q.y],[900,700],1e-9));
});
test('one dot is one record in every act, and the closing number is their sum',()=>{
 assert.equal(data.total,1188);for(const g of data.groups){const a=ACTS.find(x=>x.id===g.id);assert.equal(film.poseAt(a.from+a.settle*BEAT).dots.length,g.value);}
 assert.equal(film.poseAt(DURATION-.1).dots.length,data.total);
});
test('dots and guide cross every seam boundary without a cut',()=>{
 const e=1e-5;for(const a of ACTS.slice(1))for(const t of [a.from-LEAD,a.from,a.from+TAIL]){
  const g=film.guide(t-e),h=film.guide(t+e);assert.ok(near(g,h,1),`guide at ${a.id}`);
  const p=film.poseAt(t-e).dots,q=film.poseAt(t+e).dots,cells=new Map();
  for(const d of q){const k=`${Math.floor(d.x/4)},${Math.floor(d.y/4)}`;cells.set(k,[...(cells.get(k)||[]),d]);}
  for(const d of p){let ok=false;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const z of cells.get(`${Math.floor(d.x/4)+i},${Math.floor(d.y/4)+j}`)||[])ok||=near([d.x,d.y],[z.x,z.y],2);assert.ok(ok,`dot at ${a.id} ${t}`);}
 }
});
test('the pose depends on time alone, and every pose is finite',()=>{
 const before=film.poseAt(9.37);film.poseAt(25);film.poseAt(1);assert.deepEqual(film.poseAt(9.37),before);
 for(let t=0;t<DURATION;t+=.11)for(const d of film.poseAt(t).dots)assert.ok([d.x,d.y,d.r,d.a].every(Number.isFinite)&&d.r>=0,`${t}`);
 assert.ok(EVENTS.every(x=>x.time>=0&&x.time<DURATION));
});
test('neighbouring acts do not repeat a route',()=>{const r=ACTS.slice(1).map(a=>a.route);assert.equal(new Set(r).size,r.length);assert.ok(r.every(x=>x in ROUTES));});
test('the film accepts other valid counts and rejects unsupported ones',()=>{
 const other=structuredClone(raw);[24,900,31,250,57].forEach((v,i)=>{other.groups[i].value=v;});const d=validateData(other),f=createFilm(buildFigures(d.groups.map(g=>g.value),d.total,block));
 for(let t=0;t<DURATION;t+=.4)assert.ok(f.poseAt(t).dots.every(z=>Number.isFinite(z.x)&&Number.isFinite(z.y)));
 for(const change of [x=>x.groups.pop(),x=>x.groups[0].value=12.5,x=>x.groups[0].value=5000,x=>x.groups[1].id='other',x=>x.title=''])assert.throws(()=>{const x=structuredClone(raw);change(x);validateData(x);});
});
test('a dive starts as the guide dot, only grows, and covers every corner',()=>{
 for(const c of [[960,540],[120,900],[1900,20]]){const R=coverRadius(c);for(const p of [[0,0],[1920,0],[0,1080],[1920,1080]])assert.ok(R>Math.hypot(p[0]-c[0],p[1]-c[1]));
  assert.equal(dive(0,18,R),18);assert.equal(dive(1,18,R),R);let last=18;for(let k=0;k<=1;k+=.02){const r=dive(k,18,R);assert.ok(r>=last-1e-9);last=r;}}
 assert.throws(()=>dive(.5,0,100));
});
