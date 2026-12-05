/* Tagalog "say it four ways": Tagalog first, English in parentheses. */
(function(){
const R=[
["Pagbati","Mainit at maikli. Palitan para hindi parang recording.",[
 ["Salamat po sa pagtawag sa Northwave, ako po si Alex. Sino po ang kausap ko?","Thank you for calling Northwave, this is Alex. Who am I speaking with?"],
 ["Magandang umaga po, Northwave support po ito. Alex po ang pangalan ko. Ano po ang pangalan ninyo?","Good morning, this is Northwave support. My name is Alex. What is your name?"],
 ["Northwave po, si Alex po ito. Sino po ang matutulungan ko?","Northwave, this is Alex. Who may I help?"],
 ["Hello po, salamat sa pagtawag. Ako po si Alex. Maaari ko po bang malaman ang pangalan ninyo?","Hello, thank you for calling. I’m Alex. May I know your name?"]]],
["Dahilan ng verification","Sabihin ang dahilan para hindi tunog paghihinala.",[
 ["Para po sa seguridad ninyo, i-verify ko po muna ang account.","For your security, I’ll verify the account first."],
 ["Bago ko po buksan ang account, kukumpirmahin ko po muna na kayo talaga ito.","Before I open the account, I’ll confirm it’s really you."],
 ["Para po maprotektahan ang account ninyo, magtatanong po ako ng ilang bagay.","To protect your account, I’ll ask a few things."],
 ["Ligtas po ang impormasyon ninyo kapag nag-verify tayo. Saglit lang po ito.","Your information stays safe when we verify. This is quick."]]],
["Pakikiramay at paghingi ng paumanhin","Tukuyin kung ano ang ikinalulungkot. Isang beses lang.",[
 ["Pasensya na po sa abala. Naiintindihan ko po kung bakit nakakainis ito.","Sorry for the trouble. I understand why this is frustrating."],
 ["Humihingi po ako ng paumanhin na dalawang beses nakansela ang technician. Hindi po dapat nangyari iyon.","I apologize that the technician was cancelled twice. That shouldn’t have happened."],
 ["Tama po kayo na magalit. Aayusin po natin ito ngayon.","You’re right to be upset. We’ll fix this now."],
 ["Salamat po sa pagsabi. Hindi po ito ang karanasang gusto naming makuha ninyo.","Thank you for telling me. This isn’t the experience we want for you."]]],
["Pasasalamat sa pasensya","Kapag bumalik mula sa hold.",[
 ["Salamat po sa paghihintay.","Thank you for waiting."],
 ["Pasensya na po at natagalan. Salamat po sa pagtitiis.","Sorry it took long. Thank you for your patience."],
 ["Balik na po ako. Salamat po sa pananatili sa linya.","I’m back. Thank you for staying on the line."],
 ["Nakuha ko na po ang sagot. Salamat po sa pasensya.","I have the answer now. Thank you for your patience."]]],
["Paghingi ng pahintulot na i-hold","Laging magtanong at magbigay ng oras.",[
 ["Maaari ko po ba kayong i-hold nang dalawang minuto habang nag-che-check ako?","May I put you on hold for two minutes while I check?"],
 ["Kailangan ko po ng isang minuto. Okay lang po ba na maghintay kayo?","I need a minute. Is it okay if you wait?"],
 ["Puwede po bang saglit lang kayong maghintay habang binubuksan ko ang detalye?","Could you wait briefly while I open the details?"],
 ["Kokonsultahin ko po ang team ko. Mga tatlong minuto po, okay lang po ba?","I’ll consult my team. About three minutes, is that okay?"]]],
["“Puwede po ninyong…” (You can…)","Para sa mga hakbang at opsyon. Palitan ang simula ng pangungusap.",[
 ["Puwede po ninyong i-restart ang router ngayon, at hihintayin ko po kayo.","You can restart the router now, and I’ll wait for you."],
 ["Sige po, i-unplug po ninyo ang modem nang tatlumpung segundo.","Go ahead and unplug the modem for thirty seconds."],
 ["Kung gusto po ninyo, puwede po kayong magbukas ng website para sa akin.","If you like, you can open a website for me."],
 ["Ang susunod po na hakbang ay buksan ang Settings. Sabihin po ninyo kapag nandoon na kayo.","The next step is to open Settings. Tell me when you’re there."]]],
["Ang magagawa ko (What I can do)","Pagkatapos ng limitasyon, laging magbigay ng opsyon.",[
 ["Ang magagawa ko po ay magbukas ng case at i-escalate ito ngayon.","What I can do is open a case and escalate it today."],
 ["Hindi ko po mababago iyon, pero ito po ang magagawa ko.","I can’t change that, but here’s what I can do."],
 ["Ang pinakamagandang opsyon ko po ngayon ay credit sa susunod na bill.","The best option I have now is a credit on your next bill."],
 ["Titingnan ko po ang mga opsyon natin at sasabihin ko po nang tapat kung ano ang posible.","I’ll look at our options and tell you honestly what’s possible."]]],
["Pagtiyak na naiintindihan nila","Huwag itanong ang “naiintindihan ninyo?”. Gawing tungkol sa paliwanag mo.",[
 ["Malinaw po ba hanggang dito?","Is it clear so far?"],
 ["Sabihin po ninyo kung masyadong mabilis ang paliwanag ko.","Tell me if I explained too quickly."],
 ["Gusto po ba ninyong ipaliwanag ko sa ibang paraan?","Would you like me to explain in another way?"],
 ["Bago po tayo magpatuloy, may tanong po ba kayo?","Before we continue, do you have any questions?"]]],
["Pagbubuod sa dulo","Sabihin kung ano ang nagawa at ano ang susunod.",[
 ["Sa madaling sabi po, ni-restart natin ang modem, bumalik ang signal, at naitala ko po sa account ninyo.","In short, we restarted the modem, the signal returned, and I noted it on your account."],
 ["Ngayon po, inayos natin ang setting, nakapag-sign in na kayo, at may ticket number po kayo.","Today we fixed the setting, you’re signed in, and you have a ticket number."],
 ["Ganito po ang kinalabasan: naipadala na ang refund at darating po ito sa loob ng tatlo hanggang limang araw.","Here’s where we landed: the refund was sent and will arrive in three to five days."],
 ["Ibubuod ko po nang mabilis para pareho tayo ng pagkakaintindi.","Let me summarize quickly so we understand the same."]]],
["Pagtatapos ng tawag","Ang huling labinlimang segundo ang nagpapasya sa survey.",[
 ["Salamat po sa pagtawag sa Northwave. Magandang araw po!","Thank you for calling Northwave. Have a nice day!"],
 ["Masaya po akong makatulong ngayon. Mag-ingat po kayo.","I was happy to help today. Take care."],
 ["Salamat po sa pasensya ninyo, at tumawag po kayo anumang oras.","Thank you for your patience, and call anytime."],
 ["Salamat po sa tawag. Magpahinga po kayo nang maayos ngayong gabi.","Thanks for the call. Have a good rest tonight."]]],
["Pagpapakalma ng galit na customer","Huwag sabihing “kumalma po kayo”.",[
 ["Nakikinig po ako. Sige po, sabihin ninyo ang lahat.","I’m listening. Go ahead and tell me everything."],
 ["Tama po kayo na magalit. Heto po ang gagawin ko ngayon.","You’re right to be upset. Here’s what I’ll do now."],
 ["Naririnig ko po kayo. Nasa panig po ninyo ako at gusto kong ayusin ito.","I hear you. I’m on your side and I want to fix this."],
 ["Dahan-dahan po tayo para tama ang magawa ko para sa inyo.","Let’s go slowly so I can do it right for you."]]],
["Paghingi ng supervisor","Huwag kailanman tumanggi.",[
 ["Opo, ikokonekta ko po kayo. Puwede ko po bang subukang tumulong ng isang minuto muna?","Yes, I’ll connect you. May I try to help for a minute first?"],
 ["Tatawagin ko po ang supervisor at ipapaliwanag ko po ang kaso para hindi na kayo magpapaulit.","I’ll call the supervisor and explain the case so you don’t repeat."],
 ["Karapatan po ninyo iyon. Itatala ko po at aayusin ko ngayon.","That is your right. I’ll note it and arrange it now."],
 ["Gusto ko po kayong ikonekta sa taong mas maraming opsyon. Manatili po kayo sa linya.","I want to connect you to someone with more options. Please stay on the line."]]],
["Pagtugon kapag nagpasalamat sila","Maikli at mainit.",[
 ["Walang anuman po. Natutuwa po akong naayos natin.","You’re welcome. I’m glad we fixed it."],
 ["Ikinagagalak ko po. Iyon po ang trabaho ko.","My pleasure. That’s my job."],
 ["Masaya po akong makatulong. Salamat po sa pasensya ninyo ngayon.","Happy to help. Thank you for your patience today."],
 ["Anumang oras po. Tumawag po kayo kung may kailangan.","Anytime. Call if you need anything."]]],
["Pag-amin na hindi mo pa alam","Katapatan ang nagbibigay ng tiwala.",[
 ["Wala pa po akong sagot at ayaw ko pong manghula. Aalamin ko po.","I don’t have an answer yet and I don’t want to guess. I’ll find out."],
 ["Magandang tanong po. Kokonsultahin ko ang team ko at tatawagan ko po kayo bago mag-alas-tres.","Good question. I’ll consult my team and call you before 3."],
 ["Hindi po ako sigurado, kaya kukumpirmahin ko muna para hindi kayo mabigyan ng maling impormasyon.","I’m not sure, so I’ll confirm first so I don’t give wrong information."],
 ["Gusto ko pong maging tama. Saglit lang po habang nagve-verify ako.","I want to be accurate. One moment while I verify."]]],
["Pagbibigay ng masamang balita","Sabihin nang malinaw, tapos ang magagawa.",[
 ["Sa kasamaang-palad po, hindi matatapos ngayon ang repair. Ito po ang magagawa natin habang hinihintay.","Unfortunately, the repair won’t finish today. Here’s what we can do meanwhile."],
 ["Dapat po akong maging tapat: tama po ang singil na iyon. Ipapaliwanag ko po kung bakit, at ang mga opsyon ninyo.","I must be honest: that charge is valid. I’ll explain why and your options."],
 ["Sana po ay mas magandang balita ang dala ko. Naantala ang piyesa kaya sa ika-14 na po ang bagong petsa.","I wish I had better news. The part is delayed so the new date is the 14th."],
 ["Hindi po ito ang inaasahan ninyong marinig, kaya sasabihin ko po kung ano ang susunod.","This isn’t what you hoped to hear, so I’ll tell you what’s next."]]],
["Pagbibigay ng oras ng paghihintay","Magbigay ng numero at tuparin ito.",[
 ["Mga tatlong minuto po ito.","This will take about three minutes."],
 ["Mga isang minuto po ang restart at mananatili po ako sa linya.","The restart takes about a minute and I’ll stay on the line."],
 ["Makikita po ninyo ang pagbabago sa loob ng isang oras.","You’ll see the change within an hour."],
 ["Karaniwan po ay tatlo hanggang limang araw ng trabaho.","Usually three to five business days."]]],
["Pag-aalok ng callback","Piliin ang oras kasama sila at isulat.",[
 ["Gusto po ba ninyong tawagan ko kayo ng alas-dos kapag may sagot na ako?","Would you like me to call you at 2 when I have an answer?"],
 ["Matatawagan ko po kayo sa loob ng isang oras. Aling numero po ang pinakamainam?","I can call you within an hour. Which number is best?"],
 ["Kung mas madali po, tatawagan ko kayo bukas ng umaga. Anong oras po ang bagay sa inyo?","If easier, I’ll call tomorrow morning. What time suits you?"],
 ["Tatawag po ako mula sa numerong ito. Kung hindi kayo makasagot, susubukan ko ulit pagkalipas ng dalawampung minuto.","I’ll call from this number. If you miss it, I’ll try again twenty minutes later."]]],
["Kapag nagbabanta silang magkansela","Manatiling kalmado. Ayusin muna bago mag-alok.",[
 ["Naiintindihan ko po, at gusto ko pong ayusin ito bago kayo magpasya. Puwede po ba akong humingi ng isang minuto?","I understand, and I want to fix this before you decide. May I take a minute?"],
 ["Karapatan po ninyo iyon. Titingnan ko muna kung mapapabuti ko ito.","That’s your right. Let me see if I can improve this first."],
 ["Naririnig ko po kung gaano kayo kainis, at gusto ko pong mabawi ang tiwala ninyo. Ito po ang magagawa ko ngayon.","I hear how upset you are and I want to win back your trust. Here’s what I can do now."],
 ["Kung gusto pa rin ninyong magkansela pagkatapos nito, ipoproseso ko agad, walang pressure.","If you still want to cancel after this, I’ll process it right away, no pressure."]]]

];
window.VARIANTS_TL=R;
const teach=[["Paano gamitin ito (How to use this)","Bawat sitwasyon ay may apat na paraan para sabihin ang iisang bagay. Pumili ng iba sa bawat tawag para hindi kayo parang robot. (Pick a different one each call.) Gamitin ang “po” at “opo” palagi."]];
R.forEach(r=>teach.push([r[0],r[1]+"\n"+r[2].map((o,i)=>`${i+1}. ${o[0]} (${o[1]})`).join("\n")]));
const phrases=[];R.forEach(r=>r[2].slice(0,2).forEach(o=>phrases.push([o[0],o[1]])));
(window.EXTRA_LESSONS=window.EXTRA_LESSONS||[]).push({id:"tl12",track:"tl",lang:"tl",title:"Apat na paraan ng pagsabi: huwag maging robot (may Ingles sa panaklong)",level:"basic",account:"Lahat ng account (Tagalog line)",mins:16,teach,
 steps:{h:"Paano magpalit-palit",items:[["Palitan ang simula","“Sige po…”, “Opo, …”, “Puwede po…”"],["Gamitin ang salita nila","Ulitin ang salitang ginamit ng customer"],["Maikling pangungusap","Mas natural kapag maikli"],["Tono, hindi script","Ngumiti at bagalan"]]},
 phrases,qa:["Iba ang simula kaysa nakaraang tawag","Gumamit ng salita ng customer","Natural, hindi binabasa","Maikli ang pangungusap"],
 quiz:[["Paano maiiwasang magmukhang robot?",["Isaulo ang isang perpektong linya","Alamin ang apat na opsyon at magpalit-palit","Basahin ang parehong script nang malakas"],1,"Panatilihin ang kahulugan, palitan ang pangungusap."],["Bago ilagay sa hold ang customer, ano ang gagawin?",["Walang sasabihin","Magtanong, magbigay ng oras at magpasalamat","I-hold agad"],1,"Laging magtanong at magbigay ng oras."]],
 script:[["c","Parang pare-pareho ang sinasabi ng lahat ng agent, parang binabasa lang."],["a","Tama po kayo, pasensya na po. Ipapaliwanag ko po ito sa sarili kong salita.","Aminin, tapos magsalita na parang tao."]]});
})();
