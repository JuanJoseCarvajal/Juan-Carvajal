import * as React from 'react';
import Layout from '../layouts/Layout';
import ProjectVisual from './ProjectVisual';
import Seal from './Seal';
import Certifications from './Certifications';
import {copy,type Locale} from '../data/i18n';
import {career,education} from '../data/career';
import {localizedProjects} from '../data/projects';
import { jsonForScript } from '../lib/scripts';

export default function Home(props: { lang?: Locale }) {
const {lang='es'}=props as {lang:Locale};
const es=lang==='es';const t=copy[lang];const base=es?'':'/en';const projects=localizedProjects(lang);
const services=es?[
 {name:'Estrategia de producto',text:'Cuando el siguiente paso todavía no está claro.',items:['Discovery y síntesis asistida por IA','Priorización y backlog','Alineación de stakeholders']},
 {name:'Arquitectura de experiencia',text:'Cuando la complejidad necesita una estructura.',items:['Investigación y journeys','Arquitectura de información','Flujos y prototipos con IA y validación humana']},
 {name:'Sistemas de diseño',text:'Cuando la experiencia necesita crecer con coherencia.',items:['Componentes y tokens','Accesibilidad y patrones','Orquestación de IA para frontend y handoff']}
]:[
 {name:'Product strategy',text:'When the next step is not clear yet.',items:['Discovery and AI-assisted synthesis','Prioritization and backlog','Stakeholder alignment']},
 {name:'Experience architecture',text:'When complexity needs structure.',items:['Research and journeys','Information architecture','AI-assisted flows and human validation']},
 {name:'Design systems',text:'When the experience needs to scale coherently.',items:['Components and tokens','Accessibility and patterns','AI orchestration for frontend and handoff']}
];
const sections=[['intro','00'],['about','01'],['experience','02'],['education','03'],['work','04'],['services','05'],['contact','06']];
return (
<>
<Layout lang={lang} alternate={es?'/en/':'/'}>
  <nav className="section-rail" aria-label={es?'Saltar a una sección':'Jump to a section'}>{sections.map(([id,no])=><a key={id} href={'#'+id} data-nav-section={id} aria-label={(es?'Sección ':'Section ')+no}><span>{no}</span><i></i></a>)}</nav>
  <section className="hero full-section wrap" id="intro" data-section>
    <div className="hero-top eyebrow"><span>JUAN CARVAJAL / AI · DESIGN · ENGINEERING</span><span>{es?'PORTFOLIO SELECCIONADO':'SELECTED PORTFOLIO'} · 2026</span></div>
    <div className="hero-layout">
      <div className="hero-copy"><p className="eyebrow copper">{es?'AI FOCUS · UX/UI · FRONTEND':'AI FOCUS · UX/UI · FRONTEND'}</p><h1 data-reveal>{es?'Lo invisible,':'The invisible,'}<br/><em>{es?'con sentido.':'made clear.'}</em></h1><p className="hero-intro">{es?'Conecto estrategia, UX/UI y frontend mediante orquestación de IA: del problema a una interfaz que se puede probar, revisar y construir.':'I connect strategy, UX/UI and frontend through AI orchestration: from the problem to an interface that can be tested, reviewed and built.'}</p><a className="button primary" href="#work"><span>{es?'Explora mi trabajo':'Explore my work'}</span><span aria-hidden="true">↗</span></a> <a className="text-link" href={base+'/experience/'}>{es?'Experiencia interactiva':'Interactive experience'} ↗</a></div>
      <div className="hero-art"><Seal/><span className="art-coordinate">01 / INTENTIO → FORMA</span></div>
    </div>
    <div className="hero-bottom"><span>12+ {es?'AÑOS CONECTANDO PERSONAS, PRODUCTO Y NEGOCIO':'YEARS CONNECTING PEOPLE, PRODUCT AND BUSINESS'}</span><a href="#about">{es?'DESPLÁZATE PARA EXPLORAR':'SCROLL TO EXPLORE'} <span aria-hidden="true">↓</span></a></div>
  </section>
  <section id="about" className="full-section about-section" data-section><div className="wrap">
    <div className="section-kicker"><span>01 / {es?'LA MIRADA':'THE PERSPECTIVE'}</span><span>∴</span></div>
    <div className="about-grid"><h2 data-reveal>{es?'Toda experiencia':'Every experience'}<br/>{es?'tiene una':'has an'}<br/><em>{es?'lógica invisible.':'invisible logic.'}</em></h2><div className="about-copy"><p className="lead">{es?'Soy Juan. Product Owner, Experience Architect y diseñador UX/UI Senior con enfoque en IA. Integro la orquestación de IA en mi práctica para conectar decisiones de producto, diseño de interfaces y desarrollo frontend.':'I’m Juan. A Product Owner, Experience Architect and Senior UX/UI Designer with an AI focus. I integrate AI orchestration into my practice to connect product decisions, interface design and frontend development.'}</p><p>{es?'La psicología y los factores humanos orientan mi mirada: la pausa antes de un clic, la duda en un recorrido, el instante en que todo tiene sentido. Esa observación se convierte en prioridades, arquitectura e interfaces.':'Psychology and human factors shape my perspective: the pause before a click, hesitation in a journey, the moment everything makes sense. That observation becomes priorities, architecture and interfaces.'}</p><p>{es?'Como orquestador de IA, defino el contexto, las restricciones y los criterios de aceptación; coordino herramientas y agentes para explorar flujos, prototipos y componentes. Reviso accesibilidad, estados y coherencia antes de llevar una propuesta a implementación.':'As an AI orchestrator, I define context, constraints and acceptance criteria; coordinate tools and agents to explore flows, prototypes and components; and review accessibility, states and consistency before implementation.'}</p><a className="text-link" href={'/downloads/juan-jose-carvajal-cv-'+lang+'.pdf'} target="_blank" rel="noopener">{es?'Conoce mi trayectoria · CV':'Explore my background · CV'} ↗</a></div></div>
    <div className="principle-strip"><span>{es?'Observar lo sutil':'Notice the subtle'}</span><span>→</span><span>{es?'Dar estructura':'Give it structure'}</span><span>→</span><span>{es?'Crear sentido':'Create meaning'}</span></div>
  </div></section>
  <section id="experience" className="full-section wrap" data-section>
    <div className="section-kicker"><span>02 / {es?'EXPERIENCIA':'EXPERIENCE'}</span><span>2012 — 2026</span></div>
    <div className="section-heading"><h2 data-reveal>{es?'De la interfaz':'From interfaces'}<br/><em>{es?'a la estrategia.':'to strategy.'}</em></h2><p>{es?'Las tres experiencias más recientes conectan producto, UX/UI y frontend con una práctica de orquestación de IA y revisión humana.':'My three most recent roles connect product, UX/UI and frontend through AI orchestration and human review.'}</p></div>
    <div className="career-list">{career.map((item,i)=><details key={i} className="experience"><summary><span className="career-number">{String(i+1).padStart(2,'0')}</span><span><strong>{item.role}</strong><span>{item.company}</span></span><span className="experience-period">{es?item.period:item.periodEn}</span><span className="expand" aria-hidden="true">＋</span></summary><p>{es?item.summary:item.summaryEn}</p></details>)}</div>
  </section>
  <section id="education" className="full-section education-section" data-section><div className="wrap">
    <div className="section-kicker"><span>03 / {es?'FORMACIÓN Y CERTIFICACIONES':'EDUCATION & CERTIFICATIONS'}</span><span>AI FOCUS</span></div>
    <div className="cert-heading"><h2>{es?'Aprender. Conectar.':'Learn. Connect.'}<br/><em>{es?'Diseñar con IA.':'Design with AI.'}</em></h2><p>{es?'UX/UI, accesibilidad y design engineering: una práctica que conecta la intención de diseño con el frontend.':'UX/UI, accessibility and design engineering: a practice connecting design intent with frontend delivery.'}</p></div>
    <Certifications es={es}/>
    <details className="academic-details"><summary>{es?'Formación académica':'Academic background'} ＋</summary><div>{education.map((item,i)=><article key={i}><strong>{es?item.title:item.titleEn}</strong><p>{item.institution} · {item.period}</p></article>)}</div></details>
  </div></section>
  <section id="work" className="work-section wrap" data-section>
    <div className="section-kicker"><span>04 / {es?'TRABAJO SELECCIONADO':'SELECTED WORK'}</span><span>07 {es?'CASOS':'CASES'}</span></div>
    <div className="section-heading"><h2 data-reveal>{es?'El proceso detrás':'The process behind'}<br/><em>{es?'de lo que ves.':'what you see.'}</em></h2><p>{es?'La base de mi práctica actual con IA: investigación, arquitectura y decisiones de diseño documentadas en cada proyecto.':'The foundation of my current AI practice: research, architecture and design decisions documented in each project.'}</p></div>
    <div className="work-index">{projects.map((p,i)=><a key={p.slug} href={'#project-'+p.slug}><span>0{i+1}</span>{p.client}</a>)}</div>
    <div className="slider-controls"><span id="project-position" aria-live="polite">01 / 07</span><div><button type="button" data-slide-prev aria-label={es?'Proyecto anterior':'Previous project'}>←</button><button type="button" data-slide-next aria-label={es?'Siguiente proyecto':'Next project'}>→</button></div></div>
    <div className="project-stack" role="region" aria-roledescription="carousel" aria-label={es?'Proyectos seleccionados':'Selected projects'}>{projects.map((p,i)=><article key={p.slug} className="project-card" data-ark-flow="split" id={'project-'+p.slug}>
      <a className="project-image-link" href={base+'/work/'+p.slug+'/'} aria-label={t.caseCta+' · '+p.client}><div className="image-heading"><span>{p.client}</span><span>0{i+1} / 07</span></div><ProjectVisual index={i} image={p.cover} alt={p.title}/><span className="image-open" aria-hidden="true">↗</span></a>
      <div className="project-copy" data-ark-reflow=""><span className="eyebrow copper">{p.category}</span><h3>{p.title}</h3><p>{p.shortDescription}</p><span className="project-result">{p.outcome}</span><a className="text-link" href={base+'/work/'+p.slug+'/'}>{t.caseCta} <span aria-hidden="true">↗</span></a></div>
    </article>)}</div>
  </section>
  <section id="services" className="full-section services-section" data-section><div className="wrap">
    <div className="section-kicker"><span>05 / {es?'TRABAJEMOS JUNTOS':'WORKING TOGETHER'}</span><span>∴</span></div>
    <div className="section-heading"><h2 data-reveal>{es?'Tu siguiente reto.':'Your next challenge.'}<br/><em>{es?'Una dirección clara.':'A clear direction.'}</em></h2><p>{es?'De la pregunta al prototipo funcional: IA orquestada con criterio de producto, calidad UX/UI y validación frontend.':'From the question to a working prototype: AI orchestration guided by product judgment, UX/UI quality and frontend validation.'}</p></div>
    <div className="service-list">{services.map((s,i)=><article key={i} className="service-row"><span className="service-index">0{i+1}</span><div><h3>{s.name}</h3><p>{s.text}</p></div><ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul><a href="#contact" data-service={i} aria-label={(es?'Consultar sobre ':'Discuss ')+s.name}>↗</a></article>)}</div>
    <div className="process-inline"><span>{es?'ENTENDER':'UNDERSTAND'}</span><i>→</i><span>{es?'PRIORIZAR':'PRIORITIZE'}</span><i>→</i><span>{es?'DISEÑAR':'DESIGN'}</span><i>→</i><span>{es?'VALIDAR Y ENTREGAR':'VALIDATE & DELIVER'}</span></div>
  </div></section>
  <section id="contact" className="full-section contact-section wrap" data-section>
    <div className="section-kicker"><span>06 / {es?'ABRAMOS LA CONVERSACIÓN':'START THE CONVERSATION'}</span><span>↗</span></div>
    <div className="contact-grid"><div><h2 data-reveal>{es?'Demos forma':'Give shape'}<br/><em>{es?'a lo que sigue.':'to what’s next.'}</em></h2><p>{t.contactIntro}</p><a className="contact-email" href="mailto:hello@juancarvajal.site">hello@juancarvajal.site</a><div className="contact-symbol"><Seal small/></div></div><div>
      <form id="contact-form"><div className="form-row"><label htmlFor="name">{t.name}<input id="name" name="name" autoComplete="name" maxLength="100" required/></label><label htmlFor="email">{t.email}<input id="email" name="email" type="email" autoComplete="email" maxLength="200" required/></label></div><label htmlFor="service">{t.service}<select id="service" name="service" required><option value="">{t.optional}</option>{services.map((s,i)=><option key={i} value={i}>{s.name}</option>)}</select></label><label htmlFor="message">{t.message}<textarea id="message" name="message" rows="4" minLength="10" maxLength="5000" required/></label><button className="button primary" type="submit">{t.submit}<span aria-hidden="true">↗</span></button><p className="form-note">{t.formNote}</p></form>
      <div id="brief-result" className="brief-result" hidden tabIndex="-1"><h3>{t.briefTitle}</h3><p>{t.briefHelp}</p><pre id="brief-preview"></pre><div className="brief-actions"><button className="button" id="copy-brief" type="button">{t.copy}</button><button className="text-link" id="download-brief" type="button">{t.download}</button></div><p id="copy-status" role="status"></p></div>
    </div></div>
  </section>
  <script src="/fullpage.js" defer></script>
<script dangerouslySetInnerHTML={{__html:'const t='+jsonForScript(t)+';const services='+jsonForScript(services)+';'+ "\n  document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('service').value=link.dataset.service;}));\n  const form=document.getElementById('contact-form');let brief='';\n  form.addEventListener('submit',event=>{\n    event.preventDefault();if(!form.reportValidity())return;\n    const data=new FormData(form);const service=services[Number(data.get('service'))].name;\n    brief=[t.name+': '+data.get('name'),t.email+': '+data.get('email'),t.service+': '+service,'',data.get('message')].join('\\n');\n    document.getElementById('brief-preview').textContent=brief;const result=document.getElementById('brief-result');result.hidden=false;result.focus();\n    window.location.href='mailto:hello@juancarvajal.site?subject='+encodeURIComponent(service+' — '+data.get('name'))+'&body='+encodeURIComponent(brief);\n  });\n  document.getElementById('copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(brief);document.getElementById('copy-status').textContent=t.copied;}catch{document.getElementById('copy-status').textContent=t.download;}});\n  document.getElementById('download-brief').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});\n"}}/>
</Layout>
</>
);
}
