import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {resolve} from 'node:path';
const sharp=createRequire(resolve(process.env.ASSET_RUNTIME||'../package.json'))('sharp');
const process=JSON.parse(readFileSync('src/data/process.json','utf8'));
const covers=[...readFileSync('src/data/projects.ts','utf8').matchAll(/cover['"]?:\s*['"]([^'"]+)/g)].map(m=>m[1]);
const files=new Set([...covers,...Object.values(process).flatMap(p=>[...p.stages.flatMap(s=>s.files.map(f=>f[0])),...p.archive])]);
const manifest={};mkdirSync('public/images',{recursive:true});
for(const file of files){const source=file.startsWith('advarra-')?'source-assets/advarra/'+file.replace('advarra-',''):'../src/assets/projects/'+file;const meta=await sharp(source).metadata();const stem=file.replace(/[^a-zA-Z0-9.-]/g,'_');const full=`images/${stem}-full.webp`;await sharp(source).webp({quality:90}).toFile('public/'+full);const variants=[];for(const w of [...new Set([480,960,1440].map(w=>Math.min(w,meta.width)))]){const name=`images/${stem}-${w}.webp`;await sharp(source).resize({width:w}).webp({quality:85}).toFile('public/'+name);variants.push({width:w,src:'/piloto-react/'+name});}manifest[file]={width:meta.width,height:meta.height,src:'/piloto-react/'+full,variants};}
writeFileSync('src/data/assets.json',JSON.stringify(manifest));console.log(`Prepared ${files.size} original assets with responsive variants.`);
