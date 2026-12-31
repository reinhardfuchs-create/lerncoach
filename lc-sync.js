/* Lerncoach | Lernstand in der Cloud
   window.LCSync.get(kid,key) → {ts,data}|null   window.LCSync.put(kid,key,data) → {ok,ts}
   Fehler (offline, kein Server) werfen eine Exception; die Seiten speichern dann lokal weiter und versuchen es später.
   Testmodus (für Eltern, die testen): einmal …/?test=1 öffnen → auf diesem Gerät wird nichts online gespeichert oder geladen.
   Beenden mit „Testmodus beenden“ im Hinweisband (oder …/?test=0): Testdaten dieses Geräts werden gelöscht, dann gilt wieder der echte Stand. */
window.LCSync=(()=>{
 const base=(()=>{try{return new URL("/api/sync",location.origin).href}catch(e){return"/api/sync"}})();
 const ok=()=>location.protocol==="http:"||location.protocol==="https:";
 const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
 const q=new URLSearchParams(location.search).get("test");
 if(q==="1")ls("lc-testmode","1");
 const test=()=>ls("lc-testmode")==="1";
 /* Testdaten löschen: Lernstand der Kinder auf diesem Gerät (Ray und Notizen bleiben) */
 function clearTest(){try{const del=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(lc-(best-|en-sa|fr-sa|de-|it-|phys-|gesch-|fr-elsa|pts:)|vt-prog2-(elsa|lorenz)$|vt-sum-(elsa|lorenz)$|vt-prog2$)/.test(k))del.push(k)}del.forEach(k=>localStorage.removeItem(k))}catch(e){}}
 function endTest(){window.__lcEnding=true;clearTest();ls("lc-testmode",null);const u=new URL(location.href);u.searchParams.delete("test");location.replace(u.href)}
 if(q==="0"&&test())endTest();
 async function get(kid,key){if(test())return null;if(!ok())throw new Error("lokal");const r=await fetch(`${base}?kid=${encodeURIComponent(kid)}&key=${encodeURIComponent(key)}`,{cache:"no-store",credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);const ct=r.headers.get("content-type")||"";if(!ct.includes("json"))throw new Error("keine Cloud");return r.json()}
 async function put(kid,key,data){if(test())return{ok:true,ts:0,test:true};if(!ok())throw new Error("lokal");const body=JSON.stringify({data});const r=await fetch(`${base}?kid=${encodeURIComponent(kid)}&key=${encodeURIComponent(key)}`,{method:"PUT",headers:{"content-type":"application/json"},body,credentials:"same-origin",keepalive:body.length<60000});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
 function banner(){if(!test()||document.getElementById("lc-testband"))return;const d=document.createElement("div");d.id="lc-testband";
  d.style.cssText="position:fixed;top:0;left:0;right:0;z-index:9999;background:#ffd84d;color:#222;font:600 14px/1.3 system-ui,sans-serif;padding:6px 10px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;box-shadow:0 2px 6px rgba(0,0,0,.2)";
  d.innerHTML='🧪 Testmodus: Auf diesem Gerät wird nichts online gespeichert. <button type="button" style="font:inherit;padding:3px 10px;border-radius:6px;border:1px solid #222;background:#fff;cursor:pointer">Testmodus beenden</button>';
  d.querySelector("button").onclick=()=>{if(confirm("Testmodus beenden? Deine Testdaten auf diesem Gerät werden gelöscht. Danach wird wieder der echte Lernstand der Kinder geladen."))endTest()};
  document.body.appendChild(d);document.body.style.paddingTop=(d.offsetHeight)+"px"}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",banner);else banner();
 return{get,put,test}})();
