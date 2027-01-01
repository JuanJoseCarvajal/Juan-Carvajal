(() => {
  const panels = [...document.querySelectorAll('[data-section]')];
  if (!panels.length) return;
  const main = document.getElementById('main');
  const desktop = matchMedia('(min-width: 768px) and (min-height: 600px)');
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, lockedUntil = 0, wheelTotal = 0, lastWheel = 0;
  const track = document.querySelector('.project-stack');
  const slides = [...document.querySelectorAll('.project-card')];
  let slide = 0;
  const slideTo = (index, instant = false) => {
    if (!desktop.matches) return;
    slide = Math.max(0, Math.min(slides.length - 1, index));
    track.style.setProperty('--slide', slide);
    slides.forEach((el, i) => { el.inert = i !== slide; el.setAttribute('aria-hidden', String(i !== slide)); });
    document.querySelectorAll('.work-index a').forEach((a, i) => { if(i === slide) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
    document.getElementById('project-position').textContent = String(slide + 1).padStart(2,'0') + ' / 07';
    document.querySelector('[data-slide-prev]').disabled = slide === 0;
    document.querySelector('[data-slide-next]').disabled = slide === slides.length - 1;
    lockedUntil = performance.now() + (instant || reduced.matches ? 150 : 700);
    wheelTotal = 0;
  };
  document.querySelector('[data-slide-prev]').addEventListener('click', () => slideTo(slide - 1));
  document.querySelector('[data-slide-next]').addEventListener('click', () => slideTo(slide + 1));
  let touchStart;
  track.addEventListener('touchstart', e => { touchStart = {x:e.touches[0].clientX,y:e.touches[0].clientY}; }, {passive:true});
  track.addEventListener('touchend', e => {
    if (!touchStart) return;
    const dx = touchStart.x-e.changedTouches[0].clientX, dy = touchStart.y-e.changedTouches[0].clientY;
    if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) slideTo(slide+(dx>0?1:-1));
    touchStart = null;
  }, {passive:true});
  const setActive = index => {
    active = index;
    document.querySelectorAll('[data-nav-section]').forEach(link => {
      if (link.dataset.navSection === panels[index].id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const bar = document.querySelector('.reading-progress');
    if (bar) bar.style.transform = `scaleX(${index / (panels.length - 1)})`;
    panels[index].querySelectorAll('.is-pending').forEach(el => el.classList.remove('is-pending'));
  };
  const go = (index, instant = false) => {
    if (!desktop.matches) return;
    index = Math.max(0, Math.min(panels.length - 1, index));
    lockedUntil = performance.now() + (reduced.matches || instant ? 180 : 750);
    wheelTotal = 0;
    main.scrollTo({ top: panels[index].offsetTop - main.offsetTop, behavior: instant || reduced.matches ? 'instant' : 'smooth' });
    setActive(index);
  };
  main.addEventListener('scroll', () => {
    if (!desktop.matches) return;
    let nearest = 0, distance = Infinity;
    panels.forEach((p, i) => { const d = Math.abs(p.getBoundingClientRect().top); if (d < distance) { distance = d; nearest = i; } });
    setActive(nearest);
  }, { passive: true });
  main.addEventListener('wheel', event => {
    if (!desktop.matches || event.ctrlKey || document.querySelector('dialog[open]')) return;
    if (!['work','education'].includes(panels[active].id) && Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const panel = panels[active];
    // Long sections remain readable before advancing to the next full screen.
    const delta = ['work','education'].includes(panels[active].id) && Math.abs(event.deltaX)>Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    const down = delta > 0;
    let node = event.target;
    while (node instanceof HTMLElement && node !== main) {
      if (node.scrollHeight > node.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(node).overflowY)) {
        if (down ? node.scrollTop + node.clientHeight < node.scrollHeight - 2 : node.scrollTop > 2) return;
      }
      node = node.parentElement;
    }
    event.preventDefault();
    const now = performance.now();
    if (now < lockedUntil) return;
    if (now - lastWheel > 180 || Math.sign(wheelTotal) !== Math.sign(delta)) wheelTotal = 0;
    lastWheel = now;
    wheelTotal += delta * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (Math.abs(wheelTotal) >= 45) {
      const cert = panel.querySelector('.cert-carousel');
      if (cert && (down ? Number(cert.dataset.index)<Number(cert.dataset.count)-1 : Number(cert.dataset.index)>0)) {
        cert.dispatchEvent(new CustomEvent('cert-step',{detail:down?1:-1})); lockedUntil=performance.now()+700; wheelTotal=0;
      }
      else if (panel.id === 'work' && (down ? slide < slides.length-1 : slide > 0)) slideTo(slide + (down ? 1 : -1));
      else go(active + (down ? 1 : -1));
    }
  }, { passive: false });
  document.addEventListener('click', event => {
    if (!desktop.matches) return;
    const link = event.target.closest('a[href]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    const panel = target?.closest('[data-section]');
    if (!panel) return;
    event.preventDefault();
    go(panels.indexOf(panel));
    if (target.classList.contains('project-card')) slideTo(slides.indexOf(target));
    else if (target !== panel) panel.scrollTo({ top: target.offsetTop - panel.offsetTop, behavior: reduced.matches ? 'instant' : 'smooth' });
    history.replaceState(null, '', url.hash);
  });
  document.addEventListener('keydown', event => {
    if (!desktop.matches) return;
    if (event.target.closest('input,textarea,select,button,summary,[contenteditable]') || document.querySelector('dialog[open]')) return;
    const panel = panels[active];
    if (panel.id === 'work' && ['ArrowRight','ArrowLeft'].includes(event.key)) { event.preventDefault(); slideTo(slide + (event.key==='ArrowRight'?1:-1)); return; }
    const atEnd = panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 2;
    if (event.key === 'Home') { event.preventDefault(); go(0); }
    else if (event.key === 'End') { event.preventDefault(); go(panels.length - 1); }
    else if ((event.key === 'PageDown' || event.key === 'ArrowDown') && atEnd) { event.preventDefault(); go(active + 1); }
    else if ((event.key === 'PageUp' || event.key === 'ArrowUp') && panel.scrollTop <= 2) { event.preventDefault(); go(active - 1); }
  });
  const fromHash = () => {
    if (!desktop.matches) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const panel = target?.closest('[data-section]');
    go(panel ? panels.indexOf(panel) : 0, true);
    if (target?.classList.contains('project-card')) slideTo(slides.indexOf(target), true);
    else if (panel && target !== panel) panel.scrollTop = target.offsetTop - panel.offsetTop;
  };
  addEventListener('hashchange', fromHash);
  let mode;
  const syncMode=()=>{
    if(mode===desktop.matches)return;
    mode=desktop.matches;
    root.classList.toggle('fullpage-home',mode);
    if(mode){slideTo(slide,true);fromHash();}
    else {slides.forEach(el=>{el.inert=false;el.removeAttribute('aria-hidden');});track.style.removeProperty('--slide');document.querySelectorAll('.work-index a').forEach(a=>a.removeAttribute('aria-current'));document.querySelectorAll('.is-pending').forEach(el=>el.classList.remove('is-pending'));}
  };
  desktop.addEventListener('change',syncMode);
  addEventListener('resize',()=>{if(desktop.matches)go(active,true);});
  syncMode();
})();
