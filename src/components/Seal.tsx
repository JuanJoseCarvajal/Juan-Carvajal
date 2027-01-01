import * as React from 'react';


export default function Seal(props: { small?: boolean }) {
const {small=false}=props;
return (
<>
<div className={small?'seal seal-small':'seal'} aria-hidden="true" data-parallax>
  <svg className="seal-orbit" viewBox="0 0 600 600" fill="none">
    <circle cx="300" cy="300" r="286"/><circle cx="300" cy="300" r="240"/>
    <circle cx="300" cy="300" r="193"/><path d="M300 14V586M14 300H586M98 98L502 502M98 502L502 98"/>
    <path d="M300 60L508 420H92Z M300 540L92 180H508Z"/>
    <circle className="orbit-dot" cx="300" cy="14" r="5"/><circle className="orbit-dot" cx="586" cy="300" r="5"/>
  </svg>
  <div className="seal-core"><svg viewBox="0 0 96 96"><image href="/brand/juan-carvajal-light.png" x="0" y="0" width="786" height="96"/></svg></div>
  <span className="seal-north">INTENTIO</span><span className="seal-south">FORMA · SENSUS</span>
</div>
</>
);
}
