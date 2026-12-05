# Calculus Week 15: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. For series, check r before using a/(1 − r). For vectors, check the **quarter** of every angle. For partial derivatives, check that the power came down.

**Calculator: degree mode for angles.**

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
4. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.**
```
(a) aₙ = 3n − 1:            2, 5, 8, 11, 14
(b) aₙ = 5 × 2ⁿ⁻¹:          5, 10, 20, 40, 80
(c) a₁ = 10, subtract 3:    10, 7, 4, 1, −2
(d) a₁ = 81, divide by 3:   81, 27, 9, 3, 1
```

**2.**
```
(a) (50/2)(1 + 50) = 25 × 51 = 1275
(b) a = 5, d = 3, n = 20. Last term = 5 + 19 × 3 = 62.
    S = (20/2)(5 + 62) = 10 × 67 = 670
(c) 2, 4, ..., 200 has 100 terms. S = (100/2)(2 + 200) = 50 × 202 = 10 100
```

**3.**
```
(a) a = 3, r = 2, n = 8. S = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765
(b) a = 1, r = 1/3, n = 6. S = (1 − (1/3)⁶)/(1 − 1/3) = (1 − 1/729) × 3/2
      = (728/729) × (3/2) = 364/243 ≈ 1.498
```

**4.**
```
(a) a = 8, r = 1/2.     S∞ = 8/(1 − 1/2) = 16
(b) a = 1, r = −1/2.    S∞ = 1/(1 + 1/2) = 2/3
(c) r = 1.1 > 1.        No sum: it diverges.
(d) a = 0.5, r = 0.1.   S∞ = 0.5/0.9 = 5/9
```

**5.**
```
0.777... = 0.7 + 0.07 + 0.007 + ...   a = 0.7, r = 0.1
S∞ = 0.7/(1 − 0.1) = 0.7/0.9 = 7/9
```

**6.**
```
Down 3 m. First bounce: (2/3) × 3 = 2 m up and 2 m down.
Bounces: 2 + 4/3 + 8/9 + ...   a = 2, r = 2/3,  S∞ = 2/(1 − 2/3) = 6
Total = 3 + 2 × 6 = 15 m
```

**7.**
```
75% leaves, so 25% stays: r = 0.25.
Just after a dose: 200 + 200(0.25) + 200(0.25)² + ... = 200/(1 − 0.25) = 200/0.75 ≈ 266.7 mg
```

---

## Day 2: Revision questions

**1.**
```
(a) |⟨5, 12⟩| = √(25 + 144) = √169 = 13.  First quarter: θ = tan⁻¹(12/5) = 67.38°
(b) |⟨−3, 3⟩| = √18 = 4.243.  Second quarter (left and up): θ = 180° − 45° = 135°
(c) |⟨0, −7⟩| = 7.  Straight down: θ = 270°
```

**2.**
```
⟨20 cos 60°, 20 sin 60°⟩ = ⟨20 × 0.5, 20 × 0.8660⟩ = ⟨10, 17.32⟩   (exactly ⟨10, 10√3⟩)
```

**3.**
```
(a) a + b = ⟨2 − 3, −1 + 4⟩ = ⟨−1, 3⟩
(b) 3a − b = ⟨6, −3⟩ − ⟨−3, 4⟩ = ⟨9, −7⟩
(c) |a + b| = √(1 + 9) = √10 ≈ 3.162
(d) |b| = √(9 + 16) = 5.  Unit vector: ⟨−3, 4⟩/5 = ⟨−0.6, 0.8⟩
```

**4.**
```
x = east, y = north:  ⟨3, 0⟩ + ⟨0, 5⟩ + ⟨−7, 0⟩ = ⟨−4, 5⟩
Distance: √(16 + 25) = √41 ≈ 6.40 km
Direction: left and up, second quarter. tan⁻¹(5/4) = 51.34°, so θ = 180° − 51.34° = 128.66°
from east. (That's 38.66° west of north.)
```

**5.**
```
a · b = 1×3 + 2×1 = 5.   |a| = √5,  |b| = √10,  |a||b| = √50
cos θ = 5/√50 = 0.7071,  θ = 45°
```

**6.**
```
⟨k, 3⟩ · ⟨2, −4⟩ = 2k − 12 = 0  →  k = 6
```

**7.**
```
Velocity = ⟨3, 4⟩ (x downstream, y across).
Time: 80 ÷ 4 = 20 s.   Drift: 3 × 20 = 60 m.   Real speed: √(9 + 16) = 5 m/s
```

**8.**
```
|⟨2, 3, 6⟩| = √(4 + 9 + 36) = √49 = 7
⟨1, 0, 0⟩ · ⟨1, 1, 1⟩ = 1.   Lengths 1 and √3.
cos θ = 1/√3 = 0.5774,  θ = 54.74°
```

---

## Day 4: Practice problems

### Section A

**A1.**
```
(a) Differences 4, 4, 4: arithmetic, d = 4. Next: 23, 27
(b) Ratios 2, 2, 2: geometric, r = 2. Next: 48, 96
(c) Ratios 1/4: geometric, r = 1/4. Next: 1/4, 1/16
(d) Differences 3, 5, 7 (not the same); ratios 4, 2.25 (not the same): neither.
    They are the square numbers 1², 2², 3², 4². Next: 25, 36
```

**A2.**
```
(a) (200/2)(1 + 200) = 100 × 201 = 20 100
(b) 1 = 2×1 − 1 and 99 = 2×50 − 1, so 50 terms.  (50/2)(1 + 99) = 25 × 100 = 2500
```
2500 = 50². The sum of the first n odd numbers is always n²: 1, 4, 9, 16, ... (the squares from A1(d)!).

**A3.**
```
a = 5, r = 2, n = 10.  S₁₀ = 5(2¹⁰ − 1)/(2 − 1) = 5 × 1023 = 5115
```

**A4.**
```
a + 2d = 14
a + 9d = 42
Subtract: 7d = 28, d = 4.  Then a = 14 − 8 = 6.
S₂₀ = (20/2)[2 × 6 + 19 × 4] = 10 × (12 + 76) = 880
```

**A5.**
```
(a) Sₙ = (n/2)[2 × 10 + (n − 1) × 5] = (n/2)(5n + 15) = (5n² + 15n)/2
(b) (5n² + 15n)/2 = 3000  →  5n² + 15n − 6000 = 0  →  n² + 3n − 1200 = 0
    n = (−3 + √(9 + 4800))/2 = (−3 + 69.35)/2 = 33.17
    Round UP: 34 weeks.  Check: S₃₃ = (33/2)(180) = 2970 (not enough),
    S₃₄ = 17 × 185 = 3145 ✓
(c) Sₙ = (n/2)[40 + 5(n − 1)] = (n/2)(5n + 35)
    5n² + 35n = 6000  →  n² + 7n − 1200 = 0  →  n = (−7 + √4849)/2 = 31.32
    Round UP: 32 weeks.  Check: S₃₁ = (31/2)(190) = 2945, S₃₂ = 16 × 195 = 3120 ✓
```
Both ways, the last week is Rs 175: 10 + 33 × 5 = 175, and 20 + 31 × 5 = 175.

### Section B

**B6.**
```
(a) a = 12, r = 1/2.   S∞ = 12/(1/2) = 24
(b) a = 1, r = −1/3.   S∞ = 1/(1 + 1/3) = 1/(4/3) = 3/4
(c) r = 3/2 = 1.5 > 1. No sum to infinity: it diverges.
```

**B7.**
```
(a) a = 0.4, r = 0.1.    S∞ = 0.4/0.9 = 4/9
(b) a = 0.12, r = 0.01.  S∞ = 0.12/0.99 = 12/99 = 4/33
```

**B8.**
```
Down 5 m. Bounces: 3 + 1.8 + 1.08 + ...  a = 3, r = 0.6.  S∞ = 3/0.4 = 7.5
Each bounce goes up and down: 2 × 7.5 = 15
Total = 5 + 15 = 20 m
```

**B9.**
```
40% stays: r = 0.4.
(a) Just after a dose: 150/(1 − 0.4) = 150/0.6 = 250 mg
(b) Just before a dose: 250 − 150 = 100 mg
Check: 100 + 150 = 250, and 40% of 250 = 100 ✓
```

**B10.**
```
(a) a = 1, r = x. A sum exists when −1 < x < 1, and it is 1/(1 − x).
    1/(1 − x) = 4  →  1 − x = 1/4  →  x = 3/4  (which is between −1 and 1 ✓)
(b) 1/2 + 1/4 + 1/6 + 1/8 + ... = (1/2)(1 + 1/2 + 1/3 + 1/4 + ...)
```
The bracket is the **harmonic series**, which grows past any number (Day 1, Oresme). Half of something that grows without limit also grows without limit. So **no**: it diverges, even though the terms go to 0.

### Section C

**C11.**
```
(a) ⟨3 + 1, −4 + 2⟩ = ⟨4, −2⟩
(b) ⟨6, −8⟩ − ⟨3, 6⟩ = ⟨3, −14⟩
(c) √(9 + 16) = 5
(d) 3 × 1 + (−4) × 2 = 3 − 8 = −5
```

**C12.**
```
Length: √(36 + 64) = √100 = 10
Left and up: second quarter.  tan⁻¹(8/6) = 53.13°,  θ = 180° − 53.13° = 126.87°
```
(The calculator's tan⁻¹(8/−6) = −53.13° points down and to the right: the wrong quarter.)

**C13.**
```
(a) a · b = 8 − 3 = 5.   |a| = √13,  |b| = √17,  |a||b| = √221 = 14.866
    cos θ = 5/14.866 = 0.3363,  θ = 70.35°
(b) ⟨k, 6⟩ · ⟨3, −2⟩ = 3k − 12 = 0  →  k = 4
```

**C14.**
```
Pigeon ⟨0, 12⟩ + wind ⟨5, 0⟩ = ⟨5, 12⟩
Speed: √(25 + 144) = 13 m/s
Direction: tan⁻¹(5/12) = 22.62° east of north
In one minute: 13 × 60 = 780 m
```

**C15.**
```
(a) Velocity ⟨1.5, 2.5⟩ (x downstream, y across).
    Time: 50 ÷ 2.5 = 20 s.   Drift: 1.5 × 20 = 30 m downstream.
(b) Swim ⟨−1.5, b⟩ with length 2.5:  1.5² + b² = 2.5²  →  b² = 6.25 − 2.25 = 4  →  b = 2
    Angle upstream: sin θ = 1.5/2.5 = 0.6,  θ = 36.87° upstream of straight across.
    Time: 50 ÷ 2 = 25 s.
```

### Section D

**D16.**
```
f(1, 2)  = 1 + 3(1)(2) − 4  = 1 + 6 − 4 = 3
f(−2, 1) = 4 + 3(−2)(1) − 1 = 4 − 6 − 1 = −3
f(0, 0)  = 0
```

**D17.**
```
∂f/∂x = 3x² + 4y      (y is a constant: y² → 0)
∂f/∂y = 4x + 2y       (x is a constant: x³ → 0)
At (1, −1):  ∂f/∂x = 3 − 4 = −1,   ∂f/∂y = 4 − 2 = 2
```

**D18.**
```
50 − x² − y² = c  →  x² + y² = 50 − c: circles, centred at (0, 0).
h = 50: x² + y² = 0   just the point (0, 0): the top
h = 41: x² + y² = 9   radius 3
h = 34: x² + y² = 16  radius 4
h = 25: x² + y² = 25  radius 5
```
From the top, the ground drops 9 m in the first 3 m, then 7 m in the next 1 m, then 9 m in the next 1 m. The contours crowd together as you go out: the hill is **steepest furthest from the top**. (The slope at distance r is 2r.)

**D19.**
```
(a) h = 100 − 100/50 − 900/200 = 100 − 2 − 4.5 = 93.5 m
(b) ∂h/∂x = −2x/50 = −x/25 = −10/25 = −0.4
    ∂h/∂y = −2y/200 = −y/100 = −30/100 = −0.3
(c) ∇h = ⟨−0.4, −0.3⟩.  Steepest slope: √(0.16 + 0.09) = √0.25 = 0.5
    Angle: tan⁻¹(0.5) = 26.57°
(d) Perpendicular to ⟨−0.4, −0.3⟩: ⟨0.3, −0.4⟩, or as a unit vector ⟨0.6, −0.8⟩
    Check: (−0.4)(0.6) + (−0.3)(−0.8) = −0.24 + 0.24 = 0 ✓
    (The opposite direction, ⟨−0.6, 0.8⟩, is level too.)
```

**D20.**
```
(a) From (120, 80) to (0, 0): ⟨−120, −80⟩, length √(14 400 + 6400) = √20 800 = 144.22
    u = ⟨−120, −80⟩/144.22 = ⟨−0.832, −0.555⟩      (exactly ⟨−3, −2⟩/√13)
(b) ∇h · u = (−0.6)(−0.832) + (−0.8)(−0.555) = 0.499 + 0.444 = 0.943
    Angle: tan⁻¹(0.943) = 43.3°
(c) 0.943 < 1 (43.3° < 45°). Aiming at the top is NOT the steepest way.
```
The contours are **ellipses**, not circles, so the arrow to the top is not perpendicular to the contour through the house. The steepest way, ∇h = ⟨−0.6, −0.8⟩, crosses the contour at a right angle and turns more to the south, where the hill is steeper. (On a perfectly round hill, the two would be the same.)

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | 5 − 2 = 3 |
| 2 | **(c)** | 6/(1 − ½) = 12 |
| 3 | **(d)** | r = 1.1 > 1 |
| 4 | **(b)** | √(25 + 144) = √169 |
| 5 | **(a)** | ⟨2 + 3, −1 + 12⟩ |
| 6 | **(b)** | 4 − 4 = 0: they're perpendicular |
| 7 | **(a)** | y is a constant: x²y → 2xy, 3y → 0 |
| 8 | **(b)** | x² + y² = 25 − c |

### Part B (2 marks each)

**B1.**
```
a = 4, d = 3, n = 30.  Last term = 4 + 29 × 3 = 91                (1 mark)
S₃₀ = (30/2)(4 + 91) = 15 × 95 = 1425                              (1 mark)
```

**B2.**
```
0.3636... = 0.36 + 0.0036 + ...   a = 0.36, r = 0.01                (1 mark)
S∞ = 0.36/0.99 = 36/99 = 4/11                                       (1 mark)
```

**B3.**
```
Length: √(16 + 9) = 5                                               (1 mark)
Left and down: third quarter. tan⁻¹(3/4) = 36.87°, θ = 180° + 36.87° = 216.87°   (1 mark)
```

**B4.**
```
a · b = 1 + 7 = 8.  |a| = √2, |b| = √50, |a||b| = √100 = 10           (1 mark)
cos θ = 8/10 = 0.8,  θ = 36.87°                                        (1 mark)
```

**B5.**
```
∂f/∂x = 2x + y,   ∂f/∂y = x + 4y                                     (1 mark)
At (1, 2): ∂f/∂x = 4, ∂f/∂y = 1 + 8 = 9.   ∇f = ⟨4, 9⟩                  (1 mark)
```

### Part C (6 marks)

**(a)**
```
h(20, 10) = 40 − 400/100 − 100/25 = 40 − 4 − 4 = 32 m                 (1 mark)
Contour: x²/100 + y²/25 = 8  →  x² + 4y² = 800 (an ellipse)
x-axis: x² = 800, x = ±28.28.   y-axis: 4y² = 800, y = ±14.14          (1 mark)
```

**(b)**
```
∂h/∂x = −2x/100 = −x/50 = −0.4
∂h/∂y = −2y/25 = −20/25 = −0.8      (the 2 comes down: not −y/25!)     (1 mark)
∇h = ⟨−0.4, −0.8⟩.  Steepest slope = √(0.16 + 0.64) = √0.8 = 0.894
Angle: tan⁻¹(0.894) = 41.81°                                           (1 mark)
```

**(c)**
```
West, u = ⟨−1, 0⟩:  ∇h · u = 0.4  (uphill, angle tan⁻¹(0.4) = 21.80°)    (1 mark)
Level: perpendicular to ⟨−0.4, −0.8⟩, e.g. ⟨0.8, −0.4⟩.
Length √0.8 = 0.894, so the unit vector is ⟨0.894, −0.447⟩ (= ⟨2, −1⟩/√5).
Check: (−0.4)(0.894) + (−0.8)(−0.447) = −0.358 + 0.358 = 0 ✓
```
The wall should run along the **contour** (the level direction), so the terrace is flat: rainwater stands and soaks in, instead of running along the terrace and washing the soil away. (1 mark)
