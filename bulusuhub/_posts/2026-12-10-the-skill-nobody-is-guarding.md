---
title: "The Skill Nobody Is Guarding"
subtitle: "The WEF Future of Jobs Report 2027 found the AI risk employers see most and fix least. Inside a plant, it is the one that bites hardest."
date: 2026-12-10
track: "Industrial AI"
read_time: "6 min read"
summary: "53% of employers see AI eroding their workforce's skills. Only 29% are doing anything about it. In a plant, that gap decides whether a wrong model gets caught or gets obeyed."
linkedin: |
  53% of employers say AI is eroding their people's skills.
  Only 29% are doing anything about it.

  That gap comes from the WEF Future of Jobs Report 2027, released this month. 1,500+ employers. 24 million workers.

  Of the four AI risks they tracked, skill erosion is the one most often seen and least often fixed. In every single industry.

  The widest gap: electricity. 71% see it. 14% act on it.

  In an office, eroded skill means a slower email when the tool is down.

  In a plant, the operator IS the fallback for the AI.

  Lisanne Bainbridge saw this coming in 1983. Automate the routine, and people stop practising the skill they need for the rare moment the automation fails.

  AI speeds it up. It takes the judgment, not just the routine. And the better the model performs, the less reason anyone has to think.

  Three moves I'd make this quarter:
  → Put skill erosion on the risk register, with a named owner
  → Run "advisory off" shifts in stable conditions, the way pilots fly manual
  → Have operators log their call before the AI shows its own

  You can't verify what you no longer understand.

  Full piece, with all five moves and the data, linked below.

  Is anyone in your plant measuring this yet?
---

The World Economic Forum released its Future of Jobs Report 2027 this month. It rests on a survey of more than 1,500 large employers across 28 industries and 55 economies, representing over 24 million workers, fielded between May and September 2026.

Most of the coverage will go to the big numbers. Employers expect about 217 million jobs to be created and 128 million displaced by 2032, a net gain of 89 million. AI literacy now tops the list of core skills. Process automation specialists are the second fastest-growing role in the survey, expected to grow 43%, with IoT specialists at 35%.

I want to talk about a smaller number, on page 99.

## The risk everyone sees and nobody owns

The survey asked employers about four AI-related workforce risks, and whether, by 2032, they expect to ignore each one, observe it without acting, or actively mitigate it.

| AI-related workforce risk | Observing only | Mitigating |
|---|---|---|
| Misuse or harmful use of AI by employees | 36% | 47% |
| Unreliable AI outputs in work processes | 41% | 43% |
| Accountability and governance gaps | 40% | 41% |
| **Workforce skill erosion** | **53%** | **29%** |

*Share of employers, 2027 to 2032. "Observing only" means observing the risk but not yet addressing it. Source: WEF Future of Jobs Report 2027, Figure 5.14.*
{: .caption}

For three of the four risks, action roughly keeps pace with awareness. Skill erosion is the exception. The report calls it the widest cross-industry action gap: in every industry surveyed, more employers observe it than mitigate it. The gap is largest in electricity, where 71% of employers report observing the risk and only 14% expect to be actively mitigating it.

That is the sector where a wrong call can take out a grid.

## Why plants should worry most

In an office, an eroded skill costs you a slower draft on the day the tool is down. In a plant, the human is not a user of the AI. The human is its fallback.

None of this is new. In 1983, the cognitive psychologist Lisanne Bainbridge published a short paper in *Automatica* called "Ironies of Automation", written about process control. Her argument: once the routine work is automated, operators stop practising the skills they need for the rare, critical moment when the automation fails. So they need more training, not less. More than forty years on, it is still widely cited.

AI advisory systems sharpen the irony, because they take over judgment, not just routine.

Picture a kiln operator. Ten years ago he read the flame, the kiln drive load and the burning zone temperature, and knew something was off before the analyser did. Today an advisory model suggests fuel and fan setpoints, and he approves them. He accepts 95% of recommendations. On the vendor dashboard, that looks like success.

Then, three years in, the raw mix shifts or a sensor drifts, and the model gives confident, wrong advice. The question that matters that night is simple: is there anyone left on shift who can tell?

Here is the uncomfortable part. The better the AI performs, the faster the skill decays, because there is less reason to think. A high acceptance rate can mean a good model. It can also measure how little the crew practised that week. The dashboard cannot tell you which.

## The report's own logic points the same way

Two details in the WEF findings make this sharper.

First, employers expect roughly four in 10 roles to use AI under human oversight by 2032, and a further 38% to involve more autonomous deployment. Human oversight is only as good as the human doing it.

Second, employers expect new tasks to emerge: interpreting AI-generated insights, orchestrating human-AI teams, and verifying and governing AI outputs. Every one of those tasks assumes the person still understands the process underneath. You cannot verify what you no longer understand.

The report also notes emerging evidence that whether AI builds or erodes unaided skill depends on the worker's prior expertise and on how the AI is used. That is the useful part. Erosion is not inevitable. It is a design choice, mostly made by default.

## Five moves for plant leaders

**1. Put skill erosion on the risk register, with a named owner.** Today it usually belongs to nobody. Operations assumes it is a training matter, training assumes it sits with the vendor, and the vendor is measured on uptime. A risk without an owner is a risk being observed, which is exactly the 53%.

**2. Schedule manual reps.** Aviation faced this first. In January 2013 the US FAA issued a safety alert (SAFO 13002) encouraging airlines to promote manual flight operations, after an analysis of flight data found an increase in manual handling errors. The plant equivalent: planned periods, in stable conditions, where the crew runs the unit with the advisory layer switched off, or simulator sessions built from the plant's own upset history.

**3. Predict before you reveal.** Ask the operator to log their own call before the system shows its recommendation. The disagreement rate becomes a live gauge of two things at once: model drift and crew skill. It costs a few seconds per decision.

**4. Measure override quality, not acceptance rate.** Track the overrides that turned out to be right. If that number falls while model accuracy holds flat, the model has not improved. The crew may have stopped looking.

**5. Capture the veterans before they leave.** Many plants are rolling out AI just as their most experienced operators approach retirement. Use the rollout to record why those operators deviate from a recommendation. Their reasons become both a validation set for the model and a curriculum for the next shift.

## The other half of earned autonomy

In [Earned Autonomy](/notes/earned-autonomy/) I argued that AI should earn the right to act, one decision type at a time, on evidence you can audit, and that you can take back the moment the evidence weakens.

This is the other half of that bargain. Taking autonomy back requires people who can still do the job. If nobody on shift can run the unit without the model, the permission can no longer be revoked. At that point the autonomy was never earned. It was abandoned.

The WEF frames skill erosion as a gap between recognition and action. In a plant, closing that gap is cheap now. It gets very expensive on the night the model is wrong.

---

**Sources**

- World Economic Forum, *Future of Jobs Report 2027* (December 2026): Key findings; section 5.3 and Figures 5.14 and 5.15; industry profiles. [weforum.org](https://www.weforum.org/reports/the-future-of-jobs-report-2027/)
- Bainbridge, L. (1983). "Ironies of Automation." *Automatica*, 19(6), 775–779.
- US Federal Aviation Administration, SAFO 13002, "Manual Flight Operations" (4 January 2013).
