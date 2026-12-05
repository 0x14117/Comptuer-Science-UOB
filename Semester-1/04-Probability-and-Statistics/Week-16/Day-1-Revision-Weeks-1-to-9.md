# Statistics Week 16, Day 1: Final Revision, Part 1 (Weeks 1 to 9)

**Type:** Revision
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook (all of it), your mistake diary, your midterm paper and fix-it plan from Week 8, a calculator, a ruler, squared paper

---

## Welcome to the last week

No new topics this week. Fifteen weeks of statistics, and now we gather them together. Today, the first half: **describing data** (Weeks 1 to 5) and **chance** (Weeks 6, 7 and 9). Tomorrow, the second half: **distributions** and **inference**[N1] (Weeks 10 to 15), and your **final card**. Then a full practice paper, then the final test, then marking, and a look back at the whole road.

## Yesterday, today, tomorrow

- **Last week:** correlation and regression, eleven books, and a feed experiment started with the cup.
- **Today:** revise Weeks 1 to 9.
- **Tomorrow:** revise Weeks 10 to 15, and make your final card.

## This week's plan

| Day | What |
|---|---|
| **Day 1 (today)** | Revise Weeks 1–9: data, charts, averages, spread, outliers, z-scores, probability, conditional probability, counting, Bayes |
| **Day 2** | Revise Weeks 10–15: binomial, Poisson, normal, sampling, confidence intervals, tests, regression; make your **final card** |
| **Day 3** | A full **practice final** (with answers) |
| **Day 4** | **The final test** (2 hours 30 minutes, 70 marks) |
| **Day 5** | Mark it, understand every lost mark, open your note from Week 8, and look back |

## Our story: Fifteen stones (Statistics, Chapter 76)

On Monday, Sir Javed came in without his chalk.

He stood at the front of the room with his hands behind his back, and looked at them all for a long moment: Sana in the front row, Imran by the window (with his Statistics notebook open, which was still new enough that people noticed), Zarak in the middle.

"Fifteen weeks ago," he said, "on the very first day, someone in this room asked me a question. Who remembers it?"

"Imran did," said Sana. "Why walk three hours up a mountain to count seven people? Couldn't you guess?"

Everybody laughed, Imran too.

"So, Imran," said Sir Javed. "Fifteen weeks later. Could I have guessed?"

Imran thought about it, properly, which was also still new enough that people noticed.

"Not guessed," he said slowly. "But you could take a sample. A random one. And then say how sure you are. Like the lambs." He stopped. "But then the seven people might not be in it. And they'd still need their school."

Sir Javed looked at him for a long moment, and then nodded, as if Imran had given him something.

"That," he said, "is the best answer anybody has ever given me to that question." He picked up the chalk at last and drew four boxes in a row on the board, with arrows between them.

```
DESCRIBE  →  CHANCE  →  DISTRIBUTIONS  →  INFERENCE
 Wk 1–5      Wk 6–9       Wk 10–12          Wk 13–15
 What did     How likely  What shape        What can we say
 we see?      is it?      does chance       about everyone,
                          make?             from a few?
```

"That's the whole course," he said. "Four boxes. Every question in the final lives in one of them. When you read a question, first ask: **which box?**"

That evening, Zarak took the Statistics jar down from the shelf and, for the first time since Week 1, tipped it out onto the table.

Fifteen weeks: thirteen stones, two dice and a grain of maize. He lined them up in order, the way he remembered putting them in: the river stone from Week 1; the two dice from Week 6; Shahzeb's scratched **SAY WAT IT MEENS** from Week 8; the dark "probably not" stone from the vet's letter; the grain of maize from the middle of the board with nails; the grey stream stone, "a sample"; the ringed stone from where Baba's father washed the sheep; and last, Baba's blue-grey one, from the wall of the pen.

Laila sat down opposite, and picked up the first one.

"Week 1," she said. "Go."

"Data, variables, populations and samples. Categorical, numerical. Discrete, continuous. Stratified: some from each. Cluster: all from some."

She picked up the next one. "Week 2."

They went through all fifteen, and when Zarak got stuck (Week 5, the fences: was it 1.5 or 2?), Laila made him find it in his notebook, and write it on a piece of paper, and put the paper under the stone.

By the end, there were three pieces of paper on the table. Zarak looked at them.

"Three," said Laila. "Out of fifteen weeks. That's not bad."

"It's three marks I'd have lost," said Zarak, and put the stones back in the jar, one by one, in order.

> **Big question for you:** Each stone in the jar holds a week, and holding it brings the week back. Do you have objects like that: a photograph, a gift, a place, a smell, that bring back a whole time of your life? Why do you think our memories attach themselves to things?

---

## How to revise (the method for this week)

The same method as Week 8. For each block below:

1. **Read the summary** aloud.
2. **Cover it**, and answer the quick-fire questions **from memory**, on paper.
3. **Check** with [Answers.md](Answers.md), section **Day 1**.
4. Any question you got wrong, or weren't sure about: write it in your **weak spots** list (at the end of this page).
5. Then do the **warm-up problems** for that block, with full working, and check them.

Also: open your **Week 8 fix-it plan** and your **midterm paper**. The marks you lost then are the first places to look now.

> **The golden rule, one last time:** a number isn't an answer until you say what it means. Every warm-up ends with a **sentence**.

---

## Block 1: Describing data (Weeks 1 to 5)

- **Four steps:** ask, collect, analyse, answer (and say how sure).
- **Variables:** categorical (**nominal**, **ordinal**) or numerical (**discrete** = counted, **continuous** = measured). "Can I average it?"
- **Population** and **sample**; **parameter** (μ, σ, p) and **statistic** (x̄, s, p̂). **Census** vs survey.
- **Sampling:** simple random, systematic, **stratified (some from each)**, **cluster (all from some)**, convenience (avoid). **Bias** isn't fixed by a bigger sample.
- **Observational study** vs **experiment** (random allocation, a control group). Only an experiment shows **cause**. Watch for **confounding**.
- **Charts:** bar chart (gaps), pie chart (angle = f ÷ total × 360°), histogram (bars touch), stem-and-leaf (with a **key**), box plot. **Read the axis first.**
- **Averages:** mean (pulled by outliers), median (sort first; position (n + 1) ÷ 2), mode. Frequency table: **x̄ = Σfx ÷ Σf**. Combine groups with **totals**.
- **Spread:** range; **quartiles** and **IQR = Q3 − Q1** (n odd: leave the median out of both halves); **σ = √(Σ(x − x̄)² ÷ n)**, or √(Σx² ÷ n − x̄²); **s** divides by **n − 1**.
- **Outliers:** fences **Q1 − 1.5 × IQR** and **Q3 + 1.5 × IQR**. An outlier is a question: ask why.
- **Shape:** symmetric, skewed right (mean > median), skewed left. **SOCS:** shape, outliers, centre, spread.
- **z = (x − x̄) ÷ σ:** SDs from the mean; |z| > 2 unusual. Back again: **x = x̄ + zσ**.

### Quick-fire

1. Is the number of eggs a hen lays discrete or continuous? Is the weight of an egg?
2. One sentence each: a stratified sample, and a cluster sample.
3. Why can't a bigger sample fix bias?
4. The mean of a set of data is much bigger than its median. What shape is it probably?
5. In a frequency table, what do you divide Σfx by?
6. Q1 = 30 and Q3 = 40. Find the two fences.
7. What's the difference between σ and s?
8. A lamb has z = −2.5. Say what it means in words.

### Warm-up problems

**W1.** Seven Wagon trips to Mingora (minutes): 48, 52, 50, 55, 47, 51, 61.
(a) Find the mean, the median and the mode.
(b) Find Q1, Q3 and the IQR. Is 61 an outlier?
(c) Find σ.
(d) Describe the trips in two sentences, using SOCS.

**W2.** Sana got 47 in Statistics, where the class mean was 38 and the SD was 5. She got 42 in Calculus, where the class mean was 32 and the SD was 6. In which subject did she do **better compared with her class**? Show your working.

**W3.** Baba's feed experiment (Week 15): 18 ewes, 9 chosen by the cup for extra feed.
(a) Is this an observational study or an experiment? How do you know?
(b) Which ewes are the **control group**?
(c) Why are the forty years of flock books **not** enough to show that feed causes heavier lambs? Use the word **confounding**.

---

## Block 2: Chance (Weeks 6, 7 and 9)

- **Probability:** 0 to 1; equally likely outcomes: P(A) = number in A ÷ total. **Complement:** P(not A) = 1 − P(A). Two dice: **36** outcomes (red dice, blue dice).
- **Or:** P(A or B) = P(A) + P(B) − P(A and B). Mutually exclusive: no overlap.
- **Given:** P(A | B) = "**of the** B's, what fraction are A?" **Shrink** to B. **P(A | B) ≠ P(B | A).**
- **Independent:** P(A | B) = P(A), or P(A and B) = P(A) × P(B). Not the same as mutually exclusive.
- **Trees:** multiply **along**, add **between** paths. Without replacement: the second branches change. **At least one = 1 − P(none).**
- **Counting:** n!; **nPr** (order matters); **nCr** (order doesn't). Swap test.
- **Bayes:** P(A | B) = P(B | A) × P(A) ÷ P(B): **the path you want, divided by all the paths that end where you are.** Or imagine **1000 cases** and count. **Base rate:** a rare thing needs strong evidence. **Sensitivity, specificity, false positive.** The posterior becomes the next prior. The vet's test: P(sick | positive) ≈ 0.27.

### Quick-fire

9. Two dice. What is P(the sum is 10)?
10. P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2. Find P(A or B). Are A and B independent?
11. P(rain | late) = 0.6. Is P(late | rain) also 0.6? Why or why not?
12. A seed grows with probability 0.9. Four are planted. Find P(at least one fails).
13. How many ways can a captain and a vice-captain be chosen from 11 players? How many ways can 2 players be chosen to carry the water?
14. In one sentence: what is "base rate neglect"?
15. A test is "95% accurate", and the disease is very rare. Why might most positives still be healthy?

### Warm-up problems

**W4.** 80 students: did they study 6 or more hours for the midterm, and did they pass?

| | Passed | Failed | Total |
|---|---|---|---|
| 6+ hours | 30 | 2 | 32 |
| Less than 6 hours | 33 | 15 | 48 |
| **Total** | 63 | 17 | 80 |

(a) Find P(passed), and P(passed | 6+ hours).
(b) Find P(6+ hours | passed). Is it the same as (a)'s second answer?
(c) Are "passed" and "6+ hours" independent? Show how you know.
(d) Find P(6+ hours **or** passed).

**W5.** The cup chooses 9 of Baba's 18 ewes.
(a) How many different groups of 9 could the cup choose?
(b) Find the probability that **both** Torn Ear and Black Foot are chosen. (Use a tree: P(Torn Ear chosen), then P(Black Foot chosen | Torn Ear chosen).)
(c) Zarak weighs 3 of the 9 blue ewes, one after the other, to check the scale. In how many **orders** could he choose them?

**W6.** At Chacha's shop, 5% of second-hand power banks are faulty. Faheem's tester flags 90% of the faulty ones, but also flags 8% of the good ones.
(a) Imagine 1000 power banks. Fill in a table of counts: faulty or good, flagged or not.
(b) A power bank is flagged. Find P(faulty | flagged).
(c) Write a sentence to Chacha: should he throw away every flagged power bank?

---

## Your weak spots list

At the end of today, write a list on a fresh page with the heading **Weak spots: final**. For each quick-fire question or warm-up you got wrong or weren't sure about, write the topic and the week. Then add anything from your Week 8 fix-it plan that still feels shaky.

Keep the list short and honest. Tomorrow, you'll add Weeks 10 to 15. On Wednesday, before the practice paper, you'll read it once more.

---

## Checklist: tick when done

- [ ] Read both summaries aloud.
- [ ] Answered all 15 quick-fire questions from memory, then checked them.
- [ ] Did the 6 warm-up problems with full working and a sentence, and checked them.
- [ ] Looked again at my Week 8 midterm and fix-it plan.
- [ ] Started my "Weak spots: final" list.

## Skill tip

**Which box?** Before any question in the final, ask Sir Javed's question: which of the four boxes is it in? **Describe** (a mean, a chart, a z-score), **Chance** (a probability, a tree, Bayes), **Distributions** (binomial, Poisson, normal), or **Inference** (a confidence interval, a test, a regression line)? Naming the box tells you which page of your notebook, and which methods, to reach for.

## Study tip

**Old mistakes first.** Your mistake diary and your midterm paper are the best revision guide you have, because they were written by the one person whose mistakes matter in the final: you. Before you revise anything new, revise those.

---

## Connections: how today links to everything else

- **Week 8:** the same revision method, for the first half. Today's Block 1 and Block 2 are what the midterm tested.
- **Week 15:** observational studies and experiments came back: the eleven books, and the cup.
- **Tomorrow:** Weeks 10 to 15, which all stand on today's ideas: the mean and SD (Week 4), z-scores (Week 5), probability rules (Week 6), nCr (Week 7).
- **Calculus Week 16:** final revision there too. The same method works.

## End of Statistics, Chapter 76

Before bed, Zarak went out to the sheep pen, as he did every night now, to look at the blue ewes.

They were lying down in the straw, nine blue backs and nine white ones, all mixed together. In the dark, under the torch, you could hardly tell which was which. Torn Ear lifted her head and looked at him, chewing, and put it down again.

It had been a week. Nobody could see any difference yet. There wouldn't be any to see until spring, and even then, Zarak knew, the difference might be small, or nothing, or hidden by chance. Nine and nine. He'd worked out, in D20, that it might not be enough.

Baba came out with the lantern, and stood beside him.

"Eating well," he said. "The blue ones. They come to the trough first now. They know."

"They're not supposed to know," said Zarak.

"Sheep always know," said Baba. He held up the lantern, and they looked at the flock for a while together, in the cold.

"Your test," said Baba at last. "On Thursday. Will you be sure?"

Zarak thought about the stones on the table, and the three pieces of paper.

"No," he said. "But I'll know how sure."

Baba smiled in the dark. He'd heard that answer before.

---

## A word for you

Nine weeks of the course, revised in one evening. Some of it will have come back easily, and some will have faded, especially from the first weeks. That's normal: the faded parts come back much faster the second time. Write your weak spots list honestly. Tomorrow, the second half: distributions and inference, and the final card.

---

## Notes (hard words explained)

- **[N1] Inference:** using a sample to say something about the whole population, and saying how sure you are. Confidence intervals, hypothesis tests and regression are all kinds of inference.
