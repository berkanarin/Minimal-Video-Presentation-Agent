// One pose function for the whole film: act figures plus the seams between them.
import {ease,mix,pairActors,byAngle,byColumns,handoffRadius,travel,stagger,seedOf} from '../../lib/seams.mjs';
import {ACTS,LEAD,TAIL} from './timeline.js';
export function createFilm(figures){
 const pairs=ACTS.map((b,j)=>{if(!j)return null;const a=ACTS[j-1],A=figures[a.id],B=figures[b.id],ta=b.from-a.from;
  const from=Array.from({length:A.n},(_,i)=>{const p=A.at(i,ta);return[p.x,p.y];}),to=Array.from({length:B.n},(_,i)=>{const p=B.at(i,TAIL);return[p.x,p.y];});
  return pairActors(from,to,b.route==='spiral'?p=>byAngle(p,[960,540]):p=>byColumns(p));});
 const indexAt=t=>{let j=ACTS.length-1;while(j&&t<ACTS[j].from-LEAD)j--;return j;};
 /** The guide dot: one path through every act. */
 function guide(t){const j=indexAt(t),b=ACTS[j],v=figures[b.id].guide(t-b.from);if(!j||t>=b.from+TAIL)return v;
  const a=ACTS[j-1],u=figures[a.id].guide(t-a.from),k=ease((t-b.from+LEAD)/(LEAD+TAIL)),w=Math.sin(Math.PI*k)*.25*(j%2?1:-1);
  return[mix(u[0],v[0],k)-(v[1]-u[1])*w,mix(u[1],v[1],k)+(v[0]-u[0])*w,mix(u[2],v[2],k)];}
 /** @returns {{act:number,seam:number,dots:{x:number,y:number,r:number,a:number}[]}} */
 function poseAt(t){const j=indexAt(t),b=ACTS[j],B=figures[b.id],ub=t-b.from;
  if(!j||ub>=TAIL)return{act:j,seam:1,dots:Array.from({length:B.n},(_,i)=>B.at(i,ub))};
  const a=ACTS[j-1],A=figures[a.id],ua=t-a.from,span=LEAD+TAIL,g=guide(t),n=pairs[j].length;
  return{act:j,seam:(ub+LEAD)/span,dots:pairs[j].map((q,i)=>{const p=A.at(q.from,ua),z=B.at(q.to,ub),d=.2*stagger(b.style,[p.x,p.y],i,n),k=ease((ub+LEAD-d)/(span-.2));
   const[x,y]=travel(b.route,k,[p.x,p.y],[z.x,z.y],{seed:seedOf(i),guide:[g[0],g[1]]});return{x,y,r:handoffRadius(p.r,z.r,k,A.n,B.n),a:mix(p.a,z.a,k)};})};}
 return{poseAt,guide,indexAt};
}
