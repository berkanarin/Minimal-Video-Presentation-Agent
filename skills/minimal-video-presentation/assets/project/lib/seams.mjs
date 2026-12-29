// Seam choreography: how one figure's dots become the next figure's dots.
// Everything here is a pure function of its arguments, so any frame can be sought directly.
/** @typedef {[number,number]} Point */
/** @typedef {{seed?:[number,number,number],center?:Point,guide?:Point,floor?:number}} RouteOptions */
/** @typedef {{x:number,y:number,at:number}} Site */
const TAU=Math.PI*2;
/** @param {number} x @param {number} [a] @param {number} [b] */
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
/** @param {number} a @param {number} b @param {number} k */
export const mix=(a,b,k)=>a+(b-a)*k;
/** Quintic ease of k in 0..1: zero velocity and acceleration at both ends. @param {number} k */
export const ease=k=>{k=clamp(k);return k*k*k*(k*(k*6-15)+10);};
/** @param {number} n @returns {number} deterministic value in 0..1 */
export const seeded=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
/** Three independent stable values for actor i. @param {number} i @returns {[number,number,number]} */
export const seedOf=i=>[seeded(i*3+1),seeded(i*3+2)-.5,seeded(i*3+3)];

/** Reading order by narrow columns: neighbours stay neighbours.
 * @param {Point[]} points @param {number} [step] */
export function byColumns(points,step=26){
 return points.map((_,i)=>i).sort((i,j)=>Math.floor(points[i][0]/step)-Math.floor(points[j][0]/step)||points[i][1]-points[j][1]||i-j);
}
/** Order round a centre, for rings and outlines. @param {Point[]} points @param {Point} center */
export function byAngle(points,center){
 const a=points.map(p=>Math.atan2(p[1]-center[1],p[0]-center[0]));return points.map((_,i)=>i).sort((i,j)=>a[i]-a[j]||i-j);
}
/**
 * Pair two figures of any size. Actors = max(from,to); in the smaller figure several
 * actors share one place, so nothing pops in or out at the seam.
 * These pairings are visual only. Use real identities when the data has them.
 * @param {Point[]} from @param {Point[]} to @param {(p:Point[])=>number[]} [order]
 * @returns {{from:number,to:number}[]}
 */
export function pairActors(from,to,order=p=>byColumns(p)){
 if(!from.length||!to.length)throw Error('Both figures need at least one dot');
 const n=Math.max(from.length,to.length),a=order(from),b=order(to);
 return Array.from({length:n},(_,i)=>({from:a[Math.floor(i*from.length/n)],to:b[Math.floor(i*to.length/n)]}));
}
/**
 * Radius of one actor during a seam. When counts differ, plain interpolation turns the
 * middle of the seam into a black blob; here the total ink moves from one figure's to the other's.
 * @param {number} ra @param {number} rb @param {number} k @param {number} na @param {number} nb
 */
export function handoffRadius(ra,rb,k,na,nb){
 k=clamp(k);if(k===0)return ra;if(k===1)return rb;
 const shared=Math.sqrt(mix(na*ra*ra,nb*rb*rb,k)/Math.max(na,nb));
 return Math.max(0,k<.2?mix(ra,shared,ease(k/.2)):k>.8?mix(shared,rb,ease((k-.8)/.2)):shared);
}

/** Ten ways to travel from a to b. Every route starts exactly at a (k=0) and ends exactly at b (k=1).
 * @type {Record<string,(k:number,a:Point,b:Point,o:Required<RouteOptions>)=>Point>} */
export const ROUTES={
 /** one shared bow */
 arc(k,a,b){const w=Math.sin(Math.PI*k),x=b[0]-a[0],y=b[1]-a[1];return[mix(a[0],b[0],k)-y*w*.42,mix(a[1],b[1],k)+x*w*.42];},
 /** a full turn round the centre */
 spiral(k,a,b,{center:[cx,cy]}){
  const p=Math.atan2(a[1]-cy,a[0]-cx),q=Math.atan2(b[1]-cy,b[0]-cx),turn=((q-p)%TAU+TAU)%TAU+TAU;
  const r=mix(Math.hypot(a[0]-cx,a[1]-cy),Math.hypot(b[0]-cx,b[1]-cy),k)*(1-.35*Math.sin(Math.PI*k)),t=p+turn*k;
  return[cx+r*Math.cos(t),cy+r*Math.sin(t)];},
 /** everything collapses to one horizontal line, then unfolds */
 horizon(k,a,b,{center:[cx,cy],seed}){
  const h=k<.5?ease(k*2):1-ease(k*2-1),x=mix(a[0],b[0],ease(k)),y=cy+seed[1]*10;
  return[cx+(x-cx)*(1+.12*h),mix(k<.5?a[1]:b[1],y,h)];},
 /** drop to the floor, spring up again */
 fall(k,a,b,{floor,seed}){
  const f=floor-seed[2]*26,x=mix(a[0],b[0],.25);if(k<.45){const q=k/.45;return[mix(a[0],x,q),mix(a[1],f,q*q)];}
  const q=(k-.45)/.55;return[mix(x,b[0],ease(q)),mix(f,b[1],1+2.70158*(q-1)**3+1.70158*(q-1)**2)];},
 /** through the guide dot and out again */
 funnel(k,a,b,{guide}){const q=k<.5?ease(k*2):ease(k*2-1);return k<.5?[mix(a[0],guide[0],q),mix(a[1],guide[1],q)]:[mix(guide[0],b[0],q),mix(guide[1],b[1],q)];},
 /** a flag-like ripple across the whole figure */
 wave(k,a,b){return[mix(a[0],b[0],k),mix(a[1],b[1],k)-Math.sin(Math.PI*k)*150*Math.sin(a[0]*.006+1)];},
 /** one thread following itself */
 weave(k,a,b){const w=Math.sin(Math.PI*k)*120;return[mix(a[0],b[0],k)+w*Math.cos(k*7),mix(a[1],b[1],k)+w*Math.sin(k*7)];},
 /** small private loops */
 orbit(k,a,b,{seed}){const w=Math.sin(Math.PI*k)*110,t=seed[0]*TAU+k*5;return[mix(a[0],b[0],k)+w*Math.cos(t),mix(a[1],b[1],k)+w*Math.sin(t)];},
 /** push away from the centre first */
 burst(k,a,b,{center:[cx,cy],seed}){const x=a[0]-cx,y=a[1]-cy,d=Math.hypot(x,y)+1,w=Math.sin(Math.PI*k)*170*(1+seed[1]);return[mix(a[0],b[0],k)+x/d*w,mix(a[1],b[1],k)+y/d*w];},
 /** lifted by a side wind */
 drift(k,a,b,{seed}){const w=Math.sin(Math.PI*k);return[mix(a[0],b[0],k)+w*200,mix(a[1],b[1],k)-w*(60+190*seed[0])+w*34*Math.sin(k*9+seed[2]*6)];}
};
/** @param {string} name @param {number} k eased progress @param {Point} a @param {Point} b @param {RouteOptions} [options] @returns {Point} */
export function travel(name,k,a,b,options={}){
 const f=ROUTES[name];if(!f)throw Error(`Unknown route: ${name}`);if(k<=0)return[a[0],a[1]];if(k>=1)return[b[0],b[1]];
 return f(k,a,b,{seed:[.5,0,.5],center:[960,540],guide:[960,540],floor:930,...options});
}
/** Per-actor delay in 0..1 of the stagger budget. "sweep" crosses the frame, "thread" follows the index.
 * @param {'sweep'|'thread'|'loose'} style @param {Point} a @param {number} i @param {number} n @param {number} [width] */
export const stagger=(style,a,i,n,width=1920)=>style==='sweep'?clamp(a[0]/width):style==='thread'?i/n:seedOf(i)[0];

/**
 * Exactly n dots inside any shape: finds the hexagonal spacing, then trims the surplus evenly.
 * @param {(x:number,y:number)=>boolean} inside @param {[number,number,number,number]} box x0,y0,x1,y1
 * @param {number} n @returns {{points:Point[],spacing:number}}
 */
export function latticeFill(inside,[x0,y0,x1,y1],n){
 if(!Number.isSafeInteger(n)||n<1)throw Error('latticeFill needs a positive integer');
 /** @param {number} s @returns {Point[]} */
 const at=s=>{
  /** @type {Point[]} */
  const p=[];
  const h=s*Math.sqrt(3)/2;let row=0;
  for(let y=y0+h/2;y<y1;y+=h,row++)for(let x=x0+(row&1?s:s/2);x<x1;x+=s)if(inside(x,y))p.push([x,y]);
  return p;
 };
 let lo=.5,hi=Math.max(x1-x0,y1-y0);for(let i=0;i<42;i++){const m=(lo+hi)/2;at(m).length>=n?lo=m:hi=m;}
 const all=at(lo);if(all.length<n)throw Error('Shape is too small for this many dots');
 const extra=all.length-n,drop=new Set(Array.from({length:extra},(_,i)=>Math.floor((i+.5)*all.length/extra)));
 return{points:all.filter((_,i)=>!drop.has(i)),spacing:lo};
}

/**
 * Many starting points instead of one: the moment each dot lights up. Each site claims
 * its own patch quickly (radius), then spreads slowly (creep px/s) until patches meet.
 * @param {Point} p @param {Site[]} sites @param {{speed?:number,radius?:number,creep?:number}} [options]
 */
export function litAt(p,sites,{speed=420,radius=70,creep=95}={}){
 if(!sites.length)throw Error('At least one site is required');
 return Math.min(...sites.map(s=>{const d=Math.hypot(p[0]-s.x,p[1]-s.y);return s.at+d/speed+Math.max(0,d-radius)/creep;}));
}
/** Travelling ring of every site at time t; 0 away from the rings.
 * @param {Point} p @param {Site[]} sites @param {number} t @param {{speed?:number,width?:number,life?:number}} [options] */
export function ripple(p,sites,t,{speed=420,width=34,life=.62}={}){
 let g=0;for(const s of sites){const v=t-s.at;if(v>0&&v<life)g+=Math.exp(-(((Math.hypot(p[0]-s.x,p[1]-s.y)-v*speed)/width)**2))*(1-v/life);}return Math.min(1.2,g);
}
/**
 * A field lifts off, circles once as a tilted ring and lands as another figure.
 * k1 = lift-off, k2 = landing (both eased 0..1), t = seconds since lift-off.
 * @param {Point} a @param {Point} b @param {number} k1 @param {number} k2 @param {number} t
 * @param {{seed?:[number,number,number],center?:Point,radius?:[number,number],tilt?:number,spin?:number}} [options]
 * @returns {{x:number,y:number,depth:number}} depth: -1 far side, 1 near side; scale the dot with it
 */
export function swarm(a,b,k1,k2,t,{seed=[.5,0,.5],center:[cx,cy]=[960,540],radius:[r0,r1]=[170,500],tilt=.46,spin=4.6}={}){
 const q=Math.atan2(a[1]-cy,a[0]-cx)+k1*1.2+t*spin,r=mix(r0,r1,Math.sqrt(seed[2]))*1.3;
 const x=mix(a[0],cx+r*Math.cos(q),k1),y=mix(a[1],cy+r*tilt*Math.sin(q),k1);
 return{x:mix(x,b[0],k2),y:mix(y,b[1],k2),depth:Math.sin(q)*k1*(1-k2)};
}
/** Radius of a circle at `center` that reaches every corner of the frame. @param {Point} center @param {number} [width] @param {number} [height] */
export const coverRadius=([x,y],width=1920,height=1080)=>Math.hypot(Math.max(x,width-x),Math.max(y,height-y))+2;
/**
 * The guide dot becomes the next ground: radius r at k=0, the whole frame at k=1. Run k from 1 to 0 to return.
 * Growth is exponential, so the approach feels steady instead of rushing at the end.
 * @param {number} k linear progress 0..1 @param {number} r radius of the guide dot @param {number} cover from coverRadius
 */
export function dive(k,r,cover){if(!(r>0&&cover>=r))throw Error('dive needs a visible dot and a larger cover radius');k=clamp(k);return k===0?r:k===1?cover:r*Math.pow(cover/r,ease(k));}
