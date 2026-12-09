(() => {const {t,services}=JSON.parse(document.getElementById("contact-config").textContent);
  document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('service').value=link.dataset.service;}));
  const form=document.getElementById('contact-form');let brief='';
  form.addEventListener('submit',event=>{
    event.preventDefault();if(!form.reportValidity())return;
    const data=new FormData(form);const service=services[Number(data.get('service'))].name;
    brief=[t.name+': '+data.get('name'),t.email+': '+data.get('email'),t.service+': '+service,'',data.get('message')].join('\n');
    document.getElementById('brief-preview').textContent=brief;const result=document.getElementById('brief-result');result.hidden=false;result.focus();
    window.location.href='mailto:hello@juancarvajal.site?subject='+encodeURIComponent(service+' — '+data.get('name'))+'&body='+encodeURIComponent(brief);
  });
  document.getElementById('copy-brief').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(brief);document.getElementById('copy-status').textContent=t.copied;}catch{document.getElementById('copy-status').textContent=t.download;}});
  document.getElementById('download-brief').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='project-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
})();