# Statistics Week 4: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

For box plots, we can't draw your chart here, so each answer gives the **five numbers** your box plot must show. Check that yours also has a labelled scale with units, and a title.

Quartiles are found by our method (Day 1): medians of the lower and upper halves, leaving the median out when n is odd. A calculator or spreadsheet may give slightly different quartiles; that's fine if you used another method and said so.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.**
```
Sorted: 3 5 7 8 | 12 | 13 14 18 21      (n = 9, odd)
Range = 21 − 3 = 18
Q1 = (5 + 7) ÷ 2 = 6     Median = 12     Q3 = (14 + 18) ÷ 2 = 16
IQR = 16 − 6 = 10
```

**2.**
```
Sorted: 22 25 25 27 29 | 30 31 34 35 40      (n = 10, even)
Median = (29 + 30) ÷ 2 = 29.5
Q1 = median of 22 25 25 27 29 = 25
Q3 = median of 30 31 34 35 40 = 34
Five-number summary: 22, 25, 29.5, 34, 40
```

**3.** A box from 25 to 34 with a line at 29.5; whiskers to 22 and 40. Scale from 20 to 40 cm, labelled "Height (cm)", and a title such as "Heights of 10 plants". (The right whisker, 34 to 40, is longer than the left, 22 to 25: a little skewed right.)

**4.**
```
Ali:   30 32 35 | 35 38 40       Σx = 210, mean = 35
       Range = 40 − 30 = 10.   Q1 = 32, Q3 = 38, IQR = 6
Babar:  0  5 20 | 50 65 70       Σx = 210, mean = 35
       Range = 70 − 0 = 70.    Q1 = 5,  Q3 = 65, IQR = 60
```
Same mean (35). **Ali is far more consistent** (IQR 6 against 60). To score exactly 30 runs, choose **Ali**: he scored 30 or more in **every** innings; Babar failed in 3 of 6.

**5.** The IQR uses only the middle half of the data. An outlier is at one end, so it's in the top or bottom quarter, which the IQR ignores. The range uses the most extreme value, so an outlier changes it completely.

**6.** **Skewed right**: there's a long tail of large values. Example: incomes, house prices, waiting times.

**7.** "Both classes have the same median (30), but Class B's marks are much more spread out: the middle half of Class B covers 25 marks, Class A's only 10."

---

## Day 2: Revision questions

**1.**
```
x̄ = 40 ÷ 5 = 8
x:          4    6    8   10   12
x − x̄:     −4   −2    0   +2   +4       (total 0 ✓)
(x − x̄)²:  16    4    0    4   16       Σ = 40
σ² = 40 ÷ 5 = 8      σ = √8 ≈ 2.83
```

**2.** **σ = 0**. Every value is the same as the mean (2), so every deviation is 0. There is no spread.

**3.**
```
Σx = 35, x̄ = 7
Σx² = 9 + 25 + 36 + 64 + 169 = 303
σ² = 303 ÷ 5 − 7² = 60.6 − 49 = 11.6      σ = √11.6 ≈ 3.41
```

**4.**
```
x   f   fx   fx²
0   2    0    0
1   5    5    5
2   8   16   32
3   4   12   36
4   1    4   16
   20   37   89
σ² = 89 ÷ 20 − 1.85² = 4.45 − 3.4225 = 1.0275      σ ≈ 1.01 goats
```

**5.** **Machine B** is better: both are right on average (1.00 kg), but B's bags vary much less (SD 0.01 kg, against 0.05). Almost all of Machine A's bags lie within 2 SDs: 1.00 ± 0.10, so between **0.90 kg and 1.10 kg**. Some customers get 100 g less than they paid for.

**6.**
```
x̄ = 850 ÷ 5 = 170
Deviations: −10, −5, 0, 5, 10.   Σ(x − x̄)² = 100 + 25 + 0 + 25 + 100 = 250
σ = √(250 ÷ 5) = √50 ≈ 7.07 cm
s = √(250 ÷ 4) = √62.5 ≈ 7.91 cm
```
Use **s**: the five students are a **sample**, and we want the spread of heights in the whole college.

**7.** Every value is exactly 50. (SD 0 means no spread at all.)

---

## Day 3: Data lab

### Task 1

```
New ewes (11): 2.9 3.2 3.3 3.4 3.5 | 3.6 | 3.7 3.8 3.9 4.0 4.3
New rams (9):  3.9 4.0 4.1 4.1 | 4.2 | 4.4 4.5 4.6 4.8
```

| | Min | Q1 | Median | Q3 | Max | Range | IQR |
|---|---|---|---|---|---|---|---|
| New ewes | 2.9 | 3.3 | 3.6 | 3.9 | 4.3 | 1.4 | 0.6 |
| New rams | 3.9 | 4.05 | 4.2 | 4.55 | 4.8 | 0.9 | 0.5 |

(c) "This spring's rams are heavier than the ewes: their median is 4.2 kg against 3.6 kg, and the rams' **whole box** is above the ewes' box. The ewes are a little more spread out (IQR 0.6 kg, range 1.4 kg) than the rams (IQR 0.5 kg, range 0.9 kg)."

### Task 2

(a)
```
x̄ = 3.76
x:          3.5     3.6     3.8     3.9     4.0
x − x̄:    −0.26   −0.16   +0.04   +0.14   +0.24     (total 0 ✓)
(x − x̄)²:  0.0676  0.0256  0.0016  0.0196  0.0576   Σ = 0.172
σ² = 0.172 ÷ 5 = 0.0344      σ = √0.0344 ≈ 0.19 kg
```

(b)
```
x̄ = 38.6 ÷ 9 = 4.288888...
Σx² ÷ n = 166.28 ÷ 9 = 18.475555...
x̄² = 18.394567...
σ² = 18.475556 − 18.394568 = 0.080988      σ ≈ 0.28 kg
```

(d)

| | Old book SD | This spring SD |
|---|---|---|
| Ewes | 0.26 | 0.38 |
| Rams | **0.19** | **0.28** |
| All lambs together | 0.42 | 0.48 |

(e) "No, Bibi: this spring's lambs are **not** more alike than the old ones. If anything, they're a little more spread out, for ewes and rams alike."

### Task 3

(a) The ewes are all near 3.06 kg and the rams all near 3.76 kg. Each group is tight, but the two groups' centres are 0.7 kg apart. When you put them together, the overall mean (3.35) is between the two lumps, so **every** lamb is some distance from it, even the ones in the middle of their own group. That distance between the groups adds to the spread.
(b) No. If both groups had the same mean, putting them together wouldn't add any "between" distance; the whole would be about as spread as the parts.
(c) "Describing ewes and rams separately is more useful, because each group is tight around its own mean, and one SD for the whole flock hides the fact that there are two different kinds of lamb."

### Task 4

(a)
```
Sorted: 15 20 30 35 40 55 | 55 70 85 110 135 145      (n = 12)
Range = 145 − 15 = 130 mm
Q1 = (30 + 35) ÷ 2 = 32.5    Median = (55 + 55) ÷ 2 = 55    Q3 = (85 + 110) ÷ 2 = 97.5
IQR = 97.5 − 32.5 = 65 mm
```
(b)
```
x̄ = 795 ÷ 12 = 66.25 mm
σ² = 73 875 ÷ 12 − 66.25² = 6156.25 − 4389.0625 = 1767.1875
σ ≈ 42.0 mm
```
(c) **Median and IQR**: the data is skewed right (the two monsoon months), and the mean and SD are both pulled by them.
(d) "A typical month in Daggar has about **55 mm** of rain (the median), and the middle half of months have between about 33 and 98 mm (IQR 65 mm)."

### Task 5

(a) Mean 5.0, σ 0.009, s 0.01, "Very precise: the readings hardly wobble."
(b) Mean 3.76, σ 0.185 (agrees with Task 2(a)), s 0.207.
(c) "All five readings are the same: no spread at all."
(d) Five **different lambs** are supposed to have different weights. Their spread is real variety, not a wobbly scale. The messages only make sense for five readings of the **same** object.
(e) It works out each deviation (`a - mean`), squares it (`** 2`), and adds the five squares. It's the **Σ(x − x̄)²** at the bottom of the third column of the table.

---

## Day 4: Practice problems

### Section A

**A1.**
```
Sorted: 2 3 4 5 | 6 | 7 8 9 11      (n = 9)
Range = 11 − 2 = 9.   Q1 = (3 + 4) ÷ 2 = 3.5.   Median = 6.   Q3 = (8 + 9) ÷ 2 = 8.5
IQR = 8.5 − 3.5 = 5
```

**A2.**
```
Sorted: 3 5 6 8 9 10 | 12 13 15 17 20 24      (n = 12)
Median = (10 + 12) ÷ 2 = 11
Q1 = median of 3 5 6 8 9 10 = (6 + 8) ÷ 2 = 7
Q3 = median of 12 13 15 17 20 24 = (15 + 17) ÷ 2 = 16
Five-number summary: 3, 7, 11, 16, 24.   IQR = 9
```

**A3.** Box from 7 to 16, median line at 11, whiskers to 3 and 24, on a scale 0 to 25 labelled "Age (years)". **Skewed right**: the right whisker (16 to 24: 8 years) is twice as long as the left (3 to 7: 4 years), and the right part of the box (11 to 16) is longer than the left (7 to 11). A tail of a few older cousins.

**A4.** (a) Two box plots on one scale from 0 to 40, labelled "Mark (out of 40)".
(b) "The two classes have similar centres (medians 26 and 25), but Class A is much more spread out: IQR 11 against 5, range 32 against 20."
(c) More than 20 (Q1): about **75%**. More than 26 (median): about **50%**.
(d) **Class B** (smaller IQR and range).

**A5.** One answer: **4, 7, 8, 10, 12, 13, 16**.
```
Median = 4th = 10 ✓
Q1 = median of 4, 7, 8 = 7.   Q3 = median of 12, 13, 16 = 13.   IQR = 6 ✓
Range = 16 − 4 = 12 ✓
```
(Many other answers work: the 2nd and 6th values must be 6 apart, and the 1st and 7th 12 apart.)

### Section B

**B6.**
```
x̄ = 30 ÷ 5 = 6
x − x̄:    −4  −2   0   2   4      (total 0 ✓)
(x − x̄)²: 16   4   0   4  16      Σ = 40
σ² = 40 ÷ 5 = 8      σ = √8 ≈ 2.83
```

**B7.** (a) Every deviation is 0: **σ = 0**. (b) x̄ = 10; (x − x̄)²: 1, 0, 0, 1; Σ = 2; σ² = 2 ÷ 4 = 0.5; **σ ≈ 0.71**. (c) "In (a) the values are all the same, so there's no spread; in (b) two values are 1 away from the mean, so there's a little spread."

**B8.**
```
Σx = 35, x̄ = 7
Σx² = 9 + 49 + 49 + 64 + 100 = 271
σ² = 271 ÷ 5 − 49 = 54.2 − 49 = 5.2      σ ≈ 2.28
```

**B9.** (a) New mean = **16**. Deviations: −4, −2, 0, 2, 4 (the same as before), so **σ ≈ 2.83** (unchanged).
(b) New mean = **18**. Deviations: −12, −6, 0, 6, 12 (three times as big). Σ = 144 + 36 + 0 + 36 + 144 = 360; σ² = 72; **σ ≈ 8.49** (= 3 × 2.83).
(c) **Adding** a number to every value adds it to the mean but **doesn't change** the SD: everything moves together, so the distances between values stay the same. **Multiplying** every value by a number multiplies the mean **and** the SD by that number: the values stretch apart.

**B10.** (a) x̄ = 2000 ÷ 4 = **500 g**. Deviations: −2, 2, 1, −1. Σ(x − x̄)² = 4 + 4 + 1 + 1 = 10.
**σ** = √(10 ÷ 4) = √2.5 ≈ **1.58 g**. **s** = √(10 ÷ 3) ≈ **1.83 g**.
(b) **s**: the 4 packets are a sample, and the factory wants to know about **all** its packets.

### Section C

**C11.**
```
Σfx² = 15 × 1 + 8 × 4 + 2 × 9 = 15 + 32 + 18 = 65
σ² = 65 ÷ 25 − 1.48² = 2.6 − 2.1904 = 0.4096      σ = 0.64 lambs
```

**C12.** Σfx = 0 + 10 + 14 = 24, **x̄ = 1.2 eggs**. Σfx² = 0 + 10 + 28 = 38.
σ² = 38 ÷ 20 − 1.2² = 1.9 − 1.44 = 0.46. **σ ≈ 0.68 eggs**.

**C13.**
```
Σfx² = 4(1521) + 7(1600) + 12(1681) + 9(1764) + 3(1849)
     = 6084 + 11200 + 20172 + 15876 + 5547 = 58879
σ² = 58879 ÷ 35 − 41² = 1682.257... − 1681 = 1.257...      σ ≈ 1.12 sizes
```

**C14.** (a) 70 ± 2 × 5: between **60 and 80**.
(b) **Yes**: 82 is outside 60 to 80, more than 2 SDs above the mean. Very few students score that high.
(c) **No**: 66 is inside 60 to 80, less than 1 SD below the mean. It's a bit below average, but quite ordinary.

**C15.**
```
Σfx² = 2(14.5²) + 6(24.5²) + 12(34.5²) + 10(44.5²)
     = 2(210.25) + 6(600.25) + 12(1190.25) + 10(1980.25)
     = 420.5 + 3601.5 + 14283 + 19802.5 = 38107.5
σ² = 38107.5 ÷ 30 − 34.5² = 1270.25 − 1190.25 = 80      σ = √80 ≈ 8.94 marks
```
(b) 9.09 − 8.94 = 0.15: the estimate is very close (within about 2%).

### Section D

**D16.** (a) **Median and IQR**: the landlord is an outlier. (b) **Mean and SD**: heights of adults are roughly symmetric, no big outliers. (c) **Median and IQR**: skewed right with outliers (the 3-hour waits).

**D17.** (a) Without (n = 9): Q1 = 29, Q3 = 39, **IQR = 10**. With (n = 10): Q1 = 30, Q3 = 40, **IQR = 10**.
(b) The **SD** was fooled (6 → 260). The **IQR** wasn't (10 → 10).

**D18.** (a) Both means: 900 ÷ 6 = **Rs 150**.
```
Shop A: deviations 0, 2, −2, 0, 1, −1;  Σ = 0 + 4 + 4 + 0 + 1 + 1 = 10;  σ = √(10/6) ≈ Rs 1.29
Shop B: deviations −10, 10, −5, 5, −15, 15;  Σ = 100 + 100 + 25 + 25 + 225 + 225 = 700;  σ = √(700/6) ≈ Rs 10.80
```
(b) **Shop A**: its price hardly changes (SD about Rs 1), so Bibi can plan her budget. Shop B's price jumps around by about Rs 11 a week, sometimes up to Rs 165.

**D19.** (a) Both classes: every value equals the mean, so **σ = 0** for each.
(b) Mean = (10 × 60 + 10 × 80) ÷ 20 = 1400 ÷ 20 = **70**. Every student is exactly 10 from 70, so every (x − x̄)² = 100; σ² = 2000 ÷ 20 = 100; **σ = 10**.
(c) "Each class is a tight lump with no spread, but the two lumps are 20 marks apart. Measured from the combined mean of 70, every student is 10 marks away: all the spread comes from the **difference between the groups**."

**D20.** (a)
```
Asad:  Σ = 42, mean 7.  Deviations −1, 0, 1, 0, −1, 1;  Σ(x − x̄)² = 4;  σ = √(4/6) ≈ 0.82 runs
Bilal: Σ = 42, mean 7.  Deviations −6, −5, 8, −4, 7, 0;  Σ(x − x̄)² = 36 + 25 + 64 + 16 + 49 + 0 = 190
       σ = √(190/6) ≈ 5.63 runs
```
(b) To stop 10 runs, the bowler must give away 9 or fewer. **Asad: 6 of 6** overs. **Bilal: 4 of 6** (the 15 and 14 would lose). Choose **Asad**.
(c) To stop 4 runs, the bowler must give away 3 or fewer. **Asad: 0 of 6** (his best is 6). **Bilal: 3 of 6** (1, 2, 3). Choose **Bilal**.
(d) "The SD tells the captain how predictable each bowler is: Asad almost always gives away about 7, Bilal could give away almost anything. When you only need an ordinary over, pick the reliable bowler; when you need an extraordinary one, only the risky bowler can give it to you."

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(a)** | 12 − 3 = 9 |
| 2 | **(b)** | definition |
| 3 | **(c)** | the IQR ignores the top and bottom quarters |
| 4 | **(d)** | no spread |
| 5 | **(b)** | the mean is the balance point |
| 6 | **(c)** | a shift doesn't change the spread |
| 7 | **(a)** | long tail to the right |
| 8 | **(b)** | 50 ± 2 × 4 |

### Part B (2 marks each)

**B1.**
```
Sorted: 5 8 9 12 14 | 15 18 21 25 30      (n = 10)
Median = (14 + 15) ÷ 2 = 14.5
Q1 = median of 5 8 9 12 14 = 9.   Q3 = median of 15 18 21 25 30 = 21
Five-number summary: 5, 9, 14.5, 21, 30          (1 mark)
IQR = 21 − 9 = 12                                 (1 mark)
```

**B2.**
```
x̄ = 25 ÷ 5 = 5
x − x̄:     −4  −1   0   1   4
(x − x̄)²:  16   1   0   1  16      Σ = 34
σ² = 34 ÷ 5 = 6.8          (1 mark)
σ = √6.8 ≈ 2.61            (1 mark)
```

**B3.**
```
x   f   fx   fx²
1   2    2    2
2   3    6   12
3   4   12   36
4   1    4   16
   10   24   66
x̄ = 24 ÷ 10 = 2.4                                   (1 mark)
σ² = 66 ÷ 10 − 2.4² = 6.6 − 5.76 = 0.84   σ ≈ 0.92   (1 mark)
```

**B4.**
```
x̄ = 5.00 ÷ 5 = 1.00 kg
Deviations: 0.02, −0.02, 0, 0.01, −0.01
Σ(x − x̄)² = 0.0004 + 0.0004 + 0 + 0.0001 + 0.0001 = 0.001
s = √(0.001 ÷ 4) = √0.00025 ≈ 0.016 kg        (1 mark; 0 if divided by 5)
```
s is right because the 5 bags are a **sample**, used to learn about all the shop's bags. (1 mark)

**B5.** (a) Mean **65**, SD **8** (a shift doesn't change the spread). (1 mark)
(b) Mean **120**, SD **16** (a stretch multiplies both). (1 mark)

### Part C (6 marks)

**(a)**
```
Seed A: 28 30 31 | 32 | 33 34 36      Q1 = 30, median = 32, Q3 = 34
        Five-number summary: 28, 30, 32, 34, 36.   IQR = 4
Seed B: 18 24 30 | 33 | 36 40 43      Q1 = 24, median = 33, Q3 = 40
        Five-number summary: 18, 24, 33, 40, 43.   IQR = 16
                                                    (1 mark each)
```

**(b)** Both box plots on one scale (about 15 to 45 cm), labelled "Height (cm)", with a title and a label for each seed. Seed A's box is short (30 to 34); Seed B's is long (24 to 40). (1 mark)

**(c)**
```
Seed A: Σx = 224, x̄ = 32.  Deviations −4, −2, −1, 0, 1, 2, 4
        Σ(x − x̄)² = 16 + 4 + 1 + 0 + 1 + 4 + 16 = 42
        σ = √(42 ÷ 7) = √6 ≈ 2.45 cm                     (1 mark)
Seed B: Σx = 224, x̄ = 32.  Deviations −14, −8, −2, 1, 4, 8, 11
        Σ(x − x̄)² = 196 + 64 + 4 + 1 + 16 + 64 + 121 = 466
        σ = √(466 ÷ 7) ≈ 8.16 cm                          (1 mark)
```

**(d)** **Seed A**. Both seeds grow plants of the same mean height (32 cm), but Seed A's plants are much more alike (SD 2.45 cm against 8.16 cm), so they'll be ready for harvest at about the same time. (1 mark)
