import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import puppeteer from 'puppeteer-core';
import {validateData} from '../lib/data.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),out=path.join(root,'examples/presentation/out/smoke');fs.mkdirSync(out,{recursive:true});
const chrome=process.env.CHROME_PATH||[process.env.PROGRAMFILES+'/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>fs.existsSync(p));
if(!chrome)throw Error('Set CHROME_PATH to a Chrome/Chromium/Edge executable.');
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));
 if(!file.startsWith(root)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);res.end();return;}
 const ext=path.extname(file);res.setHeader('Content-Type',({'.js':'text/javascript','.mjs':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.ttf':'font/ttf'})[ext]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
let browser;
try{
 browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-gpu','--force-device-scale-factor=1',...(process.getuid?.()===0?['--no-sandbox']:[])]});
 const original=JSON.parse(fs.readFileSync(path.join(root,'examples/presentation/data.json'),'utf8'));
 const cases=[original,...[[1,0],[23,34,27,18],[0,12,24,16,27,19],[599,1],[0,1,0,0,0,0]].map(values=>({...original,categories:values.map((value,i)=>({id:'group-'+i,label:i===0?'Araştırma ve geliştirme süreci':'Çalışma alanı '+(i+1),value}))}))];
 const report=[];
 for(let n=0;n<cases.length;n++){
  const model=validateData(cases[n]),page=await browser.newPage(),errors=[];await page.setViewport({width:1920,height:1080});
  page.on('pageerror',e=>errors.push(e.message));await page.setRequestInterception(true);
  page.on('request',req=>req.url().endsWith('/model.js')?req.respond({status:200,contentType:'text/javascript',body:'export const MODEL = '+JSON.stringify(model)+';'}):req.continue());
  await page.goto(`http://127.0.0.1:${server.address().port}/engine/player.html?project=examples/presentation&render=1`);
  await page.waitForFunction('window.__ready || window.__error');assert.equal(await page.evaluate(()=>window.__error),undefined);
  const grab=async(f,s=1)=>page.evaluate((f,s)=>{window.renderFrame(f,s);return document.getElementById('c').toDataURL();},f,s);
  for(const sub of [1,4]){const a=await grab(420,sub);await grab(1080,sub);assert.equal(await grab(420,sub),a,`seek mismatch case ${n}, sub ${sub}`);}
  for(const t of [2,7,12,18]){const data=await grab(t*60);fs.writeFileSync(path.join(out,`case-${n}-${t}s.png`),Buffer.from(data.split(',')[1],'base64'));}
  const geometry=await page.evaluate(async(total)=>{const {poseAt}=await import('/examples/presentation/scene.js');return [2,7,12].map(t=>Array.from({length:total},(_,i)=>poseAt(t,i)));},model.total);
  for(const poses of geometry)for(const p of poses){assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.r));assert.ok(p.x-p.r>=0&&p.x+p.r<=1920&&p.y-p.r>=0&&p.y+p.r<=1080);assert.ok(p.alpha>=0&&p.alpha<=1);}
  assert.deepEqual(errors,[]);report.push({categories:model.categories.length,total:model.total,seekSubframes:[1,4],frames:[2,7,12,18],geometry:'finite and in bounds'});await page.close();
 }
 fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));console.log(`Browser smoke passed: ${cases.length} datasets, seek consistency, bounded poses and 24 review frames.`);
}finally{if(browser)await browser.close();server.close();}
