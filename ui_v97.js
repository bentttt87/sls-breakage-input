// SLS Breakage Input v105 — lightweight UI guard. No recursive DOM observer.
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  function enforce(){
    const ba=$('baPickerBtn');if(ba){ba.style.display='';ba.textContent='⬇ Download BA + Foto'}
    const badge=$('buildBadge');if(badge)badge.textContent='v105';
  }
  [40,180,500,1200,2500].forEach(ms=>setTimeout(enforce,ms));
  document.addEventListener('click',e=>{if(['refreshBtn','newBtn','logisticsBtn'].includes(e.target?.id))setTimeout(enforce,120)},false);
})();