/* Call arcs: every lesson gets a full call (beginning, middle, end) and an irate version
   that shows how to bring the temperature down. Data rows live in arc-*.js:
   [id, customerOpening, agentMiddleAction, agentFix, agentRecap, irateOpening, agentOwnership, calmTip] */
(function(){
  window.ARC_DATA = window.ARC_DATA || [];
  const G = {
    en:{
      name:"Sam", cn:"Sam",
      greet:(b)=>`Thank you for calling ${b}, this is Alex. Who am I speaking with?`,
      greet0:`Thank you for calling, this is Alex. Who am I speaking with?`,
      hi:(n,iss)=>`Hi, it’s ${n}. ${iss}`,
      open2:(n)=>`Thanks, ${n}. I’m sorry you’re dealing with that, and I can help. I’ll verify your account first for security, then we’ll work through it together.`,
      did:`Okay, I did that.`, good:`Okay, that looks right now. Thank you.`,
      more:(rec)=>`${rec} Is there anything else I can help you with today?`, nomore:`No, that’s everything.`,
      bye:(b,n)=>`I’ve put all of this in your notes so you won’t have to repeat it, and you can call back anytime. Thanks for calling${b?" "+b:""}, ${n}. Have a great day.`,
      ack:`That sounds really frustrating, and I’d be upset too.`,
      fine:`Fine, but I’m done being passed around.`,
      plan:`Understood. Here’s exactly what we’ll do so nothing is a surprise: a quick check, then the fix, and before we hang up I confirm it with you. Is that okay?`,
      go:`Okay. Go ahead.`, better:`Alright, that’s better. Thank you.`,
      final:(rec)=>`${rec} I’m sorry again that it took a call to get here. I’ve noted everything so nobody makes you repeat it.`
    },
    es:{
      name:"Marta", cn:"señora Marta",
      greet:(b)=>`Gracias por llamar a ${b}, habla Alex. ¿Con quién tengo el gusto?`,
      greet0:`Gracias por llamar, habla Alex. ¿Con quién tengo el gusto?`,
      hi:(n,iss)=>`Hola, soy ${n}. ${iss}`,
      open2:(n)=>`Mucho gusto, señora ${n}. Lamento que esté pasando por eso y con gusto la ayudo. Primero verifico su cuenta por seguridad y luego lo resolvemos paso a paso.`,
      did:`Listo, ya lo hice.`, good:`Ya quedó, muchas gracias.`,
      more:(rec)=>`${rec} ¿Hay algo más en lo que pueda ayudarla hoy?`, nomore:`No, eso es todo.`,
      bye:(b,n)=>`Dejé todo anotado en su cuenta para que no tenga que repetirlo, y puede llamarnos cuando quiera. Gracias por llamar${b?" a "+b:""}, señora ${n}. Que tenga un excelente día.`,
      ack:`Es completamente razonable que se sienta así.`,
      fine:`Está bien, pero ya estoy harta de que me pasen de un lado a otro.`,
      plan:`Entendido. Le explico el plan para que no haya sorpresas: una revisión rápida, luego la solución, y antes de colgar confirmo con usted que quedó resuelto. ¿Le parece bien?`,
      go:`Bueno, adelante.`, better:`Ahora sí, mucho mejor. Gracias.`,
      final:(rec)=>`${rec} Lamento otra vez que haya tomado tanto. Dejé todo anotado para que nadie le pida repetirlo.`
    },
    tl:{
      name:"Maria", cn:"Ma’am Maria",
      greet:(b)=>`Salamat po sa pagtawag sa ${b}, ako po si Alex. Sino po ang kausap ko?`,
      greet0:`Salamat po sa pagtawag, ako po si Alex. Sino po ang kausap ko?`,
      hi:(n,iss)=>`Hello, si ${n} po ito. ${iss}`,
      open2:(n)=>`Salamat po, Ma’am ${n}. Pasensya na po sa abala, matutulungan ko po kayo. I-verify ko po muna ang account ninyo para sa seguridad, tapos aayusin po natin nang paunti-unti.`,
      did:`Sige po, nagawa ko na.`, good:`Ayan po, gumagana na. Salamat po.`,
      more:(rec)=>`${rec} May iba pa po ba akong maitutulong sa inyo ngayon?`, nomore:`Wala na po, salamat.`,
      bye:(b,n)=>`Naitala ko na po ang lahat sa account ninyo para hindi na kayo magpapaulit, at puwede po kayong tumawag anumang oras. Salamat po sa pagtawag${b?" sa "+b:""}, Ma’am ${n}. Magandang araw po!`,
      ack:`Naiintindihan ko po na nakakainis ito, at maiinis din po ako.`,
      fine:`Sige, pero pagod na akong paikot-ikot.`,
      plan:`Opo, sasabihin ko po ang plano para walang sorpresa: una ang mabilis na pag-check, sunod ang pag-aayos, at bago po tayo magbaba, kukumpirmahin ko pong maayos na. Okay po ba iyon?`,
      go:`Sige, go.`, better:`Mas okay na. Salamat.`,
      final:(rec)=>`${rec} Humihingi po ulit ako ng paumanhin na natagalan. Naitala ko na po ang lahat para walang magpapaulit sa inyo.`
    }
  };
  function brandOf(acc){
    const s=String(acc||"").split(/ \/ | \(/)[0].trim();
    return /^(all|mixed|cuentas)/i.test(s)?"":s;
  }
  /* Extra turns and wording pools so no two calls sound the same. */
  const X={
    en:{
      open2:[
        (n)=>`Thanks, ${n}. I’m sorry you’re dealing with that, and I can help. I’ll verify your account first for security, then we’ll work through it together.`,
        (n)=>`Nice to meet you, ${n}. That sounds frustrating, and I’m glad you called. Before I open anything I’ll confirm it’s you, which protects your account, and then we’ll fix this step by step.`,
        (n)=>`Thank you, ${n}. I understand, and I’ll take care of it. First a quick security check, then I’ll tell you exactly what I’m doing as I go.`
      ],
      verify:[
        [`Could you confirm your full name and the address on the account?`,`Sam Rivera, and the address is 14 Pine Street.`],
        [`May I have your full name and the last four digits of the phone number on file?`,`Sam Rivera, and the last four are 4410.`],
        [`Let’s start with your name as it appears on the account, and the service address.`,`Sam Rivera, 14 Pine Street.`]
      ],
      ok:`Thank you, you’re verified. Let me take a look.`,
      hold:[
        `Thanks. Give me a moment while I check that on my end, and I’ll tell you what I see.`,
        `Bear with me for about a minute, I’m reading through the account notes now.`,
        `I’m pulling that up now. Please stay with me, and I’ll narrate as I go.`
      ],
      wait:`Sure, take your time.`,
      back:[`Thank you for waiting.`,`Thanks for your patience.`,`I appreciate you staying with me.`],
      check:[`Does that make sense so far?`,`Let me know if I explained that too quickly.`,`Before we go on, what questions do you have?`],
      q:`Yes, that makes sense. Is this going to happen again?`,
      prevent:[
        `I don’t expect it to. I’ve put the details in your notes so any agent can see them, and if it does, call us and mention today’s date.`,
        `It shouldn’t. I’ve documented exactly what we changed, and if it comes back you can call and we’ll pick up from here, no starting over.`,
        `Not if this holds, and I’ve noted everything. If anything changes, call back and mention this conversation.`
      ],
      more:[
        (rec)=>`${rec} Is there anything else I can help you with today?`,
        (rec)=>`${rec} Before I let you go, is there anything else on your mind?`,
        (rec)=>`${rec} Does that cover everything for you, or is there something else?`
      ],
      survey:`You may get a short survey after this call. Any feedback helps us, and I appreciate it.`,
      thanks:`Okay, thank you.`,
      sure:`Sure, I will.`,
      bye:[
        (b,n)=>`I’ve put all of this in your notes so you won’t have to repeat it, and you can call back anytime. Thanks for calling${b?" "+b:""}, ${n}. Have a great day.`,
        (b,n)=>`Everything is noted on your account. It was a pleasure helping you, ${n}. Thank you for calling${b?" "+b:""}, and take care.`,
        (b,n)=>`You’re all set, ${n}, and the notes are on your account for next time. Thanks for your patience and for calling${b?" "+b:""}. Have a good one.`
      ],
      ack:[`That sounds really frustrating, and I’d be upset too.`,`I can hear how upsetting this has been, and you have every right to be.`,`That is a lot to deal with, and I understand why you’re angry.`],
      plan:[
        `Understood. Here’s exactly what we’ll do so nothing is a surprise: a quick check, then the fix, and before we hang up I confirm it with you. Is that okay?`,
        `Here’s my plan, in order: I check what happened, I fix it while you’re on the line, and I confirm it with you before we end. Does that work?`,
        `Let me lay it out so you know what’s coming: one check, one fix, and a confirmation from you at the end. Is that all right?`
      ],
      final:[
        (rec)=>`${rec} I’m sorry again that it took a call to get here. I’ve noted everything so nobody makes you repeat it.`,
        (rec)=>`${rec} Thank you for giving me the chance to fix it. It’s all in your notes, so you won’t have to explain it again.`,
        (rec)=>`${rec} I appreciate your patience, and I’m sorry for the trouble. Everything is documented for next time.`
      ]
    },
    es:{
      open2:[
        (n)=>`Mucho gusto, señora ${n}. Lamento que esté pasando por eso y con gusto la ayudo. Primero verifico su cuenta por seguridad y luego lo resolvemos paso a paso.`,
        (n)=>`Gracias, señora ${n}. Entiendo que es molesto y me alegra que haya llamado. Antes de abrir nada confirmo que es usted, para proteger su cuenta, y luego lo arreglamos juntas.`,
        (n)=>`Con mucho gusto, señora ${n}. Primero una revisión rápida de seguridad y después le iré diciendo exactamente lo que hago.`
      ],
      verify:[
        [`¿Me confirma su nombre completo y la dirección de la cuenta?`,`Marta López Ruiz, calle Roble 12.`],
        [`¿Me da su nombre completo y los últimos cuatro dígitos del teléfono registrado?`,`Marta López, y los últimos cuatro son 4410.`],
        [`Empecemos con su nombre como aparece en la cuenta y la dirección del servicio.`,`Marta López, calle Roble número 12.`]
      ],
      ok:`Gracias, ya está verificada. Déjeme revisar.`,
      hold:[
        `Gracias. Deme un momento mientras reviso eso de mi lado, y le digo lo que veo.`,
        `Un minuto, por favor, estoy leyendo las notas de su cuenta.`,
        `Lo estoy abriendo ahora. Siga conmigo y le voy contando.`
      ],
      wait:`Claro, tómese su tiempo.`,
      back:[`Gracias por esperar.`,`Agradezco su paciencia.`,`Gracias por quedarse conmigo.`],
      check:[`¿Tiene sentido hasta aquí?`,`Avíseme si lo expliqué muy rápido.`,`Antes de seguir, ¿qué preguntas tiene?`],
      q:`Sí, entiendo. ¿Esto va a volver a pasar?`,
      prevent:[
        `No lo espero. Dejé los detalles en sus notas para que cualquier agente los vea, y si pasa, llámenos y mencione la fecha de hoy.`,
        `No debería. Documenté exactamente lo que cambiamos, y si vuelve, llame y seguimos desde aquí, sin empezar de cero.`,
        `No si esto se mantiene, y dejé todo anotado. Si algo cambia, llame y mencione esta conversación.`
      ],
      more:[
        (rec)=>`${rec} ¿Hay algo más en lo que pueda ayudarla hoy?`,
        (rec)=>`${rec} Antes de dejarla ir, ¿hay algo más que le preocupe?`,
        (rec)=>`${rec} ¿Eso cubre todo o hay algo más?`
      ],
      survey:`Puede que reciba una encuesta corta después de la llamada. Cualquier comentario nos ayuda y se lo agradezco.`,
      thanks:`Está bien, gracias.`,
      sure:`Claro que sí.`,
      bye:[
        (b,n)=>`Dejé todo anotado en su cuenta para que no tenga que repetirlo, y puede llamarnos cuando quiera. Gracias por llamar${b?" a "+b:""}, señora ${n}. Que tenga un excelente día.`,
        (b,n)=>`Todo quedó anotado. Fue un gusto atenderla, señora ${n}. Gracias por llamar${b?" a "+b:""} y cuídese mucho.`,
        (b,n)=>`Quedó todo listo, señora ${n}, y las notas están en su cuenta. Gracias por su paciencia y por llamar${b?" a "+b:""}. Que le vaya muy bien.`
      ],
      ack:[`Es completamente razonable que se sienta así.`,`Entiendo lo molesto que ha sido, y tiene todo el derecho.`,`Es mucho con lo que lidiar, y entiendo que esté enojada.`],
      plan:[
        `Entendido. Le explico el plan para que no haya sorpresas: una revisión rápida, luego la solución, y antes de colgar confirmo con usted que quedó resuelto. ¿Le parece bien?`,
        `Este es mi plan, en orden: reviso qué pasó, lo arreglo mientras usted está en la línea y lo confirmo con usted antes de terminar. ¿Le parece?`,
        `Se lo explico para que sepa lo que viene: una revisión, una solución y su confirmación al final. ¿Está de acuerdo?`
      ],
      final:[
        (rec)=>`${rec} Lamento otra vez que haya tomado tanto. Dejé todo anotado para que nadie le pida repetirlo.`,
        (rec)=>`${rec} Gracias por darme la oportunidad de arreglarlo. Todo quedó en sus notas y no tendrá que explicarlo otra vez.`,
        (rec)=>`${rec} Agradezco su paciencia y lamento la molestia. Todo quedó documentado para la próxima vez.`
      ]
    },
    tl:{
      open2:[
        (n)=>`Salamat po, Ma’am ${n}. Pasensya na po sa abala, matutulungan ko po kayo. I-verify ko po muna ang account ninyo para sa seguridad, tapos aayusin po natin nang paunti-unti.`,
        (n)=>`Ikinagagalak ko po kayong makausap, Ma’am ${n}. Naiintindihan ko po na nakakainis ito. Bago ko po buksan ang account, kukumpirmahin ko po muna na kayo ito, tapos aayusin po natin.`,
        (n)=>`Opo, Ma’am ${n}, ako na po ang bahala. Una po ang mabilis na security check, tapos sasabihin ko po sa inyo ang bawat gagawin ko.`
      ],
      verify:[
        [`Maaari po bang makuha ang buong pangalan ninyo at ang address sa account?`,`Maria Santos po, at ang address ay 14 Pine Street.`],
        [`Puwede po bang makuha ang buong pangalan at ang huling apat na numero ng nakarehistrong telepono?`,`Maria Santos po, at ang huling apat ay 4410.`],
        [`Magsimula po tayo sa pangalan ninyo ayon sa account at sa address ng serbisyo.`,`Maria Santos po, 14 Pine Street.`]
      ],
      ok:`Salamat po, na-verify na kayo. Titingnan ko na po.`,
      hold:[
        `Salamat po. Saglit lang po habang tinitingnan ko ito, sasabihin ko po ang nakikita ko.`,
        `Isang minuto lang po, binabasa ko po ang mga tala ng account ninyo.`,
        `Binubuksan ko po ngayon. Manatili po kayo sa linya at sasabihin ko po ang bawat hakbang.`
      ],
      wait:`Sige po, hindi po ako nagmamadali.`,
      back:[`Salamat po sa paghihintay.`,`Salamat po sa pasensya.`,`Salamat po sa pananatili sa linya.`],
      check:[`Malinaw po ba hanggang dito?`,`Sabihin po ninyo kung masyadong mabilis ang paliwanag ko.`,`Bago po tayo magpatuloy, may tanong po ba kayo?`],
      q:`Opo, malinaw po. Mauulit pa po ba ito?`,
      prevent:[
        `Hindi ko po inaasahan. Itinala ko po ang detalye para makita ng kahit sinong agent, at kung mangyari ulit, tumawag po kayo at banggitin ang petsa ngayon.`,
        `Hindi po dapat. Idinokumento ko po ang eksaktong binago natin, at kung bumalik, tumawag lang po kayo at ipagpapatuloy natin, hindi na po magsisimula ulit.`,
        `Hindi po kung magtatagal ito, at naitala ko po ang lahat. Kapag may nagbago, tumawag po kayo at banggitin ang usapang ito.`
      ],
      more:[
        (rec)=>`${rec} May iba pa po ba akong maitutulong sa inyo ngayon?`,
        (rec)=>`${rec} Bago ko po kayo palayain, may iba pa po ba kayong iniisip?`,
        (rec)=>`${rec} Sapat na po ba iyon, o may iba pa po?`
      ],
      survey:`Maaaring makatanggap po kayo ng maikling survey pagkatapos ng tawag. Malaking tulong po ang feedback ninyo.`,
      thanks:`Sige po, salamat po.`,
      sure:`Opo, sige po.`,
      bye:[
        (b,n)=>`Naitala ko na po ang lahat sa account ninyo para hindi na kayo magpapaulit, at puwede po kayong tumawag anumang oras. Salamat po sa pagtawag${b?" sa "+b:""}, Ma’am ${n}. Magandang araw po!`,
        (b,n)=>`Naitala na po ang lahat. Masaya po akong makatulong, Ma’am ${n}. Salamat po sa pagtawag${b?" sa "+b:""} at mag-ingat po kayo.`,
        (b,n)=>`Tapos na po, Ma’am ${n}, at nasa account na po ang mga tala. Salamat po sa pasensya at sa pagtawag${b?" sa "+b:""}. Ingat po!`
      ],
      ack:[`Naiintindihan ko po na nakakainis ito, at maiinis din po ako.`,`Naririnig ko po kung gaano ito nakakainis, at may karapatan po kayo.`,`Marami po itong pinagdadaanan, at naiintindihan ko po kung bakit kayo galit.`],
      plan:[
        `Opo, sasabihin ko po ang plano para walang sorpresa: una ang mabilis na pag-check, sunod ang pag-aayos, at bago po tayo magbaba, kukumpirmahin ko pong maayos na. Okay po ba iyon?`,
        `Ito po ang plano ko, nang sunud-sunod: titingnan ko ang nangyari, aayusin ko habang nasa linya kayo, at kukumpirmahin ko bago tayo magbaba. Okay po ba?`,
        `Sasabihin ko po para alam ninyo ang susunod: isang check, isang ayos, at kumpirmasyon ninyo sa dulo. Pumapayag po ba kayo?`
      ],
      final:[
        (rec)=>`${rec} Humihingi po ulit ako ng paumanhin na natagalan. Naitala ko na po ang lahat para walang magpapaulit sa inyo.`,
        (rec)=>`${rec} Salamat po sa pagbibigay ng pagkakataong ayusin ito. Nasa tala na po ang lahat kaya hindi na po kayo magpapaliwanag ulit.`,
        (rec)=>`${rec} Salamat po sa pasensya at pasensya na po sa abala. Naidokumento ko na po ang lahat para sa susunod.`
      ]
    }
  };
  function hash(id){let h=0;for(let i=0;i<String(id).length;i++)h=(h*31+String(id).charCodeAt(i))>>>0;return h;}
  function build(l){
    const row=ARC_DATA.find(r=>r[0]===l.id); if(!row) return null;
    const [,iss,ask,fix,rec,hot,own,tip]=row;
    const lg=l.lang==="es"?"es":l.lang==="tl"?"tl":"en";
    const g=G[lg], x=X[lg], h=hash(l.id);
    const pk=(arr,k)=>arr[(h+(k||0))%arr.length];
    const b=brandOf(l.account), n=g.name;
    const nn=g.cn.replace(/^(señora|Ma’am) /,"");
    const A=(t,note)=>["a",t,note], C=(t,note)=>["c",t,note];
    const m=(window.ARC_MID||{})[l.id]||[];
    const did=m[0]||g.did, good=m[1]||g.good, fine=m[2]||g.fine;
    const m2=(window.ARC_MID2||{})[l.id]||[];
    const chk=(k)=>m2[0]||pk(x.check,k), qq=m2[1]||x.q, prv=(k)=>m2[2]||pk(x.prevent,k);
    const ver=pk(x.verify,1);
    const fx0=fix.replace(/^(Thanks|Thank you|Gracias|Salamat po)[.,]\s*/,"");
    const fx=fx0.charAt(0).toUpperCase()+fx0.slice(1);
    const open=[
      A(b?g.greet(b):g.greet0,"Brand, your name, and you ask theirs. Smile as you say it; they can hear it."),
      C(g.hi(n,iss)),
      A(pk(x.open2)(nn)+" "+ver[0],"Empathy, a reason for verifying, a roadmap, then ask for one or two details at a time, not a long list."),
      C(ver[1]),
      A(x.ok+" "+ask,"Short and warm, then straight to the problem. Middle: one clear step at a time, and say why you are doing it.")
    ];
    const mid=[
      C(did),
      A(pk(x.hold,2),"Narrate or ask before any silence. Silence on a phone feels like being hung up on."),
      C(x.wait),
      A(pk(x.back,1)+" "+fx,"Thank them for waiting, fix it, and say out loud what you changed so they trust it."),
      C(good),
      A(chk(2),"Check understanding about your explanation, not about the customer. “Do you understand?” sounds like a quiz."),
      C(qq),
      A(prv(1),"Answer the “will it happen again?” question with what you did, not a guarantee you cannot keep."),
      C(x.thanks)
    ];
    const end=[
      A(pk(x.more,1)(rec),"End: recap what was done and what happens next, then ask if there is anything else."),
      C(g.nomore),
      A(x.survey,"A short, honest heads-up. Never ask for a high score."),
      C(x.sure),
      A(pk(x.bye,2)(b,nn),"Close: notes, open door, brand, warm sign-off. The last 15 seconds drive the survey, so do not rush them.")
    ];
    const irate=[
      C(hot,"Let this wave pass. No interrupting, no “calm down”. Short “mm-hm” only."),
      A(pk(x.ack,1)+" "+own,"Step 2 and 3: name the feeling, then own it with something specific. Not “policy says”."),
      C(fine),
      A(pk(x.plan,2),"Step 4: a plan plus a small yes. Predictability and a choice hand control back."),
      C(g.go),
      A(ask,"Ask one clear question at a time."),
      C(did),
      A(pk(x.back,1)+" "+fx,"Step 5: solve it visibly, in small steps."),
      C(g.better,"This is the turn. The customer softens when they feel heard and see movement."),
      A(chk(0),"Even on an irate call, check that they are with you. It shows respect and catches confusion early."),
      C(qq),
      A(prv(0)+" "+pk(x.final,1)(rec),"Promise only what you can keep, then recap, apologize once more, and protect them from repeating themselves.")
    ];
    return {open,mid,end,irate,tip};
  }
  function bubs(arr,esc){
    return `<div class="script">${arr.map(s=>`<div class="bub ${s[0]}"><small>${s[0]==="a"?"Agent":"Customer"}</small>${esc(s[1])}${s[2]?`<span class="note">${esc(s[2])}</span>`:""}</div>`).join("")}</div>`;
  }
  window.ARCS={
    build,
    has:(id)=>ARC_DATA.some(r=>r[0]===id),
    html(l,esc){
      const a=build(l); if(!a) return "";
      const ph=(t,sub)=>`<h3 style="margin:14px 0 6px;font-size:15px">${t} <span class="muted" style="font-weight:400;font-size:13px">${sub}</span></h3>`;
      return `<section><h2>The whole call, start to finish</h2>
        <p class="muted" style="margin:0 0 4px">A normal call on this topic, with the three parts marked. Read the notes on the right of each line.</p>
        ${ph("Beginning","open, verify, set the plan")}${bubs(a.open,esc)}
        ${ph("Middle","diagnose and fix, narrated")}${bubs(a.mid,esc)}
        ${ph("End","recap, next steps, warm close")}${bubs(a.end,esc)}
        </section>
        <section><h2>Same call, but the customer is irate</h2>
        <p class="muted" style="margin:0 0 4px">Same problem, same fix. The only difference is how the first minute goes. Follow the five calming steps: <b>let them vent, name the feeling, own it, give a plan and a small yes, solve in small steps.</b></p>
        ${bubs(a.irate,esc)}
        <div class="panel" style="margin-top:10px"><span class="label">Calmer on this topic</span><p style="margin:6px 0 0">${esc(a.tip)}</p>
        <p class="muted" style="margin:8px 0 0;font-size:13.5px">Never say: “calm down”, “that’s our policy”, “as I already said”, “you should have”, “there’s nothing I can do”. Say what you CAN do. Full toolkit: <a href="#lesson-f20">The calm ladder</a>, <a href="#lesson-f21">Irate calls start to finish</a>, <a href="#lesson-f22">Keeping yourself calm</a>.</p></div>
        </section>`;
    }
  };
})();
