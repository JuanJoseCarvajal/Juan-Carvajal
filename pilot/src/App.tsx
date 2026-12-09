import React,{useEffect} from 'react';
let initialized=false;
function init(home:boolean){if(initialized)return;initialized=true; const names=home?['certifications','fullpage','experience','contact']:['experience'];return names.reduce((ready,name)=>ready.then(()=>new Promise<void>((resolve,reject)=>{const s=document.createElement('script');s.src='/piloto-react/'+name+'.js';s.onload=()=>resolve();s.onerror=()=>reject(new Error('Failed to load '+name));document.body.append(s);})),Promise.resolve());}
import Home from './components/Home';
import CaseStudy from './components/CaseStudy';
import {projects} from './data/projects';
export function App({lang,slug}:{lang:'es'|'en';slug?:string}){useEffect(()=>{void init(!slug);},[slug]);const index=projects.findIndex(p=>p.slug===slug);return slug&&index>=0?<CaseStudy lang={lang} index={index}/>:<Home lang={lang}/>;}
