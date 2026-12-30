---
title: "Goodbye 2026, Welcome 2027: We Can Build Fast, but Can We Sell?"
date: 2026-12-30
description: "A year-end look at agentic coding, human review, forward deployed and product engineers, whether SaaS still matters in 2027, and what I built in Bangkok along the way."
tags: ["Agentic Coding", "AI Engineering", "Career", "SaaS", "Year in Review"]
---

# Goodbye 2026, Welcome 2027: We Can Build Fast, but Can We Sell?

In December I entered two browser games in a game jam. In one you drive a tuktuk through Bangkok traffic. In the other you soak strangers with a water blaster at Songkran.

Making games isn't my day job. I lead a tech team in Bangkok. Not long ago, two 3D games with voices and a soundtrack would have needed a small studio, or a lot more spare time than I have.

That's 2026 for me in one example. If you like making things, this is a golden age. I also think it's the year we found out that making things was the easier half.

## From one assistant to a swarm

For a while, AI-assisted engineering meant autocomplete with good manners. You typed, it guessed the next few lines, you pressed Tab.

Then the agents came. You describe a task, and the agent reads the repo, edits the files, runs the tests and comes back with a diff. This year many of us went one step further and ran several at once: one on the feature, one on the tests, another trying to break what the first two did.

Some companies do this at a scale I find hard to picture. In February, Stripe wrote that [over 1,300 pull requests a week](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) were being merged with no human-written code in them. People still reviewed every one.

I keep coming back to that last part.

## Somebody still has to read it

In September I wrote about [cognitive debt](/en/blog/cognitive-debt-agentic-sdlc), and my argument was that writing code got cheap while understanding it didn't. Now there's better data on it.

Two Harvard researchers, Fiona Chen and James Stratton, studied [655 companies and about 720,000 workers](https://fion.ac/jellyfish.pdf). After companies adopted coding agents, pull requests per worker went up about 36%. Finished Jira issues went up by around 14%, and the authors say even that number is statistically shaky. The time from sending code for review to merging it grew by 56%.

It's a working paper, and Jira issues are a rough way to measure anything. Still, I doubt many tech leads will be surprised. The code arrives faster, then it sits in a queue with someone's name on it.

I use AI for review too, and I'd recommend it. It's good at the boring checks, it doesn't get tired at the fortieth file, and it will happily argue with code that another agent wrote. I even built a small QA agent called [Nitpick](https://github.com/riz007/nitpick) around that idea.

But I treat it as the first reader. It can tell me a null check is missing. It can't tell me that the customer asked for something else, or that we agreed last month not to build it this way. And when something breaks, nobody calls the agent. So a person who understands the change approves it, and I don't see that going away in 2027.

## The job changed, and so did the job titles

My own year was a mix of roles. Tech lead, project manager, reviewer, and sometimes the person drawing boxes and arrows until everyone agreed on what the boxes meant.

Going from a diagram to a PRD is easy to treat as paperwork before the real work. With agents it is the real work. If the PRD is vague, a developer will come and ask you a question. An agent usually won't. It picks an answer and builds it, quickly and with full confidence, and you find out during review.

Job descriptions are catching up. Forward Deployed Engineer is the obvious one. Revelio Labs named it [their job of the year](https://www.reveliolabs.com/news/tech/forward-deployed-engineer-jobs-salary), counting fewer than 150 new postings in January 2025 and more than 7,500 in October 2026. I wrote about [what that role involves](/en/blog/forward-deployed-ai-engineer) back in May. The short version is that you sit with the customer, find the real problem, and build the thing that fixes it in their messy environment.

Product Engineer is the other title I keep noticing. I couldn't find a count I trust, so take this as an observation. It describes an engineer who owns the outcome as well as the ticket: talks to users, decides what's worth building, ships it, then checks whether anyone used it.

Good engineers were always doing some of this. What's new is that companies are writing it in the JD.

## Building got fast. Selling didn't.

Here's the number that stayed with me. RevenueCat says about [2,000 new subscription apps](https://www.revenuecat.com/state-of-subscription-apps) used to launch each month a few years ago. By early 2026 it was almost 15,000.

People didn't get seven times more evenings to try apps, or seven times more money to spend on them.

So you can build a SaaS in a weekend, and so can everyone else who had the same idea on Friday. Then Monday comes, and the questions are the old ones:

- Who has this problem badly enough to pay for it?
- How will they hear about you?
- Why would they trust a product that's three days old with their data?
- Who answers when it breaks?
- What does it cost you to run when they actually use it?

An agent can write you a landing page and fifty cold emails. The person receiving them has a full inbox already, much of it written by the same models.

I'm not above this. [Somtum](https://github.com/riz007/somtum), my memory tool for Claude Code and Codex, is on its third major version and has eight stars on GitHub as I write this. Shipping version three did not bring people to it. I suspect a lot of developers reading this have a Somtum of their own.

That's what I mean by productisation and commercialisation being the bottleneck. Pricing, onboarding, support, security questionnaires, invoices, a sales call where you mostly listen. None of it demos well, and it decides whether you have a business or a repo.

## Is SaaS still relevant in 2027?

I think so, though not every SaaS. I lead engineering for a SaaS platform, so allow for some bias.

The panic was real. In the first week of February, software stocks lost [more than $1 trillion in seven days](https://www.forrester.com/blogs/saas-as-we-know-it-is-dead-how-to-survive-the-saas-pocalypse/), by Forrester's count. Investors worried that agents would replace the people who fill the paid seats, and that customers would vibe code their own versions. The same Forrester article calls the death of SaaS overstated, and expects global SaaS spending to grow from $318 billion in 2025 to $576 billion in 2029.

Both can be true. The category can grow while plenty of products inside it disappear.

If your product is a nice form on top of a database, I'd be worried. A customer with one decent developer and an agent can build that, and it will fit them better than yours does.

But most companies don't want to own their payroll software, however cheap it is to generate. They'd have to host it, secure it, fix it, keep up with the law, and explain it to an auditor. When you pay for SaaS, a lot of the money goes to making all of that somebody else's problem. AI hasn't made that part cheap.

What I'd expect to hold up is software that knows one industry deeply, keeps the records people rely on, or carries responsibility that a customer doesn't want. What I'd expect to change is the per-seat price. If one person and five agents do the work of a team, charging by the chair stops making sense.

## What I built this year

Here are a few of the side projects, most of them open source.

- **[Pixel Bangkok](https://www.pixelbangkok.com)** is a pixel-art map of 20 × 20 km of the city, drawn from open data, in Thai and English. AI agents wrote most of the code while I set the rules and did the checking. [The story is here](/en/blog/pixel-bangkok-isometric-map).
- **[Tuktuk Rush: Bangkok](https://opengame.io/@riz007/tuktuk-rush-bangkok)** and **[Songkran Splash](https://opengame.io/@riz007/songkran-splash)** are my two entries for [OpenGame's first game jam](https://opengame.io/jam/1). Winners are announced on 11 January, so wish me luck. Tuktuk Rush is also on its way to phones.
- **[Gridwright](https://github.com/riz007/gridwright)** is an accessible data grid engine for React, tested at a million rows and now in beta.
- **[Ariamend](https://github.com/riz007/ariamend)** fixes accessibility problems and opens a pull request. The model suggests a fix, and ordinary code decides whether it passes.
- **[BodyFlow](https://bodyrx.vercel.app/)** shows how a medicine moves through the body, in 3D.

Two of these taught me the same thing: build a check that the AI can't talk its way past. On the map, a painted tile that moves a road gets thrown out. In Ariamend, a fix that breaks the build never reaches the pull request. If I had to keep one engineering lesson from 2026, it would be that one.

## My guesses for 2027

These are opinions. Come back next December and laugh at me.

1. **Review becomes a proper discipline.** Teams will plan review time the way they plan development time, and smaller pull requests will come back into fashion because people can't keep up otherwise.
2. **Running a swarm stops being impressive.** Everybody will have one. The better question will be what it costs, and how much of its output you kept.
3. **A lot of agent projects get cancelled.** Gartner predicted in 2025 that [more than 40%](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) would be gone by the end of 2027. I wouldn't bet against it.
4. **More engineers end up in customer calls.** Some will hate it. The ones who enjoy it will have a very good year.
5. **Small, focused SaaS does fine.** Fewer features, one industry, a person who picks up the phone.
6. **Juniors need us more than before.** If agents take all the easy tickets, we have to teach on purpose what those tickets used to teach by accident. I don't think our industry has worked this out yet.

## Goodbye, 2026

I don't miss writing boilerplate. I do think we lost something along with it. Being stuck on one bug for a whole afternoon was annoying, and it also taught you how to tell when an answer is wrong. That's most of what reviewing an agent's work is.

So my wish for 2027 is that we build a little less, finish a little more, and spend more time with the people who are supposed to use it.

Thank you for reading this year. If you're building something, tell one person about it before you add the next feature. I'll try to do the same.

Happy New Year from Bangkok. สวัสดีปีใหม่ and শুভ নববর্ষ!
