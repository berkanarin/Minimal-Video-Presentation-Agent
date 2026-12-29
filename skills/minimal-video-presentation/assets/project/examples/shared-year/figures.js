// Each figure is {n, at(i,u) -> {x,y,r,a}, guide(u) -> [x,y,r]}; u = seconds since the act began (negative during its lead-in).
import {clamp,mix,ease,seedOf,latticeFill} from '../../lib/seams.mjs';
import {accumulate} from '../../lib/counters.mjs';
import {BEAT,LEAD,HOOK,NIGHTS,WRITERS,HANDS,CLOSE} from './timeline.js';
const TAU=Math.PI*2,CX=960,CY=540;
const step=(u,from,len)=>ease((u-from*BEAT)/(len*BEAT));
const out=k=>1-(1-clamp(k))**3;
/** Everything in the frame except a box kept for reading. */
const around=(n,[x0,y0,x1,y1])=>latticeFill((x,y)=>x<x0||x>x1||y<y0||y>y1,[20,20,1900,1060],n);

/** You are one dot. Then the crowd that was there all along appears, starting next to you. */
function hook(){
 const n=620,f=around(n,[300,330,1620,800]),you=[CX,430],far=f.points.map(p=>Math.hypot(p[0]-you[0],p[1]-you[1]));
 return{n,at(i,u){const k=out((u-HOOK.crowd*BEAT-far[i]/2600)/.5),[x,y]=f.points[i];return{x:mix(you[0],x,k),y:mix(you[1],y,k)+5*Math.sin(u*2+x*.01)*k,r:f.spacing*(.15+.13*seedOf(i)[0])*k,a:1};},
  guide(u){const s=out((u+.1)/.5),c=u-HOOK.crowd*BEAT;return[you[0],you[1],s*mix(58,30,ease(c/.4))+(c>0?26*Math.exp(-c*7):0)];}};
}
/** A slow orbit that leaves the middle to the sentence. */
const orbit=()=>({n:160,at(i,u){const a=i/160*TAU+u*.35,b=1+.05*Math.sin(a*6-u*4);return{x:CX+790*b*Math.cos(a),y:CY+330*b*Math.sin(a),r:5+3*Math.exp(-(((a-u*2.2)%TAU+TAU)%TAU)*1.4),a:1};},guide(u){const a=u*2.2;return[CX+790*Math.cos(a),CY+330*Math.sin(a),20];}});
/** A moon with one dot per participant. It turns full while the second measure arrives. */
function nights(n){
 const R=390,spacing=R*Math.sqrt(TAU/Math.sqrt(3)/n),points=Array.from({length:n},(_,i)=>{const r=R*Math.sqrt((i+.5)/n),a=i*Math.PI*(3-Math.sqrt(5));return[r*Math.cos(a),r*Math.sin(a)];}),moonX=u=>mix(CX,540,step(u,NIGHTS.aside,1.3));
 return{n,at(i,u){const[x,y]=points[i],p=mix(.24,1,step(u,NIGHTS.swap-.2,NIGHTS.settle+.2)),w=Math.sqrt(Math.max(0,R*R-y*y)),lit=ease((x-w*(1-2*p*1.04))/40+.5);return{x:moonX(u)+x,y:CY+y,r:spacing*mix(.11,.43,lit),a:mix(.45,1,lit)};},
  guide(u){const a=1.9+u*.5;return[moonX(u)+450*Math.cos(a),CY+450*Math.sin(a),20];}};
}
/** Number first: the dots stand as the figure, then each one leaves to top a book spine. */
function writers(n,numeral){
 const g=numeral(n,340,CX,480),order=g.points.map((_,i)=>i).sort((i,j)=>g.points[i][0]-g.points[j][0]||i-j),slot=[];order.forEach((p,i)=>{slot[p]=i;});
 const X=i=>mix(420,1500,(slot[i]+.5)/n),H=i=>120+130*(.5+.5*Math.sin(slot[i]*2.4))*(.6+.4*seedOf(slot[i])[0]),go=i=>(WRITERS.leave+WRITERS.spread*slot[i]/n)*BEAT;
 const at=(i,u)=>{const k=ease((u-go(i))/.55),[x,y]=g.points[i],w=Math.sin(Math.PI*k);return{x:mix(x,X(i),k),y:mix(y,940-H(i),k)-60*w,r:mix(g.spacing*.44,Math.min(7,1080/n*.36),k),a:1};};
 return{n,at,spine:(i,u)=>{const k=out((u-go(i)-.42)/.4);return[X(i),940,H(i)*k];},
  guide(u){const k=step(u,WRITERS.leave,1),v=clamp((u-(WRITERS.leave+1)*BEAT)/(4*BEAT)),i=order[Math.min(n-1,Math.floor(v*n))];return[mix(1290,mix(420,1500,v),k),mix(460,640-24*Math.abs(Math.sin(u*TAU)),k),18];}};
}
/** Two shelves running in opposite directions, above and below the sentence. */
const shelves=()=>({n:180,at(i,u){const top=i<90,v=((i%90)/90+(top?1:-1)*u*.05+1)%1,x=mix(200,1720,v);return{x,y:(top?270:810)+10*Math.sin(x*.012+u*4),r:6*clamp(Math.min(v,1-v)*14),a:1};},guide(u){const k=ease((u+LEAD)/1.7);return[mix(260,CX,k),270-70*Math.sin(Math.PI*k),20];}});
/** One dot per hour. The ring closes at the pace of the number inside it. */
function hands(n,parts){
 const Ri=392,Ro=492,f=latticeFill((x,y)=>{const d=Math.hypot(x,y);return d>Ri&&d<Ro;},[-Ro,-Ro,Ro,Ro],n),polar=f.points.map(([x,y])=>[Math.hypot(x,y),(Math.atan2(x,-y)+TAU)%TAU]);
 const clock=u=>accumulate(u,parts,{start:HANDS.first*BEAT,gap:HANDS.gap*BEAT,travel:.2});
 let seen=NaN,c=clock(0);const state=u=>{if(u!==seen){seen=u;c=clock(u);}return c;};
 return{n,clock,at(i,u){const s=state(u),h=s.value/s.total*TAU,[r,a]=polar[i],on=a<=h&&h>0,ring=s.since<.45?Math.exp(-(((r-Ri-s.since*420)/30)**2))*(1-s.since/.45):0,full=out((u-s.end)/.3),b=on?a:h;
   return{x:CX+(r+8*ring)*Math.sin(b),y:CY-(r+8*ring)*Math.cos(b),r:on?f.spacing*(.30+.14*Math.max(full,Math.exp(-(h-a)*3))+.14*ring):0,a:1};},
  guide(u){const s=state(u),a=s.value/s.total*TAU+Math.max(0,u-s.end)*1.1*ease((u-s.end)/.8);return[CX+442*Math.sin(a),CY-442*Math.cos(a),26];}};
}
/** The field listens to the last words, gathers, and opens round the complete mark. */
function close(){
 const n=760,f=around(n,[250,300,1670,790]),far=f.points.map(p=>Math.hypot(p[0]-CX,p[1]-CY)),B=CLOSE.burst*BEAT;
 return{n,at(i,u){const[x,y]=f.points[i],s=seedOf(i),g=ease((u-B+.95-s[0]*.25)/.65),b=out((u-B-far[i]/9000)/.55),k=g*(1-b),q=(u-B)*3+s[0]*TAU,m=34*Math.sqrt(s[2]);
   const base=f.spacing*(.13+.12*s[2]);return{x:mix(x,CX+m*Math.cos(q),k)+4*Math.sin(u*1.7+y*.01),y:mix(y,CY+m*Math.sin(q),k)+5*Math.sin(u*2+x*.01),r:mix(base,4,k)*(1+.8*Math.exp(-Math.max(0,u-B)*4)*(u>B?1:0)),a:1};},
  guide(u){const g=ease((u-B+.8)/.6),b=ease((u-B)/.4),y=mix(mix(815,CY,g),800,b),q=u-CLOSE.question*BEAT;return[CX,y-(q>0&&q<.5?50*Math.sin(Math.PI*q/.5):0),mix(mix(20,58,g),14,b)];}};
}
/** @param {any} d @param {(n:number,size:number,x:number,y:number)=>{points:[number,number][],spacing:number}} numeral */
export const buildFigures=(d,numeral)=>({hook:hook(),read:orbit(),nights:nights(d.nights.first.value),writers:writers(d.writers.value,numeral),share:shelves(),hands:hands(d.hands.value,d.hands.parts.map(p=>p[1])),close:close()});
