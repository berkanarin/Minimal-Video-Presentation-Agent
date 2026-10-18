import fs from 'node:fs';
const {recipes}=JSON.parse(fs.readFileSync(new URL('../references/catalog.json',import.meta.url),'utf8'));
const args=process.argv.slice(2),get=k=>{const i=args.indexOf(k);if(i<0)return '';if(!args[i+1]||args[i+1].startsWith('--'))throw Error(`Missing value for ${k}`);return args[i+1];};
if(args.some((a,i)=>i%2===0&&!['--family','--query','--id'].includes(a)))throw Error('Use --family, --query or --id.');
const family=get('--family'),query=get('--query').toLocaleLowerCase('tr'),id=get('--id');
const found=recipes.filter(r=>(!family||r.family===family)&&(!id||r.id===id)&&(!query||JSON.stringify(r).toLocaleLowerCase('tr').includes(query)));
if(!found.length){console.error('No matching recipe.');process.exitCode=1;}
else if(id)console.log(fs.readFileSync(new URL('../'+found[0].reference,import.meta.url),'utf8'));
else console.log(found.map(r=>`${r.id} | ${r.family} | ${r.title}\n  ${r.dataFit}\n  ${r.reference}`).join('\n'));
