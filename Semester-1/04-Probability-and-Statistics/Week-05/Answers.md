# Statistics Week 5: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Quartiles use our method (medians of the lower and upper halves; leave the median out when n is odd). Fences: Q1 − 1.5 × IQR and Q3 + 1.5 × IQR. Every z-score has a sign, and says which group.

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
Sorted: 12 15 16 18 | 19 | 20 21 23 45      (n = 9)
Q1 = (15 + 16) ÷ 2 = 15.5     Q3 = (21 + 23) ÷ 2 = 22     IQR = 6.5
1.5 × IQR = 9.75
Fences: 15.5 − 9.75 = 5.75  and  22 + 9.75 = 31.75
```
**45 is an outlier** (above 31.75).

**2.**
```
Sorted: 3 22 24 25 25 | 26 27 28 28 30      (n = 10)
Q1 = 24     Q3 = 28     IQR = 4     Fences: 24 − 6 = 18  and  28 + 6 = 34
```
**3 is an outlier**. A mistake: someone typed 3 instead of 23 or 30. Real: a fox got into the henhouse, or most hens were moved that day.

**3.** Box from 15.5 to 22, median line at 19. Left whisker to 12, right whisker to **23** (the biggest value inside the fence), and a point (\*) at 45. Labelled scale, title.

**4.** IQR = 20, 1.5 × IQR = 30. Fences: 40 − 30 = **10** and 60 + 30 = **90**. Outliers: **5, 95 and 105**. (15 and 75 are inside.)

**5.** (a) **Fix or remove**: a newborn lamb can't weigh 38 kg. Probably 3.8; check the book. (b) **Keep**: it's possible and probably real (a very strong student). Use the median and IQR, and mention it. (c) **Fix or remove**: 85 °C is impossible in Buner; probably 35 or 38. Check the record.

**6.** A box plot shows only five numbers: it has no way of showing where the values bunch up between them. Draw a **histogram** or **dot plot** to see the humps.

**7.** "This spring's ewes' weights are roughly **symmetric** (mean 3.60 kg, median 3.6 kg). There are **no outliers**: the fences are 2.4 and 4.8 kg, and all weights are between 2.9 and 4.3 kg. The **mean** weight is **3.60 kg**, with a **standard deviation of 0.38 kg**."

---

## Day 2: Revision questions

**1.**
```
65: z = (65 − 50) ÷ 10 = +1.5
50: z = 0
35: z = (35 − 50) ÷ 10 = −1.5
78: z = (78 − 50) ÷ 10 = +2.8
```
Only **78** is unusual (more than 2 SDs above the mean).

**2.** Physics: (72 − 60) ÷ 8 = **+1.5**. Chemistry: (81 − 75) ÷ 4 = **+1.5**. **Equally good**, compared with her classes (the raw marks were very different, but both were 1.5 SDs above the class mean).

**3.** (a) 170 + 2 × 7 = **184 cm**. (b) 170 − 1.5 × 7 = **159.5 cm**. (c) z = (188 − 170) ÷ 7 ≈ **+2.57**: yes, **unusual** (more than 2 SDs above).

**4.** 30 ÷ 40 × 100 = **75th percentile**.

**5.** 80% means he got 80% of the **marks**. The 80th percentile means he did better than 80% of the **people**. On an easy test, 80% could be a low percentile; on a hard test, it could be the top.

**6.**
```
z: (10 − 20) ÷ 8.16 ≈ −1.22,   (20 − 20) ÷ 8.16 = 0,   (30 − 20) ÷ 8.16 ≈ +1.22
Sum: −1.22 + 0 + 1.22 = 0 ✓
```

**7.** A very large outlier makes the SD very large, so its own z-score (its distance divided by that SD) comes out smaller than you'd expect. It "hides" by inflating the SD. (The landlord at the tea stall only scrapes z ≈ 3.)

---

## Day 3: Data lab

### Task 1

```
Gul:        all: (3.8 − 3.91) ÷ 0.48 ≈ −0.23     ewes: (3.8 − 3.60) ÷ 0.38 ≈ +0.53
Bahar:      all: (3.5 − 3.91) ÷ 0.48 ≈ −0.85     ewes: (3.5 − 3.60) ÷ 0.38 ≈ −0.26
Kala:       all: (4.6 − 3.91) ÷ 0.48 ≈ +1.44     rams: (4.6 − 4.29) ÷ 0.28 ≈ +1.11
Spotty:     all: (4.1 − 3.91) ÷ 0.48 ≈ +0.40     rams: (4.1 − 4.29) ÷ 0.28 ≈ −0.68
Little One: all: (2.9 − 3.91) ÷ 0.48 ≈ −2.10     ewes: (2.9 − 3.60) ÷ 0.38 ≈ −1.84
```

| Lamb | z (all lambs) | z (own sex) | Unusual? |
|---|---|---|---|
| Gul | −0.23 | +0.53 | no |
| Bahar | −0.85 | −0.26 | no |
| Kala | +1.44 | +1.11 | no |
| Spotty | +0.40 | −0.68 | no |
| Little One | **−2.10** | −1.84 | unusual among all lambs; not among ewes |

(b) **Gul** (− to +) and **Spotty** (+ to −). Gul is below the flock's mean but above the ewes' mean (ewes are lighter). Spotty is above the flock's mean but below the rams' mean (rams are heavier).
(c) No. The ewes have a lower mean (3.60) than the whole flock (3.91), so Little One is less far below **them**. Compared with other ewes, he's small but ordinary (z = −1.84).
(d) More remarkable as a **lamb** (+1.44) than as a **ram** (+1.11): part of his weight is just "being a ram".
(e) "Spotty is heavier than the average lamb this spring." (Shahzeb likes this.) "Spotty is lighter than the average ram this spring." (Shahzeb doesn't.)

### Task 2

(a)
```
Sorted: 2.6 2.8 3.0 3.1 3.2 3.3 | 3.5 3.6 3.8 3.9 4.0 8.4
Q1 = (3.0 + 3.1) ÷ 2 = 3.05     Q3 = (3.8 + 3.9) ÷ 2 = 3.85     IQR = 0.8
Fences: 3.05 − 1.2 = 1.85  and  3.85 + 1.2 = 5.05
```
**8.4 is an outlier** (well above 5.05).
(b) z = (8.4 − 3.77) ÷ 1.46 ≈ **+3.17**: yes, very unusual (just past 3).
(c) The 8.4 itself has made the SD much bigger (0.42 → 1.46), so 8.4 is "fewer SDs" from the mean than it would be compared with the real lambs.
(d) The **fences**, because they use the quartiles, which the mistake can hardly move. A big mistake can inflate the SD enough to hide itself from the z-score rule.

### Task 3

(a) Gul (3.8): **7** lambs lighter (2.9 to 3.7). 7 ÷ 20 × 100 = **35th percentile**.
Spotty (4.1): **12** lambs lighter (2.9 to 4.0). 12 ÷ 20 × 100 = **60th percentile**.
(b) "60% big" doesn't mean anything. The 60th percentile means **60% of the lambs are lighter than Spotty**.
(c) 25th percentile = Q1 = **3.55 kg**. 75th percentile = Q3 = **4.25 kg**.

### Task 4 (a model answer)

"The old book's 12 birth weights are roughly **symmetric**: the mean and median are both 3.35 kg. There are **no outliers**: the fences are 2.075 and 4.675 kg, and every lamb is between 2.6 and 4.0 kg. The **mean** weight is **3.35 kg**, and the **standard deviation** is **0.42 kg**, so most lambs weighed between about 2.5 and 4.2 kg."

### Task 5

(a) Gul **+0.53**, Bahar **−0.26**, Little One **−1.84** (no unusual values).
(b) Dividing by 0 is impossible: Python would crash with `ZeroDivisionError`. (And an SD of 0 means every value is the same, so z-scores make no sense.) A negative SD is impossible too.
(c) `count` counts how many values were checked; `unusual` counts how many had |z| > 2.
(d) 0 °C is a real temperature in a Buner winter; the program would stop when you typed a real value. Use something impossible, like **−999**, as the stop value.

---

## Day 4: Practice problems

### Section A

**A1.**
```
Sorted: 3 5 6 7 | 8 | 9 10 12 25      (n = 9)
Q1 = (5 + 6) ÷ 2 = 5.5     Q3 = (10 + 12) ÷ 2 = 11     IQR = 5.5     1.5 × IQR = 8.25
Fences: 5.5 − 8.25 = −2.75  and  11 + 8.25 = 19.25
```
**25 is an outlier.**

**A2.** IQR = 10, 1.5 × IQR = 15. Fences **5** and **45**. Outliers: **3** and **47**. (8 and 42 are inside.)

**A3.** Box 5.5 to 11, median line at 8. Left whisker to 3, right whisker to **12**, a point (\*) at 25. Labelled scale (0 to 30), title.

**A4.** (a) **Fix or remove**: a 3-year-old isn't a first-year university student. Probably 23 or 19; check the form. (b) **Keep**: the palace is real. Use the median price, and mention the palace separately. (c) **Fix or remove**: 0.0 seconds is impossible. Probably the stopwatch wasn't started. Remove it (and say so) if the real time can't be found.

**A5.**
```
Sorted: 4 22 25 26 28 | 29 | 30 31 33 35 60      (n = 11)
Q1 = 25     Q3 = 33     IQR = 8     1.5 × IQR = 12
Fences: 13 and 45
```
**4 and 60 are outliers.** Possible reasons: 4, the shop was closed half the day (a wedding, a power cut); 60, a big order (a school buying printer ink).

### Section B

**B6.**
```
51: (51 − 40) ÷ 5 = +2.2   unusual
32: (32 − 40) ÷ 5 = −1.6   not unusual
40: 0                       exactly average
56: (56 − 40) ÷ 5 = +3.2   very unusual
```

**B7.** 60 + 1.5 × 8 = **72**. 60 − 2 × 8 = **44**. 60 + 0 = **60**.

**B8.** (a) Race: z = (320 − 340) ÷ 15 ≈ **−1.33**. Jump: z = (5.8 − 5.2) ÷ 0.4 = **+1.5**.
(b) In a race, **lower is better**, so −1.33 means 1.33 SDs **faster** than average: a good result. The jump was 1.5 SDs **further** than average: slightly better. **The long jump** was his better performance (1.5 > 1.33).

**B9.** (4 − 8) ÷ 3.27 ≈ **−1.22**; (8 − 8) ÷ 3.27 = **0**; (12 − 8) ÷ 3.27 ≈ **+1.22**. Sum = 0 ✓

**B10.**
```
85 = x̄ + 2.5σ
55 = x̄ − 0.5σ
Subtract: 30 = 3σ, so σ = 10
Then x̄ = 55 + 0.5 × 10 = 60
```
**Mean 60, SD 10.** Check: (85 − 60) ÷ 10 = 2.5 ✓

### Section C

**C11.** 20 ÷ 25 × 100 = **80th percentile**.

**C12.** (a) 18: 8 marks below. 8 ÷ 15 × 100 ≈ **53rd percentile**. (b) 24: 13 below. 13 ÷ 15 × 100 ≈ **87th**. (c) 8: none below: **0th** (the lowest mark).

**C13.** On an easy test, most students scored well. If many scored between 88% and 95%, only a few were below Zarak, so his **percentile rank** is low even though his **percentage** is high. Percent compares you with the full marks; percentile compares you with the other students.

**C14.** (a) Girls aged 10: (145 − 138) ÷ 6 ≈ **+1.17**. Her class: (145 − 141) ÷ 7 ≈ **+0.57**.
(b) **Girls aged 10**: children grow fast, and boys and girls grow differently, so a fair comparison is with children of the **same age and sex**.

**C15.** (a) The 28th mark (27 below it): **47**. (b) z = (47 − 34.67) ÷ 9.09 ≈ **+1.36**.
(c) **Bigger** than 1.28. The long tail of low marks (12, 18, 21) pulls the mean down, so the high marks sit a little further above the mean, in SDs, than they would in symmetric data. It agrees with the shape we found before: **skewed left**.

### Section D

**D16.** "The Khan Coach's journey times are roughly **symmetric** around 3 hours. There are **no outliers** (fences 172 and 188 minutes). The **mean** time is **180 minutes**, with a **standard deviation of about 2.7 minutes**: a very reliable bus."

**D17.** (a) IQR = 5.5, 1.5 × IQR = 8.25. Fences: **11.75** and **33.75**. **165 is an outlier.**
(b) z = (165 − 40) ÷ 47.3 ≈ **+2.64**. Not "very unusual" by the |z| > 3 rule.
(c) The **fences** caught it. The z-score rule failed, because the 165 itself made the mean (40) and the SD (47.3) much bigger, so it hid itself.

**D18.** (a)
```
Lower half: 115 116 118 119 120 121 122 → Q1 = 119
Upper half: 124 125 127 128 130 205 210 → Q3 = 128
IQR = 9, 1.5 × IQR = 13.5. Fences: 105.5 and 141.5
```
**205 and 210 are outliers.**
(b) They're **not mistakes**: Fridays really are busier. Don't remove them. The best thing is to **split the data** into two groups (normal days and Fridays) and describe each separately, as in Week 3.

**D19.** (a) Sana: (42 − 35) ÷ 5 = **+1.4**. Cousin: (45 − 40) ÷ 2 = **+2.5**. Her cousin did better compared with his class.
(b) Different tests and different classes: his class might be weaker, or his test easier for strong students. z-scores compare you with **your own group**, and the two groups might not be alike.

**D20.** (a)
```
Sorted: 2.1 2.8 2.9 2.9 2.9 3.0 3.0 | 3.0 | 3.0 3.0 3.1 3.1 3.1 3.2 3.2      (n = 15)
Q1 = 4th = 2.9     Median = 8th = 3.0     Q3 = 12th = 3.1
IQR = 0.2, 1.5 × IQR = 0.3. Fences: 2.6 and 3.4
```
**2.1 is an outlier.**
(b) z = (2.1 − 2.95) ÷ 0.25 ≈ **−3.4**: very unusual.
(c) z = (2.1 − 3.01) ÷ 0.11 ≈ **−8.3**: extremely unusual compared with the good bricks.
(d) 1 in 15: 5000 ÷ 15 ≈ **333 hollow bricks**, if the sample is typical.
(e) "Don't use the load without checking. Weigh every brick (or a large sample from every part of the pile), and break any brick lighter than 2.6 kg to see if it's hollow. Take the hollow bricks back to the kiln, and ask them to find the cause."

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | 20 + 1.5 × 10 = 35 |
| 2 | **(a)** | (70 − 60) ÷ 5 |
| 3 | **(c)** | negative = below, in SDs |
| 4 | **(d)** | the fences use the resistant IQR |
| 5 | **(b)** | percentile = percentage of people below |
| 6 | **(a)** | three quarters below |
| 7 | **(c)** | only five numbers |
| 8 | **(d)** | 50 − 2 × 10 |

### Part B (2 marks each)

**B1.**
```
Sorted: 6 14 15 16 | 17 | 18 19 20 32      (n = 9)
Q1 = 14.5, Q3 = 19.5, IQR = 5, 1.5 × IQR = 7.5
Fences: 7 and 27                              (1 mark)
Outliers: 6 and 32                            (1 mark)
```

**B2.** 81: (81 − 72) ÷ 6 = **+1.5** (not unusual). 57: (57 − 72) ÷ 6 = **−2.5**: **unusual**. (1 mark each)

**B3.** Maths: (30 − 24) ÷ 4 = **+1.5**. Physics: (60 − 50) ÷ 5 = **+2.0**. **Physics** was his better result, compared with his class (even though 60% is a lower percentage than 75%). (1 mark working, 1 mark answer)

**B4.** 15: 10 marks below it (5 to 14). 10 ÷ 20 × 100 = **50th percentile**. 20: 17 marks below it. 17 ÷ 20 × 100 = **85th percentile**. (1 mark each)

**B5.** z = 2: 165 + 2 × 6 = **177 cm**. z = −1.5: 165 − 1.5 × 6 = **156 cm**. (1 mark each)

### Part C (6 marks)

**(a)**
```
Sorted: 5 8 10 10 12 15 | 15 | 18 20 22 25 30 60      (n = 13)
Q1 = (10 + 10) ÷ 2 = 10     Median = 15     Q3 = (22 + 25) ÷ 2 = 23.5
Five-number summary: 5, 10, 15, 23.5, 60
IQR = 13.5, 1.5 × IQR = 20.25. Fences: −10.25 and 43.75     (1 mark)
60 is an outlier.                                            (1 mark)
```

**(b)** Box from 10 to 23.5, median line at 15. Left whisker to 5, right whisker to **30**, and a point (\*) at 60. Scale 0 to 60 minutes, labelled "Walking time (minutes)", with a title. (1 mark)

**(c)** z = (60 − 19.2) ÷ 13.6 ≈ **+3.0**. Right on the border: not clearly "beyond 3". The z-score rule hardly catches it, because Palwasha's 60 has pushed up the mean and the SD; the fences catch it easily. (1 mark)

**(d)** **Not a mistake**: Palwasha really walks an hour. Laila should **keep** it, describe it separately, and ask **why**: Palwasha lives on the far side of the hill, and may need help (a school van, or a closer route). The outlier is the most important number in the survey. (1 mark)

**(e)** **Median and IQR** (there's an outlier). "A typical child in Class 2 walks about **15 minutes** to school (the median), and the middle half walk between 10 and 23.5 minutes (IQR 13.5 minutes); one child, Palwasha, walks an hour." (1 mark)
