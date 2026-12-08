// SLS Breakage Input v120 — SPV motif type + automatic factory from Batch/Series.
(function(){
  'use strict';
  if(window.__SLS_BREAKAGE_REFINEMENT_V120__) return;
  window.__SLS_BREAKAGE_REFINEMENT_V120__=true;
  const $=id=>document.getElementById(id);
  const up=v=>String(v??'').trim().toUpperCase();

  function deriveFactory(series){
    const p=up(series).charAt(0);
    return p==='S'?'SRKI':p==='R'?'RCI':'';
  }
  function isSpv(){try{return !!ACCESS?.can_submit_approve&&!ACCESS?.is_master}catch(_){return false}}

  function hideFactoryField(inputId,seriesId,noteId){
    const el=$(inputId),series=$(seriesId); if(!el||!series)return;
    const factory=deriveFactory(series.value);
    if(factory)el.value=factory;
    const field=el.closest('.field'); if(field)field.style.display='none';
    const sField=series.closest('.field');
    if(sField&&!$(noteId)){
      sField.insertAdjacentHTML('beforeend','<div id="'+noteId+'" class="smallnote" style="margin-top:5px;color:#52647a">Pabrik Asal otomatis dari Batch/Series: <b>'+(factory||'menunggu awalan S/R')+'</b></div>');
    }else if($(noteId)){
      const next='Pabrik Asal otomatis dari Batch/Series: <b>'+(factory||'menunggu awalan S/R')+'</b>';if($(noteId).innerHTML!==next)$(noteId).innerHTML=next;
    }
  }
  function relabelRemark(){
    ['fCauseDetail','cCauseDetail'].forEach(id=>{
      const el=$(id),field=el?.closest('.field'); if(!field)return;
      const l=field.querySelector('label'); if(l&&l.textContent!=='Remark / Keterangan')l.textContent='Remark / Keterangan';
    });
  }
  function syncAutoFactory(){
    hideFactoryField('fFactory','fSeries','autoFactoryNote120');
    hideFactoryField('cFactory','cSeries','autoFactoryNoteC120');
    relabelRemark();
  }

  // Ensure payload always carries derived factory even though user no longer inputs it.
  try{
    const baseFormData=formData;
    formData=function(){
      const d=baseFormData.apply(this,arguments)||{};
      const factory=deriveFactory($('fSeries')?.value||d.series||d.ceramic_series||'');
      if(factory)d.factory=factory;
      return d;
    };
    window.formData=formData;
  }catch(_){}

  // Auto-sync hidden factory whenever Batch/Series changes.
  document.addEventListener('input',e=>{
    if(e.target?.id==='fSeries'){
      const f=$('fFactory'); if(f){const v=deriveFactory(e.target.value);if(v)f.value=v;}
      syncAutoFactory();
    }
    if(e.target?.id==='cSeries'){
      const f=$('cFactory'); if(f){const v=deriveFactory(e.target.value);if(v)f.value=v;}
      syncAutoFactory();
    }
  },true);
  document.addEventListener('change',e=>{
    if(['fSeries','cSeries'].includes(e.target?.id))syncAutoFactory();
  },true);

  function addSpvMotifDropdowns(){
    if(!isSpv())return;
    const body=$('historyBody');if(!body)return;
    const rows=Array.isArray(INCIDENTS)?INCIDENTS:[];
    for(const tr of body.querySelectorAll('tr')){
      const td=tr.lastElementChild;if(!td)continue;
      const button=tr.querySelector('[onclick*="viewIncident("]');
      const id=button?.getAttribute('onclick')?.match(/viewIncident\((\d+)\)/)?.[1];
      if(!id)continue;
      const r=rows.find(x=>Number(x.incident_id)===Number(id));if(!r)continue;
      let badge=td.querySelector('[data-motif-v120]');
      if(!badge){badge=document.createElement('div');badge.dataset.motifV120='1';badge.style.cssText='font-size:11px;font-weight:700;color:#235783;margin-bottom:5px;text-align:right';td.prepend(badge);}
      const label=(r.motif_type||'Review Required')+' · Otomatis';
      if(badge.textContent!==label)badge.textContent=label;
    }
  }

  try{
    const baseRenderHistory=renderHistory;
    renderHistory=function(){
      const r=baseRenderHistory.apply(this,arguments);
      setTimeout(()=>{addSpvMotifDropdowns();syncAutoFactory();},0);
      return r;
    };
    window.renderHistory=renderHistory;
  }catch(_){}

  // Re-run after dynamic modal/history render.
  const obs=new MutationObserver(()=>setTimeout(()=>{syncAutoFactory();addSpvMotifDropdowns();},0));
  obs.observe(document.body,{childList:true,subtree:true});
  [80,250,700,1500,3000].forEach(ms=>setTimeout(()=>{
    syncAutoFactory();addSpvMotifDropdowns();
    const b=$('buildBadge');if(b)b.textContent='v120';
  },ms));
})();