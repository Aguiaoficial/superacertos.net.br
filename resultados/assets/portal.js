(function(){
  "use strict";
  const body=document.body,lot=body.dataset.lottery;
  const radios=Array.from(document.querySelectorAll('input[name="modo"]'));
  const key='sa-mode-'+lot;
  function setMode(mode,store){
    const n=radios.length&&mode==='5'?'5':'10';
    body.dataset.mode=n;
    radios.forEach(r=>r.checked=r.value===n);
    document.querySelectorAll('[data-share-five][data-share-ten]').forEach(a=>a.href=n==='5'?a.dataset.shareFive:a.dataset.shareTen);
    if(store&&radios.length){try{localStorage.setItem(key,n);}catch(_){}}
  }
  let selected='5';
  try{selected=localStorage.getItem(key)||'5';}catch(_){}
  setMode(selected,false);
  radios.forEach(r=>r.addEventListener('change',()=>{if(r.checked)setMode(r.value,true);}));
  document.addEventListener('click',async event=>{
    const b=event.target.closest('[data-copy-five][data-copy-ten]');if(!b)return;
    const text=body.dataset.mode==='5'?b.dataset.copyFive:b.dataset.copyTen,old=b.textContent;
    let ok=false;
    try{await navigator.clipboard.writeText(text);ok=true;}
    catch(_){const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.position='fixed';t.style.top='-1000px';document.body.appendChild(t);t.select();try{ok=document.execCommand('copy');}catch(_){}t.remove();}
    b.textContent=ok?'Copiado!':'Não foi possível copiar';setTimeout(()=>{b.textContent=old;},1600);
  });
  if(body.dataset.live==='1'){
    let busy=false;
    async function check(){
      if(busy||document.hidden)return;busy=true;
      try{
        const r=await fetch('/resultados/dados/revisao.json',{cache:'no-cache'});if(!r.ok)return;
        const v=await r.json();
        if(v.revision&&v.revision!==body.dataset.revision){
          try{const key='sa-reload-'+v.revision;if(Date.now()-Number(sessionStorage.getItem(key)||0)<120000)return;sessionStorage.setItem(key,String(Date.now()));}catch(_){}
          location.reload();
        }
      }catch(_){}finally{busy=false;}
    }
    setInterval(check,120000);
  }
})();
