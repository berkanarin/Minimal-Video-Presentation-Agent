// One pose function for a whole film: figures plus the seams between them.
import {ease,mix,pairActors,byAngle,byColumns,handoffRadius,travel,stagger,seedOf} from './seams.mjs';
/** @typedef {{x:number,y:number,r:number,a:number}} Dot */
/** @typedef {{n:number,at:(i:number,u:number)=>Dot,guide:(u:number)=>number[]}} Figure u = seconds since the act began; negative during its lead-in */
/** @typedef {{id:string,from:number,to:number,route:string,style:string}} Act */
/** @param {Record<string,Figure>} figures @param {{acts:Act[],lead:number,tail:number}} timeline */
export function createTake(figures,{acts,lead,tail}){
 const pairs=acts.map((b,j)=>{if(!j)return[];const a=acts[j-1],A=figures[a.id],B=figures[b.id],ta=b.from-a.from;
  const spots=/** @param {Figure} f @param {number} u @returns {[number,number][]} */(f,u)=>Array.from({length:f.n},(_,i)=>{const p=f.at(i,u);return[p.x,p.y];});
  return pairActors(spots(A,ta),spots(B,tail),b.route==='spiral'?p=>byAngle(p,[960,540]):p=>byColumns(p));});
 /** @param {number} t */
 const indexAt=t=>{let j=acts.length-1;while(j&&t<acts[j].from-lead)j--;return j;};
 /** The guide dot: one path through every act. @param {number} t */
 function guide(t){const j=indexAt(t),b=acts[j],v=figures[b.id].guide(t-b.from);if(!j||t>=b.from+tail)return v;
  const a=acts[j-1],u=figures[a.id].guide(t-a.from),k=ease((t-b.from+lead)/(lead+tail)),w=Math.sin(Math.PI*k)*.25*(j%2?1:-1);
  return[mix(u[0],v[0],k)-(v[1]-u[1])*w,mix(u[1],v[1],k)+(v[0]-u[0])*w,mix(u[2],v[2],k)];}
 /** @param {number} t @returns {{act:number,seam:number,dots:Dot[]}} */
 function poseAt(t){const j=indexAt(t),b=acts[j],B=figures[b.id],ub=t-b.from;
  if(!j||ub>=tail)return{act:j,seam:1,dots:Array.from({length:B.n},(_,i)=>B.at(i,ub))};
  const a=acts[j-1],A=figures[a.id],ua=t-a.from,span=lead+tail,g=guide(t),n=pairs[j].length;
  return{act:j,seam:(ub+lead)/span,dots:pairs[j].map((q,i)=>{const p=A.at(q.from,ua),z=B.at(q.to,ub),d=.2*stagger(/** @type {any} */(b.style),[p.x,p.y],i,n),k=ease((ub+lead-d)/(span-.2));
   const[x,y]=travel(b.route,k,[p.x,p.y],[z.x,z.y],{seed:seedOf(i),guide:[g[0],g[1]]});return{x,y,r:handoffRadius(p.r,z.r,k,A.n,B.n),a:mix(p.a,z.a,k)};})};}
 return{poseAt,guide,indexAt};
}
