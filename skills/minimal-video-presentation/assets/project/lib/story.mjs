// Pure helpers shared by choreography, cue export and tests.
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const mix=(a,b,k)=>a+(b-a)*k;
export function smooth(t,a,b){const k=clamp((t-a)/(b-a));return k*k*k*(k*(k*6-15)+10);}
export const frameAt=(seconds,fps=60)=>Math.round(seconds*fps);
export function firstArrival(error,{from,to,tolerance=1,rate=240}){
 if(!(to>=from&&rate>0&&tolerance>=0))throw Error('Invalid arrival sampling range.');
 for(let f=Math.ceil(from*rate);f<=Math.floor(to*rate);f++){
  const time=f/rate,value=error(time);if(!Number.isFinite(value))throw Error('Non-finite pose error.');
  if(value<=tolerance)return time;
 }
 throw Error('The actor never reaches the requested arrival tolerance.');
}
export function velocityAt(pose,t,dt=1/600){const a=pose(t-dt),b=pose(t+dt);return{x:(b.x-a.x)/(2*dt),y:(b.y-a.y)/(2*dt)};}
