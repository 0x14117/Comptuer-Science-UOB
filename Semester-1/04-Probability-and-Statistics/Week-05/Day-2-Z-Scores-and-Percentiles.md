# Statistics Week 5, Day 2: Z-Scores and Percentiles

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** outliers: the 1.5 × IQR fences, modified box plots, what to do with an outlier, and SOCS.
- **Today:** **z-scores**: how many standard deviations a value is from its mean. A way to compare things measured on different scales, or in different groups, or forty years apart. Then **percentiles**: what percentage of the group is below you.
- **Tomorrow:** the data lab: z-scores for the whole flock, and a Python program with a `while` loop.

## Our story: The black ram (Statistics, Chapter 22)

Zarak brought Baba's puzzle to Sir Javed on Tuesday.

"Two lambs," he said. "Forty years ago, a black ram: 4.0 kg. This spring, Kala: 4.6 kg. Baba says the black ram was bigger. The scale says Kala is bigger. Who's right?"

Sir Javed smiled. "What was the average lamb forty years ago?"

"3.35."

"And now?"

"3.91."

"So the black ram was 0.65 kg above **his** average, and Kala is 0.69 above **his**." Sir Javed wrote them on the board. "Nearly the same. But that's not the whole story. Were the old lambs as spread out as the new ones?"

"No. The old SD is 0.42. The new is 0.48."

"So 0.65 kg was a bigger step in the old flock than 0.69 is in the new one. Forty years ago, the lambs were packed a little closer together, so standing out by 0.65 kg was more remarkable." He drew a little ruler on the board, marked off in SDs. "The question is: how many **standard deviations** above his own flock was each lamb? That number has a name. It's called a **z-score**."

Zarak worked it out on the spot. Black ram: 0.65 ÷ 0.42 ≈ **1.55**. Kala: 0.69 ÷ 0.48 ≈ **1.44**.

He stared at the numbers.

"The black ram stood out **more**," he said slowly. "For his time. Kala's heavier. But the black ram was more unusual."

"So who's right? Your Baba, or the scale?"

Zarak thought about Baba's finger on the page, and *Everyone came to see him*. "Both," he said. "The scale is right about the kilos. Baba is right about the surprise."

Sir Javed nodded, and he looked, for a moment, very pleased. "That," he said, "is the best answer anyone has given me this year."

> **Big question for you:** The black ram was lighter than Kala, but more remarkable for his time. A student who comes first in a village school and a student who comes tenth in a famous city school: who did better? Is it fair to compare people from different places, or different times, by the same raw number? How should we judge achievement: against everyone, or against the people around you?

---

## Today's goals

1. Find a **z-score**: z = (x − x̄) ÷ σ, and say what it means in words.
2. Use z-scores to **compare** values from different groups or different scales.
3. Use z-scores to decide whether a value is **unusual** (|z| > 2) or **very unusual** (|z| > 3).
4. Go **backwards**: find the value with a given z-score, x = x̄ + zσ.
5. Find a **percentile rank**, and know that the quartiles are the 25th, 50th and 75th percentiles.

---

## Part 1: The z-score

A **z-score** **[N1]** says how many standard deviations a value is above or below the mean.

**z = (x − x̄) ÷ σ**

- **z positive:** above the mean. **z negative:** below the mean. **z = 0:** exactly at the mean.
- **z = 1:** one SD above the mean. **z = −2:** two SDs below the mean.
- A z-score has **no units**. Kilograms divided by kilograms: the units cancel. That's what makes z-scores so useful: you can compare **anything** with anything.

### Worked example 1: the black ram and Kala

```
Black ram (old book):  x = 4.0, x̄ = 3.35, σ = 0.42
  z = (4.0 − 3.35) ÷ 0.42 = 0.65 ÷ 0.42 ≈ 1.55

Kala (this spring):    x = 4.6, x̄ = 3.91, σ = 0.48
  z = (4.6 − 3.91) ÷ 0.48 = 0.69 ÷ 0.48 ≈ 1.44
```

**In words:** "The black ram was about 1.55 standard deviations above the average lamb of his time. Kala is about 1.44 standard deviations above the average lamb of his time. Kala is heavier, but the black ram stood out a little more from his flock."

### Worked example 2: Little One

Little One weighed 2.9 kg, in a flock with mean 3.91 and SD 0.48.

```
z = (2.9 − 3.91) ÷ 0.48 = −1.01 ÷ 0.48 ≈ −2.10
```

**In words:** "Little One was about 2.1 standard deviations **below** the average lamb this spring."

---

## Part 2: Comparing on different scales

z-scores let you compare things that can't be compared directly: marks out of 20 and marks out of 50, a long jump and a sprint, a lamb in 1985 and a lamb today.

### Worked example 3: Laila's report card

Laila scored **17 out of 20** in maths and **42 out of 50** in Urdu. Which was her better result?

As percentages: maths 85%, Urdu 84%. Almost the same. But maybe one test was easy and the other hard. Miss Saima gave the class figures:

| | Laila's mark | Class mean | Class SD |
|---|---|---|---|
| Maths (out of 20) | 17 | 14 | 2 |
| Urdu (out of 50) | 42 | 38 | 5 |

```
Maths: z = (17 − 14) ÷ 2 = 3 ÷ 2 = 1.5
Urdu:  z = (42 − 38) ÷ 5 = 4 ÷ 5 = 0.8
```

**In words:** "Compared with her class, Laila's maths result was much better: 1.5 SDs above the class mean, against 0.8 SDs in Urdu. The Urdu test was easier for everyone; her 84% there was less special."

> 💭 **Pause and think:** Laila's percentages were almost the same (85% and 84%), but her z-scores were very different (1.5 and 0.8). What does a percentage compare you with? What does a z-score compare you with?

---

## Part 3: How unusual?

For most data sets (especially ones that are roughly symmetric, with one hump), here's a useful guide:

| z-score | What it means |
|---|---|
| between −1 and 1 | quite ordinary: most values are here |
| between −2 and 2 | not unusual: almost all values are here (remember the 2-SD rule) |
| beyond ±2 (z < −2 or z > 2) | **unusual** |
| beyond ±3 (z < −3 or z > 3) | **very unusual**: check it! Possibly an outlier, or a mistake |

(In Week 12, the normal distribution will make this exact: about 68% of values within 1 SD, 95% within 2 SDs, 99.7% within 3 SDs.)

### Worked example 4: unusual lambs?

| Lamb | z-score | Verdict |
|---|---|---|
| Kala (4.6 kg) | +1.44 | big, but not unusual |
| Black ram (4.0 kg, old) | +1.55 | big, but not unusual |
| Lamb 14 (4.8 kg) | (4.8 − 3.91) ÷ 0.48 ≈ +1.85 | the biggest this spring, still not unusual |
| Little One (2.9 kg) | −2.10 | **unusual**: more than 2 SDs below |

Interesting: yesterday's fences said Little One was **not** an outlier (the lower fence was 2.5 kg). Today's z-score says he's **unusual** (just past −2). The two rules don't always agree: they measure different things, and "unusual" is a softer word than "outlier". Little One is unusually small, but not so small that we'd suspect a mistake.

### The z-score rule and the landlord

Some people find outliers using z-scores: "anything with |z| > 3 is an outlier." But be careful. The z-score uses the mean and SD, and a big outlier **pulls** both of them. With the landlord at the tea stall:

```
x̄ = 120.3, σ ≈ 260
Landlord: z = (900 − 120.3) ÷ 260 ≈ 3.0
```

The landlord, nearly 900 thousand above everyone else, only just scrapes a z of 3. He's made the SD so big that he almost hides himself. The fences (which use the resistant IQR) caught him easily. That's why the 1.5 × IQR rule is usually the better rule for finding outliers.

---

## Part 4: Going backwards

If you know the z-score, you can find the value. Rearrange z = (x − x̄) ÷ σ:

**x = x̄ + z × σ**

### Worked example 5: how big is "2 SDs above"?

How heavy would a lamb have to be this spring to be 2 SDs above the mean?

```
x = 3.91 + 2 × 0.48 = 3.91 + 0.96 = 4.87 kg
```

And 2 SDs below?

```
x = 3.91 + (−2) × 0.48 = 3.91 − 0.96 = 2.95 kg
```

**In words:** "This spring, a lamb heavier than about 4.87 kg or lighter than about 2.95 kg would be unusual." (Little One, at 2.9, is just below 2.95: just unusual. Lamb 14, at 4.8, is just below 4.87: not quite.)

---

## Part 5: Percentiles

A z-score compares you with the mean, in SDs. A **percentile** compares you with **everyone**, by counting.

The **percentile rank** **[N2]** of a value is the percentage of the group that is **below** it:

**percentile rank = (number of values below x) ÷ n × 100**

### Worked example 6: Zarak's entry test

Zarak scored 33. In the stem-and-leaf plot (Week 2), **11** of the 30 students scored below 33.

```
Percentile rank = 11 ÷ 30 × 100 ≈ 36.7, so about the 37th percentile
```

**In words:** "Zarak's mark was at about the 37th percentile: about 37% of the class scored below him."

(His z-score: (33 − 34.67) ÷ 9.09 ≈ −0.18. A little below the mean. Both tell the same story: slightly below the middle.)

### Worked example 7: the two big lambs, by percentile

```
Kala (4.6 kg): 18 of the 20 new lambs are lighter.   18 ÷ 20 × 100 = 90th percentile
Black ram (4.0 kg): 11 of the 12 old lambs are lighter.   11 ÷ 12 × 100 ≈ 92nd percentile
```

By percentiles too, the black ram was slightly more remarkable in his flock. (With only 12 and 20 lambs, though, one place up or down changes the percentile a lot. Don't read too much into 90 against 92.)

### Percentiles you already know

- **Q1** is the **25th percentile**: a quarter of the values are below it.
- The **median** is the **50th percentile**.
- **Q3** is the **75th percentile**.

You'll meet percentiles in real life: a child's height "on the 80th percentile" (taller than 80% of children that age), an entry test "at the 95th percentile" (better than 95% of applicants).

⚠️ **Percent is not percentile.** Scoring **90%** on a test means you got 90% of the marks. Being at the **90th percentile** means you did better than 90% of the **people**. On a very easy test, 90% might be only the 30th percentile.

---

## Part 6: Standardising a whole data set

If you turn **every** value into a z-score, something neat happens: the new list always has **mean 0** and **SD 1**.

### Worked example 8: 2, 4, 6, 8, 10

Last week: x̄ = 6, σ ≈ 2.83.

```
x:   2       4       6     8       10
z:  −1.41   −0.71    0    +0.71   +1.41
```

The z-scores add up to 0 (so their mean is 0), and their SD is exactly 1. This is called **standardising** **[N3]**: putting every data set on the same scale, measured in SDs. It's the idea behind the **standard normal distribution** in Week 12.

---

## Summary (read twice)

- **z-score:** z = (x − x̄) ÷ σ: how many SDs above (+) or below (−) the mean. No units.
- Use z-scores to **compare** across different groups, scales, or times.
- |z| < 2: not unusual. |z| > 2: **unusual**. |z| > 3: **very unusual**: check it.
- The z-score rule can be fooled by big outliers (they inflate the SD). The **fences** are better for finding outliers.
- **Backwards:** x = x̄ + zσ.
- **Percentile rank** = (number below x) ÷ n × 100. Q1, median, Q3 = 25th, 50th, 75th percentiles.
- **Percent ≠ percentile.**
- **Standardising:** z-scores of a whole data set have mean 0 and SD 1.
- **The black ram:** z ≈ 1.55 (old flock); **Kala:** z ≈ 1.44. Kala is heavier; the black ram was more remarkable.

## Checklist: tick when done

- [ ] Found the z-scores of the black ram, Kala and Little One, and said each in words.
- [ ] Compared Laila's maths and Urdu results with z-scores.
- [ ] Know the |z| > 2 and |z| > 3 guide, and why the fences are usually better for outliers.
- [ ] Used x = x̄ + zσ to find the "unusual" weights this spring.
- [ ] Found Zarak's percentile rank, and the black ram's and Kala's.
- [ ] Standardised 2, 4, 6, 8, 10, and checked the z-scores have mean 0.
- [ ] Did the revision questions.

## Skill tip

**Say the sign.** Always write the + or − on a z-score, even when it's positive: "+1.44", not "1.44". And always say it in words with "above" or "below": "1.44 SDs **above** the mean". The sign carries half the meaning, and it's the half people forget.

## Study tip

**Z-score your own week.** Pick something you measure every day (hours of sleep, time to college, cups of tea). After a week, find the mean and SD. Then find the z-score of your strangest day. Was it really unusual (|z| > 2), or did it just **feel** unusual? Feelings are often wrong about this.

---

## Revision questions

1. A test has mean 50 and SD 10. Find the z-scores of marks of 65, 50, 35 and 78. Which marks are unusual?
2. Sana scored 72 in physics (class mean 60, SD 8) and 81 in chemistry (class mean 75, SD 4). Which was her better result, compared with her class?
3. The heights of adult men in a village have mean 170 cm and SD 7 cm. (a) What height has z = 2? (b) What height has z = −1.5? (c) Would a man of 188 cm be unusual?
4. In a class of 40, 30 students scored below Imran. What is his percentile rank?
5. Explain the difference between scoring 80% and being at the 80th percentile.
6. Standardise the data 10, 20, 30 (mean 20, σ ≈ 8.16). Check that the z-scores add up to 0.
7. Why might the rule "|z| > 3 means outlier" fail to find a very large outlier?

## Homework

1. **Your best subject.** Ask your teachers (or use your own guess) for the class mean and SD of your last tests in two subjects. Find your z-scores. Which was really your best result?
2. **Family heights.** Use the 10 heights from Week 3's homework. Find the mean and SD, then the z-score of the tallest and shortest person. Is anyone unusual?

---

## Connections: how today links to everything else

- **Week 4:** the standard deviation: today it becomes a ruler for measuring "how unusual".
- **Yesterday:** fences and outliers: two different rules for "unusual", and why the fences are usually better.
- **Week 12:** the normal distribution and the **standard normal** (z) table: the exact percentage below any z-score.
- **Week 13 and 14:** confidence intervals and hypothesis tests use z-scores: "is this result more than 2 SDs from what we expected?"
- **Calculus Week 4:** standardising is shifting (subtract the mean) and then stretching (divide by the SD), exactly the transformations you learnt there.

## End of Statistics, Chapter 22

That evening, Zarak told Baba the answer.

"Kala is heavier. 4.6 against 4.0. The scale is right about that." He saw Baba's jaw tighten, and went on quickly. "But your black ram was further above the other lambs of his time. 1.55 standard deviations, against Kala's 1.44. He stood out more. He was the bigger **surprise**."

Baba said nothing for a while. Then he reached for the old book, and found the page, and put his finger on lamb 4, the way he had the night before.

"Everyone came to see him," he said again, quietly. But this time he wasn't arguing. He was remembering.

"I know, Baba," said Zarak. "Now I know why."

Bibi, who had been listening from the stove, came and looked over Baba's shoulder at the old, faded handwriting.

"So he **does** remember the big ones," she said. "But he remembers them because they really were big. For then." She patted Baba's shoulder. "I suppose I was half wrong."

Baba looked up at her, astonished. In forty-five years of marriage, Zarak suspected, it was the first time he had heard those words.

"Half," said Bibi firmly, and went back to the stove.

---

## A word for you before you sleep

Today you learnt the z-score: a way to measure how unusual a value is, in standard deviations, that works for any group, any scale, any time. You compared a lamb from forty years ago with a lamb from this spring, fairly. You learnt percentiles, and the difference between percent and percentile. Tomorrow, in the lab, you'll find the z-score of every lamb, and write a program that does it for you.

---

## Notes (hard words explained)

- **[N1] z-score:** the number of standard deviations a value is above or below the mean: z = (x − x̄) ÷ σ.
- **[N2] Percentile rank:** the percentage of values in a group that are below a given value.
- **[N3] Standardising:** changing every value into its z-score, so the data has mean 0 and SD 1.
- **Remarkable:** worth noticing; unusual.
- **Applicant:** a person who asks to join something, such as a university.
