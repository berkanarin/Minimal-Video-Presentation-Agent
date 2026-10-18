import fs from 'node:fs/promises';
import {validateData} from '../lib/data.mjs';
const base=new URL('../examples/presentation/',import.meta.url);
const input=JSON.parse((await fs.readFile(new URL('data.json',base),'utf8')).replace(/^\uFEFF/,''));
const model=validateData(input);
await fs.writeFile(new URL('model.js',base),'export const MODEL = '+JSON.stringify(model,null,2)+';\n');
console.log(`Built ${model.total} dots across ${model.categories.length} categories.`);
