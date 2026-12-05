# Calculus Week 11: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. A sign table and the second derivative test are both fine for classifying a point, unless the question says which to use.

**Calculator: radian mode.**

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
f'(x) = 2x − 6
f'(x) < 0 when x < 3: decreasing.   f'(x) > 0 when x > 3: increasing.
f(3) = 9 − 18 + 5 = −4.   Minimum point (3, −4).
```

**2.**
```
y' = 3x² − 12 = 3(x − 2)(x + 2) = 0  →  x = −2 or x = 2
y(−2) = −8 + 24 = 16       y(2) = 8 − 24 = −16
```
| x | try −3 | −2 | try 0 | 2 | try 3 |
|---|---|---|---|---|---|
| y' | +15 | 0 | −12 | 0 | +15 |
| | ↗ | → | ↘ | → | ↗ |

Maximum (−2, 16), minimum (2, −16).

**3.**
```
y' = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0  →  x = 1 or x = 3
y(1) = 1 − 6 + 9 + 2 = 6        y(3) = 27 − 54 + 27 + 2 = 2
y'' = 6x − 12
At x = 1: −6 < 0  →  maximum (1, 6)
At x = 3:  6 > 0  →  minimum (3, 2)
```

**4.**
```
y' = 4x³ − 12x² = 4x²(x − 3) = 0  →  x = 0 or x = 3
y(0) = 0        y(3) = 81 − 108 = −27
y'' = 12x² − 24x
At x = 3: 108 − 72 = 36 > 0  →  minimum (3, −27)
At x = 0: y'' = 0  →  don't know. Sign table:
  x = −1: 4(1)(−4) = −16.   x = 1: 4(1)(−2) = −8.
  − then −: down, flat, down. A stationary point of inflection at (0, 0).
```

**5.**
```
f'(x) = 3x² − 6x = 3x(x − 2) = 0  →  x = 0 or x = 2 (both inside)
f(−1) = −1 − 3 = −4       (end)
f(0)  = 0                 (local max)
f(2)  = 8 − 12 = −4       (local min)
f(4)  = 64 − 48 = 16      (end)
```
Biggest **16** (at x = 4). Smallest **−4** (at x = −1 and x = 2).

**6.**
```
Numbers x and 20 − x. Product P = x(20 − x) = 20x − x².
P' = 20 − 2x = 0  →  x = 10.   P'' = −2 < 0: maximum.
P = 10 × 10 = 100
```

**7.**
```
2x + 2y = 100, so y = 50 − x.   A = x(50 − x) = 50x − x²
A' = 50 − 2x = 0  →  x = 25, y = 25.   A'' = −2 < 0: maximum.
A = 625 m²
```
With no river, the best rectangle is a **square**.

---

## Day 2: Revision questions

**1.**
```
y' = 3x² − 12x,   y'' = 6x − 12
y'' < 0 when x < 2: concave down.   y'' > 0 when x > 2: concave up.
Point of inflection: x = 2, y = 8 − 24 = −16. So (2, −16).
```

**2.** y = x³ − 3x + 2.
```
Intercepts: x = 0 → y = 2.
  y = 0: x = 1 is a root, so (x − 1)(x² + x − 2) = (x − 1)(x − 1)(x + 2) = 0
  x = 1 (touches) or x = −2.
Stationary: y' = 3x² − 3 = 3(x − 1)(x + 1) = 0
  x = −1: y = −1 + 3 + 2 = 4.   y'' = 6x = −6: maximum (−1, 4)
  x = 1:  y = 0.                y'' = 6: minimum (1, 0)
Inflection: y'' = 6x = 0 → (0, 2), and 6x changes sign.
Ends: x → ∞, y → ∞.   x → −∞, y → −∞.
```
The curve comes up from the bottom left, crosses at (−2, 0), goes over the hill at (−1, 4), down through (0, 2), touches the axis at the valley (1, 0), and goes up.

**3.** y = 3x⁴ − 4x³.
```
y' = 12x³ − 12x² = 12x²(x − 1) = 0  →  x = 0 or x = 1
x = 1: y = −1.  y'' = 36x² − 24x = 12 > 0: minimum (1, −1)
x = 0: y'' = 0. Sign table: x = −1: 12(1)(−2) = −24.  x = 0.5: 12(0.25)(−0.5) = −1.5.
       − then −: a stationary point of inflection, not a turning point.
Inflection points: y'' = 12x(3x − 2) = 0 → x = 0 and x = 2/3 (both change sign).
       y(2/3) = 3(16/81) − 4(8/27) = 48/81 − 96/81 = −16/27 ≈ −0.593
Intercepts: x³(3x − 4) = 0 → x = 0 and x = 4/3.
Ends: y → ∞ at both ends (the x⁴ wins).
```

**4.** f(x) = x² − 5, f'(x) = 2x.

| x | f(x) | f'(x) | x − f/f' |
|---|---|---|---|
| 2 | −1 | 4 | 2.25 |
| 2.25 | 0.0625 | 4.5 | 2.236111 |
| 2.236111 | 0.000193 | 4.472222 | 2.236068 |

√5 ≈ **2.2361** (4 d.p.).

**5.** f(x) = x³ + x − 1, f'(x) = 3x² + 1.

| x | f(x) | f'(x) | x − f/f' |
|---|---|---|---|
| 1 | 1 | 4 | 0.75 |
| 0.75 | 0.171875 | 2.6875 | 0.686047 |
| 0.686047 | 0.008941 | 2.411979 | 0.682340 |
| 0.682340 | 0.000028 | 2.396762 | 0.682328 |

x ≈ **0.6823**.

**6.** f(x) = cos x − x, f'(x) = −sin x − 1.

| x | f(x) | f'(x) | x − f/f' |
|---|---|---|---|
| 1 | −0.459698 | −1.841471 | 0.750364 |
| 0.750364 | −0.018923 | −1.681905 | 0.739113 |
| 0.739113 | −0.000046 | −1.673633 | 0.739085 |

x ≈ **0.7391**. (If you got something else, check radian mode.)

**7.** f'(0) = 2 × 0 = 0. The tangent at x = 0 is **flat** (y = −2), so it never meets the x-axis. In the formula you'd divide by zero.

---

## Day 4: Practice problems

### Section A

**A1.**
```
f'(x) = 2x − 8
Decreasing for x < 4, increasing for x > 4.
f(4) = 16 − 32 + 3 = −13.   Minimum (4, −13).
```

**A2.**
```
y' = 3x² − 27 = 3(x − 3)(x + 3) = 0  →  x = ±3
y(−3) = −27 + 81 = 54      y(3) = 27 − 81 = −54
Sign table: x = −4: +21.  x = 0: −27.  x = 4: +21.
Maximum (−3, 54), minimum (3, −54).
```

**A3.**
```
y' = 6x² + 6x − 12 = 6(x + 2)(x − 1) = 0  →  x = −2 or x = 1
y(−2) = −16 + 12 + 24 + 5 = 25       y(1) = 2 + 3 − 12 + 5 = −2
y'' = 12x + 6
At x = −2: −18 < 0  →  maximum (−2, 25)
At x = 1:   18 > 0  →  minimum (1, −2)
```

**A4.**
```
y' = 4x³ − 4x = 4x(x − 1)(x + 1) = 0  →  x = −1, 0, 1
y(−1) = 1 − 2 = −1,   y(0) = 0,   y(1) = −1
y'' = 12x² − 4
At x = −1: 8 > 0   →  minimum (−1, −1)
At x = 0:  −4 < 0  →  maximum (0, 0)
At x = 1:  8 > 0   →  minimum (1, −1)
```
A "W" shape.

**A5.**
```
y = x + 4x⁻¹
y' = 1 − 4x⁻² = 1 − 4/x² = 0  →  x² = 4  →  x = 2 or x = −2
y(2) = 2 + 2 = 4         y(−2) = −2 − 2 = −4
y'' = 8x⁻³ = 8/x³
At x = 2:  8/8 = 1 > 0     →  minimum (2, 4)
At x = −2: 8/(−8) = −1 < 0 →  maximum (−2, −4)
```
The maximum (−4) is **lower** than the minimum (4). That's allowed, because they're on **different pieces** of the curve. At x = 0 the curve is broken (4/x is not defined): the left piece is all below the axis, with a hill at −4; the right piece is all above, with a valley at 4. "Maximum" only means the top of **its own** hill, not the highest point of everything. (This is Imran's discovery.)

### Section B

**B6.**
```
f'(x) = 2x − 4 = 0 → x = 2
f(0) = 0,   f(2) = 4 − 8 = −4,   f(5) = 25 − 20 = 5
```
Biggest **5** (at x = 5, an end). Smallest **−4** (at x = 2).

**B7.**
```
f'(x) = 3x² − 12 = 3(x − 2)(x + 2) = 0 → x = ±2
f(−3) = −27 + 36 = 9
f(−2) = −8 + 24 = 16
f(2)  = 8 − 24 = −16
f(5)  = 125 − 60 = 65
```
Biggest **65** (at x = 5, an end). Smallest **−16** (at x = 2).

**B8.**
```
S = x + 64/x,  x > 0
S' = 1 − 64/x² = 0  →  x² = 64  →  x = 8  (x > 0)
S'' = 128/x³ > 0: minimum.
The other number is 64/8 = 8. S = 16.
```

**B9.**
```
Volume: x²h = 4  →  h = 4/x²
Metal: base x², four sides each x × h:
S = x² + 4xh = x² + 4x(4/x²) = x² + 16/x   ✓
S' = 2x − 16/x² = 0
2x = 16/x²
x³ = 8  →  x = 2 m
h = 4/4 = 1 m
S'' = 2 + 32/x³ = 2 + 4 = 6 > 0: minimum.
S = 4 + 8 = 12 m²
```
A base **2 m by 2 m**, **1 m** high, using **12 m²** of metal. (With no top, the best tank is half as high as it is wide.)

**B10.**
```
Top corners at (−x, 12 − x²) and (x, 12 − x²). Width 2x, height 12 − x².
A = 2x(12 − x²) = 24x − 2x³,   0 < x < √12
A' = 24 − 6x² = 0  →  x² = 4  →  x = 2
A'' = −12x = −24 < 0: maximum.
A = 2 × 2 × (12 − 4) = 4 × 8 = 32
```
Biggest area **32** (the rectangle is 4 wide and 8 high).

### Section C

**C11.**
```
y' = 3x² − 18x,   y'' = 6x − 18
Concave down for x < 3, concave up for x > 3.
y(3) = 27 − 81 + 5 = −49.   Point of inflection (3, −49).
```

**C12.**
```
Intercepts: x = 0 → y = 16.
  y = (x − 2)²(x + 4) = 0 → x = 2 (touches) and x = −4.
Stationary: y' = 3x² − 12 = 3(x − 2)(x + 2) = 0
  x = −2: y = −8 + 24 + 16 = 32.  y'' = 6x = −12: maximum (−2, 32)
  x = 2:  y = 8 − 24 + 16 = 0.    y'' = 12: minimum (2, 0)
Inflection: 6x = 0 → (0, 16).
Ends: x → ∞, y → ∞.   x → −∞, y → −∞.
```
Up from the bottom left, through (−4, 0), over the hill (−2, 32), down through (0, 16), touching the axis at the valley (2, 0), then up.

**C13.**
```
y' = 4x³ − 12x² = 4x²(x − 3) = 0 → x = 0 or x = 3
Sign table: x = −1: 4(1)(−4) = −16.  x = 1: 4(1)(−2) = −8.  x = 4: 4(16)(1) = 64.
  x = 0: − then −: stationary point of inflection (0, 0).
  x = 3: − then +: minimum, y = 81 − 108 = −27. So (3, −27).
y'' = 12x² − 24x = 12x(x − 2) = 0 → x = 0 or x = 2
  x = −1: +36.  x = 1: −12.  x = 3: +36. It changes sign at both.
  Inflection points: (0, 0) and (2, 16 − 32) = (2, −16).
Intercepts: x³(x − 4) = 0 → x = 0, x = 4.
```
So (0, 0) is **both** a stationary point (y' = 0) **and** a point of inflection (y'' changes sign). The curve comes down from the top left, flattens at (0, 0) without turning, bends at (2, −16), reaches the bottom at (3, −27), and goes up through (4, 0).

**C14.**
```
(a) u = x², v = e^(−x):
    y' = 2x e^(−x) − x² e^(−x) = xe^(−x)(2 − x)
(b) y' = 0 → x = 0 or x = 2  (e^(−x) is never 0)
    Sign table: x = −1: (−)(+)(+) = −.   x = 1: (+)(+)(+) = +.   x = 3: (+)(+)(−) = −.
    x = 0: − then +: minimum (0, 0).
    x = 2: + then −: maximum, y = 4e⁻² ≈ 0.541. So (2, 0.541).
(c) x → ∞:  x² grows, but e^(−x) shrinks much faster, so y → 0.
    x → −∞: x² → ∞ and e^(−x) → ∞, so y → ∞.
```
High on the left, down to touch (0, 0), up to a gentle hill at (2, 0.541), then a long slow fall towards 0.

**C15.**
```
(a) u = ln x, v = x:
    y' = [(1/x)(x) − ln x × 1] / x² = (1 − ln x)/x²
    = 0 when ln x = 1, so x = e.   y = (ln e)/e = 1/e ≈ 0.368
    x < e: 1 − ln x > 0 (+).  x > e: (−).  Maximum (e, 1/e).
(b) y' = (1 − ln x) x⁻²
    y'' = (−1/x) x⁻² + (1 − ln x)(−2x⁻³)
        = [−1 − 2 + 2 ln x] / x³ = (2 ln x − 3)/x³
    = 0 when ln x = 1.5, x = e^1.5 ≈ 4.482.  y = 1.5/e^1.5 ≈ 0.335
    It changes sign (− before, + after). Inflection (4.482, 0.335).
(c) The biggest value of (ln x)/x is 1/e, only at x = e. π ≠ e, so:
    (ln π)/π < 1/e
    e ln π < π              (multiply both sides by eπ, which is positive)
    ln(π^e) < π = ln(e^π)
    π^e < e^π               (ln is increasing)
```
(Check: π^e ≈ 22.46, e^π ≈ 23.14.)

### Section D

**D16.** f(x) = x² − 7, f'(x) = 2x.

| x | f(x) | f'(x) | x − f/f' |
|---|---|---|---|
| 3 | 2 | 6 | 2.666667 |
| 2.666667 | 0.111111 | 5.333333 | 2.645833 |
| 2.645833 | 0.000434 | 5.291667 | 2.645751 |

√7 ≈ **2.6458**.

**D17.** f(x) = x³ − x − 1, f'(x) = 3x² − 1.

| x | f(x) | f'(x) | x − f/f' |
|---|---|---|---|
| 1.5 | 0.875 | 5.75 | 1.347826 |
| 1.347826 | 0.100682 | 4.449905 | 1.325200 |
| 1.325200 | 0.002058 | 4.268468 | 1.324718 |

x ≈ **1.3247**.

**D18.** f(x) = eˣ + x − 3, f'(x) = eˣ + 1.

| x | f(x) | f'(x) | x − f/f' |
|---|---|---|---|
| 1 | 0.718282 | 3.718282 | 0.806824 |
| 0.806824 | 0.047605 | 3.240781 | 0.792135 |
| 0.792135 | 0.000241 | 3.208106 | 0.792060 |

x ≈ **0.7921**. (Check: e^0.7921 ≈ 2.2079, and 3 − 0.7921 = 2.2079 ✓)

**D19.**
```
V = ⁴⁄₃πr³
dV/dt = 4πr² × dr/dt
100 = 4π(10)² × dr/dt = 400π × dr/dt
dr/dt = 100/(400π) = 1/(4π) ≈ 0.0796 cm/s
```
The radius grows at about **0.08 cm per second**: less than a millimetre. The bigger the balloon, the slower its radius grows, for the same puff.

**D20.**
```
(a) x = 5t (east), y = 1.5t (north).  D² = x² + y².
    2D dD/dt = 2x dx/dt + 2y dy/dt
    At t = 60: x = 300, y = 90, D = √(90000 + 8100) = √98100 ≈ 313.21
    dD/dt = (300 × 5 + 90 × 1.5)/313.21 = (1500 + 135)/313.21 ≈ 5.22 m/s
(b) D = √(25t² + 2.25t²) = √(27.25t²) = t√27.25 ≈ 5.22t
    dD/dt = √27.25 ≈ 5.22 m/s, the same at every moment.
```
Why: they both move in straight lines at steady speeds from the **same point**, so the triangle between them keeps the same shape, and just grows. Every side grows steadily, including the distance between them. (Compare the ladder: there, the top and bottom are tied by a fixed length, so the speeds change.)

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | f' < 0 means going down |
| 2 | **(c)** | 2x − 6 = 0 |
| 3 | **(a)** | f'' < 0: frown, maximum |
| 4 | **(d)** | f'' = 0: the test can't tell. Use the sign table. |
| 5 | **(c)** | f'' > 0: cup shape ∪ |
| 6 | **(b)** | x_new = x − f(x)/f'(x) |
| 7 | **(c)** | y' = 3x² is + on both sides of 0 |
| 8 | **(b)** | 2 − (4 − 5)/(2 × 2) = 2 + 0.25 = 2.25 |

### Part B (2 marks each)

**B1.**
```
y' = 3x² − 6x − 9 = 3(x − 3)(x + 1) = 0  →  x = −1 or x = 3      (1 mark)
y(−1) = −1 − 3 + 9 + 1 = 6      y(3) = 27 − 27 − 27 + 1 = −26
y'' = 6x − 6:  at −1: −12 → maximum (−1, 6).  At 3: 12 → minimum (3, −26)   (1 mark)
```

**B2.**
```
f'(x) = 6x² − 6x = 6x(x − 1) = 0  →  x = 0 or x = 1             (1 mark)
f(−1) = −2 − 3 = −5,  f(0) = 0,  f(1) = 2 − 3 = −1,  f(2) = 16 − 12 = 4
Biggest 4 (at x = 2), smallest −5 (at x = −1). Both at the ends.   (1 mark)
```

**B3.**
```
y' = 3x² + 6x,   y'' = 6x + 6 = 0  →  x = −1
y(−1) = −1 + 3 − 2 = 0. So (−1, 0).                                (1 mark)
x = −2: y'' = −6 (∩).   x = 0: y'' = 6 (∪). It changes sign.       (1 mark)
```

**B4.** f(x) = x³ − 5, f'(x) = 3x².
```
x₁ = 2 − (8 − 5)/12 = 2 − 0.25 = 1.75                              (1 mark)
x₂ = 1.75 − (5.359375 − 5)/9.1875 = 1.75 − 0.039116 = 1.711       (1 mark)
```
(The true value is 1.70998..., so two steps already give 2 d.p.)

**B5.**
```
A = πr²
dA/dt = 2πr × dr/dt                                                (1 mark)
At r = 5: dA/dt = 2π × 5 × 0.2 = 2π ≈ 6.28 m²/s                     (1 mark)
```

### Part C (6 marks)

**(a)**
```
Fence: two short sides, one middle fence (all x), and one long side y:
3x + y = 120  →  y = 120 − 3x                                       (1 mark)
A = xy = x(120 − 3x) = 120x − 3x²                                   (1 mark)
```

**(b)**
```
A'(x) = 120 − 6x = 0  →  x = 20                                     (1 mark)
A''(x) = −6 < 0: maximum.                                           (1 mark)
```

**(c)**
```
y = 120 − 3(20) = 60
The pens: the whole rectangle is 20 m out from the wall and 60 m along it,
split into two pens, each 20 m by 30 m.
Total area: 20 × 60 = 1200 m².                                      (1 mark)
If x = y: 3x + x = 120, x = 30, area 30 × 30 = 900 m².
The best shape gives 1200 − 900 = 300 m² more.                      (1 mark)
```
Read the question again: it asks for the **size** of the pens, not just x. That's Zarak's lost mark.
