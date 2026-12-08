---
title: "New harness from Microsoft Research, FreeHand"
date: "2026-12-08"
authors:
  - "Mike Carlo"
categories:
  - "AI"
tags:
  - "AI agents"
  - "Agent harness"
  - "Freehand"
  - "Microsoft Research"
  - "Copilot"
  - "Agentic Coding"
excerpt: "What is the Freehand agent harness, and does it really cut agent costs?"
metaDescription: "Freehand, a Microsoft Research agent harness, beat Codex, Claude Code and Gemini CLI by 5.1 points at 49% lower cost. Mike Carlo's take."
featuredImage: "./assets/featured.png"
---

## What is the Freehand agent harness, and does it really cut agent costs?

**TL;DR.** Freehand is a research agent harness from Microsoft Research and university partners. It gives the model one bash tool, a prompt of about 200 words, and a running meter of tokens, cost and time. In the paper it beat Codex, Claude Code and Gemini CLI in all 11 tested settings, by 5.1 points on average at 49% lower cost per task.

I like doing my work for less. So when a paper shows up saying an agent can score higher and cost about half as much by doing less, I'm going to read it. Below is what the paper says, and my three reactions to it.

## What the paper is

The paper is [Freehand: The Bitter Lesson Comes to Agent Harnesses](https://arxiv.org/abs/2612.02442), posted to arXiv on December 1, 2026. The authors are Zezi Zeng, Yuke Zhao, Muzhao Tian, Yifan Yang, Qi Dai, Bei Liu, Kai Qiu, Bohan Zhuang, Jihua Zhu and Chong Luo, from Microsoft Research, Xi'an Jiaotong University, Zhejiang University and Fudan University. The code is at [github.com/microsoft/FreeHand](https://github.com/microsoft/FreeHand).

A harness is the loop around the model. It sends context in, runs the actions the model picks, and passes back what happened. Tools like Codex, Claude Code and Gemini CLI wrap that loop with a lot of decisions made ahead of time: long instruction prompts, 20 or more preset tools, fixed command timeouts, and memory that gets summarized when the context hits a set threshold.

The paper's argument is that those presets help weaker models but get in the way of frontier models. Their phrase for it is "crutch" to "cage." Freehand removes the presets. In the paper's words, the rule is to "give the model a shell, its own memory, and a meter" and let it decide everything else.

![Architecture comparison between mainstream harnesses and Freehand](./assets/fig2.png)

*Figure 2 from the paper: mainstream harnesses wrap the model in rules, reminders, preset tools and threshold auto-compaction. Freehand exposes a ~200-word runtime description, a single bash interface, and runtime context self-management. Source: Zeng et al., [arXiv:2612.02442](https://arxiv.org/abs/2612.02442).*

## What they found

They tested GPT-6-astra and Claude Opus 5.5 on five benchmarks (Terminal-Bench 4, Terminal-Bench Science, Agents' Last Exam, OSWorld 2.1 and AutomationBench), plus Gemini 4 Carbon on Terminal-Bench 4. That's 11 model and benchmark settings, all at high reasoning effort.

- **Better and cheaper than the first-party harnesses.** Freehand beat Codex, Claude Code and Gemini CLI in all 11 settings, by 5.1 points on average, while cutting mean cost per task by 49% ($3.73 vs $7.34). Per setting, the savings ranged from 30% to 74%.
- **Ahead of the third-party harnesses too.** Averaged over the ten GPT-6-astra and Claude Opus 5.5 settings, Freehand scored 63.2% at $3.23 per task. First-party harnesses scored 58.4% at $6.70, Pi 59.3% at $4.49, DeepSeek Harness 57.4% at $12.76 and OpenCode 56.8% at $5.16.
- **Faster.** Average runtime was 31.7 minutes per task, the fastest of the group. In a controlled side by side rerun, the other harnesses took 17% to 62% longer.
- **Far fewer tokens.** Codex sends about 15.1K tokens of prompt and tool definitions on every turn. Freehand sends about 0.35K. Total input tokens dropped 44% to 91% compared with the first-party harnesses.
- **Fixed timeouts are expensive.** On one Terminal-Bench 4 task, a harness with a hardcoded 30 second timeout made 334 polling calls and spent $70.77. Freehand set its own timeout, waited, and finished in 42 calls for $2.28.

![Average score, cost per task and runtime by harness](./assets/fig3.png)

*Figure 3 from the paper: mean score, per-task cost and normalized runtime across the ten GPT-6-astra and Claude Opus 5.5 settings. The score axis starts at 50. Source: Zeng et al., [arXiv:2612.02442](https://arxiv.org/abs/2612.02442).*

## Reaction 1: Running work for less is a win

I like running work that is cheaper. If Freehand is a harness that lets me do my work for less, that's a win, plain and simple.

What I like is where the savings come from. The paper traces most of it to removing the prescribed workflows and the stack of tools. When they put Codex's prompt and tools back into Freehand, cost went up 53% on Terminal-Bench 4 and 68% on Agents' Last Exam, and accuracy went down. Letting the model manage its own memory saved more on the long tasks.

## Reaction 2: It has to work in my real workflows

My hesitation is simple. This needs to be tested in my real workflows before I know if it actually works with how I like to get things done. A new harness is meaningless to me if I can't fit it into my workflow.

Benchmarks run in clean, isolated containers. My day is Fabric workspaces, semantic models, Git repos and a whole bunch of agents I've already built. What does that look like when the only tool is bash? I'm not sure yet. That's the test.

There's also a catch in the paper itself. On lower-tier models, the first-party harnesses win. Codex, Claude Code and DeepSeek Harness beat Freehand by 5.1 to 6.7 points on smaller models. So the cheaper harness pays off when you run a frontier model. If part of your workflow runs on smaller models to save money, test before you switch.

![Crutch to cage: first-party harness vs Freehand by model tier](./assets/fig5.png)

*Figure 5 from the paper: on three lower-tier models, the first-party harness beats Freehand by 5.1 to 6.7 points. On three frontier models, Freehand wins. Source: Zeng et al., [arXiv:2612.02442](https://arxiv.org/abs/2612.02442).*

## Reaction 3: So why do I still struggle with Copilot

I'm glad this research is coming out now. But if Microsoft Research can show agents doing better with a lighter harness, why do I still struggle to use Copilot? I feel like there's a real gap in agentic tools right now, across a lot of products.

One part of the paper hit home. Heavy harness prompts made an agent refuse a harmless science task, and in another case stop on the first turn to ask the user for a PDF it could have found another way. Freehand completed both. I've felt that kind of friction. To be clear, the paper did not test Copilot. It tested Codex, Claude Code, Gemini CLI and a few open source harnesses. But the lesson is general, and I'm hopeful these learnings from Microsoft Research make their way into Copilot and make it more useful.

![Case studies of harness preset bottlenecks](./assets/fig7.png)

*Figure 7 from the paper: specialized tools, fixed timeouts and heavy prompts each slow down or block a frontier model. Source: Zeng et al., [arXiv:2612.02442](https://arxiv.org/abs/2612.02442).*

## FAQ

### What is an agent harness?

An agent harness is the loop around a language model. It sends the model context, runs the actions the model chooses, and returns what happened. Codex, Claude Code and Gemini CLI are harnesses.

### How much cheaper is Freehand?

In the paper, Freehand cut mean cost per task by 49% compared with each model's first-party harness, $3.73 vs $7.34, with savings from 30% to 74% per setting.

### Does Freehand work better with every model?

No. On lower-tier models, the first-party harnesses beat Freehand by 5.1 to 6.7 points on Terminal-Bench 4. The gains showed up on frontier models.

### Did the Freehand paper test Microsoft Copilot?

No. The paper audited GitHub Copilot CLI's design but did not benchmark it. The head to head tests used Codex, Claude Code, Gemini CLI, OpenCode, Pi, DeepSeek Harness and mini-swe-agent.

## Keep up with this

Tommy and I talk about agents, Fabric and Power BI every week on Explicit Measures. [Subscribe on YouTube](https://www.youtube.com/@PowerBITips) and check out the [podcast](/podcast/). Have you tried running agents with a lighter harness? Tell me what you found.

*All figures are reproduced from Zeng, Zhao, Tian, Yang, Dai, Liu, Qiu, Zhuang, Zhu and Luo, "Freehand: The Bitter Lesson Comes to Agent Harnesses," [arXiv:2612.02442](https://arxiv.org/abs/2612.02442), 2026.*
