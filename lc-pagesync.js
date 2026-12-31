/* Lerncoach | Lernstand einer Lernseite in der Cloud (pro Kind)
   Einbinden nach lc-sync.js: <script src="../lc-pagesync.js" data-kid="lorenz" data-keys="lc-en-sa"></script>
   data-keys = localStorage-Schlüssel der Seite (mit Leerzeichen getrennt). Cloud-Schlüssel: page-<Dateiname>.
   Regel: der neuere Stand gewinnt (Zeitstempel lc-pts:<seite>). Ist die Cloud neuer, wird sie übernommen und die Seite einmal neu geladen.
   Im Testmodus (lc-sync.js) passiert nichts. */
(()=>{
 const me=document.currentScript;if(!me||!window.LCSync)return;
 const kid=me.dataset.kid,keys=(me.dataset.keys||"").split(/\s+/).filter(Boolean);if(!kid||!keys.length)return;
 const page=(me.dataset.page||location.pathname.split("/").pop().replace(/\.html?$/,"")).toLowerCase().replace(/[^a-z0-9-]/g,"-");
 const CK="page-"+page,TSK="lc-pts:"+page;
 const raw=Storage.prototype.setItem,rawRm=Storage.prototype.removeItem;
 const lts=()=>+(localStorage.getItem(TSK)||0);
 let timer=null,busy=false,dirty=false;
 const collect=()=>{const o={};for(const k of keys){const v=localStorage.getItem(k);if(v!==null)o[k]=v}return o};
 async function push(){if(LCSync.test()||window.__lcEnding||!lts()){dirty=false;return}if(busy){dirty=true;return}busy=true;dirty=false;
  try{await LCSync.put(kid,CK,{ts:lts(),keys:collect()})}catch(e){dirty=true}busy=false;if(dirty)schedule()}
 const schedule=()=>{clearTimeout(timer);timer=setTimeout(push,1500)};
 /* Änderungen der Seite erkennen */
 const mark=()=>{if(LCSync.test()||window.__lcEnding)return;raw.call(localStorage,TSK,String(Date.now()));schedule()};
 Storage.prototype.setItem=function(k,v){raw.call(this,k,v);if(this===localStorage&&keys.includes(k))mark()};
 Storage.prototype.removeItem=function(k){rawRm.call(this,k);if(this===localStorage&&keys.includes(k))mark()};
 async function pull(first){if(LCSync.test())return;let r;try{r=await LCSync.get(kid,CK)}catch(e){return}
  const d=r&&r.data;if(!d||!d.keys){if(first&&lts())schedule();return}
  if((d.ts||0)>lts()){for(const k of keys){if(k in d.keys)raw.call(localStorage,k,d.keys[k]);else rawRm.call(localStorage,k)}raw.call(localStorage,TSK,String(d.ts||Date.now()));
   const g="lc-pulled:"+page+":"+d.ts;if(!sessionStorage.getItem(g)){sessionStorage.setItem(g,"1");location.reload()}}
  else if(lts()>(d.ts||0))schedule()}
 pull(true);
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){if(timer){clearTimeout(timer);push()}}else pull(false)});
 window.addEventListener("online",()=>pull(false));
})();
