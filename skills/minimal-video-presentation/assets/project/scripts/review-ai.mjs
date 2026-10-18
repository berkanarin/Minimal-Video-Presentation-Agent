import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';import puppeteer from 'puppeteer-core';
const root=path.resolve(fileURLToPath(new URL('../',import.meta.url))),out=path.join(root,'examples/ai-scale/out/review');fs.mkdirSync(out,{recursive:true});
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if((p!==root&&!p.startsWith(root+path.sep))||!fs.existsSync(p)||fs.statSync(p).isDirectory()){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',({'.mjs':'text/javascript','.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.ttf':'font/ttf'})[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));let browser;
try{
 browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-gpu','--force-device-scale-factor=1']});
 const page=await browser.newPage(),errors=[];await page.setViewport({width:1920,height:1080});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/engine/player.html?project=examples/ai-scale&render=1`);await page.waitForFunction('window.__ready || window.__error');assert.equal(await page.evaluate(()=>window.__error),undefined);
 const grab=(t,S=1)=>page.evaluate((t,S)=>{window.renderFrame(Math.round(t*60),S);return document.getElementById('c').toDataURL();},t,S);
 const times=[0,.5,1.4,2.5,3.4,3.8,4,4.4,5.4,6.5,8.3,8.8,9,9.6,10.8,12,13.6,14,14.4,15.3,16.6,18,19.6,20,20.5,21.5,23,25.5,25.9,26,26.7,28.2,30,32.9],records=[];
 for(const time of times){const png=await grab(time),s=await page.evaluate(()=>window.__review);fs.writeFileSync(path.join(out,`${time.toFixed(2)}s.png`),Buffer.from(png.split(',')[1],'base64'));
  for(const b of s.boxes)assert.ok(b.x>=64&&b.x+b.w<=1856&&b.y>=48&&b.y+b.h<=1040,`Text bounds at ${time}: ${b.text}: ${JSON.stringify(b)}`);
  assert.ok(Math.abs(s.barAfter-1600*3.8/540)<1e-10);for(const n of s.counters||[]){if(n.settled)assert.ok(Math.abs(n.value-n.final)<.051,`Counter did not settle: ${n.id}`);} records.push({time,act:s.act,counters:s.counters,completeText:s.boxes.map(b=>b.text)});
 }
 for(const t of [2,6,11.5,17.5,23,30])for(const sub of [1,4]){const a=await grab(t,sub);await grab(32,sub);await grab(.2,sub);assert.equal(await grab(t,sub),a);}
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'review.json'),JSON.stringify({frames:times.length,seekChecks:12,consoleErrors:errors,records},null,2));console.log(`${times.length} frames, 12 seek checks, source scale and text bounds passed.`);
}finally{if(browser)await browser.close();server.close();}
