/* Phrasebook: every "say it four ways" situation on one searchable page, with a listen button. */
const PH={mode:"en",q:"",g:"0"};
const PH_GROUPS={1:"Opening and verifying",2:"Empathy and ownership",3:"Solving and “You can…”",4:"Closing and calming"};
function phSpeak(text,lang){
  try{
    if(!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text); u.lang=lang; u.rate=0.95; speechSynthesis.speak(u);
  }catch(e){}
}
function phRows(){
  const V=window.VARIANTS||[]; const q=PH.q.trim().toLowerCase();
  return V.filter(r=>(PH.g==="0"||String(r[0])===PH.g)&&(!q||(r[1]+" "+r[2]+" "+r[3].map(o=>o[0]+" "+o[1]).join(" ")).toLowerCase().includes(q)));
}
function phList(){
  const rows=phRows(); const es=PH.mode==="es";
  if(!rows.length) return `<p class="muted">No phrases match. Try another word, like “hold”, “sorry” or “can”.</p>`;
  return rows.map(r=>`<div class="panel" style="margin:0 0 12px">
    <span class="label">${esc(PH_GROUPS[r[0]]||"")}</span>
    <h3 style="margin:4px 0 2px">${esc(r[1])}</h3>
    <p class="muted" style="margin:0 0 8px">${esc(r[2])}</p>
    ${r[3].map((o,i)=>`<div style="display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--line,rgba(128,128,128,.25))">
      <b style="min-width:18px">${i+1}</b>
      <div style="flex:1"><div>${esc(es?o[1]:o[0])}</div><div class="muted" style="font-size:13.5px">${esc(es?o[0]:o[1])}</div></div>
      <button class="btn sm" data-say="${esc(es?o[1]:o[0])}" data-lang="${es?"es-ES":"en-US"}" title="Listen">Listen</button>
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
      <option value="0">All groups</option>${Object.keys(PH_GROUPS).map(k=>`<option value="${k}" ${PH.g===k?"selected":""}>${esc(PH_GROUPS[k])}</option>`).join("")}
    </select>
    <button class="btn sm" id="phmode">${PH.mode==="en"?"Showing English first":"Showing Spanish first"} (switch)</button>
    <button class="btn sm" id="phrand">Surprise me</button>
  </div>
  <div id="phlist">${phList()}</div>`;
}
function bindPhrases(){
  const redraw=()=>{ $("#phlist").innerHTML=phList(); };
  $("#phq").oninput=e=>{ PH.q=e.target.value; redraw(); };
  $("#phg").onchange=e=>{ PH.g=e.target.value; redraw(); };
  $("#phmode").onclick=()=>{ PH.mode=PH.mode==="en"?"es":"en"; route(); };
  $("#phrand").onclick=()=>{ const rows=phRows(); if(!rows.length) return; const r=rows[Math.floor(Math.random()*rows.length)]; PH.q=""; PH.g=String(r[0]); $("#phlist").innerHTML=phList(); const cards=[...document.querySelectorAll("#phlist .panel")]; const i=phRows().indexOf(r); if(cards[i]) cards[i].scrollIntoView({behavior:"smooth",block:"center"}); };
  $("#phlist").onclick=e=>{ const b=e.target.closest("[data-say]"); if(b) phSpeak(b.dataset.say,b.dataset.lang); };
}
