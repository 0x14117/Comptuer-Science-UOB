# Statistics Week 5, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a calculator, Thonny (optional: `z_scores.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: z-scores of the named lambs in two groups, the smudge caught twice, percentiles, a SOCS report, and `z_scores.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: The hollow brick (Statistics, Chapter 24)

On Friday, Imran's father had a problem with bricks.

He was building a wall for a school in Pir Baba: a long one, around the playground. He'd bought five thousand bricks from a new kiln, cheaper than his usual one. And one morning, as his labourer carried a load, a brick broke clean in half in his hands.

Inside, it was hollow. A big air bubble, baked into the clay.

"One bad brick," said Imran's father, at the college gate, where he'd come to collect Imran. "Or a bad batch? If it's a bad batch, the wall could fall on the children." He rubbed his face. "I can't break five thousand bricks to check."

Imran looked at Zarak. Zarak looked at the pile of bricks in the back of the pickup.

"Can we weigh some?" Zarak said. "A hollow brick should be lighter. If most are the same weight and only a few are light, you can find the bad ones by weight."

They borrowed the bathroom scale from the college office (Sir Javed signed it out, with great interest) and weighed fifteen bricks, picked at random from different parts of the load.

```
3.0, 3.1, 2.9, 3.0, 3.2, 2.8, 3.0, 3.1, 2.1, 3.0, 2.9, 3.1, 3.0, 3.2, 2.9
```

Fourteen bricks between 2.8 and 3.2 kilos. And one at **2.1**.

"Is that an outlier?" said Imran.

"Let's find out," said Zarak, and got out his notebook.

It's problem D20 in today's practice.

> **Big question for you:** Imran's father could have ignored one broken brick ("bad luck") or thrown away all five thousand ("better safe"). Weighing a sample is a middle way: check, measure, then decide. When something goes wrong once, how do you decide whether it's bad luck or a sign of a bigger problem? What would you need to know?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Sort** before finding quartiles. Write the **fences** every time.
3. For z-scores: write z = (x − x̄) ÷ σ with the numbers in. Give the **sign**, and say **which group**.
4. Percentile rank: count the values strictly **below**.
5. Describe data with **SOCS**, in context, with units.
6. Finish with a sentence in words.
7. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
8. When finished, mark your work with `Answers.md`.

---

## Section A: Fences and outliers

**A1 🟢** Find the quartiles, the IQR and the fences for: 3, 5, 6, 7, 8, 9, 10, 12, 25. Which values (if any) are outliers?

**A2 🟢** A data set has Q1 = 20 and Q3 = 30. Find the fences. Which of these values would be outliers: 3, 8, 42, 47?

**A3 🟡** Draw a **modified** box plot for A1, with any outlier shown as a separate point.

**A4 🟡** What would you do with each outlier: fix it, remove it (and say so), or keep it? Give a reason.
(a) In a list of first-year students' ages, one is recorded as 3.
(b) In a list of house prices in a town, one house costs 10 times more than any other: it's the old Nawab's palace.
(c) In a list of 100 m race times, one runner's time is recorded as 0.0 seconds.

**A5 🟠** Chacha's daily sales (thousand Rs) for 11 days: 22, 25, 26, 28, 29, 30, 31, 33, 35, 60, 4. Find the fences, and decide which values are outliers. Suggest a possible real reason for each outlier.

---

## Section B: z-scores

**B6 🟢** A test has mean 40 and SD 5. Find the z-scores of 51, 32, 40 and 56. Which are unusual? Which is very unusual?

**B7 🟢** A data set has mean 60 and SD 8. Find the values with z-scores of 1.5, −2 and 0.

**B8 🟡** At the college sports day, Ali ran 1500 m in **320 seconds** (the runners' mean was 340 s, SD 15 s) and long-jumped **5.8 m** (the jumpers' mean was 5.2 m, SD 0.4 m).
(a) Find both z-scores.
(b) Which was his better performance, compared with the others? (Careful: in a race, is a high or a low time better?)

**B9 🟡** Standardise the data 4, 8, 12 (x̄ = 8, σ ≈ 3.27). Check that the z-scores add up to 0.

**B10 🟠** In a test, a mark of 85 has a z-score of 2.5, and a mark of 55 has a z-score of −0.5. Find the mean and the SD of the test. (Hint: write x = x̄ + zσ for each mark, and solve the two equations.)

---

## Section C: Percentiles and comparison groups

**C11 🟢** In a class of 25, 20 students scored below Sana. What is her percentile rank?

**C12 🟡** 15 students' marks, sorted: 8, 11, 12, 14, 15, 15, 16, 17, 18, 18, 19, 20, 22, 24, 27. Find the percentile rank of (a) 18, (b) 24, (c) 8.

**C13 🟡** On a very easy test, every student scored between 85% and 95%. Zarak scored 88%. Explain how he can have a high percentage and a low percentile rank.

**C14 🟠** Laila is 10 years old and 145 cm tall. Girls aged 10 have mean height 138 cm and SD 6 cm. All the children in her mixed class (boys and girls, aged 10 and 11) have mean 141 cm and SD 7 cm.
(a) Find her z-score compared with each group.
(b) A doctor wants to know if Laila is growing normally. Which comparison group should the doctor use, and why?

**C15 🔴** The 30 entry-test marks (sorted): 12 18 21 23 25 26 28 29 30 31 32 33 33 34 35 36 36 37 38 39 40 41 42 42 44 45 46 47 48 49. Mean 34.67, σ 9.09.
(a) Which mark is at the **90th percentile** (27 students below it)?
(b) Find the z-score of that mark.
(c) In symmetric data, the 90th percentile has a z-score of about 1.28. Is your z-score bigger or smaller? What does that tell you about the shape of the marks?

---

## Section D: Putting it together

**D16 🟢** Write a SOCS description of the Khan Coach's journey times (Week 4): 175, 178, 180, 180, 181, 182, 184 minutes. (Mean 180, σ ≈ 2.7, Q1 178, Q3 182.)

**D17 🟡** The brick kiln wages (Week 3, D17): 18, 20, 20, 22, 24, 25, 26, 165 (thousand Rs). Mean 40, σ ≈ 47.3. Q1 = 20, Q3 = 25.5.
(a) Use the fences to decide if 165 is an outlier.
(b) Find the z-score of 165. Is it "very unusual" by the |z| > 3 rule?
(c) Which rule caught the outlier? Why did the other one fail?

**D18 🟡** Ustad Gul's cups of tea over 14 days (Week 3): 115, 116, 118, 119, 120, 121, 122, 124, 125, 127, 128, 130, 205, 210 (sorted).
(a) Find the fences. Which days are outliers?
(b) The outliers were Fridays. Are they mistakes? What's the best thing to do with them? (Think back to Week 3.)

**D19 🟠** Sana scored 42 in a test where her class had mean 35 and SD 5. Her cousin in Mardan scored 45 in a different test, where his class had mean 40 and SD 2.
(a) Find both z-scores. Who did better **compared with their own class**?
(b) Give one reason why this comparison might still not be fair.

**D20 🔴** The 15 bricks (kg): 3.0, 3.1, 2.9, 3.0, 3.2, 2.8, 3.0, 3.1, 2.1, 3.0, 2.9, 3.1, 3.0, 3.2, 2.9.
(a) Sort them, find the quartiles, the IQR and the fences. Is 2.1 an outlier?
(b) The mean is 2.95 kg and σ ≈ 0.25 kg. Find the z-score of 2.1.
(c) Without the 2.1 kg brick, the other 14 have mean 3.01 kg and σ ≈ 0.11 kg. What's the z-score of 2.1 compared with **them**?
(d) 1 brick in 15 was hollow. If the whole load of 5000 is like this sample, about how many hollow bricks might there be?
(e) Write Imran's father a short plan (two or three sentences): what should he do with the bricks?

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Fences and outliers | A1 to A5 | /5 |
| B: z-scores | B6 to B10 | /5 |
| C: Percentiles and comparison groups | C11 to C15 | /5 |
| D: Putting it together | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Days 1 and 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and redo them slowly, writing every formula with the numbers in.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Fences written down every time I found quartiles.
- [ ] Every z-score has a sign and a named group.
- [ ] Every percentile rank counts values strictly below.
- [ ] Every answer has a sentence in words.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Is high good?** Before you compare z-scores, ask: for this measurement, is a **bigger** value better or worse? Marks, jumps, weights of lambs: bigger is better. Race times, waiting times, prices, errors: **smaller** is better. A z-score of −1.5 in a race is a **good** result. Write "high = good" or "low = good" next to each one.

## Study tip

**Do a mini-check of your own.** Like Imran's father, pick something you can measure several times (loaves of bread from the same shop, packets of biscuits, bars of soap). Weigh 8 to 10 of them. Find the fences and any outliers. Real data is always more interesting than textbook data.

---

## Connections: how today links to everything else

- **Days 1 to 3:** fences, z-scores, percentiles and SOCS.
- **Week 1:** a **random sample** of bricks from all parts of the load: that's why the 15 bricks can tell us about all 5000.
- **Week 6:** probability: "1 in 15" is a first estimate of the **probability** that a brick is hollow.
- **Week 13:** how sure can we be that 1 in 15 is close to the truth for all 5000? Confidence intervals will answer that.
- **Engineering (later):** quality control in factories uses exactly these ideas, every day.

## End of Statistics, Chapter 24

Zarak got 19½ out of 20.

He lost half a mark on B8. He'd found Ali's z-scores correctly, −1.33 for the race and +1.5 for the long jump, and then written: "The long jump was better, because −1.33 is negative, so the race was below average." It was the right answer, for the wrong reason. In a race, below average **time** is **good**. The race was 1.33 SDs **faster** than average: a fine result, just not quite as fine as the jump. He wrote in his mistake diary: *Is high good? Ask first.*

On Monday, Imran came in with news.

"My father did what you said. He weighed a hundred bricks from all over the pile. Seven were light, under 2.6. He broke them. Six were hollow." Imran grinned. "Then he went to the kiln, with the hollow bricks in a sack, and the kiln owner found the problem: a new worker wasn't kneading the clay properly. Air bubbles."

"And the wall?"

"He's weighing every brick before it goes in. It takes a few seconds each. The labourer complains." Imran shrugged. "But the children are safe. That's what my father said. 'Two seconds a brick, and the children are safe.'"

Zarak thought about Sir Javed's household of forty-one: the number that didn't fit, that turned out to be the most important number in the notebook.

One light brick. Not bad luck. A sign.

---

## A word for you before you sleep

Twenty problems on outliers, z-scores and percentiles: finding what's unusual, measuring how unusual it is, and deciding what to do about it. You saw that an outlier can be a smudge, a palace, a Friday, or a hollow brick in a school wall. The skill is not just finding it, but asking **why**. Tomorrow, the quiz, and the end of the first part of the course: describing data. After that, probability.

---

## Notes (hard words explained)

- **Kiln:** a big oven for baking bricks.
- **Batch:** a group of things made at the same time, in the same way.
- **Nawab:** a title once given to rich, powerful landowners in South Asia.
- **Kneading:** pressing and folding clay or dough with your hands, to make it smooth and remove air.
