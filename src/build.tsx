import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Home from './components/Home';
import CaseStudy from './components/CaseStudy';
import DesignSystem from './components/DesignSystem';
import ExperienceStage from './components/ExperienceStage';
import Layout from './layouts/Layout';
import { projects } from './data/projects';
import { loadAssets, writeAssets } from './lib/media';
const out=path.resolve('dist');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
await cp('public',out,{recursive:true});
await loadAssets();
async function writeRoute(route:string, element:React.ReactElement) {
 const target=path.join(out,route.replace(/^\//,''),'index.html');await mkdir(path.dirname(target),{recursive:true});
 const html=renderToStaticMarkup(element);
 await writeFile(target,(/^<!doctype/i.test(html)?'':'<!doctype html>')+html);
}
for(const lang of ['es','en'] as const){
 const prefix=lang==='es'?'':'/en';
 await writeRoute(prefix+'/',<Home lang={lang}/>);
 await writeRoute(prefix+'/design-system/',<DesignSystem lang={lang}/>);
 await writeRoute(prefix+'/experience/',<Layout lang={lang} designSystem title={lang==='es'?'Juan Carvajal — Experiencia interactiva':'Juan Carvajal — Interactive experience'} alternate={lang==='es'?'/en/experience/':'/experience/'}><ExperienceStage lang={lang}/></Layout>);
 for(const [index,project] of projects.entries()) await writeRoute(prefix+'/work/'+project.slug+'/',<CaseStudy index={index} lang={lang}/>);
}
const redirects:Record<string,string>={
 '/Carnival_Case_Study.html':'/work/carnival/','/Disney_Case_Study.html':'/work/disney/','/BuildingLink_Case_Study.html':'/work/buildinglink/','/BrainShark-Case-Study.html':'/work/brainshark/','/Yuxi_Case_Study.html':'/work/yuxi-global/','/Comcast_Case_Study.html':'/work/comcast/','/Apex_Case_Study.html':'/work/apex/',
 '/work/carnival-order-management':'/work/carnival/','/work/disney-design-system':'/work/disney/','/work/buildinglink-property-management':'/work/buildinglink/','/work/brainshark-sales-training':'/work/brainshark/','/work/yuxi-digital-transformation':'/work/yuxi-global/','/work/comcast-diagnosis-asset-management':'/work/comcast/','/work/apex-game-changers':'/work/apex/','/revision-flujos/':'/#work'
};
for(const [route,destination] of Object.entries(redirects)){
 const to=path.join(out,route.replace(/^\//,''), 'index.html');
 await mkdir(path.dirname(to),{recursive:true});
 await writeFile(to,'<!doctype html><html><head><meta charset="utf-8"><title>Redirecting</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url='+destination+'"><link rel="canonical" href="https://juancarvajal.site'+destination+'"></head><body><a href="'+destination+'">Continue / Continuar</a></body></html>');
}
await writeAssets(out);
console.log('Built 20 bilingual pages + 15 legacy redirects.');
