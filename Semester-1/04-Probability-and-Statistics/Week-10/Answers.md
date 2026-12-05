# Statistics Week 10: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** 0.1 + 0.3 + k + 0.2 = 1, so **k = 0.4**.

| x | P(x) | x P(x) | x² P(x) |
|---|---|---|---|
| 0 | 0.1 | 0 | 0 |
| 1 | 0.3 | 0.3 | 0.3 |
| 2 | 0.4 | 0.8 | 1.6 |
| 3 | 0.2 | 0.6 | 1.8 |
| **Total** | **1** | **1.7** | **3.7** |

E(X) = **1.7**. Var(X) = 3.7 − 1.7² = 3.7 − 2.89 = **0.81**. SD(X) = √0.81 = **0.9**.

**2.** Outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT (8, each 1/8).

| x (heads) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X = x) | 1/8 | 3/8 | 3/8 | 1/8 |

E(X) = 0 + 3/8 + 6/8 + 3/8 = 12/8 = **1.5** heads.

**3.** Gain: +4950 with probability 1/200; −50 with probability 199/200.
E(gain) = 4950/200 − 50 × 199/200 = 24.75 − 49.75 = **−Rs 25**.
(Quicker: expected winnings = 5000/200 = 25; gain = 25 − 50 = −25.) On average, each ticket loses Rs 25: half its price.

**4.** E(X) = 0 × 0.2 + 1 × 0.7 + 2 × 0.1 = **0.9 eggs** a day. For 10 hens: 10 × 0.9 = **9 eggs** a day.

**5.** E(X) = 3.5, SD(X) ≈ 1.708. E(Y) = 2 × 3.5 + 1 = **8**. SD(Y) = 2 × 1.708 ≈ **3.42** (adding 1 doesn't change the spread).

**6.** For example: "3.5 isn't what you'll roll next time. It's what your rolls **average out to** if you roll a lot. If you rolled 100 times and added up all your numbers, you'd get about 350. Like 'the average family has 2.84 children': no family has 2.84, but it's a true summary of many families."

**7.** Expected winnings = (10 + 20 + 30 + 40) ÷ 4 = **Rs 25**. Expected gain = 25 − 30 = **−Rs 5**. **Not fair**: on average, a player loses Rs 5 a game. (A fair price would be Rs 25.)

---

## Day 2: Revision questions

**1.** (a) **Binomial**: n = 10, p = 1/6.
(b) **Not binomial**: no fixed number of tries (N fails).
(c) **Not binomial**: without replacement, the probability of a girl changes after each pick (S fails, and the picks aren't independent).
(d) **Binomial** (as a model): n = 7, p = 0.2. (In real life, rainy days aren't quite independent.)

**2.** P(X = 2) = 5C2 × 0.5⁵ = 10/32 = **0.3125**.
P(X ≥ 4) = P(4) + P(5) = 5/32 + 1/32 = 6/32 = **0.1875**.

**3.** P(X = 0) = 0.8⁶ ≈ **0.262**. P(X ≥ 1) = 1 − 0.262 = **0.738**.
E(X) = 6 × 0.2 = **1.2**. SD(X) = √(6 × 0.2 × 0.8) = √0.96 ≈ **0.98**.

**4.** n = 5, p = 0.3. P(X = 2) = 5C2 × 0.3² × 0.7³ = 10 × 0.09 × 0.343 ≈ **0.309**. P(X = 0) = 0.7⁵ ≈ **0.168**.

**5.** E(X) = 20 × 0.9 = **18**. SD = √(20 × 0.9 × 0.1) = √1.8 ≈ **1.34**. P(all 20) = 0.9²⁰ ≈ **0.122**.

**6.** Each seed: fail or grow (binary); independent; n = 4 fixed; p = 0.1 the same for each. So X ~ B(4, 0.1).
P(X ≥ 1) = 1 − P(X = 0) = 1 − 4C0 × 0.1⁰ × 0.9⁴ = 1 − 0.6561 = **0.3439**. The same as the midterm answer.

**7.** X ~ B(10, 0.7). P(X = 7) = 10C7 × 0.7⁷ × 0.3³ = 120 × 0.08235 × 0.027 ≈ **0.267**.
P(6) ≈ 0.200, P(7) ≈ 0.267, P(8) ≈ 0.233. The most likely number is **7** (np = 7).

---

## Day 3: Data lab

### Task 1

(a) Old: 1/11 ≈ **0.091**. New: 2/18 ≈ **0.111**.
(b) Combined: (1 + 2) / (11 + 18) = 3/29 ≈ **0.103**. (Not the average of 0.091 and 0.111: use totals.)
(c) They're close: 9% and 11%. With only 11 and 18 ewes, one extra set of twins would change the old estimate to 18% or the new to 17%. Small samples wobble a lot, so we can't say twins have become more (or less) common.

### Task 2

(a) **B**inary: twins or not. **I**ndependent: probably (but ewes share food and weather, which could affect them all together). **N** = 18. **S**ame p = 0.11 (but older and younger ewes may differ). The least certain are **independence** and **same p**.
(b) P(0) = 0.89¹⁸ ≈ **0.123**. P(1) = 18 × 0.11 × 0.89¹⁷ ≈ **0.273**. P(2) = 153 × 0.0121 × 0.89¹⁶ ≈ **0.287**.
(c) Bars at 0 to 5 with heights 0.123, 0.273, 0.287, 0.189, 0.088, 0.030, on an axis from 0 labelled "Probability", and "Sets of twins" along the bottom.
(d) P(X ≤ 1) = 0.123 + 0.273 = **0.396**. P(X ≥ 3) = 1 − 0.123 − 0.273 − 0.287 = **0.317**.
(e) E(X) = 18 × 0.11 = **1.98**. SD = √(18 × 0.11 × 0.89) ≈ **1.33**. "Next spring, expect about 2 sets of twins, give or take 1 or 2."

### Task 3

(a) P(Y = 0) = 0.89¹¹ ≈ **0.278**. P(Y = 1) = 11 × 0.11 × 0.89¹⁰ ≈ **0.377**. P(Y = 2) = 55 × 0.0121 × 0.89⁹ ≈ **0.233**.
(b) P(Y ≥ 3) = 1 − 0.278 − 0.377 − 0.233 = **0.112**, about 1 year in 9.
(c) **Not surprising**: Y = 1 is the most likely value (0.377).
(d) For example: "Three or more sets of twins in a year does happen, Baba: about one year in nine. So you probably did see years like that. But they weren't every year; we remember the special years best."

### Task 4

(a) Each throw: win or not (binary); throws independent; n = 100 fixed; p = 1/36 each time. E(W) = 100/36 ≈ **2.78** wins.
(b) P(W = 0) = (35/36)¹⁰⁰ ≈ **0.060**: about 1 Friday in 17, nobody wins.
(c) Profit = 2000 − 500W. E(profit) = 2000 − 500 × 2.78 ≈ **Rs 611**.
(d) P(W ≥ 5) = 1 − 0.854 = **0.146**: he has a losing Friday about **1 in 7** times. But over many Fridays, he wins about Rs 611 each, on average.

### Task 5

(a) With n = 11: 0.278, 0.377, 0.233, 0.086, ... matching Task 3. ✓ Part 2 still uses `random.randint(1, 100) <= 11`, which is a probability of 11/100 = 0.11, whatever n is.
(b) With n = 100, p = 1/36 and the new `if`: P(0) ≈ **0.06**, matching Task 4(b). ✓
(c) One star = **0.01** (1 percentage point). Multiplying by 100 turns 0.287 into 28.7, which rounds to 29 stars; without it, `round(0.287)` would be 0 stars.
(d) It adds 1 to the tally for the number of twins this spring: if a spring had 3 sets, `counts[3]` goes up by 1. The list needs n + 1 items because the number of twin sets can be **0, 1, ..., n**: that's n + 1 different values.
(e) It's **not** a problem: it's chance, the same wobble as Shahzeb's cup (Week 6). More simulated springs (10 000 instead of 1000) would bring the counts closer, in proportion, to the expected ones.

---

## Day 4: Practice problems

### Section A

**A1.** (a) 0.2 + 0.3 + 0.4 + 0.2 = **1.1**. **Not valid**: the probabilities must add to exactly 1.
(b) 0.1 + 0.25 + k + 0.35 = 1, so **k = 0.3**.

**A2.** E(X) = 0 + 0.4 + 0.4 + 0.3 = **1.1** chapattis. Over many mornings, Shahzeb eats about 1.1 chapattis a breakfast on average (about 11 every 10 days).

**A3.** Σ x² P(x) = 0 + 0.4 + 0.8 + 0.9 = 2.1. Var(X) = 2.1 − 1.1² = 2.1 − 1.21 = **0.89**. SD ≈ **0.94**.

**A4.** (a) Expected winnings = 60 × 1/6 + 20 × 1/6 = 10 + 3.33 = **Rs 13.33**. Expected gain = 13.33 − 15 = **−Rs 1.67**.
(b) Fair cost = **Rs 13.33** (the expected winnings).

**A5.** (a) Larger number k appears in 2k − 1 squares of the grid.

| x | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| P(X = x) | 1/36 | 3/36 | 5/36 | 7/36 | 9/36 | 11/36 |

Check: 1 + 3 + 5 + 7 + 9 + 11 = 36 ✓.
(b) E(X) = (1 + 6 + 15 + 28 + 45 + 66) / 36 = 161/36 ≈ **4.47**.

### Section B

**B6.** (a) **Binomial**, n = 20, p = 0.5. (b) **Not**: no fixed n. (c) **Binomial**, n = 12, p = 1/6. (d) **Not**: without replacement from only 20 lambs, p changes (after a ram is chosen, P(ram) goes from 9/20 to 8/19).

**B7.**

| r | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| P(X = r) | 1/16 | 4/16 | 6/16 | 4/16 | 1/16 |

E(X) = np = 4 × 0.5 = **2**.

**B8.** P(two 6s) = 6C2 × (1/6)² × (5/6)⁴ = 15 × 1/36 × 0.4823 ≈ **0.201**.
P(no 6s) = (5/6)⁶ ≈ **0.335**. P(at least one 6) = 1 − 0.335 = **0.665**.

**B9.** P(X = 5) = 8C5 × 0.6⁵ × 0.4³ = 56 × 0.07776 × 0.064 ≈ **0.279**.
P(X ≥ 7) = 8 × 0.6⁷ × 0.4 + 0.6⁸ ≈ 0.0896 + 0.0168 = **0.106**.

**B10.** E(X) = 10 × 0.25 = **2.5**. SD = √(10 × 0.25 × 0.75) = √1.875 ≈ **1.37**.
P(X ≥ 5) = 0.0584 + 0.0162 + 0.0031 + 0.0004 + 0.0000 + 0.0000 ≈ **0.078**. Guessing gives 5 or more right only about 1 time in 13.

### Section C

**C11.** E(X) = 50 × 0.2 = **10**. SD = √(50 × 0.2 × 0.8) = √8 ≈ **2.83**.

**C12.** (a) E(X) = 20 × 0.85 = **17**. SD = √(20 × 0.85 × 0.15) = √2.55 ≈ **1.60**.
(b) 0.067 is about **1 in 15**: unusual, but not impossible. 14 is about 1.9 SDs below 17. It might be bad luck, or it might suggest the packet's seeds are worse than 85% (old seed, damp storage), or the soil or weather was poor. One packet isn't enough to be sure.

**C13.** E(X) = 20 × 0.3 = **6** days. SD = √(20 × 0.3 × 0.7) = √4.2 ≈ **2.05**.
11 or more late days would happen only about **1.7%** of the time if P(late) really were 0.3. If it happened, it would suggest the bus has become **less reliable** (p is now bigger than 0.3), rather than just bad luck.

**C14.** We need 1 − 0.89ⁿ > 0.9, so 0.89ⁿ < 0.1.
n = 19: 0.89¹⁹ ≈ 0.109 (not enough). n = 20: 0.89²⁰ ≈ 0.097 (< 0.1 ✓).
Baba needs at least **20 ewes**.

**C15.** X ~ B(20, 0.05).
```
P(0) = 0.95²⁰ ≈ 0.3585
P(1) = 20 × 0.05 × 0.95¹⁹ ≈ 0.3774
P(X ≥ 2) = 1 − 0.3585 − 0.3774 ≈ 0.264
```
About **1 in 4**. A doctor testing 20 healthy people should **expect** a false positive or two, and should confirm every positive with a second test (Week 9), rather than panic.

### Section D

**D16.** Expected winnings = (3000 + 1000 + 1000) / 500 = **Rs 10**. Expected gain = 10 − 20 = **−Rs 10**.

**D17.** (a) Expected payout = 30 000 × 0.03 = **Rs 900**. Expected profit = 1500 − 900 = **Rs 600** per ewe per year.
(b) Any sensible reason: losing a Rs 30 000 ewe in a bad year could force Baba to sell lambs, borrow money, or go hungry; insurance spreads that risk. He pays a small, certain amount to avoid a big, uncertain loss.

**D18.** P(5) = 0.8⁵ ≈ **0.328**. P(4) = 5 × 0.8⁴ × 0.2 ≈ 0.4096. P(at least 4) = 0.4096 + 0.3277 ≈ **0.737**.

**D19.** (a) P(any double) = 6/36 = 1/6. Gain: +80 (prob 1/6) or −20 (prob 5/6).
E(gain) = 80/6 − 100/6 = −20/6 ≈ **−Rs 3.33**. **Better** for the player than the old game (−6.11), but still negative.
(b) E(X) = 30 × 1/6 = **5** wins. Most players (about 58%) win 5 or more times, and every win feels like Rs 100. But 5 wins pay Rs 500, and 30 throws cost Rs 600: even with 5 wins, the player is Rs 100 down. People count the wins, not the money.

**D20.** (a) Expected shortage = 1 × 0.1891 + 2 × 0.0877 + 3 × 0.0303 + 4 × 0.0081 + 5 × 0.0017 = 0.1891 + 0.1754 + 0.0909 + 0.0324 + 0.0085 ≈ **0.496** sacks. (Including 8 or more gives 0.499; either is fine.)
(b) Cost = 2 × 2500 + 8000 × 0.496 ≈ 5000 + 3970 = **Rs 8970** (about Rs 8990 with the full table).
(c) Cost = 3 × 2500 + 8000 × 0.18 = 7500 + 1440 = **Rs 8940** (about Rs 8950 with the full table).
(d) **3 sacks** is very slightly cheaper on average, but the difference (about Rs 30 to 40) is tiny. The bigger difference is how often he must send a donkey down in the snow: with 2 sacks, whenever X ≥ 3 (about 32% of springs); with 3 sacks, only when X ≥ 4 (about 13%). The risk, effort and danger of that trip matter too. (Baba chose 3.)

---

## Day 5: Quiz answers

### Part A (1 each)

1. **(b)**. 2. **(c)**. 3. **(a)** 0.5 + 0.6 + 0.6 = 1.7. 4. **(a)**. 5. **(c)**. 6. **(b)** 10 × 0.3 = 3. 7. **(c)** 10 × 0.3 × 0.7 = 2.1. 8. **(c)** 0.8⁵ ≈ 0.328.

### Part B (2 each)

**B1.** 0.2 + 0.4 + 0.3 + k = 1, so **k = 0.1**. *1 mark.* E(X) = 0 + 0.4 + 0.6 + 0.3 = **1.3**. *1 mark.*

**B2.** Σ x² P(x) = 0 + 0.4 + 1.2 + 0.9 = 2.5. *1 mark.* Var(X) = 2.5 − 1.3² = 2.5 − 1.69 = **0.81**; SD = **0.9**. *1 mark.*

**B3.** P(two heads) = 1/4. E(gain) = 20 × 1/4 + (−10) × 3/4 = 5 − 7.5 = **−Rs 2.50**. *1 mark.*
Fair: expected winnings must equal the cost: prize × 1/4 = 10, so a prize of **Rs 40**. *1 mark.*

**B4.** P(X = 2) = 8C2 × 0.25² × 0.75⁶ = 28 × 0.0625 × 0.1780 ≈ **0.311**. *1 mark.* P(X = 0) = 0.75⁸ ≈ **0.100**. *1 mark.*

**B5.** E(X) = 15 × 0.8 = **12**; SD = √(15 × 0.8 × 0.2) = √2.4 ≈ **1.55**. *1 mark.* P(all 15) = 0.8¹⁵ ≈ **0.035**. *1 mark.*

### Part C (6 marks)

(a) Each goat has twins or not (binary); goats are independent; n = 10 fixed; p = 0.4 the same for each. **X ~ B(10, 0.4).** *1 mark.*

(b) P(X = 4) = 10C4 × 0.4⁴ × 0.6⁶ = 210 × 0.0256 × 0.046656 ≈ **0.251**. *1 mark.*

(c) "At most one" means X = 0 **or** X = 1.
```
P(X = 0) = 0.6¹⁰ ≈ 0.0060
P(X = 1) = 10 × 0.4 × 0.6⁹ ≈ 0.0403
P(X ≤ 1) ≈ 0.0464
```
*1 mark for each term. P(X = 1) alone gets 1 mark out of 2.*

(d) E(X) = 10 × 0.4 = **4**; SD = √(10 × 0.4 × 0.6) = √2.4 ≈ **1.55**. *1 mark.*

(e) P(X ≤ 1) ≈ 0.046, less than 1 in 20. **Surprising**: if each goat really had a 40% chance, this would be very unusual. It might be bad luck, or it might mean the twin rate this year was lower (a hard winter, poor feed). *1 mark for "surprising" with the reason.*
