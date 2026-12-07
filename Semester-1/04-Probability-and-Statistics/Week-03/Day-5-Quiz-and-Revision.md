# Statistics Week 3, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on averages.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **spread**: the range, the interquartile range and the standard deviation. Two groups can have the same average and be completely different. How do you measure **how far apart** the values are?

## Our story: Does it make sense? (Statistics, Chapter 15)

The quiz came back on Thursday: **23/24**.

One mark lost, in Part B, question 2. A frequency table of children in 30 families. Zarak had made the fx column, carefully, and totalled it: 63. Then, with the clock running, he'd divided by the number of **rows**, 5, and written: *mean = 12.6 children.*

Twelve point six children. In a table where no family had more than four.

He stared at it in red ink. He'd written the skill tip in his own notebook, on Monday: *A mean must always be between the smallest and largest values.* He'd even said it to Laila. And then, in the quiz, he'd written down a mean three times bigger than the largest value, and walked past it.

"I knew it," he said to Sana. "I **knew** the rule."

"Knowing isn't the same as checking," said Sana, who had got 24 again and was being kind about it. "You need to make it automatic. Like looking both ways before you cross."

Imran had got 21, his best yet. He'd lost one mark on the grouped table, where he'd used the lower ends of the classes instead of the midpoints, and two on Part C, where he'd told the bank the mean. He was delighted anyway. "Nineteen, twenty, twenty-one," he said. "I'm a time series. Going up."

That evening, Zarak opened his mistake diary and wrote this week's one thing:

*Does it make sense? Is the mean between the smallest and the largest?*

Three weeks. Three one things. *Underline the key word. The frame. Does it make sense?* He looked at them, and noticed something: none of them was about **statistics**. They were about reading, about showing, about checking. Maybe that's what most mistakes were. Not not knowing. Not looking.

> **Big question for you:** Zarak knew the rule and still broke it, because he was in a hurry. Sana says knowing isn't the same as checking. What checks do you do automatically, without thinking, in your daily life? How did they become automatic? How could you make "does it make sense?" one of them?

---

## Part 1: Revision (20 minutes)

### Week 3 in one page

| Day | The big ideas |
|---|---|
| 1 | **Mean** x̄ = Σx ÷ n (fair share, balance point; pulled by outliers). **Median**: sort, middle at (n + 1) ÷ 2; even n: halfway between the two middles (**resistant**). **Mode**: most common; can be none or several; the only average for categories. Mean > median: skewed right; mean < median: skewed left. Flock: mean 3.35 → 3.91 (+0.56), median 3.35 → 3.95 (+0.60). |
| 2 | **Frequency table**: x̄ = **Σfx ÷ Σf** (divide by Σf, not rows). Median by **cumulative frequency**. **Grouped**: midpoints, **estimated** mean, **modal class**, **median class**. **Weighted mean** = Σwx ÷ Σw; **GPA** weights grade points by credits. **Combine** groups with totals, never by averaging means. **Choose**: categories → mode; outliers/skew → median; symmetric or you need a total → mean. |
| 3 | Ewes and rams: both up about 0.5 kg, so it isn't the mix (Chacha's theory fails). The smudge (8.4): mean +0.42, median +0.05. `combine_means.py`. |
| 4 | 20 problems. Ustad Gul's milk: two kinds of day, two numbers. Average speed is a weighted mean (8 km/h, not 9). |

### Quick self-test (out loud)

1. How do you find the mean? The median with an even number of values? The mode?
2. Which average is resistant to outliers? Why?
3. What does it mean if the mean is much bigger than the median?
4. How do you find the mean from a frequency table? What do you divide by?
5. Why is a mean from grouped data only an estimate?
6. What is a weighted mean? How is a GPA worked out?
7. Two classes have means 40 and 60. Is the combined mean 50? When is it, and when isn't it?
8. Which average would you use for categories? For incomes? For lamb weights?

### Your mistake diary

Read it from the first page. Three weeks, three "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. The mean of 2, 4, 6, 8, 10 is
   (a) 5  (b) 6  (c) 30  (d) 8
2. The median of 7, 3, 9, 1, 5, 8 is
   (a) 5  (b) 7  (c) 6  (d) 9
3. The only average you can use for favourite colours is
   (a) the mode  (b) the mean  (c) the median  (d) none of them
4. The mean of 4 numbers is 10. Their sum is
   (a) 2.5  (b) 14  (c) 10  (d) 40
5. The average least affected by one very large value is
   (a) the mean  (b) the median  (c) the total  (d) the largest value
6. A frequency table: x = 1, 2, 3 with f = 2, 5, 3. The mean is
   (a) 2.1  (b) 2  (c) 3.3  (d) 6.3
7. A data set has mean 60 and median 45. It is most likely
   (a) symmetric  (b) skewed left  (c) skewed right  (d) without a mode
8. The midpoint of the class 20 ≤ x < 30 is
   (a) 20  (b) 30  (c) 10  (d) 25

### Part B: Short answers (10 marks, 2 each)

1. Find the mean, median and mode of: 12, 15, 11, 15, 19, 14, 20, 18.
2. The number of children in 30 families: 0 children: 3 families, 1: 6, 2: 10, 3: 7, 4: 4. Find the mean, median and mode.
3. The distances (km) 20 students travel to college: 0 ≤ d < 5: 4 students, 5 ≤ d < 10: 7, 10 ≤ d < 15: 6, 15 ≤ d < 20: 3. Estimate the mean distance, and give the modal class.
4. A student's grades: a 4-credit subject, 3.3 grade points; a 3-credit subject, 4.0; a 2-credit subject, 2.0. Find the GPA, to 2 decimal places.
5. A class of 12 students has a mean mark of 40. Another class of 8 students has a mean mark of 55. Find the mean mark of all 20 students.

### Part C: Chacha's sales (6 marks)

Chacha's daily sales (thousand rupees) at the computer shop, for 11 days:

```
8, 9, 7, 10, 8, 11, 9, 8, 12, 10, 58
```

(The 58 was the day the college bought a year's supply of printer ink.)

(a) Find the mean, the median and the mode. (3 marks)
(b) Chacha wants to tell the bank his "average daily sales", to get a loan. Which average is the honest one to give for a **typical** day, and why? (1 mark)
(c) Find the mean of the 10 days without the 58. (1 mark)
(d) Chacha says, "My mean is 13.6, so in a year of 300 working days, I'll sell about 4090 thousand rupees." Why is this probably too high? (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer with no sentence in words, or that doesn't say which average, loses half a mark (at most 1 mark in the whole quiz).
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 3, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 4 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo every worked example from Days 1 and 2, with the fx column |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, do the worked examples again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 3** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the third stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 3 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 3 in the README, and put a stone in the jar.

## Skill tip

**The five-second check.** After **every** average, before you write the sentence, do three quick checks: (1) Is it between the smallest and largest value? (2) Is it near where most of the data is? (3) Did I divide by the right number (n, or Σf)? Say them in your head, every time, until you can't stop yourself doing it.

## Study tip

**Teach the landlord.** Tell someone at home the story of the landlord at the tea stall: nine men, one landlord, and the "average" that made everyone four times richer. Then ask them: "So which average should the newspaper use?" If they can answer, you've taught them the most important idea of the week.

---

## Connections: how today links to everything else

- **Week 4:** spread: an average says where the centre is; spread says how far the values are from it.
- **Week 5:** a proper rule for outliers, like Chacha's printer-ink day.
- **Week 10:** expected value, the weighted mean with probabilities.
- **Programming Week 9:** `sum()`, `len()` and `sorted()` on a list: the mean and the median in a few lines.

## End of Statistics, Chapter 15

On Saturday, Zarak put the third stone in the Statistics jar.

Shahzeb was waiting with a question, as usual. He had been listening to the landlord story at dinner all week, from three different people, and had thought about it.

"What's the average stone?" he said.

Zarak looked at the three stones. A grey one from the riverbed, a white one from the path, and a small dark one Laila had found by the well.

"The average stone," he said slowly. "I can't add stones. So there's no mean."

"And?"

"I can't put them in order. Which is biggest? They're all different shapes. So there's no median."

"And?"

"And they're all different. So there's no mode." Zarak shrugged. "There's no average stone, Shahzeb. They're categories. Each one is just itself."

Shahzeb considered this with great seriousness. Then he picked up the jar, shook it gently, and listened to the three stones knock together.

"Good," he said. "I like them better that way." And he put the jar back on the shelf, next to the Calculus jar, label facing out.

---

## A word for you

Three weeks of statistics. You can collect data honestly, draw it honestly, and now find its **centre**, three different ways, and choose the right one for the job. You've seen how one landlord, or one smudge, or one Friday, can fool an average, and how to catch it. Next week, the other half of the story: not where the centre is, but how **spread out** the values are around it.

---

## Notes (hard words explained)

- **Loan:** money borrowed from a bank, to be paid back later with extra (interest).
- **Automatic:** done without having to think about it.
