/* Longer live calls: adds a customer question, a check-in and a survey heads-up to each walkthrough. */
(function(){
const T=(en,es)=>en+" ("+es+")";
const A=(en,es,note)=>["a",T(en,es),note];
const C=(en,es,note)=>["c",T(en,es),note];
const S=(es,en,note)=>["a",T(es,en),note];
const K=(es,en,note)=>["c",T(es,en),note];
const SV=A("Before you go, you may receive a short survey about today’s call. Any feedback helps us, and I appreciate it.","Antes de que se vaya, puede que reciba una encuesta corta sobre la llamada. Cualquier comentario nos ayuda y se lo agradezco.","A short, honest heads-up. Never ask for a high score.");
const SVC=C("Sure, I’ll take a look.","Claro, le echaré un vistazo.");
const SVs=S("Antes de despedirnos, puede que reciba una encuesta corta sobre la llamada. Cualquier comentario nos ayuda y se lo agradezco.","Before we say goodbye, you may receive a short survey about the call. Any feedback helps us, and I appreciate it.","Aviso breve y honesto. Nunca pida una nota alta (A short, honest heads-up).");
const SVsC=K("Claro que sí.","Of course.");
const X={
bg1:{mid:"Wonderful. So what we did",ins:[
 C("Why did it go out in the first place?","¿Por qué se cayó en primer lugar?"),
 A("Good question. The signal on your line dipped for a moment, and the modem didn’t recover on its own. A restart fixes that. I’ll flag the line in your notes so a technician can look at it if it happens again.","Buena pregunta. La señal de su línea bajó un momento y el módem no se recuperó solo. Un reinicio lo arregla. Marcaré la línea en sus notas para que un técnico la revise si vuelve a pasar.","Explain the cause in plain words, then say what you did to protect them."),
 A("Does that make sense so far?","¿Tiene sentido hasta aquí?","Check understanding about your explanation, not about the customer."),
 C("Yes. Will I be charged for this call or a restart?","Sí. ¿Me cobrarán por esta llamada o por el reinicio?"),
 A("No, there’s no charge for this call or for the restart, and I’ve noted that on the ticket.","No, no hay cargo por esta llamada ni por el reinicio, y lo anoté en el ticket.","Answer money questions plainly and note them.")],
 end:"You’re welcome, Ben.",end_ins:[SV,SVC]},
bg2:{mid:"You’re welcome. I recommend turning on",ins:[
 C("Is my data safe? I’m worried someone else got in.","¿Mis datos están seguros? Me preocupa que alguien más haya entrado."),
 A("That’s a fair worry. I checked the sign-in history, and I see only your own attempts, so nobody else got in. The lockout was from the wrong password being entered several times.","Es una preocupación válida. Revisé el historial de inicios de sesión y solo veo sus propios intentos, así que nadie más entró. El bloqueo fue por escribir mal la contraseña varias veces.","Answer the fear with a fact you checked."),
 A("Does that help?","¿Eso ayuda?"),
 C("Yes, that’s a relief.","Sí, eso es un alivio.")],
 end:"Good luck with the deadline",end_ins:[SV,SVC]},
bg3:{mid:"You did great, Tom",ins:[
 C("Do I need to do anything with my old router?","¿Tengo que hacer algo con mi router viejo?"),
 A("Good question. You can keep it as a spare, or return it using the prepaid label if it’s ours. Let me check… it’s a Northwave router, so I’ll email you the return label.","Buena pregunta. Puede guardarlo de repuesto o devolverlo con la etiqueta prepagada si es nuestro. Déjeme revisar… es un router de Northwave, así que le enviaré la etiqueta de devolución por correo.","Anticipate the next question."),
 A("Does that make sense so far?","¿Tiene sentido hasta aquí?"),
 C("Yes, that’s easy. Thank you.","Sí, es fácil. Gracias.")],
 end:"My pleasure. Thank you",end_ins:[SV,SVC]},
bg4:{mid:"In short, Marcus",ins:[
 C("Will this fix hold, or will it drop again once the neighbors are online?","¿Esto se mantendrá o se caerá otra vez cuando los vecinos se conecten?"),
 A("I can’t promise it never will, since the neighbors’ networks can change, but the 5 GHz channel I chose is much less crowded. I’ve also set the router to pick a clear channel on its own if things change.","No puedo prometer que nunca pase, porque las redes de los vecinos pueden cambiar, pero el canal de 5 GHz que elegí está mucho menos saturado. También configuré el router para que elija un canal libre por sí solo si algo cambia.","Be honest about limits, then show the safeguard."),
 A("Does that sound reasonable?","¿Le parece razonable?"),
 C("Yes, that’s fair.","Sí, es justo.")],
 end:"You’re welcome. Thank you for calling Brightdesk.",end_ins:[SV,SVC]},
bg5:{mid:"Perfect. To recap, Laura",ins:[
 C("Why did it go offline? I didn’t turn that on.","¿Por qué se puso sin conexión? Yo no lo activé."),
 A("It can happen on its own after a network hiccup. Outlook switches to offline mode to protect your mail, and it doesn’t always switch back by itself.","Puede pasar solo después de un fallo de red. Outlook cambia a modo sin conexión para proteger su correo y no siempre vuelve por sí mismo.","Normalize it so the customer does not feel blamed."),
 A("Let me know if I explained that too quickly.","Avíseme si lo expliqué muy rápido."),
 C("No, that’s clear.","No, está claro.")],
 end:"Thank you for calling Brightdesk, Laura.",end_ins:[SV,SVC]},
bg6:{mid:"Great. In plain words, Henry",ins:[
 C("Should I worry that the laptop might do this again?","¿Debo preocuparme de que la laptop vuelva a hacerlo?"),
 A("It can happen again, since it’s usually a one-time hiccup with the connection. If it does, the same two commands fix it in under a minute. I’ll put them in the notes and read them to you now: ipconfig /release, then ipconfig /renew.","Puede volver a pasar, porque suele ser un fallo puntual de la conexión. Si pasa, los mismos dos comandos lo arreglan en menos de un minuto. Los pondré en las notas y se los leo ahora: ipconfig /release y luego ipconfig /renew.","Teach the fix so they can self-serve next time."),
 A("Would it help if I said that a different way?","¿Le ayudaría si lo digo de otra manera?"),
 C("No, I wrote them down.","No, ya los anoté.")],
 end:"You’re welcome. Thank you for calling Northwave.",end_ins:[SV,SVC]},
bg7:{mid:"To recap: area outage",ins:[
 C("Our clients are already calling. Can you tell me exactly what caused the fiber cut?","Nuestros clientes ya están llamando. ¿Puede decirme exactamente qué causó el corte de fibra?"),
 A("Engineering reports that construction crews damaged the cable about two miles from your building. I don’t have more detail yet, and I don’t want to guess. I’ll include the cause in the update at 2:30 if I have it.","Ingeniería informa que unos trabajadores de construcción dañaron el cable a unas dos millas de su edificio. Todavía no tengo más detalle y no quiero adivinar. Incluiré la causa en la actualización de las 2:30 si la tengo.","Share only what is confirmed, and say when you will know more."),
 A("Before we go on, what questions do you have?","Antes de seguir, ¿qué preguntas tiene?"),
 C("No, that gives me what I need.","No, eso me da lo que necesito.")],
 end:"Thank you for your patience, Karen",end_ins:[SV,SVC]},
bg8:{mid:"To recap: four earlier tickets",ins:[
 C("Why did the previous agents just keep telling me to restart?","¿Por qué los agentes anteriores solo me decían que reiniciara?"),
 A("A restart does clear the symptom, so it looked fixed each time. The pattern only shows when you read all four tickets together, which is what I did. I’m sorry that took four calls.","Un reinicio quita el síntoma, así que cada vez parecía resuelto. El patrón solo se ve al leer los cuatro tickets juntos, y eso hice. Lamento que haya tomado cuatro llamadas.","Own it without blaming colleagues."),
 A("Does that make sense so far?","¿Tiene sentido hasta aquí?"),
 C("Yes. Please make sure it’s fixed this time.","Sí. Por favor asegúrese de que esta vez quede arreglado.")],
 end:"Thank you for your patience, Omar",end_ins:[SV,SVC]},
bg9:{mid:"To recap: timeline and cause",ins:[
 C("Will the credit be a flat amount or based on hours?","¿El crédito es un monto fijo o depende de las horas?"),
 A("It’s based on hours of downtime, as your contract states. For six hours, it’s calculated at the daily rate for those hours. I’ll put the exact calculation in the email so your director can see it.","Depende de las horas de interrupción, como indica su contrato. Para seis horas, se calcula con la tarifa diaria para esas horas. Pondré el cálculo exacto en el correo para que su directora lo vea.","Say how the number is calculated, not just the number."),
 A("Would it help if I said that a different way?","¿Le ayudaría si lo digo de otra manera?"),
 C("No, that’s clear.","No, está claro.")],
 end:"Thank you, Rachel. You’ll have",end_ins:[SV,SVC]},
e27:{mid:"Qué bueno. Entonces revisamos",ins:[
 K("¿Por qué se cayó? No hice nada.","Why did it go down? I didn’t do anything."),
 S("Buena pregunta, señora. La señal de su línea bajó un momento y el módem no se recuperó solo. Un reinicio lo arregla. Marqué su línea en las notas por si vuelve a pasar.","Good question, ma’am. The signal on your line dipped for a moment and the modem didn’t recover on its own. A restart fixes it. I flagged your line in the notes in case it happens again.","Explique la causa con palabras sencillas (Explain the cause plainly)."),
 S("¿Tiene sentido hasta aquí?","Does that make sense so far?"),
 K("Sí, gracias. ¿Me van a cobrar algo?","Yes, thank you. Will I be charged anything?"),
 S("No, no hay ningún cargo por esta llamada ni por el reinicio.","No, there’s no charge for this call or the restart.")],
 end:"Con mucho gusto, señora Delgado",end_ins:[SVs,SVsC]},
e28:{mid:"Con gusto. Le recomiendo activar",ins:[
 K("¿Alguien más pudo entrar a mi cuenta?","Could anyone else have gotten into my account?"),
 S("Es una duda válida. Revisé el historial y solo veo sus propios intentos, así que nadie más entró. El bloqueo fue por escribir mal la clave varias veces.","That’s a valid concern. I checked the history and I only see your own attempts, so nobody else got in. The lockout was from entering the password wrong several times.","Responda al miedo con un dato verificado (Answer the fear with a checked fact)."),
 S("¿Eso le ayuda?","Does that help?"),
 K("Sí, qué alivio.","Yes, what a relief.")],
 end:"Gracias por llamar a Brightdesk, señor Herrera",end_ins:[SVs,SVsC]},
e29:{mid:"Con gusto. Ya hice el cambio",ins:[
 K("¿Y si quiero volver al plan anterior más adelante?","And if I want to go back to my previous plan later?"),
 S("Puede cambiar de plan cuando quiera, sin penalidad, aunque la promoción anterior ya no estará disponible. Dejé esa explicación en sus notas.","You can change plans whenever you like, with no penalty, although the earlier promotion won’t be available. I put that explanation in your notes.","Sea claro con lo que sí y lo que no (Be clear about what is and is not possible)."),
 S("¿Le parece razonable?","Does that sound reasonable?"),
 K("Sí, está bien.","Yes, that’s fine.")],
 end:"Gracias por llamar a Northwave Fiber, señora Ríos",end_ins:[SVs,SVsC]},
e30:{mid:"Muy bien. En resumen, señor Peña",ins:[
 K("¿Esto se va a mantener o se caerá cuando mis vecinos se conecten otra vez?","Will this hold, or will it drop again when my neighbors connect again?"),
 S("No puedo prometer que nunca pase, porque las redes de los vecinos pueden cambiar, pero el canal que elegí está mucho menos saturado. También configuré el router para elegir un canal libre por sí solo.","I can’t promise it never will, because the neighbors’ networks can change, but the channel I chose is much less crowded. I also set the router to choose a clear channel on its own.","Sea honesto con los límites (Be honest about limits)."),
 S("¿Le parece razonable?","Does that sound reasonable?"),
 K("Sí, es justo.","Yes, that’s fair.")],
 end:"Gracias por llamar a Brightdesk. Que tenga una excelente noche",end_ins:[SVs,SVsC]},
e31:{mid:"Perfecto. Su servicio terminará",ins:[
 K("¿Tengo que devolver el módem aunque ya está viejo?","Do I have to return the modem even though it’s old?"),
 S("Sí, es propiedad de Northwave, pero es muy fácil: le enviaré una etiqueta prepagada y solo debe dejar el paquete en una oficina de envíos. Tiene treinta días.","Yes, it belongs to Northwave, but it’s very easy: I’ll send you a prepaid label and you just drop the package at a shipping office. You have thirty days.","Anticipe la siguiente pregunta (Anticipate the next question)."),
 S("¿Tiene sentido hasta aquí?","Does that make sense so far?"),
 K("Sí, gracias.","Yes, thank you.")],
 end:"Gracias por haber sido nuestro cliente",end_ins:[SVs,SVsC]},
e32:{mid:"Por supuesto. Ya hice el reembolso",ins:[
 K("¿Y cuándo veré el reembolso?","And when will I see the refund?"),
 S("Lo verá en su tarjeta en tres a cinco días hábiles. Le doy el número de referencia para que pueda seguirlo: 77201.","You’ll see it on your card in three to five business days. I’ll give you the reference number so you can track it: 77201.","Dé la fecha y una referencia (Give a date and a reference)."),
 S("¿Quiere que lo repita?","Would you like me to repeat that?"),
 K("No, ya lo anoté.","No, I wrote it down.")]}
};
const L=(window.EXTRA_LESSONS||[]);
Object.keys(X).forEach(id=>{
  const l=L.find(z=>z.id===id); if(!l) return;
  const e=X[id];
  const find=(sub)=>l.script.findIndex(s=>s[0]==="a"&&s[1].indexOf(sub)>=0);
  if(e.end){const j=find(e.end); if(j>=0) l.script.splice(j,0,...e.end_ins);}
  const i=find(e.mid); if(i>=0) l.script.splice(i,0,...e.ins);
  l.mins=(l.mins||16)+3;
});
})();
