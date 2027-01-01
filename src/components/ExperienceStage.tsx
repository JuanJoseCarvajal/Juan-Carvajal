import * as React from 'react';
import { Image, asset } from '../lib/media';

export default function ExperienceStage(props: { lang?: "es" | "en" }) {
const screen = asset('Disney_Handoff_03.png');
const {lang='es'}=props;
const es=lang==='es';
const home=es?'/':'/en/';
const chapters=es ? [
 ['Identidad','Menos fricción.','Más sentido.','Diseño experiencias que conectan lo que las personas necesitan con lo que tu negocio quiere lograr.','EXPERIENCE ARCHITECT'],
 ['Research','Escuchar primero.','Diseñar después.','Observar, preguntar y entender el contexto antes de decidir cómo debería funcionar un producto.','01 / ENTENDER'],
 ['Arquitectura','Dar estructura.','Crear claridad.','Conectar necesidades, contenidos y recorridos para que cada decisión tenga un lugar.','02 / CONECTAR'],
 ['Interfaz','Cada detalle.','Un mismo lenguaje.','Convertir la estrategia en interfaces, componentes y sistemas que trabajan juntos.','03 / DISEÑAR'],
 ['Impacto','Diseñar juntos.','Avanzar mejor.','Acompañar a producto y desarrollo para llevar las decisiones de diseño a experiencias reales.','04 / ACOMPAÑAR']
] : [
 ['Identity','Less friction.','More meaning.','I design experiences connecting what people need with what your business wants to achieve.','EXPERIENCE ARCHITECT'],
 ['Research','Listen first.','Design next.','Observe, ask and understand the context before deciding how a product should work.','01 / UNDERSTAND'],
 ['Architecture','Build structure.','Create clarity.','Connect needs, content and journeys so that every decision has a place.','02 / CONNECT'],
 ['Interface','Every detail.','One language.','Turn strategy into interfaces, components and systems that work together.','03 / DESIGN'],
 ['Impact','Design together.','Move forward.','Partner with product and engineering to bring design decisions into real experiences.','04 / SUPPORT']
];
return (
<>
<section className="experience-stage" data-experience-stage aria-label={es?'Explora mi enfoque de diseño':'Explore my design approach'}>
 <div className="stage-sticky wrap">
  <div className="stage-kicker"><span>JUAN CARVAJAL / EXPERIENCE ARCHITECT</span><span>PORTFOLIO / {new Date().getFullYear()}</span></div>
  <div className="stage-body">
   <div className="stage-copy">
    {chapters.map((c,i)=><div key={i} className="stage-chapter" data-chapter={i} hidden={i!==0}><span className="eyebrow stage-label"><i aria-hidden="true"></i>{c[4]}</span>{i===0?<h1>{c[1]}<br/><span>{c[2]}</span></h1>:<h2>{c[1]}<br/><span>{c[2]}</span></h2>}<p>{c[3]}</p></div>)}
    <div className="hero-actions"><a className="button primary" href={home+'#contact'}>{es?'Hablemos de tu proyecto':'Let’s talk about your project'} <span aria-hidden="true">↗</span></a><a className="text-link" href={home+'#work'}>{es?'Explora mi trabajo':'Explore my work'} ↓</a></div>
    <p className="stage-note"><a className="text-link" href={home+'design-system/'}>{es?'Ver sistema de diseño':'View design system'} ↗</a></p>
    <p className="stage-note">12+ {es?'años conectando diseño, personas y negocio.':'years connecting design, people and business.'}</p>
   </div>
   <div className="stage-object-area">
    <div className="stage-watermark" aria-hidden="true">DESIGN</div>
    <div className="object-controller" tabIndex="0" role="group" aria-label={es?'Vista interactiva del sistema de diseño':'Interactive design-system view'} aria-describedby="stage-instructions">
     <div className="design-object" aria-hidden="true">
      <div className="object-back"><span>JC / SYSTEM 01</span><span>✳</span></div>
      <div className="object-screen"><div className="object-toolbar"><span>● ● ●</span><span>DESIGN / CONNECTED</span><span>↗</span></div><Image src={screen} alt="" widths={[480,960]} sizes="(max-width:767px) 85vw, 45vw" loading="eager" format="webp"/><div className="object-footer"><span>RESEARCH → SYSTEM → EXPERIENCE</span><span>01—07</span></div></div>
      <div className="object-swatch"><span>AA</span><div><i></i><i></i><i></i></div><small>JUAN CARVAJAL<br/>DESIGN LANGUAGE</small></div>
      <div className="object-chip">↗ <span>Human<br/>by design.</span></div>
     </div>
    </div>
    <div className="object-controls"><span id="stage-instructions">{es?'Arrastra o usa las flechas para girar':'Drag or use arrow keys to rotate'}</span><button type="button" data-turn="-1" aria-label={es?'Girar a la izquierda':'Rotate left'}>↶</button><button type="button" data-reset>{es?'Restablecer':'Reset'}</button><button type="button" data-turn="1" aria-label={es?'Girar a la derecha':'Rotate right'}>↷</button></div>
   </div>
  </div>
  <nav className="stage-chapters" aria-label={es?'Etapas del diseño':'Design chapters'}>{chapters.map((c,i)=><button key={i} type="button" data-stage={i} aria-current={i===0?'step':undefined}><span>0{i+1}</span>{c[0]}<i aria-hidden="true"></i></button>)}</nav>
 </div>
</section>
<script src="/experience-stage.js" defer></script>
</>
);
}
