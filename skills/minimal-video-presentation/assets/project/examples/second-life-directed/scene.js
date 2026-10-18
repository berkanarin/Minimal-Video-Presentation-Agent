import {MODEL as M} from './model.js';
import {ACTS,CONTACT,patchAt,ENDPOINTS} from './timeline.js';
import {smooth,mix,clamp} from '../../lib/story.mjs';
import {hash} from '../../engine/core.js';
const INK='#18181B',PAPER='#FFFFFF',MUTED='#71717A',PALE='#D4D4D8',TAU=Math.PI*2;
const V=M.categories.map(c=>c.value),HERO=V[0]+V[1],N=M.total;
const START=-Math.PI/2+.58,END=-Math.PI/2+TAU-.58;
let PHYS,BOXES=[];
const UNITS=M.categories.flatMap((c,g)=>Array.from({length:c.value},(_,i)=>({id:`${c.id}-${i}`,g,i})));
export const groupPose=i=>{
 const d=UNITS[i];if(d.g===1){const a=d.i*2.3999632297,r=Math.sqrt((d.i+.5)/V[1])*136;return{x:960+Math.cos(a)*r,y:584+Math.sin(a)*r};}
 const cols=d.g===0?9:6,spacing=d.g===0?32:40,rows=Math.ceil(V[d.g]/cols),cx=d.g===0?352:1552;
 return{x:cx+(d.i%cols-(cols-1)/2)*spacing,y:584+(Math.floor(d.i/cols)-(rows-1)/2)*spacing};
};
function disk(ctx,x,y,r,a=1,color=INK){if(r<=0||a<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.globalAlpha=clamp(a);ctx.fillStyle=color;ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.fill();ctx.restore();}
function outline(ctx,x,y,r,a=1,color=INK,width=2){ctx.save();ctx.translate(x,y);ctx.scale(r/256,r/256);ctx.strokeStyle=color;ctx.globalAlpha=clamp(a);ctx.lineWidth=width;ctx.beginPath();ctx.arc(0,0,256,0,TAU);ctx.stroke();ctx.restore();}
function line(ctx,x,y,length,scale=1,a=1,color=INK){ctx.save();ctx.translate(x,y);ctx.scale(Math.max(.00001,scale),1);ctx.strokeStyle=color;ctx.lineWidth=2;ctx.globalAlpha=clamp(a);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(length,0);ctx.stroke();ctx.restore();}
function text(ctx,value,x,y,size,weight=400,a=1,color=INK,align='left'){
 if(a<=0)return;ctx.save();ctx.globalAlpha=clamp(a);ctx.font=`${weight} ${size}px Geist`;ctx.letterSpacing=size>=64?`${-size*.025}px`:'0px';ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(value,x,y);
 if(a>.95){const m=ctx.measureText(value);BOXES.push({text:value,x:x-(align==='right'?m.width:align==='center'?m.width/2:0),y:y-m.actualBoundingBoxAscent,w:m.width,h:m.actualBoundingBoxAscent+m.actualBoundingBoxDescent});}ctx.restore();
}
function phrase(ctx,value,x,y,size,weight,t,start,end,{color=INK,align='left',delay=0}={}){
 const a=smooth(t,start+delay,start+delay+.42)*(1-smooth(t,end,end+.24));
 if(a<=0)return;const k=smooth(t,start+delay,start+delay+.6),exit=smooth(t,end,end+.24);
 ctx.save();ctx.translate(0,(1-k)*36-exit*24);text(ctx,value,x,y,size,weight,a,color,align);ctx.restore();
}
function number(ctx,value,x,y,size,t,start,end,{color=INK,align='left'}={}){
 if(t>=start+.8){phrase(ctx,String(value),x,y,size,800,t,start,end,{color,align});return;}
 ctx.save();ctx.font=`800 ${size}px Geist`;ctx.letterSpacing=`${-size*.025}px`;
 const s=String(value),full=ctx.measureText(s).width,offset=align==='right'?-full:align==='center'?-full/2:0;
 ctx.beginPath();ctx.rect(x+offset-8,y-size,full+16,size*1.24);ctx.clip();
 for(let i=0;i<s.length;i++){const k=smooth(t,start+i*.07,start+.5+i*.07),xx=x+offset+ctx.measureText(s.slice(0,i)).width;
  ctx.save();ctx.translate(xx,y+(1-k)*size*1.15);ctx.globalAlpha=k;ctx.fillStyle=color;ctx.fillText(s[i],0,0);ctx.restore();}ctx.restore();
}
function arc(ctx,pose,a,b,alpha=1,color=INK,width=14){
 if(alpha<=0)return;ctx.save();ctx.translate(pose.x,pose.y);ctx.rotate(pose.angle||0);ctx.scale(pose.scale??1,pose.scale??1);ctx.globalAlpha=clamp(alpha);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,256,a,b);ctx.stroke();ctx.restore();
}
export function openingAnchor(t){const k=smooth(t,3.02,4);return{x:mix(1450,ENDPOINTS.populationIn.x,k),y:mix(480,ENDPOINTS.populationIn.y,k),scale:mix(1,14/256,k)};}
export function fallPose(t,i){const f=clamp(t*PHYS.rate,0,PHYS.frames.length-1),a=Math.floor(f),b=Math.min(a+1,PHYS.frames.length-1),k=f-a;return{x:mix(PHYS.frames[a][2*i],PHYS.frames[b][2*i],k),y:mix(PHYS.frames[a][2*i+1],PHYS.frames[b][2*i+1],k),born:t>=PHYS.birth[i]};}
export function proofCamera(t){const k=smooth(t,13.45,15),z=mix(1,1.7,k),h=groupPose(HERO);return{x:mix(960,h.x-(1376-960)/1.7,k),y:mix(540,h.y-(584-540)/1.7,k),z};}
export function unitPoseAt(t,i){
 const p=fallPose(Math.max(0,(t-4)*1.4),i),g=groupPose(i),k=smooth(t,7.3+i/N*.13,9+i/N*.13);
 let x=mix(p.x,g.x,k),y=mix(p.y,g.y,k)+Math.sin(k*Math.PI)*(hash(i+50)-.5)*120;
 const drift=smooth(t,9.2,13.25);x+=(i===HERO?0:Math.sin(i*.13)*8*drift);y+=(i===HERO?0:Math.cos(i*.09)*6*drift);
 const c=proofCamera(t);return{x:960+(x-c.x)*c.z,y:540+(y-c.y)*c.z,r:mix(14,9,k)*c.z,born:p.born,alpha:i===HERO?1:1-smooth(t,14.15,14.95)};
}
function hook(ctx,t){
 phrase(ctx,'Bitti.',96,472,240,800,t,-.55,2.6);phrase(ctx,'sandık.',104,624,104,400,t,.35,2.6);
 const anchor=openingAnchor(t),fade=1-smooth(t,3.35,3.9),detach=smooth(t,.35,2.1),offsets=[[22,-30],[-28,18],[12,12]];
 ctx.save();ctx.translate(anchor.x,anchor.y);ctx.scale(anchor.scale,anchor.scale);
 for(let j=0;j<3;j++){const a=START+(END-START)*j/3,b=START+(END-START)*(j+1)/3;arc(ctx,{x:offsets[j][0],y:offsets[j][1],angle:[-.035,.055,-.02][j],scale:1},a,b,fade);}
 arc(ctx,{x:mix(0,70,detach),y:mix(0,400,detach),angle:mix(0,.25,detach),scale:1},-Math.PI/2-.58,START,fade);
 ctx.restore();disk(ctx,anchor.x,anchor.y,14,smooth(t,3.25,3.9));
}
function population(ctx,t){
 number(ctx,N,96,368,224,t,4.3,7.25);phrase(ctx,'eşya.',104,480,96,400,t,4.55,7.25);
 ctx.save();ctx.beginPath();ctx.rect(96,340,1728,552);ctx.clip();
 for(let i=0;i<N;i++){const p=unitPoseAt(t,i);if(!p.born)continue;disk(ctx,p.x,p.y,p.r);if(i===HERO)outline(ctx,p.x,p.y,24,1,INK,12);}
 ctx.restore();line(ctx,160,836,1600,1,1-smooth(t,7.2,8.2));
}
function evidence(ctx,t){
 phrase(ctx,'Üç yol.',96,188,88,400,t,9.25,13.2);
 for(let i=0;i<N;i++){const p=unitPoseAt(t,i);disk(ctx,p.x,p.y,p.r,p.alpha);if(i===HERO)outline(ctx,p.x,p.y,Math.max(24,p.r+10),1,INK,12);}
 for(let g=0;g<3;g++){const x=[352,960,1552][g];number(ctx,V[g],x,352,144,t,9.25+g*.1,13.2,{align:'center'});phrase(ctx,M.categories[g].label,x,852,40,400,t,9.55+g*.08,13.2,{align:'center'});}
 phrase(ctx,'1 nokta = 1 eşya',96,936,28,400,t,9.6,13.2,{color:MUTED});
}
function component(ctx,t){
 number(ctx,V[2],1824,256,160,t,15.05,18.4,{align:'right'});phrase(ctx,'parça kaynağı.',1824,340,56,400,t,15.25,18.4,{align:'right'});
 phrase(ctx,'Bir parça.',104,560,88,400,t,15.4,18.4);phrase(ctx,'Bir başlangıç.',96,728,112,800,t,15.65,18.4);
 const fade=1-smooth(t,15.6,16.2);disk(ctx,1376,584,15.3,fade);outline(ctx,1376,584,24,fade,INK,12);
 arc(ctx,patchAt(t),-Math.PI/2-.58,START,smooth(t,15.6,16.2));
}
export function targetAt(t){const k=smooth(t,24.8,26.4);return{x:mix(1240,1450,k),y:mix(548,428,k),scale:mix(1,.8125,k)*(1+.012*smooth(t,27,32)),angle:0};}
function repair(ctx,t){
 const target=targetAt(t),a=smooth(t,18.7,19.35);
 arc(ctx,target,START,END,a);arc(ctx,patchAt(t),-Math.PI/2-.58,START,1);
 for(let j=0;j<2;j++){const p=smooth(t,CONTACT+j*.11,CONTACT+.85+j*.11);if(p>0&&p<1)outline(ctx,1240,548,mix(256,384+j*64,p),(1-p)*.32,INK,3);}
 const R=1680*smooth(t,21.15,22.15);disk(ctx,1240,548,R);
 if(R>0){ctx.save();ctx.translate(1240,548);ctx.scale(R,R);ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.clip();ctx.scale(1/R,1/R);ctx.translate(-1240,-548);
  arc(ctx,target,0,TAU,1,PAPER);
  phrase(ctx,'Devam',96,936,192,800,t,21.95,24.65,{color:PAPER});phrase(ctx,'eder.',880,936,136,400,t,22.15,24.65,{color:PAPER});ctx.restore();}
}
function answer(ctx,t){
 ctx.fillStyle=INK;ctx.fillRect(0,0,1920,1080);arc(ctx,targetAt(t),0,TAU,1,PAPER);
 phrase(ctx,'Bitmedi.',96,440,192,800,t,25.5,32,{color:PAPER});phrase(ctx,'Sadece biçim değiştirdi.',104,552,60,400,t,25.85,32,{color:PAPER});
 number(ctx,N,96,744,112,t,26.05,32,{color:PAPER});phrase(ctx,'eşya. Üç yeni yol.',332,744,48,400,t,26.3,32,{color:PAPER});
 for(let g=0;g<3;g++){const x=[96,720,1344][g];number(ctx,V[g],x,884,72,t,26.2+g*.1,32,{color:PAPER});phrase(ctx,M.categories[g].label,x+128,884,32,400,t,26.4+g*.1,32,{color:PALE});}
}
export default {
 async setup(){PHYS=await(await fetch(new URL('out/physics.json',import.meta.url))).json();},
 draw(ctx,t){BOXES=[];ctx.fillStyle=PAPER;ctx.fillRect(0,0,1920,1080);
  if(t<4)hook(ctx,t);else if(t<9)population(ctx,t);else if(t<15)evidence(ctx,t);else if(t<18.7)component(ctx,t);else if(t<25)repair(ctx,t);else answer(ctx,t);
  const reverse=smooth(t,21.6,22.15);
  text(ctx,'İkinci Hayat Atölyesi · Kurgusal veri',96,1020,28,400,1-reverse,MUTED);
  text(ctx,'İkinci Hayat Atölyesi · Kurgusal veri',96,1020,28,400,reverse,PALE);
  if(typeof window!=='undefined')window.__review={act:ACTS.find(a=>t>=a.from&&t<a.to)?.id||'answer',boxes:BOXES,total:N,categoryCounts:V,heroId:UNITS[HERO].id,unitIds:UNITS.map(d=>d.id)};
 }
};
