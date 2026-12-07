# Statistics Week 16: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

All Φ values come from the [Normal Table](../Week-12/Normal-Table.md).

---

## Contents

1. [Day 1: Quick-fire and warm-ups (Weeks 1–9)](#day-1-quick-fire-and-warm-ups-weeks-19)
2. [Day 2: Quick-fire and warm-ups (Weeks 10–15)](#day-2-quick-fire-and-warm-ups-weeks-1015)
3. [Day 3: Practice final](#day-3-practice-final)
4. [Day 4: The final test](#day-4-the-final-test)
5. [Converting to course marks](#converting-to-course-marks)

---

## Day 1: Quick-fire and warm-ups (Weeks 1–9)

### Quick-fire

1. The number of eggs is **discrete** (counted). The weight of an egg is **continuous** (measured).
2. **Stratified:** split the population into groups, and take some, at random, from **each** group. **Cluster:** split into groups, choose some groups at random, and take **all** of each chosen group.
3. A bigger sample chosen the same (biased) way just gives you **more** of the same wrong answer. Bias is about **how** you choose, not how many.
4. **Skewed right** (a long tail of big values pulls the mean up).
5. **Σf** (the total frequency), not the number of rows.
6. IQR = 40 − 30 = 10. Lower fence = 30 − 1.5 × 10 = **15**. Upper fence = 40 + 1.5 × 10 = **55**.
7. σ divides by **n** (the SD of the data, or of a population); s divides by **n − 1** (used to estimate the population SD from a sample).
8. "The lamb is 2.5 standard deviations **below** the mean: very unusually light for this flock."
9. (4, 6), (5, 5), (6, 4): **3/36 = 1/12** ≈ 0.083.
10. P(A or B) = 0.5 + 0.4 − 0.2 = **0.7**. P(A) × P(B) = 0.5 × 0.4 = 0.2 = P(A and B), so **yes, independent**.
11. **No.** P(rain | late) is "of the late days, what fraction were rainy?". P(late | rain) is "of the rainy days, what fraction was he late?". Different groups, so usually different numbers. (Which way round!)
12. P(all 4 grow) = 0.9⁴ = 0.6561. P(at least one fails) = 1 − 0.6561 = **0.3439**.
13. Captain and vice-captain: order matters: 11P2 = 11 × 10 = **110**. Two water carriers: order doesn't matter: 11C2 = **55**.
14. Forgetting how rare (or common) something was **before** the evidence, and trusting the test result alone.
15. Because there are so many healthy animals (or people) that even a small false-positive rate gives **more** false positives than true ones. A rare thing needs very strong evidence.

### Warm-up problems

**W1.** Sorted: 47, 48, 50, 51, 52, 55, 61. n = 7.
(a) Mean = 364 ÷ 7 = **52.0 min**. Median = 4th value = **51 min**. Mode: **none** (no value repeats).
(b) Lower half: 47, 48, 50 → **Q1 = 48**. Upper half: 52, 55, 61 → **Q3 = 55**. **IQR = 7.** Fences: 48 − 10.5 = 37.5 and 55 + 10.5 = 65.5. 61 is inside, so it's **not** an outlier.
(c)
```
x − x̄:      −5  −4  −2  −1   0   3   9
(x − x̄)²:   25  16   4   1   0   9  81     Σ = 136
σ² = 136 ÷ 7 = 19.43        σ = √19.43 = 4.41 minutes
```
(d) "The trips are a little **skewed right** (mean 52 > median 51), with one slow trip of 61 minutes, which isn't quite an outlier. A typical trip takes about **51 or 52 minutes**, usually within about **4 minutes** of that (σ = 4.4, IQR = 7)."

**W2.** Statistics: z = (47 − 38) ÷ 5 = **1.8**. Calculus: z = (42 − 32) ÷ 6 = **1.67**. "Sana did better compared with her class in **Statistics**: 1.8 SDs above the mean, against 1.67 in Calculus."

**W3.** (a) An **experiment**: a treatment (extra feed) is given on purpose, and the groups are chosen at random.
(b) The **9 white ewes**, with the usual feed.
(c) In the books, feed went up over the years, but so did other things (the vet from 2005, the new ram in 2009, Baba's experience). These are **confounding** factors: they're mixed up with the feed, so we can't tell which one caused the heavier lambs.

**W4.** (a) P(passed) = 63 ÷ 80 = **0.788**. P(passed | 6+) = 30 ÷ 32 = **0.938**.
(b) P(6+ | passed) = 30 ÷ 63 = **0.476**. **Not** the same: "of the 6+ students, 94% passed", but "of the students who passed, only 48% studied 6+ hours". Which way round!
(c) P(passed | 6+) = 0.938, but P(passed) = 0.788. They're different, so **not independent**: knowing someone studied 6+ hours changes the chance they passed.
(d) P(6+ or passed) = (32 + 63 − 30) ÷ 80 = 65 ÷ 80 = **0.8125**.

**W5.** (a) 18C9 = **48 620** groups.
(b) P(Torn Ear chosen) = 9/18. Then 8 places left among 17 ewes: P(Black Foot | Torn Ear) = 8/17. P(both) = 9/18 × 8/17 = 72/306 = **4/17 ≈ 0.235**.
(c) Order matters: 9P3 = 9 × 8 × 7 = **504**.

**W6.** (a) 1000 power banks: 50 faulty (5%), 950 good.

| | Flagged | Not flagged | Total |
|---|---|---|---|
| Faulty | 45 (90% of 50) | 5 | 50 |
| Good | 76 (8% of 950) | 874 | 950 |
| **Total** | **121** | 879 | 1000 |

(b) P(faulty | flagged) = 45 ÷ 121 = **0.372**.
(c) "No, Chacha. Of the flagged power banks, only about 37% are really faulty; most of them are good. Test the flagged ones again, more carefully (with Faheem's USB meter), before you throw any away."

---

## Day 2: Quick-fire and warm-ups (Weeks 10–15)

### Quick-fire

16. (a) **Binomial**, B(18, p). (b) **Poisson**, Po(λ). (c) **Normal** (continuous, measured).
17. E(X) = 10 × 0.3 = **3**. Var(X) = 10 × 0.3 × 0.7 = **2.1**.
18. They're **equal**: E(X) = Var(X) = λ.
19. λ = 1.2 × 5 = **6**.
20. A continuous variable has infinitely many possible values; the area above a single point has **no width**, so it's 0.
21. Variance 16, so **σ = 4**. (The second number is the variance!)
22. Φ(1.5) = **0.9332**. P(Z > 1.5) = 1 − 0.9332 = **0.0668**. P(Z < −1.5) = 1 − 0.9332 = **0.0668**.
23. Area to the left 0.95: **z = 1.645** (1.6449).
24. SE = 10 ÷ √25 = **2**.
25. For a large sample (n ≥ 30), the sample mean X̄ is approximately **normal**, N(μ, σ²/n), **whatever** the shape of the population.
26. **2.576.**
27. It means that the **method** catches the true mean 95 times in 100 samples. It does **not** mean "there's a 95% chance μ is in this interval" (μ is fixed; it's in or it isn't), and it's not about 95% of single values.
28. 0.08 > 0.05: **do not reject H₀**. "At the 5% level, there is **not enough evidence** that [H₁]." Never write "H₀ is true" or "it's proved there's no difference".
29. **r = Sxy ÷ √(Sxx × Syy)**. **b = Sxy ÷ Sxx.**
30. **Interpolation:** predicting **inside** the range of the x data (fairly safe). **Extrapolation:** predicting **outside** it (dangerous: the line only knows what it has seen).

### Warm-up problems

**W7.**
```
E(X) = 0 × 0.3 + 1 × 0.6 + 2 × 0.1 = 0.8
E(X²) = 0 × 0.3 + 1 × 0.6 + 4 × 0.1 = 1.0
Var(X) = 1.0 − 0.8² = 1.0 − 0.64 = 0.36        SD = √0.36 = 0.6
```
"In the long run, this hen lays about **0.8 eggs a day**: about 8 eggs every 10 days." (No single day has 0.8 eggs: it's a long-run average.)

**W8.** X ~ B(18, 0.11).
(a) P(X = 2) = 18C2 × 0.11² × 0.89¹⁶ = 153 × 0.0121 × 0.1550 = **0.287**.
(b) P(X ≥ 1) = 1 − 0.89¹⁸ = 1 − 0.1227 = **0.877**.
(c) Mean = 18 × 0.11 = **1.98**. Var = 1.98 × 0.89 = 1.762, SD = **1.33**. "About 2 sets of twins a spring, usually between 1 and 3."

**W9.** (a) X ~ Po(1.2). P(X = 0) = e^(−1.2) = **0.301**.
(b) 3 weeks: λ = 3.6. P(X ≤ 1) = e^(−3.6) × (1 + 3.6) = 0.02732 × 4.6 = **0.126**.

**W10.** W ~ N(3.9, 0.5²), σ = 0.5.
(a) z = (4.6 − 3.9) ÷ 0.5 = 1.4. P(W > 4.6) = 1 − Φ(1.4) = 1 − 0.9192 = **0.0808**. "About 8% of lambs weigh more than 4.6 kg."
(b) Area to the left 0.95: z = 1.6449. w = 3.9 + 1.6449 × 0.5 = **4.72 kg**. "The heaviest 5% of lambs weigh more than about 4.72 kg."

**W11.** (a) One value, or a mean? A mean of 16. SD(X̄) = 5 ÷ √16 = 1.25. z = (57 − 56) ÷ 1.25 = 0.8. P(X̄ > 57) = 1 − Φ(0.8) = 1 − 0.7881 = **0.2119**.
(b) n = 50 is large, so use s. SE = 4.8 ÷ √50 = 0.679. Margin = 1.96 × 0.679 = 1.33. CI: 55.4 ± 1.33 = **(54.07, 56.73) g**. "We're 95% confident that the mean weight of all this hen's eggs is between 54.1 g and 56.7 g."

**W12.** H₀: μ = 1000; H₁: μ < 1000. α = 0.05, one-tailed.
SE = 12 ÷ √36 = 2. z = (996 − 1000) ÷ 2 = **−2**. p = Φ(−2) = 1 − 0.9772 = **0.0228**.
0.0228 < 0.05: **reject H₀**. "At the 5% level, there is evidence that the mean weight of the bags is less than 1000 g." At 1%: 0.0228 > 0.01, so **not** rejected: "not enough evidence at the 1% level." Yes, the answer changes.

**W13.** H₀: p = 0.85; H₁: p < 0.85. α = 0.05. p̂ = 96 ÷ 120 = 0.8.
SE = √(0.85 × 0.15 ÷ 120) = √0.0010625 = 0.0326 (use **p₀**). z = (0.8 − 0.85) ÷ 0.0326 = **−1.53**. p = 1 − Φ(1.53) = 1 − 0.9370 = **0.063**.
0.063 > 0.05: **do not reject H₀**. "At the 5% level, there is not enough evidence that fewer than 85% of the seeds grow."

**W14.** (a)
```
Sxx = 451 − 51² ÷ 6 = 451 − 433.5 = 17.5
Syy = 99 836 − 772² ÷ 6 = 99 836 − 99 330.67 = 505.33
Sxy = 6656 − 51 × 772 ÷ 6 = 6656 − 6562 = 94
r = 94 ÷ √(17.5 × 505.33) = 94 ÷ √8843.3 = 94 ÷ 94.04 = 0.9996
```
An almost perfect positive correlation.
(b) x̄ = 8.5, ȳ = 128.67. b = 94 ÷ 17.5 = 5.371. a = 128.67 − 5.371 × 8.5 = 128.67 − 45.66 = 83.01. **ŷ = 83.0 + 5.37x**. "For each extra **year** of age, children at this school are about **5.4 cm** taller, on average."
(c) 7.5 years: ŷ = 83.01 + 5.371 × 7.5 = **123.3 cm**: interpolation, trust it. 30 years: ŷ = 83.01 + 161.1 = **244 cm**: **extrapolation**, and impossible. People stop growing in their late teens; the line only knows children aged 6 to 11.

---

## Day 3: Practice final

### Section A (1 each)

1 (d). 2 (b). 3 (b). 4 (c). 5 (a). 6 (b). 7 (c). 8 (b). 9 (b). 10 (b).

### Section B (3 each)

**B1.** Sorted: 49, 50, 52, 53, 55, 56, 57, 58, 61 (n = 9). **Median = 55 g** (5th). *1 mark.*
Lower half 49, 50, 52, 53: **Q1 = 51**. Upper half 56, 57, 58, 61: **Q3 = 57.5**. **IQR = 6.5.** *1 mark.*
Fences: 51 − 9.75 = 41.25 and 57.5 + 9.75 = 67.25. **No outliers** (61 is inside). *1 mark, with the sentence.*

**B2.** (a) P(died) = 7 ÷ 120 = **0.058**. *1 mark.*
(b) P(died | twin) = 3 ÷ 20 = **0.15**. P(twin | died) = 3 ÷ 7 = **0.43**. *1 mark.*
"Of the **twins**, 15% died; of the lambs that **died**, 43% were twins. Different groups: the first shrinks to twins, the second to the lambs that died." *1 mark.*

**B3.** Imagine 1000 children: 20 with poor eyesight, 19 flagged (95%); 980 with good eyesight, 98 flagged (10%). Flagged: 19 + 98 = 117. *1 mark.*
P(poor | flagged) = 19 ÷ 117 = **0.162**. *1 mark.*
"Miss Saima, only about 1 in 6 of the flagged children really has poor eyesight. Send them for a proper eye test before telling the parents." *1 mark.*

**B4.** X ~ B(10, 0.25). *1 mark (for the distribution).*
(a) P(X = 3) = 10C3 × 0.25³ × 0.75⁷ = 120 × 0.015625 × 0.1335 = **0.250**. *1 mark.*
(b) P(X ≥ 1) = 1 − 0.75¹⁰ = 1 − 0.0563 = **0.944**. *1 mark.*

**B5.** (a) λ = 3: P(X = 0) = e^(−3) = **0.0498**. *1 mark.*
(b) 5 minutes: **λ = 1.5** (scale it!). *1 mark.* P(X = 2) = e^(−1.5) × 1.5² ÷ 2 = 0.2231 × 1.125 = **0.251**. *1 mark.*

**B6.** (a) z = (115 − 125) ÷ 10 = −1; z = (140 − 125) ÷ 10 = 1.5. P = Φ(1.5) − Φ(−1) = 0.9332 − 0.1587 = **0.7745**. *2 marks.*
(b) Area to the left 0.90: z = 1.2816. h = 125 + 1.2816 × 10 = **137.8 cm**. *1 mark.*

**B7.** p̂ = 228 ÷ 400 = 0.57. SE = √(0.57 × 0.43 ÷ 400) = 0.0248. Margin = 1.96 × 0.0248 = 0.0485. *1 mark.*
CI: 0.57 ± 0.0485 = **(0.521, 0.619)**. *1 mark.*
"Yes: we're 95% confident that between 52% and 62% of households want the road. The whole interval is above 50%, so it's reasonable to say most do." *1 mark.*

**B8.** (a) "For each extra **mm** of spring rain, the harvest goes up by about **0.004 tonnes per hectare**, on average." (Or: 0.4 tonnes per hectare for each extra 100 mm.) *1 mark.*
(b) ŷ = 1.2 + 0.004 × 450 = 3.0. Residual = 2.7 − 3.0 = **−0.3**: "the harvest was 0.3 tonnes per hectare **lower** than the line predicts for that rain." *1 mark.*
(c) **No: extrapolation.** The line has only seen 200 to 600 mm. With 1000 mm, there might be floods, and the harvest could fall, not rise. *1 mark.*

### Section C (9 each)

**C1.** (a) Bibi: x̄ = 560 ÷ 10 = **56 g**. σ² = 31 590 ÷ 10 − 56² = 3159 − 3136 = 23, **σ = 4.80 g**. *2 marks.*
Sister: x̄ = 542 ÷ 10 = **54.2 g**. σ² = 2959 − 54.2² = 2959 − 2937.64 = 21.36, **σ = 4.62 g**. *2 marks.*
(b) Bibi's: z = (63 − 56) ÷ 4.80 = **1.46**. Sister's: z = (63 − 54.2) ÷ 4.62 = **1.90**. "A 63 g egg would be more unusual in her **sister's** hen house." *2 marks.*
(c) "Bibi's eggs are heavier on average, by about 1.8 g (56 against 54.2). The spreads are about the same (SDs 4.8 and 4.6 g), so the two hen houses are equally steady." (**Centre and spread**: 1 mark each.) *2 marks.*
(d) (560 + 542) ÷ 20 = 1102 ÷ 20 = **55.1 g**. (Use totals.) *1 mark.*

**C2.** (a) z = (62 − 56) ÷ 5 = 1.2. P = 1 − Φ(1.2) = 1 − 0.8849 = **0.1151**. *2 marks.*
(b) X ~ **B(12, 0.1151)**. *1 mark.*
P(X = 0) = 0.8849¹² = **0.2305**. P(X = 1) = 12 × 0.1151 × 0.8849¹¹ = 0.3598. P(X ≥ 2) = 1 − 0.2305 − 0.3598 = **0.410**. *2 marks.*
(c) SD(X̄) = 5 ÷ √12 = 1.443. z = (58 − 56) ÷ 1.443 = 1.39. P = 1 − Φ(1.39) = 1 − 0.9177 = **0.0823**. *2 marks.*
(d) (a) is about **one** egg, so SD = σ = 5. (c) is about the **mean of 12**, which wobbles less: SD = σ ÷ √12. *1 mark.*
(e) E(X) = 12 × 0.1151 = **1.38**. SD = √(12 × 0.1151 × 0.8849) = √1.222 = **1.11**. *1 mark.*

**C3.** (a) H₀: μ = 45; H₁: μ > 45. **One-tailed** (Zarak thinks the trips take **longer**). *1 mark.*
(b) SE = 6 ÷ √50 = **0.849**. z = (47.1 − 45) ÷ 0.849 = **2.47**. p = 1 − Φ(2.47) = 1 − 0.9932 = **0.0068**. *3 marks.*
(c) 0.0068 < 0.05: reject H₀. "At the 5% level, there is evidence that the Khan Coach's trips take longer than 45 minutes on average." *1 mark.*
(d) 47.1 ± 1.96 × 0.849 = 47.1 ± 1.66 = **(45.44, 48.76) minutes**. *1 mark.* 45 is **outside** (below) the interval, so 45 isn't a believable mean: this agrees with rejecting H₀. *1 mark.*
(e) "Deciding that the trips take longer than 45 minutes on average, when really they do take 45." (A false alarm.) *1 mark.*
(f) n = 50 is large: s is a good estimate of σ, and by the CLT, x̄ is approximately normal whatever the shape of the trip times. *1 mark.*

**C4.** (a) **Positive, strong, linear, no outliers.** *1 mark.*
(b)
```
Sxx = 854 − 77² ÷ 7 = 854 − 847 = 7
Syy = 264 − 42² ÷ 7 = 264 − 252 = 12
Sxy = 471 − 77 × 42 ÷ 7 = 471 − 462 = 9
r = 9 ÷ √(7 × 12) = 9 ÷ √84 = 9 ÷ 9.165 = 0.982
```
*2 marks.*
(c) x̄ = 11, ȳ = 6. b = 9 ÷ 7 = 1.286. a = 6 − 1.286 × 11 = 6 − 14.14 = −8.14. **ŷ = −8.14 + 1.286x**. *2 marks.*
(d) "For each extra **hour** of daylight, the hens lay about **1.3 more eggs a day** (from the 10 hens), on average." The intercept (−8.1 eggs at 0 hours) has **no** sensible meaning: there are no negative eggs, and 0 hours is far outside the data. *1 mark.*
(e) 11.25 hours: ŷ = −8.14 + 1.286 × 11.25 = **6.3 eggs a day**: interpolation, fairly reliable. *1 mark.*
16 hours: ŷ = −8.14 + 20.57 = **12.4 eggs a day**: **extrapolation** (the data only goes to 12.5 hours), and impossible: 10 hens can lay at most about 10 eggs a day. *1 mark.*
(f) **No.** In these weeks, the days with more light were also the warmer ones, so daylight and warmth are mixed up (confounded). To find out: an experiment, for example a lamp in a hen house on cold winter evenings to give more hours of light, comparing with hens (chosen at random) without a lamp. *1 mark.*

---

## Day 4: The final test

### Section A (1 each)

1 (c). 2 (c). 3 (a): IQR = 8; 14 − 1.5 × 8 = 2. 4 (b): 0.6 + 0.3 − 0.1. 5 (b). 6 (b): 12 × 0.5 × 0.5. 7 (a). 8 (b). 9 (b). 10 (b): r has the same sign as the slope.

### Section B (3 each)

**B1.** Σf = 25. Σfx = 0 + 16 + 12 + 3 = 31. **Mean = 31 ÷ 25 = 1.24 lambs.** *1 mark.*
Median: the 13th value. Cumulative: 2, 18, ... The 13th is in x = 1: **median = 1**. **Mode = 1.** *1 mark.*
"A typical ewe has **one** lamb; on average, there are about 1.24 lambs per ewe, because some have twins or triplets." *1 mark.*

**B2.** (a) A **convenience** sample. *1 mark.*
(b) Any two, for example: only people who come to a **computer shop** (more interested in phones and internet than most); only **Friday afternoon** (people who work then, or who don't come to the bazaar, are missed); the first 20 aren't **random**; and people may not like to criticise Chacha's package **to his face** (response bias). *1 mark.*
(c) Make a list of the households of Daggar (by street or village area), choose households at **random** (with the cup, or a computer), perhaps **some from each** area (stratified), and have someone neutral ask them. *1 mark.*

**B3.** Tree: first slip ram 5/8, ewe 3/8; then (without replacement) ram 4/7 or ewe 3/7 after a ram; ram 5/7 or ewe 2/7 after a ewe. *1 mark.*
(a) P(both rams) = 5/8 × 4/7 = 20/56 = **5/14 ≈ 0.357**. *1 mark.*
(b) P(one of each) = 5/8 × 3/7 + 3/8 × 5/7 = 15/56 + 15/56 = 30/56 = **15/28 ≈ 0.536**. (Two paths!) *1 mark.*

**B4.** P(wolf and bark) = 0.1 × 0.9 = 0.09. P(no wolf and bark) = 0.9 × 0.2 = 0.18. P(bark) = 0.27. *1 mark.*
P(wolf | bark) = 0.09 ÷ 0.27 = **1/3 ≈ 0.333**. *1 mark.*
"Baba, when the dog barks, there's a wolf about one night in three. Most barking nights are foxes or the wind, but one in three is too many to ignore: check the sheep." *1 mark.*

**B5.** X ~ B(8, 0.9).
(a) P(X = 7) = 8 × 0.9⁷ × 0.1 = 8 × 0.4783 × 0.1 = **0.383**. *1 mark.*
(b) P(X = 8) = 0.9⁸ = 0.4305. P(X ≥ 7) = 0.383 + 0.430 = **0.813**. *2 marks.*

**B6.** (a) z = (2000 − 2010) ÷ 8 = −1.25. P = Φ(−1.25) = 1 − 0.8944 = **0.1056**. "About 11% of bags would be under 2 kg." *1 mark.*
(b) 5% below 2000: z = −1.6449. 2000 = μ − 1.6449 × 8, so μ = 2000 + 13.16 = **2013.2 g**. *2 marks.*

**B7.** (a) SE = 0.48 ÷ √64 = 0.06. Margin = 1.96 × 0.06 = 0.118. CI: 3.92 ± 0.118 = **(3.80, 4.04) kg**. "We're 95% confident that the mean weight of all Buner lambs is between 3.80 and 4.04 kg." *2 marks.*
(b) n = (1.96 × 0.48 ÷ 0.05)² = 18.816² = 354.04, so **n = 355** (round **up**). *1 mark.*

**B8.** (a) **No.** Correlation is not causation: two things going together doesn't mean one causes the other. *1 mark.*
(b) The **size of the village** (its population, or its traffic): bigger villages have more shops of every kind **and** more vehicles, so more accidents. *1 mark.*
(c) r² = 0.81: "About 81% of the variation in accidents between villages is explained by the straight-line relationship with the number of phone shops" (which is really mostly the size of the village). *1 mark.*

### Section C (9 each)

**C1.** Midpoints: 987.5, 992.5, 997.5, 1002.5, 1007.5, 1012.5. Subtract 1000: d = −12.5, −7.5, −2.5, 2.5, 7.5, 12.5.

| d | f | fd | fd² |
|---|---|---|---|
| −12.5 | 3 | −37.5 | 468.75 |
| −7.5 | 8 | −60 | 450 |
| −2.5 | 15 | −37.5 | 93.75 |
| 2.5 | 16 | 40 | 100 |
| 7.5 | 6 | 45 | 337.5 |
| 12.5 | 2 | 25 | 312.5 |
| | **50** | **−25** | **1762.5** |

(a) d̄ = −25 ÷ 50 = −0.5. Mean = 1000 + (−0.5) = **999.5 g**. *2 marks.* (Without the trick: Σfx = 49 975, and 49 975 ÷ 50 = 999.5.)
(b) σ² = 1762.5 ÷ 50 − (−0.5)² = 35.25 − 0.25 = 35. **σ = 5.92 g**. *2 marks.* (Forgetting the − d̄²: 1 mark.)
(c) **Modal class: 1000 ≤ w < 1005** (16 bags). The median is between the 25th and 26th bags; cumulative frequencies 3, 11, **26**, so the **median class is 995 ≤ w < 1000**. *2 marks.*
(d) Under 1000 g: 3 + 8 + 15 = 26 bags, so about **26 ÷ 50 = 0.52**. *1 mark.*
(e) We don't know the exact weights, only the classes, so we pretend every bag is at its class **midpoint**. *1 mark.*
(f) "Haji Sahib, your bags average about 999.5 g, just under 1 kg, and about half of them are under 1 kg. Most are within about 6 g of 1 kg." *1 mark.*

**C2.** X ~ Po(0.5) per week.
(a) P(X = 0) = e^(−0.5) = **0.6065**. *1 mark.*
(b) P(X ≥ 2) = 1 − P(0) − P(1) = 1 − e^(−0.5)(1 + 0.5) = 1 − 0.6065 × 1.5 = 1 − 0.9098 = **0.0902**. *2 marks.*
(c) 10 weeks: **λ = 0.5 × 10 = 5**. P(X = 5) = e^(−5) × 5⁵ ÷ 5! = 0.006738 × 3125 ÷ 120 = **0.1755**. *2 marks.*
(d) Each week: P(at least one breakdown) = 1 − 0.6065 = 0.3935. Ten separate weeks, each yes or no: **Y ~ B(10, 0.3935)**. *1 mark.*
P(Y = 4) = 10C4 × 0.3935⁴ × 0.6065⁶ = 210 × 0.02398 × 0.04977 = **0.2506**. *2 marks.*
(e) E(Y) = 10 × 0.3935 = **3.9 weeks**. "In a typical term, about 4 of the 10 weeks have at least one breakdown." *1 mark.*

**C3.** (a) H₀: μ = 138; H₁: μ ≠ 138. **Two-tailed**: Laila asks if Buner's children are **different**, taller or shorter. *1 mark.*
(b) SE = 6 ÷ √36 = **1**. z = (140.2 − 138) ÷ 1 = **2.2**. One tail: 1 − Φ(2.2) = 1 − 0.9861 = 0.0139. **p = 2 × 0.0139 = 0.0278**. *3 marks.*
(c) 0.0278 < 0.05: reject H₀. "At the 5% level, there is evidence that the mean height of Buner's ten-year-olds is different from 138 cm." *1 mark.*
(d) **No:** 0.0278 > 0.01, so at the 1% level there is **not enough evidence**. *1 mark.*
(e) 140.2 ± 1.96 × 1 = **(138.24, 142.16) cm**. *1 mark.* It **agrees**: 138 is **outside** the 95% interval, and a two-tailed 5% test rejects exactly the values outside the 95% interval. *1 mark.*
(f) Any two (½ each): it isn't **proved**, only evidence at the 5% level (and not at 1%); and the data can't say **why** (this is observational: food, families, or chance in the sample could explain it as well as mountain air); and the difference is only about 2 cm. *1 mark.*

**C4.** (a) **Positive, strong, linear, no outliers.** *1 mark.*
(b)
```
Sxx = 163 − 29² ÷ 7 = 163 − 120.143 = 42.857
Syy = 2076 − 118² ÷ 7 = 2076 − 1989.143 = 86.857
Sxy = 549 − 29 × 118 ÷ 7 = 549 − 488.857 = 60.143
r = 60.143 ÷ √(42.857 × 86.857) = 60.143 ÷ √3722.4 = 60.143 ÷ 61.01 = 0.986
```
*2 marks.*
(c) x̄ = 29 ÷ 7 = 4.143, ȳ = 118 ÷ 7 = 16.857. b = 60.143 ÷ 42.857 = 1.403. a = 16.857 − 1.403 × 4.143 = 16.857 − 5.814 = 11.04. **ŷ = 11.04 + 1.40x**. *2 marks.*
(d) "For each extra **hour** of study in a week, Imran's quiz mark went up by about **1.4 marks** (out of 24), on average." *1 mark.*
(e) 6 hours: ŷ = 11.04 + 1.403 × 6 = **19.5 out of 24**: interpolation, fairly reliable. *1 mark.*
20 hours: ŷ = 11.04 + 28.07 = **39.1 out of 24**: **extrapolation** (the most he studied was 8 hours), and impossible, since the quiz is out of 24. *1 mark.*
(f) Any one: it's **correlation**, not an experiment; other things changed over the same weeks (he got used to the course, Zarak helped him, the topics changed), so **time** is a lurking variable; it's only one student and 7 weeks. *1 mark.*

---

## Converting to course marks

The final is worth **35** of the 100 course marks: your score ÷ 70 × 35 = your score ÷ 2.

| Score out of 70 | 70 | 65 | 60 | 55 | 50 | 45 | 40 | 35 |
|---|---|---|---|---|---|---|---|---|
| **Course marks out of 35** | 35 | 32.5 | 30 | 27.5 | 25 | 22.5 | 20 | 17.5 |

Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, in the Week 16 row. Then add up your whole course mark, as in [Day 5](Day-5-Mark-and-Reflect.md), Part 3.
