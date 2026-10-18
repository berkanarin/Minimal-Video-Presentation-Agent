import fs from 'node:fs';
const base=new URL('../examples/second-life-directed/',import.meta.url),data=JSON.parse(fs.readFileSync(new URL('data.json',base),'utf8'));
const N=data.categories.reduce((s,c)=>s+c.value,0),radius=14,dt=1/240,rate=120,duration=6.2;
const hash=n=>{const k=Math.sin(n*127.1+851.77)*43758.5453;return k-Math.floor(k);};
const bodies=Array.from({length:N},(_,i)=>({x:540+hash(i+1)*840,y:284-hash(i+200)*100,vx:(hash(i+500)-.5)*160,vy:40+hash(i+800)*60,birth:.06+i/(N-1)*3.15+hash(i+1000)*.12}));
Object.assign(bodies[data.categories[0].value+data.categories[1].value],{x:1240,y:388,vx:0,vy:0,birth:0});
const birth=bodies.map(b=>b.birth),frames=[],impacts=[];let floorPenetration=0;
for(let step=0;step<=Math.round(duration/dt);step++){
 const t=step*dt;
 for(const b of bodies){if(t<b.birth)continue;b.vy+=1100*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.y+radius>814){if(b.vy>140)impacts.push({time:+t.toFixed(3),energy:Math.min(1,b.vy/1000),x:b.x});b.y=814-radius;b.vy=-Math.max(0,b.vy)*.27;b.vx*=.76;}
  if(b.x<174){b.x=174;b.vx=Math.abs(b.vx)*.25;}if(b.x>1746){b.x=1746;b.vx=-Math.abs(b.vx)*.25;}
 }
 for(let pass=0;pass<10;pass++)for(let i=0;i<N;i++){
  const a=bodies[i];if(t<a.birth)continue;
  for(let j=i+1;j<N;j++){
   const b=bodies[j];if(t<b.birth)continue;const dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy;if(d2>=784)continue;
   const dist=Math.sqrt(d2)||.001,nx=dx/dist,ny=dy/dist,overlap=28-dist;
   a.x-=nx*overlap*.505;a.y-=ny*overlap*.505;b.x+=nx*overlap*.505;b.y+=ny*overlap*.505;
   const rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
   if(rel<0){const impulse=-rel*.59;a.vx-=impulse*nx;a.vy-=impulse*ny;b.vx+=impulse*nx;b.vy+=impulse*ny;
    const tangent=(b.vx-a.vx)*-ny+(b.vy-a.vy)*nx,friction=Math.max(-impulse*.18,Math.min(impulse*.18,tangent*.12));
    a.vx-=ny*friction;a.vy+=nx*friction;b.vx+=ny*friction;b.vy-=nx*friction;
   }
  }a.y=Math.min(a.y,800);a.x=Math.max(174,Math.min(1746,a.x));
 }
 if(step%2===0){const row=[];for(const b of bodies){row.push(Math.round(b.x*100)/100,Math.round(b.y*100)/100);floorPenetration=Math.max(floorPenetration,b.y+14-814);}frames.push(row);}
}
fs.mkdirSync(new URL('out/',base),{recursive:true});
const result={count:N,radius,rate,duration,birth,frames,impacts:impacts.filter((e,i,arr)=>i===0||e.time-arr[i-1].time>.006),stats:{seed:85177,dt,gravity:1100,restitution:.27,solverPasses:10,maxFloorPenetration:floorPenetration}};
fs.writeFileSync(new URL('out/physics.json',base),JSON.stringify(result));console.log(`Baked ${N} circles, ${frames.length} samples, floor penetration ${floorPenetration}px.`);
