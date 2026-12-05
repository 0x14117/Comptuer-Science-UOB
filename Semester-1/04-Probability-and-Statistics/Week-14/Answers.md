# Statistics Week 14: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

All Φ values come from the [Normal Table](../Week-12/Normal-Table.md). Every conclusion must say "evidence" or "not enough evidence", in context.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** (a) H₀: μ = 10 000 (the power banks hold 10 000 mAh on average). H₁: μ < 10 000 (they hold less).
(b) H₀: μ = 25 (her walk takes 25 minutes on average). H₁: μ > 25 (it takes longer).
(c) H₀: μ = 125 (the mean height is 125 cm). H₁: μ ≠ 125 (it's different).

**2.** At 5%: 0.03 ≤ 0.05, so **reject H₀**. At 1%: 0.03 > 0.01, so **do not reject H₀**.
p = 0.03 means: "if H₀ were true, a result at least as extreme as this would happen only about 3 times in 100."

**3.** H₀: λ = 2. H₁: λ > 2. α = 0.05. p = P(X ≥ 6) = **0.0166** < 0.05: **reject H₀**.
"At the 5% level, there is evidence that the rate has gone up."

**4.** H₀: μ = 500. H₁: μ < 500. α = 0.05.
SE = 8 ÷ √16 = 2. z = (496 − 500) ÷ 2 = −2. p = Φ(−2) = 1 − 0.9772 = **0.0228** < 0.05: **reject H₀**.
"At the 5% level, there is evidence that the machine's mean has gone down."

**5.** H₀: μ = 56. H₁: μ ≠ 56. α = 0.05, two-tailed.
SE = 5 ÷ √36 = 0.833. z = (57.5 − 56) ÷ 0.833 = 1.80. One tail: 1 − 0.9641 = 0.0359. p = 2 × 0.0359 = **0.0718** > 0.05: **do not reject H₀**.
"At the 5% level, there is not enough evidence that the new hen's eggs have a different mean weight."

**6.** A large p-value doesn't show H₀ is **true**. It only shows the data isn't strong enough to reject it. Maybe H₀ is true; maybe the sample was too small to see a real change. Imran should say "there's not enough evidence against H₀".

**7.** 50 is **inside** (48.2, 53.6), so a two-tailed 5% test would **not reject** H₀: μ = 50. 55 is **outside**, so it **would reject** H₀: μ = 55. (A two-tailed 5% test rejects exactly the values outside the 95% CI.)

---

## Day 2: Revision questions

**1.** One-tailed 5%: the critical value is 1.645. 1.80 > 1.645: **reject H₀**. Two-tailed 5%: the critical value is 1.96. 1.80 < 1.96: **do not reject H₀**. (The same data can be significant one-tailed and not two-tailed. That's why you must choose **before** looking.)

**2.** At 1%, two-tailed: critical values ±2.576. |−2.40| < 2.576: **do not reject**. At 5%: ±1.96. |−2.40| > 1.96: **reject**.

**3.** **Type I error:** we say "the bridge is not safe" when it really is safe. We close a good bridge (people take a long way round, money is wasted).
**Type II error:** we say "not enough evidence that it's unsafe" when it really is unsafe. People keep using a dangerous bridge.
The **Type II error is worse**: people could die. So for this test, we'd want a **bigger** α (be quick to raise the alarm), and a big sample.

**4.** H₀: p = 1/6. H₁: p > 1/6. α = 0.05.
p̂ = 65 ÷ 300 = 0.2167. SE = √((1/6)(5/6) ÷ 300) = 0.0215.
z = (0.2167 − 0.1667) ÷ 0.0215 = 2.32. p = 1 − 0.9898 = **0.0102** < 0.05: **reject H₀**.
"At the 5% level, there is evidence that the dice gives too many sixes."

**5.** H₀: μ_this = μ_last. H₁: μ_this > μ_last. α = 0.05.
SE = √(6²/50 + 7²/40) = √(0.72 + 1.225) = 1.395. z = (112 − 109) ÷ 1.395 = 2.15.
p = 1 − 0.9842 = **0.0158** < 0.05: **reject H₀**.
"At the 5% level, there is evidence that Imran's mean bowling speed has gone up."

**6.** H₀: μ_A = μ_B. H₁: μ_A ≠ μ_B. α = 0.05, two-tailed.
SE = √(10²/36 + 12²/40) = √(2.778 + 3.6) = 2.525. z = (62 − 58) ÷ 2.525 = 1.58.
p = 2 × (1 − 0.9429) = **0.114** > 0.05: **do not reject H₀**.
"At the 5% level, there is not enough evidence that the two classes have different mean marks."

**7.** Any two: the old **hook scale** might have read low (measurement bias); there are **more rams** now, and rams are heavier; this spring and that spring might just have been unusual years (a good spring, a bad winter); the old lambs might have been weighed at a different **age** (a day old, or a week old).

---

## Day 3: Data lab

### Task 1

(a) The 24 errors (hook − true):
A: +0.1, 0.0, −0.1, −0.4, +0.4, −0.4, 0.0, +0.1
B: −0.3, −0.1, +0.1, +0.3, −0.1, +0.2, −0.2, −0.2
C: −0.3, +0.1, −0.2, −0.1, +0.1, −0.1, −0.1, 0.0

(b) d̄ = −1.2 ÷ 24 = **−0.05 kg**. σ = √(1.02 ÷ 24 − 0.0025) = √(0.0425 − 0.0025) = √0.04 = **0.2 kg**.
(c) **Bag A** (3 kg) was the most spread out (from −0.4 to +0.4). Bag C (4 kg) was the least (from −0.3 to +0.1). Maybe the hook is a little less precise at light weights, but with only 8 readings each, it's hard to be sure.

### Task 2

(a) H₀: μ_d = 0 (the hook is unbiased). H₁: μ_d ≠ 0 (it's biased). **Two-tailed**: before weighing, we had no reason to expect it to read high rather than low.
(b) SE = 0.2 ÷ √24 = 0.0408. z = (−0.05 − 0) ÷ 0.0408 = **−1.22**.
(c) One tail: 1 − Φ(1.22) = 1 − 0.8888 = 0.1112. p = 2 × 0.1112 = **0.222** > 0.05: **do not reject H₀**.
"At the 5% level, there is not enough evidence that the hook scale is biased."
(d) The test only tells us about the scale **today**. The brass cards show the scale was checked against official weights **every year from 1986 to 2005**, and was correct each time. So it's very likely the old lambs, in 1986, were weighed correctly too.

### Task 3

(a) −0.05 ± 1.96 × 0.0408 = −0.05 ± 0.08: **(−0.13, 0.03) kg**.
(b) Worst case: the hook reads **0.13 kg low**. Then the old lambs were really 0.13 kg heavier, and the difference is 0.56 − 0.13 = **0.43 kg**.
(c) z = 0.43 ÷ 0.162 = **2.65**. p = 1 − 0.9960 = **0.004**. Significant at 5% (0.004 < 0.05) **and** at 1% (0.004 < 0.01).
(d) For example: "No. Even if the hook scale read as low as the data allows, it would explain only about 0.13 kg of the 0.56 kg difference. The rest, at least 0.43 kg, is still far too big to be chance. The lambs really are heavier."

### Task 4

(a) H₀: μ_new ewes = μ_old ewes. H₁: μ_new ewes > μ_old ewes.
(b) SE = √(0.38²/11 + 0.26²/7) = √(0.01313 + 0.00966) = √0.02279 = **0.151**.
z = (3.60 − 3.06) ÷ 0.151 = **3.58**. p = 1 − Φ(3.58) < 0.001 (off the table). **Reject H₀.**
(c) "No. Even comparing ewe lambs with ewe lambs, the new ones are heavier by about half a kilo, with p < 0.001. More rams can't explain that."

### Task 5

(a) Usually between about 10 and 25 out of 10 000: p ≈ 0.001 to 0.0025. That's a little **bigger** than the z-test's p (about 0.0003), because with small samples (20 and 12), the z-test is a bit too sure of itself (Day 2: the t-test). But the conclusion is the **same**: far below 0.05. Reject H₀.
(b) For example: "If nothing had changed, an old lamb and a new lamb would come from the same flock, so which book a weight is in would just be luck. Shuffling the labels makes thousands of 'nothing changed' worlds. If almost none of them has a difference as big as the real one, the real one isn't luck."
(c) The p-value is about **0.004** (about 40 out of 10 000). It agrees with Task 4: significant, so not explained by more rams.
(d) The real difference becomes 0.43 kg, and the p-value about **0.01** (about 100 out of 10 000). Still **significant at 5%**. It agrees with Task 3(c). (The shuffle p-value, 0.01, is bigger than the z-test's 0.004, again because the samples are small.)
(e) With 100 000 shuffles, the p-value changes much **less** from run to run. More shuffles means the count is closer to the true probability (Week 6: more trials, steadier answers). But it takes ten times as long.

---

## Day 4: Practice problems

### Section A

**A1.** (a) H₀: μ = 3.9; H₁: μ > 3.9. **One-tailed** ("heavier").
(b) H₀: μ = 2000; H₁: μ ≠ 2000. **Two-tailed** ("different").
(c) H₀: p = 0.5; H₁: p > 0.5. **One-tailed** ("more than").
(d) H₀: λ = 1.2; H₁: λ > 1.2. **One-tailed** ("more frequent").

**A2.** (a) 0.003: reject at 5% **and** at 1%. (b) 0.04: reject at 5%, **not** at 1%. (c) 0.07: **not** at 5%, not at 1%. (d) 0.5: not at either.

**A3.** H₀: λ = 3; H₁: λ > 3. p = P(X ≥ 7) = 1 − 0.9665 = **0.0335** < 0.05: **reject H₀**.
"At the 5% level, there is evidence that more customers are coming." (But one busy 10 minutes is thin evidence. Chacha should count a few more.)

**A4.** H₀: p = 0.11; H₁: p > 0.11. X ~ B(18, 0.11) under H₀. p = P(X ≥ 5) = 1 − 0.9595 = **0.0405** < 0.05: **reject H₀**.
"At the 5% level, there is evidence that the chance of twins has gone up." (Just. Expected: 18 × 0.11 ≈ 2.)

**A5.** (a) Type I: saying Torn Ear is sick when she's healthy (she's taken away for nothing). Type II: saying "not enough evidence she's sick" when she really is sick (the disease could spread to the flock and the family). **Type II is worse.**
(b) Type I: saying the wolves are bolder when they aren't (Baba builds a wall for nothing). Type II: missing a real increase (lambs are lost). **Type II is worse**, because the wall is cheap.
(c) Type I: saying the powder works when it doesn't (farmers waste money). Type II: missing a powder that really works (farmers miss heavier lambs). **Type I is probably worse here**, because the man with the loudspeaker is already selling it.

### Section B

**B6.** SE = 10 ÷ 5 = 2. z = (54 − 50) ÷ 2 = 2. p = 1 − 0.9772 = **0.0228** < 0.05: **reject H₀**. "There is evidence that μ > 50."

**B7.** H₀: μ = 3.9; H₁: μ > 3.9. SE = 0.5 ÷ √10 = 0.158. z = (4.05 − 3.9) ÷ 0.158 = **0.95**.
p = 1 − 0.8289 = **0.171** > 0.05: **do not reject H₀**.
"At the 5% level, there is not enough evidence that Sheep Strength makes lambs heavier. Ten ordinary lambs would be this heavy about 17 times in 100."

**B8.** H₀: μ = 2000; H₁: μ ≠ 2000. SE = 9 ÷ √40 = 1.423. z = 3.5 ÷ 1.423 = **2.46**.
p = 2 × (1 − 0.9931) = **0.0138**. At 5%: 0.0138 < 0.05, **reject H₀**: "there is evidence that the mean is different from 2000 g (it's heavier)." At 1%: 0.0138 > 0.01, **do not reject**.

**B9.** Reject if z < −1.645. x̄ = 1012 − 1.645 × (5 ÷ √10) = 1012 − 1.645 × 1.581 = 1012 − 2.60 = **1009.4 g**. The inspector rejects H₀ if the mean of his 10 bags is below about 1009.4 g.

**B10.** Need (57 − 56) ÷ (5 ÷ √n) ≥ 1.645, so √n ≥ 1.645 × 5 = 8.225, and n ≥ 67.65. **n = 68 eggs**.

### Section C

**C11.** H₀: p = 0.5; H₁: p ≠ 0.5. SE = √(0.25 ÷ 100) = 0.05. z = (0.6 − 0.5) ÷ 0.05 = 2.
p = 2 × (1 − 0.9772) = **0.0456** < 0.05: **reject H₀**. "There is evidence that the coin isn't fair." (Only just.)

**C12.** H₀: p = 0.8; H₁: p < 0.8. p̂ = 128 ÷ 200 = 0.64. SE = √(0.8 × 0.2 ÷ 200) = 0.0283 (using **p₀**).
z = (0.64 − 0.8) ÷ 0.0283 = **−5.66**. p ≈ 0 (far off the table): **reject H₀**.
"There is very strong evidence that fewer than 80% of Chacha's customers are happy. The old sign should come down."

**C13.** H₀: p = 0.5; H₁: p > 0.5. SE = √(0.25 ÷ 50) = 0.0707. z = 0.1 ÷ 0.0707 = **1.41**.
p = 1 − 0.9207 = **0.0793** > 0.05: **do not reject H₀**. "There is not enough evidence that more than half the students walk."

**C14.** SE = √(0.25 ÷ 200) = 0.0354. z = 0.1 ÷ 0.0354 = **2.83**. p = 1 − 0.9977 = **0.0023**: **reject H₀**.
The same 60% is significant with 200 but not with 50. With a small sample, the SE is big, so a real difference can be hidden by chance: if more than half really do walk, the test with 50 made a **Type II error**. A bigger **sample size** makes Type II errors less likely.

**C15.** A p-value is P(data this extreme | H₀ true), like P(positive | healthy) = 0.05 in the vet's test. The student is talking about P(H₀ true | data), like P(healthy | positive), which was 0.73. Those are **different**, just like the vet's two numbers: one is "which way round" from the other (Week 7). A p-value of 0.03 does **not** mean H₀ has a 3% chance of being true.

### Section D

**D16.** z = 4 ÷ 1.6 = **2.5**. |2.5| > 1.96: **reject H₀**. "There is evidence that the means are different."

**D17.** H₀: μ_Bibi = μ_sister; H₁: μ_Bibi ≠ μ_sister. SE = √(25/100 + 25/25) = √1.25 = 1.118. z = 1.8 ÷ 1.118 = **1.61**.
p = 2 × (1 − 0.9463) = **0.107** > 0.05: **do not reject H₀**. "There is not enough evidence that the two hen houses have different mean egg weights." (Last week's intervals overlapped: the same answer.)

**D18.** H₀: μ_after = μ_before; H₁: μ_after < μ_before. SE = √(49/40 + 36/36) = √2.225 = 1.492. z = (47 − 52) ÷ 1.492 = **−3.35**.
p = 1 − Φ(3.35) < 0.001: **reject H₀**. "There is very strong evidence that Wagon trips are faster since the road was repaired."

**D19.** (a) P(Type I) = P(X ≥ 8 | Po(3.6)) = **0.031**. About 3 winters in 100, Baba would call the wolves "bolder" when nothing had changed.
(b) P(Type II) = P(X ≤ 7 | Po(7.5)) = **0.525**.
(c) "If there really is a hungry wolf, more than half the time Baba would **miss** it, because 3 weeks isn't long enough to see the difference." He could make it smaller by counting for **longer** (more weeks: a bigger sample), or by lowering his line (say 7 visits), though that would make Type I errors more likely.

**D20.** (a) If Gulzar chose, he might give the powder to his biggest, healthiest ewes (or the weakest ones). Then any difference could be the **ewes**, not the powder. Choosing at random (with a cup) makes the two groups alike in every way except the powder.
(b) H₀: μ_P = μ_N (the powder makes no difference). H₁: μ_P > μ_N (the powder makes lambs heavier).
(c) SE = √(0.25/10 + 0.25/10) = √0.05 = 0.224. z = (4.02 − 3.95) ÷ 0.224 = **0.31**. p = 1 − 0.6217 = **0.378** > 0.05: **do not reject H₀**.
(d) For Baba: "There's not enough evidence that Sheep Strength makes lambs heavier. Keep your twelve hundred rupees." For the man: "Your three photographs aren't evidence. In a fair test with random groups, the lambs with your powder were no heavier than you'd expect by chance."

---

## Day 5: Quiz answers

### Part A (1 each)

1 **(b)**, 2 **(b)**, 3 **(a)**, 4 **(b)**, 5 **(a)**, 6 **(a)**, 7 **(c)**, 8 **(b)**.

### Part B (2 each)

**B1.** SE = 12 ÷ √36 = 2. z = (83.5 − 80) ÷ 2 = 1.75. p = 2 × (1 − 0.9599) = **0.080** (1).
0.080 > 0.05: **do not reject H₀**. "At the 5% level, there is not enough evidence that the mean is different from 80." (1)
**Watch out:** "so the mean is 80" loses the mark. Not proven isn't innocent.

**B2.** H₀: λ = 2; H₁: λ > 2 (1). p = 0.0166 < 0.05: **reject H₀**. "There is evidence that the phone rings more often than before." (1)

**B3.** H₀: p = 1/6; H₁: p > 1/6. p̂ = 30 ÷ 120 = 0.25. SE = √((1/6)(5/6) ÷ 120) = 0.0340. z = (0.25 − 0.1667) ÷ 0.0340 = **2.45** (1).
p = 1 − 0.9929 = **0.0071** < 0.05: **reject H₀**. "There is evidence that the dice gives too many sixes." (1)

**B4.** SE = √(5²/50 + 6²/50) = √(0.5 + 0.72) = 1.105. z = (24 − 22) ÷ 1.105 = **1.81** (1).
p = 1 − 0.9649 = **0.0351** < 0.05: **reject H₀**. "There is evidence that group 1's mean is bigger." (1)

**B5.** **Type I** (1): deciding the new medicine **is** better when it really isn't, so patients get a new (maybe more expensive) medicine for no benefit. **Type II** (1): deciding there's not enough evidence it's better when it really **is** better, so patients miss out on a better medicine.

### Part C (6 marks)

(a) H₀: μ = 10 (the bags average 10 kg). H₁: μ < 10 (they're light) (1).
(b) SE = 0.4 ÷ √64 = 0.05. z = (9.85 − 10) ÷ 0.05 = **−3.00** (1).
(c) p = 1 − Φ(3.00) = 1 − 0.9987 = **0.0013** < 0.05: **reject H₀**. "There is strong evidence that Haji Rahim's flour bags weigh less than 10 kg on average." (1)
(d) z = (9.97 − 10) ÷ 0.05 = −0.60. p = 1 − 0.7257 = **0.274** > 0.05: **do not reject H₀**. "There is not enough evidence that the new bags are light on average." (1)
(e) **Yes** (1): a Type II error would mean the bags really are still light on average (for example 9.97 kg instead of 10), but the test missed it, because the difference is small compared with the standard error. To make it less likely, weigh **more** bags (a bigger sample makes the SE smaller), or use a larger α (1).

**Total: 24 marks.**
