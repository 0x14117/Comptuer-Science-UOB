# Calculus Week 7: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

**Remember:** in first principles, every term without an h must cancel in step 2. If one doesn't, look for a sign mistake: **a minus before a bracket changes every sign inside**.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
4. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.**
(a) Condition 1 fails: f(1) = (1 − 1)/(1 − 1) = 0/0, so f(1) is **not defined**.
(b) The limit exists:
```
lim  (x² − 1)/(x − 1) = lim  (x − 1)(x + 1)/(x − 1) = lim  (x + 1) = 2
x→1                     x→1                          x→1
```
so it's a **removable** discontinuity (a hole at (1, 2)).
(c) Define **f(1) = 2**. Then f(1) = the limit, and f is continuous.

**2.**
```
Bottom = 0:  x² − 9 = 0  →  (x − 3)(x + 3) = 0  →  x = 3 or x = −3
At x = 3:   top = 3 + 2 = 5 ≠ 0     → 5/0: blows up: INFINITE
At x = −3:  top = −3 + 2 = −1 ≠ 0   → −1/0: blows up: INFINITE
```
g is continuous everywhere except x = 3 and x = −3, where it has **infinite** discontinuities.

**3.**
```
Left:   lim  (x + k) = 3 + k
        x→3⁻
Right:  lim  (2x − 1) = 6 − 1 = 5,   and f(3) = 5
        x→3⁺
Join:   3 + k = 5   →   k = 2
```

**4.**
Bus fare at d = 10:
```
1. F(10) = 50                                  defined ✓
2. Left limit 50, right limit 50 + 6(0) = 50   exists ✓ (= 50)
3. Limit 50 = F(10) 50                         equal ✓
```
**Continuous** at d = 10.

Kaka Nai's price at a = 60:
```
1. P(60) = 200                                 defined ✓
2. Left limit 200, right limit 150             different ✗
```
Condition 2 fails: **not continuous** at a = 60 (a jump).

**5.**
```
f(x) = x³ − 4x + 1 is a polynomial, so it is continuous.
f(0) = 0 − 0 + 1 = 1      (positive)
f(1) = 1 − 4 + 1 = −2     (negative)
```
Sign change, continuous: by the IVT, there is a root between 0 and 1.

| Step | Interval | Middle m | f(m) | Root in |
|---|---|---|---|---|
| 1 | [0, 1] | 0.5 | 0.125 − 2 + 1 = −0.875 | [0, 0.5] (f(0) is +) |
| 2 | [0, 0.5] | 0.25 | 0.015625 − 1 + 1 = 0.015625 | [0.25, 0.5] |
| 3 | [0.25, 0.5] | 0.375 | 0.052734 − 1.5 + 1 = −0.447 | [0.25, 0.375] |

After three steps, the root is between **0.25 and 0.375**. (`bisection.py` gives 0.2541.)

**6.** Temperature changes **continuously**: it can't jump from one value to another without passing through every value between. 10 °C is between 4 °C and 19 °C. So by the **Intermediate Value Theorem**, at some moment between 6 a.m. and 1 p.m., the temperature was exactly 10 °C. We must assume temperature is a **continuous** function of time.

**7.** **No.** The IVT only works for a function that is **continuous on the whole interval** [−1, 1]. h(x) = 1/x is not defined at x = 0 (an infinite discontinuity), so it isn't continuous on [−1, 1]. It jumps from −∞ to +∞ at 0, and never takes the value 0.

---

## Day 2: Revision questions

**1.**
```
Step 1: f(x + h) = (x + h)² + 3(x + h) = x² + 2xh + h² + 3x + 3h
Step 2: f(x + h) − f(x) = x² + 2xh + h² + 3x + 3h − x² − 3x = 2xh + h² + 3h
Step 3: divide by h:  2x + h + 3
Step 4: h → 0:        f'(x) = 2x + 3
```

**2.**
```
Step 1: f(x + h) = 5 − 2(x + h) = 5 − 2x − 2h
Step 2: f(x + h) − f(x) = 5 − 2x − 2h − 5 + 2x = −2h
Step 3: −2h/h = −2
Step 4: f'(x) = −2
```
y = 5 − 2x is a straight line with gradient −2 (y = mx + c with m = −2). Its slope is the same at every point, so the derivative is −2 everywhere.

**3.**
```
Step 1: f(x + h) = 2(x + h)² = 2x² + 4xh + 2h²
Step 2: f(x + h) − f(x) = 4xh + 2h²
Step 3: divide by h:  4x + 2h
Step 4: f'(x) = 4x
At x = −1:  f'(−1) = −4
```

**4.**
```
Point:     f(2) = 2³ = 8                 → (2, 8)
Gradient:  f'(2) = 3 × 2² = 12
Tangent:   y − 8 = 12(x − 2)
           y = 12x − 24 + 8
           y = 12x − 16
```

**5.**
```
f'(2)  = −1/2²     = −1/4
f'(−2) = −1/(−2)²  = −1/4
```
The gradients are the **same**. The graph of 1/x has rotational symmetry about the origin (half a turn), so the curve at x = −2 is the curve at x = 2 turned upside down and backwards, with the same slope. (Also: x² is the same for x and −x.)

**6.**
(a) g(3) = |0| = 0. Left and right limits: |x − 3| → 0 from both sides. All equal: **continuous** ✓.
(b)
```
Chord gradient from 3 to 3 + h:  (|3 + h − 3| − 0)/h = |h|/h
h > 0:  |h|/h = h/h = 1
h < 0:  |h|/h = −h/h = −1
```
Left and right gradients are different (−1 and 1): the limit doesn't exist. **Not differentiable** at x = 3. (A corner: a V shape with its point at (3, 0).)

**7.**
(a) s'(4) = 10 × 4 = **40 m/s**.
(b) 10t = 25 → t = **2.5 s**.

---

## Day 4: Practice problems

### Section A

**A1.** The three conditions: (1) f(a) is defined; (2) lim x→a f(x) exists; (3) lim x→a f(x) = f(a).
```
1. f(1) = 3(1) − 2 = 1                    defined ✓
2. lim (3x − 2) = 3 − 2 = 1               exists ✓  (polynomial: substitute)
   x→1
3. 1 = 1                                  equal ✓
```
f is continuous at x = 1.

**A2.**
(a) **Removable.** f(3) = 0/0 is not defined, but the limit exists: (x − 3)(x + 3)/(x − 3) = x + 3 → 6. A hole at (3, 6).
(b) **Infinite.** At x = −1, it's 1/0: it blows up. Vertical asymptote x = −1.
(c) **Jump.** Left limit 1, right limit 2. Different numbers.

**A3.**
```
Left:   lim  (2x + k) = 2 + k
        x→1⁻
Right:  lim  (x² + 4) = 1 + 4 = 5,   f(1) = 5
        x→1⁺
Join:   2 + k = 5   →   k = 3
```

**A4.**
(a) x² − 3x + 2 = (x − 1)(x − 2). g is not continuous at **x = 1** and **x = 2** (the bottom is 0).
(b) At x = 1, the top is also 0 (0/0):
```
g(x) = (x − 1)/((x − 1)(x − 2)) = 1/(x − 2)        (x ≠ 1)
lim  1/(x − 2) = 1/(1 − 2) = −1
x→1
```
The break at x = 1 is **removable**. Define **g(1) = −1** to fix it.
(c) At x = 2, the top is 2 − 1 = 1 ≠ 0: 1/0 blows up. **Infinite** discontinuity.

**A5.**
(a)
```
f(x) = x³ − 2x − 5 is a polynomial: continuous.
f(2) = 8 − 4 − 5 = −1     (negative)
f(3) = 27 − 6 − 5 = 16    (positive)
```
Sign change: by the IVT, there's a root between 2 and 3.

(b)

| Step | Interval | Middle m | f(m) | Root in |
|---|---|---|---|---|
| 1 | [2, 3] | 2.5 | 15.625 − 5 − 5 = 5.625 | [2, 2.5] |
| 2 | [2, 2.5] | 2.25 | 11.390625 − 4.5 − 5 = 1.8906 | [2, 2.25] |
| 3 | [2, 2.25] | 2.125 | 9.595703 − 4.25 − 5 = 0.3457 | [2, 2.125] |
| 4 | [2, 2.125] | 2.0625 | 8.773682 − 4.125 − 5 = −0.3513 | [2.0625, 2.125] |

After four steps, the root is between **2.0625 and 2.125**.

(c) Change `return x ** 3 - 2 * x - 5`, `a = 2`, `b = 3`. After 20 steps: the root is **x ≈ 2.0946** (4 d.p.).

### Section B

**B6.**
(a)
```
f(x + h) − f(x) = 4x + 4h − 7 − (4x − 7) = 4h
4h/h = 4,   so f'(x) = 4
```
y = 4x − 7 is a straight line with gradient 4 everywhere.

(b)
```
f(x + h) − f(x) = 9 − 9 = 0
0/h = 0,    so f'(x) = 0
```
y = 9 is a horizontal line: gradient 0 everywhere.

**B7.**
```
Step 1: f(x + h) = (x + h)² − 5(x + h) = x² + 2xh + h² − 5x − 5h
Step 2: f(x + h) − f(x) = x² + 2xh + h² − 5x − 5h − x² + 5x = 2xh + h² − 5h
Step 3: divide by h:  2x + h − 5
Step 4: f'(x) = 2x − 5
```
Gradient zero: 2x − 5 = 0 → **x = 2.5** (the bottom of this parabola).

**B8.**
```
Step 1: f(x + h) = 3(x + h)² + 2 = 3x² + 6xh + 3h² + 2
Step 2: f(x + h) − f(x) = 6xh + 3h²
Step 3: divide by h:  6x + 3h
Step 4: f'(x) = 6x
At x = −2:  f'(−2) = −12
```

**B9.**
```
Step 1: f(x + h) = (x + h)³ − (x + h) = x³ + 3x²h + 3xh² + h³ − x − h
Step 2: f(x + h) − f(x) = x³ + 3x²h + 3xh² + h³ − x − h − x³ + x
                        = 3x²h + 3xh² + h³ − h
Step 3: divide by h:  3x² + 3xh + h² − 1
Step 4: f'(x) = 3x² − 1
At x = 0:  f'(0) = −1        At x = 1:  f'(1) = 3 − 1 = 2
```

**B10.**
```
Step 1: f(x + h) = 1/(x + h + 1)

Step 2: 1/(x + h + 1) − 1/(x + 1) = ((x + 1) − (x + h + 1)) / ((x + h + 1)(x + 1))
                                  = −h / ((x + h + 1)(x + 1))

Step 3: divide by h:  −1 / ((x + h + 1)(x + 1))

Step 4: h → 0:  f'(x) = −1/((x + 1)(x + 1)) = −1/(x + 1)²
```
At x = 1: f'(1) = −1/2² = **−0.25**.
Check: (f(1.0001) − f(1))/0.0001 = (0.4999875 − 0.5)/0.0001 ≈ −0.24999. ✓

### Section C

**C11.**
```
(a) x⁴  → 4x³
(b) x⁵  → 5x⁴
(c) x⁻² → −2x⁻³ = −2/x³
(d) x^(3/2) → (3/2)x^(1/2) = (3/2)√x
```

**C12.**
```
Point:     f(−1) = (−1)² = 1        → (−1, 1)
Gradient:  f'(−1) = 2(−1) = −2
Tangent:   y − 1 = −2(x + 1)
           y = −2x − 2 + 1
           y = −2x − 1
```

**C13.**
```
Point:     f(1) = 1/1 = 1          → (1, 1)
Gradient:  f'(1) = −1/1² = −1
Tangent:   y − 1 = −1(x − 1)
           y = −x + 1 + 1
           y = −x + 2

x-axis (y = 0):  0 = −x + 2  →  x = 2:   (2, 0)
y-axis (x = 0):  y = 2:                  (0, 2)
```
Sketch: the curve y = 1/x in the first quadrant, and the straight line from (0, 2) to (2, 0), touching the curve at (1, 1).

**C14.**
(a) The line y = 4x + 1 has gradient 4. Parallel tangent: f'(x) = 2x = 4 → x = 2. y = 2² = 4. The point is **(2, 4)**.
(b) Horizontal: 2x = 0 → x = 0. The point is **(0, 0)**, the bottom of the parabola.

**C15.**
(a)
```
Point (a, a²), gradient 2a:
y − a² = 2a(x − a)
y − a² = 2ax − 2a²
y = 2ax − 2a² + a²
y = 2ax − a²
```

(b) The tangent passes through (1, −3): put x = 1, y = −3.
```
−3 = 2a(1) − a²
a² − 2a − 3 = 0
(a − 3)(a + 1) = 0
a = 3   or   a = −1
```
**Two tangents** (look for the other answer!):
```
a = 3:   y = 6x − 9          (touches at (3, 9))
a = −1:  y = −2x − 1         (touches at (−1, 1))
```
Check both pass through (1, −3): 6(1) − 9 = −3 ✓; −2(1) − 1 = −3 ✓.

### Section D

**D16.**
(a) s'(1.5) = 10 × 1.5 = **15**.
(b) **m/s** (metres per second).
(c) 10t = 35 → t = **3.5 s**.

**D17.**
(a)
```
Step 1: y(t + h) = 30(t + h) − 5(t + h)² = 30t + 30h − 5t² − 10th − 5h²
Step 2: y(t + h) − y(t) = 30h − 10th − 5h²
Step 3: divide by h:  30 − 10t − 5h
Step 4: v(t) = 30 − 10t   (m/s)
```
(b) Top: v = 0 → 30 − 10t = 0 → **t = 3 s**.
(c) y(3) = 90 − 45 = **45 m**.
(d) v(4) = 30 − 40 = **−10 m/s**. Negative: the height is decreasing. The stone is **coming down**, at 10 m/s.

**D18.**
(a) Like f(x) = x²: **dA/dx = 2x**.
(b) At x = 10: dA/dx = 20 **m² per m**. (Making the side a little longer adds area at a rate of 20 square metres for each metre.)
(c)
```
A(11) − A(10) = 121 − 100 = 21 m²
```
Very close to 20, but a bit more. The derivative is the slope of the tangent **at** x = 10. Between 10 and 11, the curve y = x² keeps getting **steeper** (its slope goes from 20 to 22), so the real change over the whole metre is a little more than 20. (In the picture: making the square 1 m wider adds two strips of 10 × 1 = 20 m², **plus** a little 1 × 1 corner square. The derivative counts the strips, but not the corner.)

**D19.**
(a) A V shape, with its point at (2, 0). Slope −1 to the left, +1 to the right.
(b)
```
1. f(2) = |0| = 0                          defined ✓
2. lim |x − 2| = 0 from both sides         exists ✓
   x→2
3. 0 = 0                                   equal ✓
```
**Continuous** at x = 2.
(c)
```
Chord gradient = (|2 + h − 2| − |0|)/h = |h|/h
h > 0:  h/h = 1
h < 0:  −h/h = −1
```
(d) The left and right chord gradients head to different numbers (−1 and 1), so the limit doesn't exist. **Not differentiable** at x = 2: it's a **corner**.

**D20.**
(a)
```
M'(0)  ≈ (M(0.01) − M(0))/0.01   = (299.74018 − 300)/0.01    ≈ −25.98 mg per hour
M'(8)  ≈ (M(8.01) − M(8))/0.01   = (149.87009 − 150)/0.01    ≈ −12.99 mg per hour
M'(16) ≈ (M(16.01) − M(16))/0.01 = (74.93505 − 75)/0.01      ≈ −6.50 mg per hour
```

(b)
```
M(0) = 300:   −25.98/300 ≈ −0.0866
M(8) = 150:   −12.99/150 ≈ −0.0866
M(16) = 75:   −6.50/75   ≈ −0.0866
```
The ratio is the **same** every time. The rate is always about **8.66% of the amount** left, per hour. When the amount halves, the rate halves too.

(c) The body removes the medicine at a rate **proportional to how much there is**. With lots of medicine, it's removed quickly; with only a little left, slowly. So as the amount goes down, the rate goes down too, and the medicine leaves more and more slowly. (This is what makes it exponential. You'll prove it in Week 10.)

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(c)** | Continuity doesn't need a derivative (think of \|x\|) |
| 2 | **(a)** | 0/0, but the limit exists (it's 2): a hole |
| 3 | **(a)** | The definition |
| 4 | **(b) 6** | f'(x) = 2x, so f'(3) = 6 |
| 5 | **(a) 7** | A straight line with gradient 7 |
| 6 | **(c) 6x⁵** | Power down in front, power down by one |
| 7 | **(b)** | A corner: joined, not smooth |
| 8 | **(c) m/s** | Units of s per unit of t |

### Part B (2 marks each)

**B1.**
```
Left:   lim  (kx − 1) = 2k − 1
        x→2⁻
Right:  lim  (x + 3) = 5,   f(2) = 5                 [1 for both sides]
        x→2⁺
2k − 1 = 5  →  2k = 6  →  k = 3                      [1]
```

**B2.**
```
f(x) = x³ + 2x − 4 is a polynomial: continuous.
f(1) = 1 + 2 − 4 = −1    (negative)
f(2) = 8 + 4 − 4 = 8     (positive)
Sign change → a root between 1 and 2 (IVT).             [1]

f(1.5) = 3.375 + 3 − 4 = 2.375   (positive)
Sign change between 1 and 1.5 → the root is in [1, 1.5].  [1]
```

**B3.**
```
Step 1: f(x + h) = (x + h)² + 4(x + h) = x² + 2xh + h² + 4x + 4h
Step 2: f(x + h) − f(x) = x² + 2xh + h² + 4x + 4h − x² − 4x      (minus BOTH terms!)
                        = 2xh + h² + 4h                         [1]
Step 3: divide by h:  2x + h + 4
Step 4: f'(x) = 2x + 4                                          [1]
```

**B4.**
```
Point:     f(1) = 1          → (1, 1)
Gradient:  f'(1) = 3 × 1² = 3                         [1 for point and gradient]
Tangent:   y − 1 = 3(x − 1)
           y = 3x − 2                                 [1]
```

**B5.**
```
At the top, v = 0:  40 − 10t = 0  →  t = 4 s          [1]
y(4) = 40(4) − 5(16) = 160 − 80 = 80 m                [1]
```

### Part C (6 marks)

**(a)** [2 marks: 1 for steps 1–2, 1 for the answer]
```
Step 1: y(x + h) = (x + h)² − 4(x + h) + 5 = x² + 2xh + h² − 4x − 4h + 5
Step 2: y(x + h) − y(x) = x² + 2xh + h² − 4x − 4h + 5 − x² + 4x − 5
                        = 2xh + h² − 4h
Step 3: divide by h:  2x + h − 4
Step 4: dy/dx = 2x − 4
```

**(b)** [1 mark] The deepest point is where the bed is flat: dy/dx = 0.
```
2x − 4 = 0  →  x = 2
y(2) = 4 − 8 + 5 = 1          → (2, 1)
```
The deepest point is **(2, 1)**: 2 m across, 1 m up from the zero level.

**(c)** [2 marks: 1 for the gradient with units, 1 for the tangent]
```
Point:     y(4) = 16 − 16 + 5 = 5        → (4, 5)
Gradient:  dy/dx at x = 4: 2(4) − 4 = 4 metres up per metre across (m per m)
Tangent:   y − 5 = 4(x − 4)
           y = 4x − 16 + 5
           y = 4x − 11
```
A gradient of 4 is very steep (tan⁻¹ 4 ≈ 76°). That's the steep bank of the channel.

**(d)** [1 mark] **Yes.** y = x² − 4x + 5 is a **polynomial**: it has no gaps, holes or jumps (continuous), and no corners (its derivative 2x − 4 exists at every x). The channel's bed is smooth all the way across.
