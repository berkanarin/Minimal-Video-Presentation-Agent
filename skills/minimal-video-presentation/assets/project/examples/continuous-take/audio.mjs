import fs from 'node:fs';
import {EVENTS,DURATION,FPS} from './timeline.js';
const rate=48000,N=DURATION*rate,L=new Float64Array(N),R=new Float64Array(N);
const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
for(const e of EVENTS){
 const start=Math.round(e.time*FPS)/FPS*rate,dur=e.kind==='sweep'?.65:e.kind==='thud'?.4:.26,len=Math.round(dur*rate);
 const gl=Math.cos((e.pan+1)*Math.PI/4),gr=Math.sin((e.pan+1)*Math.PI/4);let noise=0;
 for(let i=0;i<len&&start+i<N;i++){
  const t=i/rate,u=i/len,attack=Math.min(1,t/.004);let v;
  if(e.kind==='sweep'){noise=.92*noise+.08*(hash(start+i)*2-1);v=noise*Math.sin(Math.PI*u)**2;}
  else if(e.kind==='thud')v=(Math.sin(2*Math.PI*98*t)*Math.exp(-16*t)+.15*Math.sin(2*Math.PI*294*t)*Math.exp(-24*t))*attack;
  else v=(Math.sin(2*Math.PI*440*t)+.18*Math.sin(2*Math.PI*880*t))*Math.exp(-30*t)*attack;
  L[start+i]+=v*e.gain*gl;R[start+i]+=v*e.gain*gr;
 }
}
let peak=0;for(let i=0;i<N;i++)peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));const gain=Math.pow(10,-7/20)/peak;
const b=Buffer.alloc(44+N*4);b.write('RIFF');b.writeUInt32LE(36+N*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*4,40);
for(let i=0;i<N;i++){b.writeInt16LE(Math.round(L[i]*gain*32767),44+i*4);b.writeInt16LE(Math.round(R[i]*gain*32767),46+i*4);}
fs.mkdirSync(new URL('out/',import.meta.url),{recursive:true});fs.writeFileSync(new URL('out/audio.wav',import.meta.url),b);fs.writeFileSync(new URL('out/cues.json',import.meta.url),JSON.stringify({peakDbFS:-7,events:EVENTS},null,2));console.log(`${EVENTS.length} original sound cues, ${DURATION}s stereo PCM`);
