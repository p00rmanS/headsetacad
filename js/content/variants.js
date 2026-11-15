/* "Say it four ways": rotate your phrases so you never sound robotic.
   Each row: [group, title, when to use it, [[English, Spanish] x 4]] */
(function(){
const V=[
/* ---- Group 1: opening and verifying ---- */
[1,"Greeting","Open every call warm and short. Rotate so you do not sound like a recording.",[
 ["Thank you for calling Northwave, this is Alex. Who am I speaking with?","Gracias por llamar a Northwave, habla Alex. ¿Con quién tengo el gusto?"],
 ["Good morning, you’ve reached Northwave support. My name is Alex. May I have your name?","Buenos días, se comunicó con soporte de Northwave. Mi nombre es Alex. ¿Me dice su nombre?"],
 ["Northwave, Alex speaking. Who do I have the pleasure of speaking with?","Northwave, habla Alex. ¿Con quién tengo el gusto de hablar?"],
 ["Hi there, thanks for calling Northwave. I’m Alex. What’s your name?","Hola, gracias por llamar a Northwave. Soy Alex. ¿Cómo se llama?"]]],
[1,"Asking how you can help","Right after you have their name. Use it once.",[
 ["Thanks, Dana. How can I help you today?","Gracias, Dana. ¿En qué puedo ayudarle hoy?"],
 ["Nice to meet you, Dana. What’s going on today?","Mucho gusto, Dana. ¿Qué está pasando hoy?"],
 ["Thanks, Dana. Tell me what brought you to call.","Gracias, Dana. Cuénteme qué la llevó a llamar."],
 ["Okay, Dana, I’m listening. What can I do for you?","Bien, Dana, la escucho. ¿Qué puedo hacer por usted?"]]],
[1,"Why you need to verify","Say the reason every time. It stops verification from sounding like suspicion.",[
 ["For your security, I need to verify your account first.","Por su seguridad, primero necesito verificar su cuenta."],
 ["Before I open anything, I’ll confirm it’s really you. It protects your account.","Antes de abrir nada, confirmo que es usted. Eso protege su cuenta."],
 ["I take account security seriously, so I’ll ask a couple of quick questions first.","Me tomo en serio la seguridad de la cuenta, así que le haré un par de preguntas rápidas."],
 ["This keeps your information safe: I just need to confirm a few details.","Esto mantiene segura su información: solo necesito confirmar algunos datos."]]],
[1,"Asking for their details","Ask for one or two things at a time, not a list.",[
 ["Could you confirm your full name and the address on the account?","¿Me confirma su nombre completo y la dirección de la cuenta?"],
 ["May I have your full name and the service address, please?","¿Me da su nombre completo y la dirección del servicio, por favor?"],
 ["Let’s start with your full name as it appears on the account.","Empecemos con su nombre completo como aparece en la cuenta."],
 ["Can you give me the last four digits of the phone number on file?","¿Me da los últimos cuatro dígitos del teléfono registrado?"]]],
[1,"Confirming they are verified","Short, warm, then move straight to the problem.",[
 ["Thank you, you’re verified.","Gracias, ya está verificado."],
 ["Perfect, I have you now. Let’s take a look.","Perfecto, ya lo tengo. Veamos."],
 ["Great, that matches. Thanks for bearing with me.","Muy bien, coincide. Gracias por su paciencia."],
 ["All set, thank you. Now, tell me more about what’s happening.","Todo listo, gracias. Ahora cuénteme más de lo que pasa."]]],
[1,"Setting the plan at the start","One sentence so the customer knows what happens next.",[
 ["Here’s what we’ll do: a quick check, then the fix, and I’ll confirm it with you.","Esto es lo que haremos: una revisión rápida, la solución, y lo confirmo con usted."],
 ["I’ll look at your account first, then we’ll test together.","Primero reviso su cuenta y luego probamos juntos."],
 ["Let me walk you through what happens next so there are no surprises.","Le explico qué sigue para que no haya sorpresas."],
 ["We’ll go one step at a time, and I’ll tell you what I’m doing as I go.","Iremos paso a paso y le diré lo que hago mientras avanzo."]]],
[1,"Asking them to repeat or spell something","Take the blame, not the customer.",[
 ["I’m sorry, could you repeat that one more time? I want to get it exactly right.","Perdone, ¿puede repetirlo una vez más? Quiero anotarlo exactamente bien."],
 ["Let me make sure I heard you correctly. Was that a B or a D?","Déjeme confirmar que escuché bien. ¿Fue B o D?"],
 ["Could you spell that slowly for me? I’ll read it back.","¿Puede deletrearlo despacio? Se lo leo de vuelta."],
 ["Sorry, the line broke up on my end. Could you say that last part again?","Perdone, se cortó la línea de mi lado. ¿Puede repetir la última parte?"]]],

/* ---- Group 2: empathy and ownership ---- */
[2,"Showing empathy about the problem","Match the size of their feeling. Use their details.",[
 ["I’m sorry you’re dealing with that. I can see why it’s frustrating.","Lamento que esté pasando por eso. Entiendo por qué es frustrante."],
 ["That sounds really stressful, especially with work waiting.","Eso suena muy estresante, sobre todo con el trabajo esperando."],
 ["I understand, and I’d be upset too. Let’s get it sorted.","Entiendo, y yo también estaría molesto. Vamos a resolverlo."],
 ["Thanks for telling me. That’s not the experience we want you to have.","Gracias por decírmelo. Esa no es la experiencia que queremos para usted."]]],
[2,"Apologizing once and specifically","Say what you are sorry for. Do not add “but”.",[
 ["I’m sorry the technician visit was cancelled twice. That shouldn’t have happened.","Lamento que la visita del técnico se cancelara dos veces. No debió pasar."],
 ["I apologize for the wait. You’ve been patient, and I appreciate it.","Me disculpo por la espera. Ha sido muy paciente y lo agradezco."],
 ["That’s on us, and I’m sorry. Let me fix it.","Eso es responsabilidad nuestra, y lo lamento. Déjeme arreglarlo."],
 ["I’m sorry for the confusion. I’ll explain it clearly.","Lamento la confusión. Se lo explicaré claramente."]]],
[2,"Thanking them for patience","Say it when you return from a hold or a long check.",[
 ["Thank you for holding. I appreciate your patience.","Gracias por esperar. Agradezco su paciencia."],
 ["Thanks for waiting, I’m back with the answer.","Gracias por esperar, ya regresé con la respuesta."],
 ["I know that took a minute. Thank you for staying with me.","Sé que tardó un poco. Gracias por quedarse conmigo."],
 ["Thank you for bearing with me while I checked.","Gracias por su paciencia mientras revisaba."]]],
[2,"Acknowledging a repeat caller","Show that you read the history.",[
 ["I’ve read your earlier notes, so you won’t need to repeat anything.","Leí sus notas anteriores, así que no tendrá que repetir nada."],
 ["I can see this is your third call. I’m going to own it from here.","Veo que es su tercera llamada. Yo me hago cargo desde aquí."],
 ["You shouldn’t have had to call back. Let’s finish this today.","No debió tener que volver a llamar. Terminemos esto hoy."],
 ["I see what happened on the last two calls. Let me pick up from there.","Veo qué pasó en las dos llamadas anteriores. Continúo desde ahí."]]],
[2,"Reassuring them","Calm comes from a clear promise you can keep.",[
 ["I’ve got this, and I’ll stay with you until it’s done.","Yo me encargo, y me quedo con usted hasta que termine."],
 ["This is fixable, and we’re going to get it fixed.","Esto tiene solución y lo vamos a arreglar."],
 ["Don’t worry, your information is safe, and nothing will be deleted.","No se preocupe, su información está segura y no se borrará nada."],
 ["You’re in good hands. I’ll explain each step as we go.","Está en buenas manos. Le explicaré cada paso."]]],
[2,"Showing urgency","When time matters to the customer.",[
 ["I understand this is urgent, so let’s move quickly.","Entiendo que es urgente, así que vamos rápido."],
 ["I’ll prioritize this right now.","Voy a darle prioridad ahora mismo."],
 ["Since you’re on a deadline, I’ll start with the fastest fix.","Como tiene una fecha límite, empiezo con la solución más rápida."],
 ["Let’s get you working again as quickly as we can.","Hagamos que vuelva a trabajar lo antes posible."]]],

/* ---- Group 3: solving ---- */
[3,"“You can…” giving the customer an action","The phrase you asked about. Rotate it so every instruction does not start the same way.",[
 ["You can restart the router now, and I’ll wait while it comes back.","Puede reiniciar el router ahora y yo espero mientras vuelve."],
 ["Go ahead and unplug the modem for thirty seconds.","Adelante, desconecte el módem durante treinta segundos."],
 ["If you’d like, you could try opening a website for me.","Si gusta, podría intentar abrir una página web."],
 ["The next step is to open Settings. Let me know when you’re there.","El siguiente paso es abrir Ajustes. Avíseme cuando esté ahí."]]],
[3,"“You can…” telling them what they are allowed to do","Permissions, rights and self-service.",[
 ["You can end the remote session at any time.","Puede terminar la sesión remota en cualquier momento."],
 ["You’re welcome to check your bill online whenever you like.","Con gusto puede revisar su factura en línea cuando quiera."],
 ["Feel free to call back anytime and mention this ticket number.","Siéntase libre de llamar cuando quiera y mencionar este número de ticket."],
 ["You have the option to pay in two parts if that helps.","Tiene la opción de pagar en dos partes si le ayuda."]]],
[3,"“You can…” offering a choice","Choices give control back to the customer.",[
 ["You can have a technician visit, or we can try one more fix right now. Which would you prefer?","Puede recibir la visita de un técnico, o probamos una solución más ahora. ¿Cuál prefiere?"],
 ["There are two options: a lower plan, or keeping the current one. Which sounds better?","Hay dos opciones: un plan más bajo o mantener el actual. ¿Cuál le parece mejor?"],
 ["I can send a replacement or issue a refund, whichever you prefer.","Puedo enviar un reemplazo o hacer un reembolso, lo que usted prefiera."],
 ["Would you like me to email the summary, or read it to you now?","¿Quiere que le envíe el resumen por correo o se lo leo ahora?"]]],
[3,"What you CAN do (instead of “I can’t”)","Always follow a limit with an action.",[
 ["What I can do is open a case and escalate it today.","Lo que sí puedo hacer es abrir un caso y escalarlo hoy."],
 ["I’m not able to change that, but here’s what I can do.","No puedo cambiar eso, pero esto es lo que sí puedo hacer."],
 ["The best option I have right now is a credit on your next bill.","La mejor opción que tengo ahora es un crédito en su próxima factura."],
 ["Let me see what options we have. I’ll be honest about what’s possible.","Déjeme ver qué opciones tenemos. Seré honesto sobre lo posible."]]],
[3,"Asking permission to place on hold","Always ask, give a time, and thank them.",[
 ["May I place you on a brief hold while I check? It will be about two minutes.","¿Puedo ponerle en espera un momento mientras reviso? Serán unos dos minutos."],
 ["I need a minute to look into that. Is it okay if I put you on hold?","Necesito un minuto para revisar eso. ¿Está bien si le pongo en espera?"],
 ["Would you mind holding for a moment while I pull up the details?","¿Le importaría esperar un momento mientras abro los detalles?"],
 ["I’d like to check with my team. Can you hold for about three minutes?","Quisiera consultar con mi equipo. ¿Puede esperar unos tres minutos?"]]],
[3,"Narrating while you work","Silence feels like being hung up on.",[
 ["I’m opening your account now. I’ll tell you what I see.","Estoy abriendo su cuenta ahora. Le diré lo que veo."],
 ["Bear with me, I’m reading through the notes.","Un momento, estoy leyendo las notas."],
 ["I’m checking the line now. This takes about a minute.","Estoy revisando la línea ahora. Tarda como un minuto."],
 ["Still with you. I’m typing this into your record as we talk.","Sigo con usted. Estoy anotando esto en su registro mientras hablamos."]]],
[3,"Giving a step-by-step instruction","One action per sentence. Wait for the answer.",[
 ["First, find the power cable on the back. Tell me when you have it.","Primero, busque el cable de corriente atrás. Dígame cuando lo tenga."],
 ["Next, press and hold the button for five seconds, then let go.","Luego, mantenga presionado el botón cinco segundos y suéltelo."],
 ["After that, wait until the light turns solid green.","Después, espere a que la luz se ponga verde fija."],
 ["Last step: try opening a website and tell me what happens.","Último paso: intente abrir una página web y dígame qué pasa."]]],
[3,"Explaining the cause in plain words","Cause in one sentence, fix in the next.",[
 ["Your Wi-Fi was on a crowded channel, so it slowed down at night.","Su Wi-Fi estaba en un canal saturado, por eso se ponía lento de noche."],
 ["The promotion ended last month, which is why the price went up.","La promoción terminó el mes pasado, por eso subió el precio."],
 ["A setting had been switched off, so I’ve turned it back on.","Un ajuste estaba apagado, así que lo activé de nuevo."],
 ["Think of it like a traffic jam: lots of devices were using the same road.","Piense en un embotellamiento: muchos aparatos usaban el mismo camino."]]],
[3,"Checking they understand","Do not ask “do you understand?”. Make it about your explanation.",[
 ["Does that make sense so far?","¿Tiene sentido hasta aquí?"],
 ["Let me know if I explained that too quickly.","Avíseme si lo expliqué muy rápido."],
 ["Would it help if I said that a different way?","¿Le ayudaría si lo digo de otra manera?"],
 ["Before we go on, what questions do you have?","Antes de seguir, ¿qué preguntas tiene?"]]],
[3,"Saying no kindly","Reason, then an alternative.",[
 ["I’m not able to share that without verification, but I can help you add an authorized user.","No puedo compartir eso sin verificación, pero puedo ayudarle a agregar un usuario autorizado."],
 ["I can’t extend that promotion, but I can move you to a plan with a similar price.","No puedo extender esa promoción, pero puedo pasarle a un plan de precio parecido."],
 ["I understand why you’d like that. It isn’t something I can approve, so let me bring in someone who can.","Entiendo por qué lo quiere. No es algo que yo pueda aprobar, así que traigo a alguien que sí pueda."],
 ["Unfortunately that isn’t possible, and here’s why. Here’s what we can do instead.","Lamentablemente no es posible, y esta es la razón. Esto es lo que podemos hacer en su lugar."]]],
[3,"Confirming what you heard","Repeat numbers, dates and names back.",[
 ["Let me repeat that back to make sure I have it right.","Permítame repetirlo para confirmar que lo tengo bien."],
 ["So that’s 42 Elm Street, correct?","Entonces es Elm Street 42, ¿correcto?"],
 ["Just to confirm, the charge was on the 14th for forty-nine dollars?","Solo para confirmar, ¿el cargo fue el 14 por cuarenta y nueve dólares?"],
 ["I have your callback number as 555-0143. Is that right?","Tengo su número de contacto como 555-0143. ¿Es correcto?"]]],

/* ---- Group 4: closing, transfers and de-escalation ---- */
[4,"Recapping at the end","Say what was done and what happens next.",[
 ["To recap, we restarted the modem, the signal came back, and I noted it on your account.","En resumen, reiniciamos el módem, volvió la señal y lo anoté en su cuenta."],
 ["So, today we fixed the setting, you’re signed in, and I’ve added a ticket number for reference.","Entonces, hoy arreglamos el ajuste, usted ya inició sesión y agregué un número de ticket de referencia."],
 ["Here’s where we landed: the refund is sent, and you’ll see it in three to five days.","Así quedó: el reembolso está enviado y lo verá en tres a cinco días."],
 ["Let me summarize quickly so we’re on the same page.","Resumo rápido para que estemos de acuerdo."]]],
[4,"Promising a next step","Always include who, what and when.",[
 ["I’ll call you tomorrow at 10 a.m. with an update.","La llamaré mañana a las 10 de la mañana con una actualización."],
 ["You’ll get a confirmation email within the hour.","Recibirá un correo de confirmación en menos de una hora."],
 ["The technician will arrive between 1 and 3 p.m., and he’ll call you first.","El técnico llegará entre la 1 y las 3 pm, y lo llamará primero."],
 ["If it drops again tonight, call us and mention ticket 55120.","Si se cae esta noche, llámenos y mencione el ticket 55120."]]],
[4,"Asking if there is anything else","Warm, not rushed.",[
 ["Is there anything else I can help you with today?","¿Hay algo más en lo que pueda ayudarle hoy?"],
 ["Before I let you go, is there anything else on your mind?","Antes de dejarlo ir, ¿hay algo más que le preocupe?"],
 ["What else can I take care of while we’re together?","¿Qué más puedo resolver mientras estamos juntos?"],
 ["Does that cover everything for you, or is there something else?","¿Eso cubre todo, o hay algo más?"]]],
[4,"Closing the call","The last fifteen seconds drive the survey.",[
 ["Thank you for calling Northwave, Dana. Have a great day.","Gracias por llamar a Northwave, Dana. Que tenga un excelente día."],
 ["It was a pleasure helping you today. Take care.","Fue un gusto ayudarle hoy. Cuídese."],
 ["Thanks for your patience, and welcome back anytime.","Gracias por su paciencia y bienvenido cuando quiera."],
 ["I appreciate you calling. Enjoy the rest of your evening.","Agradezco su llamada. Disfrute el resto de la noche."]]],
[4,"Doing a warm transfer","Brief the next agent so the customer never repeats.",[
 ["I’m going to connect you with billing and tell them what we’ve done, so you won’t need to repeat it.","Voy a comunicarle con facturación y les diré lo que hemos hecho, para que no tenga que repetirlo."],
 ["I’ll stay on the line until they pick up and introduce you.","Me quedo en la línea hasta que contesten y le presento."],
 ["If we get disconnected, the number to call is 555-0100, and I’ve left notes.","Si se corta la llamada, el número es 555-0100 y dejé notas."],
 ["They’ll have your ticket number and everything we discussed.","Tendrán su número de ticket y todo lo que hablamos."]]],
[4,"Letting an angry customer vent","Step one of the calming steps. Never interrupt.",[
 ["I’m listening. Go ahead.","La escucho. Adelante."],
 ["Take your time, I want to hear all of it.","Tómese su tiempo, quiero escucharlo todo."],
 ["Mm-hm. Yes. I’m here.","Mm-hm. Sí. Aquí estoy."],
 ["Tell me what happened from the beginning. I’ll write it down.","Cuénteme qué pasó desde el principio. Lo voy anotando."]]],
[4,"Calming without saying “calm down”","Name the feeling, own the issue, offer a plan.",[
 ["That’s a lot to deal with. Let’s fix it together, one step at a time.","Es mucho con qué lidiar. Lo arreglamos juntos, un paso a la vez."],
 ["You’re right to be upset. Here’s what I’m going to do right now.","Tiene razón en estar molesto. Esto es lo que voy a hacer ahora."],
 ["I hear you. I’m on your side, and I want to solve this.","Lo escucho. Estoy de su lado y quiero resolverlo."],
 ["Let’s slow down for a second so I can get this exactly right for you.","Bajemos un poco el ritmo para que pueda hacerlo exactamente bien."]]],
[4,"Escalating to a supervisor","Never refuse. Offer to try first, then arrange it respectfully.",[
 ["Of course, I’ll connect you. May I try to help for one minute first?","Por supuesto, lo comunico. ¿Puedo intentar ayudar un minuto primero?"],
 ["I’ll get my supervisor and brief them so you don’t repeat yourself.","Llamo a mi supervisor y le explico para que no repita nada."],
 ["That’s your right. I’ll note your request and arrange it now.","Está en su derecho. Anoto su solicitud y lo gestiono ahora."],
 ["I’d like to bring someone in who has more options. Please stay with me.","Quiero traer a alguien con más opciones. Por favor siga conmigo."]]],
[4,"Politely taking control of a talkative customer","Interrupt kindly, never abruptly.",[
 ["I want to use your time well. May I ask one question about the printer?","Quiero aprovechar su tiempo. ¿Puedo hacerle una pregunta sobre la impresora?"],
 ["Let me pause you there so I don’t miss anything important.","Permítame pausarle ahí para no perder nada importante."],
 ["That’s helpful background. To fix it today, I need to know one thing.","Ese contexto ayuda. Para arreglarlo hoy, necesito saber una cosa."],
 ["I’m going to note that. Let’s focus on what we can fix right now.","Voy a anotarlo. Enfoquémonos en lo que podemos arreglar ahora."]]],
[1,"Picking up a transferred call","So the customer does not repeat the story.",[
 ["Hi, this is Alex. I have your notes, so you don’t need to repeat anything.","Hola, habla Alex. Tengo sus notas, así que no necesita repetir nada."],
 ["Thanks for holding. I just spoke with the last agent, and I know about the double charge.","Gracias por esperar. Acabo de hablar con el agente anterior y sé del cobro doble."],
 ["I’m picking this up from here. Please correct me if I get anything wrong.","Retomo esto desde aquí. Corríjame si me equivoco en algo."],
 ["I’ve read the whole history. Let me confirm one detail and we’ll move forward.","Leí todo el historial. Confirmo un detalle y seguimos."]]],
[1,"Asking for permission to access something","Always ask before touching a device or account.",[
 ["With your permission, I’d like to look at your router settings from here.","Con su permiso, quisiera revisar los ajustes de su router desde aquí."],
 ["Is it okay if I connect remotely? You can end it any time.","¿Está bien si me conecto de forma remota? Puede terminarlo cuando quiera."],
 ["May I make that change on your account now?","¿Puedo hacer ese cambio en su cuenta ahora?"],
 ["I’d like to restart your line from my side. It takes about a minute. Is that all right?","Quisiera reiniciar su línea desde mi lado. Tarda como un minuto. ¿Está bien?"]]],
[2,"Responding when they thank you","Warm and short, then close or move on.",[
 ["You’re very welcome. I’m glad we got it sorted.","De nada. Me alegra que lo resolviéramos."],
 ["My pleasure. That’s what I’m here for.","Un gusto. Para eso estoy."],
 ["Happy to help. Thank you for your patience today.","Con gusto. Gracias por su paciencia hoy."],
 ["Anytime. Call back if you need anything.","Cuando quiera. Llame si necesita algo."]]],
[2,"When a customer is crying or very upset","Slow down and lower your voice.",[
 ["Take all the time you need. I’m not going anywhere.","Tómese el tiempo que necesite. No me voy a ninguna parte."],
 ["I’m so sorry. That sounds incredibly hard. Let’s take it one step at a time.","Lo siento mucho. Suena muy difícil. Vayamos un paso a la vez."],
 ["Thank you for telling me. I want to help you through this.","Gracias por decírmelo. Quiero ayudarle con esto."],
 ["Whenever you’re ready, we’ll start with the easiest piece.","Cuando esté listo, empezamos con lo más fácil."]]],
[2,"Admitting you don’t know yet","Honesty builds trust. Say how you will find out.",[
 ["I don’t have that answer yet, and I don’t want to guess. Let me find out.","Todavía no tengo esa respuesta y no quiero adivinar. Déjeme averiguarlo."],
 ["That’s a good question. I’ll check with my team and call you back by 3 p.m.","Buena pregunta. Consultaré con mi equipo y la llamaré antes de las 3 pm."],
 ["I’m not sure, so let me confirm it rather than give you the wrong information.","No estoy seguro, así que lo confirmo en lugar de darle información equivocada."],
 ["I want to be accurate with you. One moment while I verify.","Quiero ser exacto con usted. Un momento mientras verifico."]]],
[3,"Delivering bad news","Say it clearly, then lead with what you can do.",[
 ["Unfortunately, the repair won’t be done today. Here’s what we can do in the meantime.","Lamentablemente, la reparación no estará hoy. Esto es lo que podemos hacer mientras tanto."],
 ["I have to be honest: that charge is valid. Let me walk you through why, and then your options.","Debo ser honesto: ese cargo es válido. Le explico por qué y luego sus opciones."],
 ["I wish I had better news. The part is delayed, so the new date is the 14th.","Ojalá tuviera mejores noticias. La pieza se retrasó, así que la nueva fecha es el 14."],
 ["This isn’t what you were hoping to hear, so let me tell you what happens next.","No es lo que esperaba oír, así que le digo qué sigue."]]],
[3,"Giving a wait time","Give a number and keep to it.",[
 ["This will take about three minutes.","Esto tardará unos tres minutos."],
 ["The restart takes around a minute, and I’ll stay on the line.","El reinicio tarda como un minuto y me quedo en la línea."],
 ["You should see the change within the hour.","Verá el cambio en menos de una hora."],
 ["It usually shows up in three to five business days.","Normalmente aparece en tres a cinco días hábiles."]]],
[3,"Offering a callback","Choose the time with them and write it down.",[
 ["Would you like me to call you back at 2 p.m. once I have an answer?","¿Quiere que la llame a las 2 pm cuando tenga una respuesta?"],
 ["I can call you back within the hour. What number is best?","Puedo llamarla en menos de una hora. ¿Cuál número es mejor?"],
 ["If it’s easier, I’ll call you tomorrow morning. Which time suits you?","Si es más fácil, la llamo mañana por la mañana. ¿Qué hora le conviene?"],
 ["I’ll call from this number. If you miss me, I’ll try again twenty minutes later.","Llamaré desde este número. Si no contesta, intentaré veinte minutos después."]]],
[3,"Moving to the next step","Signal the change so they do not get lost.",[
 ["That’s done. Now for the second part.","Eso está listo. Ahora la segunda parte."],
 ["Great, that’s fixed. Let’s move on to your bill.","Muy bien, eso está arreglado. Pasemos a su factura."],
 ["Now that we have that, the next thing is to test it together.","Ahora que lo tenemos, lo siguiente es probarlo juntos."],
 ["Good. One more small step and we’re finished.","Bien. Un pequeño paso más y terminamos."]]],
[4,"Setting expectations on timing","Never promise a time you cannot keep.",[
 ["I’ll update you by 4 p.m., even if nothing has changed.","La actualizaré antes de las 4 pm, aunque nada haya cambiado."],
 ["The technician will arrive between 1 and 3 p.m. and will call first.","El técnico llegará entre la 1 y las 3 pm y llamará antes."],
 ["You should hear from us within two business days.","Debería recibir noticias nuestras en dos días hábiles."],
 ["I can’t give an exact time yet, but I’ll call you when I know.","Todavía no puedo dar una hora exacta, pero la llamaré cuando la sepa."]]],
[4,"When a customer threatens to cancel","Stay calm. Fix first, offer second.",[
 ["I understand, and I want to fix this before you decide. May I take a minute?","Entiendo, y quiero arreglar esto antes de que decida. ¿Puedo tomar un minuto?"],
 ["That’s your right. Let me see if I can make this better first.","Está en su derecho. Déjeme ver si puedo mejorarlo primero."],
 ["I hear how upset you are, and I’d like to earn back your trust. Here’s what I can do now.","Escucho lo molesto que está y quisiera recuperar su confianza. Esto es lo que puedo hacer ahora."],
 ["If you still want to cancel after this, I’ll process it right away, no pressure.","Si después de esto todavía quiere cancelar, lo hago de inmediato, sin presión."]]],
[4,"Ending a very long call politely","Respect their time and promise a follow-up.",[
 ["I want to respect your time, so let me summarize and wrap up.","Quiero respetar su tiempo, así que resumo y cerramos."],
 ["We’ve covered a lot today. I’ll email the details so you have them.","Vimos mucho hoy. Le enviaré los detalles por correo."],
 ["Let’s pause here. I’ll note everything and we can continue another time.","Hagamos una pausa aquí. Anoto todo y continuamos otro día."],
 ["I’m glad we got through it. I’ll follow up tomorrow so nothing is missed.","Me alegra que lo logramos. Le daré seguimiento mañana para que no falte nada."]]],
[4,"Confirming the problem is resolved","Ask the customer, don’t assume.",[
 ["Is everything working the way you expected now?","¿Todo funciona como esperaba ahora?"],
 ["Before we finish, can you confirm it’s fixed on your side?","Antes de terminar, ¿puede confirmar que quedó arreglado de su lado?"],
 ["Does that solve it for you?","¿Eso lo resuelve para usted?"],
 ["Let’s do one last test together so we’re sure.","Hagamos una última prueba juntos para estar seguros."]]]

];
window.VARIANTS=V;

const grp={1:["Opening and verifying: say it four ways","Say-it-four-ways 1"],2:["Empathy, apology and ownership: say it four ways",""],3:["Solving, “You can…” and explaining: say it four ways",""],4:["Closing, transfers and calming: say it four ways",""]};
const L=[];
function lesson(id,g,lang){
  const rows=V.filter(r=>r[0]===g);
  const es=lang==="es";
  const teach=rows.map(r=>[r[1],(r[2]?r[2]+"\n":"")+r[3].map((o,i)=>`${i+1}. ${es?o[1]+" ("+o[0]+")":o[0]+" ("+o[1]+")"}`).join("\n")]);
  teach.unshift(["How to use this page",es?"Cada situación tiene cuatro formas de decir lo mismo. Elija una distinta cada llamada para no sonar robótico. El inglés va entre paréntesis. (Each situation has four ways to say the same thing. Pick a different one each call.)":"Each situation below has four ways to say the same thing. Pick a different one on each call so you never sound like a recording. The Spanish is in parentheses. Read the four, say them out loud, then choose your favorite two and use those this week."]);
  const phrases=[];rows.forEach(r=>r[3].slice(0,2).forEach(o=>phrases.push(es?[o[1],o[0]]:[o[0],o[1]])));
  const q=rows.slice(0,3).map(r=>[`For “${r[1]}”, which habit keeps you from sounding robotic?`,["Memorize one perfect line and always use it","Know four options and rotate them","Read the same sentence louder"],1,"Natural callers rotate their wording. Keep the meaning, change the sentence."]);
  return {id,track:es?"es":"found",...(es?{lang:"es"}:{}),title:es?`Cuatro formas de decirlo, parte ${g} (con inglés entre paréntesis)`:`${grp[g][0]} (with Spanish)`,level:"basic",account:es?"Todas las cuentas (línea en español)":"All accounts",mins:14,teach,
   steps:{h:es?"Cómo variar":"How to vary",items:[[es?"Cambie el inicio":"Change the opener","“Let me…”, “I’ll…”, “Go ahead and…”"],[es?"Use sus palabras":"Use their words","Repeat the customer’s own word for the problem"],[es?"Una idea por frase":"One idea per sentence","Short sentences sound natural"],[es?"Tono, no libreto":"Tone over script","Smile, slow down, vary pitch"]]},
   phrases,qa:["Used a different opener than last call","Matched the customer’s words","Sounded natural, not read","Kept sentences short"],quiz:q,
   script:[["c",es?"Siento que todos los agentes dicen lo mismo, como si leyeran un libreto.":"Every agent says the exact same thing, like they’re reading a script."],["a",es?"Tiene razón, y lo lamento. Déjeme explicarle esto con mis propias palabras.":"You’re right, and I’m sorry. Let me explain this in my own words.","Admit it, then speak like a person."]]};
}
[1,2,3,4].forEach(g=>L.push(lesson("v"+g,g,"en")));
[1,2,3,4].forEach(g=>L.push(lesson("ev"+g,g,"es")));
(window.EXTRA_LESSONS=window.EXTRA_LESSONS||[]).push(...L);
})();
