// Original synthesized percussion (out/track.wav, longer than the film on purpose) and picture effects (out/audio-effects.wav).
// scripts/music.mjs then fits the track to the film and mixes both into out/audio.wav.
import fs from 'node:fs';
import {events,DURATION,BEAT} from './timeline.js';
const rate=48000,TAU=Math.PI*2,hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s);};
const parts=JSON.parse(fs.readFileSync(new URL('data.json',import.meta.url),'utf8')).hands.parts.length;
const canvas=seconds=>[new Float64Array(seconds*rate),new Float64Array(seconds*rate)];
function put([L,R],at,dur,gain,pan,voice){const start=Math.round(at*rate),gl=Math.cos((pan+1)*Math.PI/4)*gain,gr=Math.sin((pan+1)*Math.PI/4)*gain,state={n:0};for(let i=0;i<dur*rate&&start+i<L.length;i++){const v=voice(i/rate,i/(dur*rate),hash(start+i)*2-1,state)*Math.min(1,i/90);L[start+i]+=v*gl;R[start+i]+=v*gr;}}
const kick=t=>Math.sin(TAU*(50*t+9*(1-Math.exp(-t*26))))*Math.exp(-t*8);
const clap=(t,_,n,s)=>{s.n=.55*s.n+.45*n;return(n-s.n)*(Math.exp(-t*24)+.7*Math.exp(-Math.abs(t-.014)*260)+.6*Math.exp(-Math.abs(t-.027)*260));};
const shaker=(t,_,n,s)=>{const v=n-s.n;s.n=n;return v*Math.exp(-t*60);};
const sweep=(t,u,n,s)=>{s.n=.9*s.n+.1*n;return s.n*2.4*Math.sin(Math.PI*u)**2;};
const tap=t=>(Math.sin(TAU*660*t)+.2*Math.sin(TAU*1320*t))*Math.exp(-34*t);
const thud=t=>Math.sin(TAU*(44*t+5*(1-Math.exp(-t*20))))*Math.exp(-t*4.5);
const BARS=24,track=canvas(BARS*4*BEAT+2);
for(let b=0;b<BARS*4;b++){const bar=Math.floor(b/4),q=b%4,t=b*BEAT;if(bar<2){if(q===0)put(track,t,.5,.5,0,kick);continue;}
 if(q%2===0)put(track,t,.5,.8,0,kick);if(q===2)put(track,t+BEAT*.75,.4,.45,0,kick);if(q%2)put(track,t,.2,.34,.08,clap);
 for(let e=0;e<4;e++)put(track,t+e*BEAT/4,.08,e%2?.05:.09,e%2?.4:-.4,shaker);if(bar%4===3&&q===3)for(const e of [.25,.5,.75])put(track,t+e*BEAT,.18,.16+.1*e,-.1,clap);}
put(track,BARS*4*BEAT,1.6,1,0,thud);put(track,BARS*4*BEAT,.3,.4,0,clap);
const effects=canvas(DURATION);for(const e of events(parts))put(effects,e.time,e.kind==='sweep'?.7:e.kind==='thud'?1.1:.24,e.gain*2,e.pan,{sweep,tap,thud}[e.kind]);
function write(name,[L,R],level){let peak=0;for(let i=0;i<L.length;i++)peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));const g=level/peak*32767,b=Buffer.alloc(44+L.length*4);b.write('RIFF');b.writeUInt32LE(36+L.length*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(L.length*4,40);for(let i=0;i<L.length;i++){b.writeInt16LE(Math.round(L[i]*g),44+i*4);b.writeInt16LE(Math.round(R[i]*g),46+i*4);}fs.writeFileSync(new URL(`out/${name}`,import.meta.url),b);}
fs.mkdirSync(new URL('out/',import.meta.url),{recursive:true});write('track.wav',track,.5);write('audio-effects.wav',effects,.5);console.log(`Original track ${track[0].length/rate}s, effects ${DURATION}s`);
