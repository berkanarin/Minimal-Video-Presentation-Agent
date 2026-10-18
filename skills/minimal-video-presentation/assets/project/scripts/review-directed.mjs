import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';import puppeteer from 'puppeteer-core';
import {ACTS,CONTACT} from '../examples/second-life-directed/timeline.js';
const root=fileURLToPath(new URL('../',import.meta.url)),out=path.join(root,'examples/second-life-directed/out/review');fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!p.startsWith(root)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',({'.mjs':'text/javascript','.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.ttf':'font/ttf'})[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));let browser;
try{
 const candidates=[process.env.CHROME_PATH,`${process.env.PROGRAMFILES}/Google/Chrome/Application/chrome.exe`,'/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
 const chrome=candidates.find(p=>p&&fs.existsSync(p));if(!chrome)throw Error('Set CHROME_PATH.');
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-gpu','--force-device-scale-factor=1']});const page=await browser.newPage(),errors=[];await page.setViewport({width:1920,height:1080});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/engine/player.html?project=examples/second-life-directed&render=1`);await page.waitForFunction('window.__ready || window.__error');assert.equal(await page.evaluate(()=>window.__error),undefined);
 const grab=(t,S=1)=>page.evaluate((t,S)=>{window.renderFrame(Math.round(t*60),S);return document.getElementById('c').toDataURL();},t,S);
 const times=[0,.8,1.5,2.5,3.2,3.8,4,4.7,6,7.4,8.5,9.2,10.4,11.5,13.2,13.6,14.6,15,15.6,16.6,17.5,18.5,19,19.8,CONTACT,21.15,21.7,22.7,23.5,24.8,25,25.8,27.3,29,31.8],records=[];
 for(const time of times){const png=await grab(time),state=await page.evaluate(()=>window.__review);fs.writeFileSync(path.join(out,`${time.toFixed(3)}s.png`),Buffer.from(png.split(',')[1],'base64'));
  assert.equal(new Set(state.unitIds).size,137);assert.deepEqual(state.categoryCounts,[61,43,33]);
  for(const b of state.boxes)assert.ok(b.x>=64&&b.x+b.w<=1856&&b.y>=48&&b.y+b.h<=1040,`Text bounds at ${time}: ${b.text}`);
  records.push({time,act:state.act,completeText:state.boxes.map(b=>b.text)});
 }
 for(const time of [1.5,6,11.5,17.5,20.5,29])for(const sub of [1,6]){const a=await grab(time,sub);await grab(31,sub);await grab(2,sub);assert.equal(await grab(time,sub),a);}
 const seams=await page.evaluate(async()=>{
  const m=await import('/examples/second-life-directed/scene.js'),{MODEL}=await import('/examples/second-life-directed/model.js'),hero=MODEL.categories[0].value+MODEL.categories[1].value,dt=1/600;
  return[{at:4,left:m.openingAnchor(4),right:m.unitPoseAt(4,hero),before:m.openingAnchor(4-dt),after:m.unitPoseAt(4+dt,hero)},{at:15,left:m.unitPoseAt(15,hero),right:{x:1376,y:584},before:m.unitPoseAt(15-dt,hero),after:{x:1376,y:584}}].map(s=>({time:s.at,positionGap:Math.hypot(s.left.x-s.right.x,s.left.y-s.right.y),velocityGapPerSecond:Math.hypot((s.left.x-s.before.x)/dt-(s.after.x-s.right.x)/dt,(s.left.y-s.before.y)/dt-(s.after.y-s.right.y)/dt)}));
 });
 for(const seam of seams){assert.ok(seam.positionGap<.1);assert.ok(seam.velocityGapPerSecond<30);}
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'review.json'),JSON.stringify({frames:times.length,seekChecks:12,contact:CONTACT,seams,readWindows:ACTS.map(a=>({act:a.id,read:a.read})),consoleErrors:errors,records},null,2));console.log(`${times.length} reviewed frames, 12 seek checks, 2 seam audits, text bounds and identity checks passed.`);
}finally{if(browser)await browser.close();server.close();}
