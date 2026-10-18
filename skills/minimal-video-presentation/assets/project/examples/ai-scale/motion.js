/** @typedef {ReturnType<typeof import('./model.js').validateData>} Model */
/** @param {number} x */
export const clamp=x=>Math.max(0,Math.min(1,x));
/** @param {number} a @param {number} b @param {number} x */
export const mix=(a,b,x)=>a+(b-a)*x;
/** @param {number} x */
export const ease=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10);};
/** @param {number} t @param {number} a @param {number} b */
export const p=(t,a,b)=>ease((t-a)/(b-a));
export const PRESS={anticipate:14.15,horizontal:14.65,vertical:15.55,contact:16.85,settled:17.3};
export {counterValue} from '../../lib/counters.mjs';
import {ratioValue} from '../../lib/counters.mjs';
/** @param {number} t @param {Model} m */
export const ratioAt=(t,m)=>ratioValue(t,1,m.ratio,20.25,22);
/** @param {number} t @param {Model} m */
export function parameterValueAt(t,m){
 if(t<=PRESS.horizontal)return m.models[0].parametersBillion;
 if(t>=PRESS.settled)return m.models[1].parametersBillion;
 let area=0;for(let i=0;i<540;i++){const col=i%30,row=Math.floor(i/30),z=pressurePose(t,m,(Math.abs(col-14.5)/14.5+row/17)*.065);area+=z.sx*z.sy;}
 return Math.max(m.models[1].parametersBillion,Math.min(m.models[0].parametersBillion,m.models[0].parametersBillion*area/540));
}
/** @param {number} t @param {Model} m */
export function pressurePose(t,m,delay=0){
 const a=m.areaScale,h=p(t-delay,PRESS.horizontal,15.55),v=p(t-delay,PRESS.vertical,PRESS.contact);
 const anticipation=Math.sin(Math.PI*p(t,14.05,14.65))*.07;
 const base=mix(.68,1,p(t,13.45,14.25));
 const sx=mix(base,.16,h)+anticipation;
 const sy=base+Math.sin(Math.PI*h)*.12;
 const x=mix(sx,a,v),y=mix(sy,a,v);
 const settle=p(t,16.95,PRESS.settled),recoil=Math.sin((t-PRESS.contact)*25)*Math.exp(-Math.max(0,t-PRESS.contact)*12)*.008*(t>PRESS.contact?1:0)*(1-settle);
 return {sx:Math.max(a*.75,x+recoil),sy:Math.max(a*.75,y-recoil),cx:mix(960,456,p(t,17.35,18.6)),cy:mix(660,624,p(t,13.45,14.25))};
}
/** @param {number} t @param {number} i @param {Model} m */
export function fieldPose(t,i,m){
 const col=i%30,row=Math.floor(i/30),x=(col-14.5)*30,y=(row-8.5)*30;
 const k=p(t,8.05,9.25),expand=p(t,13.45,14.25),base=mix(.68,1,expand);
 let cx=mix(1320,960,k),cy=mix(560,mix(660,624,expand),k),sx=mix(1,base,k),sy=sx;
 if(t>=13.45){const z=pressurePose(t,m,(Math.abs(col-14.5)/14.5+row/17)*.065);({cx,cy,sx,sy}=z);}
 let px=cx+x*sx,py=cy+y*sy,r=7*Math.sqrt(sx*sy);
 const release=p(t,19.6+(col/29)*.15,20.85+(col/29)*.15),targetX=160+(i%180)/179*1600,targetY=648+Math.floor(i/180)*8;
 px=mix(px,targetX,release);py=mix(py,targetY,release)+Math.sin(Math.PI*release)*(row-8.5)*8;
 r=mix(r,4,release);
 const born=p(t,3.8+col*.011+row*.005,4.85+col*.011+row*.005);
 px+=(1-born)*160;py-=Math.sin(Math.PI*born)*(1-born)*48;
 return {x:px,y:py,r:r*born,a:born*(1-p(t,20.9,21.35))};
}
