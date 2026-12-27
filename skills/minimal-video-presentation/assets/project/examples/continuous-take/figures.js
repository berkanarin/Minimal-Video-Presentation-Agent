// Each figure is {n, at(i,u) -> {x,y,r,a}, guide(u) -> [x,y,r]}; u = seconds since the act began (negative during its lead-in).
import {clamp,mix,ease,seedOf,latticeFill,litAt,ripple,swarm} from '../../lib/seams.mjs';
import {BEAT,FINALE,act} from './timeline.js';
const TAU=Math.PI*2,GOLD=Math.PI*(3-Math.sqrt(5)),CX=960,CY=540;
/** 0..1..0: a traveller that turns round instead of teleporting. */
const pingPong=v=>1-Math.abs(1-(((v%2)+2)%2));
const step=(u,from,len)=>ease((u-from*BEAT)/(len*BEAT));
const spring=(t,f=17,d=7)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(f*t);

/** A seed head doubles until every record is there, then opens into a frame for its own number. */
function workshops(n){
 const generations=Math.ceil(Math.log2(n)),inner=310,outer=395;
 const state=u=>{const g=clamp((u+.1)/(2.6*BEAT))*generations;return{g,open:step(u,2.9,1.3),R:mix(70,290,(g/generations)**.8)};};
 return{n,at(i,u){const{g,open,R}=state(u),m=Math.min(n,2**g);
   // A dot that is not born yet waits inside its nearest living ancestor.
   let own=i,gen=own?Math.ceil(Math.log2(own+1)):0;while(gen&&gen-1>=g){own-=2**(gen-1);gen=own?Math.ceil(Math.log2(own+1)):0;}
   const born=gen?ease(g-gen+1):1,parent=gen?own-2**(gen-1):own;
   const place=j=>{const a=j*GOLD+u*.5,r=R*Math.sqrt((j+.5)/Math.max(m,j+1)),q=Math.sqrt(inner**2+(j+.5)/n*(outer**2-inner**2));return[a,mix(r,q,open)];};
   const[a1,r1]=place(own),[a0,r0]=place(parent),r=mix(Math.min(24,R*.72/Math.sqrt(m)),5.6,open),head=Math.exp(-((((a1-u*3)%TAU+TAU)%TAU))*2);
   return{x:mix(CX+r0*Math.cos(a0),CX+r1*Math.cos(a1),born),y:mix(CY+r0*Math.sin(a0),CY+r1*Math.sin(a1),born),r:r*(1+.45*head*open),a:1};},
  guide(u){const{open}=state(u),a=u*3;return[mix(CX,CX+352*Math.cos(a),open),mix(CY,CY+352*Math.sin(a),open),20];}};
}
/** A voice: columns of dots breathing like speech, kept under the number. */
function talks(n){
 const columns=Math.max(9,Math.round(n/5));
 return{n,at(i,u){const c=i%columns,k=Math.floor(i/columns),inColumn=Math.ceil((n-c)/columns),env=Math.sin(Math.PI*(c+.5)/columns),v=.25+.75*Math.abs(Math.sin(c*1.7+u*5)*Math.sin(c*.45-u*3.1)),down=step(u,.6,1);
   return{x:mix(420,1500,(c+.5)/columns),y:mix(CY,760,down)+(k-(inColumn-1)/2)*mix(66,46,down)*env*v,r:mix(9.5,8,down),a:1};},
  guide(u){return[mix(420,1500,pingPong(u*.42)),mix(CY,760,step(u,.6,1)),18];}};
}
/** A clock face: the hand passes, the hours it touched stay lit. */
function evening(n){
 const x0=600,per=24,rings=Math.ceil(n/per);
 const hand=u=>{const v=Math.max(0,u)/BEAT*3,i=Math.floor(v);return(i+1-(1-(v-i))**4)/24*TAU;};
 return{n,at(i,u){const k=Math.floor(i/per),left=Math.min(per,n-k*per),a=((i%per)+(k%2)*.5)/left*TAU,h=hand(u),since=((h-a)%TAU+TAU)%TAU,glow=Math.exp(-since*1.8);
   return{x:x0+(120+k*Math.min(40,180/Math.max(1,rings-1)))*Math.sin(a),y:CY-(120+k*Math.min(40,180/Math.max(1,rings-1)))*Math.cos(a),r:7+7*glow,a:.45+.55*glow};},
  guide(u){const h=hand(u);return[x0+345*Math.sin(h),CY-345*Math.cos(h),18];},
  hand:u=>[x0,CY,hand(u),325]};
}
/** Many projects, one body: a turning globe that moves aside for its number. */
function projects(n){
 return{n,at(i,u){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*GOLD+u*.8,X=r*Math.cos(a),Z=r*Math.sin(a),c=Math.cos(.38),s=Math.sin(.38),Y=y*c-Z*s,D=y*s+Z*c,side=step(u,2,1.4),R=mix(300,265,side)*(.86+.14*spring(u+.1)),p=1/(1-.2*D);
   return{x:mix(CX,600,side)+X*R*p,y:CY+Y*R*p,r:mix(2.6,8,(D+1)/2),a:mix(.3,1,(D+1)/2)};},
  guide(u){const side=step(u,2,1.4),a=u*2.2;return[mix(CX,600,side)+350*Math.cos(a),CY+96*Math.sin(a),20];}};
}
/** Growth: one stem per record. The guide dot walks over the tops. */
function showcase(n){
 const X=i=>mix(400,1520,(i+.5)/n),H=(i,u)=>(80+250*((i+.5)/n)**1.3+32*Math.sin(i*1.9))*spring(u-(i/n)*.4,14,6)*(1+.05*Math.sin(u*6+i*.5));
 return{n,at:(i,u)=>({x:X(i),y:860-H(i,u),r:Math.min(12,1120/n*.42),a:1}),stem:(i,u)=>[X(i),860,H(i,u)],
  guide(u){const k=clamp(u/(4.6*BEAT))*(n-1),i=Math.floor(k),j=Math.min(n-1,i+1);return[mix(X(i),X(j),k-i),860-mix(H(i,u),H(j,u),k-i)-40-22*Math.abs(Math.sin(u*TAU/BEAT/2)),18];}};
}
/** Finale: a field lights up from many places at once, then all records fly into their own total. */
export const SITES=[[.06,.30],[.90,.78],[.42,.86],[.66,.14],[.24,.74],[.97,.26],[.55,.52],[.14,.92],[.80,.46],[.34,.16],[.70,.90],[.20,.44]]
 .map(([x,y],i)=>({x:330+x*1260,y:230+y*620,at:FINALE.ignite[Math.floor(i/3)]*BEAT+(i%3)*.03}));
function total(n,numeral){
 const field=latticeFill((x,y)=>((x-CX)/650)**4+((y-CY)/325)**4<1,[300,200,1620,880],n),goal=numeral(n);
 const order=field.points.map((_,i)=>i),target=goal.points.map((_,i)=>i).sort((i,j)=>goal.points[i][0]-goal.points[j][0]);
 const lit=field.points.map(p=>litAt(p,SITES,{creep:190})),byX=order.slice().sort((i,j)=>field.points[i][0]-field.points[j][0]),land=[];byX.forEach((p,i)=>{land[p]=goal.points[target[i]];});
 return{n,at(i,u){const p=field.points[i],seed=seedOf(i),on=ease((u-lit[i])/.22),wave=ripple(p,SITES,u,{speed:380}),v=u-FINALE.flight*BEAT,b=land[i];
   const flat={x:p[0],y:p[1]-9*wave,r:field.spacing*(mix(.14,.32,on)+.16*wave),a:mix(.32,1,Math.min(1,on+wave))};if(v<=0)return flat;
   const k1=ease((v-seed[0]*.22)/.5),k2=ease((v-.5-.26*clamp((b[0]-400)/1120))/.5),s=swarm([flat.x,flat.y],b,k1,k2,v,{seed});
   return{x:s.x,y:s.y,r:mix(flat.r,goal.spacing*.45,k2)*(1+.35*s.depth),a:1};},
  guide(u){const v=u-FINALE.flight*BEAT,k=ease((v-.4)/.8),i=clamp(u/BEAT/2,0,3),a=SITES[[1,3,4,6][Math.floor(i)]],b=SITES[[1,3,4,6][Math.min(3,Math.floor(i)+1)]],f=ease(i-Math.floor(i)),x=mix(a.x,b.x,f),y=mix(a.y,b.y,f)-120*4*f*(1-f);return[mix(x,CX,k),mix(y,800,k)-Math.sin(Math.PI*k)*160,mix(18,12,k)];}};
}
/** The first act has no records yet: a baseline drawn under the title. */
const baseline=()=>({n:80,at:(i,u)=>{const k=ease((u-.35-(i/80)*.45)/.4);return{x:mix(420,mix(420,1500,(i+.5)/80),k),y:620+13*Math.sin(i*.24-u*6)*k,r:5*k,a:1};},guide:u=>{const k=ease((u-.35)/.9);return[mix(420,1500,k),620-(u<.35?300*(1-(u+.25)/.6)**2:0)-14*Math.sin(Math.PI*k),18];}});
/** @param {number[]} values @param {number} sum @param {(n:number)=>{points:[number,number][],spacing:number}} numeral */
export function buildFigures(values,sum,numeral){
 const[a,b,c,d,e]=values;return{title:baseline(),workshops:workshops(a),talks:talks(b),evening:evening(c),projects:projects(d),showcase:showcase(e),total:total(sum,numeral)};
}
export const settleTime=id=>act(id).from+act(id).settle*BEAT;
