import * as React from 'react';
import { readdir, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
type Asset = {name:string;src:string;width:number;height:number};
const assets = new Map<string,Asset>();
const requests = new Map<string, Set<number>>();
const source = path.resolve('src/assets/projects');
export async function loadAssets() {
  for(const name of await readdir(source)) {
    if(!/\.(png|jpe?g)$/i.test(name)) continue;
    const {width,height}=await sharp(path.join(source,name)).metadata();
    if (!width || !height) throw new Error('Missing dimensions: '+name);
    assets.set(name,{name,src:'/media/projects/'+encodeURIComponent(name),width,height});
  }
}
export function asset(name:string):Asset {
  const a=assets.get(name);
  if(!a) throw new Error('Missing project asset: '+name);
  return a;
}
const variant=(a:Asset,w:number)=>'/media/projects/'+encodeURIComponent(a.name)+'-'+w+'.webp';
type ImageProps={src:Asset;alt:string;widths?:number[];width?:number;sizes?:string;format?:string;loading?:'eager'|'lazy';decoding?:'async'|'auto'|'sync'};
export function Image({src:a,alt,widths,width,sizes,loading='lazy',decoding='async'}:ImageProps) {
  const candidates=[...new Set((widths||[width||a.width]).map(w=>Math.min(a.width,w)))].sort((a,b)=>a-b);
  const biggest=candidates.at(-1)!;
  const set=requests.get(a.name)||new Set<number>();candidates.forEach(w=>set.add(w));requests.set(a.name,set);
  const displayWidth=width?Math.min(width,a.width):a.width;
  return <img src={variant(a,biggest)} srcSet={candidates.length>1?candidates.map(w=>variant(a,w)+' '+w+'w').join(', '):undefined}
    sizes={candidates.length>1?sizes:undefined} width={displayWidth} height={Math.round(displayWidth*a.height/a.width)} alt={alt}
    loading={loading} decoding={decoding}/>;
}
export async function writeAssets(out:string) {
  const dest=path.join(out,'media/projects');await mkdir(dest,{recursive:true});
  for (const [name, widths] of requests) {
    await copyFile(path.join(source,name),path.join(dest,name));
    for(const w of widths) await sharp(path.join(source,name)).resize({width:w,withoutEnlargement:true}).webp({quality:82}).toFile(path.join(dest,name+'-'+w+'.webp'));
  }
  console.log('Generated responsive media for',requests.size,'original assets');
}
