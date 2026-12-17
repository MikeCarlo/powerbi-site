---
title: "Building PBI reports with Agents - Ep.586"
date: "2026-12-04"
authors:
  - "Mike Carlo"
  - "Tommy Puglia"
categories:
  - "Podcast"
  - "Power BI"
tags:
  - "Explicit Measures"
  - "Podcast"
  - "AI agents"
  - "Power BI reports"
  - "Agent skills"
  - "DAX Bench"
excerpt: "Mike Carlo and Tommy Puglia compare how they get an agent to build a Power BI report, from the materials they prepare first to the skills and instructions that keep the agent focused. They land on three rules for working with agents (context, clarity, and dialogue), plus a disagreement about whether speed or quality is the point."
featuredImage: "./assets/featured.png"
tldr: "Mike and Tommy compare how they get agents to build Power BI reports. Both prepare materials first, then follow three rules: context, clarity, and dialogue. They also disagree on whether speed or quality is the right way to measure the result."
faq:
  - q: "What are the three Cs for building Power BI reports with an agent?"
    a: "Tommy's rule of thumb is context, clarity, and dialogue. Context is what the agent is told about scope and audience, clarity is the tools and skills it is allowed to use, and dialogue is the back-and-forth that refines and validates the result."
  - q: "What does it mean to prepare materials for an agent before building a report?"
    a: "Mike creates background images, marks where each visual should sit on them, and defines the data and theme before he asks for the report. He then has the agent write a much longer prompt from those artifacts and runs it in a clean session."
  - q: "Do agents make Power BI report design faster or better?"
    a: "The hosts agree the output is more efficient, and they disagree on the framing. Mike measures how much he can build in the same five minutes, while Tommy wants quality emphasized and both say speed is a byproduct, not the goal."
  - q: "Is there a standard process for building Power BI reports with agents yet?"
    a: "Not yet. Tommy says the right process is close to a black box and could change a lot in six months, and Mike agrees it is too early to talk about standards."
related:
  - label: "Building Notebooks with Agents (Ep.585)"
    url: "/2026/12/01/building-notebooks-with-agents-ep-585/"
---

Mike Carlo and Tommy Puglia compare how they get an agent to build a Power BI report, from the materials they prepare first to the skills and instructions that keep the agent focused. They land on three rules for working with agents (context, clarity, and dialogue), plus a disagreement about whether speed or quality is the point.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/v74vT2qb2mw"
  title="Building PBI reports with Agents - Ep. 586"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

## News & Announcements

This is a shorter episode and the hosts skip the news roundup and go straight to the main topic. Mike is recording from the road, and he mentions he is at a conference in Prague, where he has just taught an 8-hour workshop on building with agents. The only link he points to in passing is the DAX Bench benchmark.

- **[DAX Bench](https://daxbench.com)**. Mike met its creator, Maxim, in person at the conference. Mike describes it as a benchmark that shows which models understand DAX, modeling, and relationships best, and says Maxim tests each major model as it ships. Mike's takeaway is that if DAX is where your agent struggles, there are models that can support you.

## Main Discussion

**Topic:** What is the best way to create a Power BI report today with agents, Fabric Apps, and Power BI Desktop, and what each stage of that work needs from you.

Tommy opens with the questions behind the topic: what still has to be done by hand with the mouse, what should be delegated to an agent, and which tools and prompting options matter if the agent does most of the work. Both hosts say people still need to review what the agent produces. What changed is how much context an agent can absorb and build into a model, and how much better the work goes when the preparation comes first.

- There is no standard process yet. Tommy told two clients in two days that what he says now will probably change a lot, even within six months. Mike agrees it is too early to talk about standards.
- Semantic models were the easy part for agents, through TMDL files, VS Code, and the Power BI MCP server. Report creation is the new part, and Tommy points to the Power BI Desktop Bridge as what opened it up.
- A simple prompt is not enough. You can install the Desktop Bridge CLI and load the Fabric skills and still get a weak result without prepared materials.
- Prepare assets before you ask for the report: background images, visual placement, theme files, and the data. Mike gets a closer result and says the agent gets roughly 75 to 80 percent of the way there before refinements.
- Use three rules for the whole cycle: context, clarity, and dialogue.
- Skills narrow an agent's attention. Both hosts build their own on top of the Fabric skills, including "grill me" style skills that make the agent ask about the report before it builds.
- The work is shifting toward writing agent instructions and a repeatable process, and away from the report design itself.

### Agent-built reports, from background images to a four-page report

Mike describes what he did in his workshop. He asked an agent for background images at the size he needed, then turned them into the report backgrounds PowerBI.tips calls scenes, then asked for a definition file with the position and size of every block on the page. The agent combined the images and the placement data and built a full report, a four-page overview plus several other pages, from conversation alone. He says it is not perfect and he still reviews it, but he much prefers working this way.

His other example is a session builder for a conference. He had an agent scrape the conference site into CSV and JSON files, build a semantic model from them with the relationships, measures, and facts, and then create an app on top of that model. The first short below covers the report build and the second covers DAX Bench.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/V6hDYv14yrA"
  title="586 - The agent built a 4-page Power BI report"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/2bR_ahM7KqU"
  title="586 - DAX Bench has models at 95 percent accuracy"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

### Five minutes to wow, speed, and quality

Mike argues the goal posts have moved on "five minutes to wow." It used to mean how fast a person could build a report in Desktop, and now it means how quickly the agent can help build assets and a first semantic model. Tommy objects to speed as the keyword. He wants quality emphasized, and he says the whole process from wireframe to modeling, design, and data validation can run through an agent if it is done right.

Mike's reply is that quality is a real conversation but a separate one. His point is narrower: in the same five minutes he can now build far more ambitious reports with many more pages. He also notes that "five minutes to wow" was never five minutes to production. It was a useful prototype that impressed people coming from SSRS. Both hosts end up on "efficiently" instead of "quickly," and both dislike the online claims of hundreds of artifacts in minutes. Speed is a byproduct for them, not the goal.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/g1LxwZZ1gEE"
  title="586 - 5 minutes to wow was never a production report"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/qzALBlc-Lao"
  title="586 - 1,800 artifacts in 10 minutes is the wrong goal"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

### Context: scope, audience, and the report's mission

Tommy's first C is context. The agent needs the scope of work, what is out of scope, what questions the report answers, and who it is for. His clients often send meeting transcripts and wireframes, and he has started asking the agent for a wireframe first, outside Power BI, before any report is built. Mike adds that he treats the agent as a thinking partner to brainstorm the concept, then asks the agent to write the prompt, which he reviews and trims before it is used. Agents have a wide attention span, he says, so most of his context is about narrowing the agent to what he cares about.

Tommy wants a skill built around report audiences and types. He mentions a data visualization theory and storytelling session (the captions render the speaker as Chuck Sterling) that describes four types of reports and three types of audiences, and he sees it as a way to avoid every report looking the same when the only input is a generic request.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/J00l4-kSmHk"
  title="586 - We jump to data before we know the audience"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

### Clarity: skills, MCP, and a consistent look

The second C is clarity, which is the tools and guardrails you give the agent. That includes the Fabric skills, your own report-design skill, and MCP servers, so the agent does not wander outside Power BI. For anyone starting from zero, Mike's advice is to first connect your agent to your Power BI models through MCP in whatever environment you use, then tune your skills. He adds that handing the agent the same theme file and background images each time makes reports look consistent across an organization. Left alone, he and Tommy would build two different reports from the same brief, and Mike thinks that is fine.

### Dialogue: a clean session, instructions, and a write-back

The third C is dialogue. A single request that gets executed is not enough, and the improvement loop is where the result gets good. Mike spends one conversation creating the assets and documenting what he wants in a folder, then starts a clean session with a much longer prompt. His prompts used to be three or four sentences and are now a few paragraphs.

Tommy keeps the agent instructions for each client in Notion and starts big projects by asking the agent to read them and summarize what it will build. He asks whether it missed anything, then runs the work with testing and validation and has the agent write the completed items back to the instructions so a later session can pick up where it stopped. He also describes a dedicated Fabric Advisor agent that holds the technical Fabric knowledge and takes requirements from his main consulting agent.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/q9crMgDPQWk"
  title="586 - I build agent instructions in a Notion second brain"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/wG3WUYKLt38"
  title="586 - An agent can run your full Power BI report process"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

## Looking Forward

Before your next report, try writing the context and the agent instructions first, then hand the agent your theme, backgrounds, and a prompt it helped write. Mike closes by saying this shorter format will continue, with one more recorded episode before the normal release schedule resumes.

## Episode Transcript

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=26s" target="_blank">0:26</a> Hello everyone and welcome back to the Explicit Measures podcast with Tommy and Mike. Tommy, how are you? Good morning. Mike, it's good to see your face. We've been recording a lot lately. Tommy and I haven't spoken in a while. Today's episode will be quite short, so we'll jump straight to our main topic. As you can see, my background is a bit unusual. I am not at home. I'm not in the studio. I'm on the road this week, so I'll be traveling a bit. But, nevertheless, Tommy, let's discuss our main topic for today.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=57s" target="_blank">0:57</a> our main topic for today. Yes, I think this is the result of many conversations we have had, and we will continue to talk about it. Mike, I want to introduce you to an idea we've never talked about before— reporting using agents. And with Fabric Apps and Power BI Desktop, Fabric Apps in general, Power BI Desktop, agents with Power BI Desktop—what's the best way to create a Power BI report today and in the future? Is this Fabric Apps in Power BI Desktop? Or

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=87s" target="_blank">1:27</a> Is this Fabric Apps in Power BI Desktop? Or using agents with Power BI? With so many design options, what do we still have to do manually? What do we still have to do when it comes to me, as a user, clicking the mouse on the desktop version? And what part of the process should go to agents—the framework or other things we can delegate to agents? agents? And what, more importantly, do you need to know for each stage of working with an agent? What tools and prompting options do you choose if you're going to let

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=117s" target="_blank">1:57</a> choose if you're going to let agents do most of the work? What are the rules of work for a successful result? result? So, let's break down some of these ideas. There is a lot to deal with here. I feel like our world is changing a lot. And part of that change is that I'm really passionate about it now. This topic is very interesting to me. Using agents to help build, maintain, and create things is extremely useful. People still need to review and work on assignments. So this won't go away.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=148s" target="_blank">2:28</a> assignments. So this won't go away. But the amount of information we can absorb, move, and build into models is becoming so powerful. So a few thoughts came to mind. Have you seen daxbench. com? I saw. I saw. BI and Maxim. So, I'm here, I'm here at,, the Power Conference in Prague,, yeah, that's right. . So far from home. By the way, I just met Maxim in person. So, Maxim is a gentleman who is,

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=178s" target="_blank">2:58</a> . So, Maxim is a gentleman who is, he is a computer specialist or a computer systems developer, a developer for many, many years. And,, he created a benchmark for Dax that allows you to understand which models understand Dax best. Is n't that right? Dax modeling, relationships in models. And he's been testing every major model released: Fable, Opus, and now Google's Neon. I . I don't know if you've ever worked with her

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=208s" target="_blank">3:28</a> don't know if you've ever worked with her. So, Neon has just been released., and I'm doing some research on it myself. She is probably very, very good. Well, the model only came out on November 23rd, I think November 15th, something like that, quite recently. Maxim has already added it to Dax Bench and conducted several performance tests. And she was among the top three models. They have 95-96% accuracy in all Dax instructions written. I think we've reached an era, Tommy, where if you have problems with

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=239s" target="_blank">3:59</a> where if you have problems with your agents or Dax, or understanding things at Dax? There are models that can really support you here. So I, I want to be very clear. Me, I'm teaching at this conference right now. I just did an 8- hour workshop on working with agents and building things with agents, you building things with agents,, labs, working at the know, labs, working at the keyboard, building things in VS Code using Rayfin Fabricator. There are so many opportunities here to create new ways to develop and

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=269s" target="_blank">4:29</a> new ways to develop and support reports. And so we, I think, it's still too early to talk about any standards. 100%. 100%. But I, but I really think I really enjoy using agents now to help me create and shape models. This is my choice. I'm currently researching what I need to do to prepare materials for agents. So one of the examples we went over in our seminar was how I approached my agent. I said,

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=300s" target="_blank">5:00</a> I approached my agent. I said, "Hey, create some background images for me." Here is the size I need. And then he created some really nice background images for me. And then, based on those background images, I was able to say, "Well, I need to turn them into screams." This, screams, is what we use in Power BI tips. This is the background image for the report. It helps you place visual elements and make them a little more impactful. You can add a little more color and expression to your report. And then I also asked for an agent. I said, look, since you created these background images and the corresponding sub-images, give me the definition file.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=331s" target="_blank">5:31</a> give me the definition file. Define for me where all the blocks appear on the page, with X, Y, Z coordinates, dimensions, and everything else. So the agent was able to use this information, combine my underlays, square location data, and create a full Power BI report: a four-page overview and several other pages. And all I had to do was just talk to the agent. And so I…it's probably not ideal. I still need to review it. But

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=361s" target="_blank">6:01</a> I still need to review it. But ultimately, I look at it and realize that this is a much better way to work. I now really enjoy building reports using agents. Yes, indeed, for your seminar you should have just given everyone a microphone to work with. It's like your number

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=375s" target="_blank">6:15</a> to work with. It's like your number one tool. So, after dictation, I want to go back to what you said, as you talked about DAX testing and modeling. Let's be honest: creating semantic models has always been an easier process with agents, ever since we had the ability to do so, both with Tmdl files and VS Code, and with Power BI MCP. Report creation is still a relatively new thing.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=408s" target="_blank">6:48</a> And I think it's important to be clear about preferences or standards, Mike. There's . There's no standard today, and that's okay, because I literally, Mike, had two calls with two different clients in the last two days and said the same thing about everything I say now will probably change dramatically in two years. Let's be clear: from data preparation to the actual process. So, So, six months. Yes. That's right. No, I'm leaving myself some wiggle room. But even so, let's say even six months, the

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=439s" target="_blank">7:19</a> let's say even six months, the right process and the standard of how to do it best, I think it's still almost a "black box" in what exactly will change. However, the reporting aspect is so new to us, both due to our Fabric skills and the Power BI Desktop Bridge, which seems to have been released in May, that it really allows us to work with those features that have changed dramatically. Well, Mike, we've only been getting used to a radically different way of thinking about design and actually

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=470s" target="_blank">7:50</a> thinking about design and actually displaying data on a report page for seven months. This is, literally, for me, Microsoft's "holy grail" in combining Power BI and AI from the very beginning. Now, having said that, I want to talk about preparing the materials for the agent, because there are rules of the game here: you can install Power BI or Power BI Desktop Bridge CLI, enable this feature, and load the skills for Fabric.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=501s" target="_blank">8:21</a> I still don't think you'll get the maximum or even significant benefit from this if you just provide a simple hint. Can you tell me what exactly you mean by preparing materials for an agent? Because you can use Neon, Opus, or Fable, but still not get the desired result. This is a really interesting topic, Tommy, because I find... for me personally, I have much better success creating reports.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=532s" target="_blank">8:52</a> reports. A few moments, right? I used to do these tasks manually, right? right? I would create a background image, maybe make a backing, find a picture somewhere on the internet, and then add shapes to it to make it look nice. So,, my process has traditionally been to create background images and then upload them to Power BI Desktop. . And then I manually aligned all the visual elements and placed them on the page, right?

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=565s" target="_blank">9:25</a> So it requires a lot of mouse clicking, and preparing materials now allows for a much better dialogue. And it could be..., you could just hit the record button and talk to your agent or call them. Most tools seem to have some voice dictation feature where you can speak directly to an agent. But you can just talk to your agent and say: I want this, this and this to be done. I want to create a report. It will be based on such data. Here is the data file. And you create a data model. For example,

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=596s" target="_blank">9:56</a> And you create a data model. For example, one of my sessions is about how Ray Fin can connect to semantic models and build data for an application based on your semantic model. So, one use case is I'm creating a session builder for a conference. Here is a small application that we are going to develop. We're going to create an application that will contain all the sessions of the conference, and I want to use the semantic model as the backend—the data source to support this application, okay? I can tell you how I literally web scraped a site, had my agent

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=627s" target="_blank">10:27</a> scraped a site, had my agent create CSV and JSON files with the information I needed, and then built a semantic model of that data. He made all the connections, formed the measurements and facts, and did everything absolutely correctly. And then I asked him to create a session builder based on this. . And while I'm preparing these materials, I'm preparing the data, the background images, and determining the locations of the squares on these images.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=658s" target="_blank">10:58</a> So if I spend a little more time working out the design I want to see and then hand it over to the agent, they will do a great job getting an average sized request. It's probably a paragraph of text somewhere that I'm discussing with an agent, and he creates really amazing things. So for me, the combination of the " five minutes to wow" concept that has traditionally been associated with Power BI... Right. Power BI, five minutes to wow. It's like... it's what the

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=689s" target="_blank">11:29</a> ... it's what the AI ​​agent has accumulated, yeah, so yeah. . For me, that bar has now shifted, has n't it? The goal is no longer to impress with the result in five minutes by building a Power BI report yourself. "Five minutes to wow" now means how quickly my agent can help me build assets. assets. How quickly can this agent build the first version of a semantic model, and add information and graphics to it to create a truly rich report. These are the things that are truly amazing.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=726s" target="_blank">12:06</a> I don't like that you choose "how fast" as the keyword, because I agree that you can be very fast with this, and I admit it right away. However, for me, the most important thing is quality, because yes, I can create a bunch of new content faster than ever. And I do it. However, this is not my main goal when working with these tools, because I

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=751s" target="_blank">12:31</a> working with these tools, because I want to emphasize the word “quality” because I, Mike, now have a workflow and I can confidently say that the entire process—from wireframe to modeling, design, sanding, and even data validation— can be done with an agent if done correctly. And I think there were conversations before about whether the agent should do the wireframe and then you build the report? Should he provide a mockup and you're already making revisions?

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=786s" target="_blank">13:06</a> If you have the right ones, and I'll tell you the three "Cs" of my rule of thumb for working with agents: context, clarity, and dialogue, which actually make an agent very powerful, able to go from start to finish, from the full scope of creating your Power BI report without any manual edits to the report. So the reason I say this is you can be fast and still provide quality. So I'm going to delve into these three "Cs" and I want to hear your thoughts on them. Therefore. further. I want to respond, I want to respond to your comment about the quality

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=817s" target="_blank">13:37</a> respond to your comment about the quality. . OK. OK. We are talking about efficiency here. Why should I spend a lot, why should I spend a lot more time creating something? Quality, in my opinion, Tommy, the comment about quality that you make is not relevant to the speed at which I can develop things. And the reason I mention this is because in the previous conversation about the " five minutes to the wow effect"... Mm-hmm.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=847s" target="_blank">14:07</a> Mm-hmm. How much quality were we able to deliver in five minutes? Of course. True. So, if I'm comparing things like this in a conversation about how fast we can build and develop, I'm not really interested in the quality issue right now. Of course, there are a whole host of other issues regarding safety, quality, and other related topics that are discussed here. Both I and I agree with this. Like you can't just create a hacky AI. The goal here,, when you're working with agents and building these templates, is to focus on narrowing your

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=877s" target="_blank">14:37</a> focus on narrowing your agent's focus to what's important to you or what you're trying to achieve so that it aligns with the vision that you have in your head. So that's probably the point I'm trying to point out. And I think you might be exaggerating,... Wow. Wow.... why speed is a problem for you. you. So, well, let's, okay, let's talk about the 5 minutes to the wow effect. You don't publish or provide a production level report in 5 minutes. This is just

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=907s" target="_blank">15:07</a> production level report in 5 minutes. This is just a demonstration of the prototype at this stage. But you... no., it was never, it wasn't "5 minutes to production wow." It was "5 minutes to get something useful for you, wow." Yes. Aha. One hundred percent, okay, of course. This whole "5 minutes to wow" term that Microsoft gave us isn't really something grand, like, you don't send things to production in 5 minutes. This simply won't happen. why does this slogan or this phrase work so well —where did you start before Power BI if you were a company in the

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=937s" target="_blank">15:37</a> if you were a company in the Microsoft ecosystem? Probably SSRS, and it never took 5 minutes there. So you amazed people by saying, I just dragged a column of data and now I have a bar chart connected to your operational data. This impressed people. people. So we... well, yeah, yeah, of course. But I want, I want, I want to go back to your 3 "Cs" because I think they're important to talk about further. But I just want to clarify: the conversation about quality is a real conversation, but it's a completely separate element, like: "The only question is

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=969s" target="_blank">16:09</a> element, like: "The only question is, do I spend time clicking inside Power BI Desktop, or do I engage some agent to help me create this?" And I say that for me the landmarks have changed in that MGM. MGM. Now I can create much more ambitious reports with much more pages. pages. Correct. Correct. in the same five minutes I used to spend creating a report. And I think that's it, that's the only point I'm trying to get across. No, you are right. And listen, it bothers me because of all the things I see online where people say, I created 1, 800

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1000s" target="_blank">16:40</a> online where people say, I created 1, 800 artifacts in 10 minutes and now I've made $100, 000 because I accidentally got paid. I'm like: okay, is this... I don't like this, yeah. We're on the same page, but it's just annoying—no, I can just create things faster. Of course you can, but for me it's a byproduct, not a goal. Yes, I agree. I would also probably support the fact that the volume and quality of what I can build in five minutes is increasing. Incredible. This is incredible. Yes. No, I

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1031s" target="_blank">17:11</a> Incredible. This is incredible. Yes. No, I can work much more efficiently. Yes, it is, and in my opinion, it equals more efficient production of what we create. Yes, I would use "efficiently" instead of " quickly." So, here we agree. Okay, so these three "Cs" are your three "Cs." In my opinion, this is what makes reporting with agents effective. So: context, clarity, and communication. The first thing you talked about was how do I properly provide, at the beginning of the session or as it continues, the proper information about the

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1063s" target="_blank">17:43</a> continues, the proper information about the scope of the work, what we are trying to do, what the mission of this report is, what questions it answers, and how do I effectively do that through text. , Mike, I have Notion as a " second brain," where for any project I create instructions for my agent on a Notion page that provides the skills, all the necessary details, and it's much more than just a paragraph.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1095s" target="_blank">18:15</a> Mike, I've tested writing my own statements in a random session without Notion or proper context and using skills, and it works well, but the context here is both, and wireframes that the client may have provided me. So there's a dance going on between visuals, and I know we've talked about tokens and images before, but giving the full context of the meeting that I had in the transcript, about what was important to the client and how we needed to show things.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1126s" target="_blank">18:46</a> how we needed to show things. The text is a useful part, but there's also the wireframe modeling aspect, and I wanted to do that for you because I'm increasingly trying to get my agent to build a wireframe first, not in Power BI, but just a general visualization of the report, and a lot of people say, "You can't do that in Power BI." However, he can take an idea and execute it, and I was incredibly impressed by that. So the first thing is context, and Mike, let me hear you out. How do you provide context to your

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1156s" target="_blank">19:16</a> hear you out. How do you provide context to your agents? Well, it's... I don't think I'm writing, lately I've been working on an idea with an agent. I think through the agent as I do it, maybe not quite in a planning mode, but more like, "Hey, I want to build this thing." I want to describe the audience and the participants, and so I'll do a little more. more. I like them. Let me add a little more context on what here

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1187s" target="_blank">19:47</a> context on what here. . When we build Power BI reports or reports in general, we tend to jump right into what data do we have, how do we build visualizations, what does the report flow look like? This is a critically important part when we create reports. But that's not all we have to consider. I think we should consider a little more than that. And a little more—we should think about who the audience is, what they already know, and who is this all created for? There's, there's a lot more to it, and we've talked a lot

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1217s" target="_blank">20:17</a> There's, there's a lot more to it, and we've talked a lot in the past about how we write and build reports, but there's a lot more nuance., we call it intangibles, which are about the process, the people, what is in scope and what is not, what we are trying to achieve and what are the main questions we are trying to answer. These are a bit more general things, aren't they? So I like to brainstorm these concepts directly with the agent. I provide the agent with some information about what exactly I am trying to create. I use it a bit as a conversationalist to test my thoughts. We discuss a little bit what that

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1247s" target="_blank">20:47</a> thoughts. We discuss a little bit what that means. And then when we're done, I can come back and say, "Okay, now that we've defined the concept, let's start talking about what we should create in reports, in pages, in reviews." reviews." And then I'll say, "Great, now that we have a project, essentially a scope of work, I'll have the agent create some physical assets, like you said, Tommy." I will create real images, I will create positions where the visual elements should be in these images.,, that looks a little neater. But again, the effort

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1278s" target="_blank">21:18</a> a little neater. But again, the effort I need to put in to explain to the agent, "Hey, create me a background image that matches the style of the report we're building." And also, by the way, make a translucent layer, and my agents already know what it is because I've worked with them before. They, they understand this concept. So, by developing a few simple skills, you will be able to create images, context, pages, page descriptions, layouts, as you describe. And then all of this stuff goes back to the agent, and I say, "I'm taking these artifacts,

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1308s" target="_blank">21:48</a> the agent, and I say, "I'm taking these artifacts, these pre-built items that I expect to be included in the report, and I'm telling the agent, 'Okay, now create me a prompt that will generate what I want.'" So I'm actually asking the agent to create a query for me that I can use. And these queries are much longer. They are much more comprehensive. They are about what is included in the scope of activity and what is not. Well, then I can review this request and correct it. I don't like what's being said here. This section is not relevant. I will delete this

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1339s" target="_blank">22:19</a> section is not relevant. I will delete this section. So, I refine the idea a little, go back to the agent and say, here you go. . And all that gives me—I think what I'm describing—is just my time to think about a concept or an idea that's in my head, and I pay better attention to the agent. So, one of the things I've talked about a lot at this conference is that agents have a very wide attention span. They adjust to everything. They look at everything that people know: they can build a

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1370s" target="_blank">22:50</a> they can build a Python app, a Rust app, answer questions about the internet, write code for you. So an agent can do anything. So most of my context is trying to narrow his focus to what I really care about, so that his focus and my expectations align. And I'll just pause here. I said a lot of things. Well, no. Well, no. First of all, I know what I'm going to create next because you mentioned the audience and purpose of the report, and I think even with

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1402s" target="_blank">23:22</a> and purpose of the report, and I think even with the skills for Fabric, that's always been hard to convey. But I don't know if you remember, Chuck Sterling had one of the best sessions on data visualization theory and storytelling in Power BI, and they're just phenomenal. He talks about four types of reports and three types of audiences: executives, managers, and specialists, and that a report can be targeted, operational, or analytical.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1432s" target="_blank">23:52</a> Yes. So I want to create a skill around this because it would be a great way to help formulate instructions, like we're creating a report for executives. This will be a targeted report based on these KPIs. And since it requires a certain look and feel, because let's be honest, if you just provide a regular query through the Power BI Desktop Bridge, there's a fear that you'll end up with a lot of similar reports no matter what you do, right?

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1462s" target="_blank">24:22</a> , right? If I just say I need a report for this client or this department, most reports are going to look the same, and that's not necessarily a bad thing, but it's not very good in terms of what you're actually trying to accomplish, because, again, skills follow a certain pattern. I really like the idea that you and I are both doing the same thing, just in different environments, preparing our agent before they start working. Let's understand the context. Let's understand what is included in the scope of work. Let's understand what is superfluous here

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1492s" target="_blank">24:52</a> work. Let's understand what is superfluous here. Defining the target audience and then the type of report—this is, in my opinion, a great part of this recipe. Yes, I, I, I, I agree with you on a

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1500s" target="_blank">25:00</a> Yes, I, I, I, I agree with you on a lot of these points, Tommy. And I think you hit the spot when you started talking about skills. Mm. Mm. How are skills used to help you,, how are skills used to allow you to do more of these routine tasks when creating reports, right? I should create a skill to help myself Yes. Yes., hey, this is a "questioning" skill from Tommy and Mike while refining this report. Ask me about this report, okay? Ask me, ask me about the

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1531s" target="_blank">25:31</a> , okay? Ask me, ask me about the context., ask me why this report even exists. Ask me, ask me what questions I need to answer with this data, okay? I believe that these are the kinds of questions or skills that are useful here. . And I want to especially emphasize the importance of skills in this area. When you're working with agents, a skill is a way to narrow the focus or context of what the agent will do to a specific task or a specific set of requirements, or, let's say, a specific way in which we want to build something. So, these skills are

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1562s" target="_blank">26:02</a> want to build something. So, these skills are incredibly important. And I'm building skills for other elements: scripting,, defining page layouts,, yeah. These can all be skills, yes. Because yes, if we know there are skills for Fabric, I find myself supplementing those skills with other things that I keep repeating. So about the learning curve for beginners. If you're on this call and listening to this and thinking, "what the hell are they talking about?" How do I start working with this

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1593s" target="_blank">26:33</a> talking about?" How do I start working with this? What you need to do is first learn how to connect your MCP server, regardless of your environment: VS Code, Cloud Code, or something else. You need to figure out how to connect your agents to your Power BI models. This is the first step. Once you do that, you need to start really building out your agent usage process. And I think a lot of what we're talking about now is what Tommy and I discussed about the processes and the things that we build, but the efficiency of how well we can do it,

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1625s" target="_blank">27:05</a> how well we can do it, how efficiently we can build it, comes down to the question, "Okay, how well can you tune your skills?" And they work with skills for Fabric, but they're also somewhat separate. Is n't that right? This is Tommy's advantage in the way you like to build. This is Mike's advantage in the way he likes to build. If you and I, Tommy, went out and created a few reports, we would probably come back with two completely different reports simply because of the way you think and the way I think. This is

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1656s" target="_blank">27:36</a> because of the way you think and the way I think. This is normal. normal. This is actually... Well, yes. That's probably a good thing, right? Now let's get back to your point about the consistency of the reports, okay? The more you give the agent a theme file, the more you give the agent background images, the more similar it will look every time. So you'll have a very consistent report across the organization, but using agents to create consistent reports. . And actually, those skills are part of my second part, clarity, the second "C,"

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1686s" target="_blank">28:06</a> second part, clarity, the second "C," because it's, again, providing the right guidance not just in the context of what your agent is saying or what your request is, but giving them the right tools that they need, in terms of, "Don't go beyond that, don't try to come up with something that's not Power BI." So, skills for Fabric are definitely an important part of this, but clarity can also be other skills you have. If you have a report design skill that you use for your company or your team, if you have one to help—Grill Me skills are great, Mike

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1716s" target="_blank">28:36</a> help—Grill Me skills are great, Mike, I use them for different technologies or purposes, and it really helps; I think, again, it provides a proper framework for what you're actually trying to do. So, I think clarity—that's also potentially MCP. This is a toolkit and a workflow that your agent will follow to ensure that they don't go overboard and really try to do too much, because again, your agent can do a lot, but our goal is to not do too much,

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1747s" target="_blank">29:07</a> a lot, but our goal is to not do too much, right? right? This is to ensure the correct purpose of any report or design, always going back to the consumer, going back to what they are trying to do. So, context—again, what instructions are you giving and how exactly are you giving them? Is this a wireframe? Is this a large set of your own instructions in GitHub markdown files in your request? Context is crucial. The next aspect—clarity, and the last point, Mike, you're a little ahead of me because you mentioned it at the very beginning of the

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1778s" target="_blank">29:38</a> because you mentioned it at the very beginning of the podcast or episode—is dialogue. It's not enough to just make a simple request, give it the skills, let it execute, and consider the matter complete. A period of improvement—you won't be able to do it all at once. That is, you may be satisfied with this result, but it's incredible how far you can advance in the improvement process by providing a few requests and saying, "this is good." good." "We want to avoid that,,, or we want to move in other directions."

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1812s" target="_blank">30:12</a> So, Mike, for you, when we think about the conversation during a session, when you're designing a report, whether it's in Power BI Desktop or even in the wireframing phase, what have you found that really helps point an agent in the right direction? One of the techniques that I often use, again, I think I described this a little bit earlier, is using an agent,, I use it as a thinking partner. We think a lot together., I'm building something.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1842s" target="_blank">30:42</a> think a lot together., I'm building something. I think a lot about the agent. We, we're discussing some ideas together. We have a dialogue quite often., we, we, we're working on an idea together., what I find more efficient now is that before I write the final query where I want to say "create this report and do these things," I now spend a lot more time on materials, assets, theme files, images, visual placement.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1874s" target="_blank">31:14</a> So I do a lot more work with the agent upfront and then have

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1876s" target="_blank">31:16</a> agent upfront and then have the agent put together this final query because I feel like I get a much closer result when I create all these multiple assets or artifacts and then include them directly in the dialogue with the agent. And then agents write much more extensive or descriptive queries, and the way they write them,, is actually quite useful. And, and that's why it was a real discovery for me. . My requests usually consisted of a few

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1908s" target="_blank">31:48</a> My requests usually consisted of a few sentences, three or four. Now I'm inserting a few paragraphs into the query to get what I want. And I'm getting closer to the result I need. I also don't have a conversation about requirements generation and then request a report. I'm leading one thread of conversation around content creation. I create a bunch of things, find a folder, document what I want. And then I have a clean chat. So I start a

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1938s" target="_blank">32:18</a> And then I have a clean chat. So I start a new session, a clean context window, and continue from there. I give it a big request so that it creates what I need. need. It's never perfect. There is always something to refine later. But I noticed, this is a rough estimate, somewhere around 75-80% of the work I need to do, the agent can do it right away. And then some additional requests or refinements are needed at the end. So somehow it is. Yes, I like the two-part

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=1969s" target="_blank">32:49</a> Yes, I like the two-part approach because the improvement process is not only about the creation, but also about me, Mike. Again, I pay a lot of attention to giving the agent proper instructions, and I have them saved. And again, whatever tool you use, for me it's Notion. My general request when I'm about to do something is, "Look at the agent instructions, client X in Notion." And that's it. Since I have already clarified in Notion what my own agent should do.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2005s" target="_blank">33:25</a> I actually have a dedicated agent at Notion called Fabric Advisor who is the technical lead and I communicate with my primary consulting agent who we go over the business side with and then he comments or passes on the technical requirements to the Fabric Advisor agent. Fabric Advisor knows all the skills and inner workings of Fabric. And that built a lot. However, the problem is, and let's be honest, there is no perfect solution. The problem is that there are too many instructions for agents. So when I go into execution, I

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2036s" target="_blank">33:56</a> So when I go into execution, I know that for big projects, Mike, I usually start with, "let's go over what we're going to do," making sure he's read the context and the instructions, and giving me a summary of what's going to be created. created. And I always ask, "Did you miss anything?" Is there anything here that you, you miss anything?" Is there anything here that you,, aren't paying attention to? And this is not a know, aren't paying attention to? And this is not a hallucination. Just look, there's a lot to cover here. And we'll walk through and say: okay, this is important. You need to make sure this is added. We'll start executing, testing, and verifying, and at the very

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2068s" target="_blank">34:28</a> executing, testing, and verifying, and at the very end we'll just say: okay, let's make sure you checked everything off. The last part of this cycle, Mike, is the write-back. At least for me, since I use a tool like Notion, although it can be done in markdown, it writes the done back into instructions for the agent: this is done, this is done, this is complete. complete. So I know I can continue this session another time. If I don't have time that day, I can go back and review the agent instructions. Oh, well, that's already been done. We are still working on this.

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2100s" target="_blank">35:00</a> been done. We are still working on this. But I notice that the improvement process for me is more focused on creating instructions for the agent regarding the report design than on the report design itself. This is probably the most,, under-discussed or probably the most,, relevant point that I'm digesting right now. Getting agents to do the work is becoming less and less of a burden for me. True. True. The focus on the process I want to use to get agents

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2131s" target="_blank">35:31</a> use to get agents to do the job again and again is becoming increasingly valuable to me. So, developing a process, understanding what that process is, building that process—that actually becomes important for most of my workflow. Okay, we're running out of time, Tommy. I propose to simply summarize the three "Cs" we are talking about and end today's episode with this. . Yes. So, again, for creating reports in Power BI using agents, follow the three "Cs" if what we say is important to you. Context, clarity and communication. Context is the proper

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2162s" target="_blank">36:02</a> communication. Context is the proper instructions for the agent: what needs to be done, what is included in the scope of work, and what is not. Clarity—the tools you will use, skills for Fabric, or your own skills. So it's really the appropriate infrastructure that's going to be used, and finally communication—how do you refine and make sure that everything that needs to be done is validated. I like it. Okay, well that was a good episode. There is still a lot to sort out here. I have a lot to discuss with you, Tommy, because of all the thoughts I've had,, it's a whole different world when you're

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2193s" target="_blank">36:33</a> , it's a whole different world when you're using agents compared to when you're teaching others to use them. I'm now working much more on training people and implementing agency processes into their workflows. This requires a completely different level of thinking. So now I have a lot more thoughts after going through this whole experience. So, thank you all so much for listening to this podcast. We hope you enjoyed this shorter than usual episode. We are going to continue to make such releases. I think there will be one more recorded episode, and then we will return to our

<a href="https://www.youtube.com/watch?v=v74vT2qb2mw&t=2224s" target="_blank">37:04</a> and then we will return to our normal episode release schedule until almost the end of December. So, Tommy, where else can you find our podcast? You can find us on Apple, Spotify, and wherever you listen to podcasts. Be sure to subscribe and leave a rating. This helps us a lot. Do you have a question, idea, or topic you'd like us to talk about in a future episode? Go to poweraddetips/ podcast, leave your name and an interesting question. And finally, join us live every Tuesday and Thursday at 7: 30am Central Time on all poweraddetips social media. . Thank you very much everyone and see you next time.

## Thank You

Want to catch us live? Join every Tuesday and Thursday at 7:30 AM Central on YouTube and LinkedIn.

Got a question? Head to [powerbi.tips/empodcast](https://powerbi.tips/empodcast) and submit your topic ideas.

Listen on [Spotify](https://open.spotify.com/show/230fp78XmHHRXTiYICRLVv), [Apple Podcasts](https://podcasts.apple.com/us/podcast/explicit-measures-podcast/id1568944083), or wherever you get your podcasts.
