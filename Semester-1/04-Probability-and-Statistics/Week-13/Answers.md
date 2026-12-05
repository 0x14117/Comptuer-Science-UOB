# Statistics Week 13: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

All Φ values come from the [Normal Table](../Week-12/Normal-Table.md).

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** (a) **Parameter** (all 300 children: the population). (b) **Statistic** (from the sample). (c) **Statistic** (worked out from samples). (d) **Parameter** (all lambs in Buner).

**2.** E(X̄) = **50**. SD(X̄) = 12 ÷ √16 = 12 ÷ 4 = **3**. For n = 64: 12 ÷ 8 = **1.5** (four times the sample, half the SD).

**3.** (a) One egg: z = (58 − 56) ÷ 5 = 0.4. P = 1 − 0.6554 = **0.3446**.
(b) Mean of 25: SD(X̄) = 5 ÷ √25 = 1. z = (58 − 56) ÷ 1 = 2. P = 1 − 0.9772 = **0.0228**.
One egg over 58 g is common (about 1 in 3). A **mean** of 25 eggs over 58 g is rare (about 1 in 44).

**4.** SD(X̄) = 0.5 ÷ √16 = 0.125. z = (3.8 − 3.9) ÷ 0.125 = −0.8 and (4.0 − 3.9) ÷ 0.125 = 0.8.
P = Φ(0.8) − Φ(−0.8) = 0.7881 − 0.2119 = **0.5762**. About 58% of the time, 16 lambs will average between 3.8 and 4.0 kg.

**5.** n = 36 is large, so by the CLT, X̄ ≈ N(1.2, 1.095²/36). SD(X̄) = 1.095 ÷ 6 = 0.1825.
z = (1.5 − 1.2) ÷ 0.1825 = 1.64. P(X̄ > 1.5) = 1 − 0.9495 = **0.0505**. About 1 time in 20.

**6.** For example: "One bus wait is flat: anything from 0 to 20 is equally likely. But the **mean** of many waits is a sum of many random things, and sums of many random things always make a bell, like the grains on Sir Javed's board. So for a large sample, the mean is about normal, and we can use the table."

**7.** SD(X̄) = σ ÷ √n. A quarter: √n = 4, so **n = 16**. A tenth: √n = 10, so **n = 100**.

---

## Day 2: Revision questions

**1.** SE = 0.5 ÷ √36 = 0.0833. Margin = 1.96 × 0.0833 = 0.163.
95% CI: 4.1 ± 0.163 = **(3.94 kg, 4.26 kg)**.
"We are 95% confident that the mean weight of all the farm's lambs is between 3.94 and 4.26 kg."

**2.** 90%: 4.1 ± 1.645 × 0.0833 = 4.1 ± 0.137 = **(3.96, 4.24)**.
99%: 4.1 ± 2.576 × 0.0833 = 4.1 ± 0.215 = **(3.89, 4.31)**.
The **99%** interval is widest: to be more confident of catching μ, you need a wider net.

**3.** n = 49 is large, so use s. SE = 4.2 ÷ √49 = 0.6. Margin = 1.96 × 0.6 = 1.18.
95% CI: 26 ± 1.18 = **(24.8, 27.2) minutes**.
"We are 95% confident that Sana's mean walking time to college is between 24.8 and 27.2 minutes."

**4.** The interval is about the **mean** height, not about single children. Single children's heights are much more spread out (about 105 to 145 cm). Imran has mixed up "where the mean probably is" with "where most of the children are".

**5.** n = (1.96 × 5 ÷ 1)² = 9.8² = 96.04. Round **up**: **n = 97 eggs**.

**6.** p̂ = 52 ÷ 80 = 0.65. (52 yeses and 28 nos: both at least 5 ✓.)
SE = √(0.65 × 0.35 ÷ 80) = √0.002844 = 0.0533. Margin = 1.96 × 0.0533 = 0.104.
95% CI: 0.65 ± 0.104 = **(0.545, 0.755)**.
"We are 95% confident that between about 55% and 75% of households in Daggar have a mobile phone with internet."

**7.** x̄ is halfway: (48 + 56) ÷ 2 = **52**. Margin = 56 − 52 = **4**.
4 = 1.96 × 10 ÷ √n, so √n = 19.6 ÷ 4 = 4.9, and **n = 24** (4.9² = 24.01).

---

## Day 3: Data lab

### Task 1

(a) Sample means: **53.6, 55.7, 54.3, 59.2, 55.6** g.
(b) The means go from 53.6 to 59.2 g: a range of 5.6 g. The single eggs went from 44 to 66 g: 22 g. The means are about four times less spread out.
(c) SD(X̄) = 5 ÷ √10 = **1.58 g**. 56 ± 2 × 1.58 = **52.8 to 59.2 g**. Four means are well inside. Sample 4 (59.2) is right on the edge.

### Task 2

(a) Margin = 1.96 × 5 ÷ √10 = 1.96 × 1.581 = **3.10 g**.
(b)

| Sample | Mean | 95% interval | Catches 56? |
|---|---|---|---|
| 1 | 53.6 | (50.5, 56.7) | Yes |
| 2 | 55.7 | (52.6, 58.8) | Yes |
| 3 | 54.3 | (51.2, 57.4) | Yes |
| 4 | 59.2 | (56.1, 62.3) | **No** |
| 5 | 55.6 | (52.5, 58.7) | Yes |

(c) **Four** catch 56. **Sample 4** misses: by chance, it picked mostly heavy eggs (8 of its 10 eggs weighed 57 g or more, and none was under 55 g).
(d) For example: "95% is about what happens in the long run, over many intervals. With only five, one miss is quite likely just by chance (about 1 time in 5, you'd get at least one miss in five). Make a thousand intervals, like `samples.py`, and about 950 catch 56."

### Task 3

(a) X̄ ~ N(56, 5²/10) = **N(56, 2.5)**, so SD(X̄) = **1.581**.
(b) z = (58 − 56) ÷ 1.581 = 1.26. P(X̄ > 58) = 1 − 0.8962 = **0.1038**. In 5 samples: 5 × 0.1038 ≈ **0.5** expected. There was **1** (sample 4). Close enough for five samples.
(c) One egg: z = (58 − 56) ÷ 5 = 0.4. P = 1 − 0.6554 = **0.3446**. One heavy egg is common; ten eggs that **average** heavy need lots of heavy eggs together, which is rarer.

### Task 4

(a) Five bars: 19, 20, 13, 6, 2. Tallest at 0 and 1, then dropping off: **skewed to the right**, with a tail towards 3 and 4. Not a bell.
(b) 4 weeks: 1.09 ÷ √4 = **0.545**. 30 weeks: 1.09 ÷ √30 = **0.199**.
(c) 1.2 ± 1.96 × 0.199 = 1.2 ± 0.39: **0.81 to 1.59** visits a week.
(d) z = (2.25 − 1.2) ÷ 0.545 = **1.93**. Be careful: n = 4 is **small**, and the population is **skewed** (and counted, not measured), so the CLT doesn't promise that the mean of 4 weeks is normal. The normal table may give the wrong probability. (Week 11 used the Poisson directly, which is the right way for this one.)

### Task 5

(a) Usually somewhere between about 935 and 965. Close to 950 each time.
(b) The margin of error falls from 3.12 to **1.56** (four times the sample, half the margin). The number caught stays **about 950**: the intervals are narrower, but they're still 95% intervals.
(c) About **900**: 1.645 makes 90% intervals, which are narrower and miss more often.
(d) **No.** The chart of means of 4 weeks is still **skewed to the right**: tallest near 1, with a long tail up to 2.5 or 3. With a skewed population, n = 4 isn't enough for the CLT. With n = 30, it was a bell.
(e) **1000 lines**, one mean on each. For example:

```python
# read_means.py
means = []
with open("means.txt") as f:
    for line in f:
        means.append(float(line.strip()))

n = len(means)
mean = sum(means) / n
total = 0
for m in means:
    total = total + (m - mean) ** 2
sd = (total / n) ** 0.5
print("Means:", n, " Mean of the means:", round(mean, 2), " SD of the means:", round(sd, 2))
```

The mean of the means should be close to **56** (E(X̄) = μ), and their SD close to **5.03 ÷ √10 = 1.59** (the standard error).

---

## Day 4: Practice problems

### Section A

**A1.** E(X̄) = **80**. SD(X̄) = 15 ÷ 5 = **3**. For n = 100: 15 ÷ 10 = **1.5**.

**A2.** (a) **Parameter**. (b) **Statistic**. (c) **Parameter**. (d) **Statistic**.

**A3.** (a) z = (52 − 56) ÷ 5 = −0.8. P = 1 − 0.7881 = **0.2119**.
(b) SD(X̄) = 5 ÷ 4 = 1.25. z = −4 ÷ 1.25 = −3.2. P = 1 − 0.9993 = **0.0007**. A box of 16 averaging under 52 g almost never happens.

**A4.** SD(X̄) = 0.5 ÷ 3 = 0.1667. z = ±0.2 ÷ 0.1667 = ±1.2.
P = 0.8849 − 0.1151 = **0.7698**.

**A5.** n = 48 is large: CLT. SD(X̄) = √3 ÷ √48 = √(1/16) = **0.25**.
z = (3.5 − 3) ÷ 0.25 = 2. P = 1 − 0.9772 = **0.0228**. A day that averages more than 3.5 customers per 10 minutes happens about 1 day in 44.

### Section B

**B6.** SE = 10 ÷ 5 = 2. Margin = 3.92. **(68.08, 75.92)**.

**B7.** 90%: 72 ± 1.645 × 2 = 72 ± 3.29 = **(68.71, 75.29)**.
99%: 72 ± 2.576 × 2 = 72 ± 5.15 = **(66.85, 77.15)**.
On the number line, the three intervals are nested: 90% inside 95% inside 99%.

**B8.** SE = 0.4 ÷ √64 = 0.05. Margin = 1.96 × 0.05 = 0.098.
95% CI: **(9.75 kg, 9.95 kg)**. The whole interval is **below 10 kg**. "We're 95% confident that Haji Rahim's '10 kg' flour bags weigh between 9.75 and 9.95 kg on average: they are light. He needs to fill them more."

**B9.** (a) n = (1.96 × 12 ÷ 2)² = 11.76² = 138.3 → **139**.
(b) n = (1.96 × 12 ÷ 1)² = 23.52² = 553.2 → **554**. (Half the margin: four times the sample.)

**B10.** p̂ = 18 ÷ 120 = 0.15. (18 yeses, 102 nos ✓.)
SE = √(0.15 × 0.85 ÷ 120) = 0.0326. Margin = 0.064.
95% CI: **(0.086, 0.214)**. "We're 95% confident that between about 9% and 21% of Buner lambs are twins." (Baba's 11% from Week 10 is inside.)

### Section C

**C11.** (a) The **99%** interval: more confidence needs a wider net.
(b) **n = 50**: a smaller sample has a bigger standard error σ ÷ √n, so a wider interval.

**C12.** x̄ = **52**. Margin = **4**. 4 = 1.96 × 10 ÷ √n, so √n = 4.9 and **n = 24**.

**C13.** (a) **Wrong.** The interval is about the **mean**, not single children.
(b) **Wrong**, strictly. μ is fixed: it's either in the interval or not. The 95% is about the **method**, not this one interval. (Many people say this, and it's not a terrible way to talk, but in an exam, use (c).)
(c) **Right.** That's exactly what 95% confident means.
(d) **Right.** Four times the sample gives √4 = 2 times smaller SE, so half the width.

**C14.** SE = 900 ÷ √36 = 150. Margin = 1.96 × 150 = 294.
95% CI: **(8 306, 8 894) mAh**. 10 000 is far above the whole interval, so the label is **not believable**.
"Chacha, we're 95% confident that these power banks hold between about 8 300 and 8 900 mAh on average. The 10 000 on the label is wrong."

**C15.** Bibi: SE = 5 ÷ 10 = 0.5. 56 ± 0.98 = **(55.02, 56.98)**.
Sister: SE = 5 ÷ 5 = 1. 54.2 ± 1.96 = **(52.24, 56.16)**.
They **overlap** (from 55.02 to 56.16). So we **can't** say clearly that her sister's eggs are lighter: the difference could be chance. A bigger sample of her sister's eggs would help.

### Section D

**D16.** SE = √(0.5 × 0.5 ÷ 400) = √0.000625 = 0.025. Margin = 1.96 × 0.025 = **0.049, about ±5%**.

**D17.** (a) SD(X̄) = 5 ÷ 2 = 2.5. z = (1005 − 1012) ÷ 2.5 = −2.8. P = 1 − 0.9974 = **0.0026**.
(b) One bag: z = (1000 − 1012) ÷ 5 = −2.4. P(under 1000) = 1 − 0.9918 = 0.0082. P(none of 4) = 0.9918⁴ = 0.9676. P(at least one) = **0.0324**.

**D18.** SD(X̄) = 5.77 ÷ √50 = 0.816. z = (9 − 10) ÷ 0.816 = −1.22. P = 1 − 0.8888 = **0.1112**.
95% of 50-morning means: 10 ± 1.96 × 0.816 = 10 ± 1.60: **8.4 to 11.6 minutes**.

**D19.** n = (2.576 × 0.5 ÷ 0.1)² = 12.88² = 165.9 → **166 lambs**.

**D20.** (a) Now: 3.91 ± 1.96 × 0.48 ÷ √20 = 3.91 ± 0.21 = **(3.70, 4.12) kg**.
Forty years ago: 3.35 ± 1.96 × 0.42 ÷ √12 = 3.35 ± 0.24 = **(3.11, 3.59) kg**.
(b) The intervals **don't overlap**: the old one ends at 3.59, and the new one starts at 3.70.
(c) They suggest that the mean weight of lambs really is **higher now**, by about half a kilo. It's very hard to get two samples this far apart by chance.
(d) Any two: **small samples** (20 and 12): the 1.96 intervals are a little too narrow (the t-distribution would make them wider); **measurement bias**: the old lambs were weighed on the bazaar **hook scale**, the new ones on Chacha's **digital scale**, and if the hook scale read low, the difference might be the scale, not the lambs; **one spring each**: one year might be unusual (a good spring, a bad winter); the lambs aren't a **random sample** of all lambs from each time. Week 14 will look at this properly.

---

## Day 5: Quiz answers

### Part A (1 each)

1 **(a)**, 2 **(b)**, 3 **(b)**, 4 **(c)**, 5 **(d)**, 6 **(b)**, 7 **(b)**, 8 **(b)**.

### Part B (2 each)

**B1.** SD(X̄) = 5 ÷ √25 = **1** (1). z = (57 − 56) ÷ 1 = 1. P(X̄ > 57) = 1 − 0.8413 = **0.1587** (1).
**Watch out:** using σ = 5 gives 0.4207: that's for **one** egg.

**B2.** SE = 6 ÷ √36 = 1. Margin = 1.96 (1). 95% CI: **(43.04, 46.96)** (1).

**B3.** p̂ = 70 ÷ 200 = 0.35. SE = √(0.35 × 0.65 ÷ 200) = 0.0337 (1). Margin = 0.066. 95% CI: **(0.284, 0.416)** (1). About 28% to 42% of Buner households.

**B4.** n = (1.96 × 8 ÷ 2)² = 7.84² = 61.5 (1). Round up: **n = 62** (1).

**B5.** For example (1 mark each sentence): "If many people took random samples of rice bags and made an interval like this from each one, about 95 out of 100 of their intervals would contain the true mean weight of all your rice bags. We don't know for certain that this one does, but the method is right 95 times in 100."

### Part C (6 marks)

(a) n = 40 is **large**, so s is a good estimate of σ, and by the **central limit theorem** the mean of 40 trips is about normal, whatever the shape of single trip times (1).
(b) SE = 7 ÷ √40 = 1.107. Margin = 1.96 × 1.107 = 2.17. 95% CI: **(49.8, 54.2) minutes** (1).
(c) 45 minutes is well **below** the whole interval, so the poster is not believable as an average. Most trips take about 50 to 54 minutes on average. (Maybe 45 is the fastest trip, on an empty road.) (1)
(d) 52 ± 2.576 × 1.107 = 52 ± 2.85: **(49.1, 54.9) minutes** (1).
(e) n = (1.96 × 7 ÷ 1)² = 13.72² = 188.2 (1). Round up: **189 trips** (1).

**Total: 24 marks.**
