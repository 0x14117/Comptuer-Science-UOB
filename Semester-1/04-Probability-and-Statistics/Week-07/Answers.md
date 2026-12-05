# Statistics Week 7: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Probabilities can be fractions, decimals or percentages. For trees, we describe the branches in words; your tree should have a probability on every branch, and each pair from the same point should add up to 1.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** First pick: red 5/8, blue 3/8. After a red: red 4/7, blue 3/7. After a blue: red 5/7, blue 2/7.
```
P(both red)   = 5/8 × 4/7 = 20/56 ≈ 0.357
P(both blue)  = 3/8 × 2/7 = 6/56  ≈ 0.107
P(one of each) = 5/8 × 3/7 + 3/8 × 5/7 = 15/56 + 15/56 = 30/56 ≈ 0.536
Check: 20 + 6 + 30 = 56 ✓
```

**2.** With replacement: every branch is red 5/8, blue 3/8.
```
P(both red)    = 25/64 ≈ 0.391
P(both blue)   = 9/64  ≈ 0.141
P(one of each) = 2 × 5/8 × 3/8 = 30/64 ≈ 0.469
```
**All three change**, because the second pick now has the same probabilities as the first (the bead goes back).

**3.** P(WhatsApp | phone) = 18/24 = **0.75**. P(phone | WhatsApp) = 18/18 = **1** (everyone who uses WhatsApp has a phone). Very different!

**4.** B = {4, 5, 6}. Of those, the even ones are {4, 6}. P(A | B) = **2/3**. P(A) = 1/2. Since 2/3 ≠ 1/2, A and B are **not independent**.

**5.** P(rain Monday and Tuesday) = 0.3 × 0.3 = **0.09**. P(at least one dry day) = 1 − 0.09 = **0.91**.

**6.** P(at least one head) = 1 − P(TTT) = 1 − 1/8 = **7/8**.

**7.** **Mutually exclusive**: they can't both happen (a lamb is a ram; the same lamb is a ewe). **Independent**: they can both happen, and one tells you nothing about the other (the red dice shows 6; the blue dice shows 6). Mutually exclusive events (with probabilities above 0) are never independent: if one happens, the other becomes impossible.

---

## Day 2: Revision questions

**1.** 4 × 6 × 3 = **72** meals.

**2.** (a) 6! = **720**. (b) 7! ÷ 5! = 7 × 6 = **42**. (c) 0! = **1**.

**3.** 7! = **5040** ways.

**4.** 10P3 = 10 × 9 × 8 = **720**. 10C3 = 720 ÷ 3! = **120**. Each group of 3 can be put in 3! = 6 orders, and permutations count all 6.

**5.** Committee (order doesn't matter): 9C3 = (9 × 8 × 7) ÷ 6 = **84**. President, secretary and treasurer (order matters): 9P3 = 9 × 8 × 7 = **504**.

**6.** Total: 10C3 = 120.
```
P(all 3 red)     = 6C3 ÷ 10C3 = 20 ÷ 120 = 1/6 ≈ 0.167
P(exactly 2 red) = (6C2 × 4C1) ÷ 10C3 = (15 × 4) ÷ 120 = 60/120 = 0.5
```

**7.**
```
n = 0:                1
n = 1:              1   1
n = 2:            1   2   1
n = 3:          1   3   3   1
n = 4:        1   4   6   4   1
n = 5:      1   5  10  10   5   1
n = 6:    1   6  15  20  15   6   1
```
6C2 = **15** and 6C3 = **20**. Formula: 6C2 = (6 × 5) ÷ 2 = 15 ✓; 6C3 = (6 × 5 × 4) ÷ 6 = 20 ✓.

---

## Day 3: Data lab

### Task 1

(a) P(early snow | early frost) = 9/15 = **0.6**: "of the winters with an early frost, 60% had early snow." P(early frost | early snow) = 9/12 = **0.75**: "of the winters with early snow, 75% had an early frost." **Different** questions, different answers.
(b) P(early frost) = 15/40 = **0.375**. But P(early frost | early snow) = 0.75. They're different, so the events are **not independent**.
(c) P(no early snow | early frost) = 6/15 = **0.4**. 0.6 + 0.4 = 1 ✓. Given an early frost, the snow either comes early or it doesn't: those are the only two possibilities.
(d) "Baba, in the 15 winters with an early frost, the snow came early in 9 of them. So this year, the chance of early snow is about **60%**: twice the usual."

### Task 2

(a) First pick: heavy 10/20, not 10/20. After a heavy: heavy 9/19, not 10/19. After a not-heavy: heavy 10/19, not 9/19.
(b)
```
P(both heavy)      = 10/20 × 9/19  = 90/380  ≈ 0.237
P(exactly one)     = 10/20 × 10/19 + 10/20 × 10/19 = 200/380 ≈ 0.526
P(neither)         = 10/20 × 9/19  = 90/380  ≈ 0.237
Check: 90 + 200 + 90 = 380 ✓
```
(c) 10C2 ÷ 20C2 = 45 ÷ 190 ≈ **0.237** ✓. The same answer.
(d) 1 − 0.237 ≈ **0.763**.

### Task 3

(a) Each ewe: twins 0.11, not 0.89.
(b)
```
P(both)        = 0.11 × 0.11 = 0.0121
P(exactly one) = 0.11 × 0.89 + 0.89 × 0.11 = 0.1958
P(neither)     = 0.89 × 0.89 = 0.7921
Check: 0.0121 + 0.1958 + 0.7921 = 1 ✓
```
(c) **No.** If the ewes are independent, the first ewe's twins don't change the second ewe's chance: still 0.11. This is the **gambler's fallacy**.
(d) Ewes in the same flock share the same feed, the same weather and often the same ram. A good year (lots of grass) might make twins more likely for **all** of them, so they're not completely independent.

### Task 4

(a) 20C3 = **1140** groups. P(all 3 heavy) = 10C3 ÷ 20C3 = 120 ÷ 1140 ≈ **0.105**. P(Kala is chosen) = 19C2 ÷ 20C3 = 171 ÷ 1140 = **0.15**.
(b) 3 chosen out of 20, every lamb equally likely: **3/20 = 0.15** ✓.
(c) 9C3 = **84** groups. With Spotty: the other 2 from 8: 8C2 = **28**. P(Spotty) = 28/84 = **1/3**.
(d) 8C3 = **56** groups.

### Task 5

(a) 10C2 = **45**, 8C3 = **56**, 15C11 = **1365** ✓.
(b) `comb(10, 3) / comb(20, 3)` ≈ 0.1053; `comb(19, 2) / comb(20, 3)` = 0.15 ✓.
(c) `range(1, 1)` is empty, so the loop doesn't run at all, and the function returns the starting value **1**. That's right: 0! = 1.
(d) As soon as one 6 appears, we already know the answer ("yes, at least one six"), so there's no need to roll the rest. `return` leaves the function immediately.
(e) Factorials and their quotients are whole numbers. `//` keeps them as exact whole numbers; `/` would give a decimal (float), which can lose accuracy for very big numbers.

---

## Day 4: Practice problems

### Section A

**A1.** P(glasses | female) = 6/20 = **0.3**: "of the 20 females, 30% wear glasses." P(female | glasses) = 6/14 ≈ **0.43**: "of the 14 who wear glasses, 43% are female." Different groups on the bottom of the fraction.

**A2.** 22/25 = **0.88**. "In winters without an early frost, the snow didn't come early 88% of the time."

**A3.** P(B | A) = 0.2 ÷ 0.5 = **0.4**.

**A4.** (a) P(A) × P(B) = 0.4 × 0.5 = 0.2 = P(A and B): **independent**.
(b) P(C) × P(D) = 0.2, but P(C and D) = 0.1: **not independent**.

**A5.** (a) P(cough | smoker) = 36/60 = **0.6**. P(cough | non-smoker) = 28/140 = **0.2**.
(b) P(smoker | cough) = 36/64 ≈ **0.56**.
(c) **Not independent**: P(cough) = 64/200 = 0.32, but P(cough | smoker) = 0.6. Smokers in this survey were **three times** as likely to have a long cough as non-smokers. (A survey like this shows an **association**; on its own it doesn't prove smoking **causes** the cough, though much other evidence says it does.)

### Section B

**B6.** 1/2 × 1/6 = **1/12**.

**B7.** P(both red) = 0.4 × 0.4 = **0.16**. P(one of each) = 0.4 × 0.6 + 0.6 × 0.4 = **0.48**.

**B8.**
```
P(both red)    = 4/10 × 3/9 = 12/90 ≈ 0.133
P(one of each) = 4/10 × 6/9 + 6/10 × 4/9 = 24/90 + 24/90 = 48/90 ≈ 0.533
P(both blue)   = 6/10 × 5/9 = 30/90 ≈ 0.333
Check: 12 + 48 + 30 = 90 ✓
```

**B9.** P(misses) = 0.3 × 0.8 + 0.7 × 0.1 = 0.24 + 0.07 = **0.31**.

**B10.** P(pass within two tries) = 0.7 + 0.3 × 0.6 = 0.7 + 0.18 = **0.88**.

### Section C

**C11.** 1 − (1/2)³ = 1 − 1/8 = **7/8**.

**C12.** 1 − 0.8⁵ = 1 − 0.32768 ≈ **0.672**.

**C13.** 1 − 0.89² = 1 − 0.7921 ≈ **0.208**.

**C14.** (a) 1 − (5/6)³ ≈ 1 − 0.579 = **0.421**. (b) 4 rolls: 1 − (5/6)⁴ ≈ **0.518**, just over a half. (3 rolls give only 0.421.) So **4 rolls**.

**C15.** (a) 7/7 × 6/7 × 5/7 = 210/343 ≈ **0.612**. (b) 1 − 0.612 ≈ **0.388**.

### Section D

**D16.** 10 × 9 × 8 × 7 = **5040**.

**D17.** 12C5 = (12 × 11 × 10 × 9 × 8) ÷ (5 × 4 × 3 × 2 × 1) = 95 040 ÷ 120 = **792**.

**D18.** (a) 4! = **24**. (b) 5! ÷ 2! = 120 ÷ 2 = **60**.

**D19.** (a) 11C4 = **330**. (b) 5C2 × 6C2 = 10 × 15 = **150**. (c) 150/330 ≈ **0.455**.

**D20.** (a) Sick: 2% of 1000 = **20**. Healthy: **980**.
(b) Sick and positive: 90% of 20 = **18**. Healthy and positive: 5% of 980 = **49**.
(c)

| | Test positive | Test negative | Total |
|---|---|---|---|
| **Sick** | 18 | 2 | 20 |
| **Healthy** | 49 | 931 | 980 |
| **Total** | 67 | 933 | 1000 |

(d) P(sick | positive) = 18/67 ≈ **0.27**.
(e) "The disease is rare: only 20 sheep in 1000 have it. So even though the test wrongly calls only 5% of healthy sheep 'sick', 5% of 980 healthy sheep (49) is more than all the sick sheep put together. Most positive results come from healthy sheep, so a positive result means only about a 27% chance the sheep is really sick."

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | "given" |
| 2 | **(b)** | 0.3 × 0.5 |
| 3 | **(a)** | 5 × 4 × 3 × 2 × 1 |
| 4 | **(d)** | (6 × 5) ÷ 2 |
| 5 | **(c)** | 4-2-7 ≠ 7-2-4 |
| 6 | **(c)** | 1 − 1/4 |
| 7 | **(b)** | the first pick changes what's left |
| 8 | **(d)** | the dice are independent: P(second is 6) = 1/6 |

### Part B (2 marks each)

**B1.** P(passed | hostel) = 12/15 = **0.8** (1 mark). Passed: 12 + 15 = 27. P(hostel | passed) = 12/27 ≈ **0.44** (1 mark).

**B2.** P(both green) = 3/5 × 2/4 = 6/20 = **0.3** (1 mark). P(one of each) = 3/5 × 2/4 + 2/5 × 3/4 = 6/20 + 6/20 = **0.6** (1 mark).

**B3.** 1 − 0.75³ = 1 − 0.421875 ≈ **0.578** (1 mark method, 1 mark answer).

**B4.** Committee: 8C3 = (8 × 7 × 6) ÷ 6 = **56** (1 mark). Officers: 8P3 = 8 × 7 × 6 = **336** (1 mark).

**B5.** P(B | A) = 0.3 ÷ 0.6 = **0.5** (1 mark). P(B) = 0.5 too, so P(B | A) = P(B): **independent**. (Or: P(A) × P(B) = 0.6 × 0.5 = 0.3 = P(A and B) ✓) (1 mark)

### Part C (6 marks)

**(a)** Rain 0.4, dry 0.6. After rain: late 0.5, on time 0.5. After dry: late 0.2, on time 0.8. (1 mark)

**(b)** P(rain and late) = 0.4 × 0.5 = **0.2**. (1 mark)

**(c)**
```
P(late) = P(rain and late) + P(dry and late)
        = 0.4 × 0.5 + 0.6 × 0.2
        = 0.2 + 0.12 = 0.32                    (2 marks: 1 for both paths, 1 for the answer)
```

**(d)** P(rain | late) = P(rain and late) ÷ P(late) = 0.2 ÷ 0.32 = **0.625**. (1 mark) (0.5 is P(late | rain): the wrong way round.)

**(e)** **No.** P(late | rain) = 0.5, but P(late) = 0.32. Knowing it rained changes the chance of the bus being late. (1 mark)
