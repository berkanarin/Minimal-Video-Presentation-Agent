// Fit an existing track to a film: keep its opening and its ending, remove or repeat whole bars in between.
/** @typedef {{at:number,film:number,bar:number,cutBar:number,shiftBars:number,head:[number,number],tail:[number,number],spare:number}} Plan */
/**
 * Seconds in, seconds out. The join sits on a bar line, so the beat never stumbles. shiftBars > 0 removes bars, < 0 repeats them.
 * `offset` is the time of the first downbeat in the track. `cutBar` can be set by ear.
 * @param {{track:number,film:number,bpm:number,offset?:number,beatsPerBar?:number,cutBar?:number}} o @returns {Plan}
 */
export function planFit({track,film,bpm,offset=0,beatsPerBar=4,cutBar}){
 if(![track,film,bpm,beatsPerBar].every(x=>Number.isFinite(x)&&x>0)||!(offset>=0&&offset<track))throw Error('Fit needs positive track, film, bpm and an offset inside the track');
 const bar=beatsPerBar*60/bpm,shiftBars=Math.floor((track-offset-film)/bar+1e-6),filmBars=film/bar;
 const at=cutBar??Math.max(1,Math.round(filmBars*.6/4)*4||Math.floor(filmBars/2));
 if(!Number.isInteger(at)||at<1||at>=filmBars)throw Error(`The join must be a whole bar inside the film (1..${Math.ceil(filmBars)-1})`);
 if(at+shiftBars<0||offset+at*bar>track)throw Error('The track is too short to reach this length with one repeat. Use a longer track.');
 const cut=at*bar,shift=shiftBars*bar;
 return{at:cut,film,bar,cutBar:at,shiftBars,head:[offset,offset+cut],tail:[offset+shift+cut,offset+shift+film],spare:track-(offset+shift+film)};
}
/**
 * @param {Float32Array[]} channels @param {number} rate @param {Plan} plan @param {{fade?:number,cross?:number,early?:number}} [options]
 * @returns {Float32Array[]}
 */
export function fitTrack(channels,rate,plan,{fade=.9,cross=.006,early=.012}={}){
 const n=Math.round(plan.film*rate),s=/** @param {number} x */x=>Math.round(x*rate),join=s(plan.at-early),x=s(cross),f=Math.min(n,s(fade));
 return channels.map(c=>{const o=new Float32Array(n),h=s(plan.head[0]),t=s(plan.tail[0]-plan.at);
  for(let i=0;i<n;i++){const k=plan.shiftBars?Math.max(0,Math.min(1,(i-join)/x)):0,a=c[h+i]??0,b=c[t+i]??0;o[i]=(k<=0?a:k>=1?b:a*(1-k)+b*k)*(i>=n-f?((n-i)/f)**1.5:1);}
  return o;});
}
/** Music under effects, scaled only if the sum would pass the ceiling.
 * @param {Float32Array[]} music @param {Float32Array[]|null} effects @param {{music?:number,effects?:number,ceiling?:number}} [gain] */
export function mixDown(music,effects,{music:m=1,effects:e=1,ceiling=.84}={}){
 const out=music.map((c,j)=>c.map((v,i)=>v*m+(effects?(effects[j]??effects[0])[i]??0:0)*e));let peak=0;for(const c of out)for(const v of c)peak=Math.max(peak,Math.abs(v));
 return peak>ceiling?out.map(c=>c.map(v=>v*ceiling/peak)):out;
}
