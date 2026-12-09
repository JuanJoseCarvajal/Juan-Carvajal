import React from 'react';
import certifications from '../data/certifications.json';
export default function Certifications({es}:{es:boolean}){

return <>

<div className="cert-carousel" role="region" aria-roledescription="carousel" aria-label={es?'Certificaciones':'Certifications'}>
  <div className="slider-controls"><span id="cert-position" aria-live="polite">01 / {certifications.length}</span><div><button type="button" data-cert-prev aria-label={es?'Certificación anterior':'Previous certification'}>←</button><button type="button" data-cert-next aria-label={es?'Siguiente certificación':'Next certification'}>→</button></div></div>
  <div className="cert-window"><div className="cert-track">{certifications.map((cert,i)=><article key={cert.title} className="cert-card" aria-label={(i+1)+' / '+certifications.length}>
    <div className="cert-mark" aria-hidden="true">{String(i+1).padStart(2,'0')}<span>∴</span></div>
    <div><span className="eyebrow copper">{cert.issuer}</span><h3>{cert.title}</h3><p>{es?cert.focusEs:cert.focusEn}</p><div className="cert-date">{es?cert.dateEs:cert.dateEn}</div>{cert.noteEs&&<small>{es?cert.noteEs:cert.noteEn}</small>}</div>
  </article>)}</div></div>
  <div className="cert-dots" aria-label={es?'Elegir certificación':'Choose certification'}>{certifications.map((cert,i)=><button key={cert.title} type="button" data-cert-index={i} aria-label={cert.title}><span>{String(i+1).padStart(2,'0')}</span></button>)}</div>
</div>


</>;
}
