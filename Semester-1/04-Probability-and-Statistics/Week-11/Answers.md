# Statistics Week 11: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

Remember: e^(−λ) is the **e^x** key on your calculator (often SHIFT + ln). Put in the minus sign.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** X ~ Po(4). e^(−4) = 0.01832.
P(X = 2) = e^(−4) × 4² / 2! = 0.01832 × 16 / 2 = **0.1465**.
P(X ≤ 1) = P(0) + P(1) = e^(−4) + e^(−4) × 4 = 5 × 0.01832 = **0.0916**.

**2.** In 10 minutes, λ = 6 × 10/60 = **1**.
P(no cars) = e^(−1) = **0.3679**.
P(at least 2) = 1 − P(0) − P(1) = 1 − 0.3679 − 0.3679 = **0.2642**.
About a 37% chance that no car passes in 10 minutes, and about a 26% chance of two or more.

**3.** **No.** For a Poisson, the mean and variance should be about the same. Here the variance (4.5) is more than twice the mean (2.1). The goats probably come in **groups** (a herd arrives together), so they don't come "one at a time" and aren't independent.

**4.** (a) **Yes**: calls come at random, one at a time, at a steady average rate, and there's no top.
(b) **No**: there's a fixed number of tries (10) and a top (10 heads). That's **binomial**, B(10, 0.5).
(c) **Yes**: potholes in a fixed length of road, at random, at an average rate.
(d) **No**: there's a fixed number of students (30), so there's a top. That's **binomial** (if students are absent independently).

**5.** For 6 pages, λ = 6 × 0.5 = **3**. e^(−3) = 0.04979.
P(no mistakes) = e^(−3) = **0.0498**.
Chain: P(1) = 0.04979 × 3/1 = 0.14936; P(2) = 0.14936 × 3/2 = 0.22404.
P(at most 2) = 0.04979 + 0.14936 + 0.22404 = **0.4232**.

**6.** λ = np = 500 × 0.004 = **2**.
P(X = 3) = e^(−2) × 2³ / 3! = 0.13534 × 8 / 6 = **0.1804**.

**7.** 15 minutes is 3 lots of 5 minutes, so λ = 3 × 2 = **6**.
P(no customers) = e^(−6) = **0.00248**. Almost never: about 1 time in 400.

---

## Day 2: Revision questions

**1.** W ~ U(0, 30), so f(w) = 1/30.
P(W < 10) = 10 × 1/30 = **1/3**.
P(W > 25) = 5 × 1/30 = **1/6**.
E(W) = (0 + 30)/2 = **15 minutes**.
SD(W) = 30/√12 = 30/3.464 = **8.66 minutes**.

**2.** For example: "Weight is measured, so there are endless possible weights between any two values, and 'exactly 3.5000…' is just one point with no width, so its area (probability) is 0. But 3.45 to 3.55 is a strip with a width, so it has some area under the curve, and that area is its probability."

**3.** ½ × 4 × h = 1, so 2h = 1, **h = 0.5**.
At x = 1 (halfway up the left side), the height is 0.25. P(X < 1) = ½ × 1 × 0.25 = **0.125**.
By symmetry, P(X > 3) = 0.125 too. So P(1 < X < 3) = 1 − 0.125 − 0.125 = **0.75**.

**4.** The shape is a triangle with base 4 and height f(4) = 4/8 = 0.5. Area = ½ × 4 × 0.5 = **1** ✓.
P(X < 2): a triangle with base 2 and height 2/8 = 0.25. Area = ½ × 2 × 0.25 = **0.25**.
Median m: the area to the left of m is ½ × m × m/8 = m²/16. Set m²/16 = 0.5, so m² = 8, **m = √8 = 2.83**.

**5.** Total = 20 lambs.

| Weight (kg) | Lambs | Rel. freq. | Width | Density |
|---|---|---|---|---|
| 3.0 to 3.5 | 4 | 0.2 | 0.5 | **0.4** |
| 3.5 to 4.0 | 6 | 0.3 | 0.5 | **0.6** |
| 4.0 to 5.0 | 10 | 0.5 | 1.0 | **0.5** |

Check: areas 0.2 + 0.3 + 0.5 = 1 ✓.
The last bar is lower because its class is **twice as wide**. Its 10 lambs are spread over 1 kg, not 0.5 kg. In a histogram, the **area** shows how many, not the height.

**6.** f(x) = 1/(8 − 2) = **1/6** for 2 ≤ x ≤ 8.
P(3 < X < 5) = 2 × 1/6 = **1/3**.
E(X) = (2 + 8)/2 = **5**.

**7.** (a) **Continuous** (measured time). (b) **Discrete** (counted). (c) **Continuous** (measured). (d) **Discrete** (counted). (e) **Continuous** (measured).

---

## Day 3: Data lab

### Task 1

(a)

| Visits x | 0 | 1 | 2 | 3 | 4 | Total |
|---|---|---|---|---|---|---|
| Weeks f | 19 | 20 | 13 | 6 | 2 | 60 |

(b) Σxf = 0 + 20 + 26 + 18 + 8 = 72. Mean = 72 ÷ 60 = **1.2** visits a week.
Σx²f = 0 + 20 + 52 + 54 + 32 = 158. Variance = 158 ÷ 60 − 1.2² = 2.633 − 1.44 = **1.19**.
(c) The mean (1.2) and the variance (1.19) are almost the same. That's what a Poisson should look like, so a Poisson model is a good idea.
(d) Any sensible answer. For example: "**Independent** is the weakest. Wolves hunt in packs, so if they come once, they may come back the next night. Or **steady rate**: a very cold week might bring more visits."

### Task 2

(a) and (b): e^(−1.2) = 0.3012. Use the chain P(r) = P(r − 1) × 1.2/r.

| x | P(X = x) | Expected (× 60) | Observed |
|---|---|---|---|
| 0 | 0.3012 | 18.1 | 19 |
| 1 | 0.3614 | 21.7 | 20 |
| 2 | 0.2169 | 13.0 | 13 |
| 3 | 0.0867 | 5.2 | 6 |
| 4 | 0.0260 | 1.6 | 2 |

(c) Two bars for each x, side by side, nearly the same height.
(d) For example: "The observed weeks are very close to the Poisson's expected weeks, never more than 2 weeks apart. Po(1.2) is a good model for wolf visits in a normal winter."

### Task 3

(a) λ = 12 × 1.2 = **14.4** visits a winter. SD = √14.4 = **3.79**.
(b) 2 SDs from λ: 14.4 − 7.6 = 6.8 and 14.4 + 7.6 = 22.0. All five winters (12, 17, 17, 13, 13) are between 6.8 and 22.0. **No winter was unusual.**
(c) For 3 weeks, λ = 3 × 1.2 = **3.6**. P(X ≥ 7) = 1 − P(X ≤ 6) = 1 − 0.927 = **0.073**.
"Baba, in a normal winter, seven visits in three weeks would happen only about 7 times in 100. It's not impossible, but it's unusual. Something may have changed."
(d) λ = 1.2 ÷ 7 = 0.171. P(at least one) = 1 − e^(−0.171) = 1 − 0.843 = **0.158**. About 1 night in 6.

### Task 4

(a) The dots are spread fairly evenly from 0 to 20, with no big pile in one place. It looks **flat**, roughly.
(b) Sum = 200, so mean = 200 ÷ 20 = **10.0** minutes. Exactly E(W) = (0 + 20)/2 = 10.
(c) Under 5: 3, 2, 1, 4: **4 out of 20 = 0.2**. The model says P(W < 5) = 5/20 = **0.25** (5 out of 20).
Over 15: 18, 16, 19, 17: **4 out of 20 = 0.2**. The model says **0.25** too. (15 itself is not "over 15".)
With only 20 waits, 4 instead of 5 is very close.
(d) Model SD = 20/√12 = **5.77**. The data's 5.36 is a little smaller, but close.
(e) For example: "The mean, the fractions and the SD are all close to what U(0, 20) says. The uniform model fits Zarak's bus waits well."

### Task 5

(a) **Yes**: mean 1.2; observed 19, 20, 13, 6, 2; expected 18.1, 21.7, 13.0, 5.2, 1.6.

(b) For example:

```python
total = 0
for x in sticks:
    total = total + (x - lam) ** 2
print("Variance:", round(total / weeks, 3))
```

It prints **Variance: 1.193**.

(c) `random.random()` gives any decimal from 0 up to 1, and every part of that range is equally likely. Multiplying by 20 stretches it to 0 up to 20, still equally likely everywhere: that's **U(0, 20)**. `random.random() * 30` models a bus every **30 minutes**: U(0, 30).

(d) Change `if w < 5:` to `if w > 15:`. You get about **0.25** (it changes a little each run). The model says 5/20 = **0.25**.

(e) The total becomes 72 + 7 = 79 visits in 63 weeks: mean = 79 ÷ 63 = **1.25** (it was 1.2). It changes very little, because 3 new weeks are only a small part of 63 weeks. One unusual stretch hardly moves a long average.

---

## Day 4: Practice problems

### Section A

**A1.** P(0) = e^(−2) = **0.1353**. P(1) = 0.1353 × 2/1 = **0.2707**. P(2) = 0.2707 × 2/2 = **0.2707**.

**A2.** (a) **Yes**: random, one at a time, steady rate on a clear night, no top.
(b) **No**: fixed n = 4 children and a top of 4. Binomial.
(c) **Not a good model**: the rate isn't steady all day (busy in the evening, quiet at lunch), and families come together, not one at a time.
(d) **Yes**: mistakes on a page happen at random, at an average rate.

**A3.** In 30 minutes, λ = 2. P(X = 2) = e^(−2) × 2²/2! = 0.1353 × 2 = **0.2707**.
In 15 minutes, λ = 1. P(X = 0) = e^(−1) = **0.3679**.

**A4.** In 500 m, λ = 5 × 0.8 = **4**. e^(−4) = 0.01832.
P(0) = 0.01832; P(1) = 0.07326; P(2) = 0.14653.
P(at most 2) = **0.2381**. About a 24% chance.

**A5.** (a) Σxf = 0 + 18 + 18 + 9 = 45; mean = 45/50 = **0.9**.
Σx²f = 0 + 18 + 36 + 27 = 81; variance = 81/50 − 0.81 = 1.62 − 0.81 = **0.81**.
(b) Mean 0.9 and variance 0.81 are close, so **yes**, a Poisson model looks sensible.
(c) Po(0.9): e^(−0.9) = 0.4066.

| Mistakes | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P | 0.4066 | 0.3659 | 0.1647 | 0.0494 |
| Expected (× 50) | 20.3 | 18.3 | 8.2 | 2.5 |
| Observed | 20 | 18 | 9 | 3 |

The expected and observed pages are very close. Po(0.9) fits well.

### Section B

**B6.** E(X) = **9**, Var(X) = **9**, SD(X) = √9 = **3**.

**B7.** λ = np = 2000 × 0.001 = **2**. e^(−2) = 0.1353.
P(0) + P(1) + P(2) = 0.1353 + 0.2707 + 0.2707 = 0.6767.
P(at least 3) = 1 − 0.6767 = **0.3233**.

**B8.** In 2 weeks, λ = 2.4. P(0) = e^(−2.4) = **0.0907**. About 9 times in 100.

**B9.** **No.** The variance (7) is much bigger than the mean (3), but for a Poisson they should be about the same. Customers often come in **groups** (a family, friends together), or in busy and quiet times, so they don't arrive one at a time at a steady rate.

**B10.** e^(−λ) = 0.2, so −λ = ln 0.2 = −1.609. **λ = 1.609**. Check: e^(−1.609) = 0.200 ✓. (Not log 0.2 = −0.699: that's base 10.)

### Section C

**C11.** f(w) = **1/15** for 0 ≤ w ≤ 15. P(W < 6) = 6 × 1/15 = **0.4**. E(W) = **7.5 minutes**.

**C12.** (a) **Continuous**. (b) **Discrete**. (c) **Continuous**. (d) **Discrete**. (e) **Continuous**.

**C13.** (a) E(X) = (0 + 2)/2 = **1 m**: the middle, on average.
(b) The shorter piece is under 0.5 m if the cut is between 0 and 0.5 **or** between 1.5 and 2. Total length 1 m out of 2 m. P = 1 × 1/2 = **0.5**.

**C14.**

| Time | Students | Rel. freq. | Width | Density |
|---|---|---|---|---|
| 0 to 10 | 8 | 0.2 | 10 | **0.02** |
| 10 to 20 | 12 | 0.3 | 10 | **0.03** |
| 20 to 40 | 16 | 0.4 | 20 | **0.02** |
| 40 to 60 | 4 | 0.1 | 20 | **0.005** |

Areas: 0.2 + 0.3 + 0.4 + 0.1 = **1** ✓.

**C15.** ½ × 6 × h = 1, so **h = 1/3**.
At x = 2, height = (2/3) × (1/3) = 2/9. P(X < 2) = ½ × 2 × 2/9 = **2/9 ≈ 0.222**.
By symmetry, P(X > 4) = 2/9. P(2 < X < 4) = 1 − 4/9 = **5/9 ≈ 0.556**.

### Section D

**D16.** 4 × k = 1, so **k = 0.25**. P(1 < X < 2.5) = 1.5 × 0.25 = **0.375**.

**D17.** (a) Triangle: base 6, height 6/18 = 1/3. Area = ½ × 6 × 1/3 = **1** ✓.
(b) Base 3, height 3/18 = 1/6. Area = ½ × 3 × 1/6 = **0.25**.
(c) ½ × m × m/18 = m²/36 = 0.5, so m² = 18, **m = √18 = 4.24**.

**D18.** P(one wait under 5) = 5/20 = 0.25. Both: 0.25 × 0.25 = **0.0625**.
P(one wait over 15) = 0.25, so P(not over 15) = 0.75. P(neither) = 0.75 × 0.75 = 0.5625.
P(at least one over 15) = 1 − 0.5625 = **0.4375**.

**D19.** b/√12 = 5, so b = 5 × √12 = 5 × 3.464 = **17.32 minutes**.

**D20.** (a) Normal: λ = 4 × 1.2 = **4.8**. Hungry wolf: λ = 4 × 2.5 = **10**.
(b) "If nothing had changed, 9 or more visits in 4 weeks would happen only about 6 times in 100. If there's a hungry wolf, it would happen about 2 times in 3."
(c) P(X = 9 | normal) = e^(−4.8) × 4.8⁹ / 9! = **0.0307**.
P(X = 9 | hungry) = e^(−10) × 10⁹ / 9! = **0.1251**.
P(hungry | X = 9) = (0.5 × 0.1251) ÷ (0.5 × 0.1251 + 0.5 × 0.0307) = 0.06256 ÷ 0.07790 = **0.803**.
(d) "Baba, if both ideas were equally likely at the start, then after 9 visits in 4 weeks, there's about an 80% chance that a hungry wolf is coming."

---

## Day 5: Quiz answers

### Part A (1 each)

1 **(b)**, 2 **(a)**, 3 **(c)**, 4 **(d)**, 5 **(a)**, 6 **(b)**, 7 **(c)**, 8 **(b)**.

### Part B (2 each)

**B1.** P(X = 0) = e^(−2.5) = **0.0821** (1). P(X = 2) = 0.0821 × 2.5²/2 = **0.2565** (1).

**B2.** In 20 minutes, λ = 1: P(0) = e^(−1) = **0.368** (1).
In an hour, λ = 3: P(at least 2) = 1 − e^(−3) − 3e^(−3) = 1 − 4 × 0.0498 = **0.801** (1).

**B3.** λ = 400 × 0.005 = **2** (1). P(at most 1) = e^(−2) + 2e^(−2) = 3 × 0.1353 = **0.406** (1).

**B4.** f(w) = **1/12** for 0 ≤ w ≤ 12. P(3 < W < 7) = 4/12 = **1/3** (1). SD = 12/√12 = √12 = **3.46** (1).

**B5.** ½ × 10 × h = 1, so **h = 0.2** (1). At x = 4, height = (4/5) × 0.2 = 0.16. P(X < 4) = ½ × 4 × 0.16 = **0.32** (1).

### Part C (6 marks)

(a) Any two (1): shooting stars come **at random**, **one at a time**, **independently**, at a **steady average rate** on a clear night, and there's **no top**.
(b) λ = 6 × 30/60 = **3**. P(X = 3) = e^(−3) × 3³/3! = 0.0498 × 4.5 = **0.224** (1).
(c) "Fewer than 2" means **0 or 1**, not 2 (1). P(0) + P(1) = e^(−3) + 3e^(−3) = 4 × 0.0498 = **0.199** (1).
**Watch out:** P(X ≤ 2) = 0.423 is the wrong answer. Counts are discrete, so < and ≤ are different.
(d) Mean = **3**, SD = √3 = **1.73** (1).
(e) In 10 minutes, λ = 1. P(at least one) = 1 − e^(−1) = 1 − 0.368 = **0.632** (1). "Shahzeb has nearly a 2 in 3 chance of seeing at least one shooting star."

**Total: 24 marks.**
