import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';import puppeteer from 'puppeteer-core';
import {ACTS,LEAD,TAIL,BEAT,DURATION} from '../examples/continuous-take/timeline.js';
const root=path.resolve(fileURLToPath(new URL('../',import.meta.url))),out=path.join(root,'examples/continuous-take/out/review');fs.mkdirSync(out,{recursive:true});
const types={'.mjs':'text/javascript','.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.ttf':'font/ttf'};
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if((p!==root&&!p.startsWith(root+path.sep))||!fs.existsSync(p)||fs.statSync(p).isDirectory()){res.writeHead(404);res.end();return;}res.setHeader('Content-Type',types[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));let browser;
try{
 browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-gpu','--no-sandbox','--force-device-scale-factor=1']});
 const page=await browser.newPage(),errors=[];await page.setViewport({width:1920,height:1080});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:${server.address().port}/engine/player.html?project=examples/continuous-take&render=1`);await page.waitForFunction('window.__ready || window.__error');assert.equal(await page.evaluate(()=>window.__error),undefined);
 const grab=(t,S=1)=>page.evaluate((t,S)=>{window.renderFrame(Math.round(t*60),S);return document.getElementById('c').toDataURL();},t,S);
 // Before, inside and after each seam, plus the complete reading hold of each act.
 const times=[...new Set(ACTS.slice(1).flatMap(a=>[a.from-LEAD-.05,a.from,a.from+TAIL,a.from+a.settle*BEAT+.2]).concat([.5,2,DURATION-.1]).map(t=>+t.toFixed(3)))].sort((a,b)=>a-b),records=[];
 for(const time of times){const png=await grab(time),s=await page.evaluate(()=>window.__review);fs.writeFileSync(path.join(out,`${time.toFixed(2)}s.png`),Buffer.from(png.split(',')[1],'base64'));
  for(const b of s.boxes)assert.ok(b.x>=64&&b.x+b.w<=1856&&b.y>=48&&b.y+b.h<=1040,`Text bounds at ${time}: ${JSON.stringify(b)}`);
  records.push({time,act:s.act,dots:s.dots,completeText:s.boxes.map(b=>b.text)});}
 for(const t of [2,5.2,8.9,11.4,16,21,25])for(const sub of [1,4]){const a=await grab(t,sub);await grab(26,sub);await grab(.2,sub);assert.equal(await grab(t,sub),a);}
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'review.json'),JSON.stringify({frames:times.length,seekChecks:14,consoleErrors:errors,records},null,2));console.log(`${times.length} frames, 14 seek checks and text bounds passed.`);
}finally{if(browser)await browser.close();server.close();}
