import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const contract=JSON.parse(await readFile('governance/responsive-contract.json','utf8'));
const paths=['/','/en/','/experience/','/en/experience/','/design-system/','/en/design-system/',...['','/en'].flatMap(p=>['carnival','disney','buildinglink','brainshark','yuxi-global','comcast','apex'].map(s=>p+'/work/'+s+'/'))];
const base='http://127.0.0.1:8766';
const server=spawn(process.execPath,['scripts/serve.mjs','8766'],{stdio:'ignore'});
let browser;
const results=[], failures=[];
try {
 for(let count=0;count<40;count++){try{if((await fetch(base)).ok)break;}catch{} await new Promise(r=>setTimeout(r,150));}
 browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_EXECUTABLE_PATH,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']}: {})});
 const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
 // Fonts are a network-dependent aesthetic, not a gate dependency. Also validate locally with loaded fonts in manual device review.
 if(!process.env.USE_REMOTE_FONTS)await context.route('https://fonts.googleapis.com/**',r=>r.abort());
 const page=await context.newPage();
 const jsErrors=[];page.on('pageerror',e=>jsErrors.push(e.message));
 for(const route of paths){
  for(const {width,height} of contract.viewports){
   await page.setViewportSize({width,height});
   const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});
   await page.evaluate(()=>document.fonts.ready);
   const state=await page.evaluate(()=>{
    const visible=e=>!e.closest('[hidden],[inert],[aria-hidden=true],dialog:not([open])')&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
    const headings=[...document.querySelectorAll('.case-heading h1,.case-stage h2,.case-context h2,.case-outcome h2,.project-card h3')].filter(visible);
    const media=[...document.querySelectorAll('.case-page img,.project-card img')].filter(visible);
    const overlap=[];
    for(const h of headings)for(const im of media){const a=h.getBoundingClientRect(),b=im.getBoundingClientRect();if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)overlap.push({title:h.textContent,image:im.alt});}
    const textOverflow=[...document.querySelectorAll('h1,h2,h3,.case-facts,.stage-heading,.project-copy')].filter(visible).filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent.slice(0,100));
    const broken=[...document.images].filter(i=>i.currentSrc&&i.complete&&!i.naturalWidth).map(i=>i.currentSrc);
    return {rootOverflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,overlap,textOverflow,broken,visibleHeading:!!document.querySelector('h1'),isFullpage:document.documentElement.classList.contains('fullpage-home'),visibleCards:[...document.querySelectorAll('.project-card')].filter(visible).length};
   });
   const errors=[];
   if(!response?.ok())errors.push('HTTP '+response?.status());
   if(state.rootOverflow>1||state.overlap.length||state.textOverflow.length||state.broken.length||!state.visibleHeading)errors.push('geometry/content');
   if((route==='/'||route==='/en/')&&(width<768||height<600)&&(state.isFullpage||state.visibleCards!==7))errors.push('mobile work must be native scroll and expose seven cards');
   results.push({route,width,height,errors,...state});
   if(errors.length){failures.push({route,width,height,errors,state});await mkdir('test-results',{recursive:true});await page.screenshot({path:'test-results/'+(route.replaceAll('/','-')||'home')+width+'x'+height+'.png'});}
  }
 }
 // Real mobile interaction: sticky anchor and fit-first artifact, zoom, escape, next case.
 await page.setViewportSize({width:390,height:844});
 for(const lang of ['','/en']){
  await page.goto(base+lang+'/work/disney/',{waitUntil:'domcontentloaded'});
  await page.locator('[data-stage-link="stage-2"]').click();
  await page.waitForTimeout(150);
  const anchor=await page.evaluate(()=>({nav:document.querySelector('.case-navigation').getBoundingClientRect().bottom,heading:document.querySelector('#stage-2 h2').getBoundingClientRect().top}));
  assert.ok(anchor.heading>=anchor.nav-2, 'stage title must not be obscured by sticky navigation');
  await page.locator('.artifact-open').first().click();
  await page.locator('.image-dialog[open]').waitFor();
  await page.locator('#image-full').evaluate(img=>img.decode());
  const fit=await page.locator('#image-full').evaluate(img=>({width:img.getBoundingClientRect().width,container:img.parentElement.clientWidth}));
  assert.ok(fit.width<=fit.container+1,'image viewer must fit initial viewport');
  await page.locator('.image-zoom').click();
  assert.ok(await page.locator('.image-dialog-content').evaluate(e=>e.scrollWidth>e.clientWidth),'explicit zoom enables local pan');
  await page.locator('.image-close').click();
  assert.equal(await page.locator('.image-dialog[open]').count(),0);
  await page.locator('.next-project').click();
  assert.ok(page.url().includes('/work/buildinglink/'));
 }
 await page.goto(base+'/',{waitUntil:'domcontentloaded'});await page.locator('.menu-toggle').click();await page.locator('#site-menu[open]').waitFor();await page.locator('.menu-close').click();
 await page.locator('.work-index a').last().click();await page.locator('#project-apex .text-link').click();assert.ok(page.url().endsWith('/work/apex/'));
 await page.goto(base+'/experience/');await page.locator('[data-stage="2"]').click();assert.ok(await page.locator('[data-chapter="2"]').isVisible());
 await page.goto(base+'/design-system/');await page.locator('#demo-toggle').click();assert.equal(await page.locator('#demo-toggle').getAttribute('aria-pressed'),'true');
 for(const [old,next] of [['/Carnival_Case_Study.html/','/work/carnival/'],['/work/disney-design-system/','/work/disney/'],['/revision-flujos/','/#work']]){await page.goto(base+old);await page.waitForURL(base+next);}
 if(jsErrors.length)failures.push({jsErrors});
} catch(e){failures.push({error:e.stack});}
finally {await mkdir('test-results',{recursive:true});await writeFile('test-results/responsive.json',JSON.stringify({tested:results.length,failures,results},null,2));await browser?.close();server.kill();}
console.log('Responsive matrix:',results.length,'checks; failures:',failures.length);if(failures.length){console.error(JSON.stringify(failures.slice(0,8),null,2));process.exitCode=1;}
