# Statistics Week 9: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine. Keep at least 4 decimal places in the middle of a calculation.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.**
```
P(B) = 0.8 × 0.25 + 0.2 × 0.75 = 0.20 + 0.15 = 0.35
P(A | B) = 0.20 / 0.35 ≈ 0.571
```

**2.**
```
P(snow | frost) = P(frost | snow) × P(snow) / P(frost) = 0.75 × 0.3 / 0.375 = 0.225 / 0.375 = 0.6
```
The same as 9/15 = 0.6 from the table in Week 7. ✓

**3.**
```
P(positive) = 0.9 × 0.05 + 0.05 × 0.95 = 0.045 + 0.0475 = 0.0925
P(sick | positive) = 0.045 / 0.0925 ≈ 0.486
```
In a village where 5% are sick, a positive result is right about half the time.

**4.**
```
P(positive) = 0.9 × 0.02 + 0.01 × 0.98 = 0.018 + 0.0098 = 0.0278
P(sick | positive) = 0.018 / 0.0278 ≈ 0.647
```
Much better than 0.27. Cutting the false positive rate from 5% to 1% cuts the false alarms five times, so a positive is now right nearly two times in three.

**5.**

| | Positive | Negative | Total |
|---|---|---|---|
| **Disease** | 8 | 2 | 10 |
| **No disease** | 99 | 891 | 990 |
| **Total** | 107 | 893 | 1000 |

P(disease | positive) = 8/107 ≈ **0.075**. Only about 1 positive in 13 really has the disease.

**6.** P(on time) = 0.5 × 0.4 + 0.8 × 0.6 = 0.20 + 0.48 = 0.68. P(dry and on time) = 0.6 × 0.8 = 0.48.
P(dry | on time) = 0.48 / 0.68 ≈ **0.706**.

**7.** The statement gives P(within 5 km of home | accident): **of the** accidents, most are near home. But the **base rate** is that people spend most of their driving time near home. To compare danger, you'd need P(accident | driving near home) against P(accident | driving far away): accidents **per kilometre** or per hour of driving in each place. Most accidents happen near home mainly because most **driving** happens near home.

---

## Day 2: Revision questions

**1.**

| Supplier | Prior | P(damaged \| supplier) | Path | Posterior |
|---|---|---|---|---|
| X | 0.5 | 0.01 | 0.005 | 0.005 ÷ 0.019 ≈ **0.263** |
| Y | 0.3 | 0.02 | 0.006 | ≈ **0.316** |
| Z | 0.2 | 0.04 | 0.008 | ≈ **0.421** |
| **Total** | 1 | | **0.019** | **1.000** ✓ |

A damaged bag most likely came from Z (about 42%), even though Z sends the fewest bags.

**2.**
```
P("lottery") = 0.20 × 0.25 + 0.005 × 0.75 = 0.05 + 0.00375 = 0.05375
P(spam | "lottery") = 0.05 / 0.05375 ≈ 0.930
```

**3.** After one positive (Day 1, question 3): **0.486**. Second positive, with prior 0.486:
```
P(positive) = 0.9 × 0.4865 + 0.05 × 0.5135 = 0.4378 + 0.0257 = 0.4635
P(sick) = 0.4378 / 0.4635 ≈ 0.945
```

**4.** After the positive: 0.2687. Then a negative:
```
P(negative) = 0.1 × 0.2687 + 0.95 × 0.7313 = 0.0269 + 0.6947 = 0.7216
P(sick) = 0.0269 / 0.7216 ≈ 0.037
```
About 4%: the negative mostly cancels the positive, but not completely.

**5.** P(red, red | bag 1) = 3/4 × 3/4 = 9/16 (with replacement). P(red, red | bag 2) = 1/4 × 1/4 = 1/16.
```
P(bag 1 | red, red) = (0.5 × 9/16) / (0.5 × 9/16 + 0.5 × 1/16) = 9/10 = 0.9
```

**6.** From 0.01: after one positive, 0.009 / (0.009 + 0.0495) = 0.009 / 0.0585 ≈ **0.154**; after two, 0.1385 / (0.1385 + 0.0423) ≈ **0.766**.
From 0.05: after one, **0.486** (question 3 above); after two, **0.945**. ✓ (Small differences in the last digit from rounding are fine.)

**7.** If a sample gives a false positive because of something in **that blood** (another infection, a vaccine, a contaminated tube), the same test on the same blood is likely to make the **same** mistake again. So the second result isn't independent of the first, and updating as if it were would make us far too sure. A vet should use a **different** kind of test, ideally on a **new** sample, so the two tests' mistakes are unconnected.

---

## Day 3: Data lab

### Task 1

(a)

| | Positive | Negative | Total |
|---|---|---|---|
| **Sick** | 18 | 2 | 20 |
| **Healthy** | 49 | 931 | 980 |
| **Total** | 67 | 933 | 1000 |

P(sick | positive) = 18/67 ≈ **0.269**.

(b) P(positive) = 0.9 × 0.02 + 0.05 × 0.98 = 0.018 + 0.049 = 0.067. P(sick | positive) = 0.018 / 0.067 ≈ **0.269**. The same. ✓

(c) For example: "Out of every 67 sheep in Buner that test positive like Torn Ear, only about 18 are really sick, and the other 49 are healthy. So Torn Ear is about three times more likely to be healthy than sick."

### Task 2

(a) Prior 1%: 0.009 / (0.009 + 0.0495) = 0.009 / 0.0585 ≈ **0.154**.
Prior 10%: 0.09 / (0.09 + 0.045) = 0.09 / 0.135 ≈ **0.667**.

(b) Any reasoned answer. A good one: **1% or a little less**, because Dr Nasreen's Daggar valley figure is closer to home than the Buner figure, and Torn Ear shows none of the signs (she has had healthy lambs every year, including twins). That's **less** than 2%, so her chance after the positive is even lower than 0.27: about 0.15 or less.

(c) The test result is the same, but what it **means** depends on the prior: how likely the sheep was to be sick **before** the test.

### Task 3

(a) Positive Peshawar result:

| | Prior | P(positive \| ...) | Path | Posterior |
|---|---|---|---|---|
| Sick | 0.2687 | 0.95 | 0.2552 | 0.2552 ÷ 0.2625 ≈ **0.972** |
| Healthy | 0.7313 | 0.01 | 0.0073 | ≈ **0.028** |
| **Total** | 1 | | **0.2625** | **1.000** ✓ |

(b) Negative Peshawar result:

| | Prior | P(negative \| ...) | Path | Posterior |
|---|---|---|---|---|
| Sick | 0.2687 | 0.05 | 0.0134 | 0.0134 ÷ 0.7374 ≈ **0.018** |
| Healthy | 0.7313 | 0.99 | 0.7240 | ≈ **0.982** |
| **Total** | 1 | | **0.7374** | **1.000** ✓ |

(c) 0.018 is **less** than 0.02. After one positive and one negative, Torn Ear is slightly **less** likely to be sick than an ordinary, untested Buner sheep. That makes sense because the Peshawar test is better than the vet's test: its negative is stronger evidence than the vet's positive.

(d) Positive: "Both tests say she's sick. Now it's about 97 in 100. It's time to do what Dr Nasreen advises." Negative: "The careful test says she's healthy. Now she's about 98 in 100 healthy, safer than an ordinary sheep. She can go back to the flock."

### Task 4

(a) Expected number = 12 × 0.05 = **0.6** positives.
(b) P(no positives) = 0.95¹² ≈ 0.540. P(at least one positive) = 1 − 0.540 ≈ **0.460**.
(c) Even if every one of the 12 ewes is healthy, there's nearly a **1 in 2** chance that at least one gets a positive result. So one positive among twelve isn't a sign that something is wrong with the flock; it's about what we'd expect from a healthy flock.

### Task 5

(a) With `["positive", "positive"]`, Part 2 shows 0.269 and then **0.972**, matching Task 3(a). ✓

(b) With `chance = 0.01`: after the vet's test, 0.154. Then a Peshawar negative gives **0.009**; a Peshawar positive gives **0.945**. Compared with the 2% prior (0.018 and 0.972), the difference is now small: the strong second test matters much more than the starting prior.

(c) Add `"vet's test"` to `tests`, `0.9` to `sens`, `0.95` to `spec`, and `"positive"` to `results`. With results positive, negative, positive, the last line is **P(sick) = 0.25**. If you forget to add to one of the lists (say `sens`), the loop asks for `sens[2]`, which doesn't exist, and Python stops with **`IndexError: list index out of range`**.

(d) The simulation uses **random** numbers, so the counts are a little different each run, like 400 picks from Shahzeb's cup (law of large numbers, Week 6). To get closer to 0.269, simulate **more** sheep: change `sheep = 10000` to `100000`.

(e) `top` is the **path** "sick, then this result": prior × P(result | sick). `bottom` is **all the paths** that end in this result: the sick path plus the healthy path, (1 − prior) × P(result | healthy). `top / bottom` is Bayes: the path you want, divided by all the paths that end where you are.

---

## Day 4: Practice problems

### Section A

**A1.** P(A | B) = 0.5 × 0.4 ÷ 0.25 = 0.2 ÷ 0.25 = **0.8**.

**A2.**
```
P(no frost | no snow) = (22/25 × 25/40) / (28/40) = (22/40) / (28/40) = 22/28 ≈ 0.786
```
From the table: of the 28 winters with no early snow, 22 had no early frost: 22/28. ✓ **In words:** of the winters without early snow, about 79% had no early frost either.

**A3.** P(B) = 0.07 + 0.18 = **0.25**. P(A | B) = 0.07 ÷ 0.25 = **0.28**.

**A4.** P(faulty) = 0.7 × 0.03 + 0.3 × 0.06 = 0.021 + 0.018 = 0.039. P(machine 2 | faulty) = 0.018 ÷ 0.039 ≈ **0.462**. Machine 2 makes less than a third of the bolts, but nearly half of the faulty ones.

**A5.** (a) Gives P(was out in the rain | cold). The speaker thinks it gives P(cold | out in the rain). Many people are out in the rain and **don't** catch colds, and almost everyone in Daggar is out in the rain sometimes; the statement doesn't tell us how often rain leads to a cold. (Colds are caused by viruses, which spread more indoors in cold weather.)
(b) Gives P(studied every day | A). The speaker thinks it gives P(A | studied every day). Of the students who study every day, many may get a B or a C; we'd need to know how many daily students there are in total.

### Section B

**B6.**

| | Cough | No cough | Total |
|---|---|---|---|
| **Cold** | 40 | 10 | 50 |
| **No cold** | 15 | 135 | 150 |
| **Total** | 55 | 145 | 200 |

P(cold | cough) = 40/55 ≈ **0.727**.

**B7.** P(red) = 0.5 × 3/4 + 0.5 × 1/4 = 0.375 + 0.125 = 0.5. P(bag 1 | red) = 0.375 ÷ 0.5 = **0.75**.

**B8.** P(forecast rain) = 0.2 × 0.9 + 0.8 × 0.15 = 0.18 + 0.12 = 0.30. P(rain | forecast rain) = 0.18 ÷ 0.30 = **0.6**. When the radio says rain, it rains on about 6 in 10 such days.

**B9.**

| | Positive | Negative | Total |
|---|---|---|---|
| **TB** | 95 | 5 | 100 |
| **No TB** | 398 | 19 502 | 19 900 |
| **Total** | 493 | 19 507 | 20 000 |

P(TB | positive) = 95/493 ≈ **0.193**. Only about 1 in 5 positives really has TB.

**B10.** P(TB | negative) = 5/19 507 ≈ **0.000256**, about 1 in 3900. A **negative** result is far more trustworthy: it is almost certainly right. A positive needs a second, careful test.

### Section C

**C11.** First positive: 0.08 ÷ (0.08 + 0.09) = 0.08 ÷ 0.17 ≈ **0.471**.
Second positive, prior 0.4706: 0.3765 ÷ (0.3765 + 0.5294 × 0.1) = 0.3765 ÷ 0.4294 ≈ **0.877**.

**C12.**

| Way | Prior | P(late \| way) | Path | Posterior |
|---|---|---|---|---|
| Flying Coach | 0.5 | 0.2 | 0.10 | 0.10 ÷ 0.21 ≈ **0.476** |
| Wagon | 0.3 | 0.1 | 0.03 | ≈ **0.143** |
| On foot | 0.2 | 0.4 | 0.08 | ≈ **0.381** |
| **Total** | 1 | | **0.21** | **1.000** ✓ |

He probably came by Flying Coach (about 48%), but walking (about 38%) is now much more likely than its 20% prior.

**C13.** P("free") = 0.2 × 0.5 + 0.8 × 0.05 = 0.10 + 0.04 = 0.14. P(spam | "free") = 0.10 ÷ 0.14 ≈ **0.714**.

**C14.** (a)

| Coin | Prior | P(head \| coin) | Path | Posterior |
|---|---|---|---|---|
| Fair | 1/3 | 1/2 | 1/6 | 1/3 |
| Two-headed | 1/3 | 1 | 1/3 | **2/3** |
| Two-tailed | 1/3 | 0 | 0 | 0 |
| **Total** | 1 | | **1/2** | 1 ✓ |

P(two-headed | head) = **2/3**.
(b) Now the priors are the posteriors: fair 1/3, two-headed 2/3. P(head) = 1/3 × 1/2 + 2/3 × 1 = 1/6 + 4/6 = **5/6** ≈ 0.833. (Not 1/2! The first head is evidence about **which coin** he's holding.)

**C15.**
```
Start:        0.02
1 positive:   0.2687
2 positives:  0.8686
3 positives:  0.9917   (more than 0.99)
```
**3** positive tests in a row. (This assumes the tests are independent, which, as Day 2 warns, may not be true for the same test on the same blood.)

### Section D

**D16.** P(alarm) = 0.001 × 0.99 + 0.999 × 0.02 = 0.00099 + 0.01998 = 0.02097. P(fire | alarm) = 0.00099 ÷ 0.02097 ≈ **0.047**: about 1 alarm in 21 is a real fire.
**Yes, everyone should still leave.** Leaving for a false alarm costs ten minutes; staying in a real fire can cost lives. When one mistake is far worse than the other, you act on a small probability.

**D17.** Town A: 0.009 ÷ (0.009 + 0.099) = 0.009 ÷ 0.108 ≈ **0.083**. Town B: 0.27 ÷ (0.27 + 0.07) = 0.27 ÷ 0.34 ≈ **0.794**.
The same test means very different things because the **base rates** are different: in town A, healthy people outnumber the sick 99 to 1, so false positives swamp the true ones.

**D18.** P(positive) = 0.001 × 0.99 + 0.999 × 0.01 = 0.00099 + 0.00999 = 0.01098. P(disease | positive) = 0.00099 ÷ 0.01098 ≈ **0.090**.
The advert should say something like: "If you test positive, there's only about a 1 in 11 chance you have the disease. Ask your doctor for a second test."

**D19.** P(both red | A) = 4/10 × 3/9 = 12/90. P(both red | B) = 7/10 × 6/9 = 42/90. Priors: A 4/6 = 2/3, B 1/3.
```
P(both red) = 2/3 × 12/90 + 1/3 × 42/90 = 8/90 + 14/90 = 22/90
P(bag B | both red) = (14/90) / (22/90) = 14/22 ≈ 0.636
```

**D20.** (a) Sick: 1% of 2000 = **20**. Healthy: **1980**.
(b) True positives: 90% of 20 = **18**. False positives: 5% of 1980 = **99**. Total positives **117**. P(sick | vet positive) = 18/117 ≈ **0.154**.
(c) Of the 18 sick: 95% test positive again, **17.1** (about 17). Of the 99 healthy: 1%, **0.99** (about 1). P(sick | both positive) = 17.1 ÷ (17.1 + 0.99) = 17.1 ÷ 18.09 ≈ **0.945**.
(d) Missed by the first test: 20 − 18 = **2**. Missed by the second: 18 − 17.1 = **0.9**. Altogether about **2.9**, so about 3 of the 20 sick sheep are missed.
(e) **Reason:** the Peshawar test is expensive and slow. Sending 117 samples instead of 2000 costs about 17 times less, and still finds about 17 of the 20 sick sheep, with very few false alarms. **Weakness:** the sheep missed by the first, cheaper test (about 2 of them) are never sent to Peshawar at all; they go back to their flocks still sick.

---

## Day 5: Quiz answers

### Part A (1 each)

1. **(b)** prior. 2. **(a)** 0.6 × 0.5 ÷ 0.4 = 0.75. 3. **(b)**. 4. **(c)**. 5. **(b)** less likely. 6. **(c)**. 7. **(a)** 0.1 + 0.2 = 0.3. 8. **(c)**.

### Part B (2 each)

**B1.** P(B) = 0.18 + 0.14 = **0.32**. *1 mark.* P(A | B) = 0.18 ÷ 0.32 ≈ **0.5625**. *1 mark.*

**B2.**

| | Positive | Negative | Total |
|---|---|---|---|
| **Condition** | 40 | 10 | 50 |
| **No condition** | 45 | 405 | 450 |
| **Total** | 85 | 415 | 500 |

*1 mark for the table.* P(condition | positive) = 40/85 ≈ **0.471**. *1 mark.*

**B3.** P(broken) = 0.6 × 0.02 + 0.4 × 0.05 = 0.012 + 0.020 = 0.032. *1 mark.* P(N | broken) = 0.020 ÷ 0.032 = **0.625**. *1 mark.*

**B4.** P("winner") = 0.4 × 0.3 + 0.01 × 0.7 = 0.12 + 0.007 = 0.127. *1 mark.* P(spam | "winner") = 0.12 ÷ 0.127 ≈ **0.945**. *1 mark.*

**B5.** Any clear explanation with these ideas, 1 mark each: (1) when a disease is rare, the **healthy** people (or animals) far outnumber the sick ones; (2) so even a **small** false positive rate on that huge healthy group gives **more** false positives than there are true positives from the small sick group. (Example: Buner, 49 false positives against 18 true ones.)

### Part C (6 marks)

(a) First: needs glasses 0.04, doesn't 0.96. After "needs": says needs 0.95, says fine 0.05. After "doesn't need": says needs 0.10, says fine 0.90. *1 mark (all six branches).*

(b) P(says needs) = 0.04 × 0.95 + 0.96 × 0.10 = 0.038 + 0.096 = **0.134**. *1 mark.*

(c) P(needs | says needs) = 0.038 ÷ 0.134 ≈ **0.284**. *1 mark for the working, 1 for the sentence:* **of the** children the test says need glasses, only about 28% (fewer than 3 in 10) really do.

(d) For a child who needs glasses, P(says needs twice) = 0.95² = 0.9025; for one who doesn't, 0.10² = 0.01.
```
P(needs | twice) = (0.04 × 0.9025) / (0.04 × 0.9025 + 0.96 × 0.01) = 0.0361 / (0.0361 + 0.0096) = 0.0361 / 0.0457 ≈ 0.790
```
(Or update from (c): prior 0.2836, so 0.2836 × 0.95 = 0.2694 and 0.7164 × 0.10 = 0.0716; 0.2694 ÷ (0.2694 + 0.0716) = 0.2694 ÷ 0.3410 ≈ 0.790. The same.) *1 mark.*

(e) **Yes, as a first screen**: it's quick and catches 95% of children who need glasses. But a "needs glasses" result should be followed by a **proper eye examination** (a second, better test) before buying glasses, because most of the children it picks out don't need them. *1 mark for a sensible use with a reason.*
