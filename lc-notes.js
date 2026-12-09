/* Lerncoach | Textmarker und handschriftliche Notizen
   Wird in jede Lernseite (themen/*.html) mit <script src="../lc-notes.js" defer></script> eingebunden.
   Gespeichert wird im Browser (localStorage), getrennt pro Lernseite:
   lc-hl:<seite>  Markierungen (Textstelle + Farbe)
   lc-nt:<seite>:<kapitel>  Notizen (Striche, Höhe) */
(function(){
"use strict";
const PAGE=(location.pathname.split("/").pop()||"seite").replace(/\.html?$/,"");
const KH="lc-hl:"+PAGE;
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast("Speicher voll: bitte ein paar alte Notizen löschen.");return false}}};
const COL={g:["Gelb","#ffe066"],n:["Grün","#a6e9b4"],p:["Pink","#ffb8d6"],b:["Blau","#a9d4ff"]};
const SKIP="button,input,textarea,select,svg,nav,.topbar,.quiz,.game,.lcn,.lcbar,.lclist,[role=button],[contenteditable],script,style,.opts,.years,.filt,#ptw,#pt";

/* ---------- Styles ---------- */
const css=`
mark.lch{color:#111;border-radius:3px;padding:0 1px;box-decoration-break:clone;-webkit-box-decoration-break:clone;cursor:pointer}
mark.lch[data-c=g]{background:#ffe066}mark.lch[data-c=n]{background:#a6e9b4}mark.lch[data-c=p]{background:#ffb8d6}mark.lch[data-c=b]{background:#a9d4ff}
.lcbar{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:50;display:none;align-items:center;gap:8px;background:#1d2730;color:#fff;border-radius:999px;padding:8px 10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:600 15px "Source Sans 3",system-ui,sans-serif;max-width:calc(100vw - 20px)}
.lcbar.on{display:flex}
.lcbar span{padding:0 6px;white-space:nowrap}
.lcbar button{font:inherit;border:0;border-radius:999px;min-width:44px;min-height:44px;cursor:pointer}
.lcbar .sw{width:44px;border:3px solid #fff}
.lcbar .tx{background:#3a4652;color:#fff;padding:0 14px}
.lcfab{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;font:600 15px "Source Sans 3",system-ui,sans-serif;background:var(--sea,#9a2f5a);color:#fff;border:0;border-radius:999px;padding:10px 16px;min-height:44px;box-shadow:0 4px 16px rgba(0,0,0,.25);cursor:pointer;display:none}
.lcfab.on{display:block}
.lclist{position:fixed;inset:auto 10px calc(70px + env(safe-area-inset-bottom)) auto;width:min(420px,calc(100vw - 20px));max-height:65vh;overflow:auto;z-index:45;background:var(--card,#fff);color:var(--ink,#111);border:1.5px solid var(--line,#ccc);border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.3);padding:12px 14px;display:none;font:16px/1.45 "Source Sans 3",system-ui,sans-serif}
.lclist.on{display:block}
.lclist h4{margin:4px 0 8px;font:700 21px "Barlow Condensed",system-ui,sans-serif;color:var(--sea,#9a2f5a)}
.lclist a{display:block;text-decoration:none;color:inherit;padding:8px 10px;border-radius:8px;margin:4px 0;border-left:6px solid var(--c)}
.lclist a:hover{background:var(--tint,#f3f3f3)}
.lclist small{display:block;color:var(--mute,#666);font-size:13px}
.lcn{margin-top:22px;border:2px solid var(--line,#ccc);border-radius:12px;background:var(--card,#fff)}
.lcn>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;min-height:48px;padding:6px 14px;font:700 19px "Barlow Condensed",system-ui,sans-serif;color:var(--sea,#9a2f5a)}
.lcn>summary::-webkit-details-marker{display:none}
.lcn>summary::after{content:"▾";margin-left:auto;transition:transform .2s}
.lcn[open]>summary::after{transform:rotate(180deg)}
.lcn>summary small{font:600 14px "Source Sans 3",system-ui,sans-serif;color:var(--mute,#666)}
.lcn .tb{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 10px;align-items:center}
.lcn .tb button{font:600 14px "Source Sans 3",system-ui,sans-serif;color:var(--ink,#111);background:var(--card,#fff);border:1.5px solid var(--line,#ccc);border-radius:10px;min-width:44px;min-height:44px;padding:0 10px;cursor:pointer}
.lcn .tb button[aria-pressed=true]{border-color:var(--sea,#9a2f5a);box-shadow:inset 0 0 0 2px var(--sea,#9a2f5a)}
.lcn .tb .pc{width:44px;padding:0;display:grid;place-items:center}
.lcn .tb .pc i{display:block;width:22px;height:22px;border-radius:50%;background:var(--pc)}
.lcn .tb .sep{width:1px;height:30px;background:var(--line,#ccc);margin:0 2px}
.lcn .pad{position:relative;margin:0 12px 12px;border-radius:10px;overflow:hidden;background:#fffdf6;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 31px,#dfe6ee 31px,#dfe6ee 32px)}
.lcn canvas{display:block;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:crosshair}
.lcn .hint{padding:0 14px 10px;font:14px "Source Sans 3",system-ui,sans-serif;color:var(--mute,#666)}
.lctoast{position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:60;background:#1d2730;color:#fff;border-radius:12px;padding:12px 16px;font:600 15px/1.4 "Source Sans 3",system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);max-width:min(560px,calc(100vw - 24px));display:flex;gap:12px;align-items:center}
.lctoast button{font:inherit;background:#fff;color:#1d2730;border:0;border-radius:8px;min-height:40px;padding:0 12px;cursor:pointer;flex:none}
.lcmmb{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;font:700 16px "Source Sans 3",system-ui,sans-serif;background:#ffe066;color:#1d2730;border:2px solid #1d2730;border-radius:999px;padding:10px 18px;min-height:48px;box-shadow:0 4px 16px rgba(0,0,0,.25);cursor:pointer}
body.lc-mm section[id]{touch-action:pan-y;-webkit-user-select:none;user-select:none;cursor:text}
body.lc-mm.lc-pen section[id]{touch-action:none}
body.lc-mm section[id] .lcn canvas{touch-action:none}
.lcbar .tx:disabled{opacity:.45}
::highlight(lcprev){background-color:var(--lcprev,#ffe066);color:#111}
.lcbar.lcmm .sw[aria-pressed=true]{transform:scale(1.12)}
@media print{.lcmmb{display:none!important}}
@media print{.lcbar,.lcfab,.lclist,.lcn .tb,.lcn .hint{display:none!important}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

let toastT;
function toast(msg,btn){const old=document.querySelector(".lctoast");if(old)old.remove();const d=document.createElement("div");d.className="lctoast";d.setAttribute("role","status");d.innerHTML=`<span></span>`;d.firstChild.textContent=msg;
 const b=document.createElement("button");b.type="button";b.textContent=btn||"OK";b.onclick=()=>d.remove();d.appendChild(b);document.body.appendChild(d);clearTimeout(toastT);if(!btn)toastT=setTimeout(()=>d.remove(),3500)}

/* =================== TEXTMARKER =================== */
function rootOf(n){const e=n.nodeType===1?n:n.parentElement;return e&&e.closest("section[id]")}
function skipped(n){const e=n.nodeType===1?n:n.parentElement;return !e||!!e.closest(SKIP)}
function texts(root){const out=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>skipped(t)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let t,pos=0;while(t=w.nextNode()){out.push([t,pos]);pos+=t.data.length}return out}
const joined=L=>L.map(([t])=>t.data).join("");

function rangeToOffsets(range,root){const L=texts(root);let s=-1,e=-1;
 for(const [t,p] of L){if(!range.intersectsNode(t))continue;const a=t===range.startContainer?range.startOffset:0,b=t===range.endContainer?range.endOffset:t.data.length;if(b<=a)continue;if(s<0)s=p+a;e=p+b}
 return s<0?null:{s,e,L}}

function wrap(root,s,e,id,c){const L=texts(root);const parts=[];
 for(const [t,p] of L){const ts=p,te=p+t.data.length;if(te<=s||ts>=e)continue;parts.push([t,Math.max(s,ts)-ts,Math.min(e,te)-ts])}
 for(const [t,a,b] of parts){if(!t.data.slice(a,b).trim()&&parts.length>1)continue;let mid=t;if(a>0)mid=t.splitText(a);if(b-a<mid.data.length)mid.splitText(b-a);const m=document.createElement("mark");m.className="lch";m.dataset.id=id;m.dataset.c=c;mid.parentNode.insertBefore(m,mid);m.appendChild(mid)}
 return parts.length>0}

function locate(text,h){const q=h.q;if(!q)return -1;let best=-1,score=-1,i=text.indexOf(q);
 while(i>=0){let sc=0;const pre=text.slice(Math.max(0,i-h.pre.length),i),suf=text.slice(i+q.length,i+q.length+h.suf.length);if(pre===h.pre)sc+=2;else if(h.pre&&pre.endsWith(h.pre.slice(-10)))sc+=1;if(suf===h.suf)sc+=2;else if(h.suf&&suf.startsWith(h.suf.slice(0,10)))sc+=1;sc-=Math.abs(i-h.s)/1e6;if(sc>score){score=sc;best=i}i=text.indexOf(q,i+1)}
 return best}

let HL=ls.get(KH,[]);
function restore(){let lost=0;for(const h of HL){const root=document.getElementById(h.r);if(!root||root.querySelector(`mark.lch[data-id="${h.id}"]`))continue;const txt=joined(texts(root)),i=locate(txt,h);if(i<0){lost++;continue}wrap(root,i,i+h.q.length,h.id,h.c)}updFab()}

function addHL(range,c){const root=rootOf(range.commonAncestorContainer);if(!root)return;const o=rangeToOffsets(range,root);if(!o)return;const txt=joined(o.L),q=txt.slice(o.s,o.e);if(!q.trim())return;
 const id="h"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);const h={id,r:root.id,c,q,s:o.s,pre:txt.slice(Math.max(0,o.s-32),o.s),suf:txt.slice(o.e,o.e+32)};
 HL.push(h);ls.set(KH,HL);wrap(root,o.s,o.e,id,c);updFab();return id}
function delHL(id){for(const m of document.querySelectorAll(`mark.lch[data-id="${id}"]`)){const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);m.remove();p.normalize()}HL=HL.filter(h=>h.id!==id);ls.set(KH,HL);updFab()}
function recolor(id,c){for(const m of document.querySelectorAll(`mark.lch[data-id="${id}"]`))m.dataset.c=c;const h=HL.find(x=>x.id===id);if(h){h.c=c;ls.set(KH,HL)}}

/* Leiste unten */
const bar=document.createElement("div");bar.className="lcbar";bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Textmarker");document.body.appendChild(bar);
let lastRange=null,curMark=null;
function showBar(mode){bar.innerHTML="";const lab=document.createElement("span");lab.textContent=mode==="new"?"🖍 Markieren:":"Markierung:";bar.appendChild(lab);
 for(const [k,[n,col]] of Object.entries(COL)){const b=document.createElement("button");b.type="button";b.className="sw";b.style.background=col;b.setAttribute("aria-label",n);b.dataset.c=k;bar.appendChild(b)}
 if(mode==="old"){const d=document.createElement("button");d.type="button";d.className="tx";d.dataset.a="del";d.textContent="🗑 Entfernen";bar.appendChild(d)}
 const x=document.createElement("button");x.type="button";x.className="tx";x.dataset.a="x";x.setAttribute("aria-label","Schließen");x.textContent="✕";bar.appendChild(x);bar.classList.add("on");bar.dataset.mode=mode}
function hideBar(){bar.classList.remove("on");curMark=null}
bar.addEventListener("pointerdown",e=>e.preventDefault());
bar.addEventListener("mousedown",e=>e.preventDefault());
bar.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.a==="x"){hideBar();return}
 if(bar.dataset.mode==="old"&&curMark){if(b.dataset.a==="del")delHL(curMark);else if(b.dataset.c)recolor(curMark,b.dataset.c);hideBar();return}
 if(b.dataset.c&&lastRange){const nid=addHL(lastRange,b.dataset.c);if(nid)undoStack.push(nid);const s=getSelection();if(s)s.removeAllRanges();lastRange=null;hideBar();if(!ls.get("lc-hl-tip",0)){ls.set("lc-hl-tip",1);toast("Markiert! Antippen der Markierung: Farbe ändern oder entfernen. Alle Markierungen: Knopf unten rechts.")}}});
document.addEventListener("selectionchange",()=>{if(mmOn)return;const s=getSelection();if(!s||s.rangeCount===0||s.isCollapsed){if(bar.dataset.mode==="new")setTimeout(()=>{const s2=getSelection();if(!s2||s2.isCollapsed)hideBar()},250);return}
 const r=s.getRangeAt(0),a=rootOf(r.startContainer),b=rootOf(r.endContainer);if(!a||a!==b||skipped(r.commonAncestorContainer))return;
 if(!r.toString().trim())return;lastRange=r.cloneRange();showBar("new")});
document.addEventListener("click",e=>{const m=e.target.closest&&e.target.closest("mark.lch");if(!m)return;const s=getSelection();if(s&&!s.isCollapsed)return;curMark=m.dataset.id;showBar("old")});

/* =================== MARKER-MODUS (über den Text streichen) =================== */
const mmBtn=document.createElement("button");mmBtn.type="button";mmBtn.className="lcmmb";mmBtn.textContent="🖍 Markieren";document.body.appendChild(mmBtn);
const mmBar=document.createElement("div");mmBar.className="lcbar lcmm";mmBar.setAttribute("role","toolbar");mmBar.setAttribute("aria-label","Marker-Modus");document.body.appendChild(mmBar);
let undoStack=[],mmOn=false,mmCol=ls.get("lc-mm-col","g");
function mmDraw(){mmBar.innerHTML=`<span>🖍 Streichen:</span>`+Object.entries(COL).map(([k,[n,c]])=>`<button type="button" class="sw" data-c="${k}" aria-label="${n}" aria-pressed="${k===mmCol}" style="background:${c}${k===mmCol?";outline:3px solid #ffd34d;outline-offset:2px":""}"></button>`).join("")+`<button type="button" class="tx" data-a="undo" aria-label="Letzte Markierung rückgängig"${undoStack.length?"":" disabled"}>↶ Zurück</button><button type="button" class="tx" data-a="off">Fertig</button>`}
function mmSet(on){mmOn=on;document.body.classList.toggle("lc-mm",on);document.body.classList.toggle("lc-pen",!!penSeen);mmBar.classList.toggle("on",on);mmBtn.style.display=on?"none":"";fab.style.visibility=on?"hidden":"";if(on){hideBar();mmDraw();if(!ls.get("lc-mm-tip",0)){ls.set("lc-mm-tip",1);toast("Marker an: Mit dem Stift (oder Finger, waagrecht) über den Text streichen. Zum Scrollen mit dem Finger senkrecht wischen. „Fertig“ schaltet den Marker aus.","Los geht's")}}}
mmBtn.onclick=()=>mmSet(true);
mmBar.addEventListener("pointerdown",e=>e.preventDefault());
mmBar.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.a==="off"){mmSet(false);return}if(b.dataset.a==="undo"){const id=undoStack.pop();if(id)delHL(id);mmDraw();return}if(b.dataset.c){mmCol=b.dataset.c;ls.set("lc-mm-col",mmCol);mmDraw()}});

function caretAt(x,y){if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);return p&&p.offsetNode?[p.offsetNode,p.offset]:null}if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);return r?[r.startContainer,r.startOffset]:null}return null}
const WORD=/[\p{L}\p{N}\-]/u;
function snap(r){const s=r.startContainer,e=r.endContainer;if(s.nodeType===3){let o=r.startOffset;while(o>0&&WORD.test(s.data[o-1]))o--;r.setStart(s,o)}if(e.nodeType===3){let o=r.endOffset;while(o<e.data.length&&WORD.test(e.data[o]))o++;r.setEnd(e,o)}return r}
function mkRange(a,b){const r=document.createRange();try{r.setStart(a[0],a[1]);r.setEnd(b[0],b[1]);if(r.collapsed&&!(a[0]===b[0]&&a[1]===b[1])){r.setStart(b[0],b[1]);r.setEnd(a[0],a[1])}}catch(e){return null}return snap(r)}
const HLAPI=!!(window.CSS&&CSS.highlights&&window.Highlight);
function preview(r){if(HLAPI){CSS.highlights.delete("lcprev");if(r){document.documentElement.style.setProperty("--lcprev",COL[mmCol][1]);CSS.highlights.set("lcprev",new Highlight(r))}}else{const s=getSelection();s.removeAllRanges();if(r)s.addRange(r)}}
let drag=null,mom=0;
document.addEventListener("pointerdown",e=>{if(!mmOn||e.button>0)return;const sec=e.target.closest&&e.target.closest("section[id]");if(!sec||e.target.closest(".lcn,.lcbar"))return;
 if(e.pointerType==="pen"&&!penSeen){penSeen=1;ls.set("lc-pen",1);document.body.classList.add("lc-pen")}
 cancelAnimationFrame(mom);
 const onText=!skipped(e.target);
 const fingerScroll=e.pointerType==="touch"&&(penSeen||!onText);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,ly:e.clientY,lt:performance.now(),v:0,mode:fingerScroll?"scroll":(e.pointerType==="touch"?"undecided":"mark"),sec,start:onText?caretAt(e.clientX,e.clientY):null,range:null,moved:false}},true);
document.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<8)return;drag.moved=true;
 if(drag.mode==="undecided")drag.mode=Math.abs(dy)>Math.abs(dx)*1.4?"scroll":"mark";
 if(drag.mode==="scroll"){if(!document.body.classList.contains("lc-pen"))return;const now=performance.now(),d=e.clientY-drag.ly;window.scrollBy({top:-d,behavior:"instant"});drag.v=-d/Math.max(1,now-drag.lt);drag.ly=e.clientY;drag.lt=now;return}
 if(!drag.start)return;const c=caretAt(e.clientX,e.clientY);if(!c)return;const r=mkRange(drag.start,c);if(!r)return;
 if(rootOf(r.startContainer)!==drag.sec||rootOf(r.endContainer)!==drag.sec)return;drag.range=r;preview(r);e.preventDefault()},true);
function dragEnd(e){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;
 if(d.mode==="scroll"&&d.moved){if(!document.body.classList.contains("lc-pen"))return;let v=d.v*16;const step=()=>{if(Math.abs(v)<.5)return;window.scrollBy({top:v,behavior:"instant"});v*=.95;mom=requestAnimationFrame(step)};mom=requestAnimationFrame(step);return}
 preview(null);if(d.mode==="mark"&&d.range&&!d.range.collapsed&&d.range.toString().trim()){const id=addHL(d.range,mmCol);if(id){undoStack.push(id);mmDraw()}const s=getSelection();if(s)s.removeAllRanges()}}
document.addEventListener("pointerup",dragEnd,true);document.addEventListener("pointercancel",dragEnd,true);
document.addEventListener("click",e=>{if(mmOn&&e.target.closest&&e.target.closest("section[id]")&&!e.target.closest("mark.lch,button,a,summary,input,textarea,select,[role=button],.lcn,label"))e.stopPropagation()},true);

/* Übersicht aller Markierungen */
const fab=document.createElement("button");fab.type="button";fab.className="lcfab";document.body.appendChild(fab);
const list=document.createElement("div");list.className="lclist";list.setAttribute("role","dialog");list.setAttribute("aria-label","Meine Markierungen");document.body.appendChild(list);
function secTitle(id){const s=document.getElementById(id);const h=s&&s.querySelector("h2");return h?h.textContent.trim():id}
function updFab(){fab.textContent=`🖍 Meine Markierungen (${HL.length})`;fab.classList.toggle("on",HL.length>0);if(!HL.length)list.classList.remove("on")}
fab.onclick=()=>{if(list.classList.toggle("on")){const order=[...document.querySelectorAll("section[id]")].map(s=>s.id);const by=[...HL].sort((a,b)=>order.indexOf(a.r)-order.indexOf(b.r)||a.s-b.s);let last="",h="<h4>Meine Markierungen</h4>";
 for(const x of by){if(x.r!==last){h+=`<small style="margin-top:10px;font-weight:700">${esc(secTitle(x.r))}</small>`;last=x.r}h+=`<a href="#" data-id="${x.id}" style="--c:${COL[x.c][1]}">${esc(x.q.length>140?x.q.slice(0,140)+" …":x.q)}</a>`}
 list.innerHTML=h+`<small style="margin-top:10px">Tipp: Antippen springt zur Stelle.</small>`}};
list.addEventListener("click",e=>{const a=e.target.closest("a[data-id]");if(!a)return;e.preventDefault();const m=document.querySelector(`mark.lch[data-id="${a.dataset.id}"]`);
 if(m){let d=m.closest("details");while(d){d.open=true;d=d.parentElement.closest("details")}m.scrollIntoView({behavior:"smooth",block:"center"});m.animate([{outline:"3px solid #111"},{outline:"3px solid transparent"}],{duration:1600})}else toast("Diese Stelle ist gerade ausgeblendet (z. B. Ansicht „Nur Überblick“).");list.classList.remove("on")});
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}

/* =================== NOTIZEN =================== */
/* Großer Speicher für Notizen (IndexedDB), Fallback localStorage */
const IDB=(()=>{let dbp=null;function db(){if(!dbp)dbp=new Promise((res,rej)=>{try{const r=indexedDB.open("lerncoach",1);r.onupgradeneeded=()=>r.result.createObjectStore("notes");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});return dbp}
 return{async get(k){const d=await db();return new Promise((res,rej)=>{const q=d.transaction("notes").objectStore("notes").get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})},
  async set(k,v){const d=await db();return new Promise((res,rej)=>{const t=d.transaction("notes","readwrite");t.objectStore("notes").put(v,k);t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>rej(t.error)})}}})();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
/* Punkte ausdünnen: nur speichern, was mehr als ca. 1 Pixel auseinanderliegt */
function thin(p,min){if(p.length<3)return p;const o=[p[0]];for(let i=1;i<p.length-1;i++){const l=o[o.length-1];if(Math.hypot(p[i][0]-l[0],p[i][1]-l[1])>=min)o.push(p[i])}o.push(p[p.length-1]);return o}
/* Alte Notizen aus localStorage in IndexedDB umziehen (gibt Platz frei) */
async function migrate(){const keys=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("lc-nt:"))keys.push(k)}
 for(const k of keys){try{const D=JSON.parse(localStorage.getItem(k));if(D&&D.s){D.s.forEach(x=>x.p=thin(x.p,.0012));const old=await IDB.get(k).catch(()=>null);if(!old||!old.s||!old.s.length)await IDB.set(k,D);localStorage.removeItem(k)}}catch(e){}}}
const migrated=("indexedDB" in window)?migrate().catch(()=>{}):Promise.resolve();


const PENS=[["Schwarz","#1d2730"],["Blau","#1f56c8"],["Rot","#d1342a"],["Grün","#1d7a4c"]];
let penSeen=ls.get("lc-pen",0);
function notePad(sec){const box=sec.querySelector(":scope > .in")||sec;const key=`lc-nt:${PAGE}:${sec.id}`;
 let D={h:.5,s:[]},useLS=false;
 const det=document.createElement("details");det.className="lcn";
 const n0=D.s.length;det.innerHTML=`<summary>✍️ Meine Notizen <small class="cnt">${n0?"(gespeichert)":"(mit Stift oder Finger schreiben)"}</small></summary>
  <div class="tb" role="toolbar" aria-label="Notiz-Werkzeuge">${PENS.map(([n,c],i)=>`<button type="button" class="pc" data-t="pen" data-c="${c}" aria-label="Stift ${n}" aria-pressed="${i===0}" style="--pc:${c}"><i></i></button>`).join("")}
  <button type="button" data-t="mark" aria-pressed="false" aria-label="Textmarker gelb">🖍 Marker</button><button type="button" data-t="erase" aria-pressed="false">🧽 Radierer</button><span class="sep"></span>
  <button type="button" data-a="undo" aria-label="Rückgängig">↶</button><button type="button" data-a="more">＋ Platz</button><button type="button" data-a="clear">🗑 Löschen</button></div>
  <div class="pad"><canvas></canvas></div><p class="hint">Schreib hier mit Apple Pencil, S Pen oder Finger. Alles wird automatisch gespeichert (nur auf diesem Gerät und in diesem Browser).</p>`;
 if(n0)det.open=true;box.appendChild(det);
 const cv=det.querySelector("canvas"),ctx=cv.getContext("2d"),tb=det.querySelector(".tb");
 let tool="pen",color=PENS[0][1],W=0,cur=null,clearArm=0;
 function size(){const w=cv.parentElement.clientWidth;if(!w)return;W=w;const dpr=window.devicePixelRatio||1;cv.style.height=Math.round(W*D.h)+"px";cv.width=Math.round(W*dpr);cv.height=Math.round(W*D.h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
 function stroke(s){if(!s.p.length)return;ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=s.c;ctx.globalAlpha=s.m?.35:1;ctx.lineWidth=s.w*W;ctx.beginPath();ctx.moveTo(s.p[0][0]*W,s.p[0][1]*W);if(s.p.length===1)ctx.lineTo(s.p[0][0]*W+.1,s.p[0][1]*W);for(let i=1;i<s.p.length;i++)ctx.lineTo(s.p[i][0]*W,s.p[i][1]*W);ctx.stroke();ctx.restore()}
 function draw(){ctx.clearRect(0,0,cv.width,cv.height);for(const s of D.s)stroke(s)}
 let saveT;function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,300)}
 async function saveNow(){D.s.forEach(s=>s.p=thin(s.p,.0012).map(([x,y])=>[+x.toFixed(4),+y.toFixed(4)]));let ok=false;
  if(!useLS){try{await IDB.set(key,D);ok=true}catch(e){useLS=true}}
  if(!ok)ok=ls.set(key,D);det.querySelector(".cnt").textContent=ok?(D.s.length?"(gespeichert)":"(mit Stift oder Finger schreiben)"):"(nicht gespeichert!)"}
 (async()=>{await migrated;let L=null;try{L=await IDB.get(key)}catch(e){useLS=true;L=ls.get(key,null)}
  if(L&&L.s&&L.s.length){D=L;det.open=true;det.querySelector(".cnt").textContent="(gespeichert)";requestAnimationFrame(size)}})();
 function pt(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/W,(e.clientY-r.top)/W]}
 function eraseAt(p){const R=.018;const n=D.s.length;D.s=D.s.filter(s=>!s.p.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<R+s.w/2));if(D.s.length!==n)draw()}
 cv.addEventListener("pointerdown",e=>{if(e.pointerType==="pen"&&!penSeen){penSeen=1;ls.set("lc-pen",1)}
  if(e.pointerType==="touch"&&penSeen)return; /* Handballen ignorieren, wenn ein Stift benutzt wird */
  if(e.button>0)return;e.preventDefault();cv.setPointerCapture(e.pointerId);
  if(tool==="erase"){cur={erase:1};eraseAt(pt(e));return}
  const w=tool==="mark"?.03:(e.pointerType==="pen"?.0035:.0045);cur={c:tool==="mark"?"#f5c400":color,w,m:tool==="mark"?1:0,p:[pt(e)]};D.s.push(cur);draw()});
 cv.addEventListener("pointermove",e=>{if(!cur)return;e.preventDefault();const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
  if(cur.erase){for(const ev of evs)eraseAt(pt(ev));return}
  let added=0;for(const ev of evs){const q=pt(ev),l=cur.p[cur.p.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])>=.0008){cur.p.push(q);added++}}const n=cur.p.length;if(!added)return;if(cur.m)draw();else{ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=cur.c;ctx.lineWidth=cur.w*W;ctx.beginPath();const k=Math.max(0,n-added-1);ctx.moveTo(cur.p[k][0]*W,cur.p[k][1]*W);for(let i=k+1;i<n;i++)ctx.lineTo(cur.p[i][0]*W,cur.p[i][1]*W);ctx.stroke();ctx.restore()}});
 const end=()=>{if(!cur)return;cur=null;save()};cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);
 tb.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.t){tool=b.dataset.t;if(b.dataset.c)color=b.dataset.c;for(const x of tb.querySelectorAll("[data-t]"))x.setAttribute("aria-pressed",x===b);cv.style.cursor=tool==="erase"?"cell":"crosshair";return}
  if(b.dataset.a==="undo"){D.s.pop();draw();save()}
  if(b.dataset.a==="more"){D.h=Math.min(D.h+.35,4);size();save()}
  if(b.dataset.a==="clear"){if(!clearArm){clearArm=1;b.textContent="Wirklich löschen?";setTimeout(()=>{clearArm=0;b.textContent="🗑 Löschen"},3000);return}clearArm=0;b.textContent="🗑 Löschen";D={h:.5,s:[]};size();save()}});
 det.addEventListener("toggle",()=>{if(det.open)size()});
 new ResizeObserver(()=>{if(det.open&&cv.parentElement.clientWidth!==W)size()}).observe(cv.parentElement);
 if(det.open)requestAnimationFrame(size);
}

function init(){for(const s of document.querySelectorAll("section[id]"))notePad(s);
 restore();setTimeout(restore,600);
 if(!ls.get("lc-notes-intro",0)){toast("Neu: ✍️ Text auswählen und eine Farbe tippen = Textmarker. Am Ende jedes Kapitels: „Meine Notizen“ zum Hineinschreiben mit Stift oder Finger.","Alles klar");ls.set("lc-notes-intro",1)}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
