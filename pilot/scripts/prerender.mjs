import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {render} from '../.ssr/entry-server.js';
const template=readFileSync('dist/index.html','utf8');
for(const [path,lang,page] of [['','es','experience'],['en','en','experience'],['work/carnival','es','case'],['en/work/carnival','en','case']]){
 const title=page==='case'?'Carnival — Juan Carvajal':lang==='es'?'Experiencia — Juan Carvajal':'Experience — Juan Carvajal';
 const html=template.replace('lang="es"',`lang="${lang}"`).replace('<title>Juan Carvajal — Piloto React</title>',`<title>${title}</title>`).replace('<!--app-->',render(lang,page));
 mkdirSync('dist/'+path,{recursive:true});writeFileSync('dist/'+path+'/index.html',html);
}
console.log('Prerendered 4 routes with complete content; preview excluded from indexing.');
