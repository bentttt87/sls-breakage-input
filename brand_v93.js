// Shared full-width branding; no image clipping or competing header logos.
(function(){
 'use strict';
 const SRC='/brand_quadra_roman_v92.svg?v=20261208-v3';
 const css='display:block;width:100%;max-width:100%;height:auto;max-height:none;object-fit:contain;object-position:center';
 function setLogo(el){if(!el.querySelector('img[data-sls-brand]'))el.innerHTML='<img data-sls-brand src="'+SRC+'" alt="QUADRA | ROMAN" style="'+css+'">';}
 function apply(){
  const login=document.getElementById('loginLogo');
  if(login){login.style.cssText='width:280px;max-width:100%;min-width:0;height:auto;overflow:visible;flex:none;padding:6px;box-sizing:border-box';setLogo(login);const row=login.parentElement;row.style.cssText='display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;overflow:visible';}
  const top=document.querySelector('.topbar');if(!top)return;
  const logos=[...top.querySelectorAll('.brand-v97-single,.brand-v95-single,.quadra-roman-v91')];let wrap=logos.find(x=>x.classList.contains('brand-v97-single'))||logos[0];
  if(!wrap){wrap=document.createElement('div');top.insertBefore(wrap,top.firstChild);}
  wrap.className='brand-v97-single';logos.filter(x=>x!==wrap).forEach(x=>x.remove());
  wrap.style.cssText='background:#fff;border-radius:8px;padding:6px 8px;display:flex;align-items:center;justify-content:center;flex:0 1 210px;min-width:0;width:210px;max-width:40%;height:auto;overflow:visible;box-sizing:border-box';
  setLogo(wrap);
 }
 [20,100,300,800,1600,2800].forEach(ms=>setTimeout(apply,ms));
})();
