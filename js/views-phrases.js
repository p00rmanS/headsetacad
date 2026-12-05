/* Phrasebook: every "say it four ways" situation on one searchable page, with a listen button. */
const PH={mode:"en",q:"",g:"0"};
const PH_FAV="headset-phrase-favs-v1";
const phFavs=()=>{ try{ return JSON.parse(localStorage.getItem(PH_FAV))||[]; }catch(e){ return []; } };
const PH_GROUPS={1:"Opening and verifying",2:"Empathy and ownership",3:"Solving and “You can…”",4:"Closing and calming"};
function phSpeak(text,lang){
  try{
    if(!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text); u.lang=lang; u.rate=0.95; speechSynthesis.speak(u);
  }catch(e){}
}
function phRows(){
  /* Tagalog rows are shaped [title, use, options]; give them the same shape as the others (group 0). */
  const V=PH.mode==="tl"?(window.VARIANTS_TL||[]).map(r=>[0,r[0],r[1],r[2]]):(window.VARIANTS||[]); const q=PH.q.trim().toLowerCase();
  const fav=PH.g==="fav"?phFavs():null;
  return V.filter(r=>(PH.mode==="tl"&&!fav||PH.g==="0"||(fav?r[3].some(o=>fav.includes(o[0])):String(r[0])===PH.g))&&(!q||(r[1]+" "+r[2]+" "+r[3].map(o=>o[0]+" "+o[1]).join(" ")).toLowerCase().includes(q)));
}
function phList(){
  const rows=phRows(); const es=PH.mode==="es"; const favs=phFavs();
  const lang=es?"es-ES":PH.mode==="tl"?"fil-PH":"en-US";
  if(!rows.length) return `<p class="muted">${PH.g==="fav"?"No favorites yet in this language. Tap the star on any line.":"No phrases match. Try another word, like “hold”, “sorry” or “can”."}</p>`;
  return rows.map(r=>`<div class="panel" style="margin:0 0 12px">
    <span class="label">${esc(PH_GROUPS[r[0]]||"Tagalog")}</span>
    <h3 style="margin:4px 0 2px">${esc(r[1])}</h3>
    <p class="muted" style="margin:0 0 8px">${esc(r[2])}</p>
    ${r[3].filter(o=>PH.g!=="fav"||favs.includes(o[0])).map((o,i)=>`<div style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--line,rgba(128,128,128,.25))">
      <b style="min-width:18px">${i+1}</b>
      <div style="flex:1"><div>${esc(es?o[1]:o[0])}</div><div class="muted" style="font-size:13.5px">${esc(es?o[0]:o[1])}</div></div>
      <button class="btn sm" data-fav="${esc(o[0])}" title="Favorite" aria-pressed="${favs.includes(o[0])}">${favs.includes(o[0])?"★":"☆"}</button>
      <button class="btn sm" data-say="${esc(es?o[1]:o[0])}" data-lang="${lang}" title="Listen">Listen</button>
    </div>`).join("")}
  </div>`).join("");
}
function viewPhrases(){
  const n=(window.VARIANTS||[]).length;
  return `<div class="hero" style="padding:0 0 12px"><h1 style="margin:0 0 6px">Phrasebook: say it four ways</h1>
  <p class="muted" style="margin:0">${n} situations, four options each, in English with Spanish (or Spanish with English). Pick a different one each call so you never sound like a recording.</p></div>
  <div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0 14px">
    <input id="phq" type="search" placeholder="Search: hold, sorry, you can, supervisor…" value="${esc(PH.q)}" style="flex:1;min-width:200px;padding:9px 11px;border-radius:8px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit">
    <select id="phg" style="padding:9px;border-radius:8px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit">
      <option value="0">All groups</option><option value="fav" ${PH.g==="fav"?"selected":""}>★ My favorites</option>${Object.keys(PH_GROUPS).map(k=>`<option value="${k}" ${PH.g===k?"selected":""}>${esc(PH_GROUPS[k])}</option>`).join("")}
    </select>
    <button class="btn sm" id="phmode">${{en:"English first",es:"Spanish first",tl:"Tagalog first"}[PH.mode]} (switch)</button>
    <button class="btn sm" id="phrand">Surprise me</button>
  </div>
  <div id="phlist">${phList()}</div>`;
}
function bindPhrases(){
  const redraw=()=>{ $("#phlist").innerHTML=phList(); };
  $("#phq").oninput=e=>{ PH.q=e.target.value; redraw(); };
  $("#phg").onchange=e=>{ PH.g=e.target.value; redraw(); };
  $("#phmode").onclick=()=>{ PH.mode={en:"es",es:"tl",tl:"en"}[PH.mode]; if(PH.g!=="fav") PH.g="0"; PH.q=""; route(); };
  $("#phrand").onclick=()=>{ const rows=phRows(); if(!rows.length) return; const r=rows[Math.floor(Math.random()*rows.length)]; PH.q=""; PH.g=PH.mode==="tl"?"0":String(r[0]); $("#phg").value=PH.g; $("#phlist").innerHTML=phList(); const cards=[...document.querySelectorAll("#phlist .panel")]; const i=phRows().indexOf(r); if(cards[i]) cards[i].scrollIntoView({behavior:"smooth",block:"center"}); };
  $("#phlist").onclick=e=>{
    const b=e.target.closest("[data-say]"); if(b) phSpeak(b.dataset.say,b.dataset.lang);
    const f=e.target.closest("[data-fav]"); if(f){ let a=phFavs(); const k=f.dataset.fav; a=a.includes(k)?a.filter(x=>x!==k):[...a,k]; try{ localStorage.setItem(PH_FAV,JSON.stringify(a)); }catch(x){} redraw(); }
  };
}
