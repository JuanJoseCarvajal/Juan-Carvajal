import React from 'react';
import {copy,type Locale} from '../data/i18n';
export default function Layout({lang,alternate,dedicated=false,children}:{lang:Locale;alternate:string;dedicated?:boolean;title?:string;description?:string;children:React.ReactNode}){
const es=lang==='es';const t=copy[lang];const home=es?'/piloto-react/':'/piloto-react/en/';
const links=[['about',es?'Sobre mí':'About'],['experience',es?'Experiencia':'Experience'],['education',es?'Formación':'Education'],['work',es?'Proyectos':'Work'],['services',es?'Servicios':'Services'],['contact',es?'Contacto':'Contact']];
return <>
<a className="skip-link" href="#main">{t.skip}</a>
  {!dedicated&&<><header className="site-header">
    <a className="brand" href={home} aria-label={es?'Juan Carvajal — Inicio':'Juan Carvajal — Home'}><img className="logo-dark" src="/piloto-react/brand/juan-carvajal-dark.png" alt="JC — Juan Carvajal" width="786" height="96"/><img className="logo-light" src="/piloto-react/brand/juan-carvajal-light.png" alt="JC — Juan Carvajal" width="786" height="96"/></a>
    <nav className="desktop-nav" aria-label={es?'Navegación principal':'Main navigation'}>{links.map(([id,label])=><a key={id} href={home+'#'+id} data-nav-section={id}>{label}</a>)}</nav>
    <div className="header-tools">
      <a className="language" href={alternate} lang={es?'en':'es'} aria-label={es?'Switch to English':'Cambiar a español'}><span className={es?'selected':''}>ES</span><span>/</span><span className={!es?'selected':''}>EN</span></a>
      <button id="theme-switcher" className="theme-switcher" aria-label={t.theme} title={t.theme}>◐</button>
      <button className="menu-toggle" aria-controls="site-menu" aria-expanded="false">{es?'Menú':'Menu'} <span aria-hidden="true">＋</span></button>
    </div>
  </header>
  <dialog id="site-menu" className="menu-dialog" aria-labelledby="menu-title">
    <div className="menu-top"><span className="eyebrow" id="menu-title">{es?'EXPLORA EL PORTFOLIO':'EXPLORE THE PORTFOLIO'}</span><button className="menu-close">{es?'Cerrar':'Close'} ×</button></div>
    <nav aria-label={es?'Todas las secciones':'All sections'}>{links.map(([id,label],i)=><a key={id} href={home+'#'+id}><span>0{i+1}</span>{label}<span aria-hidden="true">↗</span></a>)}</nav>
    <a className="menu-email" href="mailto:hello@juancarvajal.site">hello@juancarvajal.site</a>
  </dialog></>}
  <div className="reading-progress" aria-hidden="true"></div>
  <main id="main">{children}</main>
  {!dedicated&&<footer className="site-footer wrap"><a className="brand" href={home}><img className="logo-dark" src="/piloto-react/brand/juan-carvajal-dark.png" alt="JC — Juan Carvajal" width="786" height="96"/><img className="logo-light" src="/piloto-react/brand/juan-carvajal-light.png" alt="JC — Juan Carvajal" width="786" height="96"/></a><p>{es?'Intención. Estructura. Sentido.':'Intention. Structure. Meaning.'}</p><a href={'/piloto-react/downloads/juan-jose-carvajal-cv-'+lang+'.pdf'} target="_blank" rel="noopener">{es?'Descargar CV':'Download CV'} ↗</a><span>© {new Date().getFullYear()}</span></footer>}

</>;}