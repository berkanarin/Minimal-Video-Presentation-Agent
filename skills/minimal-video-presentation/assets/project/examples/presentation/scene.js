import {MODEL as M} from './model.js';
import {E,prog,lerp,clamp} from '../../engine/core.js';
const INK='#18181B',PAPER='#FFFFFF',MUTED='#71717A',TAU=Math.PI*2;
const smooth=(t,a,b)=>{const k=prog(t,a,b);return k*k*k*(k*(k*6-15)+10);};
const band=(t,a,b)=>smooth(t,a,a+.45)*(1-smooth(t,b-.45,b));
const categories=M.categories, count=categories.length;
const xOf=i=>224+(1472/(count-1))*i;
const dots=categories.flatMap((c,g)=>Array.from({length:c.value},(_,i)=>({g,i,id:c.id+'-'+i})));
const max=Math.max(...categories.map(c=>c.value));
function text(ctx,value,x,y,size,weight=400,alpha=1,align='left',maxWidth=1728){
 ctx.save();ctx.translate(x,y);ctx.globalAlpha=clamp(alpha);ctx.fillStyle=INK;ctx.textAlign=align;
 ctx.font=`${weight} ${size}px Geist`;ctx.letterSpacing=size>=64?`${-size*.025}px`:'0px';
 const width=ctx.measureText(value).width;ctx.scale(Math.min(1,maxWidth/Math.max(1,width)),1);
 ctx.fillText(value,0,0);ctx.restore();
}
function letters(ctx,value,x,y,size,weight,t,start,end,maxWidth=1728){
 ctx.save();ctx.font=`${weight} ${size}px Geist`;ctx.letterSpacing=`${-size*.025}px`;
 const chars=Array.from(value), width=ctx.measureText(value).width;
 ctx.translate(x,y);ctx.scale(Math.min(1,maxWidth/Math.max(1,width)),1);
 let prefix='';
 chars.forEach((ch,i)=>{const delay=Math.min(i*.022,.5),p=E.outCubic(prog(t,start+delay,start+delay+.6));
  const exit=smooth(t,end,end+.35);ctx.save();ctx.translate(ctx.measureText(prefix).width,(1-p)*36-exit*20);
  ctx.scale(1+(1-p)*.07,1-(1-p)*.07);ctx.globalAlpha=p*(1-exit);ctx.fillStyle=INK;ctx.fillText(ch,0,0);ctx.restore();prefix+=ch;});ctx.restore();
}
function disk(ctx,x,y,r,a=1){ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.globalAlpha=clamp(a);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.fill();ctx.restore();}
function caption(ctx,value,x,y,alpha,maxWidth){
 ctx.save();ctx.font='400 36px Geist';ctx.letterSpacing='0px';
 const lines=[];let line='';
 for(const word of value.split(/\s+/)){
  const next=line?line+' '+word:word;
  if(ctx.measureText(next).width<=maxWidth){line=next;continue;}
  if(line){lines.push(line);line='';}
  for(const ch of Array.from(word)){
   if(ctx.measureText(line+ch).width>maxWidth&&line){lines.push(line);line='';}
   line+=ch;
  }
 }
 if(line)lines.push(line);ctx.restore();
 lines.forEach((s,i)=>text(ctx,s,x,y+(i-(lines.length-1)/2)*44,36,400,alpha,'center',maxWidth));
}
export function poseAt(t,index){
 const d=dots[index],g=d.g,c=categories[g];
 const angle=index/M.total*TAU-Math.PI/2;
 const overview={x:1088+600*Math.cos(angle),y:560+352*Math.sin(angle)};
 const ringAngle=d.i/Math.max(1,c.value)*TAU-Math.PI/2;
 const cols=Math.ceil(Math.sqrt(c.value)),rows=Math.ceil(c.value/cols),cell=220/cols;
 const dense=c.value>48;
 const ring=dense?{x:xOf(g)+(d.i%cols-(cols-1)/2)*cell,y:560+(Math.floor(d.i/cols)-(rows-1)/2)*cell}:{x:xOf(g)+Math.cos(ringAngle)*112,y:560+Math.sin(ringAngle)*112};
 const k=smooth(t,4.5+index/M.total*.15,5.8+index/M.total*.15);
 const enter=E.outExpo(prog(t,.15+index/M.total*.5,1.25+index/M.total*.5));
 let x=lerp(1088,overview.x,enter),y=lerp(560,overview.y,enter);
 x=lerp(x,ring.x,k);y=lerp(y,ring.y,k);
 const chart=smooth(t,9.8,10.8),cy=760-(c.value/max)*400;
 x=lerp(x,xOf(g),chart);y=lerp(y,cy,chart);
 const isRep=d.i===0;let alpha=enter*(isRep?1:1-chart);
 if(t>14.7){const exit=smooth(t,14.7,15.5);alpha*=1-exit;}
 const initialRadius=Math.min(7,1300/M.total),groupRadius=dense?Math.min(7,cell*.33):7;
 const r=lerp(initialRadius,groupRadius,k);
 return{x,y,alpha,r:isRep?lerp(r,12,chart):r};
}
export default {draw(ctx,t){
 ctx.fillStyle=PAPER;ctx.fillRect(0,0,1920,1080);
 // One identity per dot is conserved through the group morph. A chart endpoint
 // subsequently represents a category, with its exact value explicitly labelled.
 const chart=band(t,10,15.5);
 if(chart>0)for(let g=0;g<count;g++){
  const c=categories[g],k=E.outCubic(prog(t,10+g*.09,11+g*.09));
  const height=c.value/max*400;ctx.save();ctx.translate(xOf(g),760);ctx.scale(1,k);ctx.globalAlpha=chart;
  ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-height);ctx.stroke();ctx.restore();
  text(ctx,String(c.value),xOf(g),720-height,64,800,chart,'center',220);
  if(c.value===0)disk(ctx,xOf(g),760,12,chart);
 }
 dots.forEach((_,i)=>{const p=poseAt(t,i);disk(ctx,p.x,p.y,p.r,p.alpha);});
 letters(ctx,String(M.total),96,440,240,800,t,.2,4.25,600);
 letters(ctx,M.unit,104,540,80,400,t,.4,4.25,560);
 letters(ctx,M.title,96,208,120,800,t,5.1,9.5);
 const labels=band(t,5.6,15.4);
 for(let g=0;g<count;g++){
  caption(ctx,categories[g].label,xOf(g),880,labels,Math.min(280,1472/(count-1)-32));
  if(categories[g].value<=48)text(ctx,String(categories[g].value),xOf(g),568,64,800,band(t,6,9.6),'center',200);
  else text(ctx,String(categories[g].value),xOf(g),760,64,800,band(t,6,9.6),'center',200);
 }
 letters(ctx,'Farklar görünür.',96,208,120,800,t,10.3,14.7);
 // A calm cut changes scale and composition; there is no compulsory camera tour.
 if(t>=15.5){
  const k=E.outCubic(prog(t,15.5,16.3));
  ctx.save();ctx.translate(480,520);ctx.scale(k,k);ctx.strokeStyle=INK;ctx.lineWidth=3;
  for(let j=0;j<3;j++){ctx.save();ctx.rotate((j-1)*.28);ctx.scale(1, .52+j*.15);ctx.beginPath();ctx.arc(0,0,200+j*56,0,TAU);ctx.stroke();ctx.restore();}
  ctx.restore();disk(ctx,480+280*Math.cos(t*.35),520+160*Math.sin(t*.35),12,k);
  letters(ctx,String(M.total),960,456,208,800,t,15.7,20,840);
  letters(ctx,M.closing,960,592,72,700,t,16,20,840);
  text(ctx,`${M.total} ${M.unit} · ${count} alan`,960,688,40,400,k,'left',840);
 }
 text(ctx,M.source,96,1016,28,400,.8,'left',1728);
}};
