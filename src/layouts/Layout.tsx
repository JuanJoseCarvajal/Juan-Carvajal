import * as React from 'react';
import { copy, type Locale } from '../data/i18n';

export default function Layout(props: { lang?: Locale; title?: string; description?: string; alternate: string; dedicated?: boolean; designSystem?: boolean; children?: React.ReactNode }) {
const {lang='es',title,description,alternate,dedicated=false,designSystem=false}=props as {lang:Locale;title?:string;description?:string;alternate:string;dedicated?:boolean;designSystem?:boolean};
const es=lang==='es'; const t=copy[lang]; const home=es?'/':'/en/';
const links=[['about',es?'Sobre mí':'About'],['experience',es?'Experiencia':'Experience'],['education',es?'Formación':'Education'],['work',es?'Proyectos':'Work'],['services',es?'Servicios':'Services'],['contact',es?'Contacto':'Contact']];
return (
<html lang={lang}>
<head>
  <meta charSet="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="description" content={description||t.description}/><meta name="theme-color" content="#141713"/>
  <meta property="og:title" content={title||t.title}/><meta property="og:description" content={description||t.description}/><meta property="og:type" content="website"/>
  <meta property="og:locale" content={es?'es_CO':'en_US'}/><title>{title||t.title}</title>
  <link rel="icon" href="/brand/symbol.svg" type="image/svg+xml"/>
  <link rel="alternate" hrefLang={es?'en':'es'} href={alternate}/><link rel="stylesheet" href="/arkans-responsive.css"/><link rel="stylesheet" href="/theme.css"/>
  {designSystem&&<><link rel="stylesheet" href="/tokens.css"/><link rel="stylesheet" href="/experience.css"/></>}
  <script src="/theme.js"></script>
</head>
<body className={dedicated?'dedicated-case':undefined}>
  <a className="skip-link" href="#main">{t.skip}</a>
  {!dedicated&&<><header className="site-header">
    <a className="brand" href={home} aria-label={es?'Juan Carvajal — Inicio':'Juan Carvajal — Home'}><img className="logo-dark" src="/brand/juan-carvajal-dark.png" alt="JC — Juan Carvajal" width="786" height="96"/><img className="logo-light" src="/brand/juan-carvajal-light.png" alt="JC — Juan Carvajal" width="786" height="96"/></a>
    <nav className="desktop-nav" aria-label={es?'Navegación principal':'Main navigation'}>{links.map(([id,label])=><a key={id} href={home+'#'+id} data-nav-section={id}>{label}</a>)}</nav>
    <div className="header-tools">
      <a className="language" href={alternate} lang={es?'en':'es'} aria-label={es?'Switch to English':'Cambiar a español'}><span className={es?'selected':undefined}>ES</span><span>/</span><span className={!es?'selected':undefined}>EN</span></a>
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
  <main id="main">{props.children}</main>
  {!dedicated&&<footer className="site-footer wrap"><a className="brand" href={home}><img className="logo-dark" src="/brand/juan-carvajal-dark.png" alt="JC — Juan Carvajal" width="786" height="96"/><img className="logo-light" src="/brand/juan-carvajal-light.png" alt="JC — Juan Carvajal" width="786" height="96"/></a><p>{es?'Intención. Estructura. Sentido.':'Intention. Structure. Meaning.'}</p><a href={'/downloads/juan-jose-carvajal-cv-'+lang+'.pdf'} target="_blank" rel="noopener">{es?'Descargar CV':'Download CV'} ↗</a><span>© {new Date().getFullYear()}</span></footer>}
  <script src="/experience.js" defer></script>
</body>
</html>
);
}
