---
title: "Microsoft Ignite Reactions Part 2 - Ep. 588"
date: "2026-12-10"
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
  - "Semantic views"
  - "MAI-2"
  - "HorizonDB"
  - "Fabric data agents"
  - "Fabric apps"
excerpt: "Mike Carlo and Tommy Puglia continue unpacking Microsoft Ignite 2026 after spending hands-on time with the new features. They cover semantic views and OSI, MAI-2 Flash credit costs, HorizonDB inside Power BI Pro workspaces, Fabric data agent topics and templates, and how agent-built HTML apps are reshaping Power BI."
featuredImage: "./assets/featured.png"
tldr: "In part two of their Ignite 2026 reactions, Mike and Tommy dig into semantic views and OSI, Microsoft's MAI-2 Flash model, 1 GB HorizonDB databases in Power BI Pro workspaces, Fabric data agent topics and templates as sub-agents, and why Power BI reports are not dead even as agent-built apps surge."
faq:
  - q: "How do semantic views relate to ontologies and Power BI semantic models?"
    a: "Mike explains that semantic views hold no physical data; they store table definitions, relationships, and measures as metadata in a lakehouse, can be shortcutted across lakehouses, and can generate pared-down Direct Lake semantic models. An ontology sits alongside as the glue describing concepts and relationships, while OSI covers both the ontology and metadata catalog layers."
  - q: "Why is Mike excited about Microsoft's MAI-2 Flash model?"
    a: "In VS Code, MAI-2 Flash on max effort costs 10 Copilot credits for input and 50 for output, compared with 300 to 400 input and 1,500 to 2,000 output credits for larger frontier models. Mike also learned from the Microsoft product team that Jeffrey Wang worked on DAX patterns inside MAI-2."
  - q: "Can Power BI Pro workspaces use Fabric apps and HorizonDB?"
    a: "Yes. Mike shares what he learned during a walkthrough of Power BI Desktop apps with Stephen from the Microsoft product team: Fabric apps can run in Power BI Pro workspaces on top of semantic models and include a 1 GB HorizonDB Postgres database, bringing writeback to Pro workspaces."
  - q: "How do topics and templates improve Fabric data agents?"
    a: "Tommy highlights AI topics for SQL sources, call topics for semantic models, and query templates that give a data agent explicit business rules when a keyword like freight comes up. He argues each data agent should act as a domain-scoped sub-agent that the main Copilot routes to, while Mike cautions against locking reusable business logic inside a single agent."
related:
  - label: "Initial reactions to Microsoft Ignite (Ep. 587)"
    url: "/2026/12/08/initial-reactions-to-microsoft-ignite-ep-587/"
  - label: "Building PBI Reports with Agents (Ep. 586)"
    url: "/2026/12/03/building-pbi-reports-with-agents-ep-586/"
  - label: "When Leadership Builds - Part 1 (Ep. 583)"
    url: "/2026/11/24/when-leadership-builds-part-1-ep-583/"
---

Mike Carlo and Tommy Puglia continue unpacking Microsoft Ignite 2026 after spending hands-on time with the new features. They cover semantic views and OSI, MAI-2 Flash credit costs, HorizonDB inside Power BI Pro workspaces, Fabric data agent topics and templates, and how agent-built HTML apps are reshaping Power BI.

<iframe
  width="100%"
  height="415"
  src="https://www.youtube.com/embed/-iKCzOpsfNU"
  title="Microsoft Ignite Reactions Part 2 - Ep. 588"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerpolicy="strict-origin-when-cross-origin"
  allowfullscreen
></iframe>

## News & Announcements

- [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) - The official roundup of Microsoft Ignite 2026 announcements across Fabric, Copilot, AI models, and developer tools that anchors this two-part reactions series.

## Main Discussion

**Topic:** Continuing Microsoft Ignite 2026 reactions with hands-on impressions of semantic views, MAI-2, Pro workspace apps with HorizonDB, and Fabric data agents.

This is part two of the hosts' Ignite 2026 reactions. With a few days to test the announcements, Mike and Tommy go deeper on the features that stood out in practice and what they mean for BI teams.

### Semantic views, OSI, and ontologies

Mike opens with a Beat from the Street on semantic views and the OSI (Open Semantic Interchange) project. A semantic view holds no data of its own; it lives in a lakehouse as metadata defining tables, relationships, and measures, and points to shared Delta tables. Because semantic views can be shortcutted across lakehouses and used to generate pared-down Direct Lake semantic models, Mike sees them as the enterprise metadata layer for master-and-mini model patterns and consistent shared metrics. Tommy raises the common community confusion over how semantic views overlap with ontologies and existing semantic models. Mike separates them into layers: physical hydrated tables sit at the bottom, an ontology acts as the glue linking business concepts in natural language, and OSI spans both the ontology and metadata catalog layers while letting different tools keep their own syntax and extra properties.

### MAI-2 Flash and local models

Mike points to Microsoft's updated MAI-2 models as one of the quieter Ignite wins, especially for cost. Comparing Copilot credits in VS Code, he notes that larger frontier models can run 300 to 400 credits on input and 1,500 to 2,000 on output, while MAI-2 Flash on max effort is 10 input and 50 output credits. He connects smaller, cheaper models to Ignite's local-model push on 128 GB Surface laptops and shares from his Power BI Desktop apps walkthrough with Stephen from the Microsoft product team that Jeffrey Wang worked on DAX patterns inside MAI-2. Tommy remains cautious based on his earlier experience with Microsoft models and local GPUs, noting that cheap tokens only matter if the output is reliable. They also discuss how agentic workflows are changing consulting: the human stays in the loop to direct, validate, and shape what business users actually need.

### Fabric apps in Power BI Pro workspaces and HorizonDB

From the same session with Stephen, Mike shares a surprise: Fabric apps built with Power BI Desktop apps can run in Power BI Pro workspaces on top of semantic models, and they include a 1 GB HorizonDB Postgres database. That brings writeback and a relational database into a Pro workspace without requiring a Fabric capacity, which Mike calls massive fuel on the fire for app adoption. He also notes that Power BI Desktop apps ships as a standalone package alongside Desktop and connects to models in the service.

### Data agent topics, templates, and sub-agents

Tommy highlights the November and Ignite updates to Fabric data agents and Prep for AI, especially AI topics for SQL sources, call topics for semantic models, and SQL query templates. Topics let teams attach explicit business definitions and rules when a user asks about a term like freight, moving beyond loose markdown instructions. Tommy argues that data agents work best as domain-scoped sub-agents for finance, marketing, or operations, with the main Copilot routing requests to the right specialist. Mike agrees on the value of structured context and points to Microsoft's shift toward a unified Copilot experience modeled on GitHub Copilot, including retiring the older standalone Power BI Copilot experience, but cautions that he wants shared skills and metadata in a common catalog rather than locked inside a single agent.

### Apps from data agents and the shifting ground of Power BI reports

Tommy notes that teams can now create a Rayfin app directly from a Fabric data agent or from Microsoft Copilot, which raises governance questions about how many apps will spring up across Pro workspaces, echoing their recent two-part series on when leadership builds. Mike points to tools like Claude Dashboards, Cursor, and Claude Code as the competitive pressure behind Microsoft's move, sharing how he prototyped a Cursor token-usage dashboard in five minutes and then had his agent build the full lakehouse pipeline, semantic model, and Power BI report. When Tommy asks whether Power BI reports are dead, Mike pushes back: the semantic model is rock solid and not going anywhere, and reports are not dead, but Microsoft's opinionated report canvas now competes directly with agent-generated HTML.

### Final Ignite takeaways and Excel Canvas

Wrapping up Ignite, Mike describes Power BI Desktop apps as a "cell divide" inside Microsoft, where small teams peel off to build agent-first products rather than bolting Copilot onto the side of legacy UIs. Tommy uses a different biology metaphor: with semantic views, data agents, topics, and templates, the agentic developer stack is finally putting down roots strong enough to hold up enterprise workloads. Mike also flags Excel Canvas, a Copilot feature that turns spreadsheet data into an HTML tab inside Excel, as another sign that agent-built HTML on top of business data is the core pattern across Microsoft's tools. Both agree San Francisco Ignite felt far more technical and builder-focused than the Chicago Ignite two years earlier.

## Looking Forward

Mike wants Tommy to test MAI-2 on real DAX tasks to see how well the cheaper model holds up, and both plan to keep tracking Power BI Desktop apps and governance as Pro workspace apps roll out. The episode closes by kicking off the holiday season with Mike's first data-themed Christmas song, "Auld Lang Schema."

## Episode Transcript

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=27s" target="_blank">0:27</a> Hello everyone and welcome back to the Explicit Measures Podcast with Tommy and Mike. Tommy, how are you doing?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=33s" target="_blank">0:33</a> I'm doing excellent, Mike. How you doing? Good to hear it. I'm doing well. Been traveling a little bit.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=39s" target="_blank">0:39</a> I am done with my traveling, so we are now back into the studio. We are back doing our normal podcast, pattern, so we are ready to rock and roll.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=47s" target="_blank">0:47</a> Let's do it. All right, today's main topic, we're gonna continue to unpack some things from Microsoft Ignite.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=54s" target="_blank">0:54</a> There are so many announcements, I think we just owe a little bit more conversation about what's happening. I also, I want to point out, we've actually had some time to interact with some of the systems that are being built from the announcements at Ignite.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=69s" target="_blank">1:09</a> And so we kind of had maybe a couple aha moments or maybe some more epiphanies. We'll kind of unpack or talk about some of these additional announcements that were, were made at the, the conference, and then we can kind of react to them and give our opinions around what's happening there.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=82s" target="_blank">1:22</a> So we're going to continue to go down this Ignite route and then we'll jump into some other content. Make sure if you have content or things you want us to talk about, please make sure you go visit us at PowerBI.tips Yes, the very bottom of one of our episodes, at the bottom there's a little mail envelope.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=97s" target="_blank">1:37</a> You can click on that and that'll let you submit your own questions. So make sure you do that. All right, Tommy, do you I have a beat from the street here, something I've been kind of working through before we get into the main topic.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=110s" target="_blank">1:50</a> And let me pause here also. Do you have any news items that you want to kind of cover off of?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=114s" target="_blank">1:54</a> No, I'm intrigued what you want to talk about, Mike. Okay, I have been getting way too in the weeds on this Ossie project.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=122s" target="_blank">2:02</a> People have heard it kind of come out. A lot of people I think in the Power BI community space are talking about the semantic model or the semantic views. This is a new feature that was announced. It is a For people who don't know, I said the word Ossie I'm saying semantic views.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=138s" target="_blank">2:18</a> Let's maybe quickly get people up to speed. A semantic view is the description of your tables, your relationships, and any measures or calculations you're building into your Power BI models. That's what those things are doing. The semantic view has no data.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=154s" target="_blank">2:34</a> It only points to where actual data lives. And so the semantic views are stored inside your lakehouse. You can create a new semantic view, you can upload some files from definitions, Then those files will then be saved or they're located inside the lakehouse.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=173s" target="_blank">2:53</a> The interesting part about this is I think people are thinking a little bit too narrow about this. There's been a little bit of skepticism. Maybe people weren't quite seeing it or understanding this one. But I truly believe that these semantic views is the true metadata layer that we've been wanting Power BI models to be all along.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=192s" target="_blank">3:12</a> And a lot of our business logic can get locked into a semantic model or a thin report with measures inside it, but those things don't have to exist solely inside the semantic model or the report. I mean, there's a lot of times, Tommy, we have this, this challenge already.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=211s" target="_blank">3:31</a> Well, what if I want to have a definition of a table live in multiple semantic models, right? What if I want to have a calculation or measure living in multiple semantic models and I want to be able to check or verify that that measure is the same thing.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=223s" target="_blank">3:43</a> Well, these semantic views come with some really interesting features. One of them is the semantic view can you can basically build a Power BI report or model, sorry, model, not report. You can build a model from the semantic view. The goal is make a semantic view rich enough that you can generate a Power BI semantic model.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=244s" target="_blank">4:04</a> So this is truly the master and mini model experience. Right? Your master model may have 30 tables and 100 measures, and you don't want all that, right? You want to, you want a pared-down version of that. The other thing that's interesting here is the semantic views that was announced at Ignite are you can shortcut to them.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=265s" target="_blank">4:25</a> So you could have a master semantic view, and you can give shortcuts to other people. They can shortcut to that main semantic view and a shortcut of a semantic view automatically updates when you change something. So Tommy, when you were trying if you're trying to build something that you want to, here's my measure, this is the calculation, this is the, the values I want to put in here, this is what we define this as you can now have a shortcutted,

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=296s" target="_blank">4:56</a> a shortcut to a semantic view, and you can then distribute that semantic view to other people on the team. So you could have other lakehouses that are directly consuming that, and then assuming people have the right permissions, they could just build parts of a model, many different models, little mini models off of that, and those would then attach themselves.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=314s" target="_blank">5:14</a> The, the model would be built, Direct Lake would take over, so you would connect back to your Direct Lake tables. This is I don't think this will work with like loading data from Excel or loading data from, you know, a file or a folder.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=326s" target="_blank">5:26</a> You really do need to have like a shared delta table in the, the proper lakehouse. I think this is kind of a requirement, but it really opens up the possibility for us to be able to have enterprise-wide metrics. And I think people no one's talking about this.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=342s" target="_blank">5:42</a> Everyone's getting into the weeds about like, well, I don't really know if I like semantic views. I'm not sure what they're going to do. Why are we doing this? You know, we already have semantic models. Why do we need another abstracted layer above it?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=354s" target="_blank">5:54</a> I honestly think this is what we've been clamoring for since Fabric came out. Well, and I think that, yeah, I would agree.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=361s" target="_blank">6:01</a> I think there's, there's confusion here too, right? Because it's like, well, why would I do this and not an ontology? What about the descriptions in the semantic model? Why am I creating I've gone down the ontology route, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=373s" target="_blank">6:13</a> Ontology is not a semantic model. I know, I'm but I'm saying where the confusion, where I think a lot of people are finding, like, to your point, like the narrow thinking of this or the point of this, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=386s" target="_blank">6:26</a> Is it an you know, how much does it overlap with an ontology, I think, is a common question that's coming up. Why wouldn't I just use descriptions in a measure? And so why am I creating let me answer that one.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=396s" target="_blank">6:36</a> Yeah, let me answer that one specifically, right? So why, why is it what's an ontology and how does that relate to what these Ossie items are, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=404s" target="_blank">6:44</a> I think we need to think about things in 2 layers here. This is just an aha moment I've had. And again, since I'm really into the spec, like, I'm, I'm into the Ossie project, I'm being I'm contributing, I'm adding new things to it.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=414s" target="_blank">6:54</a> So I'm in way too deep on this thing. So getting a really clear understanding. So as I've been really diving deep, there is this need to describe how the business works. There are business rules about what you do, right? Tommy, you know, we're not allowed to have any customers have a contract less than $20,000.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=436s" target="_blank">7:16</a> You know, our delivery, for product to this customer based on our contract has a delivery date of 30 days or less, right? Something along those lines, right? There's, there's business rules that we're making agreements to, to our customers, how our business interacts.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=452s" target="_blank">7:32</a> Hey, this, this material that we're sourcing has to go through these engineering checks, something like that, right? Where is that data captured? Where is that, that information, landed inside your, your data space, right? Then there's this other idea of like physical tables.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=470s" target="_blank">7:50</a> Right. Think data that are hydrated, right? There is the, the DimCustomer table. Here's the list of all the customers we have.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=477s" target="_blank">7:57</a> The ontology is this glue that holds things together, right? The ontology points to or says, hey, here's the location of where DimCustomers exists. In the ontology though, you have a whole bunch of new language, and this is a studied field that has been around for quite a long time.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=494s" target="_blank">8:14</a> There's a standard called the OWL, O-W-L. Open Web Language, I think, Ontology Web Language, something along those lines. I can't remember exactly the acronym for it, but the OWL language is a way of describing these relationships between things.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=510s" target="_blank">8:30</a> Sure. It basically builds, you know, a person buys a product, right? It has this more natural language here and it builds relationships between these things called concepts.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=523s" target="_blank">8:43</a> So where all this fits in, Ossie is both. It's both an ontology concept and it's also a cataloging concept. And so I think in my mental mind, what's helpful for me is to think about the Project Ossie thing is doing 2 things.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=540s" target="_blank">9:00</a> It's letting you build a rich catalog of all of your tables, your relationships, and your measures across all models, across everything you own. It has the ability to describe that information. The other part of this is the ontology piece is allowing you to build these like relationships.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=559s" target="_blank">9:19</a> It allows you to bind these tables or cataloged items to a process, to how businesses work. And the idea here is a lot of that how the business works is in Tommy's mind. I talked to you, Tommy. You understand how the data moves.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=573s" target="_blank">9:33</a> You understand what links to what. And the ontology is this really flexible structure that allows you to build these things called a triple. Mike builds the product, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=586s" target="_blank">9:46</a> There's like 3 things. Yeah, yep, yep. It kind of links these 3 things together, right? And I'm not good on language things, so yes, verb or adjective or something, whatever.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=596s" target="_blank">9:56</a> Yeah, yeah, dangling participles. I don't know what it is, but anyways, it's a way of describing how these things relate. Now I think the intent here is this is going to help when we start talking with our AI agents. And when we start giving the AI agents this catalog and ontology piece all in one system, the agent can then find and discover, oh, Tommy's talking about a particular product or customer.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=621s" target="_blank">10:21</a> It can jump into what that is and then find or walk its way through the ontology in a way that is able to understand it. So I think the Microsoft version of ontology is not my mental model of what's happening.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=634s" target="_blank">10:34</a> It kind of is, but I think I've had to rethink what a catalog looks like and what an ontology looks like in lieu of this new Ossie project.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=644s" target="_blank">10:44</a> Anyways, that's the first confusion. Yeah, I think the other confusion this probably will be its own, its own podcast or a few podcast episodes is, well, if a semantic view would publish and create a generated model and I can create a report off of that semantic view semantic model, Why would I create a semantic model on its own then?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=663s" target="_blank">11:03</a> I think that's the other kind of point of contention here where people are seeing this. Because if I can once I publish the semantic view, it generates a semantic model. Not when I save it, when I publish it. And then I can create a report off of that.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=677s" target="_blank">11:17</a> What's the point of just our normal semantic models then without a semantic view? I mean, the I would argue the, the semantic model that you use, right, that has the physical data in it, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=692s" target="_blank">11:32</a> Semantic views don't have any data in them. They're just pointers to where the data lives. Also, a semantic view should allow you to be able to build a SQL statement. So go to the SQL data warehouse and build the equivalent SQL statement, and then also go to the semantic model and then build the equivalent semantic model.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=708s" target="_blank">11:48</a> So one of the things that's kind of tricky here is Microsoft has devised this DAX language. DAX language is a meld of 3 different languages. It's MDX to some degree. It's a little bit of SQL, and then it's also a little bit of it's also a little bit of Excel.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=724s" target="_blank">12:04</a> So Excel formulas are kind of so these are 3 ways that Microsoft has said, look, these are the best ways that we've decided to work with data, that people can kind of understand. So those 3 things are kind of all melded together into this process.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=740s" target="_blank">12:20</a> If you go to SQL, most everything you want to build in SQL or Everything you want to build in DAX could probably be expressed as a SQL statement, right? There's some more complex things like windowing of data, or, there's other kind of advanced concepts of like, you know, hey, I've got a time range and you take the last value in a time range.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=760s" target="_blank">12:40</a> There is no standard way of thinking about collecting data together, right? This these are there's the common solutions here that you would build this with. DAX solves them, SQL can solve them. They can they both are solving the same problems, but the language you write it in or or how you write the language or the syntax is different.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=777s" target="_blank">12:57</a> The Ossie project allows you to write both languages together and describe them for the same metric. So that's, I think, one of the advantages that I see here is you're able to unify 2 different language spaces into a single metric.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=793s" target="_blank">13:13</a> And then if you zoom out even further, right, let's say, Tommy, your company maybe has a mix of Databricks and some SAP and maybe some, DBT that you're using in your company. Well, all of those other systems also have this concept of tables, relationships, and measures, but again, they've kind of devised their own pattern on how they talk and use these things.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=815s" target="_blank">13:35</a> So they themselves also are deciding that, hey, maybe we should unify these, all these different ways of doing the same thing. So at the end of the day, every single tool, whether it's Databricks, Power BI, Snowflake, doesn't matter. They're all trying to do roughly the same amount of analytics.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=836s" target="_blank">13:56</a> The data problems we're trying to solve are exactly the same in every single tool. And that's one thing I've kind of gleaned here as I've been working with the Ossie project. No one tool is doing this differently than anyone else.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=850s" target="_blank">14:10</a> They're all doing the same thing, basically. Yeah. And, and I think that's the biggest thing here too, Mike, is the fact that there's just I think the confusion is going to stay until until we start seeing more examples, not just of the YAML itself and the code itself, but the use cases here too.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=866s" target="_blank">14:26</a> Because again, for the first time I saw them, like, oh, I love this. Wait, it creates a semantic model? Wait, how does it actually relate to semantic models? And I think it's actually seeing, okay, this is the workflow, this is the preferred or best practice workflow, not just the coding itself.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=883s" target="_blank">14:43</a> And then with this, I want to kind of just hang one other Beat from the Street. So I'm going to close out the topic of here semantic views. So I think semantic views are very so first observation for Beat from the Street, semantic views are extremely underrated.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=896s" target="_blank">14:56</a> There's a lot of power coming from those things. I'm very excited to see where they go. I'm very excited to see how they work. I'm, I'm intrigued to see what this is going to happen here. I'm doing a lot of investment and work to try and make them better.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=909s" target="_blank">15:09</a> I'm trying to make sure as much of the semantic model we can, can be translated into standard Ossie language and formatting. Of course, there will always be some nuances that Power BI needs to have in order to like run smoothly with Ossie.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=921s" target="_blank">15:21</a> So there are some exceptions, but those exceptions are being captured and stored inside Ossie anyways. There is a capability for Ossie to store those other extra properties and parameters. So anyways, that being said, the other last beat from the street here, Tommy, have you been using I know you have.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=938s" target="_blank">15:38</a> I'm just gonna this is a dumb question, Tommy, so bear with me. Have you been using the new Microsoft models or VS Code, and do you pick what model you use, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=949s" target="_blank">15:49</a> Oh, oh, you mean like the, the Microsoft models, like the Fusion? Oh no, I have not actually.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=956s" target="_blank">15:56</a> Okay, so have you so let me ask you another question. Have you been using, in VS Code, have you been using the Fusion system?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=965s" target="_blank">16:05</a> You know, I, I don't think you're gonna like this answer here, but not only myself but others who I've talked to, user groups, have found had a poor experience with it.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=977s" target="_blank">16:17</a> Okay, so I believe so one of the other announcements at Microsoft Ignite, and maybe this is kind of jumping into a little bit of Ignite news here, one of the announcements at Microsoft Ignite is Microsoft has done a huge improvement on the MAI model.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=991s" target="_blank">16:31</a> So these are the Microsoft Maintained Built Models. And they themselves are doing some additional work to make sure these models have new information in them. MAI-2 is now out, and if you're in VS Code, it's really cheap to run.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1010s" target="_blank">16:50</a> Like, really, that's their biggest selling point. Oh yeah, 100%. So it's really cheap to run, so it's a very efficient model that way, which I'm guessing so other side note, I don't know if this is actually true or not, One of the other notes at Ignite was a big message around local models, running local models on things.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1028s" target="_blank">17:08</a> And so my understanding is, and Tommy, I want to kind of confirm your understanding of this as well, a cheap model is one that is smaller and therefore it doesn't take up as much memory space inside Microsoft's servers. So I think a cheap model means it's just smaller maybe less parameters or whatever parameterization, or it's been quantized more, but it's smaller in size.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1056s" target="_blank">17:36</a> So I got to pull it up here, Tommy. It's so like the scale, the scope of this is so drastic. And the reason why I'm bringing this up smaller, at Ignite, there was a lot of talk around local models. Hey, we have these computers that can now have 128 gigabytes of RAM on them.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1075s" target="_blank">17:55</a> Their new, the new Surface Books. You can get these really impressive, powerful laptops and run local models. I think MAI is an attempt to get Microsoft's version of a local model running on their own hardware. And I think the, the game is going to substantially change here pretty soon when we start getting local models that are very specific to a very particular task.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1100s" target="_blank">18:20</a> And I believe MAI is tuned for building and writing code. It's kind of what it's, what it's used for. So the reason I bring this up, let me see, pull it up here. I'm gonna pull up my VS Code here real quickly.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1113s" target="_blank">18:33</a> If you click on so there's a couple new models now, right? So you've heard about Google Neon, I maybe assume.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1119s" target="_blank">18:39</a> Yeah, more buzz, a lot of everyone's saying it's impressive, very amazing. Okay, fine. When you look at the Google Neon thing if you're talking in credits for Copilot.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1133s" target="_blank">18:53</a> So Copilot credits on high is an input of 300 credits for one input, 1,500 output credits for MAI, for Google Neon. So that, that's, that's a high usage model.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1146s" target="_blank">19:06</a> Yeah. For other, for other comparison, let's talk about Opus 5.5. Opus 5.5 also on high costs 400 tokens and its output are sorry, not 400 tokens, 400 credits, and the output is 2,000 credits.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1159s" target="_blank">19:19</a> Okay, so we're talking 300 input, 300 to 400 input, you know, 1,500 to 2,000 output. Like, these are expensive models. They're going to burn up your capacity in, in Fabric and in the Copilot. Okay, now let's look at MAI-2 Flash.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1176s" target="_blank">19:36</a> And when you look at the comparison, this thing on max level Max effort, like think the hardest. Input is 10. Output is 50.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1187s" target="_blank">19:47</a> Wow. This is, I mean, that is ridiculous. No, but again, does it, how well is it? And that's only Tommy.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1196s" target="_blank">19:56</a> I totally agree. Like there, there is going to be this thing. I do want to, I do want to point out something here. So I'm going to give you another little shortcut here. I just did a Power BI Desktop Apps introduction.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1211s" target="_blank">20:11</a> So I brought Stephen on from the Microsoft product team onto the, onto the YouTube channel. And yesterday we just did a whole deep dive on, hey, let's, let's go show you how desktop app works. Stephen told me that the new MAI-2 model has been specifically worked on with Jeffrey Wang to go build DAX patterns or DAX things directly inside MAI-2.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1238s" target="_blank">20:38</a> I'm really interested to see on DAX-based You can't choose the model in the Fabric apps for desktop. You cannot. But this means is MAI-2 is probably going to have better performance than other models you may find out there, or how it'll be hopefully tuned well enough that it knows how to write, read, do things with DAX specifically.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1262s" target="_blank">21:02</a> And it'll be smarter in building direct DAX equations or DAX things for your model. So the fact that they're Microsoft is directly building models that are tuning them for their types of tools, their languages, their things that they're doing is really encouraging to me.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1277s" target="_blank">21:17</a> And I'll, you know, the proof will be in the pudding here. We'll see how this thing performs against Neon inside DAX Bench, which I love DAX Bench right now because every time there's like every other week there's another good performance thing there.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1290s" target="_blank">21:30</a> So anyways, those are my 2 main things. What are your reactions, Tommy? I've been talking. So again, no, no, yeah, I know.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1295s" target="_blank">21:35</a> So you want I the semantic view thing we talked about, I'm still on the fence with MAI because of just my own experience with it. Great that it's less with tokens, great though in terms of the cost, but if it's not going to do what I need it to do, or it's just so much more refinement than using something like Opus because I don't, I don't necessarily need to use Fable 512 even though it's pretty freaking cool.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1320s" target="_blank">22:00</a> Well then, and why am I going to go back to it? And it has to at least meet a require a standard that I'm accustomed to right now. That's, that's my biggest thing. Now that's cool, the local thing is cool.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1332s" target="_blank">22:12</a> If you I mean, I love LM Studio. That's a great actually, no, I think it's called something different now. LM Studio is a company that makes it. It's called Bionic. It's basically like a way to download local models from anywhere.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1344s" target="_blank">22:24</a> Yep, from anywhere. I'm gonna need to get some more information from you in Tommy, because pretty soon I'm going to be like all in on this model thing. Yeah, Bionic's pretty cool, but the thing is it can be slow if you even if you I have a great GPU and I have 64 gigs of RAM, but it can still be slow and it can the output can be not something I'm ever going to really use in production.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1364s" target="_blank">22:44</a> So the thing is you really do have to set them up for success. So one, that computer is great. Power BI Desktop apps, they're how what are we even calling it, Mike? Is it Fabric apps and Power BI Desktop? Is it Power BI Desktop apps?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1378s" target="_blank">22:58</a> What is the name here. This has been frustrating for me because I did a demo on that at the last user group. And Mike, I don't know where I'm standing on this because it's cool, but now I can just build a Fabric app in Power BI Desktop, which is really not Power BI Desktop, it's really just the Fabric app Windows application.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1401s" target="_blank">23:21</a> Well, and okay, also it's not Power BI Desktop. And Steven also told me, he goes, look, they built it's with Desktop, it's a single, it's a single package. That shows up with the desktop. It's a single package that goes with desktop.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1413s" target="_blank">23:33</a> And he Stephen also alluded to, now that it's a standalone item and the it's it can use a model that's local, doesn't have to. It typically uses a model from the service. They made an intentional decision that this new packaging thing uses the model from the PowerBI.tips service if you're going to connect the data.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1430s" target="_blank">23:50</a> And he goes, that means you can now build it on Macs, but there's no guarantee or time frame around if that will happen. So I, Tommy, I'm like, I'm the, the 5 I will my, the 5 Minutes to Wow has now moved.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1447s" target="_blank">24:07</a> 5 Minutes to Wow used to be building some couple visuals on a page in Power BI Desktop. Wow, I can get data in, I can do it. Tommy, I am changing my whole world about what I build, how I build things now.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1460s" target="_blank">24:20</a> I'm doing more like you, Tommy. I'm, I'm throwing data at my agent and say, here's a pile of data, build a star model diagram, build a star model from this one, build it, you know, make the dimensions, make the facts.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1473s" target="_blank">24:33</a> Okay, now go create those tables directly inside a lakehouse. Boom, done. Now go create a semantic model. Boom, done. Okay, now create a report and it has to have this, this, and this. Boom, done. Like, I, I just made an entire report.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1487s" target="_blank">24:47</a> I gave it I made it make the API call store the data, create the star model diagram, and make the report. And I did have to handhold it through there, but I did it on an airplane talking to a chatbot.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1500s" target="_blank">25:00</a> I didn't write I wasn't in desktop. It's this is wild. Funny people. So I'm even getting the question lately.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1507s" target="_blank">25:07</a> So there's been a few projects I may be working on, and I was asked the question, do you have anyone that you would hand this off to, like, on your team? And I'm like, kind of. It's like I said, they're not people though.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1519s" target="_blank">25:19</a> Like, because I'm, I'm not just saving because again, I know there's the whole saving time, I can work faster, but it's the efficient side of it too, where they're like, have you ever had a sorry, keep going.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1531s" target="_blank">25:31</a> I'm gonna come back with a funny, funny moment here on this one. Go, go ahead, please. Anything for I'm all for funny. Well, it's almost like, have you ever had clients ask you, well, we'd like to know like the requirement, like do you have any statistics on like so that they'll tell you like, hey, I'm going to give this to my teammate, I have people on my team that do this.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1546s" target="_blank">25:46</a> They're like, oh, we'd like to see the resume of that person. Like, what is, what is her resume? And you respond back with PhD in mathematics, PhD in engineering, PhD in science, PhD in protein chemistry.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1557s" target="_blank">25:57</a> Yeah, yeah, it's, it's, it's all like these really, you know, PhD in philosophy, PhD like, it would be like everything PhD level.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1566s" target="_blank">26:06</a> Here you go, this is the person who's going to work on your problem. Chemistry. Yeah, yeah, exactly. Like, it's, it's going to be like these really like, everything mathematics, everything computer science. There's nothing this thing doesn't know. Well, what languages do they know?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1579s" target="_blank">26:19</a> All of them. Rust, C#, .NET, Java, Python, Russian, Italian. Exactly. It knows everything. So like, you know, people can't ask like, so this, and this is what's, I think in, in, in general, Tommy, I think this is what's changing how work is being done now.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1595s" target="_blank">26:35</a> Work isn't this, these agents are emboldening people to like, I have something that will work on this.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1603s" target="_blank">26:43</a> Yeah. I need to direct it and I still need to evaluate what it's doing on the output.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1606s" target="_blank">26:46</a> So I'm still, a human in a loop to make sure that this is a good client product. But that client, you can now build things way better. This, this is a huge advantage for the small individual contributor and less so of an advantage on the large mega corporations.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1622s" target="_blank">27:02</a> And not just that, Ben, I think there's an apt analogy here on our previous work because the question then goes, well, then why would you be a consultant or what's the point of being in a BI space if anyone can build it because it's so easy to do, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1637s" target="_blank">27:17</a> Doesn't that sound oddly familiar to Power BI Desktop when it came out? It's like, well, you don't even know how to do SQL. If you could just drag and drop, then anyone could do it. And yet we kept getting called on to help build the Wild West and all the things that are going on.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1654s" target="_blank">27:34</a> Mike, I have 2 projects right now that I'm beginning to work on that they have started with agentic applications, be it Fabric apps or just Power BI Desktop or the Fabric architecture using agents. And at some point they need someone else to come in.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1672s" target="_blank">27:52</a> Just like, yes, anyone could build a Power BI report. I can bring my mother into a Power BI dashboard in a day, right? I even did that with my wife when I was starting out learning how to train and everything, and she does not have any Power BI experience, but she did pretty well.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1687s" target="_blank">28:07</a> And most people, just like with agentic experiences, can do pretty well. But once you get to try to do a production level, and, you know, whether report, application, or architecture, usually there are, you know, known unknowns, or for those people, unknown unknowns that come up.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1706s" target="_blank">28:26</a> That's usually when they I think the skill here is your agentic skill, your ability to work with the agents you're conducting. How well have you how well are you as a conductor in terms of, I know the tools I need for this agentic experience, I know how to provide the necessary prompts, and I know how to do the necessary Q&A and debugging when something's just not right.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1729s" target="_blank">28:49</a> And I know how to deploy this and make this scalable. Because the problem when I they're not the problem, but where people are hitting roadblocks agentically when they're trying to dive into Fabric apps, or when they're trying to dive into Fabric architecture, is I can get to a point that I never would have gotten to before, and it's incredible, but I'm stuck now.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1750s" target="_blank">29:10</a> Because it's not I can't get it to do these one or two things because that person may not know how to ask the right question. They may not have the necessary skills in terms of like providing the agent the skills.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1762s" target="_blank">29:22</a> And to me, this is just a whole it's a, a rewind of where we were with Power BI Desktop, where everyone's like, well, dude, I could just get my marketing ops to build Power BI Desktop. It's just there's no code.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1774s" target="_blank">29:34</a> It's like, yeah, you can get to a certain point But then you're going to be stuck in the road.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1781s" target="_blank">29:41</a> I but is the but I would argue, Tommy, here, so there's 2, there's 2 thoughts that I think are materializing based on your comments. The first thought is, I, I hear your, I hear your challenge. I hear the issue that you're describing here, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1799s" target="_blank">29:59</a> I'm with you. Challenge is an opportunity. Well, it's an opportunity, but the, the challenge is my users don't know enough to be able to make the, to, to shape what the model does in a way that gets the output that they want.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1815s" target="_blank">30:15</a> Right. So what you're describing to me is they have a vision for what they need done and they don't know how to talk to an agent or describe to the agent the way that that works. Now, Tommy, I've been building software with AI agents.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1827s" target="_blank">30:27</a> We've been building software since October of last year. Small pieces, and now it's gotten really elaborate. And what we're finding is we're taking very bold bets on building software with agents and make and building things we've never been able to do before, faster than we ever have, with, with really cool stuff.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1845s" target="_blank">30:45</a> But what's happened along the way is we've had to put a lot of guidelines and guardrails up in place to get the agent to kind of produce and build what we want. And so I, I think In this process, there's 2 parts of this that need to be learned.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1858s" target="_blank">30:58</a> One, the user needs to learn how to prompt better. How do you need to experiment with like, what do you tell an agent? How are your prompting working? You know, how, how narrow of a prompt do you give it so the output is exactly what you want?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1870s" target="_blank">31:10</a> And I think over time you start getting better at describing things to the agent and also the tools are getting better, right? In this Fabric apps demo that I did or you know, tutorial I did for the pre-con, this conference.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1885s" target="_blank">31:25</a> Having an agent build an app and then you can point on each item and edit the text right in the app brilliant. It makes it so easy to go in and edit the actual code by just clicking on the screen and editing it.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1897s" target="_blank">31:37</a> It makes a ton of sense. So, you know, I look at that going, well, that, that is the way I want to work moving forward. So the tooling has had to get better. We've had to wait for the tooling to improve because the agent can build first pass number one, then you can come in and build your own, edit this text, change some things, adjust some stuff.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1916s" target="_blank">31:56</a> And what I have found is a lot of what helps the agent build better things is narrowing its focus. The more you can narrow the focus of the agent down to a very specific, challenge or problem or solution, like it's all about drilling into what does that agent look at and what is its scope.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1938s" target="_blank">32:18</a> That's, that's the context window. So 100%, the other, the other kind of note here is I think the other point I'm trying to make is I don't think it's lack of tooling. I don't think it's lack of the models are smart enough.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1951s" target="_blank">32:31</a> I think more about it now is the people are now the bottleneck. What you learn, what you know, Tommy, our experiences with AI agents are going to be greatly different than other people because we've been studying them and working with them for months now.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1967s" target="_blank">32:47</a> If you're not working with them, if you're not getting this experience, you're going to feel like it's very mysterious. It's got to be very unknown because it is kind of undeterministic. But once you start getting your head around how to build systems and solutions and problems and solve them and get good results out, it changes the whole game for you.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=1985s" target="_blank">33:05</a> And your models go from, man, I can't get it to write any DAX, to I'm having it build the entire system, right? It's get it's making the API call, it's building the model, and it's creating the report all with a handful of prompts.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2000s" target="_blank">33:20</a> And, and that's the level people need to get to. And then you'll start having the aha moments to get to that level.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2005s" target="_blank">33:25</a> 100%. No, I, I think we're completely on the same page here. But hey, we're already more than halfway in, so let's actually get to some of the things that Speaking of, the Ignite, or speaking of some of the things that are coming out, there were some very specific Fabric ones outside of just Horizon DB that we can probably segue here.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2025s" target="_blank">33:45</a> Oh sure, I do want to talk about I want to just you said Horizon DB, that triggered another memory of mine. No, no, no, it's good.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2032s" target="_blank">33:52</a> Yeah, remember last time we talked, Tommy, we talked about like, hey, Power BI Pro workspaces, like how do you publish, what can you publish there, what does it look like?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2040s" target="_blank">34:00</a> Well, I learned with this, the Steve session from Steven as we did this. So one of the other announcements here about Horizon DB, when you build a Power BI app in a Pro workspace so Tommy, you're a Pro user, you can use apps in Pro workspaces.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2055s" target="_blank">34:15</a> So Microsoft is doubling down on these app things. These app things are going to go bananas, dude. This is, this is gonna if you can build apps in a Pro workspace, this is going to be wild. An app in a Pro workspace can work on top of semantic models.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2069s" target="_blank">34:29</a> And get this, a 1GB Horizon DB can be used in a Pro workspace with the Power BI, with the Fabric app. How wild is that, Tommy? They're giving away Horizon DB in a Pro workspace. This is insane what they're doing.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2087s" target="_blank">34:47</a> For now. For now. Yeah, I know. They're not going to unwind this. Yeah, I mean, so this means a Power BI Pro workspace now gets writeback.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2097s" target="_blank">34:57</a> You now get writeback in a Pro workspace. Horizon DB, so a database, basically Postgres, Postgres database in a Pro workspace. This is insane. Anyways, keep going, Tommy.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2108s" target="_blank">35:08</a> No, and I so Horizon DB is one of them, but a few things, Mike, that I want to make sure that we talk about today as we go through part 2 of Ignite reactions. Mike, a big part and I actually just finished the Reactor, the Data Days, and we, 2 of them on Fabric IQ.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2126s" target="_blank">35:26</a> And one of the big things that I was so impressed with as we were going through the demos is, Mike, how much have you been working on new data agents? Because I always tell my clients something that you told me, because they're like, hey, where should we focus X, Y, and Z?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2141s" target="_blank">35:41</a> It's like, look where Microsoft's building. And what they're updating because that's where they're focusing their attention. That's where they're seeing the value. Look at all the updates to data agents, man. Not only data agents, but even Prep for AI has become really stellar here.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2158s" target="_blank">35:58</a> There's a ton of ways that we can prep our data for AI outside of just the report and the semantic model that came out in the November update, but part of Ignite as well here. Mike, one of the biggest ones here is the topics and templates that are now available for data agents, and these are so cool.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2177s" target="_blank">36:17</a> I wanted to highlight this right off the bat as we go through because there's a ton here in the November update. But we have the ability to provide AI topics for SQL sources and call topics for semantic models. These this has really impressed me on how different your data agent works.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2197s" target="_blank">36:37</a> And it just further my resolve that a data agent should be a sub-agent, like that I'm building data agents not for the main chat experience but for Copilot to kind of route to a particular data agent, which is going to a sub-agent for a particular topic.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2214s" target="_blank">36:54</a> And because it's hard even when you have instructions, you know, like just the markdown to say what a data agent should do But with these topics, they kind of complement the prep for AI. It's all the work that you've already done and provides more than just general guidance.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2230s" target="_blank">37:10</a> It's things when someone says like, hey, show me what's going on with our carriers or freight, or freight. And if that one of my topics is freight, that triggers that topic. It goes, oh, freight, I know what freight is, not just from the instructions, but it's a topic that this person explicitly said.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2246s" target="_blank">37:26</a> Here's the information about freight, always use this. When we're talking about freight, we're using finance margin. You know, the customer role we're going to use is the X, Y, and Z one. And these different things that we're doing around topics, what they've been doing around also templates oh, for SQL queries, if I'm off a lakehouse, I should always use this query type or this template when I'm talking about certain elements in the lakehouse.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2272s" target="_blank">37:52</a> This is what we've been asking for. This is growing so much on me on really making data agents actually effective and, honestly something that wants to needs to go to production to me.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2288s" target="_blank">38:08</a> I think this is a missing gap in a lot of the data agent spaces. There's also a major announcement that Copilot has GitHub Copilot is by far the winner for us, Tommy. Whenever we use GitHub Copilot, we like it way better.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2304s" target="_blank">38:24</a> That experience there is way richer, but it has a whole bunch of new models there. I think the Copilot, the Copilot experience in general is going more GitHub Copilot in general. I think there's a big shakeup happening in the Copilot space.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2320s" target="_blank">38:40</a> Microsoft is also touting at Ignite this unified experience for GitHub Copilot, for Copilot. So observationally, right, the win has been Microsoft got a big win with GitHub Copilot. It's, it's really good. There's a lot of these other Copilots across the space.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2343s" target="_blank">39:03</a> Yeah, they're just okay. Kind of use them, kind of take, take, take them or leave them. And so I felt like now they're finally realizing like, okay, we better learn from what the GitHub Copilot team is doing. And roll that out for Copilot everywhere.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2359s" target="_blank">39:19</a> And I think what you're finding here, Tommy, is the topics and now they have this thing called schema object descriptions also out in preview as well but these things are enhancing more metadata to the agent and allowing the agent to kind of carve through these structured topics and content and pieces that are relevant.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2381s" target="_blank">39:41</a> So To me, this all feels like and now I'm I look at this going, I think this is useful. I think this keeps all the information inside your data agent. The thing I'm a little bit concerned about here is, does this now lock in that data to a singular agent and make it a little bit less reusable across other agents or other things?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2404s" target="_blank">40:04</a> So I, I'm, I'm torn here. To me, I look at this. I know exactly what you're asking.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2411s" target="_blank">40:11</a> This is good information. I agree with this. This is the right approach, right? Agents need this kind of context to do work, period. I, I, I full stop. I think this is a good idea. I believe what's happening here is making the agents more powerful, but it's making a singular agent more powerful.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2429s" target="_blank">40:29</a> But that's and I'm not sure if I want to leave it in there or I want to go put it in the knowledge catalog of where it should live. But that's kind of what I want though. So to but to your point, so well, there's 2 things to what you said here that I think are important.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2443s" target="_blank">40:43</a> First off, just 2 days ago too, Microsoft announced that they're retiring the standalone Power BI Copilot in favor of the standalone Power BI Copilot, which they, they look exactly the same and the interface is still going to be available in Power BI.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2458s" target="_blank">40:58</a> It's like the switch behind this. Yeah. This is the switch they're doing. It looks a lot worse than it is.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2462s" target="_blank">41:02</a> So they're killing the thing that they have right now currently. They're I think they're taking a lot of knowledge from like the GitHub Copilot stuff.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2469s" target="_blank">41:09</a> They're bringing that forward. They're just going to, you know, they're simplifying. It's just going to be called Copilot. It's going to be a unified experience across every tool.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2475s" target="_blank">41:15</a> Right, right. And I should be in a I should be able to be in a Power BI report and see something in Power BI report.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2482s" target="_blank">41:22</a> And I should say, hey, Copilot, go schedule a meeting at 3 PM with Tommy to review this report.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2489s" target="_blank">41:29</a> Exactly. That Copilot should have full awareness of Hey, even though I'm in the Power BI report, it should know about my calendars.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2495s" target="_blank">41:35</a> It should know about all the other things I've given it access to. Like, that's where these agents get powerful. Like, yeah, that's the point.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2502s" target="_blank">41:42</a> That's the point. That's the edge that Microsoft has here. So now, okay, so that's one of the first ones, but also too, to your point about, well, do I want individual agents only to have that skill? Yes. That goes back to, I wrote an article on Prompting BI about this, about Your data agent should be a sub-agent.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2523s" target="_blank">42:03</a> I should create multiple data agents for the different domains of my business. The workflow is I'm talking to Copilot, I'm asking about what's going on with marketing emails and our outreach. I have data agents for outreach and all my semantic models that are configured around that area with the relevant topics and templates.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2545s" target="_blank">42:25</a> Rather than Copilot trying to find that all out, go to the sub-agent, that is skilled and tasked and scoped to that area, and then return the right result, return the right actions that I need to do. And if I'm talking about finance, well, I should have a finance data agent, aka finance sub-agent, that performs that task on behalf of the larger Copilot that I'm using.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2569s" target="_blank">42:49</a> That's the experience I want because that's the experience that works, that's going to work in this area, rather than trying to give a single data agent all of the scope and topics and templates, which has the scope for everything. I want to limit its scope.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2583s" target="_blank">43:03</a> I want it to be skilled in a certain area and only a certain area, knowing its objective, its limitations, and its task. So to me, this is great. I want this. I'm going to have multiple data agents, and I'm not talking to the individual data agents, Mike, anymore.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2603s" target="_blank">43:23</a> That's not what I want. I don't have to go, okay, where's that data agent that I need to get some answers from? I want to talk to the main Copilot, and that routes it to the relevant sub-agent.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2615s" target="_blank">43:35</a> Where does the but where does this like, so okay, multiple agents, I'm good with it. I'm okay with that. What I feel like I'm seeing right now though, is it's a lot of this information around it's the agents are a thing.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2631s" target="_blank">43:51</a> But there's a lot more around. So let's say this way. Things I'm looking at now, where I find agents extremely useful for me is agents that have computer use attached to them. They're computer use, meaning they have their own computer, they can do their own things.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2646s" target="_blank">44:06</a> I'm also finding really value, really much value in a common infrastructure framework that all agents use together. And what I mean by that is if I make a skill in agent 1, that skill is directly accessible in agent number 2.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2662s" target="_blank">44:22</a> So it's almost like there's like a common library of here's all the common skills that we have. And so while I like this, the, the hesitation that I think I have is a portion of this feels like I'm locking in that business knowledge, logic, information into one agent.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2678s" target="_blank">44:38</a> And I feel like this is good and relevant, but I, I would want to capture this structured topics. I would want to capture these Object descriptions. A lot of this information I don't want to bury into a singular agent. Now, the, the, the opposite perspective of this is people are overwhelmed when you have too when an agent's doing too many things at one time.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2705s" target="_blank">45:05</a> So there's, there's also this other problem of if you give every agent every skill, every prompt, everything, it gets confused as to like what it's doing. And so I'm physically organizing my work with my agents. I'm doing like a group of agents that are designed for a specific task or application.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2725s" target="_blank">45:25</a> And, and so I kind of want shared assets across those things. So 2 ways of this, right, Tommy? I look at this going, I like it. I think this is a good idea. I think this is going to make the individual user of an agent useful.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2735s" target="_blank">45:35</a> I think that's a huge use case. So I'm not, I'm not trying to discredit I know what you're saying.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2739s" target="_blank">45:39</a> It's like the system architecture of this. It's great. That's what you're really concerned about? Yes. And as if maybe there's something here that's like, you know, you know, let's, let's imagine I've got 3 agents, Tommy, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2751s" target="_blank">45:51</a> And let's imagine I'm having one agent trying to talk to another agent. Well, I should be able to pass context from one agent to the next. Hey, when 2 agents need to understand the word what is inventory? Does that mean I need to go write up inventory in both agents, what that means, so they both understand it?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2767s" target="_blank">46:07</a> Maybe the answer is yes. So anyways, I'm not sure where to me this feels a bit unknown yet. I think it's going to be good. I just don't have right now knowledge enough to push it one way or the other.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2781s" target="_blank">46:21</a> Let me throw you for a loop now. Guess what you can do now, Mike? Speaking of data agents and Rayfin, let's put them together. You can create a Rayfin app from a Fabric data agent. Tell me if you find the point in that.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2795s" target="_blank">46:35</a> I do it right now. I just really yeah, I already have one, but it's not using data agents, it's using Foundry. So I have a I have a Fabric you can create a Rayfin app from a Fabric data agent? Yep.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2809s" target="_blank">46:49</a> It's I just want to make sure you heard me right. Why? Why does this make sense to you? Imagine the use case of a tier 1 support, right? You have a number of people who are looking at their models, they're looking at semantic things, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2820s" target="_blank">47:00</a> What if you want a tier 1 support item and you need some help? You know, users you give your models to, Tommy, they're not able to see the DAX. They can't see what information's in there. What if your data agent is able to help users craft that bit of DAX or explain some things in the model or understand the relationships between things?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2838s" target="_blank">47:18</a> That's a perfect use case for where you want the agent to show up and actually talk directly to the user about helping them shape things. I'm, I'm not taking the data agent route. I'm going straight to Azure Foundry because I want to pick the model.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2851s" target="_blank">47:31</a> I want a little bit more control. Sure. But I think this is a, I think this is a real use case. This is a real use case.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2858s" target="_blank">47:38</a> It is interesting because you can also create a Fabric app from Copilot now, from Microsoft Copilot. And this is a different discussion for another day, Mike, but I get concerned on how many Fabric apps are going to be created if anyone could be, be great.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2872s" target="_blank">47:52</a> Again, one of the things that we did it's in Pro, it's gonna be everywhere. Pro, it's, it's everywhere. We just, we just did a 2-part series on when leadership builds. I wrote a 3-part, our, our 3 blog articles and a 3-part series around this because I think we are at such a seminal moment of everyone's going to be building prototypes Yep.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2899s" target="_blank">48:19</a> And where do we stand from BI to either, you know, be on the forefront of this, to be proactive with them? And so I think that's this is we need to be this is one of the things we need to be the most alert and on guard or aware of right now in the business intelligence world, is the fact that everyone I know is going to build an app off could build an app off of data in Fabric.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2920s" target="_blank">48:40</a> And am I going to allow them to do that, or, or can I help them in the process and you know, work with them, or are we going to work against each other? Because like, look, I built this. Why do I need you?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2929s" target="_blank">48:49</a> Or what's the source of truth? So this is one of the most, I think, highlighted moments that we need to be aware of right now.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2937s" target="_blank">48:57</a> This is I'm not saying it's a bad thing. I'm just saying we need to be alert. This is going to change so many things. I mean, we Tommy, we are at the very edge of a storm. This is the beginning.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2950s" target="_blank">49:10</a> This is the beginning. That's a good way to put it. We are the beginning. Like, we're I'm seeing it. I'm calling it now. It's going to be a storm because already, Tommy, I am looking at Claude Code. I'm looking at, you know, Cursor.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2964s" target="_blank">49:24</a> I'm looking at, OpenAI. Every single one of them are attacking the visualization space. All of them. Every single, every single AI tool has a build this dashboard, build this thing. Claude Code just announced this whole apps gallery. Build an app, put it out on a gallery.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2983s" target="_blank">49:43</a> People can then pick up your app and go build from it. Yep. So Claude Dashboards are now out, right? So these things are previews and they're getting worked into these main products. If you're going to compete with these AI systems like this, you're going to need to have a compelling answer.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=2999s" target="_blank">49:59</a> And the only way you do that is you make Fabric as a backend or Power BI apps in pro workspaces This is the only way you're going to compete. And Tommy, I love it. I mean, take it for what you will.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3012s" target="_blank">50:12</a> I love working this way. I go to my Cursor agent. I say, hey, here's an API call. Go figure out I built a beautiful report, Tommy, recently. I went to my agent. I said, use this API. Go get all my token usage from Cursor.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3031s" target="_blank">50:31</a> Use the admin API. Great. It comes back, it gives me all the information. Wonderful. Build a dashboard on this and I want to answer this question, this question, and this question. Boom, dashboard's done. Like literally 5 minutes, I have a prototype done and ready to go.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3045s" target="_blank">50:45</a> Now it's not Power BI ready, it's, it's only a dashboard example from my cursor agent. Awesome. Then I say, great, now go make a workspace and go, make this API call and go build me a loading load this information directly into my lakehouse.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3067s" target="_blank">51:07</a> I wanted this, this, and this, and I just described what I want. It built everything. It took my prototype and built the equivalent report into a Power BI report on top of a semantic model. I was floored, Tommy, and I thought, this is the new way I want to build.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3082s" target="_blank">51:22</a> I want to, I want to prototype with an agent in 5 minutes or less And then when I want to come back from that prototype and then I want to get a full-blown proper pipeline of things running in Fabric and get what I want out.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3095s" target="_blank">51:35</a> This is the way to build now. Like, I'm convinced. For everyone, for all, for production, for certified. I just needed to talk to an agent. I think the gap to build what to get a result that you want. So I remember all the technical pieces, Tommy, background images, page sizes, Shaping visuals, aligning them on the page.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3118s" target="_blank">51:58</a> All that's handled by the agent now. The agent does all this stuff. So a lot of this grunt work that I was doing to get the Power BI reports to like look and be compelling, gone. Don't have to worry about it.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3131s" target="_blank">52:11</a> I can let the agent handle those things and I can focus more about what is the data, what is the structure, and what's happening. And I think a lot of people are already doing this. You're already doing this. You just don't know how to use an agent to get it executed.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3142s" target="_blank">52:22</a> And I think that's the difference that's happening here. It's this is going to happen quick. It's going to happen fast.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3148s" target="_blank">52:28</a> Okay. Okay. I this is a discussion for another day, but Mike, as I want to parking lot this because I think we what I've been telling a lot of clients lately is we're on this shifting ground right now where there's just like the flexible tectonic plates are just moving rapidly underneath us right now.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3168s" target="_blank">52:48</a> And it's there because I think there's a short term, like the next 6 months of what's going to happen in the next 2 years of how we're going to be building. Because do you think okay, we did have this episode already, so before I, I either repeat myself or get ahead of myself, which depending which one, is Power BI going to be dead in 2 years?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3188s" target="_blank">53:08</a> And I feel like I'm wearing like a hot show, hot take show kind of thing. Absolutely not. I can build Fabric apps in Power BI Desktop now. I can build all these visuals.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3195s" target="_blank">53:15</a> Yep. Okay, it's Power BI reports are not dead. It's just getting a lot of competition from apps is what's going to be happening. It's not going away. And I, I also think Microsoft has a vested interest to keep the Power BI reports working smoothly and well.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3217s" target="_blank">53:37</a> But the types of visuals, how they build them, how agents are able to build them That's gonna have to be greatly simplified. And I and to be honest, Tommy, a Power BI report is an opinionated way of building HTML.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3233s" target="_blank">53:53</a> Jeez, think about it. A slap in the face. Power BI reports are an opinion are opinionated. It's Microsoft's version of D3 wrapped into a wrapper with a semantic model tightly coupled together, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3248s" target="_blank">54:08</a> That is. And That whole thing, right? The output of a report when you publish it goes to a website and it's just HTML on a website. That's all it is, right? So if we really distill this down, we have this really opinionated product that Microsoft built, Power BI report building, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3264s" target="_blank">54:24</a> That is, that is the piece that is being challenged right now. The semantic model, absolutely no way it's not being challenged. Everyone's going to still use semantic models. We're going to use our agents to build them. That will, that is, I think, rock solid.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3276s" target="_blank">54:36</a> It's speedy, it's fast, it's leading the market in like its performance. I don't think that part is changing. What is changing though is does that HTML get written by Power BI or does that HTML get written by an agent? And I think we're finding agents are extremely capable of building their own HTML in a really good way.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3296s" target="_blank">54:56</a> There's a whole when we do that, there's a whole new layer of trust and validation that needs to occur when we go that route. When we want to build straight HTML with our agent. And that's, to me, that's how I see the difference happening here.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3310s" target="_blank">55:10</a> It's not apps versus reports. It is Microsoft's opinionated way of building reports with desktop, a user interface, or talk to an agent and get the HTML out through that system. And they're just 2 different mechanisms on how to work with it.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3325s" target="_blank">55:25</a> So the better Microsoft can pivot between, well, you want this report or you want this HTML, the better, the more seamless they can make that transition for users. The better the experience will be. And you're going to just see this massive influx of HTML-built apps, or just apps.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3344s" target="_blank">55:44</a> They're going to be showing up. That's what that's it. But that's happening. This is this is, if anything else, putting apps in a pro workspace is massive fuel to the fire.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3357s" target="_blank">55:57</a> Okay, we will definitely talk about that. But Mike, as you look back at Ignite, you look at everything that's been going on in terms of, you know, the world ahead of us, where Microsoft's going. What are kind of your thoughts here when it comes to, I guess, the future of Fabric, the future of like, what do we what should we expect next?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3381s" target="_blank">56:21</a> I think we're going to start seeing the, I, I think what I'm seeing finally, and this is something I've been wanting Microsoft to do for a while, it feels like for the first time Microsoft is doing a really good job of making agents or communicating with agents front and center for everything you're going to want to build.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3400s" target="_blank">56:40</a> It feels like that's before it was always this Copilot slapped on the side of everything. Hey, look, we have this existing product. Okay, talk to Copilot and maybe, maybe it will do something, maybe it won't, right? That seems like it's been the traditional, but I feel like right now there's a shift in Microsoft happening.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3415s" target="_blank">56:55</a> And this is likely because, Tommy, I see a trend inside Microsoft. Inside Microsoft themselves, the legacy software that they've had, those teams are peeling off and building like micro small teams that are like fully agentically building solutions. So let me example here, right?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3434s" target="_blank">57:14</a> There's Power BI Desktop Core, right? The core Power BI Desktop. There's Power Query and then there's Power BI Desktop itself. The Power BI Desktop apps is a separate window. It's a separate package. It's a separate item. It's just being deployed through Power BI Desktop.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3449s" target="_blank">57:29</a> That team is separate. It's a, it's a whole new way of thinking. We just watched a product. You never watched, on those science videos where like the cell divides and a little like cell, like it yes, we just watched, we just watched Power BI Desktop do a cell divide.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3467s" target="_blank">57:47</a> It just divided into a new item, which is now an app. And so the app works with the semantic models, is tightly coupled with desktop. It can work with the service, but we just saw another cell division occur. And now we have a brand new cell that is called apps.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3485s" target="_blank">58:05</a> And so what we're going to start seeing is that apps, those apps are going to continue dividing and growing and growing and growing, but We just watched a moment where I stopped clicking on buttons inside desktop to build things, and I'm going to be able to talk to things and build what I want.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3501s" target="_blank">58:21</a> See, my takeaway here is where you're saying the cell divide, I'm going to use kind of somewhat as a but I'll use a biology example. I think the agentic experience for from a developer point of view or from an organization point of view is taking roots where we're actually getting now that complex infrastructure of keeping a tree standing up.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3520s" target="_blank">58:40</a> Or strong. We're seeing with the semantic views, we're seeing with the Fabric data agents, we're seeing with topics and templates. Finally, the right infrastructure to keep upstanding a tall redwood, right, in terms of the ability for it to work well across an organization.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3538s" target="_blank">58:58</a> That's where the big focus I see, I mean, I think you're right about this. It is taking root.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3545s" target="_blank">59:05</a> We're going to see this new like, right now the world is if your Microsoft shop is primarily run by Power BI.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3552s" target="_blank">59:12</a> Yeah. Have you this is also another slightly separate observation, Tommy. Did you ever hear about the Excel Canvas? I know the Cloud Canvas.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3563s" target="_blank">59:23</a> Okay, so Excel Canvas is a Microsoft Copilot feature that turns your spreadsheet into HTML. So inside Excel, instead of having like because why not, right? Instead of having tab 1, tab 2, tab 3, you have tab 1, tab 2, 3, tab HTML report visual inside.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3581s" target="_blank">59:41</a> So what, what the Excel team is doing, they're doing the exact same Power BI thing is doing, right? Here's an agent, describe what you want, we will build you straight HTML. So this whole if I had to distill this down into what's happening now, what's happening now is HTML is getting built by agents and we're using it with our data.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3601s" target="_blank">60:01</a> That's, that's the core of what these apps are doing. It's simple and it's, it's, it's taking something complex like HTML and distilling it down into something like Excel. Yeah, useful to us and simple to work with. Anyways, well, absolutely love this, that's for sure.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3618s" target="_blank">60:18</a> Ignite was an amazing event. Way more less it was a way Tommy, remember when you and I went to the Ignite in Chicago?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3626s" target="_blank">60:26</a> Oh yeah, it was great. It felt like a sales pitch. The whole thing felt like a sales pitch for Copilot.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3632s" target="_blank">60:32</a> This conference did not feel like that at all to me. It felt way more, a little bit more technical, a little bit more building with agents. Agents were still everywhere, but it was less about use Copilot to get questions answered, which was like so vanilla to us, Tommy.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3645s" target="_blank">60:45</a> We were really like, this is useless. What are we talking about? To 2 years later now, it's Copilot is now an assistant to do and build real things for you. And this felt way more technical. We're building apps, we're doing all these cool things.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3660s" target="_blank">61:00</a> But we're doing it with an agent. And that to me is the right message. Anyway, super great episode, really good conversation. I hope everyone learned some more things here around Power BI, the direction here. I'm really excited about MAI too.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3675s" target="_blank">61:15</a> I think you should try it out, Tommy. You should go test it on some of your tasks. Give it a whirl, see what you think. I think you'll be pleasantly surprised with some of what it can do. I actually, I'd be very curious to see if it could actually write and understand DAX for you.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3688s" target="_blank">61:28</a> Especially at that, cheaper level. That being said, thank you all for listening to the podcast. We do appreciate this. We do this because Tommy and I, one, just like to argue, and then two, we do it because the community enjoys this as well.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3701s" target="_blank">61:41</a> So we figured we'd share this conversation with you. Thank you for community engaging in the chat. We appreciate you jumping in and listening and saying hello and adding your opinions there. If you ever want to do that, we are always on YouTube, and that's our probably our most active chat.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3714s" target="_blank">61:54</a> So if you want to join us on YouTube every Tuesday and Thursday jump into the chat window there and we'll be able to talk with you directly. Tommy, where else can you find the podcast?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3722s" target="_blank">62:02</a> So I remember what to say. You can find us on Apple or Apple Spotify, wherever you get your podcast. Make sure to subscribe and leave a rating, it helps us out a ton. Do you have a question idea or topic that you want us to talk about in a future episode?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3733s" target="_blank">62:13</a> Head over to PowerBI.tips leave your name and a great question. And finally, join us live every Tuesday and Thursday, 7:30 AM Central on all Power BI Tips social media channels.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3747s" target="_blank">62:27</a> And with that being said, we are in the holiday season, so I have some special tunes for you.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3752s" target="_blank">62:32</a> Oh boy. Oh boy. Bring it on. All right, here you go. For your listening ears only, here are some fun one of our starting of our fun Christmas songs. I do have a meeting after this. How many songs we got?

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3768s" target="_blank">62:48</a> Just one. Just one. Okay. Okay. All right, it's only 2 minutes, Tommy. It should be fine. All right, we'll see you all next time.

<a href="https://www.youtube.com/watch?v=-iKCzOpsfNU&t=3774s" target="_blank">62:54</a> The red-nosed reindeer. You won't you oh no, wait till you hear it.
