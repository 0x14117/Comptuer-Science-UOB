# Statistics Week 6: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Probabilities can be given as fractions, decimals or percentages: 3/10, 0.3 and 30% are all right. Every answer should end with a sentence in words.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** 3 + 5 + 2 = 10 beads. Sample space (by colour): {red, blue, green}. (The colours are **not** equally likely, so count beads, not colours.)
P(red) = **3/10**. P(blue) = **5/10 = 1/2**. P(not green) = 1 − 2/10 = **8/10**. P(yellow) = **0** (impossible).

**2.** (a) **1/6**. (b) {1, 3, 5}: **3/6 = 1/2**. (c) {1, 2}: **2/6 = 1/3**. (d) 1 − 1/6 = **5/6**.

**3.** (a) **1/8**. (b) {3, 6}: **2/8 = 1/4**. (c) **0**.

**4.** 15 ÷ 60 = **0.25**. A probability from **data** (relative frequency). "It rains on about 1 day in 4."

**5.** 1 − 0.11 = **0.89**.

**6.** A probability can never be more than 1 (1 means certain). 1.2 is impossible. Imran might mean "very likely", say 0.8.

**7.** (a) **Reasoning** (six equally likely faces). (b) **Data** (count how often it was late). (c) **Judgement** (a new shop has no data, and no equal outcomes).

---

## Day 2: Revision questions

**1.** S = {HH, HT, TH, TT}.
P(two tails) = **1/4**. P(one head and one tail) = 2/4 = **1/2** (HT, TH). P(at least one tail) = 1 − P(HH) = **3/4**.

**2.** (a) Sum 8: 5 ways: **5/36**. (b) Sums 2, 3, 4: 1 + 2 + 3 = 6 ways: **6/36 = 1/6**. (c) Doubles: (1,1) ... (6,6): **6/36 = 1/6**. (d) Sum 1 is impossible: **0**.

**3.** (a) Overlap: {1, 3}. A only: {5}. B only: {2}. Outside both: {4, 6}.
(b) P(A and B) = **2/6**. P(A or B) = {1, 2, 3, 5} = **4/6**.
(c) 3/6 + 3/6 − 2/6 = 4/6 ✓

**4.** (a) **Yes** (in this sense, one student is one or the other). (b) **No**: a student can play both. (c) **Yes**: 6 is even, so the dice can't show 6 and an odd number at once.

**5.** P(brother or sister) = 18/30 + 12/30 − 7/30 = **23/30 ≈ 0.77**.

**6.** P(black or brown) = 4/20 + 4/20 = **8/20 = 0.4**. You can just add because a lamb has only **one** colour: black and brown are mutually exclusive.

**7.**

| | Heavy | Not heavy | Total |
|---|---|---|---|
| **Ram** | 1 | 4 | 5 |
| **Ewe** | 0 | 7 | 7 |
| **Total** | 1 | 11 | 12 |

P(ram) = **5/12**. P(heavy) = **1/12**. P(ram or heavy) = 5/12 + 1/12 − 1/12 = **5/12** (the only heavy lamb was a ram, so "ram or heavy" is just "ram").

---

## Day 3: Data lab

### Task 1

(a) P(ram) = 9/20 = **0.45**.
(b) to (d) Your own results. With 40 picks, anything from about 0.3 to 0.6 is quite normal.
(e) Putting the slip back keeps the cup the same every time, so P(ram) stays 9/20. Without putting it back: if the first slip was a ram, there would be 8 rams in 19 slips, so P(ram) would be 8/19 ≈ 0.42 on the second pick.

### Task 2

(a) Totals: rams **9**, ewes **11**; white **9**, black **4**, brown **4**, spotted **3**; total 20 ✓

(b)
```
P(white)            = 9/20  = 0.45
P(ram and white)    = 6/20  = 0.3
P(ram or white)     = 9/20 + 9/20 − 6/20 = 12/20 = 0.6
                      (count: 9 rams + 3 white ewes = 12 ✓)
P(brown and ram)    = 0/20  = 0
P(black or spotted) = 4/20 + 3/20 = 7/20 = 0.35
P(not white)        = 1 − 0.45 = 0.55
```
(c) **Brown and ram**: the cell is 0, so no lamb is both. (Black and spotted are also mutually exclusive: a lamb has one colour.)
(d) "Most white lambs this spring were rams (6 of 9), and all four brown lambs were ewes." With only 20 lambs, this could easily be chance.

### Task 3

(a) Old: 1/12 ≈ **0.08**. This spring: 10/20 = **0.5**.
(b) Old: 1/11 ≈ **0.09**. This spring: 2/18 ≈ **0.11**.
(c) **Yes**: P(heavy) was about 1/12 in the old book and is 1/2 now.
(d) **No**: the numbers are tiny. One more set of twins in the old book (2/11 ≈ 0.18) would reverse the difference. With 11 and 18 births, a difference of 0.02 means nothing.

### Task 4

(a), (b) Your own results. The 36 000-roll row should be closest to the theory, as the law of large numbers says. (It won't always be, but usually.)
(c) No: 36 rolls gives very different answers each time. Small experiments wobble a lot.
(d) Theory: 6/36 ≈ **0.1667**. Code to add:
```python
doubles = 0          # before the loop
...
    if d1 == d2:     # inside the loop
        doubles = doubles + 1
...
print("Doubles:", doubles, " relative frequency:", round(doubles / n, 4))
```
(e) `random.randint(2, 12)` would make every sum from 2 to 12 **equally likely** (1/11 each). That's Shahzeb's mistake: the real sums are not equally likely. Rolling two separate dice copies the real game.

---

## Day 4: Practice problems

### Section A

**A1.** 15 beads. P(red) = **4/15**. P(white) = 6/15 = **0.4**. P(not black) = 10/15 = **2/3**. P(green) = **0**.

**A2.** Letters: S, T, A, T, I, S, T, I, C, S. S: 3, T: 3, A: 1, I: 2, C: 1.
P(S) = **3/10**. P(T) = **3/10**. P(vowel) = (A, I, I) = **3/10**. P(not T) = **7/10**.

**A3.** P(yellow) = 1 − 1/2 − 1/4 − 1/8 = **1/8**. P(red or blue) = 1/2 + 1/4 = **3/4** (mutually exclusive: a section can't be both colours).

**A4.** All four must add up to 1: P(C) = 1 − 0.3 − 0.25 − 0.15 = **0.3**.

**A5.** **1.2** (more than 1), **−0.1** (negative), **105%** (more than 100%) can't be probabilities. 0.7, 3/4, 0 and 1 are all fine (0 = impossible, 1 = certain).

### Section B

**B6.** 18 ÷ 120 = **0.15**. Expected: 0.15 × 200 = **30 customers**.

**B7.** 72 ÷ 80 = **0.9**. Expected: 0.9 × 500 = **450 seeds**.

**B8.** (a) 14 ÷ 20 = **0.7**. 256 ÷ 500 = **0.512**.
(b) **No**: 20 tosses is far too few; a fair coin often gives 14 heads in 20. After 500 tosses, 0.512 is very close to 0.5: the coin looks **fair**.

**B9.** (a) P(late) = 9/30 = **0.3**. P(not late) = **0.7**. (b) 0.3 × 20 = **6 late days**.

**B10.** (a) 95/600 ≈ **0.158**, 102/600 = **0.170**, 98/600 ≈ **0.163**, 105/600 = **0.175**, 97/600 ≈ **0.162**, 103/600 ≈ **0.172**.
(b) Each 1/6 ≈ **0.167** (100 of each in 600 rolls).
(c) **It looks fair**: every face is within about 0.01 of 0.167, which is the normal wobble for 600 rolls. (Week 14 will show how to test this properly.)

### Section C

**C11.** P(sum = 9) = 4/36 = **1/9**. P(sum ≥ 10) = (3 + 2 + 1)/36 = **6/36 = 1/6**.

**C12.** (a) HHH, HHT, HTH, HTT, THH, THT, TTH, TTT.
(b) Exactly two heads: HHT, HTH, THH: **3/8**. At least one tail: 1 − P(HHH) = **7/8**.

**C13.** (a) Overlap 10; cricket only 15; football only 8; neither 40 − 33 = 7.
(b) P(cricket or football) = 25/40 + 18/40 − 10/40 = **33/40**. P(neither) = **7/40**. P(cricket but not football) = **15/40 = 3/8**.

**C14.** (a) A (even sum): **18**. B (at least one 6): **11**. A and B: (6,2), (6,4), (6,6), (2,6), (4,6): **5**.
(b) P(A or B) = 18/36 + 11/36 − 5/36 = 24/36 = **2/3**.

**C15.** (a) The product is odd only if both are odd: 3 × 3 = 9 outcomes. P(odd) = 9/36. P(even) = 1 − 9/36 = 27/36 = **0.75**.
(b) Products over 20: 4 × 6 = 24, 6 × 4 = 24, 5 × 5 = 25, 5 × 6 = 30, 6 × 5 = 30, 6 × 6 = 36: 6 outcomes. **6/36 = 1/6**. (4 × 5 = 20 is not more than 20.)

### Section D

**D16.** P(glasses) = 14/50 = **0.28**. P(female and glasses) = 6/50 = **0.12**. P(female or glasses) = 20/50 + 14/50 − 6/50 = 28/50 = **0.56**. (Check: 20 females + 8 males with glasses = 28 ✓)

**D17.** P(white ewe) = 4/12 = **1/3**. P(spotted) = **1/12**. P(ram or brown) = 5/12 + 3/12 − 1/12 = **7/12**. (Check: 5 rams + 2 brown ewes = 7 ✓)

**D18.** (a) **No**: 10% buy both, so they can happen together.
(b) P(card or pen) = 0.4 + 0.25 − 0.1 = **0.55**. P(neither) = 1 − 0.55 = **0.45**.

**D19.** (a) 1/12 = 3/36: sums with 3 ways are **4** and **10**.
(b) 3/36 + 3/36 = 6/36 = **1/6**. You can just add because one roll gives only one sum: "sum 4" and "sum 10" are mutually exclusive.

**D20.** (a) P(no rain) = 1 − 0.3 = **0.7**.
(b) 14 ÷ 50 = **0.28**. Very close to 0.3: the radio's "30%" looks **honest** (well calibrated).
(c) "30% means that on days like this one, it rains on about 3 days in 10. It doesn't say how long it rains, and it doesn't mean it won't rain."
(d) The tent costs Rs 8000 for certain. Rain without a tent would cost Rs 50 000, more than six times as much. Even if rain is less likely than not, the loss is so much bigger that it's worth paying a small, certain cost to avoid a 30% chance of a big one. (In Week 10, you'll learn to compare these with **expected value**: 0.3 × 50 000 = Rs 15 000 > Rs 8000.)

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | {1, 3, 5}: 3/6 |
| 2 | **(a)** | 1 − 0.35 |
| 3 | **(d)** | only (1, 1) |
| 4 | **(b)** | one dice can't show two faces |
| 5 | **(c)** | 9/20 |
| 6 | **(b)** | 0.5 + 0.4 − 0.2 |
| 7 | **(d)** | law of large numbers |
| 8 | **(c)** | more than 1 |

### Part B (2 marks each)

**B1.** 15 beads. P(blue) = **7/15 ≈ 0.47** (1 mark). P(not white) = 1 − 5/15 = **10/15 = 2/3** (1 mark).

**B2.** P(rain) ≈ 12/40 = **0.3** (1 mark). Expected: 0.3 × 30 = **9 days** (1 mark).

**B3.** S = {HH, HT, TH, TT} (1 mark: four outcomes, with HT and TH separate). P(at least one head) = 1 − P(TT) = **3/4** (1 mark). (2/3 gets 0: the three "results" are not equally likely.)

**B4.**
```
P(maths or science) = 16/30 + 10/30 − 4/30 = 22/30 ≈ 0.73    (1 mark)
P(neither) = 1 − 22/30 = 8/30 ≈ 0.27                          (1 mark)
```

**B5.** P(sum 6) = 5/36, P(sum 8) = 5/36. P(6 or 8) = **10/36 ≈ 0.28** (1 mark). One roll has only one sum, so "6" and "8" are **mutually exclusive**: just add (1 mark).

### Part C (6 marks)

**(a)** (1 mark)

| | More than 30 min | 30 min or less | Total |
|---|---|---|---|
| **Girls** | 7 | **7** | 14 |
| **Boys** | **4** | 7 | **11** |
| **Total** | 11 | **14** | 25 |

**(b)** P(girl) = 14/25 = **0.56**. P(more than 30 min) = 11/25 = **0.44**. (1 mark)

**(c)** P(girl and more than 30 min) = 7/25 = **0.28**. (1 mark)

**(d)**
```
P(girl or > 30 min) = 14/25 + 11/25 − 7/25 = 18/25 = 0.72      (1 mark)
Count: all 14 girls + the 4 boys who walk more than 30 min = 18 ✓  (1 mark)
```

**(e)** 0.44 × 300 = **132 children**: about 130, as Laila found in Week 1. (1 mark)
