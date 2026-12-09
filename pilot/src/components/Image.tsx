import React from 'react';
import manifest from '../data/assets.json';
type Asset={src:string;width:number;height:number;variants:{width:number;src:string}[]};
export function asset(name:string):Asset {const a=manifest[name as keyof typeof manifest];if(!a)throw new Error('Missing asset: '+name);return a;}
export function Image({src,alt,loading='lazy',sizes='(max-width:760px) 94vw, 85vw'}:{src:Asset;alt:string;loading?:'eager'|'lazy';sizes?:string;width?:number;widths?:number[];format?:string}) {return <img src={src.variants.at(-1)?.src||src.src} srcSet={src.variants.map(v=>`${v.src} ${v.width}w`).join(', ')} sizes={sizes} width={src.width} height={src.height} alt={alt} loading={loading} decoding="async"/>;}
