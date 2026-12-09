import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {render,projects,copy} from '../.ssr/entry-server.js';
const template=readFileSync('dist/index.html','utf8');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
let count=0;
for(const lang of ['es','en'])for(const p of [null,...projects]){
 const route=(lang==='en'?'en/':'')+(p?'work/'+p.slug+'/':'');
 const title=p?p.client+' — '+p.title[lang]+' — Juan Carvajal':copy[lang].title;
 const description=p?p.summary[lang]:copy[lang].description;
 const alternate='/piloto-react/'+(lang==='es'?'en/':'')+(p?'work/'+p.slug+'/':'');
 const html=template.replace('lang="es"',`lang="${lang}"`).replace('<!--meta-->',`<meta name="description" content="${escape(description)}"><link rel="alternate" hreflang="${lang==='es'?'en':'es'}" href="${alternate}">`).replace('<title>Juan Carvajal — Piloto React</title>',`<title>${escape(title)}</title>`).replace('<body>',p?'<body class="dedicated-case">':'<body>').replace('<!--app-->',render(lang,p?.slug));
 mkdirSync('dist/'+route,{recursive:true});writeFileSync('dist/'+route+'index.html',html);count++;
}
console.log(`Prerendered ${count} complete bilingual routes; preview excluded from indexing.`);
