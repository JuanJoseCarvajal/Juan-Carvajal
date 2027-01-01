(() => {
  window.initializeThemeSwitcher?.('theme-switcher');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const menu=document.getElementById('site-menu');
  const toggle=document.querySelector('.menu-toggle');
  const setMenu=()=>{toggle?.setAttribute('aria-expanded',String(menu.open));document.body.classList.toggle('dialog-open',menu.open);};
  toggle?.addEventListener('click',()=>{menu.showModal();setMenu();});
  menu?.querySelector('.menu-close')?.addEventListener('click',()=>menu.close());
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
  menu?.addEventListener('close',setMenu);
  menu?.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();}});
  document.querySelector('.language')?.addEventListener('click',function(){if(location.hash)this.href=this.href.split('#')[0]+location.hash;});
  const sections=[...document.querySelectorAll('[data-section]')];
  const stages=[...document.querySelectorAll('[data-case-stage]')];
  const links=[...document.querySelectorAll('[data-nav-section]')];
  const stageLinks=[...document.querySelectorAll('[data-stage-link]')];
  const progress=document.querySelector('.reading-progress');
  const parallax=[...document.querySelectorAll('[data-parallax]')];
  let scheduled=false;
  const markActive=(items,nav,attr)=>{let active=items[0];for(const item of items){if(item.getBoundingClientRect().top<innerHeight*.45)active=item;}nav.forEach(a=>{if(active&&a.dataset[attr]===active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});};
  const update=()=>{scheduled=false;document.documentElement.classList.toggle('scrolled',scrollY>60);const total=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.transform='scaleX('+(total>0?Math.min(1,scrollY/total):0)+')';if(!document.documentElement.classList.contains('fullpage-home'))markActive(sections,links,'navSection');markActive(stages,stageLinks,'stageLink');if(!reduced.matches&&innerWidth>=768){for(const el of parallax){const r=el.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)el.style.transform='translateY('+Math.max(-32,Math.min(32,(innerHeight*.5-r.top-r.height*.5)*.07))+'px)';}}};
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
  if(!reduced.matches&&'IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('is-pending');observer.unobserve(entry.target);}}),{threshold:.08});
    document.documentElement.classList.add('motion-ready');document.querySelectorAll('[data-reveal]').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)el.classList.add('is-pending');observer.observe(el);});
  }
  reduced.addEventListener('change',()=>{if(reduced.matches){parallax.forEach(el=>el.style.transform='');document.querySelectorAll('.is-pending').forEach(el=>el.classList.remove('is-pending'));}});
  const nav=document.querySelector('.case-navigation');
  if(nav){const resize=()=>document.documentElement.style.setProperty('--case-nav-height',nav.getBoundingClientRect().height+'px');resize();if('ResizeObserver' in window)new ResizeObserver(resize).observe(nav);}
  const viewer=document.querySelector('.image-dialog');
  if(viewer){
    document.querySelectorAll('[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();const image=viewer.querySelector('#image-full');image.src=a.href;image.alt=a.dataset.caption;viewer.querySelector('#image-caption').textContent=a.dataset.caption;viewer.showModal();document.body.classList.add('dialog-open');}));
    const content=viewer.querySelector('.image-dialog-content'); const image=viewer.querySelector('#image-full');
    const zoom=viewer.querySelector('.image-zoom');
    zoom?.addEventListener('click',()=>{const expanded=content.classList.toggle('zoomed');zoom.setAttribute('aria-pressed',String(expanded));if(!expanded){content.scrollTop=0;content.scrollLeft=0;}});
    viewer.querySelector('.image-close').addEventListener('click',()=>viewer.close());
    viewer.addEventListener('close',()=>{document.body.classList.remove('dialog-open');content.classList.remove('zoomed');zoom?.setAttribute('aria-pressed','false');content.scrollTop=0;content.scrollLeft=0;});
  }
})();
