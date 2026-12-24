/* TSR Basics: English zero to hero for tech support, from "what is a modem" to a first full call. */
(function(){
(window.EXTRA_TRACKS=window.EXTRA_TRACKS||[]).push({id:"tsr0",code:"TSR-0",name:"TSR Basics",blurb:"New to tech support? Start here: the words, the call shape, the questions, two easy fixes and your first full call."});

const A=(t,note)=>["a",t,note], C=t=>["c",t];
const L=[];
const add=(id,title,mins,teach,stepsH,items,phrases,script,qa,quiz)=>L.push({id,track:"tsr0",title,level:"basic",account:"All accounts",mins,teach,steps:{h:stepsH,items},phrases,script,qa,quiz});

add("t0","TSR zero 1: the words you will hear",10,
[["The home setup","The internet line comes into the modem. The modem talks to the router. The router shares the connection by cable or Wi-Fi. Some companies put both in one box."],
 ["Wi-Fi is not the internet","Wi-Fi is only the wireless link inside the home. A device can show full Wi-Fi bars and still have no internet."],
 ["Browser, app, account","A browser opens web pages. An app is a program on a phone or computer. An account is the customer’s sign-in and service record."],
 ["A ticket","The written record of the problem, what you checked and what happens next."]],
"Path of the internet",[["1. Line","From the street"],["2. Modem","Connects to your provider"],["3. Router","Shares it"],["4. Device","Phone, laptop, TV"]],
[["Modem","The box that connects to the provider"],["Router","The box that shares the connection"],["Wi-Fi","Wireless link inside the home"],["Cable","Wired link, usually the most stable"],["Browser","Program that opens web pages"],["Ticket","Written record of the case"]],
[C("What’s the difference between the modem and the router?"),A("Good question. The modem brings the internet into your home, and the router shares it with your devices.","One plain sentence each."),C("So which one gives me Wi-Fi?"),A("The router does. In some homes it’s all in one box.","Answer exactly what was asked."),C("I have one box with antennas."),A("Then that box may be doing both jobs. Can you read me the label on the bottom?","Check instead of guessing."),C("It says wireless gateway."),A("A gateway is a modem and router in one. That’s helpful to know.","Teach the new word."),C("Okay, that makes sense."),A("Great. Now let’s see what the lights are doing.","Move to the next step."),C("Sure.")],
["Used plain words","Checked the label","Did not assume","Moved to the next step"],
[["Which box shares the connection with your devices?",["Modem","Router","Browser"],1,"The router shares it."],["Full Wi-Fi bars means:",["The internet definitely works","Only the link to the router is good","The bill is paid"],1,"Wi-Fi is just the link inside the home."]]);

add("t1","TSR zero 2: the shape of every call",10,
[["Five parts","Greet, verify, discover, fix, close. Every call you take follows this order."],
 ["Why order matters","Verifying first protects the account. Discovering before fixing stops you from solving the wrong problem."],
 ["Sound human","Smile as you greet, use their name once or twice, and tell them what happens next."]],
"Greet to goodbye",[["1. Greet","Company, your name, their name"],["2. Verify","Reason, then details"],["3. Discover","What, when, which device"],["4. Fix","One step at a time"],["5. Close","Recap, anything else, thanks"]],
[["Thank you for calling, this is Alex.","Greeting"],["For your security, I’ll verify your account.","Verification reason"],["Can you tell me what’s happening?","Discovery"],["Let’s try one step together.","Fix"],["Is there anything else I can help with?","Close"]],
[A("Thank you for calling Northwave, this is Alex. Who am I speaking with?","Greet."),C("Hi, this is Jo Kim."),A("Thanks, Jo. For your security, can I have your name and address as they appear on the account?","Verify."),C("Jo Kim, 5 Lake Road."),A("Thank you, you’re verified. What’s happening today?","Discover."),C("My email won’t open."),A("I can help with that. Is it on your phone, your computer, or both?","Narrow it down."),C("Just my phone."),A("Let’s close the email app completely and open it again.","One step."),C("Oh, it’s working now."),A("Great. So the app just needed a restart. Is there anything else I can help with?","Close with a recap."),C("No, thank you."),A("You’re welcome, Jo. Thanks for calling Northwave. Have a great day.")],
["All five parts","Verified before helping","Narrowed the problem","Recapped"],
[["What comes right after the greeting?",["Fix","Verify","Close"],1,"Verify protects the account."],["Why discover before fixing?",["To fill time","To solve the right problem","To skip verification"],1,"Fixing blind wastes both your time."]]);

add("t2","TSR zero 3: questions that find the problem",12,
[["Open then closed","Start open: “What’s happening?” Then closed: “Is the light green?”"],
 ["The four Ws","What is wrong, when did it start, which devices, what changed."],
 ["Restate","Say the problem back: “So the TV drops every evening, is that right?”"]],
"Discovery ladder",[["1. What","What happens exactly?"],["2. When","Since when?"],["3. Where","Which devices?"],["4. Change","Anything new lately?"],["5. Restate","So what you’re seeing is…"]],
[["What happens when you try?","Open question"],["When did it start?","Timing"],["Is it one device or all of them?","Scope"],["Did anything change recently?","Cause"],["Let me make sure I’ve got it.","Restate"]],
[A("Can you tell me what’s happening?","Open."),C("The internet is bad."),A("I’m sorry about that. When you say bad, is it slow, dropping, or not connecting at all?","Offer choices."),C("It keeps dropping."),A("When did that start?","Timing."),C("About three days ago."),A("Does it drop on every device or just one?","Scope."),C("All of them."),A("Did anything change around that time, like new equipment?","Cause."),C("We moved the router into a cabinet."),A("That’s a useful clue. So all devices have dropped since the router moved, is that right?","Restate."),C("Yes, exactly."),A("Let’s move it out in the open and watch the signal.","Act on the clue.")],
["One question at a time","Found timing and scope","Asked what changed","Restated"],
[["“Is the light green?” is a:",["Open question","Closed question","Greeting"],1,"It has a short, fixed answer."],["All devices drop. Where do you look first?",["One phone’s settings","The router or line","The customer’s email"],1,"Everything affected points to what they share."]]);

add("t3","TSR zero 4: your first fix, the restart",12,
[["Why restarting works","It clears temporary faults and makes the equipment connect again."],
 ["Order","Unplug modem and router. Wait 30 seconds. Modem first, wait for its lights, then router."],
 ["Warn first","Say that the internet and possibly the home phone will drop for a few minutes."]],
"Safe restart",[["1. Warn","It will drop briefly"],["2. Unplug","Power cords, not the reset button"],["3. Wait","30 seconds"],["4. Modem","Then wait for lights"],["5. Router","Then test"]],
[["Your internet will drop for a couple of minutes.","Warning"],["Please unplug the power cord.","Step"],["Don’t press the reset button.","Caution"],["Let’s wait thirty seconds.","Wait"],["Can you open a web page now?","Test"]],
[A("We’re going to restart your equipment. Your internet will drop for a couple of minutes. Is now okay?","Warn and ask."),C("Yes, go ahead."),A("Please unplug the power from the modem and the router. Don’t press any reset button.","Reset erases settings."),C("Done."),A("We’ll wait thirty seconds. I’ll count while we wait.","Fill the silence."),C("Okay."),A("Now plug in the modem only, and tell me when the lights stop blinking.","Modem first."),C("They’re solid now."),A("Good. Plug in the router and give it a minute.","Then router."),C("The Wi-Fi is back."),A("Let’s test it. Can you open any web page?","Always test."),C("It loaded."),A("Excellent. The restart cleared it. I’ll note that on your ticket.")],
["Warned first","Correct order","Avoided reset","Tested"],
[["Which do you power on first?",["Router","Modem","TV"],1,"Modem, then router."],["Why avoid the reset button?",["It can erase settings","It is slow","It is loud"],0,"A factory reset wipes the setup."]]);

add("t4","TSR zero 5: hold, escalate and ticket notes",12,
[["Hold politely","Ask, give a time, thank them when you return."],
 ["Escalate when","You have tried the approved steps, it needs a technician or higher access, or the customer’s safety or account is at risk."],
 ["Good notes","Problem, what you checked, what you did, result, next step. The next person should not have to ask again."]],
"Note template",[["Problem","What the customer reported"],["Checked","Lights, devices, outage map"],["Did","Steps taken"],["Result","Fixed or not"],["Next","Owner and time"]],
[["May I place you on a brief hold?","Ask"],["Thank you for holding.","Return"],["I’m going to bring in our next level of support.","Escalate"],["I’ve noted everything so you won’t repeat it.","Notes"],["You’ll hear from us by five.","Next step"]],
[C("It’s still not working."),A("I’m sorry. May I place you on hold for two minutes while I check your line?","Ask and give a time."),C("Okay."),A("Thank you for holding. I can see a signal problem that needs a technician.","Say what you found."),C("So you can’t fix it?"),A("Not from here, but I can book a technician and I’ll write up everything we tried.","What you CAN do."),C("I don’t want to explain it again."),A("You won’t have to. It’s all in the ticket.","Protect them from repeating."),C("When can someone come?"),A("I have tomorrow between nine and twelve. Does that work?","Give a real window."),C("Yes."),A("Booked. You’ll get a confirmation message with the time.")],
["Asked before hold","Explained the finding","Offered a next step","Wrote full notes"],
[["Before a hold you should:",["Just press hold","Ask and give a time","Say goodbye"],1,"Ask permission."],["Good notes include:",["Only the name","Problem, steps, result, next step","Your opinion of the customer"],1,"Write what the next person needs."]]);

add("t5","TSR hero: your first full support call",18,
[["Everything together","Words, call shape, questions, restart and notes, all in one call."],
 ["Three passes","Read it. Practice it with the notes in mind. Then run it again and answer before looking."],
 ["After this","Move on to the TSR L1 track."]],
"Full call",[["Greet","Name and company"],["Verify","With a reason"],["Discover","What, when, which"],["Fix","Restart in order"],["Close","Recap and thanks"]],
[["I can help with that.","Confidence"],["Here’s what we’ll do.","Roadmap"],["You did that perfectly.","Encourage"],["To recap…","Summary"],["Have a great day.","Close"]],
[A("Thank you for calling Northwave, this is Alex. Who am I speaking with?","Greet."),C("Ray Santos. My internet is down and I work from home."),A("Thanks, Ray. I’m sorry, that’s stressful on a work day. I can help with that. For your security, may I have your address?","Empathy, then verify."),C("18 Hill Street."),A("You’re verified. When did it stop, and is every device affected?","Discover."),C("This morning. Everything."),A("What do the lights on the modem look like?","Look before acting."),C("The internet light is blinking."),A("I don’t see an outage in your area, so let’s restart it. It’ll drop for a couple of minutes. Is that okay?","Check, warn, ask."),C("Sure."),A("Unplug the modem and router, wait thirty seconds, then plug in the modem first.","Right order."),C("The light is solid now."),A("You did that perfectly. Plug in the router and open a web page.","Encourage and test."),C("It’s working!"),A("To recap, your modem lost the signal, we restarted it, and it’s back. I’ve noted it on your ticket. Anything else?","Recap."),C("No, thanks so much."),A("You’re welcome, Ray. Have a great day at work.")],
["All parts in order","Checked for an outage","Tested","Recapped and noted"],
[["Before restarting you should:",["Check for an outage and warn them","Press reset","Hang up"],0,"Rule out the bigger cause and warn."],["The call ends with:",["Silence","Recap, anything else, thanks","A new problem"],1,"Close cleanly."]]);

(window.EXTRA_LESSONS=window.EXTRA_LESSONS||[]).push(...L);
})();
