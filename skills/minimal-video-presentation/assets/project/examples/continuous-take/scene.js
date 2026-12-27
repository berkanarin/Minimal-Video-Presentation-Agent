import {validateData} from './model.js';
import {counterValue} from '../../lib/counters.mjs';
import {clamp,ease,mix,latticeFill} from '../../lib/seams.mjs';
import {ACTS,BEAT,LEAD,FINALE,act} from './timeline.js';
import {buildFigures,SITES} from './figures.js';
import {createFilm} from './motion.js';
const INK='#18181B',WHITE='#FFFFFF',GRAY='#71717A',TAU=Math.PI*2,fmt=n=>n.toLocaleString('tr-TR');
// Where each number sits, and how it arrives and leaves. No two neighbours share both.
const COPY={
 workshops:{x:960,y:590,size:170,align:'center',enter:'scale',leave:'scale'},
 talks:{x:960,y:430,size:230,align:'center',enter:'rise',leave:'rise'},
 evening:{x:1040,y:600,size:230,align:'left',enter:'slide',leave:'fade'},
 projects:{x:1010,y:600,size:250,align:'left',enter:'rise',leave:'slide'},
 showcase:{x:960,y:400,size:230,align:'center',enter:'scale',leave:'rise'}
};
let D,FILM,FIG,BOXES=[];
function label(c,s,x,y,size,weight,align,color,a=1){
 if(a<=0)return;c.save();c.globalAlpha*=clamp(a);c.fillStyle=color;c.font=`${weight} ${size}px Geist`;c.letterSpacing=size>90?`${-.03*size}px`:'0px';c.textAlign=align;c.fillText(s,x,y);
 if(c.globalAlpha>.98){const w=c.measureText(s).width,m=c.getTransform(),left=x-(align==='center'?w/2:0);BOXES.push({text:s,x:m.a*left+m.e,y:m.d*(y-size*.75)+m.f,w:w*m.a,h:size*m.d});}c.restore();
}
const disc=(c,x,y,r)=>{if(r>0){c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}};
function copy(c,t,a,color){
 const q=COPY[a.id];if(!q)return;const g=D.groups.find(x=>x.id===a.id),end=a.from+a.settle*BEAT,start=end-.6,k=ease((t-start)/.42),z=ease((t-(a.to-LEAD))/.24);if(k<=0||z>=1)return;
 const pivot=q.y-q.size*.35;c.save();c.globalAlpha=k*(1-z);
 const dx=(q.enter==='slide'?(1-k)*160:0)+(q.leave==='slide'?z*220:0),dy=(q.enter==='rise'?(1-k)*90:0)-(q.leave==='rise'?z*110:0),s=(q.enter==='scale'?mix(1.7,1,k):1)*(q.leave==='scale'?1-z*.9:1);
 c.translate(q.x+dx,pivot+dy);c.scale(s,s);c.translate(-q.x,-pivot);
 label(c,g.label,q.x,q.y-q.size*.92,Math.max(44,q.size*.27),700,q.align,color);
 label(c,fmt(counterValue(t,0,g.value,start,end)),q.x,q.y,q.size,800,q.align,color);
 label(c,D.unit,q.x,q.y+q.size*.42,Math.max(34,q.size*.19),700,q.align,color);c.restore();
}
function title(c,t,color){const z=ease((t-(act('title').to-LEAD))/.24),k=ease((t-.75)/.6);if(z>=1)return;c.save();c.beginPath();c.rect(0,0,1920,604);c.clip();label(c,D.title,960,570+(1-k)*170+z*170,150,800,'center',color,1);c.restore();label(c,D.source,960,690,32,400,'center',GRAY,ease((t-1.5)/.5)*(1-z));}
/** Quiet lattice. It keeps out of reading boxes so a dot can never pass for a diacritic. */
function ground(c,t,color,box,guide){c.fillStyle=color;for(let j=0;j<18;j++)for(let i=-1;i<33;i++){const x=i*60+(j%2)*30+(t*16)%60,y=j*64+6*Math.sin(t*1.2+i*.5);if(box&&x>box[0]&&x<box[2]&&y>box[1]&&y<box[3])continue;const n=clamp(1-Math.hypot(x-guide[0],y-guide[1])/230);c.globalAlpha=.10+.4*n;disc(c,x,y,2+1.6*n);}c.globalAlpha=1;}
const readingBox=a=>{const q=COPY[a.id];if(!q)return a.id==='title'?[330,400,1590,730]:null;const w=q.align==='center'?[q.x-430,q.x+430]:[q.x-40,q.x+640];return[w[0],q.y-q.size*1.35,w[1],q.y+q.size*.6];};
function paint(c,t,dark){
 const color=dark?WHITE:INK,{act:j,dots}=FILM.poseAt(t),a=ACTS[j],u=t-a.from,g=FILM.guide(t);
 c.fillStyle=dark?INK:WHITE;c.fillRect(0,0,1920,1080);ground(c,t,color,readingBox(a),g);
 const seam=ease((u+LEAD)/.6);
 if(a.id==='evening'||ACTS[j+1]?.id==='evening'){const[x,y,h,l]=FIG.evening.hand(u);if(a.id==='evening'){c.strokeStyle=color;c.lineWidth=5;c.lineCap='round';c.globalAlpha=seam;c.beginPath();c.moveTo(x,y);c.lineTo(x+l*Math.sin(h),y-l*Math.cos(h));c.stroke();}}
 if(a.id==='showcase'){c.strokeStyle=color;c.lineWidth=3;c.globalAlpha=.75*seam;c.beginPath();for(let i=0;i<FIG.showcase.n;i++){const[x,y,h]=FIG.showcase.stem(i,u);c.moveTo(x,y);c.lineTo(x,y-h);}c.moveTo(380,860);c.lineTo(1540,860);c.stroke();}
 if(a.id==='total')for(const s of SITES){const v=u-s.at;if(v>0&&v<.7){c.strokeStyle=color;c.lineWidth=2.5;c.globalAlpha=.7*(1-v/.7);c.beginPath();c.arc(s.x,s.y,14+150*(1-(1-v/.7)**3),0,TAU);c.stroke();}}
 c.fillStyle=color;for(const d of dots){c.globalAlpha=clamp(d.a);disc(c,d.x,d.y,d.r);}c.globalAlpha=1;
 // The guide stays legible on top of its own colour: a gap, then the dot.
 c.fillStyle=dark?INK:WHITE;disc(c,g[0],g[1],g[2]+7);c.fillStyle=color;disc(c,g[0],g[1],g[2]);
 if(j===0||j===1)title(c,t,color);copy(c,t,a,color);if(j)copy(c,t,ACTS[j-1],color);
 if(a.id==='total'){const k=ease((u-(FINALE.land+.4)*BEAT)/.5);label(c,`TOPLAM ${D.unit}`,960,300-(1-k)*30,46,700,'center',color,k);label(c,D.closing,960,890+(1-k)*30,52,700,'center',color,k);label(c,D.source,960,1010,28,400,'center',GRAY,k);}
}
export default{
 async setup(){
  D=validateData(await(await fetch(new URL('data.json',import.meta.url))).json());
  const numeral=n=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;const x=c.getContext('2d',{willReadFrequently:true}),s=fmt(n);let size=430;x.font=`800 ${size}px Geist`;size=Math.min(430,430*1180/x.measureText(s).width);x.font=`800 ${size}px Geist`;x.textAlign='center';x.fillText(s,960,540+size*.36);const p=x.getImageData(0,0,1920,1080).data;return latticeFill((q,r)=>p[(Math.floor(r)*1920+Math.floor(q))*4+3]>127,[300,250,1620,830],n);};
  FIG=buildFigures(D.groups.map(g=>g.value),D.total,numeral);FILM=createFilm(FIG);
 },
 draw(c,t){BOXES=[];const from=act('total').from-LEAD,k=ease((t-from)/.6);
  if(k<=0||k>=1)paint(c,t,k>=1);
  else{paint(c,t,false);BOXES=[];const h=1080*k;c.save();c.beginPath();c.rect(0,540-Math.max(3,h/2),1920,Math.max(6,h));c.clip();paint(c,t,true);c.restore();}
  if(typeof window!=='undefined')window.__review={boxes:BOXES,act:ACTS[FILM.indexAt(t)].id,dots:FILM.poseAt(t).dots.length};}
};
