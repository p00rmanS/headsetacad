/* "Your turn": run any call one line at a time. The customer speaks, you answer, then compare with the model line. */
const PR={id:null,mode:"normal",i:0,lines:[],marks:[],shown:false,draft:"",hideTr:false,rec:null};
const PR_KEY="headset-practice-v1";
const prScores=()=>{ try{ return JSON.parse(localStorage.getItem(PR_KEY))||{}; }catch(e){ return {}; } };
const prSave=(o)=>{ try{ localStorage.setItem(PR_KEY,JSON.stringify(o)); }catch(e){} };

function prCalls(l){
  const out={};
  if(window.ARCS&&ARCS.has(l.id)){
    const a=ARCS.build(l);
    out.normal=[...a.open,...a.mid,...a.end];
    out.irate=a.irate;
  } else if(l.script&&l.script.length>=10) out.normal=l.script;
  return out;
}
function prHas(l){ return (window.ARCS&&ARCS.has(l.id))||(l.script&&l.script.length>=10); }

/* Lines like "English (Español)" split into the line to say and its translation. */
function prSplit(t){
  if(!t.endsWith(")")) return [t,""];
  let depth=0;
  for(let i=t.length-1;i>=0;i--){
    if(t[i]===")") depth++;
    else if(t[i]==="("){ depth--; if(depth===0) return i>4&&t.length-i>14?[t.slice(0,i).trim(),t.slice(i+1,-1)]:[t,""]; }
  }
  return [t,""];
}
function prText(t){
  const [main,tr]=prSplit(t);
  return esc(main)+(tr&&!PR.hideTr?`<div class="muted" style="font-size:13.5px;margin-top:3px">${esc(tr)}</div>`:"");
}

function viewPracticeList(){
  const s=prScores();
  return `<div style="margin:0 0 14px"><h1 style="margin:0 0 6px">Your turn: practice the call</h1>
  <p class="muted" style="margin:0">The customer talks, you answer out loud or by typing, then you compare with a model line. No API key needed. Pick a call.</p></div>
  <p><button class="btn" id="prRandom">Give me a random call</button></p>
  ${TRACKS.map(t=>{ const ls=LESSONS.filter(l=>l.track===t.id&&prHas(l)); if(!ls.length) return "";
    const done=ls.filter(l=>s[l.id+":normal"]!=null||s[l.id+":irate"]!=null).length;
    return `<details class="panel" style="margin:0 0 10px"><summary style="cursor:pointer"><b>${esc(t.name)}</b> <span class="muted">${done}/${ls.length} practiced</span></summary>
    ${ls.map(l=>{ const c=prCalls(l); return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 0;border-top:1px solid rgba(128,128,128,.25)">
      <div style="flex:1;min-width:200px">${esc(l.title)}</div>
      ${Object.keys(c).map(m=>{ const b=s[l.id+":"+m]; return `<a class="btn sm" href="#practice-${l.id}-${m}">${m==="irate"?"Irate":"Normal"}${b!=null?" · "+b+"%":""}</a>`; }).join("")}
    </div>`; }).join("")}</details>`; }).join("")}`;
}
function bindPracticeList(){
  $("#prRandom").onclick=()=>{ const ls=LESSONS.filter(prHas); const l=ls[Math.floor(Math.random()*ls.length)]; const m=Object.keys(prCalls(l)); location.hash="#practice-"+l.id+"-"+m[Math.floor(Math.random()*m.length)]; };
}

function prStart(id,mode){
  const l=LESSONS.find(x=>x.id===id); if(!l) return false;
  const c=prCalls(l); if(!c[mode]) mode="normal"; if(!c[mode]) return false;
  Object.assign(PR,{id,mode,i:0,lines:c[mode],marks:[],shown:false,draft:""});
  return true;
}
const PR_BAD=[["calm down","Say what you will do instead."],["that’s our policy","Say what you CAN do."],["that's our policy","Say what you CAN do."],["already said","Offer to explain it another way."],["you should have","Skip the blame."],["nothing i can do","Offer the next option."],["cálmese","Diga lo que va a hacer."],["esa es la política","Diga lo que sí puede hacer."],["kumalma","Sabihin ang gagawin ninyo."]];
function prWarn(t){ const s=t.toLowerCase(); return PR_BAD.filter(b=>s.includes(b[0])).map(b=>`Avoid “${b[0]}”. ${b[1]}`); }

function prBody(){
  const l=LESSONS.find(x=>x.id===PR.id);
  const past=PR.lines.slice(0,PR.i).map((s,k)=>{ const m=PR.marks.find(x=>x.k===k);
    return `<div class="bub ${s[0]}"><small>${s[0]==="a"?"Agent":"Customer"}${m?" · "+["missed","close","got it"][m.v]:""}</small>${prText(s[1])}</div>`; }).join("");
  if(PR.i>=PR.lines.length){
    const n=PR.marks.length||1, pct=Math.round(PR.marks.reduce((a,m)=>a+m.v,0)/(2*n)*100);
    const s=prScores(), key=PR.id+":"+PR.mode; if(s[key]==null||pct>s[key]){ s[key]=pct; prSave(s); }
    const weak=PR.marks.filter(m=>m.v<2);
    return `<div class="script">${past}</div><div class="panel" style="margin-top:12px"><span class="label">Call finished</span>
      <h2 style="margin:6px 0">${pct}% by your own marks</h2>
      ${weak.length?`<p>Say these again, out loud:</p><ul>${weak.map(m=>`<li>${prText(PR.lines[m.k][1])}</li>`).join("")}</ul>`:`<p>Every line landed. Try the irate version or another call.</p>`}
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="prAgain">Run it again</button><a class="btn sm" href="#practice">Pick another call</a><a class="btn sm" href="#lesson-${l.id}">Open the lesson</a></div></div>`;
  }
  const cur=PR.lines[PR.i];
  let turn;
  if(cur[0]==="c") turn=`<div class="bub c"><small>Customer</small>${prText(cur[1])}</div><div class="row" style="gap:8px;margin-top:10px"><button class="btn" id="prNext">Continue</button><button class="btn sm" id="prHear">Listen</button></div>`;
  else if(!PR.shown) turn=`<div class="panel"><span class="label">Your turn (agent)</span>
    <textarea id="prDraft" rows="3" placeholder="Say it out loud, or type what you would say" style="width:100%;box-sizing:border-box;margin:8px 0;padding:10px;border-radius:8px;border:1px solid rgba(128,128,128,.4);background:transparent;color:inherit;font:inherit">${esc(PR.draft)}</textarea>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" id="prShow">Show the model line</button>${(window.SpeechRecognition||window.webkitSpeechRecognition)?`<button class="btn sm" id="prMic">Dictate</button>`:""}</div></div>`;
  else { const w=prWarn(PR.draft); turn=`${PR.draft?`<div class="panel" style="margin-bottom:8px"><span class="label">You said</span><p style="margin:6px 0 0">${esc(PR.draft)}</p>${w.map(x=>`<p style="margin:6px 0 0"><b>${esc(x)}</b></p>`).join("")}</div>`:""}
    <div class="bub a"><small>Model line</small>${prText(cur[1])}${cur[2]?`<span class="note">${esc(cur[2])}</span>`:""}</div>
    <p style="margin:10px 0 6px">How close were you? Your meaning matters more than the exact words.</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-mark="2">Got it</button><button class="btn sm" data-mark="1">Close</button><button class="btn sm" data-mark="0">Missed</button><button class="btn sm" id="prHear">Listen</button><a class="btn sm" href="#phrases" target="_blank">Other ways to say it</a></div>`; }
  return `<div class="script">${past}</div><div id="prTurn" style="margin-top:10px">${turn}</div>`;
}
function viewPractice(){
  const l=LESSONS.find(x=>x.id===PR.id);
  return `<p style="margin:0 0 6px"><a href="#practice">← All calls</a></p><h1 style="margin:0 0 4px;font-size:24px">${esc(l.title)}</h1>
  <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 12px"><span class="muted">${PR.mode==="irate"?"Irate version":"Normal version"} · line ${Math.min(PR.i+1,PR.lines.length)} of ${PR.lines.length}</span><button class="btn sm" id="prTr">${PR.hideTr?"Show":"Hide"} translations</button></div>
  ${prBody()}`;
}
function bindPractice(){
  const redraw=()=>{ $("#app").innerHTML=viewPractice(); bindPractice(); const t=$("#prTurn"); if(t&&PR.i) t.scrollIntoView({block:"center"}); };
  const on=(id,fn)=>{ const e=$("#"+id); if(e) e.onclick=fn; };
  on("prTr",()=>{ PR.hideTr=!PR.hideTr; redraw(); });
  on("prNext",()=>{ PR.i++; redraw(); });
  on("prAgain",()=>{ prStart(PR.id,PR.mode); redraw(); });
  on("prShow",()=>{ PR.draft=$("#prDraft").value.trim(); PR.shown=true; redraw(); });
  on("prHear",()=>{ const l=LESSONS.find(x=>x.id===PR.id); phSpeak(prSplit(PR.lines[PR.i][1])[0], l.lang==="es"?"es-ES":l.lang==="tl"?"fil-PH":"en-US"); });
  on("prMic",()=>{ const R=window.SpeechRecognition||window.webkitSpeechRecognition; const l=LESSONS.find(x=>x.id===PR.id); const box=$("#prDraft"); const r=new R(); r.lang=l.lang==="es"?"es-US":l.lang==="tl"?"fil-PH":"en-US"; r.onresult=e=>{ box.value=(box.value+" "+e.results[0][0].transcript).trim(); }; r.onerror=()=>{ $("#prMic").textContent="Mic unavailable"; }; try{ r.start(); }catch(e){} });
  document.querySelectorAll("[data-mark]").forEach(b=>b.onclick=()=>{ PR.marks.push({k:PR.i,v:+b.dataset.mark}); PR.i++; PR.shown=false; PR.draft=""; redraw(); });
}
