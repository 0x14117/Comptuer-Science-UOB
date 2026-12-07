# Statistics Week 15: Answers (with full working)

**Read this only after you've tried the questions.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

Every slope and intercept needs a sentence **with units**. Every prediction needs "interpolation" or "extrapolation". Every causal claim needs a lurking variable checked.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 3: Data lab](#day-3-data-lab)
4. [Day 4: Practice problems](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** The dots go **down** from left to right, close to a straight line. Four words: **negative, strong, linear, no outliers**. "Older ewes give less milk."

**2.**
```
Sxx = Σx² − (Σx)² ÷ n = 138 − 24² ÷ 5 = 138 − 115.2 = 22.8
Syy = Σy² − (Σy)² ÷ n = 9.78 − 6.8² ÷ 5 = 9.78 − 9.248 = 0.532
Sxy = Σxy − Σx Σy ÷ n = 29.2 − 24 × 6.8 ÷ 5 = 29.2 − 32.64 = −3.44

r = Sxy ÷ √(Sxx × Syy) = −3.44 ÷ √(22.8 × 0.532) = −3.44 ÷ √12.13 = −3.44 ÷ 3.483 = −0.988
```
"A very strong negative correlation: older ewes give less milk."

**3.** r = 0.95 → (d) strong positive. r = −0.3 → (c) weak negative. r = 0.02 → (b) no linear correlation. r = −0.9 → (a) strong negative.

**4.** Correlation is not causation. A likely **lurking variable** is the family's **money** or the **parents' education**: families with more money (or educated parents) buy more books **and** can pay for tuition, better schools, food and time to study. The books may help a little, but buying books alone won't make children cleverer.

**5.** Milk **rises** for the first weeks after lambing, then **falls**: the scatter diagram is a **hill**, a curve. r only measures **straight-line** patterns. A hill has a strong pattern, but no single straight line fits it, so r can be close to 0.

**6.** No. Both depend on the **size of the village** (its population). Bigger villages have more mosques **and** more shops. The population is the lurking variable.

**7.**
```
r = Sxy ÷ √(Sxx × Syy) = −54 ÷ √(40 × 90) = −54 ÷ √3600 = −54 ÷ 60 = −0.9
```
"A strong negative correlation."

---

## Day 2: Revision questions

**1.**
```
x̄ = 50 ÷ 5 = 10        ȳ = 30 ÷ 5 = 6
b = Sxy ÷ Sxx = 45 ÷ 250 = 0.18
a = ȳ − b x̄ = 6 − 0.18 × 10 = 6 − 1.8 = 4.2

ŷ = 4.2 + 0.18x
```

**2.** **Slope:** "For each extra **day** of age, a lamb is about **0.18 kg** (180 g) heavier, on average."
**Intercept:** "A lamb aged **0 days** (just born) would be predicted to weigh about **4.2 kg**." (Only sensible if the data includes very young lambs; otherwise it's an extrapolation.)

**3.** (a) ŷ = 180 − 15 × 4 = 180 − 60 = **120 thousand rupees** (Rs 120 000). Interpolation: 4 is between 1 and 8.
(b) "For each extra **year** of age, a motorbike's price falls by about **15 thousand rupees**, on average."
(c) 15 years is far outside the data (1 to 8 years): **extrapolation**. The line gives 180 − 225 = −45 thousand rupees: a negative price, which is impossible. Old bikes keep some value (for parts, at least).

**4.** ŷ = 32.4 + 1.93 × 5 = 32.4 + 9.65 = 42.05, about **42**. Residual = y − ŷ = 46 − 42 = **+4**. Positive: they did **better** than the line predicted, by about 4 marks.

**5.** r² = (−0.6)² = **0.36**. "About **36%** of the variation in y is explained by the straight-line relationship with x. The other 64% comes from other things." (The negative sign disappears when you square it.)

**6.** Two things. First, r² says how much of the **variation** in marks goes with hours, not how much of each mark is "caused". Second, correlation is **not causation**: students who study more may also be more organised, sleep better, or care more, and those things also raise marks. r² = 0.88 means: "88% of the variation in marks is explained by the straight-line relationship with hours."

**7.** The line passes through (x̄, ȳ). So ȳ = 4 + 2 × 10 = **24**.

---

## Day 3: Data lab

### Task 1

(a) 1994: 25 ÷ 12 = 2.083 → **2.1**. 2006: 50 ÷ 14 = 3.571 → **3.6**. 2022: 150 ÷ 18 = 8.333 → **8.3**.

(d) **Positive, strong, linear**, with no real outliers. (1998 is a little low, but not far from the others.)

(e) 1998 has x = 0 and y = 3.31: the **lightest** lambs of all, lower than 1986 and 1990, which also had no feed. It's **below** where you'd expect. Baba's explanation: the **dry year**, with no rain in spring, so the grass was poor and the ewes had less to eat.

### Task 2

(a)
```
Sxx = 251.86 − 40.4² ÷ 11 = 251.86 − 148.378 = 103.482
Syy = 141.2781 − 39.37² ÷ 11 = 141.2781 − 140.9088 = 0.3693
Sxy = 150.622 − 40.4 × 39.37 ÷ 11 = 150.622 − 144.595 = 6.0267
```
(b)
```
r = 6.0267 ÷ √(103.482 × 0.3693) = 6.0267 ÷ √38.216 = 6.0267 ÷ 6.182 = 0.975
```
"A very strong positive correlation between feed per ewe and lamb weight."

(c)
```
x̄ = 40.4 ÷ 11 = 3.673        ȳ = 39.37 ÷ 11 = 3.579
b = 6.0267 ÷ 103.482 = 0.0582
a = 3.579 − 0.0582 × 3.673 = 3.579 − 0.214 = 3.365

ŷ = 3.365 + 0.0582x
```
(d) "For each extra **kg of feed per ewe**, the mean lamb weight goes up by about **0.058 kg**, on average." In grams: 0.0582 × 1000 = **about 58 g** of lamb for each kg of feed.

(e) "In a year with **no** bought feed, the line predicts a mean lamb weight of about **3.37 kg**." This **does** make sense: three years in the data (1986, 1990, 1998) had x = 0, so it's inside the data.

(f) r² = 0.975² = **0.95**. "About 95% of the variation in mean lamb weight, from year to year, is explained by the straight-line relationship with feed." (It doesn't say feed **causes** it: see Task 4.)

(g) x = 0: ŷ = 3.365. x = 8: ŷ = 3.365 + 0.466 = 3.831. Plot (0, 3.365) and (8, 3.831). The line passes through (3.67, 3.58).

### Task 3

(a) **1998:** ŷ = 3.365 + 0.0582 × 0 = 3.365. Residual = 3.31 − 3.365 = **−0.055 kg**.
**2026:** ŷ = 3.365 + 0.0582 × 8.3 = 3.365 + 0.483 = 3.848. Residual = 3.91 − 3.848 = **+0.06 kg**.

(b) **2026** is a tiny bit further from the line (0.06 against 0.055). **1998** is below the line (negative residual): the lambs were lighter than the feed predicts. The dry year explains it: less grass in spring.

(c) 100 ÷ 18 = 5.56 → **5.6 kg** per ewe. ŷ = 3.365 + 0.0582 × 5.6 = 3.365 + 0.326 = **3.69 kg**. **Interpolation** (5.6 is between 0 and 8.3), so it's fairly reliable, if the feed really is the cause.

(d) 200 ÷ 18 = 11.1 kg per ewe. ŷ = 3.365 + 0.0582 × 11.1 = 3.365 + 0.646 = **4.01 kg**. **Extrapolation**: the most feed in the books was 8.3 kg. "Bibi, the line says about 4 kg, but it has never seen ewes eat that much. The lambs might keep getting heavier, or it might level off, or very big lambs might make birth harder, so I don't trust that number."

### Task 4

(a) Feed went up over the years, but so did **other things**: the **vet's medicine** from 2005, the **new ram** from 2009, the **number of ewes**, and Baba's **experience**. All of them grow with the year (years and lambs: r = 0.908; years and feed: r = 0.917). So the year is a lurking variable: any of these could explain why later years have both more feed and heavier lambs.

(b) **Neither.** The ram arrived in 2009, and the feed was also higher after that, so the two are **mixed up** (confounded) in the records. The eleven years can't separate them completely. (Task 5(d) gives a clue: the feed pattern is there **before** the ram too. But that still can't rule out the vet or Baba's care.)

(c) For example:
1. Write the 18 ewes' names on 18 slips, fold them the same way, and put them in **the cup**. Draw 9: they're group A (extra feed). The other 9 are group B (usual feed). The cup decides, not Baba, so the groups are alike in everything else **on average** (age, size, health), even things nobody thought of. If Baba chose, he might give extra feed to his favourite or strongest ewes.
2. Group A gets the usual feed **plus** extra (for example, half as much again). Group B gets the usual feed.
3. Everything else is the **same** for both groups: the same field, the same hay, the same ram, the same vet, the same water, the same shepherd. Then the only difference is the feed.
4. In the spring, weigh every lamb on the **same scale** (Chacha's digital scale), soon after birth.
5. Compare the mean lamb weights with a **two-sample test** (Week 14): H₀: μ_A = μ_B, H₁: μ_A > μ_B.

(d) In the records, many things changed at once, so we can't tell which one made the difference. In an experiment, we change **only** the feed, and the cup makes the groups alike in everything else, so a difference can be put down to the feed.

### Task 5

(b) r = 0.908, b2 = 0.0132: "Each year, the mean lamb weight went up by about 0.013 kg (13 g), on average": about half a kilo in forty years, as in Week 14.
(c) r = 0.917. It worries us because feed went up **with the years**, and so did everything else. That's the confounding.
(d) Before the ram: b = 0.060, a = 3.36. After: b = 0.055, a = 3.39. More feed goes with heavier lambs **in both groups**, with almost the same slope, so the ram can't be the whole story. At the same feed, the "after" lambs are about 0.03 kg (30 g) heavier: maybe the ram helped a little (or the vet, or Baba's care: they all came at about the same time).
(e) `predict(10)` gets a warning (10 > 8.3, outside the data). `predict(0)` doesn't: 0 is the smallest feed in the list, so it's inside.

---

## Day 4: Practice problems

### Section A

**A1.** (a) **Strongly negative** (older phones are cheaper). (b) **Strongly positive** (older children are taller **and** have bigger feet). (c) **Close to 0** (roll numbers are just names). (d) **Weak negative**, probably (more TV may mean less study, but many other things matter).

**A2.** (a) x = feed, y = lamb weight (feed comes first, and may affect the lambs). (b) x = rainfall, y = harvest. (c) x = stops, y = time (the stops add to the time). (d) x = age, y = milk.

**A3.** (a) r = 80 ÷ √(50 × 200) = 80 ÷ √10 000 = 80 ÷ 100 = **0.8**: a strong positive correlation.
(b) r = −5.4 ÷ √(12 × 3) = −5.4 ÷ √36 = −5.4 ÷ 6 = **−0.9**: a strong negative correlation.

**A4.** (a) **Positive, strong, linear, no outliers.** Heavier ewes have heavier lambs.
(b)
```
Sxx = 12 858 − 276² ÷ 6 = 12 858 − 12 696 = 162
Syy = 85.15 − 22.5² ÷ 6 = 85.15 − 84.375 = 0.775
Sxy = 1046.1 − 276 × 22.5 ÷ 6 = 1046.1 − 1035 = 11.1
```
(c) r = 11.1 ÷ √(162 × 0.775) = 11.1 ÷ √125.55 = 11.1 ÷ 11.205 = **0.991**: a very strong positive correlation.

**A5.** (a) Correlation is not causation: feet don't read. (b) **Age** (or class): older children have bigger feet **and** read better. (c) **Smaller**, probably close to 0. Inside one class, the children are all about the same age, so the lurking variable is held still, and there's no reason for feet and reading to go together.

### Section B

**B6.** b = 100 ÷ 40 = 2.5. a = 20 − 2.5 × 4 = 20 − 10 = 10. **ŷ = 10 + 2.5x**.

**B7.** (a) b = 11.1 ÷ 162 = 0.0685. a = 3.75 − 0.0685 × 46 = 3.75 − 3.152 = 0.598. **ŷ = 0.598 + 0.0685x**.
(b) "For each extra **kg** of ewe, her lamb is about **0.069 kg** heavier, on average": about **69 g of lamb per kg of ewe**.
(c) ŷ = 0.598 + 0.0685 × 48 = 0.598 + 3.288 = **3.89 kg**. **Interpolation** (48 is between 38 and 54).

**B8.** (a)
```
Sxx = 101 − 25² ÷ 8 = 101 − 78.125 = 22.875
Syy = 6471 − 213² ÷ 8 = 6471 − 5671.125 = 799.875
Sxy = 531 − 25 × 213 ÷ 8 = 531 − 665.625 = −134.625
r = −134.625 ÷ √(22.875 × 799.875) = −134.625 ÷ √18 297 = −134.625 ÷ 135.27 = −0.995
```
(b) x̄ = 3.125, ȳ = 26.625. b = −134.625 ÷ 22.875 = −5.885. a = 26.625 − (−5.885) × 3.125 = 26.625 + 18.391 = 45.02. **ŷ = 45.02 − 5.885x**: the same as Faheem's computer.
(c) "For each extra **year** of age, the price Chacha pays falls by about **5.9 thousand rupees** (about Rs 5900), on average." (Not 5.9 rupees! This is where Zarak lost half a mark.)

**B9.** (a) 1-year-old: ŷ = 45.02 − 5.885 = 39.135. Residual = 41 − 39.135 = **+1.87** thousand rupees.
3-year-old: ŷ = 45.02 − 17.655 = 27.365. Residual = 26 − 27.365 = **−1.37** thousand rupees.
(b) The **1-year-old**: its residual is positive, so Chacha paid that customer about Rs 1870 **more** than the line. The 3-year-old's customer got about Rs 1370 **less** than the line.

**B10.** (a) 27 = 12 + 3x̄, so 3x̄ = 15, and **x̄ = 5**.
(b) 30 = a − 1.5 × 8 = a − 12, so a = **42**. **ŷ = 42 − 1.5x**.

### Section C

**C11.** (a) 2.5 years: **interpolation**. Trust it (ŷ = 30.3 thousand).
(b) 7 years: **extrapolation**, but only just outside. Trust it a little, with care (ŷ = 3.8 thousand).
(c) 12 years: **extrapolation**, far outside. Don't trust it at all (ŷ = −25.6 thousand!).
(d) 0.25 years: **extrapolation**, just outside (below 1). Use with care: almost-new phones may sell for a different price.

**C12.** (a) r² = 0.49. "About 49% of the variation in y is explained by the straight-line relationship with x."
(b) r = −√0.81 = **−0.9** (negative, because the slope is negative).
(c) r² = 0.995² = **0.99**. "About 99% of the variation in the prices Chacha paid is explained by the age of the phone."

**C13.** The line of **marks on hours** is for predicting **marks** from hours. To predict **hours** from marks, you need a different line (the regression of x on y). Here r = 0.94 is very strong, so the two lines are close together, and his answer isn't far wrong (the other line gives about 6.4 hours). Also, a line gives the **average**: real students are a few marks above or below it (the residuals). And it's correlation, not a promise.

**C14.** (a) −0.3 + 0.1 + 0.3 + 0.2 − 0.1 − 0.2 = **0**.
(b) **Negative** at the start, **positive** in the middle, **negative** at the end. The real points make a **hill** (a curve), and the straight line doesn't fit: it's too high at both ends and too low in the middle. A straight line is the wrong shape.
(c) A hill: milk goes up for the first weeks after lambing, then comes down.

**C15.** (a) ŷ = 45.02 − 5.885 × 12 = 45.02 − 70.62 = **−25.6 thousand rupees**. A negative price is impossible. 12 years is far outside the data (1 to 6): **extrapolation**.
(b) "A **brand-new** phone (0 years) would be predicted to cost about **45 thousand rupees**." x = 0 is just outside the data (1 to 6), so it's a small extrapolation, but it's a sensible number.
(c) "r² = 0.99 says the line fits very well **inside** the data, from 1 to 6 years. It says nothing about 12-year-old phones, which the line has never seen."

### Section D

**D16.** The lurking variable is **population**: districts with more people have more hospitals **and** more deaths (more people means more of everything). Also, very sick people are taken **to** hospitals, so deaths happen there. Hospitals don't cause deaths.

**D17.** (a)
```
Sxx = 55 − 15² ÷ 5 = 55 − 45 = 10
Syy = 63 − 17² ÷ 5 = 63 − 57.8 = 5.2
Sxy = 50 − 15 × 17 ÷ 5 = 50 − 51 = −1
r = −1 ÷ √(10 × 5.2) = −1 ÷ √52 = −1 ÷ 7.211 = −0.14
```
Almost no correlation.
(b)
```
Sxx = 199 − 27² ÷ 6 = 199 − 121.5 = 77.5
Syy = 207 − 29² ÷ 6 = 207 − 140.167 = 66.833
Sxy = 194 − 27 × 29 ÷ 6 = 194 − 130.5 = 63.5
r = 63.5 ÷ √(77.5 × 66.833) = 63.5 ÷ √5179.6 = 63.5 ÷ 71.97 = 0.88
```
(c) One **outlier**, far from the others, turned "no correlation" into a "strong positive correlation". The other five points still show no pattern. **Always draw the scatter diagram first**, and look for outliers.

**D18.** (a)
```
Sxx = 347 − 45² ÷ 7 = 347 − 289.286 = 57.714
Syy = 19 007 − 363² ÷ 7 = 19 007 − 18 824.143 = 182.857
Sxy = 2436 − 45 × 363 ÷ 7 = 2436 − 2333.571 = 102.429
r = 102.429 ÷ √(57.714 × 182.857) = 102.429 ÷ √10 553.4 = 102.429 ÷ 102.73 = 0.997

x̄ = 6.429, ȳ = 51.857
b = 102.429 ÷ 57.714 = 1.775
a = 51.857 − 1.775 × 6.429 = 51.857 − 11.410 = 40.45

ŷ = 40.45 + 1.775x
```
(b) **Slope:** "Each extra **stop** adds about **1.8 minutes** to the trip, on average." **Intercept:** "A trip with **no** stops would take about **40 minutes**": the driving time. (0 stops is outside the data, 2 to 11, but it's a sensible number.)
(c) 7 stops: ŷ = 40.45 + 1.775 × 7 = **52.9 minutes**: interpolation, trust it. 25 stops: ŷ = 40.45 + 44.4 = **84.8 minutes**: extrapolation, don't trust it (a Wagon with 25 stops might also wait longer, or be full, or take another road).

**D19.** (a) r stays **0.975**. The slope becomes 0.0582 × 1000 = **58.2 g per kg** of feed.
(b) **ŷ = 3365 + 58.2x** (y in grams).
(c) r has **no units**: it only measures how closely the dots follow a line, and multiplying every y by 1000 doesn't move the dots relative to each other. b is "y-units per x-unit", so when the y-units become 1000 times smaller (grams), b becomes 1000 times bigger. (a is in y-units too, so it also becomes 1000 times bigger.)

**D20.** (a) H₀: μ_A = μ_B (extra feed makes no difference). H₁: μ_A > μ_B (extra feed makes lambs heavier). One-tailed.
(b)
```
SE = √(0.4² ÷ 9 + 0.4² ÷ 9) = √(0.01778 + 0.01778) = √0.03556 = 0.1886
z = (4.10 − 3.88) ÷ 0.1886 = 0.22 ÷ 0.1886 = 1.17
p = P(Z > 1.17) = 1 − Φ(1.17) = 1 − 0.8790 = 0.121
```
0.121 > 0.05: **do not reject H₀**.
(c) "At the 5% level, there is **not enough evidence** that the extra feed makes the lambs heavier. That doesn't mean the feed does nothing: the extra-feed lambs **were** 0.22 kg heavier, but with only 9 ewes in each group, a difference that size could easily be chance." (Not proven, not innocent: Week 14.)
(d) You need z ≥ 1.645:
```
0.22 ÷ (0.4 × √(2 ÷ n)) ≥ 1.645
√(2 ÷ n) ≤ 0.22 ÷ (1.645 × 0.4) = 0.22 ÷ 0.658 = 0.3343
2 ÷ n ≤ 0.3343² = 0.1118
n ≥ 2 ÷ 0.1118 = 17.9, so n = 18 (round up)
```
**18 ewes in each group**: 36 ewes in all.
(e) For example: (1) run the experiment for **two or three winters**, and put the results together; (2) ask **Gulzar** and other neighbours to join, using the cup in each flock, so there are more ewes; (3) make the difference in feed **bigger**, so the effect (if there is one) is bigger and easier to see (but stay inside sensible amounts).

---

## Day 5: Quiz answers

### Part A (1 each)

1 (a). 2 (b). 3 (b). 4 (b). 5 (b). 6 (a). 7 (b). 8 (c).

### Part B (2 each)

**B1.** r = 27 ÷ √(20 × 45) = 27 ÷ √900 = 27 ÷ 30 = **0.9** (1). "A strong positive correlation." (1)

**B2.** x̄ = 20 ÷ 5 = 4, ȳ = 60 ÷ 5 = 12. b = 25 ÷ 10 = **2.5** (1). a = 12 − 2.5 × 4 = 12 − 10 = **2**. **ŷ = 2 + 2.5x** (1).

**B3.** **Slope:** "For each extra **day** of age, a lamb is about **0.25 kg** (250 g) heavier, on average." (1) **Intercept:** "A lamb at **0 days** (newborn) would be predicted to weigh about **3.8 kg**." (1) (0 days is inside the data, 0 to 30, so this makes sense: it's the birth weight.)

**B4.** ŷ = 3.8 + 0.25 × 10 = 3.8 + 2.5 = 6.3 kg. Residual = 6.0 − 6.3 = **−0.3 kg** (1). "Negative: this lamb is about 0.3 kg **lighter** than the line predicts for a 10-day-old lamb." (1)

**B5.** A likely lurking variable is the family's **money** (income or land) (1). Richer families can afford solar panels, **and** they can also afford books, tuition, better schools and time to study; it's the money, not the panels, that goes with the marks (1). (A good extra point: solar panels might help a little, with light to study by during load-shedding. But only an experiment could tell how much.)

### Part C (6 marks)

(a) (1 mark)
```
Sxx = 598 − 62² ÷ 8 = 598 − 480.5 = 117.5
Syy = 3627 − 161² ÷ 8 = 3627 − 3240.125 = 386.875
Sxy = 1035 − 62 × 161 ÷ 8 = 1035 − 1247.75 = −212.75
r = −212.75 ÷ √(117.5 × 386.875) = −212.75 ÷ √45 458 = −212.75 ÷ 213.21 = −0.998
```
A very strong negative correlation.

(b) (1 mark)
```
x̄ = 62 ÷ 8 = 7.75        ȳ = 161 ÷ 8 = 20.125
b = −212.75 ÷ 117.5 = −1.811
a = 20.125 − (−1.811) × 7.75 = 20.125 + 14.034 = 34.16

ŷ = 34.16 − 1.811x
```

(c) (1 mark) "For each **1 °C warmer**, Haji Rahim sells about **1.8 fewer sacks** of coal a week, on average."

(d) (2 marks: 1 for each, and each needs its comment)
- **6 °C:** ŷ = 34.16 − 1.811 × 6 = 34.16 − 10.87 = **23.3 sacks**. "Interpolation (6 °C is between 2 and 14 °C), so it's fairly reliable."
- **−5 °C:** ŷ = 34.16 − 1.811 × (−5) = 34.16 + 9.06 = **43.2 sacks**. "**Extrapolation**: −5 °C is outside the data (2 to 14 °C), so it's unreliable. Maybe sales keep going up, but maybe snow closes the road, or people bought their coal earlier." (No mark for 43.2 without the word "extrapolation" or a clear comment: this is Zarak's lost mark.)

(e) (1 mark) It's **more reasonable** here, for two reasons: there's a clear **mechanism** (people burn coal to keep warm, so they need more when it's cold), and it's hard to think of a lurking variable that makes weeks both cold **and** good for coal sales. With Baba's feed, many things (the ram, the vet, the years) changed together, so the cause was mixed up. But strictly, these 8 weeks still only show **correlation**: other things also change in cold weeks (holidays, prices, a wedding season), and only an experiment can prove a cause. (Give the mark for a sensible answer that mentions a mechanism or a lurking variable.)
