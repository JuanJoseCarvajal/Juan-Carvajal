import * as React from 'react';
import Layout from '../layouts/Layout';
import ProjectVisual from './ProjectVisual';
import {copy,type Locale} from '../data/i18n';
import {localizedProjects} from '../data/projects';
import processData from '../data/process.json';
import { Image, asset } from '../lib/media';

export default function CaseStudy(props: { index: number; lang?: Locale }) {
const {index,lang='es'}=props as {index:number;lang:Locale};
const es=lang==='es';const t=copy[lang];const base=es?'':'/en';const projects=localizedProjects(lang);const project=projects[index];const next=projects[(index+1)%projects.length];
const process=processData[project.slug as keyof typeof processData];
return (
<>
<Layout dedicated lang={lang} title={project.client+' — '+project.title+' — Juan Carvajal'} description={project.shortDescription} alternate={(es?'/en':'')+'/work/'+project.slug+'/'}>
  <nav className="case-navigation" aria-label={es?'Etapas del caso':'Case stages'}><a className="context-home" href={base+'/'}>← {es?'Volver al inicio':'Back to home'}</a><div className="context-stages" data-ark-scroll-region="">{process.stages.map((stage,i)=><a key={i} href={'#stage-'+(i+1)} data-stage-link={'stage-'+(i+1)}><span>0{i+1}</span>{stage[lang]}</a>)}<a href="#impact">{t.impact} ↗</a></div></nav>
<article className="case-page">
  <header className="case-heading wrap" data-ark-flow="stack" data-ark-reflow="">
    <div className="section-kicker"><span>{project.client}</span><span>0{index+1} / 07</span></div>
    <span className="eyebrow copper">{project.category}</span><h1 data-reveal>{project.title}</h1><p className="lead">{project.shortDescription}</p>
    <div className="case-facts" data-ark-reflow=""><div><span>{es?'CONTRIBUCIÓN':'CONTRIBUTION'}</span><strong>{project.role}</strong></div><div><span>{es?'ENFOQUE':'FOCUS'}</span><strong>{project.category}</strong></div><div><span>{es?'RESULTADO DOCUMENTADO':'DOCUMENTED OUTCOME'}</span><strong>{project.outcome}</strong></div></div>
    <ProjectVisual index={index} image={project.cover} alt={project.title} eager/>
  </header>
  <div className="case-context wrap"><div><span className="eyebrow copper">{es?'EL PUNTO DE PARTIDA':'THE STARTING POINT'}</span><h2>{es?'Hacer visible':'Make the problem'}<br/><em>{es?'el problema.':'visible.'}</em></h2></div><div><p className="lead">{project.context}</p><h3>{t.challenge}</h3><p>{project.challenge}</p><h3>{es?'La dirección de trabajo':'The direction of work'}</h3><p>{project.solution}</p></div></div>
  <div className="case-process wrap">
    <div className="process-intro"><span className="eyebrow">{es?'DEL CONTEXTO A LA ENTREGA':'FROM CONTEXT TO DELIVERY'}</span><p>{es?'Una lectura del proceso a través de sus artefactos originales. Amplía cada pieza para explorar los detalles.':'A reading of the process through its original artifacts. Enlarge each piece to explore the details.'}</p></div>
    {process.stages.map((stage,i)=><section key={i} className="case-stage" id={'stage-'+(i+1)} data-case-stage>
      <div className="stage-heading" data-ark-reflow=""><div className="stage-ordinal" aria-hidden="true">0{i+1}</div><div><h2>{stage[lang]}</h2><p>{es?stage.textEs:stage.textEn}</p></div></div>
      <div className="stage-artifacts" data-ark-flow="stack">{stage.files.map(([file,esAlt,enAlt],j)=><figure key={file} className="artifact">
        <div className="artifact-label"><span>0{i+1}.{j+1} / {es?esAlt:enAlt}</span><span>{es?'ARTEFACTO ORIGINAL':'ORIGINAL ARTIFACT'}</span></div>
        <a href={asset(file).src} className="artifact-open" data-ark-media="" data-lightbox data-caption={es?esAlt:enAlt} aria-label={(es?'Ampliar: ':'Enlarge: ')+(es?esAlt:enAlt)}>
          <Image src={asset(file)} alt={es?esAlt:enAlt} widths={[480,960,1440]} sizes="(max-width:767px) 94vw, 85vw" format="webp" loading="lazy"/><span className="enlarge-mark" aria-hidden="true">↗</span>
        </a><figcaption><span>{es?esAlt:enAlt}</span><span className="artifact-note">{es?'Ver en overlay':'View in overlay'}</span></figcaption>
      </figure>)}</div>
    </section>)}
  </div>
  <section className="case-outcome wrap" id="impact"><div className="section-kicker"><span>{es?'DECISIONES E IMPACTO':'DECISIONS & IMPACT'}</span><span>∴</span></div><div className="outcome-grid"><div><h2>{project.outcome}</h2><p className="lead">{project.impact}</p></div><div className="decision-list">{project.decisions.map((decision,i)=><article key={i}><span>0{i+1}</span><p>{decision}</p></article>)}</div></div></section>
  {process.archive.length>0&&<details className="source-archive wrap"><summary>{es?'Explorar material complementario':'Explore supporting material'} <span>{process.archive.length} {es?'artefactos':'artifacts'} ＋</span></summary><div className="archive-grid">{process.archive.map(file=><div key={file} className="archive-item"><a href={asset(file).src} className="archive-open" data-lightbox data-caption={es?'Material complementario: '+file:'Supporting material: '+file}><Image src={asset(file)} alt={es?'Material complementario: '+file:'Supporting material: '+file} width={480} format="webp" loading="lazy"/><span>{file}</span></a></div>)}</div></details>}
  <section className="case-contact wrap"><div><span className="eyebrow copper">{es?'¿Y TU SIGUIENTE RETO?':'YOUR NEXT CHALLENGE?'}</span><h2>{t.related}</h2></div><a className="button primary" href={base+'/#contact'}>{t.relatedCta}<span aria-hidden="true">↗</span></a></section>
  <a className="next-project wrap" href={base+'/work/'+next.slug+'/'}><span className="eyebrow">{t.next} / {next.client}</span><strong>{next.title}</strong><span aria-hidden="true">↗</span></a>
</article>
<dialog className="image-dialog" data-ark-dialog="" aria-label={es?'Vista ampliada del artefacto':'Enlarged artifact view'}>
<div className="image-dialog-toolbar"><span id="image-caption"></span><span className="overlay-note">{es?'Artefacto ampliado':'Enlarged artifact'}</span><button className="image-zoom" type="button" aria-pressed="false">{es?'Zoom':'Zoom'}</button><button className="image-close" type="button">{es?'Cerrar':'Close'} ×</button></div>
  <div className="image-dialog-content"><img id="image-full" alt=""/></div>
</dialog>
</Layout>
</>
);
}
