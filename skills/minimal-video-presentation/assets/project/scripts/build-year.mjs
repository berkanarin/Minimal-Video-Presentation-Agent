import fs from 'node:fs';import {validateData} from '../examples/shared-year/model.js';
const d=validateData(JSON.parse(fs.readFileSync(new URL('../examples/shared-year/data.json',import.meta.url),'utf8')));
console.log(`Validated: ${d.hands.parts.length} parts add up to ${d.hands.value}.`);
