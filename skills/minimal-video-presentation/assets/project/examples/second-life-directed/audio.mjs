import fs from 'node:fs';
import {EVENTS,FPS,DURATION} from './timeline.js';
import {frameAt} from '../../lib/story.mjs';
const out=new URL('out/',import.meta.url),physics=JSON.parse(fs.readFileSync(new URL('physics.json',out),'utf8'));
const cues=EVENTS.map(e=>({...e,frame:e.frame??frameAt(e.time,FPS)}));let last=-1;
for(const e of physics.impacts){const time=4+e.time/1.4;if(time>7.25||time-last<.55||e.energy<.4)continue;cues.push({id:'pile-'+e.time,time,frame:frameAt(time),kind:'contact',role:'texture',gain:.026+e.energy*.028,pan:(e.x-960)/1400});last=time;}
cues.sort((a,b)=>a.frame-b.frame);
const rate=48000,N=DURATION*rate,L=new Float64Array(N),R=new Float64Array(N);
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
for(const c of cues){const dur=c.kind==='sweep'?.65:c.kind==='contact'?.23:.42,start=Math.round(c.frame/FPS*rate),length=Math.round(dur*rate),pan=c.pan??0,gl=Math.cos((pan+1)*Math.PI/4),gr=Math.sin((pan+1)*Math.PI/4);let noise=0;
 for(let i=0;i<length&&start+i<N;i++){
  const t=i/rate,u=i/length,attack=Math.min(1,t/.003),release=(1-u)**2;let x;
  if(c.kind==='sweep'){noise=noise*.93+(hash(i+start)*2-1)*.07;x=noise*Math.sin(Math.PI*u)**2*2;}
  else if(c.kind==='contact')x=(Math.sin(2*Math.PI*196*t)*Math.exp(-t*28)+.3*Math.sin(2*Math.PI*784*t)*Math.exp(-t*55))*attack*release;
  else x=(Math.sin(2*Math.PI*392*t)+.24*Math.sin(2*Math.PI*588*t))*Math.exp(-t*17)*attack*release;
  L[start+i]+=x*c.gain*gl;R[start+i]+=x*c.gain*gr;
 }
}
let peak=0;for(let i=0;i<N;i++)peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));const gain=Math.pow(10,-5/20)/Math.max(peak,1e-9);
const wav=Buffer.alloc(44+N*4);wav.write('RIFF');wav.writeUInt32LE(36+N*4,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*4,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(N*4,40);
for(let i=0;i<N;i++){wav.writeInt16LE(Math.round(L[i]*gain*32767),44+i*4);wav.writeInt16LE(Math.round(R[i]*gain*32767),46+i*4);}
fs.writeFileSync(new URL('audio.wav',out),wav);fs.writeFileSync(new URL('cues.json',out),JSON.stringify({fps:FPS,duration:DURATION,masterGain:gain,targetSamplePeakDbFS:-5,events:cues},null,2));console.log(`${cues.length} frame-aligned original cues; contact derived from patch pose.`);
