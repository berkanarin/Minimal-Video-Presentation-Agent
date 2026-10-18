import fs from 'node:fs';import {validateData} from '../examples/ai-scale/model.js';
const data=JSON.parse(fs.readFileSync(new URL('../examples/ai-scale/data.json',import.meta.url),'utf8')),m=validateData(data);
console.log(`Validated ${m.models.length} models; ${m.ratio.toFixed(1)}x ratio; ${m.barAfter.toFixed(6)}px comparison rail.`);
