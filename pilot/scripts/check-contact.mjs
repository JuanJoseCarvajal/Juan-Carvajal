// Execute the actual contact script against a minimal document adapter; never launches mail.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
for(const lang of ['es','en']){
 const html=readFileSync(`dist/${lang==='en'?'en/':''}index.html`,'utf8');
 const config=html.match(/<script id="contact-config" type="application\/json">([\s\S]*?)<\/script>/)[1];
 const fields={name:'Portfolio QA',email:'qa@example.test',service:'2',message:'Design system review & accessible frontend.'};
 const elements=new Map();
 function element(id){if(!elements.has(id))elements.set(id,{id,hidden:true,textContent:id==='contact-config'?config:'',events:{},addEventListener(type,fn){this.events[type]=fn},focus(){this.focused=true},reportValidity(){return true}});return elements.get(id);}
 const location={href:''};let copied='';
 runInNewContext(readFileSync('public/contact.js','utf8'),{document:{getElementById:element,querySelectorAll:()=>[]},window:{location},FormData:class{get(key){return fields[key]}},navigator:{clipboard:{async writeText(text){copied=text}}},URL,Blob,setTimeout,encodeURIComponent});
 let prevented=false;element('contact-form').events.submit({preventDefault(){prevented=true}});
 assert(prevented);assert.equal(element('brief-result').hidden,false);assert.equal(element('brief-result').focused,true);
 const email=new URL(location.href);assert.equal(email.protocol,'mailto:');assert.equal(email.pathname,'hello@juancarvajal.site');
 const text=email.searchParams.get('body');assert(text.includes(fields.message));assert(text.includes(fields.email));
 assert(email.searchParams.get('subject').includes(JSON.parse(config).services[2].name));
 await element('copy-brief').events.click();assert.equal(copied,text);
 console.log(`PASS ${lang}: prepared brief, focus, encoded email recipient/subject/body, copy action. No email sent.`);
}
