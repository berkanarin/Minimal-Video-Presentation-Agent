import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const skill=path.join(root,'skills/minimal-video-presentation');
const {recipes,recipeCount}=JSON.parse(fs.readFileSync(path.join(skill,'references/catalog.json'),'utf8'));
assert.equal(recipes.length,recipeCount);assert.equal(new Set(recipes.map(r=>r.id)).size,recipeCount);
for(const r of recipes){assert.ok(fs.existsSync(path.join(skill,r.reference)),r.id);for(const key of ['entry','read','exit','risk','dataFit','variants'])assert.ok(r[key]?.length>10,`${r.id}: ${key}`);}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>['.git','node_modules','out','.test-output'].includes(e.name)?[]:e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
for(const file of walk(root)){
 if(!/\.(md|json|yaml|mjs|js|html|css)$/.test(file))continue;
 const source=fs.readFileSync(file,'utf8');
 if(/\.(md|css|html|js|mjs)$/.test(file)){
  assert.ok(!new RegExp('#'+'000000\\b','i').test(source),`Disallowed ink in ${file}`);
  assert.ok(!/font-family\s*:[^;}]*\bInter\b/i.test(source),`Disallowed font in ${file}`);
 }
 if(file.endsWith('.md'))for(const match of source.matchAll(/\]\(([^)]+)\)/g)){
  const href=match[1];if(/^(https?:|#|mailto:)/.test(href))continue;
  assert.ok(fs.existsSync(path.resolve(path.dirname(file),href.split('#')[0])),`Broken link: ${file} -> ${href}`);
 }
}
const r=spawnSync(process.execPath,['scripts/check.mjs'],{cwd:path.join(skill,'assets/project'),encoding:'utf8'});assert.equal(r.status,0,r.stderr);
console.log(`${recipeCount} recipes, local links, package boundaries and JavaScript syntax verified.`);
