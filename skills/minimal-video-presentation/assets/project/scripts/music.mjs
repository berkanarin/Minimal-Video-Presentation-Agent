// node scripts/music.mjs <project-folder> <track> --bpm 142 [--offset 0.028] [--cut-bar 38] [--effects out/audio-effects.wav] [--gain 1] [--effects-gain 1]
// Writes out/audio.wav at the film's exact length. Use only music you have the right to publish.
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';
import {planFit,fitTrack,mixDown} from '../lib/music.mjs';
const RATE=48000,[target,track,...rest]=process.argv.slice(2),opt=(k,d)=>{const i=rest.indexOf(`--${k}`);return i<0?d:rest[i+1];};
function decode(file){
 const r=spawnSync('ffmpeg',['-v','error','-i',file,'-f','f32le','-ac','2','-ar',String(RATE),'-'],{maxBuffer:2**31-1});if(r.error||r.status!==0)throw Error(`Cannot read ${file}: ${r.error?.message??r.stderr}`);
 const all=new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset,r.stdout.byteOffset+r.stdout.length)),n=all.length>>1,L=new Float32Array(n),R=new Float32Array(n);for(let i=0;i<n;i++){L[i]=all[2*i];R[i]=all[2*i+1];}return[L,R];
}
function wav(file,[L,R]){const b=Buffer.alloc(44+L.length*4);b.write('RIFF');b.writeUInt32LE(36+L.length*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(RATE,24);b.writeUInt32LE(RATE*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(L.length*4,40);
 for(let i=0;i<L.length;i++){b.writeInt16LE(Math.round(L[i]*32767),44+i*4);b.writeInt16LE(Math.round(R[i]*32767),46+i*4);}fs.writeFileSync(file,b);}
try{
 if(!target||!track||!opt('bpm'))throw Error('usage: node scripts/music.mjs <project-folder> <track> --bpm N [--offset s] [--cut-bar n] [--effects file.wav]');
 const dir=path.resolve(target),film=JSON.parse(fs.readFileSync(path.join(dir,'project.json'),'utf8')).duration,music=decode(track),cut=opt('cut-bar');
 const plan=planFit({track:music[0].length/RATE,film,bpm:Number(opt('bpm')),offset:Number(opt('offset',0)),cutBar:cut===undefined?undefined:Number(cut)});
 const effects=opt('effects'),out=path.join(dir,'out/audio.wav');fs.mkdirSync(path.dirname(out),{recursive:true});
 wav(out,mixDown(fitTrack(music,RATE,plan),effects?decode(path.resolve(dir,effects)):null,{music:Number(opt('gain',1)),effects:Number(opt('effects-gain',1))}));
 console.log(`${film}s from a ${(music[0].length/RATE).toFixed(1)}s track: ${plan.shiftBars>0?`${plan.shiftBars} bars removed`:plan.shiftBars<0?`${-plan.shiftBars} bars repeated`:'no join'} at bar ${plan.cutBar} (${plan.at.toFixed(2)}s). ${plan.spare.toFixed(2)}s of the ending falls after the film. Listen to the join.`);
}catch(e){console.error(e.message);process.exitCode=1;}
