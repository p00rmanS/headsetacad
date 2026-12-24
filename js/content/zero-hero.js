/* Zero to Hero: a bilingual path from first sounds to a full call. */
(function(){
(window.EXTRA_TRACKS=window.EXTRA_TRACKS||[]).push({id:"zero",code:"0-HERO",name:"Zero to Hero",blurb:"Start here if you are new to working in two languages: sounds, greetings, numbers, then a full call. Spanish first, then Tagalog."});

/* line = "Said (Meaning)" */
const A=(say,mean,note)=>["a",say+" ("+mean+")",note];
const C=(say,mean)=>["c",say+" ("+mean+")"];
const L=[];
const add=(id,lang,title,level,mins,teach,stepsH,items,phrases,script,qa,quiz)=>L.push({id,track:"zero",lang,title,level,mins,
  account:lang==="es"?"All accounts (línea en español)":"All accounts (Tagalog line)",teach,steps:{h:stepsH,items},phrases,script,qa,quiz});

/* ---------- SPANISH ---------- */
add("z0","es","Zero 1: say Spanish sounds correctly","basic",10,
[["Why start here","If your sounds are clear, customers understand you even with small grammar mistakes. Spanish is read the way it is written, so a few rules take you a long way."],
 ["Five vowels, always the same","A = “ah”, E = “eh”, I = “ee”, O = “oh”, U = “oo”. Keep them short and clean. “Internet” sounds like “een-tehr-NEHT”."],
 ["Letters that change","H is silent: “hola” = “OH-lah”. J sounds like a strong English H: “ajuste” = “ah-HOOS-teh”. Ñ sounds like “ny”: “señor” = “seh-NYOR”. LL sounds like “y”: “llamada” = “yah-MAH-dah”."],
 ["Where the stress goes","An accent mark shows the loud part: “teléfono” = “teh-LEH-foh-noh”. Without one, words ending in a vowel, N or S stress the second-to-last part; others stress the last."]],
"Practice in this order",[["1. Vowels","Say A E I O U five times, slowly"],["2. Silent H","hola, hasta, hoy"],["3. J and Ñ","ajuste, señora"],["4. Stress","teléfono, número, módem"]],
[["Hola","Hello"],["Señor / Señora","Sir / Ma’am"],["Llamada","Call"],["Hoy","Today"],["Teléfono","Telephone"],["Número","Number"],["Ajuste","Setting"],["Gracias","Thank you"]],
[A("Hola","Hello","Say: OH-lah"),C("Buenos días","Good morning"),A("Buenos días, señora","Good morning, ma’am","Say: BWEH-nohs DEE-ahs, seh-NYOH-rah"),C("¿Quién habla?","Who is speaking?"),A("Habla Alex","This is Alex","H is silent: AH-blah"),C("Tengo un problema con mi teléfono","I have a problem with my phone"),A("Entiendo","I understand","Say: ehn-TYEHN-doh"),C("¿Me puede ayudar?","Can you help me?"),A("Sí, con mucho gusto","Yes, with pleasure","Say: see, kohn MOO-choh GOOS-toh"),C("Gracias","Thank you"),A("A usted","Thank you (to you)","Say: ah oos-TEHD")],
["Vowels are clean","H stayed silent","Ñ and J are right","Spoke slowly"],
[["How do you say the H in “hola”?",["Like English H","It is silent","Like K"],1,"Spanish H is silent."],["What does Ñ sound like?",["n","ny","m"],1,"Señor sounds like seh-NYOR."]]);

add("z1","es","Zero 2: greetings and survival phrases","basic",10,
[["Your lifeline lines","You will not understand everything at first. These lines buy you time politely: ask them to repeat, to slow down, or to wait."],
 ["Use usted","Say usted with customers. “¿Cómo está usted?” is respectful; “¿Cómo estás?” is for friends."],
 ["Be honest","If you are still learning, say so and keep going: “Disculpe, ¿puede hablar más despacio?” Most customers slow down happily."]],
"When you are stuck",[["Ask to slow down","¿Puede hablar más despacio?"],["Ask to repeat","¿Puede repetir, por favor?"],["Ask for a moment","Un momento, por favor"],["Offer another agent","Puedo comunicarle con un compañero"]],
[["Buenos días / Buenas tardes / Buenas noches","Good morning / afternoon / evening"],["¿En qué le puedo ayudar?","How can I help you?"],["Un momento, por favor","One moment, please"],["¿Puede repetir, por favor?","Can you repeat, please?"],["¿Puede hablar más despacio?","Can you speak more slowly?"],["Disculpe","Excuse me / sorry"],["Con mucho gusto","With pleasure"],["De nada","You’re welcome"]],
[A("Buenas tardes, gracias por llamar. Habla Alex.","Good afternoon, thank you for calling. This is Alex."),C("Buenas tardes, mi internet no sirve","Good afternoon, my internet isn’t working"),A("Lo siento. ¿Puede repetir, por favor?","I’m sorry. Can you repeat, please?"),C("Mi internet no funciona","My internet doesn’t work"),A("Gracias. ¿Puede hablar más despacio?","Thank you. Can you speak more slowly?"),C("Claro que sí","Of course"),A("Muy amable. Un momento, por favor.","Very kind. One moment, please."),C("Está bien","That’s fine"),A("Gracias por esperar. ¿En qué le puedo ayudar?","Thanks for waiting. How can I help you?"),C("Quiero internet otra vez","I want internet again"),A("Con mucho gusto le ayudo","I’ll gladly help you")],
["Used usted","Asked politely to repeat","Thanked them for waiting","Stayed calm"],
[["You did not understand. What do you say?",["¿Puede repetir, por favor?","Adiós","No sé"],0,"Ask politely to repeat."],["Which is respectful for a customer?",["¿Cómo estás?","¿Cómo está usted?","¿Qué onda?"],1,"Use usted."]]);

add("z2","es","Zero 3: numbers, spelling and money","basic",12,
[["0 to 10","cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez."],
 ["Tens","veinte (20), treinta (30), cuarenta (40), cincuenta (50), sesenta (60), setenta (70), ochenta (80), noventa (90), cien (100)."],
 ["Phone and account numbers","Read them one digit at a time and repeat them back. This avoids most mistakes."],
 ["Spelling names","Use a word for each letter: B de Burro, V de Vaca, M de Mamá, N de Nido, S de Sol, C de Casa."]],
"Repeat-back habit",[["1. Listen","Let them finish"],["2. Repeat","Digit by digit"],["3. Confirm","¿Es correcto?"],["4. Note","Type it right away"]],
[["cero, uno, dos, tres","0, 1, 2, 3"],["cuatro, cinco, seis, siete","4, 5, 6, 7"],["ocho, nueve, diez","8, 9, 10"],["veinte, treinta, cuarenta","20, 30, 40"],["cincuenta dólares","fifty dollars"],["¿Es correcto?","Is that correct?"],["¿Cómo se escribe?","How is it spelled?"],["Los últimos cuatro dígitos","The last four digits"]],
[A("¿Cuál es su número de teléfono?","What is your phone number?"),C("Cinco cinco cinco, cero uno cuatro tres","555-0143"),A("Repito: cinco cinco cinco, cero uno cuatro tres. ¿Es correcto?","I’ll repeat: 555-0143. Is that correct?"),C("Sí, correcto","Yes, correct"),A("¿Y su apellido, cómo se escribe?","And how do you spell your last name?"),C("Vega: V, E, G, A","Vega: V, E, G, A"),A("V de Vaca, E, G, A. Gracias.","V as in Vaca, E, G, A. Thank you."),C("¿Cuánto es mi factura?","How much is my bill?"),A("Son cincuenta dólares","It is fifty dollars"),C("¿Para cuándo?","By when?"),A("Para el día veinte","By the twentieth")],
["Read digits one by one","Repeated back","Asked to confirm","Said amounts clearly"],
[["How do you say 50?",["quince","cincuenta","cinco"],1,"Quince is 15, cincuenta is 50."],["Best habit with account numbers?",["Guess","Repeat back digit by digit","Skip"],1,"Repeating back prevents errors."]]);

add("z3","es","Level up 1: verify the customer","basic",12,
[["The pattern","Say the reason, then ask one thing at a time: “Por su seguridad…” then the question."],
 ["Two surnames","Many customers have two last names. Write both as they say them."],
 ["If it does not match","Stay kind: “Disculpe, no coincide. ¿Probamos con otro dato?”"]],
"Verification steps",[["1. Reason","Por su seguridad"],["2. Full name","Nombre completo"],["3. Address","Dirección"],["4. Extra check","Últimos cuatro dígitos"],["5. Confirm","Ya está verificado"]],
[["Por su seguridad","For your security"],["¿Me da su nombre completo?","Can you give me your full name?"],["¿Cuál es su dirección?","What is your address?"],["No coincide","It doesn’t match"],["Ya está verificado","You’re verified"],["Correo electrónico","Email"],["Cuenta","Account"],["Apellido","Last name"]],
[A("Por su seguridad, primero verifico su cuenta.","For your security, I verify your account first."),C("Está bien","That’s fine"),A("¿Me da su nombre completo?","Can you give me your full name?"),C("Rosa Gómez Díaz","Rosa Gómez Díaz"),A("Gracias, señora Gómez. ¿Cuál es su dirección?","Thank you, Mrs. Gómez. What is your address?"),C("Calle Roble, número doce","12 Roble Street"),A("¿Y los últimos cuatro dígitos del teléfono?","And the last four digits of the phone?"),C("Siete tres cero cinco","7305"),A("Perfecto, ya está verificada.","Perfect, you’re verified."),C("Gracias","Thank you"),A("¿En qué le puedo ayudar?","How can I help you?")],
["Gave the reason","One question at a time","Used señora or señor","Confirmed verification"],
[["What do you say before asking for details?",["Por su seguridad","Rápido","Adiós"],0,"Give the reason first."],["“No coincide” means:",["It matches","It does not match","Thank you"],1,"Ask for another detail."]]);

add("z4","es","Level up 2: simple tech words and instructions","intermediate",14,
[["Short commands, politely","Use the polite form: desconecte, conecte, espere, abra, reinicie, dígame. Add “por favor”."],
 ["Taglish exists in Spanish too","Many customers say “el router”, “el Wi-Fi”, “la app”. Use their word."],
 ["One step per sentence","Give one instruction, wait, then give the next."]],
"Basic restart",[["1. Unplug","Desconecte"],["2. Wait","Espere treinta segundos"],["3. Plug in","Conecte el módem primero"],["4. Look","Mire las luces"],["5. Test","Abra una página"]],
[["Desconecte","Unplug"],["Conecte","Plug in"],["Espere","Wait"],["Reinicie","Restart"],["Abra","Open"],["Las luces","The lights"],["La contraseña","The password"],["¿Ya funciona?","Does it work now?"]],
[A("¿Qué color tienen las luces?","What color are the lights?"),C("La luz está roja","The light is red"),A("Desconecte el módem, por favor.","Unplug the modem, please."),C("Ya está","Done"),A("Espere treinta segundos.","Wait thirty seconds."),C("Listo","Ready"),A("Ahora conecte el módem.","Now plug in the modem."),C("La luz está verde","The light is green"),A("Muy bien. Abra una página de internet.","Very good. Open a web page."),C("¡Funciona!","It works!"),A("¡Excelente! Me alegra mucho.","Excellent! I’m very glad.")],
["One step at a time","Used polite commands","Checked the result","Celebrated with them"],
[["“Espere” means:",["Open","Wait","Restart"],1,"Espere = wait."],["How should you give instructions?",["All at once","One at a time","Very fast"],1,"One step, then wait."]]);

add("z5","es","Hero: your first full Spanish call","intermediate",18,
[["Put it together","Greet, verify, listen, fix, recap, close. You already know every part from the earlier levels."],
 ["Three passes","First read with translations. Then hide translations. Then use “Practice this call” and answer before you see the model line."],
 ["If you freeze","“Un momento, por favor” is always a good sentence."]],
"The whole call",[["Open","Saludo y nombre"],["Verify","Datos"],["Listen","Entiendo"],["Fix","Un paso a la vez"],["Close","Resumen y despedida"]],
[["Lamento la molestia","I’m sorry for the trouble"],["Vamos a revisarlo","Let’s check it"],["En resumen","In summary"],["¿Algo más?","Anything else?"],["Que tenga un excelente día","Have a great day"]],
[A("Gracias por llamar a Northwave, habla Alex. ¿Con quién tengo el gusto?","Thank you for calling Northwave, this is Alex. Who am I speaking with?"),C("Soy Luis Pérez. No tengo internet.","I’m Luis Pérez. I have no internet."),A("Lamento la molestia, señor Pérez. Con gusto le ayudo.","I’m sorry for the trouble, Mr. Pérez. I’ll gladly help."),C("Gracias","Thank you"),A("Por su seguridad, ¿me da su dirección?","For your security, can you give me your address?"),C("Avenida Sol, número nueve","9 Sol Avenue"),A("Gracias, ya está verificado. Vamos a revisarlo.","Thank you, you’re verified. Let’s check it."),C("Está bien","Okay"),A("Desconecte el módem y espere treinta segundos.","Unplug the modem and wait thirty seconds."),C("Listo","Ready"),A("Conéctelo y dígame el color de la luz.","Plug it in and tell me the light color."),C("Verde. Ya funciona.","Green. It works now."),A("En resumen, reiniciamos el módem y ya tiene internet. ¿Algo más?","In summary, we restarted the modem and you have internet. Anything else?"),C("No, eso es todo","No, that’s all"),A("Gracias por llamar. Que tenga un excelente día.","Thanks for calling. Have a great day.")],
["Full greeting","Verified","Guided step by step","Recapped","Warm close"],
[["What comes right after the greeting?",["The fix","Empathy and verification","The goodbye"],1,"Show care, then verify."],["A good line when you freeze:",["Un momento, por favor","No sé nada","Adiós"],0,"It buys you time politely."]]);

/* ---------- TAGALOG ---------- */
add("z6","tl","Tagalog zero: po, opo and greetings","basic",10,
[["Respect first","Add “po” to sentences and say “opo” for yes with customers. “Kayo” is the polite “you”."],
 ["Sounds","Tagalog is read as written. A = “ah”, E = “eh”, I = “ee”, O = “oh”, U = “oo”. “Ng” sounds like the end of “sing”."],
 ["Taglish is normal","Words like internet, account, bill and router stay in English."]],
"Polite basics",[["Yes","Opo"],["No","Hindi po"],["Thank you","Salamat po"],["Sorry","Pasensya na po"]],
[["Magandang umaga po","Good morning"],["Salamat po","Thank you"],["Pasensya na po","I’m sorry"],["Opo","Yes (polite)"],["Hindi po","No (polite)"],["Ano po ang pangalan ninyo?","What is your name?"],["Paano ko po kayo matutulungan?","How can I help you?"],["Sandali lang po","Just a moment"]],
[A("Magandang umaga po, ako po si Alex.","Good morning, I’m Alex."),C("Magandang umaga rin","Good morning too"),A("Ano po ang pangalan ninyo?","What is your name?"),C("Maria po","Maria"),A("Paano ko po kayo matutulungan, Ma’am Maria?","How can I help you, Ma’am Maria?"),C("Wala akong internet","I have no internet"),A("Pasensya na po sa abala.","Sorry for the trouble."),C("Okay lang","It’s okay"),A("Sandali lang po.","Just a moment."),C("Sige","Okay"),A("Salamat po sa paghihintay.","Thank you for waiting.")],
["Used po","Used kayo","Apologized kindly","Thanked for waiting"],
[["Polite “yes” is:",["Oo","Opo","Hindi"],1,"Opo is respectful."],["Which is polite “you”?",["Ikaw","Kayo","Sila"],1,"Use kayo with customers."]]);

add("z7","tl","Tagalog hero: your first full call","intermediate",15,
[["The flow","Bati, verify, makinig, ayusin, ibuod, magpaalam (greet, verify, listen, fix, recap, close)."],
 ["Easy instructions","“Paki-” means please: paki-unplug, paki-hintay, paki-check."],
 ["Practice","Hide the translations and use “Practice this call”."]],
"The whole call",[["Open","Bati"],["Verify","Pangalan at address"],["Fix","Isang hakbang"],["Close","Buod at salamat"]],
[["Para po sa seguridad ninyo","For your security"],["Paki-unplug po","Please unplug"],["Gumagana na po ba?","Is it working now?"],["May iba pa po ba?","Anything else?"],["Ingat po","Take care"]],
[A("Salamat po sa pagtawag sa Northwave, ako po si Alex.","Thank you for calling Northwave, I’m Alex."),C("Si Jun po ito, walang internet","This is Jun, no internet"),A("Pasensya na po, Sir Jun. Tutulungan ko po kayo.","Sorry, Sir Jun. I will help you."),C("Sige po","Okay"),A("Para po sa seguridad, ano po ang address ninyo?","For security, what is your address?"),C("Sampung Mabini Street po","10 Mabini Street"),A("Salamat po. Paki-unplug po ang modem.","Thank you. Please unplug the modem."),C("Tapos na po","Done"),A("Maghintay po tayo ng tatlumpung segundo, tapos isaksak po ulit.","Let’s wait thirty seconds, then plug it in again."),C("Gumagana na po","It’s working now"),A("Mabuti po. May iba pa po ba akong maitutulong?","Good. Is there anything else I can help with?"),C("Wala na po","Nothing else"),A("Salamat po sa pagtawag. Ingat po!","Thank you for calling. Take care!")],
["Polite greeting","Verified","Clear steps","Recapped and closed"],
[["“Paki-” means:",["Please","Never","Later"],0,"Paki- makes a polite request."],["Good closing line:",["May iba pa po ba?","Bahala ka","Ewan"],0,"Offer more help before closing."]]);

(window.EXTRA_LESSONS=window.EXTRA_LESSONS||[]).push(...L);
})();
