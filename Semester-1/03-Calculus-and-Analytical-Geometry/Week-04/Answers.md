# Calculus Week 4: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here.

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
(a) f(3) = 5(3) − 2 = 15 − 2 = 13
(b) f(−2) = 5(−2) − 2 = −10 − 2 = −12
(c) f(0) = 5(0) − 2 = −2
(d) 5x − 2 = 23  →  5x = 25  →  x = 5
```

**2.**

```
(a) g(1) = 1 + 2 − 1 = 2
(b) g(−3) = (−3)² + 2(−3) − 1 = 9 − 6 − 1 = 2
(c) g(a) = a² + 2a − 1
(d) g(x − 1) = (x − 1)² + 2(x − 1) − 1
             = x² − 2x + 1 + 2x − 2 − 1
             = x² − 2
```

(Notice g(1) = g(−3) = 2: two inputs, same output. That's allowed in a function.)

**3.**

```
(a) x + 4 ≠ 0, so x ≠ −4.         Domain: all real numbers except −4
(b) 2x − 6 ≥ 0, so x ≥ 3.         Domain: [3, ∞)
(c) Nothing is forbidden.          Domain: all real numbers
```

**4.**

```
(a) x² ≥ 0, so x² − 5 ≥ −5.       Range: [−5, ∞)
(b) x² ≥ 0, so −x² ≤ 0, so 3 − x² ≤ 3.    Range: (−∞, 3]
(c) |x| ≥ 0, so |x| + 2 ≥ 2.      Range: [2, ∞)
```

**5.** (a) **Yes**: a straight line, not vertical. (b) **No**: a circle; x = 0 gives y = 4 and y = −4. (c) **Yes**: every vertical line hits it once. (d) **No**: a vertical line; x = 4 has every y.

**6.**

```
(a)        ⎧ 150                  if 0 < d ≤ 2
   T(d) =  ⎨
           ⎩ 150 + 40(d − 2)      if d > 2

(b) T(1) = 150
    T(2) = 150
    T(6) = 150 + 40(6 − 2) = 150 + 160 = 310
```

**7.** In real life, r is a length, so it must be **positive**: r > 0. (Mathematically, r = 0 gives a "circle" of area 0, so you could also say r ≥ 0.) The formula would accept negative r, but a circle can't have a negative radius.

---

## Day 2: Revision questions

**1.**

```
(a) g(2) = 6;  f(6) = 11              → f(g(2)) = 11
(b) f(2) = 7;  g(7) = 21              → g(f(2)) = 21
(c) f(g(x)) = f(3x) = 3x + 5
(d) g(f(x)) = g(x + 5) = 3(x + 5) = 3x + 15
```

**2.**

```
f(g(x)) = f(2x + 3) = (2x + 3)² − 1 = 4x² + 12x + 9 − 1 = 4x² + 12x + 8
g(f(x)) = g(x² − 1) = 2(x² − 1) + 3 = 2x² − 2 + 3 = 2x² + 1
```

**3.**

| Function | Inside g(x) | Outside f(u) |
|---|---|---|
| (x + 7)³ | x + 7 | u³ |
| √(5x − 2) | 5x − 2 | √u |
| 1/(x² + 1) | x² + 1 | 1/u |

**4.**

```
(a) y = x + 9  →  x = y − 9            f⁻¹(x) = x − 9
    Check: f(1) = 10;  f⁻¹(10) = 1 ✓

(b) y = 4x − 3  →  y + 3 = 4x  →  x = (y + 3)/4      f⁻¹(x) = (x + 3)/4
    Check: f(2) = 5;  f⁻¹(5) = 8/4 = 2 ✓

(c) y = (x − 1)/2  →  2y = x − 1  →  x = 2y + 1     f⁻¹(x) = 2x + 1
    Check: f(7) = 3;  f⁻¹(3) = 7 ✓
```

**5.** f(2) = 5 and f(−2) = 5: two inputs give the same output, so it isn't one-to-one, and can't be undone (from 5, you can't tell if you came from 2 or −2). **Fix:** restrict the domain to x ≥ 0. Then y = x² + 1, x = √(y − 1), so f⁻¹(x) = √(x − 1), for x ≥ 1.

**6.**

```
(a) y = x² − 4:          down 4.                 Lowest point (0, −4)
(b) y = (x + 3)²:        left 3.                 Lowest point (−3, 0)
(c) y = (x − 1)² + 2:    right 1, up 2.          Lowest point (1, 2)
(d) y = −x² + 5:         flip upside down, up 5. HIGHEST point (0, 5)
```

**7.**

```
(a) f(−x) = 3(−x)² + 1 = 3x² + 1 = f(x)           → EVEN
(b) f(−x) = (−x)⁵ = −x⁵ = −f(x)                   → ODD
(c) f(−x) = −x + 1. Not f(x) = x + 1; not −f(x) = −x − 1.  → NEITHER
```

---

## Day 4: Practice problems

### Section A: Function basics

**A1 🟢**

```
(a) f(2) = 4(2) − 7 = 8 − 7 = 1
(b) f(−3) = 4(−3) − 7 = −12 − 7 = −19
(c) f(0.5) = 4(0.5) − 7 = 2 − 7 = −5
(d) 4x − 7 = 9  →  4x = 16  →  x = 4
```

**A2 🟡**

```
(a) g(0) = 0 − 0 + 3 = 3

(b) g(−2) = 2(−2)² − (−2) + 3
          = 2(4) + 2 + 3
          = 8 + 2 + 3
          = 13

(c) g(a + 1) = 2(a + 1)² − (a + 1) + 3
             = 2(a² + 2a + 1) − a − 1 + 3
             = 2a² + 4a + 2 − a − 1 + 3
             = 2a² + 3a + 4
```

**Check (c) with a = 1:** g(2) = 8 − 2 + 3 = 9. And 2 + 3 + 4 = 9 ✓.

**A3 🟡**

- (a) **Function.** Each input (1, 2, 3) has one output. (Two inputs share the output 2: that's allowed.)
- (b) **Not a function.** The input 1 has two outputs, 2 and 3.
- (c) **Not a function.** x = 4 gives y² = 4, so y = 2 or y = −2: two outputs.
- (d) **Function.** Each x has one |x|. (The V-shaped graph passes the vertical line test.)

**A4 🟠**

```
(a) f(x + h) = (x + h)² = x² + 2xh + h²

(b) f(x + h) − f(x) = x² + 2xh + h² − x²
                    = 2xh + h²

(c) [f(x + h) − f(x)] / h = (2xh + h²)/h
                          = 2x + h           (divide each term by h)

(d) When h is tiny (like 0.000001), 2x + h is almost exactly 2x.
    So the answer gets close to 2x.
```

**What you've just found:** for the curve y = x², the gradient at the point x is **2x**. At x = 3, the curve y = x² has gradient 6. You'll see exactly why in Week 7. This is your first derivative!

**A5 🔴**

```
(a) f(2) = 3(2) + k = 6 + k = 11  →  k = 5.      So f(x) = 3x + 5.

(b) f(1) = 3 + 5 = 8.
    g(1) = 1 + b = 8  →  b = 7.                  So g(x) = x² + 7x.

(c) f(x) = g(x):
    3x + 5 = x² + 7x
    0 = x² + 4x − 5                (subtract 3x and 5)
    0 = (x + 5)(x − 1)
    x = −5  or  x = 1

    Check x = −5: f(−5) = −15 + 5 = −10;  g(−5) = 25 − 35 = −10 ✓
    Check x = 1:  f(1) = 8;  g(1) = 8 ✓
```

### Section B: Domain, range and piecewise functions

**B6 🟢**

```
(a) x − 3 ≠ 0, so x ≠ 3.            Domain: all real numbers except 3
(b) x + 4 ≥ 0, so x ≥ −4.           Domain: [−4, ∞)
(c) Nothing forbidden.              Domain: all real numbers
```

**B7 🟡**

```
(a) 6 − 2x ≥ 0
    −2x ≥ −6
    x ≤ 3                (divide by −2: FLIP)       Domain: (−∞, 3]

(b) x² − 9 ≠ 0
    x² ≠ 9
    x ≠ 3  and  x ≠ −3   (don't forget −3!)         Domain: all real numbers except ±3

(c) The square root needs x ≥ 0.
    The bottom needs x − 1 ≠ 0, so x ≠ 1.
    Domain: x ≥ 0, but x ≠ 1.   (That is, [0, 1) and (1, ∞).)
```

**B8 🟡**

```
(a) x² ≥ 0, so x² + 3 ≥ 3.                    Range: [3, ∞)
(b) x² ≥ 0, so −2x² ≤ 0.                       Range: (−∞, 0]
(c) (x − 1)² ≥ 0, so (x − 1)² − 4 ≥ −4.        Range: [−4, ∞)
(d) |x| ≥ 0, so |x| − 1 ≥ −1.                  Range: [−1, ∞)
```

**B9 🟠**

```
(a)        ⎧ 100     if 0 < a < 10
   P(a) =  ⎨ 200     if 10 ≤ a ≤ 60
           ⎩ 150     if a > 60

(b) P(7) = 100      P(10) = 200      P(60) = 200      P(61) = 150
```

(c) Three flat steps: at 100 up to age 10; jump up to 200 from 10 to 60; jump down to 150 after 60. The graph does **not** join up: it **jumps** at a = 10 and at a = 60. (A "staircase function".)

(d) **No**, it's not one-to-one. Everyone from 10 to 60 pays Rs 200, so knowing someone paid Rs 200 tells you only that they're between 10 and 60, not their exact age. There's no inverse.

**B10 🔴**

```
(a)        ⎧ 10u                       if 0 ≤ u ≤ 100
   B(u) =  ⎨ 1000 + 15(u − 100)        if 100 < u ≤ 200
           ⎩ 2500 + 22(u − 200)        if u > 200

   (1000 = cost of the first 100 units;  2500 = 1000 + 100 × 15 = cost of the first 200.)

(b) B(80)  = 10 × 80 = Rs 800
    B(150) = 1000 + 15 × 50 = 1000 + 750 = Rs 1750
    B(260) = 2500 + 22 × 60 = 2500 + 1320 = Rs 3820

(c) B(200) = 2500 exactly. So Uncle used 200 units.
    (Check with the middle rule: 1000 + 15(u − 100) = 2500 → 15(u − 100) = 1500 → u = 200 ✓)

(d) 3000 > 2500, so the third rule:
    2500 + 22(u − 200) = 3000
    22(u − 200) = 500
    u − 200 = 22.727...
    u ≈ 222.7 units
```

### Section C: Composite and inverse functions

**C11 🟢**

```
(a) g(3) = 15;  f(15) = 11           → f(g(3)) = 11
(b) f(3) = −1;  g(−1) = −5           → g(f(3)) = −5
(c) f(10) = 6;  f(6) = 2             → f(f(10)) = 2
```

**C12 🟡**

```
(a) f(g(x)) = 3(x² − 1) + 2 = 3x² − 3 + 2 = 3x² − 1
    g(f(x)) = (3x + 2)² − 1 = 9x² + 12x + 4 − 1 = 9x² + 12x + 3

(b) 3x² − 1 = 26
    3x² = 27
    x² = 9
    x = ±3
```

**C13 🟡**

| Function | Inside g(x) | Outside f(u) |
|---|---|---|
| (a) (2x + 5)⁴ | 2x + 5 | u⁴ |
| (b) √(1 − x²) | 1 − x² | √u |
| (c) 3/(x − 7) | x − 7 | 3/u |
| (d) (x² + 1)³ + 2 | x² + 1 | u³ + 2 |

**C14 🟠**

```
(a) y = 5x + 1  →  x = (y − 1)/5                    f⁻¹(x) = (x − 1)/5
    Check: f(2) = 11;  f⁻¹(11) = 10/5 = 2 ✓

(b) y = (2x − 3)/4  →  4y = 2x − 3  →  2x = 4y + 3  →  x = (4y + 3)/2
                                                    g⁻¹(x) = (4x + 3)/2
    Check: g(3) = 3/4;  g⁻¹(3/4) = (3 + 3)/2 = 3 ✓

(c) y = x³  →  x = ∛y                               h⁻¹(x) = ∛x
    Check: h(2) = 8;  ∛8 = 2 ✓

(d) y = 1/(x − 2)
    y(x − 2) = 1
    x − 2 = 1/y
    x = 2 + 1/y                                     k⁻¹(x) = 2 + 1/x   (x ≠ 0)
    Check: k(5) = 1/3;  k⁻¹(1/3) = 2 + 3 = 5 ✓
```

**C15 🔴**

```
(a) M(T(r)) = M(0.85r) = 0.85r/1.5 = (85/150)r = (17/30)r

(b) (17/30) × 300 = 17 × 10 = 170 minutes

(c) m = (17/30)r  →  r = (30/17)m           (inverse)
    For 100 minutes: r = 3000/17 = 176.47...
    Rs 176 gives (17/30) × 176 = 99.7 minutes: not quite 100.
    Rs 177 gives (17/30) × 177 = 100.3 minutes ✓
    So Zarak must buy Rs 177 of load.
```

### Section D: Graphs and transformations

**D16 🟢**

```
(a) Up 5.                     Lowest point (0, 5)
(b) Right 4.                  Lowest point (4, 0)
(c) Flipped upside down.      Highest point (0, 0)
(d) Left 1, down 3.           Lowest point (−1, −3)
```

**D17 🟡**

```
(a) x² + 6x + 11 = (x + 3)² − 9 + 11 = (x + 3)² + 2
    Lowest point (−3, 2).  Range: y ≥ 2.

(b) x² − 2x − 8 = (x − 1)² − 1 − 8 = (x − 1)² − 9
    Lowest point (1, −9).  Range: y ≥ −9.
    x-axis: (x − 1)² = 9  →  x − 1 = ±3  →  x = 4 or x = −2
    (Check by factorising: (x − 4)(x + 2) = 0 ✓)
```

**D18 🟡**

```
(a) f(−x) = (−x)⁶ − (−x)² = x⁶ − x² = f(x)             → EVEN
(b) g(−x) = 4(−x)³ − (−x) = −4x³ + x = −(4x³ − x) = −g(x)   → ODD
(c) h(−x) = (−x)³ + 1 = −x³ + 1.
    Not h(x) = x³ + 1; not −h(x) = −x³ − 1.             → NEITHER
(d) k(−x) = |−x| + (−x)² = |x| + x² = k(x)              → EVEN
```

**D19 🟠**

```
(a) y = √(x − 4) + 1:  right 4, up 1. Starts at (4, 1) instead of (0, 0).
    Domain: x − 4 ≥ 0, so x ≥ 4.     Range: y ≥ 1.

(b) y = −√x:  flipped upside down. Starts at (0, 0), and goes DOWN to the right.
    Domain: x ≥ 0 (unchanged).       Range: y ≤ 0.
```

(c) Three half-parabola shapes lying on their sides: √x from (0, 0) curving up to the right; √(x − 4) + 1 the same shape starting at (4, 1); −√x from (0, 0) curving down to the right.

**D20 🔴**

```
(a) Two sides of length x come out from the wall. They use 2x of fence.
    The side opposite the wall uses the rest: 30 − 2x.
    Area A(x) = x(30 − 2x).

(b) x > 0 and 30 − 2x > 0 (so x < 15).    Domain: 0 < x < 15.

(c) A(x) = 30x − 2x²
         = −2(x² − 15x)
         = −2((x − 7.5)² − 56.25)          (half of −15 is −7.5;  7.5² = 56.25)
         = −2(x − 7.5)² + 112.5

    Biggest when (x − 7.5)² = 0, so x = 7.5.
    Biggest area 112.5 m².
    Sides: 7.5 m (out from the wall, twice) and 30 − 15 = 15 m (along the wall).

(d) Square pen with 30 m of fence: sides 30/4 = 7.5 m.  Area = 7.5² = 56.25 m².
    The pen against the wall (112.5 m²) is exactly TWICE as big.
```

The wall does the work of a fourth side for free, and the best shape is twice as long as it is wide.

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(a)** −11 | 3(−2) − 5 = −6 − 5 |
| 2 | **(b)** x ≠ −6 | x + 6 ≠ 0 |
| 3 | **(c)** y ≥ −2 | x² ≥ 0, so x² − 2 ≥ −2 |
| 4 | **(c)** | a circle fails the vertical line test |
| 5 | **(b)** 9 | g(4) = 8, f(8) = 9 |
| 6 | **(a)** 2x − 6 | y = x/2 + 3 → x = 2(y − 3) = 2y − 6 |
| 7 | **(d)** left 3 | x + 3: everything happens 3 earlier |
| 8 | **(b)** x³ | (−x)³ = −x³ |

### Part B (2 marks each)

**B1.**

```
g(−3) = (−3)² − 4(−3) = 9 + 12 = 21                       [1 mark]
g(x + 2) = (x + 2)² − 4(x + 2) = x² + 4x + 4 − 4x − 8 = x² − 4    [1 mark]
```

**B2.**

```
(a) 2x − 8 ≥ 0  →  x ≥ 4.        Domain [4, ∞)                          [1 mark]
(b) x² − 16 ≠ 0  →  x ≠ 4 and x ≠ −4.  Domain: all real numbers except ±4   [1 mark]
```

**B3.**

```
f(g(x)) = 2(x² + 3) − 1 = 2x² + 5                         [1 mark]
g(f(x)) = (2x − 1)² + 3 = 4x² − 4x + 1 + 3 = 4x² − 4x + 4  [1 mark]
```

**B4.**

```
y = (3x + 2)/5  →  5y = 3x + 2  →  x = (5y − 2)/3
f⁻¹(x) = (5x − 2)/3                                        [1 mark]
Check: f(6) = 20/5 = 4;  f⁻¹(4) = 18/3 = 6 ✓                [1 mark]
```

**B5.**

```
x² + 8x + 10 = (x + 4)² − 16 + 10 = (x + 4)² − 6           [1 mark]
Lowest point (−4, −6).  Range y ≥ −6.                      [1 mark]
```

### Part C (6 marks)

```
(a)        ⎧ 60n    if n < 5
   T(n) =  ⎨
           ⎩ 50n    if n ≥ 5                               [1 mark]

   T(3) = 180;  T(5) = 250                                 [1 mark]

(b) 4 cups: T(4) = 60 × 4 = Rs 240.
    5 cups: T(5) = 50 × 5 = Rs 250.                         [1 mark]
    For only Rs 10 more, Imran gets a whole extra cup (Rs 50 a cup instead of 60).
    Sana's idea is sensible, if someone will drink the fifth cup.    [1 mark]

(c) With Rs 400, the cheaper price applies if he buys 5 or more:
    50n ≤ 400  →  n ≤ 8                                    [1 mark]
    8 cups (8 × 50 = 400, exactly). 8 ≥ 5, so the Rs 50 price really applies.   [1 mark]
```

### Marking

- Part B: right answer with no working gets **1 mark**. Correct working with one slip gets **1 mark**.
- B2 (b): x ≠ 4 alone, without −4, gets **0** for that part (this was Zarak's mistake!).
- Part C (b): any sensible comparison with both costs gets the marks.

Your mark out of 20 = (your mark ÷ 24) × 20. Zarak's 22/24 = **18.3/20** (to 1 decimal place).
