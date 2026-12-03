---
title: "Earned Autonomy"
subtitle: "A four-rung framework for deciding when AI is allowed to act inside an industrial plant"
date: 2026-11-28
track: "Industrial AI"
read_time: "9 min read"
summary: "Autonomy is not a feature you buy. It is a permission you grant, one decision type at a time, against evidence you can audit, and that you can take back."
image: /assets/notes/earned-autonomy/figure-1-ladder.png
---

The debate about AI in industrial plants is usually framed as a yes-or-no question. Should we let the machine make the call? That is the wrong question. The useful question is narrower and harder: which decisions has this AI earned the right to make, in this plant, on the evidence we have today?

I call the answer earned autonomy. It treats autonomy not as a feature you buy, but as a permission you grant, one decision type at a time, against evidence you can audit, and that you can take back the moment the evidence weakens.

## Why both extremes fail
Plants already know what happens when humans are left to absorb more signal than they can handle. On 24 July 1994, at the Texaco refinery in Milford Haven, Wales, the UK Health and Safety Executive found that in the last 11 minutes before the explosion, two operators had to recognise, acknowledge and act on 275 alarms. Twenty-six people were injured. Among the key factors the HSE identified: too many alarms, poorly prioritised.

The industry responded with benchmarks. EEMUA 191, first published in 1999, and later ISA-18.2 (2009) and IEC 62682 (2014) converged on a long-term average of no more than about one alarm per operator every ten minutes in steady operation. ISA-18.2 guidance treats roughly 150 alarms a day as very likely acceptable and roughly 300 as the maximum manageable. Yet industry white papers still describe plants where operators face more than 2,000 alarms a day.

Now add AI. A predictive system that detects more faults earlier is valuable, but if every detection lands on an operator's screen, we have rebuilt Milford Haven with better maths. The opposite extreme, letting a model act on equipment because its accuracy looked good in a pilot, fails differently: nobody can say why it acted, nobody signed for the risk, and the first bad action ends the programme. One extreme drowns the human. The other removes the human before trust exists.

## Levels describe autonomy. They do not grant it.
We are not short of autonomy scales. Sheridan and Verplank proposed ten levels of automation in 1978, and Parasuraman, Sheridan and Wickens extended the idea in 2000 by separating the type of task automated from the level of automation. SAE J3016 gives the automotive world six levels, from Level 0 (no automation) to Level 5 (full driving automation).

These taxonomies are useful for describing what a system does. They say little about how a system should move from one level to the next inside a specific operation. Sheridan himself later cautioned that levels of automation were never meant to be a prescription for design. A plant needs something more practical: a ladder, the evidence required to climb each rung, and a rule for climbing back down.

## The framework: four rungs
![The Earned Autonomy ladder: Shadow, Recommend, Bounded action, Governed autonomy](/assets/notes/earned-autonomy/figure-1-ladder.png)

*Figure 1. The Earned Autonomy ladder. Each rung changes what the AI may do and what the human is accountable for.*
{: .caption}
- **Rung 1, Shadow.** The AI watches, predicts and records what it would have recommended. Nothing reaches the operator as an instruction. This is where the model proves itself against the plant's real history and real operating conditions, at zero operational risk.

- **Rung 2, Recommend.** The AI proposes a specific, named action (for example, replace a bearing before a stated date) with a confidence level and the cost of waiting. A person approves, edits or rejects every recommendation. The edits matter: they are the training signal for trust.

- **Rung 3, Bounded action.** The AI executes pre-approved playbooks inside hard limits: raise a work order, reschedule lubrication, nudge a setpoint within a narrow band. Humans own the playbooks and can veto, and checkpoints sit at any threshold that matters for safety or quality.

- **Rung 4, Governed autonomy.** The AI acts inside a policy envelope. Every action is logged with the policy that permitted it, the data it used and the outcome. Humans stop approving individual actions and start governing the policy itself.

Two design choices make the ladder work. First, autonomy is granted per decision type, not per plant. The same AI can sit on rung 3 for lubrication scheduling and on rung 2 for gearbox replacements. Second, the human role never disappears. It moves from doing, to approving, to vetoing, to governing.

## The gates: evidence, not enthusiasm
![The three evidence gates between the rungs](/assets/notes/earned-autonomy/figure-2-gates.png)

*Figure 2. Each move up the ladder requires evidence. Any rung can be withdrawn if that evidence degrades.*
{: .caption}
- **Gate A, Shadow to Recommend:** the model has been backtested on this plant's own failure history, and engineers have reviewed its precision and lead time. A vendor's accuracy figure from someone else's plant does not count.

- **Gate B, Recommend to Bounded action:** a sustained share of recommendations is accepted without modification, and false alarms are trending down. I consider recommendations accepted without modification the single most honest metric in industrial AI, because it measures whether experienced people trust the output enough to act on it unchanged.

- **Gate C, Bounded action to Governed autonomy:** a run of bounded actions with no adverse outcome, a tested rollback path, and an independent safety review. Each plant sets its own thresholds; what matters is that they are written down before the climb, not after.

The rule that makes this a governance framework rather than a roadmap is demotion. If precision falls, if acceptance drops, or if the process changes (a new raw material, a rebuilt line, a new operating regime), the affected decision type drops a rung automatically. Autonomy that cannot be revoked was never governed.

## Where to start: frequency versus consequence
![Decision frequency versus consequence matrix](/assets/notes/earned-autonomy/figure-3-matrix.png)

*Figure 3. Autonomy should grow first where decisions are frequent and the cost of a wrong call is low.*
{: .caption}
The quickest wins sit bottom right: decisions made often, where a wrong call is cheap and reversible. Lubrication scheduling, work-order drafting and small setpoint adjustments inside a narrow band generate the volume of evidence needed to climb quickly. Frequent but high-consequence decisions, such as load shedding or quality-critical setpoints, stay at Recommend for longer. Rare, high-consequence decisions, such as shutdowns, overhauls and anything touching a safety instrumented system, stay with people.

One boundary is non-negotiable at every rung. Safety instrumented systems designed under IEC 61511 must remain independent of the AI layer. The AI may recommend that a protective function be reviewed. It must never be able to bypass or override one.

## Regulation is moving the same way
This is not only good engineering; it is where governance is heading. NIST's AI Risk Management Framework 1.0, released on 26 January 2023, organises AI risk work into four functions: Govern, Map, Measure and Manage. The ladder maps cleanly onto it: the gates are Measure, demotion is Manage, and the policy envelope at rung 4 is Govern.

In Europe, the EU AI Act (Regulation 2024/1689) makes human oversight one of the core obligations for high-risk AI systems. Following the 2026 Digital Omnibus amendments, those obligations now apply from 2 December 2027 for stand-alone high-risk systems and 2 August 2028 for AI embedded in regulated products. Whether a given plant application is classed as high-risk is a legal question for each operator, but the direction is clear: being able to show who could intervene, when, and on what evidence will become a normal expectation.

## Three objections I hear, and my answers
**"Our model is highly accurate. Why make it wait?"** Accuracy measured on a test set tells you how the model performs on data it was given. It does not tell you how it behaves on your kiln after a refractory change, or on your mill after a new ore blend. The Shadow rung is cheap insurance: it costs nothing in operations and it surfaces the conditions under which the model is wrong before anyone acts on it.

**"This will slow adoption down."** In my experience the opposite is true. Programmes stall when the first bad action destroys trust and the plant switches the system off. A visible ladder with written gates gives operations leaders something to say yes to, because they can see exactly what they are approving and how to reverse it.

**"Who is accountable when the AI acts?"** The people who approved the policy. That is why rung 4 is called governed autonomy. Accountability does not transfer to software; it moves from approving individual actions to owning the rules, the thresholds and the demotion triggers. If no one is willing to sign the policy, the decision type is not ready for rung 4.

## What to do on Monday
1. **List decision types, not use cases.** Write down the twenty most frequent maintenance and operating decisions in one area of the plant.

2. **Place each on the matrix.** Score frequency and consequence with your operations and safety leads in the room.

3. **Start everything in Shadow.** Even a mature model earns its first rung on your own data.

4. **Write the gates before you climb.** Agree the evidence for each move and the conditions for demotion, and sign them off.

5. **Log every action against a policy.** If you cannot show why the AI acted, it should not be acting.

Plants do not need AI that is bold. They need AI that is accountable, and that earns more room to act every month it proves itself. Autonomy, like trust between people, is built in small steps and lost in one. A plant that designs for that reality will move faster than one that bets on a single leap.

---

### About the author

*Chaitanya Bulusu is an industrial AI leader with about 20 years in industrial automation. He is a Senior Member of ISA, serves on two AIST technology committees, and writes about frameworks for scaling AI safely in heavy industry at bulusuhub.com.*

### Sources

1. UK HSE, Better alarm handling (information sheet, Milford Haven 1994). <https://www.slideshare.net/slideshow/alarm-information-sheet/93287721>

2. UK HSE, The explosion and fires at the Texaco Refinery, Milford Haven, 24 July 1994. <https://www.hse.gov.uk/comah/sragtech/casetexaco94.htm>

3. ABB, SCADA Alarm Management white paper (EEMUA 191 and ISA-18.2 targets). <https://library.e.abb.com/public/72f20c70c7b44d889d463db81df5c38d/SCADA%20Alarm%20Management%20White%20Paper.pdf>

4. Yokogawa / Control Engineering, Implementing Alarm Management per ANSI/ISA-18.2. <https://www.yokogawa.com/ca/library/resources/media-publications/implementing-alarm-management-per-the-ansi-isa-182-standard-control-engineering>

5. ABB Review, alarm load in industrial plants. <https://library.e.abb.com/public/0d024150cfb0dfd0c125728b0036f2be/20-23%201M703_ENG72dpi.pdf>

6. Chemical Engineering, Alarm Management by the Numbers. <https://www.chemengonline.com/alarm-management-numbers/>

7. SAE J3016_202104, Taxonomy and Definitions for Driving Automation Systems. <https://saemobilus.sae.org/content/j3016_202104>

8. Parasuraman, Sheridan and Wickens (2000), A model for types and levels of human interaction with automation. <https://vufind.lboro.ac.uk/PrimoRecord/cdi_ieee_primary_844354>

9. Johnson, Bradshaw and Feltovich, Tomorrow's Human-Machine Design Tools (on Sheridan's caution). <https://arxiv.org/pdf/2003.00326v1>

10. NIST, AI Risk Management Framework 1.0 (January 2023). <https://nist.gov/news-events/news/2023/01/nist-risk-management-framework-aims-improve-trustworthiness-artificial>

11. Steptoe, EU AI Act amendments enter into force (high-risk dates). <https://www.steptoe.com/en/news-publications/steptechtoe-blog/eu-ai-act-amendments-enter-into-force.html>
{: .sources}
