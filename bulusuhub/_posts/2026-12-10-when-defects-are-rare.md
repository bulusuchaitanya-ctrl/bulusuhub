---
title: "When Defects Are Rare, Teach the Model What Good Looks Like"
subtitle: "A short summary of my Vision Systems Design article on choosing between anomaly detection and supervised classification"
date: 2026-12-10
track: "Physical AI"
read_time: "3 min read"
summary: "A defect model can score 99% in testing and still miss the first new flaw on the line. My Vision Systems Design article on why rare defects change the choice of deep learning approach, in brief."
---

I wrote a longer piece for *Vision Systems Design* on a question every inspection team eventually hits: when good lines produce very few defects, which deep learning approach should you start with? Here is the short version.

**See the full article on [vision-systems.com](https://www.vision-systems.com/nextgen/deep-learning-software/article/55424395/anomaly-detection-vs-supervised-classification-choosing-a-deep-learning-approach-when-defects-are-rare).** The link opens Vision Systems Design in a new tab.

## The problem: a well-run line starves a supervised model

A supervised classifier learns from labelled examples of each defect. That works when a line is producing plenty of the same reject. On a well-run line, defects are rare and keep changing shape. A model can then post an excellent test score simply by calling almost everything good, and still pass the first new flaw it has never seen. Synthetic defects and long labelling sessions help less than teams hope.

## The reframe: learn what good looks like

Anomaly detection trains only on verified good parts and flags anything that departs from that baseline. It can go live quickly, because good parts are the one thing a healthy line has in abundance. Its weakness is judgment: it knows something is unusual, not what it is, and it is sensitive to changes in light and setup that have nothing to do with the part.

## The checks that matter before you trust a model

The article treats the station as a chain that breaks at its weakest link. Look at catch rate and false rejects together, whether the verdict arrives before the reject gate, how the model holds up as lamps age and materials change, whether it actually drives the PLC and diverter, and how long until nobody needs to watch it.

## How to choose on a real line

Three physical facts usually decide it: what the reject mechanism needs to know, how controlled the lighting and part handling are, and how many verified defect examples you already have. With very few, start with anomaly detection, hold and save every flagged part, and add a supervised classifier behind it once a real defect library has built up.

## Before you buy or build

Ask for three proofs from a running line: real performance, real robustness as conditions change, and a clear account of what happens to rejected parts when nobody intervenes. Without all three, you may be looking at a demo.

---

*This is a summary of my article "Anomaly Detection vs. Supervised Classification: Choosing a Deep Learning Approach When Defects Are Rare," published by Vision Systems Design on 10 December 2026. See the full article on [vision-systems.com](https://www.vision-systems.com/nextgen/deep-learning-software/article/55424395/anomaly-detection-vs-supervised-classification-choosing-a-deep-learning-approach-when-defects-are-rare).*
