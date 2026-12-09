
(() => {
const root=document.querySelector('.cert-carousel');if(!root)return;
const track=root.querySelector('.cert-track'),cards=[...root.querySelectorAll('.cert-card')];let index=0,start=null;
const go=i=>{index=Math.max(0,Math.min(cards.length-1,i));root.dataset.index=index;root.dataset.count=cards.length;track.style.transform=`translateX(${-index*100}%)`;cards.forEach((c,j)=>{c.inert=j!==index;c.setAttribute('aria-hidden',String(j!==index));});root.querySelector('#cert-position').textContent=String(index+1).padStart(2,'0')+' / '+cards.length;root.querySelector('[data-cert-prev]').disabled=index===0;root.querySelector('[data-cert-next]').disabled=index===cards.length-1;root.querySelectorAll('[data-cert-index]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));};
root.querySelector('[data-cert-prev]').onclick=()=>go(index-1);root.querySelector('[data-cert-next]').onclick=()=>go(index+1);root.querySelectorAll('[data-cert-index]').forEach(b=>b.onclick=()=>go(Number(b.dataset.certIndex)));
root.addEventListener('cert-step',e=>go(index+e.detail));
root.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();go(index+(e.key==='ArrowRight'?1:-1));}});
root.addEventListener('touchstart',e=>start={x:e.touches[0].clientX,y:e.touches[0].clientY},{passive:true});root.addEventListener('touchend',e=>{if(!start)return;const dx=start.x-e.changedTouches[0].clientX,dy=start.y-e.changedTouches[0].clientY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))go(index+(dx>0?1:-1));start=null;},{passive:true});go(0);
})();
