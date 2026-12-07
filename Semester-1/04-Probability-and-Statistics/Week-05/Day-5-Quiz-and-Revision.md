# Statistics Week 5, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on outliers, z-scores and percentiles.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it. And a look back at the first five weeks: **describing data**.
- **Next week:** a new part of the course: **probability**. Not "what happened?" but "what's **likely** to happen?"

## Our story: Ask why (Statistics, Chapter 25)

The quiz came back on Thursday: **24/24**.

Zarak looked at it for a long time. No red ink at all, except a small tick at the bottom, and two words in Sir Javed's careful handwriting: *Well done.*

Sana had 24 too, as usual. Imran had 22, his best ever, and walked round the classroom showing everyone, including Sir Javed, who had marked it.

That evening, Zarak opened his mistake diary. There was no mistake to write. But he'd written a "one thing" every Friday for four weeks, and he didn't want to stop now.

He thought about the week. The house with forty-one people. The smudged 8.4. The hollow brick. Palwasha in Part C, walking an hour to school, an outlier on the box plot: not a mistake, a little girl. Every time, the outlier had been a **question**, and the answer had mattered.

He wrote:

*An outlier is a question. Ask why.*

Then he read all five. *Underline the key word. The frame. Does it make sense? Which kind? Ask why.* Four of them were about not making mistakes. The fifth was different. It was about being curious.

He had a feeling that the fifth was the one Sir Javed cared about most.

> **Big question for you:** Zarak's first four "one things" are about avoiding mistakes. The fifth is about curiosity. Which matters more for a scientist: never making mistakes, or always asking why? Can you have one without the other? Which do schools usually reward?

---

## Part 1: Revision (20 minutes)

### Week 5 in one page

| Day | The big ideas |
|---|---|
| 1 | **Fences**: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR. Outside = **outlier**. **Modified box plot**: whiskers to the last values inside the fences; outliers as points. **What to do**: check; fix (or remove and say so) if a mistake; keep if real (use median and IQR, mention it, ask why); if unsure, report both. **Shape** from picture, box plot, mean vs median; box plots can't show two humps. **SOCS**: Shape, Outliers, Centre, Spread. The house of 41. |
| 2 | **z = (x − x̄) ÷ σ**: SDs above (+) or below (−) the mean; no units. Compare across groups, scales, times. \|z\| > 2 unusual, \|z\| > 3 very unusual. Big outliers inflate the SD (fences are better). **x = x̄ + zσ**. **Percentile rank** = number below ÷ n × 100. Q1, Q2, Q3 = 25th, 50th, 75th. Percent ≠ percentile. Black ram z ≈ +1.55, Kala +1.44. |
| 3 | Spotty: +0.4 among lambs, −0.68 among rams: **always say which group**. The smudge caught by fences and z. `z_scores.py` (sentinel and validation loops). |
| 4 | 20 problems. **Is high good?** (A fast race time has a negative z.) The hollow brick: 2.1 kg, z ≈ −3.4. |

### Quick self-test (out loud)

1. How do you find the fences? What makes a value an outlier?
2. How is a modified box plot different from an ordinary one?
3. What are the four steps for dealing with an outlier?
4. What does SOCS stand for?
5. What's the formula for a z-score? What does z = −2 mean?
6. Why can the |z| > 3 rule miss a very big outlier?
7. What's the difference between 80% and the 80th percentile?
8. Why must you always say which group a z-score is compared with?

### Your mistake diary

Read it from the first page. Five weeks, five "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator, ruler and squared paper. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. A data set has Q1 = 10 and Q3 = 20. The upper fence is
   (a) 30  (b) 35  (c) 25  (d) 45
2. A test has mean 60 and SD 5. The z-score of a mark of 70 is
   (a) 2  (b) 10  (c) −2  (d) 0.5
3. A z-score of −1.5 means the value is
   (a) 1.5 SDs above the mean  (b) 1.5 units below the mean  (c) 1.5 SDs below the mean  (d) at the 15th percentile
4. The best rule for finding outliers, when one huge value has made the SD very big, is
   (a) |z| > 3  (b) the range  (c) the mean ± 1 SD  (d) the 1.5 × IQR fences
5. "Your son is at the 80th percentile for height" means
   (a) he is 80% of the average height  (b) about 80% of boys his age are shorter than him  (c) 80 boys are shorter than him  (d) his z-score is 0.8
6. The upper quartile Q3 is the same as
   (a) the 75th percentile  (b) the 25th percentile  (c) the 50th percentile  (d) the 3rd value
7. A box plot **cannot** show
   (a) the median  (b) outliers  (c) two humps  (d) the IQR
8. A data set has mean 50 and SD 10. The value with z = −2 is
   (a) 48  (b) 70  (c) 52  (d) 30

### Part B: Short answers (10 marks, 2 each)

1. Find the fences for: 6, 14, 15, 16, 17, 18, 19, 20, 32. Which values are outliers?
2. A test has mean 72 and SD 6. Find the z-scores of 81 and 57. Is either unusual?
3. Imran scored 30 out of 40 in maths (class mean 24, SD 4) and 60 out of 100 in physics (class mean 50, SD 5). Which was his better result, compared with his class? Show your working.
4. 20 students' marks, sorted: 5, 7, 8, 9, 10, 11, 11, 12, 13, 14, 15, 15, 16, 17, 18, 18, 19, 20, 21, 24. Find the percentile rank of a mark of 15, and of 20.
5. Men's heights in a district have mean 165 cm and SD 6 cm. Find the height with z = 2, and the height with z = −1.5.

### Part C: Palwasha's walk (6 marks)

Laila asked the 13 children in Class 2 at her school how long they walk to school (minutes):

```
5, 8, 10, 10, 12, 15, 15, 18, 20, 22, 25, 30, 60
```

(The 60 is Palwasha, who lives on the far side of the hill.)

(a) Find the five-number summary and the fences. Is 60 an outlier? (2 marks)
(b) Draw a modified box plot. (1 mark)
(c) The mean is 19.2 minutes and σ ≈ 13.6 minutes. Find the z-score of 60. Is it "very unusual" by the |z| > 3 rule? (1 mark)
(d) Is the 60 a mistake? Should Laila remove it? What should she do instead? (1 mark)
(e) Which pair (mean and SD, or median and IQR) should Laila use to describe a typical walk? Write the sentence. (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. A z-score without a sign, or a box plot without a labelled scale, loses 1 mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 5, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 6 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, writing every formula with numbers |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week, and the first part of the course

1. Tick **Week 5** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the fifth stone in the Statistics jar.
4. **Look back.** You've finished **Part 1: describing data**. On one page, write the five weeks as five lines: what you can do now that you couldn't before. Keep the page. You'll need these skills in every week that follows.

---

## Checklist: tick when done

- [ ] Read "Week 5 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 5 in the README, and put a stone in the jar.
- [ ] Wrote my one-page look back at Weeks 1 to 5.

## Skill tip

**The describing checklist.** For any data set, from now on, in this order: (1) **draw** it (dot plot, histogram or stem-and-leaf); (2) **sort** it and find the five-number summary and fences; (3) look for **outliers** and ask why; (4) choose your **pair** (mean and SD, or median and IQR) from the shape; (5) write **SOCS**, in context. Five steps, and you can describe anything.

## Study tip

**Teach the five weeks.** Take your one-page look back, and explain it out loud, in five minutes, to anyone who'll listen. One minute per week. If you can't explain a week in a minute, that's the week to re-read before the midterm in Week 8.

---

## Connections: how today links to everything else

- **Weeks 1 to 5:** collecting, drawing, centre, spread, and unusual values: the whole of **descriptive statistics**.
- **Week 6:** probability: from "what happened?" to "what's likely?"
- **Week 8:** the midterm covers Weeks 1 to 7.
- **Week 12:** the normal distribution makes the 2-SD rule and z-scores exact.
- **ICT Week 10:** spreadsheets can find quartiles, SDs and z-scores for a thousand values. You now know what they mean.

## End of Statistics, Chapter 25

On Saturday, Zarak put the fifth stone in the Statistics jar.

Laila was there, and Shahzeb, and Baba, who had started coming to watch, though he pretended he was only passing.

"Five," said Shahzeb, who could count, and liked to prove it.

"Five weeks," said Zarak. "And that's the end of the first part. Describing. Next week, a new part starts."

"What's the new part?" said Laila.

Zarak had looked ahead in the course, the night before. "Probability. Chances. What's **likely** to happen, before it happens."

Baba, by the door, made a small sound. "Like the weather," he said. "Like whether a ewe will have twins. Like whether the snow will come early." He looked at the jar. "I've been guessing those things all my life."

"Now you'll have numbers for them," said Laila.

Baba considered this. "Numbers for guesses," he said slowly. "Hmph." But he stayed by the door a moment longer than he needed to, looking at the five stones, and Zarak could tell he was interested.

At the bottom of the jar, the five stones sat together: grey, white, dark, a speckled one from the stream, and a small, perfectly round one that Shahzeb had chosen and insisted on. No average stone. No outlier. Just five weeks.

---

## A word for you

Five weeks ago, you didn't know what a variable was. Now you can collect data honestly, draw it in six different ways, find its centre and spread, catch outliers, measure how unusual any value is, and write a full description in plain words. That's **descriptive statistics**, and many people use it every day in their jobs without knowing half of what you know. Next week, the story turns from what **has** happened to what **will** happen. Welcome to probability.

---

## Notes (hard words explained)

- **Descriptive statistics:** the part of statistics that describes and summarises data: tables, charts, averages, spread.
- **Probability:** the study of chance: how likely things are to happen.
- **Curious:** wanting to know or learn things; always asking "why?"
