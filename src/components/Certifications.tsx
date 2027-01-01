import * as React from 'react';
import certifications from '../data/certifications.json';

export default function Certifications(props: { es: boolean }) {
const {es}=props;
return (
<>
<div className="cert-carousel" role="region" aria-roledescription="carousel" aria-label={es?'Certificaciones':'Certifications'}>
  <div className="slider-controls"><span id="cert-position" aria-live="polite">01 / {certifications.length}</span><div><button type="button" data-cert-prev aria-label={es?'Certificación anterior':'Previous certification'}>←</button><button type="button" data-cert-next aria-label={es?'Siguiente certificación':'Next certification'}>→</button></div></div>
  <div className="cert-window"><div className="cert-track">{certifications.map((cert,i)=><article key={i} className="cert-card" aria-label={(i+1)+' / '+certifications.length}>
    <div className="cert-mark" aria-hidden="true">{String(i+1).padStart(2,'0')}<span>∴</span></div>
    <div><span className="eyebrow copper">{cert.issuer}</span><h3>{cert.title}</h3><p>{es?cert.focusEs:cert.focusEn}</p><div className="cert-date">{es?cert.dateEs:cert.dateEn}</div>{cert.noteEs&&<small>{es?cert.noteEs:cert.noteEn}</small>}</div>
  </article>)}</div></div>
  <div className="cert-dots" aria-label={es?'Elegir certificación':'Choose certification'}>{certifications.map((cert,i)=><button key={i} type="button" data-cert-index={i} aria-label={cert.title}><span>{String(i+1).padStart(2,'0')}</span></button>)}</div>
</div>
<script dangerouslySetInnerHTML={{__html:"\n(() => {\nconst root=document.querySelector('.cert-carousel');if(!root)return;\nconst track=root.querySelector('.cert-track'),cards=[...root.querySelectorAll('.cert-card')];let index=0,start=null;\nconst go=i=>{index=Math.max(0,Math.min(cards.length-1,i));root.dataset.index=index;root.dataset.count=cards.length;track.style.transform=`translateX(${-index*100}%)`;cards.forEach((c,j)=>{c.inert=j!==index;c.setAttribute('aria-hidden',String(j!==index));});root.querySelector('#cert-position').textContent=String(index+1).padStart(2,'0')+' / '+cards.length;root.querySelector('[data-cert-prev]').disabled=index===0;root.querySelector('[data-cert-next]').disabled=index===cards.length-1;root.querySelectorAll('[data-cert-index]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));};\nroot.querySelector('[data-cert-prev]').onclick=()=>go(index-1);root.querySelector('[data-cert-next]').onclick=()=>go(index+1);root.querySelectorAll('[data-cert-index]').forEach(b=>b.onclick=()=>go(Number(b.dataset.certIndex)));\nroot.addEventListener('cert-step',e=>go(index+e.detail));\nroot.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();go(index+(e.key==='ArrowRight'?1:-1));}});\nroot.addEventListener('touchstart',e=>start={x:e.touches[0].clientX,y:e.touches[0].clientY},{passive:true});root.addEventListener('touchend',e=>{if(!start)return;const dx=start.x-e.changedTouches[0].clientX,dy=start.y-e.changedTouches[0].clientY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(index+(dx>0?1:-1));start=null;},{passive:true});go(0);\n})();\n"}}/>
</>
);
}
