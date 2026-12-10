---
title: "When Leadership Builds, Part 1 - Ep.583"
date: "2026-11-24"
authors:
  - "Mike Carlo"
  - "Tommy Puglia"
categories:
  - "Podcast"
  - "Power BI"
tags:
  - "Explicit Measures"
  - "Podcast"
  - "Leadership"
  - "AI agents"
  - "Prototyping"
  - "Data governance"
excerpt: "Mike Carlo and Tommy Puglia look at what happens when leaders build working apps and dashboards with AI instead of only describing them. They talk through the handoff to the BI team, where trust breaks if those prototypes stay outside a governed path, and why the team needs a prototype-to-production process."
featuredImage: "./assets/featured.png"
tldr: "When leaders can ship a working app from a prompt, the BI team's job shifts from translating a sketch to catching the prototype. Mike and Tommy cover wireframes, semantic model access, trust, and a path from those experiments into production."
faq:
  - q: "What happens when leadership builds apps with AI?"
    a: "Leaders can describe a working app and an agent will build a first version, which changes the relationship with the BI team. The hosts say the barrier from an idea to something a team can use got very small, and the people who can articulate the flow are in a sweet spot."
  - q: "Should the BI team treat a leader's AI wireframe as a threat?"
    a: "Tommy sees a ChatGPT or Claude wireframe as a chance to build the real report together, including with Power BI desktop bridge. The risk shows up when leadership builds dashboards and never brings them to the data team, because that is when the numbers start to drift."
  - q: "Will business intelligence still land in Power BI reports?"
    a: "Mike is not convinced every business intelligence artifact will land in a report. He is confident the semantic model becomes more important, because agents need a trusted way to read the data, whether the surface is a report, a Claude dashboard, or an app."
  - q: "What is AI prototype to production?"
    a: "Tommy's name for the missing path is AI prototype to production, or AI P2P. People should keep building prototypes, and the BI team needs a way to pull the useful ones into the certified, refreshing workflow instead of leaving them as one-time extracts."
  - q: "Who should set the vision for using AI in BI?"
    a: "Mike says the vision has to come from leadership, and lip service is not enough. Give leaders access to the semantic model or an export, let them build a Claude dashboard, and the governance conversation gets real once they have felt the speed."
related:
  - label: "What is Shadow AI? (Ep.582)"
    url: "/2026/11/20/what-is-shadow-ai-ep-582/"
  - label: "The App Revolution (Ep.578)"
    url: "/2026/11/06/the-app-revolution-ep-578/"
---

Mike Carlo and Tommy Puglia look at what happens when leaders build working apps and dashboards with AI instead of only describing them. They talk through the handoff to the BI team, where trust breaks if those prototypes stay outside a governed path, and why the team needs a prototype-to-production process.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/J-bvp1ZmaTA"
  title="When Leadership Builds Part 1 - Ep. 583"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

## News & Announcements

This is a recorded episode, so the hosts skip the news and go straight to the main topic. They are saving the reporting side, the drift between AI dashboards and current reports, for part two on episode 584.

## Main Discussion

**Topic:** What happens when leadership builds working apps and dashboards with AI, and how the BI team should take the handoff.

This is part one of two. Today is the app and prototype side: leaders can now ship a working version of an idea, and the data team has to decide what to do with it. Episode 584 picks up the drift between those AI dashboards and the reports the organization already trusts.

### The barrier from idea to app got small

Mike's observation is that leaders who can describe a product, the sign-in, and the flow of work no longer need to learn TypeScript or React first. An agent will build a usable first version. He does not think this shows up in every company. It shows up where a leader is willing to try the tools, often on a personal subscription, with their own Excel files.

Tommy frames the career question underneath that. Leadership used to hand over a concept and the BI team did the rest. Now a leader can hand over a working prototype and say "do that." The open question is what the handoff looks like, and whether the team rebuilds exactly what the agent produced.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/GAtMnkZX0jc"
  title="583 - Leadership can now build a full working app"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

### The relationship with leadership gets hotter or colder

Tommy remembers the old data-to-leadership relationship as something the BI team had to market. Mike disagrees that it was disconnected. He says no company runs without some system for decisions, and Power BI and Tableau already moved people off pure Excel. What changed is the medium: a Power BI report, a Claude dashboard, or a Databricks Genie dashboard can do the same job, and tools like Rayfin go past reporting into full apps. In the same way Power BI spread report building, agents are spreading app building.

They also disagree on how hard leaders should push. Mike has seen leaders so convinced that people who will not learn the tools do not stay. Tommy's counter is that the shift changes what people believe they are good at, and a developer who "writes code" can feel threatened when leadership gets the same tools. Mike's practical point is the output gap: if one person finishes in a couple of hours what used to take days, a leader will push the rest of the team toward that pace.

### A wireframe from leadership is the opening

Tommy splits what leaders build into two tracks, and the one the data team can join is the dashboard. A leader exports Excel, asks for a view over time, and sometimes comes back with a wireframe. He has already received ChatGPT and Claude images of report designs, including features Power BI cannot do natively, and used Power BI desktop bridge to get closer to the functionality they asked for than a bar chart would.

The failure mode is the leader who builds and never mentions it. Then the team is not in the conversation, and the numbers start to drift from the reports already in production.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/0oJZ3F4OWLA"
  title="583 - Leaders now send me ChatGPT report wireframes"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

### The semantic model matters more than the report

Mike is not convinced the new artifacts all land back in Power BI reports. He is convinced the semantic model gets more important, because the hard part is giving agents read access to Fabric without handing them the keys to edit it. Tommy wants leaders to build against the model through Fabric's MCP server, with access set by Entra ID. Mike's worry is that the MCP server talks to the XMLA endpoint, so reading and editing sit together, and the person who configures the server is the one turning permissions off. He wants the opposite: an admin decides, per model, which commands are allowed. Rayfin dashboards on semantic models have the same requirement today. XMLA has to be on, and the user needs build access.

On the build itself, Mike walked through a Cursor token export he handed to Claude dashboards. He spent the time on the questions, not on shaping the file in Power Query first. Claude answered each question with a few visuals, and each visual exposed the formula, the table, and how it got there, which is the piece he uses when someone asks whether the agent invented the number.

Speed changes the design loop. A report that took two days can be tried in minutes, so a team can put several designs in front of a user. Mike's caution from his own work is that a wireframe in your head and the same visual on real data often tell different stories.

### Prototypes need a path back to production

Tommy's line is that a prototype, even one connected to a semantic model, cannot be the end of the road. His ideal is to let people build as many as they want, then have an agent notice that a report on that model already exists and offer to file a ticket with the prototype attached. Otherwise the organization collects artifacts with no source of truth, and someone rebuilds last week's answer in Claude again.

Mike agrees on the governance need and is less sure the controls exist inside a Claude team plan. He does not see a switch that lets an admin allow one feature and block Claude dashboards for a user. He maps it to Power BI self-service: some reports stay personal, and the ones the enterprise stands behind go through certification. Agents raise the stakes because the artifact is no longer a read-only report. It can be a two-way app.

Tommy's sharper version is about leadership specifically. He does not mind prototypes. He minds executives sharing them with a team before there is a path back to the number the organization calls true. When a Claude dashboard, a Fabric app, and a Power BI report disagree, the leader will defend the one they built. Mike adds that some business questions are fuzzy and some are consistent, but the trust problem is the same one Power BI already had: documentation, a path from standard to certified, and a team that will fix the upstream data when it is wrong. AI speeds up creation and does not, by itself, speed up testing.

A one-time CSV and a one-time dashboard can still be the right starting point. It is a poor production system if it never refreshes.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/7lNZjzN7XBM"
  title="583 - Call it AI P2P: prototype to production"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowfullscreen
></iframe>

### Where the agent helps, and who has to care

Tommy names the missing process AI prototype to production, AI P2P: take the experiments people are already running and put the useful ones on a track that scales with the data the team already trusts. He wants that conversation to start now, not after the conflict.

Mike closes with the places he is actually applying agents. They already write measure descriptions and format formulas across a model. They can draft report pages from PBIR and Fabric skills, though he found that less creative than Claude dashboards. They can build a custom visual when Power BI desktop cannot do what the user asked for, and he wants that PBIVIZ path to feel as integrated as building a Rayfin app. Past that, a team can skip the report and build the dashboard or the interactive app directly.

The choice he cannot make yet is the decision tree: custom visual on a certified report, or the full experience in Rayfin, and how either one gets maintained and certified. Leaders are hitting the same "this is powerful" moment. Mike's answer to who owns the vision is leadership, not the BI team alone. Lip service does not do it. Give leaders the semantic model, or let them export and build a Claude dashboard, and talk about governance after they have seen the speed. Tommy's read is that the patterns are finally visible enough to stand on, as long as the rollout uses the trust model the organization already has.

## Looking Forward

Ask leadership what they have already built with AI, then give the useful prototypes a path into the certified workflow before those artifacts become a second source of truth.

## Episode Transcript

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=25s" target="_blank">0:25</a> hello and welcome back to the Explicit Measures podcast with Tommy and Mike. Good morning, Tommy. How you doing? Good morning, Mike. I am doing excellent. Good to hear it. Today is a recorded episode, so we're going to get right into our main topic. We're not going to have any news or news items because who knows what's happening at the time of this release. The Internet could be changing all kinds of things. AI could be fundamentally shifting what our jobs are. Seems like it happens literally be happening as we

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=56s" target="_blank">0:56</a> talk and we're just not there for it. We're there, but we're not there for here. So we're gonna just jump right into the main topic today. This topic is going to be a little bit interesting. I think we're going to like explore a little bit what happens when leadership gets hands on AI. What happens when a leadership team starts building their own things with AI systems? What are the implications of that? And have we, have Tommy and I seen this starting to occur or what is happening when AI gets introduced at the leadership level? I think this

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=87s" target="_blank">1:27</a> is actually a interesting trend that I, I believe we're starting to see and maybe more of this will continue to appear happening at the leadership levels of companies. Okay, any other notes here, Tommy, you want to discuss? No. Yeah, so let's build. So yeah, let's bring it in, Mike, because we're actually going to do a two part series on this. And I think, Mike, we've been flying by the seat of our pants with a lot of just where Fabric gone, but also the agentic tooling side of things. And just.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=117s" target="_blank">1:57</a> And part of it is also just trying to keep up. I feel like right now we're beginning to see some common trends, some the rhythm of how organizations are beginning to adopt, whether it's informally AI, not necessarily in a formal way. And one of the biggest, bigger ways has been this idea of leadership, understanding that AI obviously exists too and how are they building or using it, both with and without the BI team, both

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=149s" target="_blank">2:29</a> with and without the development team. And we're going to do this two part series on talking about AI leadership, building prototypes and then handing it off to BI. And then on our next episode, 584, we're going to talk about the drift between AI cloud dashboards and what leadership is capable to them. And how does that work with current reporting needs. But today we're talking about leadership can now build apps, both artifacts, if they have their hands on raythin, if they know what

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=179s" target="_blank">2:59</a> it is, but most, most agentic tooling right now, like, and not even your BS code or cursor. Mike Claude chatgpt, you say, you know what I would love to see? I would love to see something to do X, Y and Z. And it's going to build a full working app. And what do you think leadership's going to do with that? Right? Are they going to hand that off to bi? Are they going to use it for themselves or with their team? And we're at this rapid pace of prototyping that can help the BI team out. This is completely new

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=209s" target="_blank">3:29</a> on how anything has worked between leadership and BI in the past. Because right now we're in this space where BI and leadership can work, where not only can leadership say this conceptual idea what they want, like we need something that does something like this and BIS to handle everything else. Leadership could literally build the prototype and just say do that. And I think this is a very odd design where we have to think about our careers and our teams and our relationship with leadership

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=239s" target="_blank">3:59</a> on how best that works. Are we going to just build exactly what they said in AI with this astonishing rate that we can build? What does handoff even look like? Or that relationship between leadership and the data team? So that's how I want to frame our conversation for the next two episodes. Sure. Yeah, let's. Let's talk about. So a couple observations I'm seeing already in organizations, right? There's a couple stances that I think that are happening right now. I believe leadership is in most organizations, leadership

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=272s" target="_blank">4:32</a> is acknowledging that AI is here to stay. And it depends on the leadership's experience on how quickly this stuff starts getting rolled out across the organization. I think, for example, I would imagine most leadership individuals are at least toying with or playing with a cloud code subscription, have had that for a little bit, trying to build something with it. And in general, I think the idea here or concept

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=304s" target="_blank">5:04</a> that I'm wrapping my head around is if you have a good idea on what delivers value or a product or an app, the barrier from your idea in your head to get into something that is a real product or something that is usable for your team or software that can be leveraging your team, that barrier got very small. The individuals in your company that can articulate a solution has, has,, preference around how this app

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=335s" target="_blank">5:35</a> should look, what it should do how people sign in. What's the experience, what's the flow of work look like? People who are able to articulate that well and get an agent to build it. You're in a sweet spot right now. No longer are you needing to, like, learn all the typescript and React and, , Rust, whatever language that you think you need to build it on. You could just show up and describe what solution needs to be developed. And with the AI's help, you can get a lot of

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=366s" target="_blank">6:06</a> this already built out of the box. I'm not gonna be perfect. There is a maintenance aspect to this as well. But I look at this going, there's already like, this is pretty easy to get going. And so I think this middle tier to leadership level building real things going to be like, is going to change how we think about companies and the structure of companies. And this is not going to be at every organization. Right. This is so dependent on, honestly, the personality and the,, how much a certain individual

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=399s" target="_blank">6:39</a> that happens to be in leadership is willing to test out things themselves with AI right now. So, because I'm seeing organizations right now where they're still like, I guess we'll use AI, use your own subscriptions. And I'm seeing more of the situations, at least we're talking about today, where the leadership team, or individuals, rather not. Again, this is, we're talking informal adoption here. They are using it, they're grabbing their own Excel files, they're building the application that does exactly what they want. They're much

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=431s" target="_blank">7:11</a> more technologically or AI friendly or savvy. And those are the situations where I think that can fundamentally shift the relation, both the relationship of BI in the organization, but also the relationship between BI and data and the leadership team. Because I want to back up just briefly here. When you think about that relationship between leadership and BI and data in the past, right. It Ossie, I would say in

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=461s" target="_blank">7:41</a> most situations it was an, it was an acquaintance type of relationship, unless you tried. It took both BI and data to prove themselves and most organizations. What I've seen is if you wanted to show the value of what your team did and what BI did, it was a effort, it was a marketing effort. Right. It was like a doing a midterm campaign to prove the value of what the data team does. It's not just we're IT and we funnel data to your nice reports.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=491s" target="_blank">8:11</a> There's a lot of work that goes in, not just as an IT point of view, but also from the culture and making sure we look at the right numbers. And that was the most organizations saw data were. Unless you're the cto, the relationship between data and leadership was, I don't want to say foreign, but it wasn't an intimate relationship. Would you agree or disagree with that? I would very much disagree with this statement. Okay. I don't think, I don't think it's so disparate as you're making it sound so disconnected. I don't

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=522s" target="_blank">8:42</a> think it's disconnected at all. I think there's a very tight coupling between data and getting things out. Now how, how are things being built? Who is responsible for those things? I think those have greatly changed. I think when

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=535s" target="_blank">8:55</a> you introduce Power BI and you have yet another tool to bring into the mix for individuals, I think that was a bit more of a risk for organizations. Right., bringing in Power BI. Well, we already have Excel, we already have systems that let you extract data out, but there's a whole bunch of background systems, processes that were developed by the business in order to get the data they needed to make decisions right in. No company will be successful without some data decision making system. Doesn't matter what it

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=565s" target="_blank">9:25</a> is. Right. And so I think what you were seeing here is you were seeing Power BI and Tableau, the visualization tools of the world really rock that and move people away from what traditionally was just pure Excel. And I still think there's a lot of Excel people out there. Not saying there's anything less, but what we're seeing right now is I think the, if you look at the business intelligence space, it hasn't changed. We still need information to make good decisions about our businesses to move forward. The ability for

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=597s" target="_blank">9:57</a> you to do this in a Power BI report versus a Claude dashboard versus a GENIE dashboard from databricks, that's changing. So I think, I think to me the, the observation here is the changes are occurring, we're getting new medium to do the same stuff. What's becoming more capable to me and if I think about like Rayfin, not only are these tools just reporting out like business intelligence would typically

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=627s" target="_blank">10:27</a> have done, instead of Power BI, we're now having full application level development experiences. And again, I'm going to keep leaning on this idea. I think that we're at a place where in the same way PowerBI. tips democratized reports, AI and agents are democratizing app building. And so we're just going to get a lot of apps created here in a very short amount of time that people are going to want to build and create and add value with and I think where to me, I can

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=657s" target="_blank">10:57</a> see two stories with leadership, right? One story of leadership is we need AI. I've experienced it, I've worked on some things with it, and they become an advocate for that AI in their organization. And I've seen some, not maniacal, but very fervent, very intense focus on AI so much so that if the team members beneath that leadership don't get on board, they likely don't have an additional position at

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=687s" target="_blank">11:27</a> the company moving forward. Right. It's, it's, it's that drastic of an effect of like we're doing AI. I need everyone to learn this one. It's all a progression. And again, as an individual who's rolled out AI in his own company, sure, it's not that people resist it, it's just, it changes fundamentally, like what they're capable of or what they know how to do. And for some people, that really rocks their world because their perception of self Ossie a developer, I write code, and all of a sudden you're now giving,,

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=718s" target="_blank">11:58</a> middle management or,, leadership level or other team members this really rich tool. And all of a sudden it's challenging, like who these individuals thought they were. And I think that's, I think that's slightly scary to people. What I, what I feel like I observed in my own company is the more I invested in helping my team educate, helping them use the tools,, sending them articles, encouraging them to like, continue to learn and,

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=748s" target="_blank">12:28</a> and get better at what they're doing, at some point people start saying, they start forming a new image of themselves and how they would work with AI in this new world. And I, I do think there's a learning curve here. So you, first, you say, I'm hot and cold. If you don't get an AI, you're gone thing. That is my friend, the pedal is hot or cold on that one. But I, but I think there's a point here because you're right. But that's, yeah, that is like there, there are

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=778s" target="_blank">12:58</a> certain, like, just let's, let's just think for just a second here on this one, right? If you have team members on your team that are doing 10x20x the amount of work they used to be doing in things they've never touched before, like building applications, writing react apps, building,, if Tommy, if I can give a task to Tommy and he has it done in an hour or two in a day, that other team members without AI would have taken a week, a week and a Half to do, or let's call it two days, even something less drastic. As

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=809s" target="_blank">13:29</a> a leader, I'm going to push everyone to operate more like the AI driven agent, developer individual. Right? I. Yeah, because you're right though. Because it does. That's why I think it's so polarizing. So, yes. And I think the BI team has a great opportunity here. When you find a leadership, start building. Because think about, there are two types of things leadership generally and again generally would be building in one of their own subscriptions where data has the opportunity to be intimately involved. The first

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=840s" target="_blank">14:00</a> one is obvious, a dashboard, right? They're going to export Excel files. They're going to say I want to see this over this time. And hopefully you have the relationship with your leadership where they're going to say, hey, I just took an Excel file and it built this wireframe or this prototype. Can we replicate this? To me, that's a great opportunity. That's data output, right? That's the consumption of data where one we are set up. This is what we do, right. We've dreamt of the day that we had wireframes and I don't

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=871s" target="_blank">14:31</a> think anyone should be even be threatened by leadership being in that position where the workflow with leadership is not. I'm gonna give you a,, bird's eye view of what I want and you have to translate that into a visualization which is our jobs where now we can not only just have them draw out, but Mike, I've had some situations now where some of my clients, their, their leadership team has given me like

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=902s" target="_blank">15:02</a> images that is clearly was generated by ChatGPT or Claude of a wireframe or design of a report and that there are features in there that did not look like Power BI can do. And they're like, obviously I don't think you can do all this because, you know, some of this is crazy. But there's a,, there's a. This is the idea of what we're looking for because they went through the refinement process this, they went through the prompting to be able to have that conversation. And not

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=932s" target="_blank">15:32</a> only were we able to build it, but giving those screenshots. It's weird where we're going now, by the way, just in the world that we're living, the features and the functionality that the what they gave to me using Power BI desktop Bridge, this is doing a lot more than Bar Charge was able to really not just replicate it, but give them all the functionality that also Power BI provides and that sets us

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=963s" target="_blank">16:03</a> up for a lot of success. The problem is if we don't have the relationship with leadership in the first place, and I think if you don't have conversations right now with your leadership team saying, are you using AI right now? Are you prototyping with it? If not, we can really work together. My problem, Mike, or my concern is not that relationship, is the lack thereof. Because once you get to the point where leadership is

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=993s" target="_blank">16:33</a> starting to build these dashboards, but they're not coming to talk to you about it. Right. To say, can we actually have this in Power BI, that's when things begin to drift. Because you're right, it's either hot or cold. We're either having this intimate relationship now where they're feeding us wireframes on everything they've been able to generate with AI themselves to put conceptually into something tangible and then we're building off of that, or we're getting to this point, we're beginning to drift. So my question

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1023s" target="_blank">17:03</a> for you is, would you agree with this where this is a great opportunity for the data team with leadership? What's the workflow look like in that from the data consumption point of view? I don't know if I'm, I, I don't think you were trying to say this, but I think it came off that way, which was leadership. Leadership is going to build things, reports, dashboards, things that they're creating inside other tools. Right. Agent related

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1054s" target="_blank">17:34</a> tools. Yeah. And you made this comment around like, well,, if they, they're going to build things and then it's going to distill down into Harvey reports. I'm not super convinced all of our business intelligence will land in reports moving forward. What I do think

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1074s" target="_blank">17:54</a> I'm very confident on, as I'm very pro or confident on the semantic model is going to become more important. How we access our data is going to become more important. And I think one of the areas that I feel is maybe it's getting stronger. It's not quite where I think I would want it to be. How do I give agents read only access to PowerBI. tips or Fabric artifacts? What does that look like? Right. So even a

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1104s" target="_blank">18:24</a> little bit more fundamental here, Tommy. Right. I think leadership cares about security. I think leadership cares about delivering results quickly. Right. And I think most organizations would rather have multiple business intelligence artifacts, let's call that business intelligence items that they can decide upon and decide which one is the right one to move with.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1134s" target="_blank">18:54</a> Right. When, when we, how do I say this? When we bring down the price or the time take it takes to deliver some business intelligence asset. Right. If a report took me two days to build, and now I can build one in five minutes, or I can experiment with things in two or three minutes, or I can build one in an hour or two. The speed in which I can iterate through designs or have multiple designs sitting in front of me to get. What is your preference here?,

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1164s" target="_blank">19:24</a> here's some questions. And one of the things I found I was doing, Tommy, when I didn't understand where I thought I understand the day that was coming to me. Again, this is my experience around with, like, throwing things at an AI and say, just go build this. Right. I was able to spend a bit more time changing my process. In the past, I would do a lot of building. Like, okay, when I get a export of something, I would initially take that export and immediately go to, like, power query. Start shaping data, building out some information, and then start thinking, okay, what measures or calculations

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1195s" target="_blank">19:55</a> would I think I would want on top of this? There's a lot of assumptions I'm making before I even put any pen to paper. Sure. And design what I think is there. I've also found the opposite challenge, which is if I step into building reports right away, I could wireframe them and I might have a picture in my mind of what the data would look like. But then when I put real data on that visual, it's totally different just because the data shows a

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1226s" target="_blank">20:26</a> different story than my mind was thinking as I was picking up that bar chart or bringing the data together. So I think this agentic world now allows us to rapidly prototype or get out many designs in front of our users or consumers of data and let them have a preference. Yeah, what works. And so I'll go back to my experience. I gave it an Excel file, a CSV file of some information. I said, here's the kind

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1257s" target="_blank">20:57</a> of insights I'm looking for. So I spent more time asking questions around. I would like to answer this, this and this., how many to. Is it? My. My data set that I was playing with was I extra extracted a week's worth of token usage on my company. We're using Cursor right now. So Cursor has a dashboard. The dashboard's okay. Doesn't give me everything I think I need. So I export the Excel file and then ask the agent, okay, who's. Who's using the most tokens? What time of day are the most tokens being used on?, just

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1289s" target="_blank">21:29</a> General questions around what I think is present, presented inside the data and just said go figure it out. And the agent did a really good job. This was using CLAUDE dashboards, which I thought was. I was testing it out and it did a really good job. It said here's the questions you asked. You asked this question and here's two or three visuals that potentially answer that question. Here's another question. Here's two or three visuals that answered that question just represented it in different ways. I was really appreciative of the fact that it was highlighting my question and then giving

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1320s" target="_blank">22:00</a> real results and data results to show you the answer. The other thing I found very fascinating here was a lot of times people will say well how do I trust it? How do I know the AI didn't just make up something? It didn't just fabricate some formula and tell me what I wanted to hear as opposed to answering my actual question. Well, in the CLAUDE design every single visual you could click on them and it gave you a formula of how it was built. How did it get to the data table? Sure. Here's the formula it was

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1350s" target="_blank">22:30</a> written in. I think it was JavaScript. Here's the functions it was writing. Here is a data table that represents that data. Again it was almost like building its own justification to like this is what I analyzed in the the file and here's how I got to this answer. So I'll just pause right there. What are your reaction to this one? So my, my first thought is that first, the first half of what you said I love, I agree with, I've seen myself but I think Mike, I have a concern when it

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1380s" target="_blank">23:00</a> comes to this, the cloud dashboard, the self service side because one that where are you getting your data from? There's a potential here, a great potential, a great opportunity here for self service to live actually in the agent and not necessarily in Power BI because if the whole heartbeat of Microsoft Fabric is still the semantic model. Well could there be a potential if we have the right access and

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1412s" target="_blank">23:32</a> the Fabric MCP server set up to say leadership anytime you want to build. obviously there's Copilot too, we know that but we're also see let's be clear too. Microsoft is becoming agent agnostic when it comes to their access. So a little bit yes. Yeah, yeah but we're seeing this with all the agent developer tools and the ability that I can connect to a semantic model anywhere right at this point. So even argue, I would even argue the server

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1442s" target="_blank">24:02</a> access. Yes but the MCP server access is more about editing the model. When you go to MCP level access, you're actually able to edit the model. You're able to, you're able to. But you all. It also has consumption read abilities and you can, based on the Microsoft Entre id, choose what level of access that person has. Yes. But I think you do need build regardless. So I would love to see a point because I know you have the build XMLA input. Yeah. You. Yeah. The MCP server from my understanding runs directly against XMLA endpoint and you're, you're

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1474s" target="_blank">24:34</a> editing while you're consuming. So. Right. I think from, from that regard, Rayfin. Yep. So they were building dashboards for Rayfin and it was semantic models, but they needed the, the XMLA endpoint to be turned on and they needed to build access in that. Correct. So, so, and that's just. I think there's, there's some. Again, this is where I'm like, some things are accessible in Fabric with agents and some things are not. And so it's a little bit unclear. I, I will, I will commend Microsoft. There's a lot more of the MCP

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1505s" target="_blank">25:05</a> stuff that's appearing. You can, if you set your MCP server up correctly, you can specify inside the MCP server the types of actions or the things you want it to be able to do. So again, it's more on the user side. It's less on like the. It feels like it's on the wrong side of the fence. Right. Meaning I have an MCP server. I can set up my MCP server to not edit anything, just go get data using the MCP server. No manipulations. But in that situation, I'm the user and therefore

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1537s" target="_blank">25:37</a> I'm turning off like the permission of like to. So it feels wrong that I'm setting the permissions. It almost feels like the other way around. Like I want the semantic model to be exposed to MCP servers and then as an admin or an admin member of the workspace, I can specify. Okay, for this model, I'm allowing these types of commands on top of this model. So it's almost like an enhanced build permission is what I need. I agree we're on the same page. We need that. But let me go

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1567s" target="_blank">26:07</a> back to your point because I have a dream Mike. I have an ideal pathway here because that prototype, as cool and amazing as it is from a data governance point of view, cannot be the end of the road. It can't be the end of the road for leadership to go even if they have the ability to connect to a semantic model and we have the right permissions. And just before, before you comment here, this is my ideal dream of the workflow. Build your prototypes. Build as many as you want. But I want to, I want to set up a

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1599s" target="_blank">26:39</a> connection to my ticketing system, be it an API that we've installed a skill on every team to say, you built that prototype. We're

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1606s" target="_blank">26:46</a> already working on a report like that. The agent says, just so, we have a report using this model. Do you want to submit a ticket with that prototype sent over? Use that prototype to enhance the BI teams building already. Because again, we are already established, I hopefully have established already that prototyping in these agents is an incredibly powerful way to build your relationship, but also build the right things with your leadership and with your clients or with your teams. But if everyone's

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1638s" target="_blank">27:18</a> building all these prototypes, Mike, and they're just going, what's going to happen now we all have these random artifacts that are being shared and I don't care whether without my permission or not, but what's the source of truth? And you're going to run into this eventually be someone, go just create that back in cloud again. What you did for this week and all of a sudden the way people are accessing, consuming and communicating with data is coming through this back end road. What I want is build your prototypes. Build as many as you want to your heart's desire, but

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1668s" target="_blank">27:48</a> allow an avenue that, that can easily be sent to our ticketing system. So you want that, you're building that. Okay, we're gonna go, we're gonna put this part of our governance in our certified, in our promoted track so everyone can see this, what you're looking at. And that is verifiable because it, it can't be the end of the road with a prototype. What, and what's your take on that? I believe, I think you're part of the way there. Cool. I, I don't, I don't

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1698s" target="_blank">28:18</a> think I agree 100 with like, if you open up the door and Claude's gonna start showing up to do things, I don't know how easy it will. So for example, when you give out Claude subscriptions to individuals, I'm not quite confident I understand all the security controls that would be there. Right. Tommy, If I roll a CLAUDE at subscri out to my team as a team member, do I get the ability inside that CLAUDE team interface to turn on or turn off

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1729s" target="_blank">28:49</a> various features inside Claude? Right. Let's Say for example, I want to roll it out. Here you go. Everyone, everyone gets a, A Claude in phrase or hey, everyone here, everyone's getting a Grobot. Whatever. The thing is, do we are, do we have the ability as a, as a team or an enterprise to turn off specific features for, for individual users inside that CLAUDE subscription? And my understanding right now is at the team level, there's not a ton of controls around. Okay. Tommy, I want

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1759s" target="_blank">29:19</a> to allow you to use Dispatch. You can use that on your devices, but you can't use Claude dashboards. Right. I'm not aware of a feature that does that and maybe something that allows you to do this, but I'm not aware of it. So I think what you're speaking to, Tommy, is the increased need for governance. What is real data? Yeah. When, when do we allow things to go from a prototype? And this is, and this is

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1789s" target="_blank">29:49</a> the same, this is the same pattern that's happening inside Power BI today currently. Right. We have lots of people making many reports, many paginated reports. All of those things already have designs and people have thought about them and they build those things. When we think about self service, there's a certain amount of reports that you're just letting people create on their own. And then as we go further at the organization, towards the enterprise level, these are like the sanctioned reports. We're certifying things, we're

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1820s" target="_blank">30:20</a> doing more. There's more intentional process around building those artifacts in a way that lets the organization leverage them. And so I think, I think from that perspective, all the agents are doing is it's opening up the ability for us to create more and more complicated interactions with our data. It's not just a read only outer effect anymore. That's a part of your report. It's a bi directional system. It's

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1850s" target="_blank">30:50</a> solving potential real business problems. So I think more than ever we're going to need to have clear roles. Okay, if you publish a cloud dashboard, who's the, who's the owner of it? Where does it go? Is there a list of this when you need some support for it? What does that look like? Are we going to allow anything from Claude to be more than just an individual contributor item? Do, do we have policy around moving those prototypes, dashboards that have been developed with an

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1882s" target="_blank">31:22</a> agent? Do we move them through our vetting process? What does our vetting process look like to make sure this looks right? This has to be considered. And I think that's the point. I don't, I care if people are building prototypes. And I will honestly Actively encourage it. But to me, it's not something I want to be passive about. That's the difference. Right? I don't care if you're building them, but I do care that making sure that if you are actually now beginning to use these and communicate and distribute these artifacts with

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1914s" target="_blank">31:54</a> your team, especially if you're in leadership, especially if you're from the executive team and you're beginning to share these artifacts, I guarantee you it's just like a time bomb waiting to go off until there's enough drift there and either lack of care about the report, reports that were currently out there in the actual ecosystem, or when there's a conflict arises between two numbers, be it from Power BI, a Fabric app, or whatever that leadership has built

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1945s" target="_blank">32:25</a> and who's right at that point, we're going to lose that trust that we have. So to your point, I care as much because I care that there is still the path to source of truth till the truth, the what we're going to consider true. There has to be the path there. But. You say true and I think it's a little bit., in business intelligence, it's a little bit. There's

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=1977s" target="_blank">32:57</a> some things that are be that are able to be very consistent. Right. I think there's other areas in your business that are much more less defined, fuzzy, more difficult to, to articulate into like a solid truth. And so I think,, if, if leadership says this is what the number is and they've been doing their own analysis on something. Don't say it, don't finish that sentence. Leadership's gonna, Leadership's gonna push for their answer to be the right thing. Like that's what they're trusting.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2008s" target="_blank">33:28</a> Right. Because they built it. Right. So this all turns into like a trust problem, I think. Yeah, right. If you were to imagine, Mike, in your mind, imagine a diagram where you had source of Power BI on top and then all the things that affect that source of truth. We had Excel files, we had the Google Analytics, whatever source system that, a CRM system that they logged into, random things that someone built for them. All those little things that distract from Power BI or what our source of truth was, those things.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2040s" target="_blank">34:00</a> And I would put Claude or whatever this, these,, AI dashboards as just another one of those elements that potentially could be in conflict with what data governance is supposed to do. I'm not saying those things are inherently bad. They don't have just,, they're amoral. But again, to your point, someone in leadership will eventually go, well, this is what I've been using so this, they can influence what is true. And that's when data governance fails. Mike, you, this. I'm

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2071s" target="_blank">34:31</a> not telling you anything new here. You're. And you, because you said it, eventually they're going to push for what they think is true. And that flies in the face of everything that we've been doing for 10 years. So give me a path for these dashboards or it doesn't even have to be dashboards. The analytics that These Claude or ChatGpts or Copilot are doing, give me a path so I can complete the cycle. I can put this in our normal workflow because we're in a

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2103s" target="_blank">35:03</a> unique situation. And I want to talk about this in our second part of this on Thursday about us having Fabric have really the keys of the kingdom for organizations with data and from app development to dashboards. But before we go there, Mike, I think that we're just in a very unique opportunity here where leadership is going to have this, this has to be a conversation now if to be just if you have a relationship

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2133s" target="_blank">35:33</a> with your leadership team to go, hey, using AI, most people are going to say yes. Like just so, if you're building dashboards, there's a great opportunity for us to

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2142s" target="_blank">35:42</a> rapidly build for you off the prototypes that you're doing. You're not saying don't build prototypes because you're going to break data governance. Obviously you don't say that, but begin to introduce the concept of hey, what you're doing here not only does not go in conflict of the BI team that you have, it's going to help everyone out, it's going to enhance all everyone's job here. But I think having that conversation now rather than later is where I think there's an opportunity here. I think

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2173s" target="_blank">36:13</a> it's going to be this is going to accelerate the need for leadership to continually define what is acceptable uses for data. I think this is going to, I think having agents show up and be used to build things, especially with leadership involved, I think this is define data ownership, data stewardship. Right. How do we have quality checks? And again, I think as you were saying things, Tommy, something popped

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2203s" target="_blank">36:43</a> in my mind which was probably not a contrary thought, but like just another a word of note here, maybe a word of caution already today. Your organization is already pushing out reports and dashboards today. And currently people, people are building things and they're sharing stuff. Before the introduction of AI this Existed. This problem existed before AI. There's also this issue of Tommy, how can I know and trust what you made? Do you have the proper documentation?

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2234s" target="_blank">37:14</a> Do we have a process in place that makes Tommy's report go from standard to certified? How do we package up the report? What's the distribution of the report look like? All these things matter and they came along the ride because we had Power BI and it's grown up and we now have these controls and we have organizational apps. We have apps, we have all these different methods that we've decided OneLake, okay, our business has defined a path to get from I'm having a discussion with a business unit to I'm

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2265s" target="_blank">37:45</a> now giving out reports and information so people can make decisions on things. Right. That trust path has to exist. Yeah, all, all the AI is doing is accelerating the creation side without necessarily bolstering or supporting more of the testing and the operational and the can we trust these numbers Side of things. So we're creating like never before. We're building faster than we ever have. And so I, I liken

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2296s" target="_blank">38:16</a> this parallel to what I see in software development and this is very relevant also to Rafen Tommy. I've sat down and I've been building games like crazy with agents and they're elaborate but until I'm in them and actually using them and testing them, I don't know if it's going to work the way I expect. And the same thing is accountable for like reports, same concept. You can have a ton of reports and those reports, if they're not vetted and tested and go through the

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2327s" target="_blank">38:47</a> process, we are unable to put our sign of approval and say this is approved, we've done the homework on it, ship it, it's useful, we're going to stand behind it. By the way, when there's a problem, we can come back to Tommy and I,, the BI team and we'll, we'll help resolve it, we'll get answers for you and oh yeah, there's some data issues. We'll help you fix that upstream. Right. All of this needs to exist. Agents are just going to make that even worse because there's going to be many more prototypes, much more things to deliver.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2360s" target="_blank">39:20</a> And how are we automating not only the creation of things, but how are we also automating and handling the testing, the validation and the confirmation of this stuff. So I really do feel like there is a very strong story here around who do we trust to build and create things. What does that deployment path look like from Tommy And Mike's idea, I'm just taking a CSV file, I'm asking some questions of it. I'm making a report to your point, Tommy. My report is now complete but it was a one time extract

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2390s" target="_blank">39:50</a> and it was a one time report and it has one effort. It's not constantly refreshing. The thing's not interactive. I could add that to it. I could spend more time in tokens to build that portion of the report. But is it really worth it or is this just more of a starting point to get some creative juices out to say, okay, here's what I want to build. I'll kick it back to you, Tommy. I have one more point around where we use AI to build things. We've been talking a lot about Claude Dashboards and Rayfin, but I think there's

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2422s" target="_blank">40:22</a> actually some other opportunities where we can leverage AI as well. So the last thing that I'll say because like I said, I want to spend the next episode really very much on the concept of where do you need opportunity because the data team now can build apps and really what that allows our relationship with leadership. But I want to end at least from my point Mike on this idea of I'm going to create a new concept and we're going to call it AI P2P AI prototype to production and making sure that

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2452s" target="_blank">40:52</a> we have a path and that's going to be part of the data governance track for me. So maybe there's a better name there. I'm open to suggestions here, but again I think that has. I know, I know this is going to be such an important aspect of. I think any good BI team with a healthy relationship with their leadership and honestly the organization as a whole is going to have this concept of AI P2P AI prototype to production. How do we use the prototypes

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2483s" target="_blank">41:23</a> and the random things people are building to try to get and understand their data and put that into a track that is scalable with the existing data that we have. So, and I think we are just at an early stage of this, but I think those conversations can happen starting now. I think this is also going to be. I want to. Okay, so I'm going to close on this thought, Tommy, as I think about where we are able to apply AI. I'm trying to

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2514s" target="_blank">41:54</a> write a couple notes here just so I don't lose my thought here. So, where can we apply the AI to do the things? So right now I'm finding a lot of value in using AI to help me understand semantic models and build and shape semantic Models right now, Currently already, right? Yeah, but that's. That is a supplemental AI space that's helping me shape and manipulate an existing trusted source to enhance it, to add more

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2544s" target="_blank">42:24</a> things to it. Hey, go through this whole model, write out descriptions for everything. Hey, go through this model and add. For every single measure we have, go ahead and add the formula in the measure and then format it like this, right? So I can give the agent very specific rules to follow. And agentically, it'll go through the model and build out a bunch of things, which is awesome. I absolutely love it. Okay, then, then there is using AI agents. So now we've done the model shaping with the AI agent. Moving forward, we can now start doing report building with AI agents. I just did some workshops recently

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2576s" target="_blank">42:56</a> and I was building report pages using pbir, using skills for Fabric, giving that to my agent. And then my agent was able to show up and say, okay, I now understand what you want to build. I can now help you prototype multiple visuals with multiple measures and multiple things. I could even start asking, I was even testing out, asking some of those generic questions. Hey, agent, I want to know this, this and this about some data. The agent is able to figure it out and give me some, okay, here's

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2606s" target="_blank">43:26</a> some visuals. I think that might work well now, it wasn't as good or as creative as when I was using Claude Dashboards, but it was giving me like some variety in some visuals. It was something. So I think using AI to build reports is also a thing. I think I'm seeing some things. This is one I have not personally done in. J. Park is doing a lot of good work around building custom visuals inside Power BI.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2636s" target="_blank">43:56</a> So one of the things that we like about Power BI, right, because there's already a lot of really good opinionated visuals already inside Power BI reports, right? We've got KPI cards, we've got page navigation. There's a lot of really good fundamental elements that already exist. What happens when that business user comes to you and says, hey, I want a visual that looks like this? And you're like, well, that's not natively supported by Power BI. It's got to love that., Tommy, we've had a long standing issue with what happens when

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2669s" target="_blank">44:29</a> people ask for things that Power BI desktop just can't do. I think there's an answer now. I think the answer now is use

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2677s" target="_blank">44:37</a> an AI agent and go build a custom visual. And so some of the stuff that NJ park is building and developing are like, these are pretty impressive visuals, multi, layered Visualizations, it's animating, moving data points around. As you click on things, you can really take a concept, an idea and really turn it into something that's really useful for that report. And because the AI can build the custom visual for you, it can read all the specs, it knows how to use it, it knows

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2708s" target="_blank">45:08</a> how to develop the app. You can get a PBI VIS file that you now load to the report and use it. Well, I think Microsoft should spend more time in making that PBI VIS experience integrated in the actual report. Right. How neat would it be for like, I know we're talking about building Rafin inside Power BI desktop. Well, why, why are we not bringing the same level of capability to building custom visuals for your report? I think we're getting there. I, I don't think

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2738s" target="_blank">45:38</a> we're far off. No. And again, I'm just trying to like, understand, like how does this fit? Right. So there's another layer of AI which is now custom visuals. And then if you went full tilt on this and said, okay, look, we're not even going to use Power BI anymore, we're going to use, you know, genie, we're going to use Claude and build out full on,, Claude dashboards. Right. Things, things that are actually on top of real data. So I think we could look at this and there's many different places now where we can apply AI. And I feel like AI is becoming a Swiss army knife. It's a, it can do anything. It

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2770s" target="_blank">46:10</a> can help you manipulate the semantic model, it can help you manipulate and build reports, it now helps you build custom visuals and then you can full up just build your own dashboards or full interactive apps with Rayfin. So I think there's now more options than ever for us to build data solutions. And I think this, this is where we're going to have a hard time. Which, which, how do I choose between building a custom visual for report and building the full report with Rafen?

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2800s" target="_blank">46:40</a> Right. What's, what's the decision tree look like? How do I want to maintain this? How do we certify this? And I think this is where I believe leadership is starting to explore AI. And therefore the leadership is getting this aha moment. Oh, this is powerful. We probably really should be doing this. This is something we really should be working on. And so I think leadership is getting wind of like this new world that we're getting into.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2831s" target="_blank">47:11</a> And so proactive leaders are leaders that are doing engaging exercises with their teams. I think they're really trying to unpack, like what does this actually mean, how would this affect our business? Can I ask you the last question? I'll ask you and we'll, we'll close out. Is the onus on BI or leadership to do them? To do what? To really the vision that you had there? I, I think, yeah. I think that again, with many things

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2861s" target="_blank">47:41</a> like we talked about with the. Either the sponsorship for your BI or Center of Excellence. Right. I think the vision for what this needs to look like needs to come from leadership. Okay. Okay. I don't think we're going to get nearly. I think if you have leadership that says, and I think if leadership only pays in lip service, hey, we need to use AI to build stuff. If they only do this in lip service and don't actually get in and actually start using the product and the tools, I think you see an increased passion for leadership to get engaged

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2892s" target="_blank">48:12</a> when they start finding value of what they build with data sets. Right. Give access to leadership to the semantic model. Give access to leadership to let the leadership extract an Excel file and go and, and have them go build a dashboard with Claude. I think once they see how quickly and how useful that that pattern is, then we can have real conversations around, okay, this is useful. How do we govern it and roll it out. Yeah, that. And that's the question that should come next. I love it, dude. Mike, thank you

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2923s" target="_blank">48:43</a> for a great conversation today. I am so excited to get our next part here. But , I think hopefully now we're getting to a point where we're being to. Things are beginning to settle. Not saying they're going slower, but we're beginning to get some common ground, some solid footing beneath us on what AI is supposed to do. So this. Patterns are starting. Patterns are starting to emerge. Right. And this is, this is when things are so new and technology is so shifting what we do day to day, there's. It's very hard to see a pattern in the noise.

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2953s" target="_blank">49:13</a> Yes. I think we're starting now to finally start seeing like regular patterns appearing. Okay, we can do this. This is something that we can reuse and I don't think we want to introduce this technology without some, like, we're going to do it, it's going to happen. But to just blank blanket or blindly deploy it without any other thought to, like, how does it roll out? How do we have our organization use it? Like there's a whole bunch, I think, of other considerations that our organization is needing to think about and consider

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=2984s" target="_blank">49:44</a> to make this effective and use our existing trust models to deploy these data things. 100%, dude. Mike, thank you for a great conversation. What else we got? I think that's it for today. For that being said, Tommy, where else can you find a podcast? You can find us on Apple, Spotify, Wherever you get your podcast, make sure to subscribe and leave a rating. Helps us out a ton. Do you have an idea, a question or topic that you want us to talk about in a future episode? Head over to Power BI

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3014s" target="_blank">50:14</a> tips/podcast. Scroll down, go to the envelope, see our faces, click on them, go to the mailbag and submit a question and your name so we know who you are. And finally, join us live every Tuesday and Thursday, 7: 30am Central on all Power Tip social media channels. Thank you all so much and we'll leave you with this song Drew a shortcut in the dark. Data bricks were shining yonder Fabric

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3048s" target="_blank">50:48</a> made the connection sick unity catalog close the catalog so the girl don't hold that key Service principle faded on me left my token out see I pleaded with that lake house door to let your delta slide on in Access denied for breakfast same old original sin these shockers ain't short at all these shockers ain't short at all tables won't connect sweet baby tables won't connect these shortcuts ain't short

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3081s" target="_blank">51:21</a> at all I'm drowning in the delta yeah I dress my card em Sunday best made my schema kind and true you went and drifted on me honey we never shared of you I held out my primary key you would not take take the joint foreign in your warehouse love you left on red on hold I tried to merge us in the morning commit before the dawn the sun came up a roll back every sweet change shortcuts ain't short at all these shortcuts ain't short

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3114s" target="_blank">51:54</a> at all tables won't connect sweet baby tables won't connect you shortcuts ain't short at all I'm drowning in the delta yeah cluster spinning round and round no spot left in this session empty workspace talking back I got no capacity no confession directly looking open still I cannot catch the line I mirror all your surfaces you never do reflect mine you orphaned

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3146s" target="_blank">52:26</a> every record when you shut that notebook tight still data on my pillow to the Fabric of the night retry retry retry time out after time out dead letter in my chest now every note just bouncing out watermark a teardrops capturing every change you do slowly changing dimension look what you put me through all those bronze and silver vials never ripen into gold medallion on the cold floor this tail is getting old I followed every lineage line

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3177s" target="_blank">52:57</a> Tried to govern what we had they said I met compliance till you left me feeling bad Incremental odds of sorrow Partition after partition you named it just a shortcut Felt like long division these shortcuts ain't short at all Tables won't connect Sweet baby, baby Table don't connect these showcase ain't short at all I'm drowning in the

<a href="https://www.youtube.com/watch?v=J-bvp1ZmaTA&t=3209s" target="_blank">53:29</a> delta yeah, Just drop the beat now.

## Thank You

Want to catch us live? Join every Tuesday and Thursday at 7:30 AM Central on YouTube and LinkedIn.

Got a question? Head to [powerbi.tips/podcast](/podcast/) and submit your topic ideas.

Listen on [Spotify](https://open.spotify.com/show/230fp78XmHHRXTiYICRLVv), [Apple Podcasts](https://podcasts.apple.com/us/podcast/explicit-measures-podcast/id1568944083), or wherever you get your podcasts.
