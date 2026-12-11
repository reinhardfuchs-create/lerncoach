/* Lerncoach | Lernstand in der Cloud
   window.LCSync.get(kid,key) → {ts,data}|null   window.LCSync.put(kid,key,data) → {ok,ts}
   Fehler (offline, kein Server) werfen eine Exception; die Seiten speichern dann lokal weiter und versuchen es später. */
window.LCSync=(()=>{
 const base=(()=>{try{return new URL("/api/sync",location.origin).href}catch(e){return"/api/sync"}})();
 const ok=()=>location.protocol==="http:"||location.protocol==="https:";
 async function get(kid,key){if(!ok())throw new Error("lokal");const r=await fetch(`${base}?kid=${encodeURIComponent(kid)}&key=${encodeURIComponent(key)}`,{cache:"no-store",credentials:"same-origin"});if(!r.ok)throw new Error("HTTP "+r.status);const ct=r.headers.get("content-type")||"";if(!ct.includes("json"))throw new Error("keine Cloud");return r.json()}
 async function put(kid,key,data){if(!ok())throw new Error("lokal");const body=JSON.stringify({data});const r=await fetch(`${base}?kid=${encodeURIComponent(kid)}&key=${encodeURIComponent(key)}`,{method:"PUT",headers:{"content-type":"application/json"},body,credentials:"same-origin",keepalive:body.length<60000});if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}
 return{get,put}})();
