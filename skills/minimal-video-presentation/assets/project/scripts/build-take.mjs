import fs from 'node:fs';import {validateData} from '../examples/continuous-take/model.js';
const d=validateData(JSON.parse(fs.readFileSync(new URL('../examples/continuous-take/data.json',import.meta.url),'utf8')));
console.log(`Validated ${d.groups.length} groups; ${d.total} records, one dot each.`);
