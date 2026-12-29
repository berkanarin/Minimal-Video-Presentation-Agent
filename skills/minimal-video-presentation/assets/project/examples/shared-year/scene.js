import {validateData} from './model.js';
import {counterValue} from '../../lib/counters.mjs';
import {clamp,ease,mix,latticeFill,dive,coverRadius} from '../../lib/seams.mjs';
import {createTake} from '../../lib/take.mjs';
import {ACTS,BEAT,LEAD,TAIL,HOOK,NIGHTS,WRITERS,HANDS,CLOSE,DIVE,act} from './timeline.js';
import {buildFigures} from './figures.js';
const INK='#18181B',WHITE='#FFFFFF',GRAY='#71717A',TAU=Math.PI*2,fmt=n=>n.toLocaleString('tr-TR'),out=k=>1-2**(-10*clamp(k));
let D,FIG,FILM,MARK,BOXES=[];
const disc=(c,x,y,r)=>{if(r>0){c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}};
const font=(c,weight,size)=>{c.font=`${weight} ${size}px Geist`;c.letterSpacing=size>90?`${-.03*size}px`:'0px';};
function log(c,s,x,y,w,size){const m=c.getTransform();if(c.globalAlpha>.98)BOXES.push({text:s,x:m.a*x+m.e,y:m.d*(y-size*.75)+m.f,w:w*m.a,h:size*m.d});}
/** Glyphs rise out of their own baseline with final kerning; leave 0..1 lifts the line away. */
function rise(c,s,x,y,size,weight,align,color,t,leave=0,delay=.014){
 if(t<=0||leave>=1)return;c.save();font(c,weight,size);c.fillStyle=color;const w=c.measureText(s).width,x0=align==='center'?x-w/2:x;
 c.globalAlpha*=1-leave;c.translate(0,-leave*50);c.beginPath();c.rect(x0-20,y-size*1.02,w+40,size*1.3);c.clip();const g=[...s];let head='';
 g.forEach((ch,i)=>{head+=ch;c.fillText(ch,x0+c.measureText(head).width-c.measureText(ch).width,y+(1-out((t-i*delay)/.55))*size*1.3);});
 if(t>g.length*delay+.5&&!leave)log(c,s,x0,y,w,size);c.restore();
}
/** Words land one by one, each on its own beat. */
function words(c,s,y,size,t,beats,color,leave){
 if(t<=0||leave>=1)return;font(c,800,size);const list=s.split(' '),w=c.measureText(s).width,x0=960-w/2;
 list.forEach((word,i)=>{font(c,800,size);const x=x0+c.measureText(list.slice(0,i).join(' ')+(i?' ':'')).width;rise(c,word,x,y,size,800,'left',color,t-beats[Math.min(i,beats.length-1)]*BEAT,leave);});
}
function number(c,s,x,y,size,align,color,scale=1,alpha=1){
 if(alpha<=0)return;c.save();font(c,800,size);c.fillStyle=color;c.globalAlpha*=alpha;const w=c.measureText(s).width,mid=align==='center'?x:x+w/2;c.translate(mid,y-size*.36);c.scale(scale,scale);c.fillText(s,-w/2,size*.36);log(c,s,-w/2,size*.36,w,size);c.restore();
}
const bump=(q,a=.1,d=8)=>q>0?a*Math.exp(-q*d):0;
/** Names travel into the total from both sides. */
function names(c,u,color,ground){
 const y=[250,830,540];D.hands.parts.forEach(([name],i)=>{const land=(HANDS.first+i*HANDS.gap)*BEAT,k=clamp((u-land+.24)/.24),q=k*k,t=u-land+.86;if(t<=0||k>=1)return;
  c.save();let size=76;font(c,800,size);const w=c.measureText(name).width;if(w>370)size*=370/w;font(c,800,size);const side=i%2?1:-1,s=mix(1,.45,q)*out(t/.3);
  c.translate(mix(960+side*725,960,q),mix(y[Math.floor(i/2)%3],570,q));c.scale(s,s);c.globalAlpha=clamp(t*9)*(1-clamp((k-.84)/.16));c.textAlign='center';c.lineJoin='round';
  if(k>0){c.strokeStyle=ground;c.lineWidth=18;c.strokeText(name,0,size*.35);}c.fillStyle=color;c.fillText(name,0,size*.35);c.restore();});
}
const COPY={
 hook(c,u,z,color){const swap=ease((u-HOOK.crowd*BEAT+.12)/.2);rise(c,D.hook[0],960,690,118,800,'center',color,u-HOOK.line*BEAT,swap);rise(c,D.hook[1],960,690,88,800,'center',color,u-HOOK.crowd*BEAT-.25,z);},
 card(c,u,z,color,d){rise(c,d.line,960,555,108,800,'center',color,u-.12,z);rise(c,d.name,960,640,44,400,'center',color,u-.42,z);},
 nights(c,u,z,color){const d=D.nights,t=u-NIGHTS.first*BEAT,v=u-NIGHTS.swap*BEAT,x=1040,gone=ease(v/.22);rise(c,d.name,x,400,64,700,'left',color,t,z);
  c.save();c.translate(0,-70*gone-60*z);number(c,fmt(counterValue(t,0,d.first.value,0,.8)),x,620,236,'left',color,1,clamp(t/.15)*(1-gone)*(1-z));c.restore();rise(c,d.first.unit,x,712,52,700,'left',color,t-.15,gone||z);
  if(v>.12){const w=v-.12,end=NIGHTS.settle*BEAT-.12;c.save();c.translate(0,90*(1-out(w/.45))-60*z);number(c,fmt(counterValue(w,0,d.second.value,0,end)),x,620,236,'left',color,1+bump(w-end),clamp(w/.15)*(1-z));c.restore();rise(c,d.second.unit,x,712,52,700,'left',color,w-.1,z);}},
 writers(c,u,z,color){const d=D.writers;rise(c,d.name,960,170,60,700,'center',color,u-.35,z);const solid=ease((u-WRITERS.leave*BEAT)/.3);c.save();c.translate(0,-60*z);number(c,fmt(d.value),960,480,340,'center',color,1,solid*(1-z));c.restore();rise(c,d.unit,960,590,56,700,'center',color,u-WRITERS.leave*BEAT-.2,z);},
 hands(c,u,z,color,ground){const d=D.hands,s=FIG.hands.clock(u),t=u-HANDS.first*BEAT;rise(c,d.name,960,425,54,700,'center',color,u-.35,z);
  if(t>0)number(c,fmt(Math.round(s.value)),960,615,200,'center',color,mix(.62,1,Math.sqrt(s.value/s.total))*(1+bump(s.since,.06,11)+(u>=s.end?bump(u-s.end,.12,6):0))*(1-z*.6),1-z);
  rise(c,d.unit,960,710,54,700,'center',color,t-.1,z);names(c,u,color,ground);},
 close(c,u,z,color,ground){const d=D.close,leave=ease((u-CLOSE.leave*BEAT)/.3);words(c,d.line,520,112,u,CLOSE.line,color,leave);words(c,d.question,670,84,u-CLOSE.question*BEAT,[0,.5,1,1.5],color,leave);
  const v=u-CLOSE.burst*BEAT-.24;if(v>0){const s=1-.35*Math.exp(-v*9)*Math.cos(v*9);c.save();c.globalAlpha=clamp(v/.06);c.translate(960,540);c.scale(s,s);c.fillStyle=ground;c.fillRect(-MARK.width/2,-MARK.height/2,MARK.width,MARK.height);c.drawImage(MARK,-MARK.width/2,-MARK.height/2);c.restore();if(v>.6)BOXES.push({text:d.mark,x:960-MARK.width/2,y:540-MARK.height/2,w:MARK.width,h:MARK.height});rise(c,D.source,960,755,30,400,'center',GRAY,v-.5);}}
};
function copy(c,a,t,color,ground){const u=t-a.from,z=a.id==='close'?0:ease((t-(a.to-LEAD))/.24);if(z>=1||u<0&&a.id!=='hook')return;const f=COPY[a.id];if(f)f(c,u,z,color,ground);else COPY.card(c,u,z,color,D[a.id]);}
/** Quiet lattice, kept out of the reading area so a dot can never pass for a diacritic. */
const QUIET={hook:[280,330,1640,800],read:[280,400,1640,700],nights:[1000,310,1800,760],writers:[480,90,1440,640],share:[280,400,1640,700],hands:[560,300,1360,780],close:[230,290,1690,800]};
function ground(c,t,color,box,g){c.fillStyle=color;for(let j=0;j<18;j++)for(let i=-1;i<33;i++){const x=i*60+(j%2)*30+(t*16)%60,y=j*64+6*Math.sin(t*1.2+i*.5);if(x>box[0]&&x<box[2]&&y>box[1]&&y<box[3])continue;const n=clamp(1-Math.hypot(x-g[0],y-g[1])/230);c.globalAlpha=.10+.4*n;disc(c,x,y,2+1.6*n);}c.globalAlpha=1;}
function paint(c,t,dark,lead=1){
 const color=dark?WHITE:INK,back=dark?INK:WHITE,{act:j,seam,dots}=FILM.poseAt(t),a=ACTS[j],g=FILM.guide(t);
 c.fillStyle=back;c.fillRect(0,0,1920,1080);ground(c,t,color,QUIET[a.id],g);
 if(a.id==='writers'){c.strokeStyle=color;c.lineWidth=3;c.globalAlpha=.8*(1-ease((t-a.to+LEAD)/.2));c.beginPath();for(let i=0;i<FIG.writers.n;i++){const[x,y,h]=FIG.writers.spine(i,t-a.from);if(h>1){c.moveTo(x,y);c.lineTo(x,y-h);}}c.stroke();}
 c.fillStyle=color;for(const d of dots){c.globalAlpha=clamp(d.a)*lead;disc(c,d.x,d.y,d.r);}c.globalAlpha=1;
 if(lead>0){c.fillStyle=back;disc(c,g[0],g[1],(g[2]+7)*lead);c.fillStyle=color;disc(c,g[0],g[1],g[2]*lead);}
 if(j&&seam<1)copy(c,ACTS[j-1],t,color,back);copy(c,a,t,color,back);
}
/** The mark is prepared once as a finished image; it is only ever shown complete. Replace it with the real file. */
function mark(name){
 const c=document.createElement('canvas');c.width=1300;c.height=170;const x=c.getContext('2d');font(x,800,104);const w=x.measureText(name).width,s=Math.min(1,1100/w);x.scale(s,s);x.fillStyle=INK;
 const left=(1300/s-w-150)/2;for(const d of [-1,1]){x.beginPath();x.moveTo(left+58+d*5,42);x.quadraticCurveTo(left+58+d*34,22,left+58+d*58,36);x.lineTo(left+58+d*58,122);x.quadraticCurveTo(left+58+d*34,108,left+58+d*5,128);x.closePath();x.fill();}
 x.fillText(name,left+150,120);return c;
}
export default{
 async setup(){
  D=validateData(await(await fetch(new URL('data.json',import.meta.url))).json());MARK=mark(D.close.mark);
  const numeral=(n,size,cx,y)=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;const x=c.getContext('2d',{willReadFrequently:true}),s=fmt(n);font(x,800,size);x.fillText(s,cx-x.measureText(s).width/2,y);const p=x.getImageData(0,0,1920,1080).data;return latticeFill((q,r)=>p[(Math.floor(r)*1920+Math.floor(q))*4+3]>127,[300,y-size,1620,y+20],n);};
  FIG=buildFigures(D,numeral);FILM=createTake(FIG,{acts:ACTS,lead:LEAD,tail:TAIL});
 },
 draw(c,t){BOXES=[];const phase=id=>clamp((t-act(id).from-DIVE[0])/(DIVE[1]-DIVE[0])),k=Math.min(phase('hands'),1-phase('close'));
  if(k<=0||k>=1)paint(c,t,k>=1);
  else{const g=FILM.guide(t);paint(c,t,false);BOXES=[];const r=dive(k,g[2],coverRadius([g[0],g[1]]));c.save();c.beginPath();c.arc(g[0],g[1],r,0,TAU);c.clip();
   // The new ground starts as the guide itself; its dots and guide appear once there is room.
   paint(c,t,true,ease((r/g[2]-4)/12));c.restore();}
  if(typeof window!=='undefined')window.__review={boxes:BOXES,act:ACTS[FILM.indexAt(t)].id,dots:FILM.poseAt(t).dots.length};}
};
