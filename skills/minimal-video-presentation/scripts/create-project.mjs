import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const target=process.argv[2];if(!target)throw Error('Usage: node create-project.mjs <new-directory>');
const dest=path.resolve(target);if(fs.existsSync(dest))throw Error('Destination already exists. Choose a new directory.');
const source=fileURLToPath(new URL('../assets/project/',import.meta.url));
try{fs.cpSync(source,dest,{recursive:true,filter:p=>!['node_modules','out'].includes(path.basename(p))});}catch(e){throw Error(`Project copy failed: ${e.message}`);}
console.log(`Created ${dest}\nNext: cd into it, then pnpm install, pnpm build, pnpm preview.`);
