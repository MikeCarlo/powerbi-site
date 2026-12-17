---
title: "Initial reactions to Microsoft Ignite - Ep. 587"
date: "2026-12-08"
authors:
  - "Mike Carlo"
  - "Tommy Puglia"
categories:
  - "Podcast"
  - "Power BI"
tags:
  - "Explicit Measures"
  - "Podcast"
  - "Microsoft Ignite"
  - "Fabric apps"
  - "HorizonDB"
  - "Database Hub"
  - "Local AI models"
excerpt: "Mike Carlo, fresh from Microsoft Ignite in San Francisco, and Tommy Puglia share their first reactions: the keynote themes, local models on 128 GB laptops, and the Fabric announcements. They focus on Fabric apps, HorizonDB, and Database Hub, and ask whether Fabric is now an app platform."
featuredImage: "./assets/featured.png"
tldr: "Mike, who attended Ignite in San Francisco, and Tommy give first reactions: the IQ keynote themes, local models on 128 GB laptops, Fabric apps going generally available, HorizonDB serverless Postgres in preview, and Database Hub. This is part one of two."
faq:
  - q: "What were the three Fabric milestones announced at Microsoft Ignite 2026?"
    a: "The hosts point to Fabric apps, Microsoft Fabric HorizonDB, and Database Hub in Fabric. Fabric apps are now generally available, HorizonDB is serverless PostgreSQL in preview, and Database Hub gives one place to see all of your databases."
  - q: "What is HorizonDB in Microsoft Fabric?"
    a: "Mike describes HorizonDB as the open source distribution of Postgres brought into Fabric with enterprise features, including Entra sign-in and mirroring to OneLake. Tommy adds that Postgres is the usual choice for agentic and retrieval-augmented generation workloads, and Mike notes it is the default database for Rayfin apps."
  - q: "What does \"5 minutes to wow\" mean for Fabric apps?"
    a: "Mike says the old 5 minutes to wow was loading data and dropping a few visuals on a Power BI report page. A polished report now takes far longer, so the bar has moved to how polished an app can look after 5 minutes."
  - q: "Can a laptop run large AI models locally yet?"
    a: "Not the largest ones. The hosts say a laptop with up to 128 GB of unified memory will not run the biggest closed models, so it relies on open models and Microsoft's MAI models, and they expect model efficiency and hardware to need a few years to meet."
related:
  - label: "Exploring Database Hub (Ep.581)"
    url: "/2026/11/18/exploring-database-hub-ep-581/"
---

Mike Carlo, fresh from Microsoft Ignite in San Francisco, and Tommy Puglia share their first reactions: the keynote themes, local models on 128 GB laptops, and the Fabric announcements. They focus on Fabric apps, HorizonDB, and Database Hub, and ask whether Fabric is now an app platform.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/13wYqK7emcQ"
  title="Initial reactions to Microsoft Ignite - Ep. 587"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen
></iframe>

## News & Announcements

- [Build and operate intelligent apps with Microsoft Fabric: New capabilities at Ignite 2026](https://community.fabric.microsoft.com/blog/fbc_fabricupdatesblogs/build-and-operate-intelligent-apps-with-microsoft-fabric-new-capabilities-at-ign/5423020) - The Fabric blog names three milestones: Fabric apps (generally available), Microsoft Fabric HorizonDB (preview), and Database Hub in Fabric (generally available). Fabric apps are built with the open-source Rayfin SDK and CLI, and the post says more than 100,000 have been created since the preview launched. It is the source for most of the Fabric discussion in this episode.

- [The Team That Owns the Data Should Own the App](https://promptingbi.com/2026/11/19/own-the-data-own-the-app/) - Tommy's Prompting BI post argues that if the BI team owns the pipeline and Fabric is the backend, BI should also build the apps the business needs on that data. He says the jump is bigger for BI teams than for software teams, but the shared backend is what makes it possible now, and reports stay the default when the job is simply reading the number.

## Main Discussion

**Topic:** First reactions to Microsoft Ignite 2026, and what the Fabric announcements say about where the platform is heading.

This is part one of a two-part series. The hosts keep today's conversation high level and plan to return to the November feature updates and the smaller announcements on Thursday.

### What Ignite felt like in San Francisco

Mike attended in person as part of Microsoft's new influencer program, which gives creators more behind-the-scenes access. He describes the Moscone Center buildings, with experiences along the street between them: the NFL Network's real-time play-drawing system for coaches, a Premier League booth built on Azure, and an F1 exhibit showing real-time car data used for pit decisions. The keynote moved to the Chase Center, and Mike estimates 17,000 to 20,000 attendees, roughly double the Chicago Ignite he and Tommy attended.

### Keynote themes: IQ layers, local models, and the software factory

Mike's takeaways from the keynote speakers were agents changing how people work, security messaging around Copilot, and a steady theme of "IQ" layers across the platform, such as WebIQ, WorkIQ, and FabricIQ. His understanding is that the IQ systems give an agent secured access to tools and Microsoft data using Copilot credits. He also highlights Satya's emphasis on a blend of local models and premium corporate models, and on building software continuously, plus Arun's data segment on Fabric.

### Local models and the 128 GB laptop

Microsoft's new Surface laptops, which can go up to 128 GB of unified memory, were a big part of the local-AI message. Both hosts agree a 128 GB laptop will not run the largest closed models, so it leans on open models and Microsoft's own MAI models. Mike explains mixture-of-experts models, where only the part of the model needed for a prompt has to be active, as one path to running larger models on smaller machines. Tommy finds the price still high for what is a preview-grade first generation, and they debate whether anyone needs that much memory at a coffee shop. Mike's view is that models getting more efficient and hardware getting better have to meet before agents are widely useful in daily workflows.

### Is Fabric now an app platform?

Tommy asks whether 2026 is the year Fabric stopped being an analytics platform and became an app platform. Mike answers that the "5 minutes to wow" has shifted: a polished Power BI report now takes far more than five minutes, and he points to themes.powerbi.tips and the open-source PBIP gallery as free starting points, while a polished app can appear in five minutes. They also discuss that a Fabric app can run several data queries behind one visual, where a Power BI visual gets a single query, which can make an app more efficient and also easier to abuse. Tommy's bigger story is Fabric as a backend on OneLake, and the shift toward the team that owns the data owning the app, much like Power BI empowered citizen developers.

### HorizonDB: why Postgres, and why now

Mike explains HorizonDB as the open source distribution of Postgres inside Fabric, with enterprise hooks such as Entra login, hyperscale partitioning, and mirroring to OneLake, and notes it is the default database for Rayfin apps. Tommy says Postgres is the usual choice for agentic and retrieval-augmented generation workloads because of vector search and graph reasoning, and that it is not meant for default Power BI report workloads. Mike agrees with all of it except that he would not rule out building a report on HorizonDB data, since the Fabric ecosystem already has lakehouse SQL endpoints, warehouses, and SQL databases. His HorizonDB option was missing from his North Central US tenant during Ignite, then rolled out a couple of days later and can now be created in preview in a workspace. He wants to compare compute: his understanding is that the maximum can be set as low as 1 core, against 2 cores for Fabric SQL database, and he plans to rerun the same workloads on HorizonDB to compare CU usage.

### Database Hub

Tommy likes Database Hub because it covers all your databases, including Cosmos DB, Fabric databases, and anything in Azure, in one view of your data estate. As more work moves toward applications, the databases created by Fabric apps show up there automatically, while on-premises sources need some configuration.

### Mike's final take on Ignite

Compared with past Ignites that felt marketing friendly, Mike says this one carried an underlying message that developers are coming to everyone, and everyone will become a developer. He says the projects he used to build are not ambitious enough anymore, because agents let him build bigger and manage more, and he sees that as a big win. They also briefly flag Fabric apps coming to Power BI Desktop in the next couple of versions, which they plan to cover in its own episode.

## Looking Forward

On Thursday the hosts plan to continue with the November updates and the smaller features that did not get announcement time. Mike will test HorizonDB in a new workspace to see how its compute compares with Fabric SQL database, and Power BI Desktop's Fabric apps get a deeper dive once they land.

## Episode Transcript

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=28s" target="_blank">0:28</a> Hello and welcome back to the Explicit Measures podcast with Tommy and Mike. Tommy, good morning. How are you doing?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=34s" target="_blank">0:34</a> Good morning, Mike. I'm doing excellent. How are you?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=37s" target="_blank">0:37</a> I'm doing well. It's been a little bit of time since the Microsoft Ignite conference has completed, so Tommy and I wanted to spend some time just going over some of the announcements, starting to pick at what was coming out of the messaging. And I'll give a little bit of my experience as well.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=50s" target="_blank">0:50</a> Like, yeah, what was I experiencing inside the the Microsoft ecosystem. I was there, I was actually at the conference, had a wonderful time, super good conference, met a lot of new cool friends inside the influencer space. So Microsoft is promoting this new influencers program, allowing people to get some more back behind-the-scenes experiences around what's happening directly with Microsoft.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=74s" target="_blank">1:14</a> So was participating in that, had a lot of fun there, and met a lot of other wonderful creators. All right, before we get going, Tommy, where should we start about this? Did you have some questions around like the experiences?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=87s" target="_blank">1:27</a> Yeah, so I want to, Mike, walk - I want to hear about the buzz. So just walk me through walking into the conference center because this is in San Francisco, right? Yeah, so it's in San Francisco.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=97s" target="_blank">1:37</a> Walk me through the buzz, how that first keynote was, and what were some of the main themes that you saw in person? Yeah, so let's - so there's the conference center, and I've never been to an Ignite at San Francisco. So we're gonna unpack like what that looks like.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=111s" target="_blank">1:51</a> There's the Moscone Center, which is like a series of buildings in downtown San Francisco. And there is, so there's like a street down the middle of these buildings, and the street in the middle had a number of experiences on top of that. So they were talking about, the NFL Network, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=129s" target="_blank">2:09</a> All the NFL Network, all those little iPads you see with like the Copilot and the coaches holding their hands and those, and those iPads. Or, or not iPads, or just like screens, right? There's a whole system that every single NFL team gets where they can draw on the screen and they can have AI imaging and people are marking off when plays start and stop and all those images are sent to these pads immediately, so coaches can then start drawing up exactly how the players are positioning themselves on the field and can make adjustments.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=157s" target="_blank">2:37</a> So all of that's happening in real time. So we got to see a demo of that. Tommy, do you follow football at all?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=164s" target="_blank">2:44</a> I do. like, I'll watch it, but I'm not like a huge fan of a team like Packer fans are. Okay, so are you familiar with the Premier League?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=174s" target="_blank">2:54</a> Oh, you mean soccer or calcio? Yes, yes, that I know. Real football, not, not American football, the one where they actually use the foot.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=185s" target="_blank">3:05</a> They actually use the foots. So The Premier League was also there and they had a wonderful booth around like how they use it. They use a ton of, it's a small team of producers that like produce all the content, but they have a whole building, they use a ton of Azure.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=200s" target="_blank">3:20</a> There's a whole bunch of like technology that's being used to help them create stats and have information. So everyone loves Arsenal. I was actually in the booth, people were literally taking pictures with like the scarf from Arsenal that he just recently.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=213s" target="_blank">3:33</a> Just recently once. That was super fun. and there was just a number of - oh, they had an F1 race.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=217s" target="_blank">3:37</a> So I, in the US - the same one that we did, remember when we were at Ignite in Chicago? Correct. so yes, very similar.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=229s" target="_blank">3:49</a> they, they have, a - all the pit crews. So there is a, a single, group or company that uses Microsoft products to help them track real-time data from the car, get that information to the people making decisions around tires and when they should pit and when they shouldn't pit. And so that was a really fun experience as well.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=249s" target="_blank">4:09</a> But they brought the car there. F1 race uses a ton of data, there's a ton of sensors. So another really great highlighted example of like where Microsoft is investing in these companies and they're finding wins with these high-value data systems.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=264s" target="_blank">4:24</a> So anyways, awesome, that's cool. That's, that's the center of the thing. So then, so then when we're having the main keynote, we go down to the Chase Center, which is their stadium, but that was like a couple blocks away.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=277s" target="_blank">4:37</a> So everyone's getting in buses and we bus down there. Tommy, you and I went to Ignite in Chicago, okay? You, you and I remember this, the volume of people that were there.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=288s" target="_blank">4:48</a> That was around 10,000 people at Chicago. Now double it. I believe this conference was between 17,000 to 20,000 people at the conference.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=298s" target="_blank">4:58</a> It was huge. Wow. Yeah, it was huge.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=302s" target="_blank">5:02</a> So we go down to the Chase Center and the whole stadium is filled up, like from floor to ceiling. Everyone's inside the building. We have tons of people listening to the keynote, and the keynote was just really well done.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=315s" target="_blank">5:15</a> Satya started and came out and talked a little bit about where they're doing like IQ and, and how agents are changing how we work and, and what that looks like. And then there was Jordan. I believe he's the VP of Copilot.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=329s" target="_blank">5:29</a> I think Jordan was his name, if I get it correct. Jordan came out and then he spoke about Copilot and what they're doing there, how that's changing the landscape, and a lot of emphasis on the messaging around security, right? We give you a secure place to run your Copilots.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=342s" target="_blank">5:42</a> There was a lot of talk around these IQs, the Microsoft IQ. Oh, that was a big theme. That's a very big theme throughout this conference.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=352s" target="_blank">5:52</a> There's, and now each part of the platform is building some layers of IQ, right? So there's like a WebIQ, there's a WorkIQ, there's a FabricIQ. FabricIQ.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=364s" target="_blank">6:04</a> And so what do all these IQs mean? What is Microsoft doing? It sounds to me like the IQ system is, if you were, if you're familiar with agents, you use, tools, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=376s" target="_blank">6:16</a> So a tool call. Right, you give a large language model a, a task and then it searches through these different tools and then the tool call itself does some secured access or something. My understanding is all these IQ systems use credits from Copilot and those credits are then used to help provide some like security, some access, and some intelligence so that the agent is able to understand how to use the different tools and leverage them against Microsoft's data or data that sits inside the Microsoft systems.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=415s" target="_blank">6:55</a> So that was a big message. the other thing that Satya talked about that I really resonated with was this emphasis on local models. So Tommy, you and I use a lot of premier models.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=428s" target="_blank">7:08</a> We do. We pay for all the services from, Groq and OpenAI and Claude. To build stuff.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=435s" target="_blank">7:15</a> There was a large amount of messaging around these new laptops, the new Surface laptops, with this new, 120 - it could go up to 128 gigs of unified memory on the computer to be able to use agents directly on your laptop and then have your laptop run and do things, right? So, really, really trying to bring like the, the agent world directly to the chips that are on your computer and running.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=464s" target="_blank">7:44</a> Now 128GB laptop will not run, Opus 5.5. It's too big, right? The big models, and a lot of these other models are closed and you can't get an open model and run them on your machine, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=480s" target="_blank">8:00</a> So you rely on these other companies like Quinn or Deepseek or other companies that provide models that are open source that you could run on it. Microsoft themselves is also bringing these MAI models. They did - they talked about their new version of the MAI models, which should be able to run on your laptop in various forms, which is quite interesting.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=500s" target="_blank">8:20</a> and then Satya, I think one thing that resonated with me, he talked about - he made another mention to the software factory, building, building software continually, all the time, always making more software. So that was another story that resonated. And then Arun came up and talked about data.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=517s" target="_blank">8:37</a> And then I was like, woohoo, Arun, that's our guy. So there was definitely, so of the 3 keynote speakers that were really there, we were talking about, Fabric and data from Arun. We were talking about Copilot and agents.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=529s" target="_blank">8:49</a> And then Satya was talking about like software factories and how there's a blend of local AI and corporate premier models that are going to be used in the future. And I resonated with a lot of these stories. Those were very exciting to me.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=543s" target="_blank">9:03</a> and so that was the feel. A lot of energy, a lot of focus still on AI. There's - you can clearly tell they're investing in this, and every single part of Microsoft is clamoring to figure out what, what does it look - what does Microsoft look like when you have AI agents that can build all your software that you would need?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=562s" target="_blank">9:22</a> What does this look like moving forward? So I'll just pause there. Reaction?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=565s" target="_blank">9:25</a> Yeah, I - well, first, I love that, and I'm glad Arun was one of the major keynote speakers there too. It's interesting though, to be - the whole laptop thing, you, you messaged me about this offline, we've talked about it already. I'm like, as much as I love the cutting edge and, I'm a beta tester for life thing, anything that has available beta testing, sign me up.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=588s" target="_blank">9:48</a> The nightly down - the nightly version, I'll find a way. The laptop though, like, it's - $128 is still so much, but I think you look at the whole curve of what's going to be available in a couple of years. This is still - this is like the preview version, the diet version still.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=604s" target="_blank">10:04</a> So as much as I would love that, and think about what has to happen in order for hardware to get to a place, right, and actually run substantial. So there's, there's two things I think need to happen at the same time. Models that are really large, trillion-parameter models, they're not going to be able to be that large and run them on your laptop, period.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=622s" target="_blank">10:22</a> It's just won't happen. So there needs to be a level of optimization of where you can have larger models but you can run only parts of them. Okay, I'm going to go into very technical pieces here.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=633s" target="_blank">10:33</a> Tommy, have you heard of - have you heard of models that are the mixture of experts? Oh yeah. Okay, so when you get a - continue.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=643s" target="_blank">10:43</a> So for the listeners, yeah, yeah. So for listeners, right, so I'm explain this a little bit, right? From my understanding when you activate a large language model, the large language model goes into the memory of your computer and it takes up gigs and gigs and gigs of space.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=656s" target="_blank">10:56</a> And we're talking like some of these models can get up to like 300, 400, 500 gigs of memory that are required to like load the model, all the weights and the little measures that it uses to, to produce tokens. All those get loaded into a computer memory. Mm-hmm.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=673s" target="_blank">11:13</a> Right. And so while it's in the computer's memory, it can then use these graphics cards to rapidly produce tokens for you. Okay, in these large mixpert - mixed expert models, so that means there's lots of different parts of the model that can get activated.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=688s" target="_blank">11:28</a> The mixture of experts means when you run a prompt, it may say this is a coding prompt, and therefore the part of the large language model that activates is only the code version, right? Right. If you ask it a general question around history, the history portion of the model will activate, and then it will run.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=704s" target="_blank">11:44</a> So what they're finding is you don't need the entire model loaded all at once. You just need to know which part of the model will be active when you're asking a question of it. And so there's some interesting new science now coming out where you can like have a large model running on a smaller computer and you're swapping out layers of this model as it comes.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=723s" target="_blank">12:03</a> All kinds of crazy cool stuff. Okay. All that being said, these mixture of expert models are really large, but you don't use all of them all the time.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=732s" target="_blank">12:12</a> I think there's some advancements where we can have these really large models running, but we only load what we need to use them as we go. I think there's an optimization of the models that need to occur, and at the same time, we need our laptops, our computers to get better. The hardware needs to physically change.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=752s" target="_blank">12:32</a> I think, Tommy, if I buy another laptop or computer, I will be much more incentivized to go buy laptops with better hardware, more focused on what can it do for large language models. And I think over time, the price of those chips and computers will continue to drop. And hardware is difficult.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=774s" target="_blank">12:54</a> You just don't go in and, go to Anthropic and, put down $200 a month and get a whole new piece of hardware, right? Right. In the hardware space, you have to go buy another laptop.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=789s" target="_blank">13:09</a> This is a capital expense. This is a real cost to the business. And then once you've capitalized that expense, you want to run it all the time no matter what.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=797s" target="_blank">13:17</a> So I think there's this - the hardware side is going to get better, and that's what Microsoft was alluding to, I think, in a lot of these messages. The hardware side is getting better as we go, but right now it's going to take a number of years to for the hardware to really get through the system, for people to buy new laptops, for people to actually want to purchase and use that hardware. Yeah, because I have a custom-built PC, which is what I call LT-grade, because it can - it runs.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=825s" target="_blank">13:45</a> But, but again, not everyone can do that. Or if you - the whole laptop, I think I'm surprised with that, that they didn't start with PC, like, in terms of just because it's a little more capable. It's probably less cost than trying to pack all that into a laptop.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=840s" target="_blank">14:00</a> And again, I think that it's time for another day, but let's be real. Like, yeah, what, what are people going to buy the most of? Most companies don't buy - like, if you look at like enterprise companies, yeah, they don't buy a lot of - like, desktops are for like very specific purposes.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=858s" target="_blank">14:18</a> Laptops, everyone gets a laptop. But do I need 128 VRAM at Starbucks right right? Like, and for the agentic tooling right now, especially if it's still somewhat limited.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=870s" target="_blank">14:30</a> No, no. But like, if - no, you don't need it at Starbucks. But if you think about how much of your workload will then be consumed by an agent moving forward, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=877s" target="_blank">14:37</a> We're not gonna want to - we're not gonna want to go to Starbucks without it in the future, right? I'm gonna wanna be able to like talk to it or send it images or doing a lot of things. Yeah.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=887s" target="_blank">14:47</a> And I'm not gonna wanna be limited by like the internet speed, right? I've seen some people taking these Surface laptops on the airplanes and run decent models on an airplane through their whole trip. They're like, look, I did all this work with a local model that was not on my computer - on my local computer.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=904s" target="_blank">15:04</a> I got real work done with an agent while traveling. I think that's just going to become the expectation in the next 2 years, in the next year, right? I - you're going to have to have that.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=915s" target="_blank">15:15</a> And wait, Wait, what happens until Apple Silicon gets better and they start putting mini models on your phone that can be really capable as well? This whole game, I think, is greatly changing, and the hardware is right now a limiting factor for people to run models on their machines. But the two intersection points for me is models getting more efficient and hardware getting much better.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=939s" target="_blank">15:39</a> The, the - once we start seeing those get closer together, I think we're going to see a much better use of agents in your day-to-day workflow. Yeah. Let's dive into the Fabric-related announcements.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=950s" target="_blank">15:50</a> There's two great themes here. There's both from the Fabric updates blog, build and operate intelligent apps with Microsoft Fabric, new capabilities at Ignite. There's a ton of things that the November feature summary that came out, a bunch of blog articles.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=966s" target="_blank">16:06</a> For the sake of today, we're going to do this in a two-part series for those listening. We're going to talk about Ignite for a whole week. But for the sake of today, let's talk high-level milestones, high-level vision, what Microsoft's planning.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=978s" target="_blank">16:18</a> And again, I always love these articles because it's somewhat reading between the tea leaves. They're explicit, but at the same time, there's that underlying current of where they're trying to move. And there were 3 main milestones and 3 high-level items that is the theme, I think, moving forward for Fabric, and it's Fabric Apps, Horizon DB, and the Database Hub in Fabric.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1004s" target="_blank">16:44</a> Those are the three milestones that's both on the main Microsoft Ignite blog and also on the Fabric blog as well. You and I have talked about Fabric Apps in great detail. We know that there's now obviously Rayfin developing a VS Code or your own execution harness.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1024s" target="_blank">17:04</a> But we also know too, which I am sure we'll cover in a future episode, the new Fabric apps in Power BI Desktop, which is really just Fabric apps for Windows based on my own testing around with it. But it's now generally available. Fabric apps are now generally available.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1041s" target="_blank">17:21</a> There's been 100,000 Fabric apps created. The ability to create an untrusted data, we've already gone through in detail. The serverless PostgreSQL in Fabric, which is the HorizonDB, is a major milestone for running transanalytical queries, for mirroring, for sync tables, and for also agentic tool, consumption.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1062s" target="_blank">17:42</a> That serverless compute and those capabilities is really for applications and agents, and then the database management, because databases I think are going to just become more and more vital to what organizations are going to do. Mike, all this is to hear from me. I'm going to ask you a question.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1082s" target="_blank">18:02</a> Is 2026 the year that Fabric stopped being an analytics platform and is now an app platform? Oh, I think I got you. So I'll let you ponder on that because think about all three of those.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1101s" target="_blank">18:21</a> Yeah, obviously we still have Power BI, we still have visualization, but yeah. I think, Tommy, if I'm going to put my fingers on this one, I think for me, the 5 minutes to wow has shifted. Woo!

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1121s" target="_blank">18:41</a> Okay. And what by that is if you think about 5 minutes to wow in the context of 5 minutes to wow for Power BI was go in, load some data. Power Query is amazing, love it.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1139s" target="_blank">18:59</a> click, click, click, boom, we got a table in. Great. Now drag and drop some visuals and great, now we have a couple of visuals on a page.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1147s" target="_blank">19:07</a> What I believe we have found, Tommy, though, is we are no longer able to get the 5 minutes to wow with a polished report. So 5 minutes to wow was building a report that had some visuals on the page. Now, if you want that report to look really polished and very clean with a lot of like rounded edges and styling and all the other elements, that just takes way more than 5 minutes, period.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1174s" target="_blank">19:34</a> There's very few tools out there, and one of them I'll shamelessly pitch, right? If you're looking for templates that are free and able for you to use, you should go check out themes.powerbi.tips. Or our gallery because we have a whole bunch of open source PBIP projects that you can just go use and they're free.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1194s" target="_blank">19:54</a> And so you don't have to go build and stylize your own report. You have a starting point of a blank report that you can go build on top of. So one, one, that's amazing.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1201s" target="_blank">20:01</a> But two, there's not a lot of that out there. So there's not a lot of 5 minutes to wow in the report side. Okay.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1208s" target="_blank">20:08</a> Moving forward, apps and app things, that is now your new 5 minutes to wow. And it's not that it's wow, in 5 minutes the apps are being built. It's more look how polished these apps can look in 5 minutes compared to what we were doing, which was building a Power BI report in 5 minutes.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1228s" target="_blank">20:28</a> So I think the goalposts have moved. The expectation of what analytics will look like are more like an app now. For me, that's a great statement.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1238s" target="_blank">20:38</a> Then it is a Power BI report with just a couple of visuals on the page. So I think the expectation has increased because of all the agent work that we can do behind the scenes. And I really think that the app side, having apps do work and build reports for you or build apps for you, that is going to start really eating away at some of the landscape that is traditionally Power BI reports.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1266s" target="_blank">21:06</a> And it's not going away. It's never going to disappear. I don't think.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1269s" target="_blank">21:09</a> But I think if we look at like where users are going, going to want to interact or what people will want to build, I think people will find that building apps are going to be easier to create, easier to manage and update. And already I saw a really interesting article from Alex Dupler, and I'll see if I can go get it and make sure I put it in the link here below. But Alex Dupler made a really good analogy around In a Power BI report, the agent or the report model runs like 14 different data queries to go get data from things.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1306s" target="_blank">21:46</a> When you build a Fabric app, you have the ability to fully control what data is in that visual. Power BI today has a really hard limit of one visual, one data query. You get one table of data per visual.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1323s" target="_blank">22:03</a> That's it. That's all you can get. Yeah, right.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1326s" target="_blank">22:06</a> Well, when you start moving more towards a Fabric app, you can be as - if what you're doing, again, this is a - if if you can be much more dialed about making a larger, bigger query and then breaking that up and doing in-visual calculations. Yeah, the app itself can do some more aggregations. You can have like a layered mapping effect where one visual actually changes its data as it zooms in or zooms out.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1353s" target="_blank">22:33</a> That means one visual now has potentially 4 or 5 different data queries that are happening all at the same time. If what to do and how to tune and optimize, the app can be way more efficient to your models. Now, if you don't know what you're doing, you can also be much more abusive.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1372s" target="_blank">22:52</a> It's a double-edged sword. I asked the question because I actually, I just wrote an article about this on November 19th on my blog, Prompting BI, and it was this 3-part series about, I think, where we're heading. The last article is basically I tried to answer the question, if the BI team's owning the pipeline and Fabric is the backend, which to me is the theme, why should we only own reports?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1400s" target="_blank">23:20</a> My last article is the team that owns the data should own the app. and also talk about wireframing as well. But I think the bigger story here, Mike, is honestly you should do the next keynote at Ignite because I think you called it.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1412s" target="_blank">23:32</a> The whole FAB, F-A-A-B, Fabric as a Backend, is really the major story here. Where, because again, it's not just app development. And I think just saying that Fabric is an app platform, while it may seem more like that, they're still cutting it short Fabric is a backend and that is its most powerful feature, utilizing OneLake, the agentic capabilities that Microsoft has built on top of that, that I have the option to build incredible apps, but also at the same time to do the same business intelligence tooling that I've done in the past.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1448s" target="_blank">24:08</a> I just did a user group a couple weeks ago and one of them, members just asked, was - we were talking about their previous experiences saying that they started with Tableau and they were amazed when they went to Power BI, any customized visual that they wanted to do was so dang difficult. They're like, I almost built my own and I don't even know, D3.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1474s" target="_blank">24:34</a> and I think we're seeing now both my ability to either create a custom visual, which I'm sure there'll be tooling to come out there, the Fabric apps or just report development in general is all built on this underlying feature with whatever data that I want it to be, be it a Lakehouse, a SQL database. But we are so much enabling and empowering, dare I say, the citizen developer.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1500s" target="_blank">25:00</a> I don't even know what to call it anymore. This is the same conversation we had with that Power BI came out. Where we're like, oh my gosh, IT no longer owns the data, where it's not on the SQL Server that, the SSRS and SSAS, to build every visual.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1517s" target="_blank">25:17</a> I don't have to go to them anymore to just get a dang visual. And, like, and how Power BI has, really empowered us, anyone. And I think we're seeing the same thing but on steroids, or like the next step of the next part of that evolution, where, oh my gosh, the engineering team doesn't own all these storage blobs and the access to the data and how we want to structure the data.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1541s" target="_blank">25:41</a> We have the ability to curate and, shape that the way we need to in the tooling or the storage that we need to. And, and I have the ability to build this, from an app point of view or report point of view. So to me, this whole idea - and I want to get into also why HorizonDB is so essential here.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1563s" target="_blank">26:03</a> But all these different features with Fabric Apps becoming generally available with the database management is just showing that we're allowing citizen developers, not just the engineers, to store the data as needed in the best, in a sense, environment for what they're going to do and allow you to do it in Fabric. But let's talk about HorizonDB here because this, I think for a lot of users, is probably a little you knew.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1593s" target="_blank">26:33</a> I think it's - we'll call it new for a lot of people on what EnterpriseDB is. And yeah, this was confusing to me, so I had actually had to ask some questions. So this, this one, the, the PM Charles came over and talked to us directly about this HorizonDB thing.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1608s" target="_blank">26:48</a> So, let me just give a quick, quick summary of HorizonDB. Is Postgres SQL databases or Postgres databases, you can write SQL in there, moving directly into Fabric Enterprise world. Enterprise features go with it.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1626s" target="_blank">27:06</a> It's going to be very useful to use HorizonDB. Again, I'm going to keep saying HorizonDB, but when I say Horizon, it's the same thing as Postgres. It's the same open source distribution of Postgres.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1638s" target="_blank">27:18</a> Then also there's some really neat hooks between PostgresDB and Fabric and how it's going to be able to mirror to OneLake, It's going to give you tables there. So I'm really chomping at the bit to test this one. Right now in my tenant, North Central US, Microsoft, I don't have HorizonDB.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1655s" target="_blank">27:35</a> I can't get it to run. It's not in my tenant. So I'd love to start seeing and playing with it, but it seems like it must be rolling out slowly, and I don't, I don't have the ability to play with it right now.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1665s" target="_blank">27:45</a> So hopefully in the future here we'll have some more episodes around this one, but We already have SQL database inside Fabric. This is just another database system that's in there. And my other thing that I know is the HorizonDB, the Postgres databases, is the default database for everything that is Rayfin.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1685s" target="_blank">28:05</a> So anything apps is going to be landing and building on the HorizonDB, which I found interesting as opposed to the SQL database side of things. So that's all - that's what I know. Yeah.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1698s" target="_blank">28:18</a> What do you think, Tommy? What's your impression? I think for a lot of listeners, if you've never heard of Postgres or, Horizon, you go, well, why don't I just use a normal SQL database?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1707s" target="_blank">28:27</a> Why is this such a big deal? And outside of the Transanalytical Queries, the new - like, basically how well it runs much faster than a self-hosted Postgres or, or SQL database Postgres has been what's been found to be the best way for agentic, workloads and RAG workflows, or what's called Retrieval Augmented Generation. And basically it has AI-focused capabilities.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1735s" target="_blank">28:55</a> If you want to have your agent, in a sense consume, understand, and not just write to from a developer point of view, but for your application that's using AI or your own chat on our data, Typically you would go with something would be called vector, or in this case Postgres has all these capabilities. It has vector search and indexing, full-text ranking, hybrid search using RRF, which is Replicable Rank Fusion, and is meant to support that RAG.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1766s" target="_blank">29:26</a> RAG used to be a really big buzzword, and basically any AI-powered application you'd be trying to do. There's also better graph reasoning than your normal SQL database. And again, it's meant to build and use your agent from a consumption point of view.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1785s" target="_blank">29:45</a> I want my agent to understand everything going on with our data. Typically the best way to do that is Postgres. And again, there's a lot of different concepts here from an - you really want to be an AI developer to have a little strong foundation.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1798s" target="_blank">29:58</a> However, if your organization or your client or whoever it may be is saying, we want to build our application, it's going to be, utilizing our data for, AI tooling, better consumption or really rendering, and we want to make sure it's powerful, smart, and capable and fast, you're going to want to use Postgres. You're going to want to use vector search. You're going to want to use RAG.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1821s" target="_blank">30:21</a> These are things that I think really when LLMs were becoming widely popular were some of the main concepts that came out. The database for that of choice is Postgres. So Horizon is there.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1833s" target="_blank">30:33</a> It's not just - you're not going to use this for your Power BI reports. You're not going to just build default workloads. It's going to be very defined or specific in terms of what your needs are.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1843s" target="_blank">30:43</a> But Postgres is the kind of - having this available now allows us to do not just application development and even using an AI developing it, but to actually produce the application that can run off of AI off of my data. I agree with everything you said, Tommy, with the exception of one area, which was you're not going to use HorizonDB or PostgreSQL for your reports.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1874s" target="_blank">31:14</a> Okay, elaborate. I think you can. You can, but I don't think there'd be - I would look at it going, it's the same thing as SQL databases, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1884s" target="_blank">31:24</a> So you, you could But there's also, so let's talk about like the Microsoft ecosystem, right? Yeah. There's a Lakehouse, Lakehouse have tables.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1892s" target="_blank">31:32</a> You get a SQL Analytics endpoint on top of the Lakehouse so you can run queries against it. That's writing SQL. You could have a data warehouse, which that's also T-SQL.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1902s" target="_blank">31:42</a> That's a data warehousing from Microsoft side. You can now build a Fabric SQL database, T-SQL there as well. And now you have HorizonDB.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1916s" target="_blank">31:56</a> Continue. So sorry, I had to say that was such a profound statement that we all had to pause. So we had to pause, think about that for a moment.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1923s" target="_blank">32:03</a> so I don't think I'm going to limit myself, Tommy, and not say I'm never going to build a Power BI report that pulls data from the Horizon DB. I don't think that's something that's, that's there. Yeah.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1938s" target="_blank">32:18</a> What I will say though is a lot of AI agents and systems have been trained on PostgreSQL because it's open source, meaning the agents can just know. So yes, I think there's a - I think the reason - so in my experiences working with agents and building apps, let's just say I start an app from scratch. More often than not, the agent is saying, hey, I know how to make PostgreSQL databases.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1964s" target="_blank">32:44</a> I'm going to build you an app and the agent recommends to me, I'm going to use a Postgres database because I think the documentation is open source, the description of it is open source. You can just land it wherever you want on a virtual machine. Everything works there.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=1981s" target="_blank">33:01</a> Now the difference with HorizonDB is there's a lot of enterprise hooks in this. You get Entra login, Entra IDs work directly with the system. Microsoft has added a lot of robust functionality to make it hyperscale so it can go really big and it will operate on lots of partitions of data and be efficient in all those spaces.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2000s" target="_blank">33:20</a> I think Microsoft has made a lot of contributions back to the general Postgres open source community. I think because of that, we're going to have an opportunity here to build a lot of really cool things with this new Postgres or HorizonDB. Let me read a quote about that merging between them.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2020s" target="_blank">33:40</a> Again, not that you can't use the Horizon DB with your Power BI reports, but again, the the intended purpose. So this is from Dylan Addington, this is one of the quotes of just a client who's been using it already. Horizon DB is changing how we think about the boundary between operational data and intelligence and creating another data store for every new capability.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2041s" target="_blank">34:01</a> We're exploring how relational state, relationships, semantic retrieval, and AI can coexist around the same trusted operational truth. And this is, again, we are just the beginning stages. I think a lot of us in the BI space probably don't have a lot of experience - the majority of us, I'm not saying all of you, I'm sure there's some great people out there - but we don't have experience with vector search, with RAG, and retrieval, because we never needed to, because it just wasn't that playground we were actually, in.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2071s" target="_blank">34:31</a> But I think this is going to allow us to hopefully hopefully become just part of that process, because I think it only makes sense. It makes sense that we are set up with owning the data, having the pipeline, having this in Fabric too, is going to allow us to, I think, do some incredible things. And again, this is just the start.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2093s" target="_blank">34:53</a> I would totally agree with this one. yes, I - this is a very large blocker that has been removed. I think this is a very big enabler for everything that's more Fabric in moving forward.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2108s" target="_blank">35:08</a> Very much love this one. I'm very excited about this one. The numbers they're touting is high performance, at scale, easy to get data to Lakehouses, all the things that I would love.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2120s" target="_blank">35:20</a> I asked very specifically, and I don't know if this is going to actually be true, I'll have to test this out. I had the previous statement. The North Central US region now has HorizonDB.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2131s" target="_blank">35:31</a> However, I was misled in my thinking. I was thinking I couldn't add it because I went into the admin portal looking to turn it on because it's in preview. I figured there'd be a HorizonDB preview admin feature to turn on first, and so I was looking for it, couldn't find it, and then I went over to my workspace and tried to add it and boom, there it showed up.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2151s" target="_blank">35:51</a> I was trying during Ignite to try to turn it on and I couldn't, so it just took a couple of days. Apparently to roll up to my tenant, but now it's here. You can go build a Horizon DB in preview inside your workspace currently.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2164s" target="_blank">36:04</a> That does exist. Just be aware it's able to happen. That being said, one of the things that I have found to be annoying about the Fabric SQL databases is the amount of compute it uses when it's on the smallest scale system.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2186s" target="_blank">36:26</a> Now I don't know how big this Horizon DB will be. I'll have to do some testing. I'm going to have to build a brand new workspace, do some testing, consume some CUs to see what it's doing.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2196s" target="_blank">36:36</a> But my understanding is you can, in the SQL level, you can go all the way up to F32, I think it's like, or sorry, 32 virtual cores on the SQL database. That means you set the maximum threshold, like you can use 32 of them. If you want.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2214s" target="_blank">36:54</a> If the database only uses 1 or 2 cores to run, that's all it will use to run. And so you set the maximum level. My understanding is in the Horizon DB side, you can set a maximum level of 1 core.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2227s" target="_blank">37:07</a> The maximum level, or the, the smallest maximum level I can set in SQL, is 2 cores. So already, potentially, I could have a Horizon DB that could run cheaper than SQL. Now I'm at the test list.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2241s" target="_blank">37:21</a> We're adding test. This is - Tommy, here I'm going to actually challenge us. We have workloads that we run today on both SQL right now, so we have some baseline.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2252s" target="_blank">37:32</a> We're going to need to run some of those same workloads again on HorizonDB and see if the usage or the CU usage is any better inside Fabric. That's another area I'm going to have to probably get my head around and figure out, does this work? Dude, well, what - hey, this is just the start.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2268s" target="_blank">37:48</a> You gotta love the conferences, man. You gotta love the major updates. All right, let's move on from HorizonDB.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2273s" target="_blank">37:53</a> I think it's a win. I'm looking forward to it, very excited about it, can't wait to test it. So that's something I'm very excited to jump into a bit more.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2280s" target="_blank">38:00</a> All right, Tommy, what else? What are the other announcements? the only one was just the - again, the biggest one was, outside of that was the database, Database Hub, which I think we've already talked about.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2290s" target="_blank">38:10</a> I love Database Hub. So yeah, we talked about that at some point. Database Hub is cool, it lets - and it doesn't just do Fabric databases, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2300s" target="_blank">38:20</a> It does all your databases, anything in Azure. Yeah, anything in Azure, anything in, anything in Fabric, you can see all of them, and you'll be able to identify and see your quote-unquote data estate. Here's all of your Cosmos DBs, here's all of your Fabric databases, and you can see them all together in like one holistic area, which I think this is good.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2324s" target="_blank">38:44</a> This is relevant again because I think more and more what we're going to be doing is working in databases. Not saying we're not working in lakehouses, but from an application point of view, all of the Fabric apps that you've created, you actually see those databases in the database sub automatically. On-premise needs a little configuring, but yeah.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2341s" target="_blank">39:01</a> Mike, overall, we're going to talk more about Ignite on Thursday, but Your - what's final take when it comes to looking at how Ignite was this year? It seems like FabCon had more announcements, but again, this is the longer picture. We're looking at the long game here.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2360s" target="_blank">39:20</a> In the past, I've gone to Ignite and I felt very marketing friendly to me. this Ignite felt like there was a lot more emphasis on developer experiences, and maybe this is the emphasis of moving away from, In the past it was, here's a bunch of Microsoft apps you would use, go buy our products. I feel like this one was a lot more around, hey, we're Microsoft and we make agents that build apps for things, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2388s" target="_blank">39:48</a> And there's so much more app experiences across us. So even though Ignite was not very developer-centric, it had this for me, it had this underpinning vibe of Well, developers are coming to everyone. Everyone will become a developer, right?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2403s" target="_blank">40:03</a> Right. You're going, you're going to do harder things. You need to be more ambitious in what you build because the agents are going to help support you.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2411s" target="_blank">40:11</a> And for me personally, Tommy, I see the same thing. I'm seeing like the projects I used to build, I'm not ambitious enough. They should be bigger.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2420s" target="_blank">40:20</a> I should think harder about what I want to build for these experiences because I can build more, I can build bigger projects and manage them using agents. So I think the message for me really resonated, and it went really well as well. So I would definitely say that was a, a big win, that I saw as well.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2440s" target="_blank">40:40</a> It's, it's becoming, yeah, easier to build. Dude, I love it. Awesome.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2447s" target="_blank">40:47</a> That being said, I think those are the main things. The only last thing I think we should touch on here really quick, and we'll probably do a much deeper dive on this as its own episode. Is the whole Power BI Desktop now getting Fabric apps?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2459s" target="_blank">40:59</a> Yeah, that's a big one. That was a major, major announcement that was at the conference. that I believe that's going to be landed here fairly shortly in the next couple versions of Power BI Desktop.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2469s" target="_blank">41:09</a> So I'm not sure when that's going to get here for us, but it - the announcements has been made. and so we're going to get our hands on the first wave of What does a Fabric app look like inside Power BI Desktop? I think that's going to be really interesting to see how that works.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2487s" target="_blank">41:27</a> Yeah. Anyways. Love it.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2488s" target="_blank">41:28</a> Any other things, Tommy, that you would like to talk about? No, I can't wait to dive in more. On Thursday, we'll talk more about the November updates, all the other little features that they didn't have time to announce.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2497s" target="_blank">41:37</a> I can't wait to talk about, but I always got to love these things, all the new preview features, things to play with, a lot of GA features, but yeah. Great conversation today. Awesome.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2507s" target="_blank">41:47</a> Thank you all so much. Tommy, thank you for doing the episode today. This was really awesome.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2512s" target="_blank">41:52</a> Ignite was amazing. There's a lot going on. There's a lot to unpack.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2515s" target="_blank">41:55</a> Tommy and I are going to continue unpacking these things and digging into these features that are specific to Power BI users and what's happening inside the Fabric space. That being said, Tommy, where else can you find the podcast? You can find us on Apple, Spotify, wherever you get your podcasts.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2527s" target="_blank">42:07</a> Make sure to subscribe and leave a rating. It helps us out a ton. Do you have a question, idea, or topic that you want us to talk about in a future episode?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2533s" target="_blank">42:13</a> Head over to powerbi.tips/podcast, leave your name and a great question. And finally, join us live every Tuesday and Thursday, 7:30 AM Central, on all Power BI Tips social media channels. Thank you all so much, and we'll see you next time.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2561s" target="_blank">42:41</a> Mm. Tommy built the library, skills on show. Reusable moves so you don't rebuild yourself.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2569s" target="_blank">42:49</a> Agent needs a playbook, pull it, don't invent. Same job twice is how a week is spent. Open the vault, grab the pattern, run it clean.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2579s" target="_blank">42:59</a> Stop starting over every time you hit the screen. Put it - feel the same move.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2687s" target="_blank">44:47</a> Put in the skills, ball, share skill, and let the crew improve. Put in the skills, ball, aren't we built the same move? Aren't we built the same move?

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2701s" target="_blank">45:01</a> Put in the skills, ball, share skill, and let the crew improve. One skill, many hands, one source of truth. Teach the Agent wants them free.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2715s" target="_blank">45:15</a> The boot, ride it once, reuse it twice, then 10 times more. That's how a small team punches above the floor. New how they won, they don't guess in the dark.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2726s" target="_blank">45:26</a> They pull a skill and they leave a mark. Agents chained together, G-Step name to known. Skills ball humming like a second backbone.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2736s" target="_blank">45:36</a> Don't hoard the magic in a private chat thread? Put it in the vault so the whole shop gets ahead! Put it in the Skills Vault - don't rebuild the same move, don't rebuild the same move.

<a href="https://www.youtube.com/watch?v=13wYqK7emcQ&t=2750s" target="_blank">45:50</a> Put it in the Skills Vault, share skill and let the crew improve. Put it in the Skills Vault, put it in the skills. Don't build the same move, don't rebuild the same move.

## Thank You

Want to catch us live? Join every Tuesday and Thursday at 7:30 AM Central on YouTube and LinkedIn.

Got a question? Head to [powerbi.tips/empodcast](https://powerbi.tips/empodcast) and submit your topic ideas.

Listen on [Spotify](https://open.spotify.com/show/230fp78XmHHRXTiYICRLVv), [Apple Podcasts](https://podcasts.apple.com/us/podcast/explicit-measures-podcast/id1568944083), or wherever you get your podcasts.
