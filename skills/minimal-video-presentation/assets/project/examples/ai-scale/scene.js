import {validateData} from './model.js';
import {ACTS} from './timeline.js';
import {clamp,mix,p,fieldPose,pressurePose,counterValue,ratioAt,parameterValueAt,PRESS} from './motion.js';
const INK='#18181B',WHITE='#FFFFFF',GRAY='#71717A',PALE='#D4D4D8';
let M,BOXES=[],COUNTERS=[];
const alpha=(t,a,b)=>p(t,a,a+.35)*(1-p(t,b,b+.28));
const fmt=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:1});
function text(c,s,x,y,size=40,weight=400,a=1,color=WHITE,align='left'){
 if(a<=0)return;c.save();c.globalAlpha=clamp(a);c.fillStyle=color;c.font=`${weight} ${size}px Geist`;c.letterSpacing=size>=64?`${-.025*size}px`:'0px';c.textAlign=align;c.fillText(s,x,y);
 if(a>.98){const z=c.measureText(s),m=c.getTransform(),left=x-(align==='right'?z.width:align==='center'?z.width/2:0),top=y-z.actualBoundingBoxAscent;
  BOXES.push({text:s,x:m.a*left+m.c*top+m.e,y:m.b*left+m.d*top+m.f,w:z.width*m.a,h:(z.actualBoundingBoxAscent+z.actualBoundingBoxDescent)*m.d});}c.restore();
}
function word(c,s,x,y,size,weight,t,a,b,color=WHITE,dx=0){
 const k=p(t,a,a+.5),q=p(t,b,b+.3);if(k<=0||q>=1)return;
 c.save();c.beginPath();c.rect(x-12,y-size*1.16,1824-x+12,size*1.5);c.clip();c.translate((1-k)*dx,(1-k)*size*.85-q*size*.8);text(c,s,x,y,size,weight,alpha(t,a,b),color);c.restore();
}
function rect(c,x,y,w,h,a=1,color=WHITE,sx=1,sy=1){if(a<=0)return;c.save();c.translate(x,y);c.scale(Math.max(.000001,sx),Math.max(.000001,sy));c.fillStyle=color;c.globalAlpha=clamp(a);c.fillRect(0,0,w,h);c.restore();}
function dot(c,x,y,r,a=1,color=WHITE){if(r<=0||a<=0)return;c.save();c.translate(x,y);c.scale(r,r);c.globalAlpha=clamp(a);c.fillStyle=color;c.beginPath();c.arc(0,0,1,0,Math.PI*2);c.fill();c.restore();}
function line(c,x,y,length,k=1,a=1,color=WHITE){rect(c,x,y,length,2,a,color,k);}
function vertical(c,x,y,length,k=1,a=1,color=WHITE){rect(c,x,y,3,length,a,color,1,k);}

// Each numeral is fixed geometry. Ten prepared glyphs scroll inside a static cell.
// Dates do not count; animated measurements always settle to the validated data.
function odometer(c,{id,value,final,x,y,size=200,decimals=0,a=1,color=WHITE,align='left',settled=false}){
 if(a<=0)return;
 const v=Number((settled?final:value).toFixed(decimals)),raw=v.toFixed(decimals),parts=raw.split('.'),digits=parts[0].length+decimals;
 const cell=size*.61,comma=size*.24,width=cell*digits+(decimals?comma:0),origin=x-(align==='right'?width:align==='center'?width/2:0);
 c.save();c.font=`800 ${size}px Geist`;c.fillStyle=color;c.textAlign='center';c.letterSpacing='0px';c.globalAlpha=clamp(a);
 let cursor=origin,index=0;
 for(let n=parts[0].length-1;n>=-decimals;n--){
  if(n===-1){c.fillText(',',cursor+comma/2,y);cursor+=comma;}
  const u=v/10**n,base=Math.floor(u+1e-8),f=clamp(u-base),roll=n===-decimals?f:p(f,.8,1),digit=((base%10)+10)%10;
  c.save();c.beginPath();c.rect(cursor,y-size*.86,cell,size*1.02);c.clip();
  c.translate(cursor+cell/2,y-roll*size*1.02);
  c.fillText(String(digit),0,0);if(roll>0)c.fillText(String((digit+1)%10),0,size*1.02);
  c.restore();cursor+=cell;index++;
 }
 c.restore();
 COUNTERS.push({id,value:v,final,settled});
 if(a>.98)BOXES.push({text:`counter:${id}`,x:origin,y:y-size*.86,w:width,h:size*1.02});
}
function counter(c,id,t,from,to,start,end,x,y,size,opts={}){
 odometer(c,{id,value:counterValue(t,from,to,start,end,opts.decimals||0),final:to,x,y,size,settled:t>=end,...opts});
}
function chrome(c,t,dark){
 const col=dark?PALE:GRAY;text(c,'AI / ÖLÇEK ARAŞTIRMASI',96,84,24,700,1,col);text(c,'2022 — 2024',1824,84,24,400,1,col,'right');
 text(c,'Stanford HAI · AI Index 2025',96,1024,24,400,1,col);
}
function field(c,t){for(let i=0;i<540;i++){const z=fieldPose(t,i,M);dot(c,z.x,z.y,z.r,z.a);}}
function question(c,t){
 const pressure=p(t,2.7,3.65),sx=1-pressure*.08;
 c.save();c.translate(96,0);c.scale(sx,1);word(c,'BÜYÜK',0,416,344,800,t,-.5,3.5,INK);c.restore();
 word(c,'olmak',104,552,104,400,t,-.05,3.4,INK);
 word(c,'şart mı?',736,836,216,800,t,.45,3.55,INK,-96);
 for(let i=0;i<12;i++){const x=mix(1456+i*28,1336+i*14,pressure);vertical(c,x,184,360,p(t,i*.04,.9+i*.04),.25,INK);dot(c,x,544,4,.55,INK);}
 rect(c,0,mix(1080,0,p(t,3.5,4)),1920,1080,1,INK);
}
function mass(c,t){
 const exit=1-p(t,7.8,8.7),v=counterValue(t,0,M.models[0].parametersBillion,4.05,5.6);
 odometer(c,{id:'parameters-before',value:v,final:M.models[0].parametersBillion,x:96,y:608,size:296,a:p(t,3.95,4.25)*exit,settled:t>=5.6});
 word(c,'milyar parametre',104,704,52,400,t,4.35,8,PALE);
 word(c,`${M.models[0].name} / ${M.models[0].year}`,104,284,48,700,t,3.8,7.95);
 // The underline is connected to the number's arrival, then lifts the dot field.
 const k=p(t,4.15,5.6),lift=p(t,7.8,9.25);line(c,104,mix(752,876,lift),mix(600,1648,lift),k,.55*exit,PALE);
 text(c,'Model boyutunun şematik nokta dokusu',888,932,28,400,alpha(t,5.4,8),PALE);
}
function threshold(c,t){
 word(c,'Eşik sabit.',768,280,144,800,t,8.65,13.35,WHITE,-128);
 word(c,'Model boyutu değişiyor.',776,376,64,400,t,8.95,13.35,PALE);
 counter(c,'benchmark',t,0,M.thresholdPercent,9,10.1,96,368,160,{a:alpha(t,8.9,13.35)});
 text(c,'%',320,368,88,400,alpha(t,9.15,13.35));text(c,'MMLU',104,432,32,700,alpha(t,9.35,13.35),PALE);
 const f=alpha(t,9.55,13.25);
 text(c,M.models[0].name,104,624,48,700,f);text(c,String(M.models[0].year),104,676,28,400,f,PALE);
 text(c,`> %${M.thresholdPercent}`,104,764,64,800,f);
 text(c,M.models[1].name,1392,624,48,700,f);text(c,String(M.models[1].year),1392,676,28,400,f,PALE);
 text(c,`> %${M.thresholdPercent}`,1392,764,64,800,f);
 const k=p(t,9.5,10.6);line(c,424,664,208,k,.55);line(c,1280,664,104,k,.55);dot(c,mix(424,632,k),664,6,f);dot(c,mix(1384,1280,k),664,6,f);
 text(c,'İki model de MMLU’da belirtilen eşiği aşar.',104,932,30,400,alpha(t,10.1,13.3),PALE);
}
function jaws(c,t){
 const z={...pressurePose(t-.13,M),cx:pressurePose(t,M).cx,cy:pressurePose(t,M).cy},a=p(t,13.55,14.2)*(1-p(t,18.6,19.4));
 const hx=468*z.sx+24,hy=284*z.sy+24,left=z.cx-hx,right=z.cx+hx,top=z.cy-hy,bottom=z.cy+hy;
 vertical(c,left,top,bottom-top,1,a*.9);vertical(c,right,top,bottom-top,1,a*.9);
 line(c,left-32,top,64,1,a);line(c,right-32,top,64,1,a);line(c,left-32,bottom,64,1,a);line(c,right-32,bottom,64,1,a);
 const verticalPress=p(t,15.35,15.65);line(c,left,top,right-left,verticalPress,a*.45);line(c,left,bottom,right-left,verticalPress,a*.45);
 // Prepared parallel pressure marks recoil with the jaws, without crossing text.
 for(let i=0;i<4;i++){const d=40+i*24;line(c,left-d-24,z.cy,24,1,a*(1-i*.18));line(c,right+d,z.cy,24,1,a*(1-i*.18));}
}
function compression(c,t){
 jaws(c,t);
 const press=p(t,14.65,16.9),v=parameterValueAt(t,M);
 const nShift=mix(0,-80,p(t,16.5,17.3));
 c.save();c.translate(nShift,0);
 odometer(c,{id:'parameters-after',value:v,final:M.models[1].parametersBillion,x:1504,y:280,size:208,decimals:1,align:'right',a:p(t,13.8,14.3),settled:t>=17.3});
 c.restore();
 text(c,'MODEL BOYUTU',104,184,32,700,p(t,13.8,14.3),PALE);
 text(c,'milyar parametre',104,256,44,400,p(t,14.1,14.7),PALE);
 const a=alpha(t,13.7,16.9),sx=1-.14*press;
 pressureType(c,'DAHA',104,784,80,400,t,a,sx);
 pressureType(c,'AZ.',mix(104,128,press),904,128,800,t,a,1-.08*press);
 text(c,`${M.models[1].name} / ${M.models[1].year}`,1424,824,48,700,p(t,17.2,17.8),WHITE,'right');
 text(c,`Alan oranı: ${fmt(M.models[1].parametersBillion)} / ${fmt(M.models[0].parametersBillion)}`,104,932,30,400,p(t,17.7,18.2),PALE);
 // An impact sends a fast line pulse outward, leaving the reading state quiet.
 const pulse=p(t,PRESS.contact,PRESS.contact+.55);if(pulse>0&&pulse<1){line(c,zCenter(t)-400*pulse,848,800*pulse,1,(1-pulse)*.45);}
}
const zCenter=t=>pressurePose(t,M).cx;
function pressureType(c,s,x,y,size,weight,t,a,sx){
 c.save();c.translate(x,y);c.scale(sx,1);c.font=`${weight} ${size}px Geist`;c.letterSpacing=`${-size*.025}px`;
 const offsets=Array.from(s,(_,i)=>c.measureText(s.slice(0,i)).width);
 for(let i=0;i<s.length;i++){
  const dt=t-(i*.055+(weight===800?15.55:14.65));
  const recoil=dt>0&&dt<.85?Math.sin(dt*20)*Math.exp(-dt*7)*24:0;
  c.save();c.translate(recoil,-recoil*.25);text(c,s[i],offsets[i],0,size,weight,a);c.restore();
 }c.restore();
}
function measure(c,t){
 const ratio=ratioAt(t,M),a=p(t,19.75,20.25);
 odometer(c,{id:'reduction-ratio',value:Math.round(ratio*10)/10,final:M.ratio,x:96,y:384,size:232,decimals:1,a,settled:t>=22});
 const countWidth=(String(Math.floor(ratio)).length+1)*232*.61+232*.24;
 text(c,'×',96+countWidth+16,384,144,800,a);
 word(c,'daha az parametre.',104,484,72,400,t,20,25.5);
 line(c,160,656,1600,1,.25);line(c,160,832,1600,1,.25);
 rect(c,160,640,1600,32,p(t,20.75,21.3));rect(c,160,816,1600,32,a,WHITE,1/ratio);
 text(c,`${M.models[0].name} / ${fmt(M.models[0].parametersBillion)} milyar`,1760,612,36,700,alpha(t,21.2,25.5),WHITE,'right');
 text(c,`${M.models[1].name} / ${fmt(M.models[1].parametersBillion)} milyar`,384,884,36,700,alpha(t,22,25.5));
 line(c,160+M.barAfter,876,184,p(t,22,22.6));vertical(c,160+M.barAfter,848,28,p(t,22,22.6));
 text(c,'Ortak sıfır · doğrusal ölçek',1760,932,28,400,alpha(t,22.2,25.5),PALE,'right');
 const sweep=p(t,25.4,26);rect(c,0,0,1920,1080,1,WHITE,sweep);
}
function conclusion(c,t){
 word(c,'Ölçek',96,360,232,800,t,25.7,34,INK,-160);
 word(c,'değişti.',456,584,232,800,t,25.9,34,INK,160);
 word(c,'Daha az parametre.',104,736,64,700,t,26.3,34,INK);
 word(c,'Aynı eşiğin üstünde.',104,816,64,400,t,26.5,34,INK);
 line(c,1392,232,400,p(t,26.3,27),1,INK);
 text(c,`${fmt(M.models[0].parametersBillion)} → ${fmt(M.models[1].parametersBillion)}`,1392,328,56,800,p(t,26.8,27.2),INK);
 text(c,'milyar parametre',1392,384,32,400,p(t,27,27.4),GRAY);text(c,`${M.models[0].year} → ${M.models[1].year}`,1392,456,32,400,p(t,27.1,27.5),GRAY);
 text(c,`MMLU > %${M.thresholdPercent}`,1392,528,36,700,p(t,27.2,27.6),INK);
 text(c,'Bu karşılaştırma tek bir test eşiğiyle sınırlıdır.',104,916,30,400,p(t,27.5,28),GRAY);
 text(c,'Genel zekâ veya tüm görevlerde eşit başarı anlamına gelmez.',104,960,30,400,p(t,27.7,28.2),GRAY);
}
export default {
 async setup(){M=validateData(await(await fetch(new URL('data.json',import.meta.url))).json());},
 draw(c,t){
  BOXES=[];COUNTERS=[];const dark=t>=4&&t<26;c.fillStyle=dark?INK:WHITE;c.fillRect(0,0,1920,1080);
  if(t>=4&&t<21.35)field(c,t);
  if(t<4)question(c,t);else if(t<9)mass(c,t);else if(t<14)threshold(c,t);else if(t<20)compression(c,t);else if(t<26)measure(c,t);else conclusion(c,t);
  chrome(c,t,dark);
  if(typeof window!=='undefined')window.__review={act:ACTS.find(a=>t>=a.from&&t<a.to)?.id,boxes:BOXES,counters:COUNTERS,ratio:M.ratio,areaScale:M.areaScale,barAfter:M.barAfter};
 }
};
