# Statistics Week 4, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a scientific calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on spread.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **shape and position**: a proper rule for **outliers**, **z-scores** (how many SDs from the mean), and **percentiles**. Is Kala, at 4.6 kg, unusually big?

## Our story: Which kind? (Statistics, Chapter 20)

The quiz came back on Thursday: **22/24**.

Two marks lost, and both for the same reason, though it took Zarak a while to see it.

In Part B, question 4, the five bags of rice were a **sample**, and the question said so, in the first line. He'd divided by n. Should have been n − 1. One mark.

In Part C, he'd found the quartiles of the seven maize plants and put the median **into** both halves, the way you do when n is even. But seven is odd. Q1 and Q3 both wrong. One mark.

He'd known both rules perfectly. He'd written them on his one-page sheet the night before. The formulas weren't the problem. The problem was the question he hadn't asked **before** the formula: *what kind of data is this?* Sample or whole group? Odd or even?

Sana had 23. Imran had 21 again, and wasn't bothered. "I'm not going down," he said. "That's the important thing. My standard deviation is very small."

That evening, Zarak wrote in his mistake diary:

*Before the formula: which kind? Odd or even? Sample or whole?*

Four weeks. Four one things. He read them all, from the beginning. *Underline the key word. The frame. Does it make sense? Which kind?* They were starting to look like a list of questions he could ask himself at the start of every problem, and again at the end. A checklist. His own.

> **Big question for you:** Zarak is building his own checklist, one mistake at a time. Pilots and surgeons use checklists for every flight and every operation, even after thousands of them, because experts make careless mistakes too. Why do you think experts still need checklists? What would be on **your** checklist for a statistics problem, so far?

---

## Part 1: Revision (20 minutes)

### Week 4 in one page

| Day | The big ideas |
|---|---|
| 1 | **Range** = max − min (fooled by outliers). **Quartiles**: sort; Q2 = median; Q1, Q3 = medians of the lower and upper halves (n odd: leave the median out). **IQR** = Q3 − Q1 (resistant). **Five-number summary**: min, Q1, median, Q3, max. **Box plot**: box Q1 to Q3, median line, whiskers to min and max, on a labelled scale. Compare **centre and spread**. Two buses: same mean, different spread. |
| 2 | **Deviations** x − x̄ add to 0. **Variance** σ² = Σ(x − x̄)² ÷ n; **SD** σ = √σ²: the typical distance from the mean. **Shortcut** σ² = Σx² ÷ n − x̄². **Tables**: σ² = Σfx² ÷ Σf − x̄². **Sample**: s divides by n − 1. Most values within **2 SDs**. Hook scale σ ≈ 0.23 kg, digital ≈ 0.009 kg. |
| 3 | New ewes and rams box plots. Ewes 0.26 → 0.38, rams 0.19 → 0.28; all lambs 0.42 → 0.48. **Two flocks in one**: a mixed group can be more spread than its parts. Skewed rain: median and IQR. `sd_five.py`. |
| 4 | 20 problems. **Shift** (add): same SD. **Stretch** (multiply): SD multiplied. Asad (reliable) or Bilal (risky), depending on the score. |

### Quick self-test (out loud)

1. How do you find Q1 and Q3 when n is odd? When n is even?
2. Why is the IQR resistant and the range not?
3. What are the five numbers in a five-number summary? How do you draw a box plot?
4. Why do we square the deviations?
5. What does the SD tell you, in words?
6. What's the shortcut formula for the variance? What mustn't you do when using it?
7. When do you divide by n − 1? What are σ and s on your calculator?
8. If you add 5 to every value, what happens to the mean and the SD? If you multiply every value by 2?

### Your mistake diary

Read it from the first page. Four weeks, four "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator, ruler and squared paper. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. The range of 3, 9, 4, 12, 7 is
   (a) 9  (b) 12  (c) 7  (d) 3
2. The interquartile range is
   (a) max − min  (b) Q3 − Q1  (c) Q2 − Q1  (d) the mean − the median
3. The measure of spread **least** affected by one huge outlier is
   (a) the range  (b) the SD  (c) the IQR  (d) the variance
4. The SD of 5, 5, 5, 5 is
   (a) 5  (b) 1  (c) 20  (d) 0
5. The deviations from the mean always add up to
   (a) n  (b) 0  (c) the mean  (d) the SD
6. If you add 4 to every value in a data set, the SD
   (a) goes up by 4  (b) is multiplied by 4  (c) doesn't change  (d) becomes 4
7. A box plot with a long right whisker and a short left whisker shows data that is
   (a) skewed right  (b) symmetric  (c) skewed left  (d) bimodal
8. A data set has mean 50 and SD 4. Almost all the values lie between
   (a) 46 and 54  (b) 42 and 58  (c) 50 and 58  (d) 0 and 100

### Part B: Short answers (10 marks, 2 each)

1. Find the five-number summary and the IQR of: 5, 8, 9, 12, 14, 15, 18, 21, 25, 30.
2. Use the table method to find the variance and the SD (σ) of: 1, 4, 5, 6, 9.
3. Find the mean and σ from this frequency table:

   | x | 1 | 2 | 3 | 4 |
   |---|---|---|---|---|
   | f | 2 | 3 | 4 | 1 |

4. A shop weighs a **sample** of 5 bags of rice: 1.02, 0.98, 1.00, 1.01, 0.99 kg. Find the mean and the sample standard deviation **s**. Why is s the right one to use here?
5. A test's marks have mean 60 and SD 8. (a) Every student is given 5 bonus marks. What are the new mean and SD? (b) Instead, every mark is doubled. What are the new mean and SD?

### Part C: Mamu's maize seeds (6 marks)

Mamu Sher Khan tried two kinds of maize seed. After four weeks, he measured the height (cm) of 7 plants of each:

```
Seed A: 28, 30, 31, 32, 33, 34, 36
Seed B: 18, 24, 30, 33, 36, 40, 43
```

(a) Find the five-number summary and the IQR of each. (2 marks)
(b) Draw both box plots on the same scale. (1 mark)
(c) Find the mean and σ of each. (2 marks)
(d) A farmer wants all his plants to be ready for harvest at the same time. Which seed would you recommend, and why? (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. A box plot with no labelled scale loses 1 mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 4, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 5 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo Worked examples 2 to 6 from Day 2, with the full table |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 4** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the fourth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 4 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 4 in the README, and put a stone in the jar.

## Skill tip

**Ask "which kind?" first.** Before any calculation, write two tiny notes at the top of your working: **n = ... (odd/even)** and **whole group / sample**. It takes five seconds, and it chooses the right method for quartiles and the right formula for the SD before you start.

## Study tip

**Start your own checklist.** Copy your four "one things" onto a small card. Keep it in your pencil case. Before every quiz, read it once. After every quiz, ask: did I do all four? This is how habits are built: not by knowing, but by checking, every time, until you do it without the card.

---

## Connections: how today links to everything else

- **Week 5:** z-scores use the mean and the SD together. The 1.5 × IQR outlier rule uses the quartiles.
- **Week 12:** the normal distribution, where the mean and SD describe the whole curve.
- **Week 13:** the SD of a **sample mean** (the standard error): s ÷ √n.
- **ICT Week 10:** spreadsheets have `STDEV.P` (σ) and `STDEV.S` (s). Now you know the difference.

## End of Statistics, Chapter 20

On Saturday, Zarak put the fourth stone in the Statistics jar.

Baba was sitting by the stove, with the flock book open on his knee, the new one, with this spring's lambs. He had been looking at it for a while.

"Zarak," he said. "If a man in the bazaar asks me how big my lambs are this year, what do I say?"

Zarak thought about it. A man in the bazaar wouldn't want five numbers, or a box plot, or a table.

"Say: about four kilos, give or take half a kilo."

Baba tried it out, quietly, to himself. "About four kilos. Give or take half." He nodded. "And forty years ago?"

"About three and a third. Give or take less than half."

"Three and a third, give or take." Baba closed the book. "So the middle has moved, and the 'give or take' has hardly changed." He looked pleased with this, as if he'd said something clever, and he had. "The flock moved. It didn't spread."

Zarak stared at him. It was exactly what he'd written under the box plots, on Monday, almost word for word.

"Did Laila tell you that?"

"No," said Baba, with great dignity. "I worked it out." He tapped the side of his head. "Give or take."

---

## A word for you

Four weeks of statistics. You can now collect data, draw it, find its **centre** (mean, median, mode) and its **spread** (range, IQR, standard deviation), and choose the right pair for the job. You can say what Baba said: "about this much, give or take that much." That sentence is the heart of statistics. Next week, we use it to answer a new question: when is a value **unusual**?

---

## Notes (hard words explained)

- **Checklist:** a list of things to check, one by one, so nothing is forgotten.
- **Give or take:** "more or less by this amount". In statistics, roughly the SD.
