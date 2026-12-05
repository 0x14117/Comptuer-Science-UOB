# Statistics Week 12: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

All Φ values come from the [Normal Table](Normal-Table.md). Round z to 2 decimal places before you use the table.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** Φ(0.85) = **0.8023**.
P(Z > 1.5) = 1 − 0.9332 = **0.0668**.
P(Z < −0.4) = 1 − Φ(0.4) = 1 − 0.6554 = **0.3446**.
P(−1 < Z < 2) = Φ(2) − Φ(−1) = 0.9772 − (1 − 0.8413) = 0.9772 − 0.1587 = **0.8185**.

**2.** P(X < 56): z = (56 − 50) ÷ 4 = 1.5. Φ(1.5) = **0.9332**.
P(X > 45): z = (45 − 50) ÷ 4 = −1.25. P(Z > −1.25) = Φ(1.25) = **0.8944** (by symmetry, the area to the right of −1.25 is the same as the area to the left of 1.25).

**3.** z for 3.0: (3.0 − 3.9) ÷ 0.5 = −1.8. z for 4.0: (4.0 − 3.9) ÷ 0.5 = 0.2.
P = Φ(0.2) − Φ(−1.8) = 0.5793 − (1 − 0.9641) = 0.5793 − 0.0359 = **0.5434**.
About 54% of lambs weigh between 3.0 and 4.0 kg.

**4.** z = (185 − 180) ÷ 3 = 1.67. P(T > 185) = 1 − Φ(1.67) = 1 − 0.9525 = **0.0475**. About 1 journey in 20 takes more than 3 hours 5 minutes.

**5.** (a) 170 − 2 × 6 = **158 cm** to 170 + 2 × 6 = **182 cm**.
(b) 182 is 2 SDs above the mean. 95% are within 2 SDs, so 5% are outside, split equally: **about 2.5%** are taller than 182 cm.

**6.** (a) **Yes**: measured, symmetric, one peak, many small causes.
(b) **No**: incomes are **skewed** (a few very rich families, like the landlord in Week 3).
(c) **No**: small **counts** (0, 1, 2, ...): use the **Poisson**.
(d) **Yes**: measured, and a machine's small random errors make a bell around its setting.

**7.** z = (2.9 − 3.9) ÷ 0.5 = −2. P(W < 2.9) = Φ(−2) = 1 − 0.9772 = **0.0228**.
About 2% of lambs weigh less than Little One. He's right at the edge of "unusual" (z = −2). In Week 5, with the more exact mean 3.91 and SD 0.48, his z was −2.10: just past −2, so "unusual". Both answers say the same thing: Little One is very small, but not impossibly small.

---

## Day 2: Revision questions

**1.** (a) **z = 1.2816**.
(b) Area to the left = 0.90: **z = 1.2816**.
(c) 0.25 is less than 0.5: the z for 0.75 is 0.6745, so **z = −0.6745**.
(d) The middle 99% leaves 0.5% in each tail. Area to the left of z = 0.995: **z = 2.5758**.

**2.** Area to the left = 0.75: z = 0.6745. x = 3.9 + 0.6745 × 0.5 = 3.9 + 0.337 = **4.24 kg**. Three lambs in four are lighter than 4.24 kg.

**3.** (a) Area to the left = 0.10: z = −1.2816. x = 170 − 1.2816 × 6 = 170 − 7.69 = **162.3 cm**. Boys shorter than about 162 cm sit at the front.
(b) Area to the left = 0.975: z = 1.96. x = 170 + 1.96 × 6 = 170 + 11.76 = **181.8 cm**.

**4.** Top 20%: area to the left = 0.80, z = 0.8416. x = 56 + 0.8416 × 5 = 56 + 4.21 = **60.2 g**. Eggs heavier than about 60 grams are "large".

**5.** Bottom 2.5%: z = −1.96. 500 = μ − 1.96 × 8 = μ − 15.68. **μ = 515.7 ml**. The machine should be set to about 516 ml.

**6.** Top 10%: z = 1.2816. 30 = 25 + 1.2816 σ. 5 = 1.2816 σ. **σ = 3.90 minutes**.

**7.** For example: "With a rough scoop, the bags are very spread out, so to keep the light ones above 1 kg, you have to aim high, and most bags get a lot of free sugar. With a precise scoop, the bags are all close together, so you can aim just above 1 kg and still have almost none under. Less spread means less free sugar, so you keep more of your money."

---

## Day 3: Data lab

### Task 1

(a)

| Weight (g) | 40–45 | 45–50 | 50–55 | 55–60 | 60–65 | 65–70 | Total |
|---|---|---|---|---|---|---|---|
| Eggs | 2 | 8 | 29 | 34 | 24 | 3 | 100 |

(b) Six bars, highest at 55–60, lower on both sides.
(c) The 50th and 51st values are both 56. **Median = 56 g**.
(d) For example: "The histogram has one peak, in the middle, and drops off on both sides, roughly a bell. The mean (56.0) and median (56) are the same, so it's symmetric. A normal model is sensible."

### Task 2

(a) Mean = 5600 ÷ 100 = **56.0 g**.
(b) Σx² ÷ 100 = 3161.26. Mean² = 3136. Variance = 3161.26 − 3136 = 25.26. **σ = √25.26 = 5.03 ≈ 5.0 g**.
(c) 68%: 51 to 61 g. 95%: 46 to 66 g. 99.7%: 41 to 71 g.
(d) Between 51 and 61: **68**. Between 46 and 66: **97**. Between 41 and 71: **100**.
(e) For example: "The rule says 68, 95 and 99.7 out of 100. Bibi's eggs give 68, 97 and 100. The 68–95–99.7 rule works very well for her eggs."

### Task 3

(a) Small: z = (50 − 56) ÷ 5 = −1.2. P(X < 50) = 1 − 0.8849 = **0.1151**.
Large: z = (60 − 56) ÷ 5 = 0.8. P(X > 60) = 1 − 0.7881 = **0.2119**.
Medium: 1 − 0.1151 − 0.2119 = **0.6730**.

(b)

| Grade | Observed | Expected (× 100) |
|---|---|---|
| Small (under 50) | 10 | 11.5 |
| Medium | 68 | 67.3 |
| Large (over 60) | 22 | 21.2 |

The model and the eggs agree very closely.

(c) E(price) = 25 × 0.1151 + 30 × 0.6730 + 36 × 0.2119 = 2.88 + 20.19 + 7.63 = **Rs 30.70** an egg.

(d) The new sign gives about Rs 0.70 more per egg. 9 eggs a day × 30 days = 270 eggs a month. 270 × 0.70 ≈ **Rs 190 a month better**.
"Bibi, your hens lay more large eggs than small ones, so the new sign is a little better for you: about Rs 190 a month."

### Task 4

(a) Top 5%: z = 1.6449. x = 56 + 1.6449 × 5 = **64.2 g**. Above 64.2 g: 65, 65, 66: **3 eggs**. The model says 5. Close, for such a small tail.
(b) Bottom 10%: z = −1.2816. x = 56 − 1.2816 × 5 = **49.6 g**. Below 49.6 g: **10 eggs** (everything up to 49). The model says 10. Exactly right.
(c) 56 ± 1.96 × 5 = 56 ± 9.8: **46.2 g to 65.8 g**. (In the data, 95 of the 100 eggs are in this range: the model says 95.)

### Task 5

(a) **Yes**: mean 56.0, SD 5.03; small 10, medium 68, large 22. The model numbers (11.6, 67.1, 21.3) are a little different from Task 3 because the program uses SD 5.03 instead of 5.

(b) It prints **0.8849 0.975 0.5**: exactly the table. With 10 rectangles, it prints about **0.8887 0.9773 0.5**: close, but not exact. Ten wide rectangles don't fit under a curve as closely as a thousand thin ones. The thinner the rectangles, the closer the total is to the true area. (That's the **definite integral**, Calculus Week 13.)

(c) **Slot 6** is usually tallest. Each grain's slot is the number of "right" bounces in 12 tries, which is **B(12, ½)**. Its mean is np = 12 × ½ = **6**.

(d) The peak moves to **slot 12** (24 × ½). The hill is wider in slots (its SD is √(24 × ½ × ½) = 2.45 slots, instead of 1.73), but **narrower** compared with the number of slots: most grains are in the middle third of the board.

(e) **Yes, smoother.** With more grains, the count in each slot gets closer to what the probability says, and the random bumps get smaller compared with the hill. (Week 6: Shahzeb's cup was "more honest" after 400 picks than after 40.)

---

## Day 4: Practice problems

### Section A

**A1.** Φ(1.34) = **0.9099**. P(Z > 0.72) = 1 − 0.7642 = **0.2358**. P(Z < −1.5) = 1 − 0.9332 = **0.0668**.
P(−0.5 < Z < 1.5) = 0.9332 − (1 − 0.6915) = 0.9332 − 0.3085 = **0.6247**.

**A2.** 68%: **17 to 23**. 95%: **14 to 26**. 99.7%: **11 to 29**. 26 is 2 SDs above, so **about 2.5%** are above 26.

**A3.** P(W > 4.2): z = 0.6. 1 − 0.7257 = **0.2743**.
P(3.6 < W < 4.6): z = −0.6 and 1.4. Φ(1.4) − Φ(−0.6) = 0.9192 − 0.2743 = **0.6449**.

**A4.** z = (140 − 125) ÷ 10 = 1.5. P = 1 − 0.9332 = **0.0668**. 300 × 0.0668 ≈ **20 children**.

**A5.** (a) **Yes**: measured; the small random errors of the scoop make a bell around its average.
(b) **No**: a small **count**. Poisson.
(c) **Yes** (roughly): measured, one peak, many small causes (legs, practice, food, the wind).
(d) **No**: **skewed**. Most houses are ordinary, and a few are very expensive.

### Section B

**B6.** (a) **1.96**. (b) Area to the left 0.90: **1.2816**. (c) The z for 0.70 is 0.5244, so **−0.5244**. (d) 5% in each tail, area to the left 0.95: **1.6449**.

**B7.** Heaviest 15%: area to the left = **0.85**, z = 1.0364. x = 56 + 1.0364 × 5 = **61.2 g**. (If you got 50.8 g, you used 0.15. Your answer must be above 56.)

**B8.** Top 20%: z = 0.8416. x = 30 + 0.8416 × 8 = 36.7. The lowest mark that gets a place is **37**.

**B9.** Bottom 5%: z = −1.6449. 2000 = μ − 1.6449 × 10. **μ = 2016.4 g**.

**B10.** Top 20%: z = 0.8416. 55 = 50 + 0.8416 σ. **σ = 5 ÷ 0.8416 = 5.94 m**.

### Section C

**C11.** z = 5 ÷ 3 = 1.67. P(T > 185) = 1 − 0.9525 = **0.0475**.
P(175 < T < 185) = Φ(1.67) − Φ(−1.67) = 0.9525 − 0.0475 = **0.905**. About 9 journeys in 10 take between 2 hours 55 and 3 hours 5 minutes.

**C12.** (a) **No**: a small count. Binomial (7 days, each egg or no egg) or Poisson. (b) **Yes**: normal. (c) **No**: a count in a time: **Poisson**. (d) **No**: flat: **uniform** U(0, 20).

**C13.** (a) P(one over 4.5) = 0.1151. Both: 0.1151 × 0.1151 = **0.0132**.
(b) P(one is **not** under 3.0) = 1 − 0.0359 = 0.9641. P(neither) = 0.9641² = 0.9295. P(at least one) = 1 − 0.9295 = **0.0705**.

**C14.** z = (145 − 125) ÷ 10 = **2**. That's just outside −1.96 to 1.96, so **yes**, Laila is unusually tall for her school (only just).
P(taller) = 1 − Φ(2) = 1 − 0.9772 = **0.0228**. Only about 1 child in 44 is taller than Laila.

**C15.** Maths: z = (70 − 60) ÷ 5 = **2**. Φ(2) = 0.9772: she beat about **97.7%** of the class.
Physics: z = (80 − 65) ÷ 10 = **1.5**. Φ(1.5) = 0.9332: she beat about **93.3%**.
She did **better in maths**, compared with the class, even though her physics mark was higher.

### Section D

**D16.** 68% is within 1 SD. **μ = 50** (halfway), **σ = 10**.

**D17.** Small: z = (120 − 125) ÷ 10 = −0.5. P = 1 − Φ(0.5) = 1 − 0.6915 = **0.3085**.
Large: z = (135 − 125) ÷ 10 = 1. P = 1 − 0.8413 = **0.1587**.
Medium: 1 − 0.3085 − 0.1587 = **0.5328**.
For 300 children: small 300 × 0.3085 = 92.6; medium 300 × 0.5328 = 159.8; large 300 × 0.1587 = 47.6.
Order about **93 small, 160 medium and 48 large**. (A careful Miss Saima might order one or two extra of each.)

**D18.** P(none of 10 under 3.0) = 0.9641¹⁰ = 0.694. P(at least one) = 1 − 0.694 = **0.306**. There's about a 30% chance that at least one of 10 lambs is under 3 kg.

**D19.** Bottom 10%: 1000 = μ − 1.2816σ. Top 5%: 1030 = μ + 1.6449σ.
Subtract: 30 = 2.9265σ, so **σ = 10.25 g**.
Then μ = 1000 + 1.2816 × 10.25 = 1000 + 13.14 = **1013.1 g**.

**D20.** (a) z = (4.0 − 3.35) ÷ 0.42 = 1.55. P(W ≥ 4.0) = 1 − Φ(1.55) = 1 − 0.9394 = **0.0606**.
(b) 20 × 0.0606 = **1.2 lambs**: about one.
(c) "If lambs today were just like lambs forty years ago, getting 10 or more lambs of 4 kg or more out of 20 would happen about 7 times in a hundred million springs. That's so unlikely that we can say: something has changed."
(d) **No, not by itself.** Something has changed, but it might not be the lambs. For example: the old lambs were weighed on the **hook scale in the bazaar**, and the new ones on Chacha's **digital scale**. If the old scale read low, the old lambs would look lighter than they really were (**measurement bias**, Week 1). Other possible reasons: different feed, a different ram, a different breed. Week 14 will look at this properly.

---

## Day 5: Quiz answers

### Part A (1 each)

1 **(c)**, 2 **(b)**, 3 **(c)**, 4 **(b)**, 5 **(b)**, 6 **(c)**, 7 **(b)**, 8 **(c)**.

### Part B (2 each)

**B1.** z = (53 − 50) ÷ 4 = 0.75. P(X < 53) = Φ(0.75) = **0.7734** (1).
z for 46 = −1. P(46 < X < 53) = 0.7734 − (1 − 0.8413) = 0.7734 − 0.1587 = **0.6147** (1).

**B2.** z = (4.8 − 3.9) ÷ 0.5 = 1.8. P(W > 4.8) = 1 − 0.9641 = **0.0359** (1). Out of 20: 20 × 0.0359 = **0.72**, so less than one lamb (1).

**B3.** Bottom 20%: z = −0.8416. x = 56 − 0.8416 × 5 = **51.8 g** (1).
Middle 95%: 56 ± 1.96 × 5 = **46.2 g to 65.8 g** (1).

**B4.** σ = √16 = **4** (1). z = (56 − 50) ÷ 4 = 1.5. P(X > 56) = 1 − 0.9332 = **0.0668** (1).
**Watch out:** using σ = 16 gives z = 0.38 and 0.352: wrong. In N(μ, σ²), the second number is the **variance**.

**B5.** Top 10%: z = 1.2816 (1). 36 = 30 + 1.2816σ, so **σ = 6 ÷ 1.2816 = 4.68 minutes** (1).

### Part C (6 marks)

(a) Any two (1): speed is **measured** (continuous); it probably has **one peak** around his usual speed and is **symmetric**; it comes from **many small causes** added together (run-up, arm, grip, tiredness, wind).
(b) z = (120 − 110) ÷ 6 = 1.67. P = 1 − 0.9525 = **0.0475** (1).
(c) z = (100 − 110) ÷ 6 = −1.67 and (115 − 110) ÷ 6 = 0.83. P = 0.7967 − 0.0475 = **0.7492** (1).
(d) Top 5%: z = 1.6449. x = 110 + 1.6449 × 6 = **119.9 km/h** (1).
(e) P(one ball is **not** over 120) = 0.9525. P(none of 6) = 0.9525⁶ = 0.7468 (1). P(at least one) = 1 − 0.7468 = **0.253** (1). "In about one over in four, Imran bowls at least one ball faster than 120 km/h."

**Total: 24 marks.**
