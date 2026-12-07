# Calculus Week 6: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Decimal answers may differ in the last digit if you rounded at a different step: that's fine.

**Remember:** keep writing "lim" on every line until you substitute. "x + 2 = 4" is wrong; "lim x→2 (x + 2) = 4" is right.

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
4. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.**
(a) As x gets closer and closer to 5, f(x) gets closer and closer to 3.
(b) As x gets closer and closer to 0 **from the right** (from positive numbers), g(x) gets closer and closer to −1.

**2.**

| x | 2.9 | 2.99 | 2.999 | 3.001 | 3.01 | 3.1 |
|---|---|---|---|---|---|---|
| (x² − 9)/(x − 3) | 5.9 | 5.99 | 5.999 | 6.001 | 6.01 | 6.1 |

For example, x = 2.9: (8.41 − 9)/(2.9 − 3) = (−0.59)/(−0.1) = 5.9.

Both sides head to **6**. So lim x→3 (x² − 9)/(x − 3) = 6. (Tomorrow's reason: x² − 9 = (x − 3)(x + 3), so near 3 the function is x + 3.)

**3.**

| x | −0.1 | −0.01 | −0.001 | 0.001 | 0.01 | 0.1 |
|---|---|---|---|---|---|---|
| (2ˣ − 1)/x | 0.6697 | 0.6908 | 0.6929 | 0.6934 | 0.6956 | 0.7177 |

For example, x = 0.1: 2^0.1 = 1.07177, so (1.07177 − 1)/0.1 = 0.7177.

Both sides head to about **0.693**. (This number is ln 2 = 0.6931... You'll see why in Week 11.)

**4.** Near x = 1, f is the line y = 2x, heading to 2 × 1 = 2. The single moved point doesn't matter.

```
lim f(x) = 2          f(1) = 5        (different!)
x→1
```

**5.**

```
Left  (d < 10, use F = 50):              lim  F(d) = 50
                                        d→10⁻
Right (d > 10, use F = 50 + 6(d − 10)):  lim  F(d) = 50 + 6(10 − 10) = 50 + 0 = 50
                                        d→10⁺
```

Both sides are 50, so the limit **exists**: lim d→10 F(d) = 50. (No jump: the fare starts rising smoothly from 50.)

**6.**

```
lim   P(a) = 200        (left of 60: the 200 rule)
a→60⁻
lim   P(a) = 150        (right of 60: the 150 rule)
a→60⁺
```

200 ≠ 150, so the limit at 60 **does not exist**. There's a jump.

**7.**

| x | −0.1 | −0.01 | −0.001 | 0.001 | 0.01 | 0.1 |
|---|---|---|---|---|---|---|
| 1/x | −10 | −100 | −1000 | 1000 | 100 | 10 |

From the right, 1/x grows without end (→ +∞). From the left, it goes down without end (→ −∞). The two sides head to different places (and neither to a number), so lim x→0 1/x **does not exist**.

---

## Day 2: Revision questions

**1.** Substitute (a polynomial):

```
lim (x³ − 2x + 5) = (−1)³ − 2(−1) + 5
x→−1              = −1 + 2 + 5
                  = 6
```

**2.**

(a)
```
Substitute: (25 − 25)/(5 − 5) = 0/0                → factorise

lim  (x² − 25)/(x − 5) = lim  (x − 5)(x + 5)/(x − 5)
x→5                      x→5
                       = lim  (x + 5)               (cancel, x ≠ 5)
                         x→5
                       = 10
```

(b)
```
Substitute: (4 − 10 + 6)/(2 − 2) = 0/0              → factorise
x² − 5x + 6 = (x − 2)(x − 3)                       (−2 × −3 = 6, −2 + −3 = −5)

lim  (x − 2)(x − 3)/(x − 2) = lim  (x − 3) = 2 − 3 = −1
x→2                           x→2
```

**3.**
```
Substitute: (3 − 3)/(9 − 9) = 0/0                   → conjugate √x + 3

lim  (√x − 3)/(x − 9) = lim  (√x − 3)(√x + 3) / ((x − 9)(√x + 3))
x→9                     x→9
                      = lim  (x − 9) / ((x − 9)(√x + 3))
                        x→9
                      = lim  1/(√x + 3)             (cancel, x ≠ 9)
                        x→9
                      = 1/(3 + 3) = 1/6
```

**4.**

(a) Divide by x:
```
lim  (5x + 2)/(2x − 7) = lim  (5 + 2/x)/(2 − 7/x) = (5 + 0)/(2 − 0) = 5/2
x→∞                      x→∞
```

(b) Divide by x³ (the highest power on the bottom):
```
lim  (4x² − x)/(x³ + 1) = lim  (4/x − 1/x²)/(1 + 1/x³) = (0 − 0)/(1 + 0) = 0
x→∞                       x→∞
```

(c) Divide by x:
```
(x² + 1)/(x + 1) = (x + 1/x)/(1 + 1/x)
```
The bottom → 1, but the top → ∞ (x grows without end). So the fraction grows without end: **no limit** (we write → ∞). The top has the bigger power.

**5.**
```
lim  sin(3x)/x = lim  3 × sin(3x)/(3x)
x→0              x→0
               = 3 × 1                   (as x → 0, 3x → 0 too, so sin(3x)/(3x) → 1)
               = 3
```
Table (radians): x = 0.1 → 2.9552; x = 0.01 → 2.99955; x = −0.01 → 2.99955. Heading to 3. ✓

**6.**
(a) |f(x) − 3| = |5x − 2 − 3| = |5x − 5| = |5(x − 1)| = 5|x − 1|.
(b) We want 5|x − 1| < ε, so |x − 1| < ε/5. Choose **δ = ε/5**.
(c) δ = 0.01/5 = **0.002**.

**7.**
```
T(0) = 25 + 60 × (0.85)⁰ = 25 + 60 × 1 = 85 °C       (starting temperature)

lim  T(t) = 25 + 60 × 0 = 25 °C                     ((0.85)ᵗ → 0 as t → ∞)
t→∞
```
The tea heads for **25 °C**: that's the room temperature.

---

## Day 4: Practice problems

### Section A

**A1.**
(a) As x gets closer and closer to 4, f(x) gets closer and closer to 10.
(b) As x gets closer and closer to 0 from the left (from negative numbers), g(x) gets closer and closer to 2.
(c) As x gets bigger and bigger, without end, h(x) gets closer and closer to 0.

**A2.**

| x | 0.9 | 0.99 | 0.999 | 1.001 | 1.01 | 1.1 |
|---|---|---|---|---|---|---|
| (x³ − 1)/(x − 1) | 2.71 | 2.9701 | 2.997001 | 3.003001 | 3.0301 | 3.31 |

Working for x = 0.9: 0.9³ = 0.729; (0.729 − 1)/(0.9 − 1) = (−0.271)/(−0.1) = 2.71.

The limit is **3**. (Check with algebra: x³ − 1 = (x − 1)(x² + x + 1), so near 1 the function is x² + x + 1 → 1 + 1 + 1 = 3.)

**A3.**
```
(a) lim  f(x) = 2 + 1 = 3            (x < 2 rule: x + 1)
    x→2⁻
    lim  f(x) = 2² − 1 = 3           (x > 2 rule: x² − 1)
    x→2⁺
(b) Both are 3, so lim f(x) = 3. It exists.
                   x→2
(c) f(2) = 5. The limit (3) is NOT equal to f(2) (5).
```
(d) The graph: a line rising to an **open circle** at (2, 3), then a curve rising from the same open circle; and a **filled dot** at (2, 5), alone above the gap.

**A4.**
```
(a) lim  g(x) = 2 × 1 = 2        lim  g(x) = 4 − 1 = 3
    x→1⁻                         x→1⁺
    2 ≠ 3, so lim g(x) does not exist (a jump).
                  x→1
(b) 3 is in the x ≥ 1 part:  lim  (4 − x) = 4 − 3 = 1
                             x→3
```
(c) The graph: the line y = 2x up to an open circle at (1, 2); a filled dot at (1, 3), then the line y = 4 − x going down from it.

**A5.**
```
(a) f(2)    = |2|/2       = 2/2     = 1
    f(0.5)  = |0.5|/0.5   = 0.5/0.5 = 1
    f(−2)   = |−2|/(−2)   = 2/(−2)  = −1
    f(−0.5) = |−0.5|/(−0.5) = 0.5/(−0.5) = −1

(b) x > 0:  |x| = x,   so f(x) = x/x = 1
    x < 0:  |x| = −x,  so f(x) = −x/x = −1

(c) lim  f(x) = 1        lim  f(x) = −1
    x→0⁺                 x→0⁻
    1 ≠ −1, so lim f(x) does not exist.
                x→0
```
(d) The graph: a horizontal line at y = −1 for all negative x, ending with an open circle at (0, −1); and a horizontal line at y = 1 for all positive x, starting with an open circle at (0, 1). A jump of 2 at x = 0.

### Section B

**B6.**
```
(a) lim  (2x² − x + 4) = 2(9) − 3 + 4 = 18 − 3 + 4 = 19
    x→3
(b) lim  (x + 5)/(x − 1) = (−2 + 5)/(−2 − 1) = 3/(−3) = −1
    x→−2
(c) lim  (eˣ + 3) = e⁰ + 3 = 1 + 3 = 4
    x→0
```

**B7.**

(a)
```
Substitute: (16 − 16)/(4 − 4) = 0/0
lim  (x − 4)(x + 4)/(x − 4) = lim  (x + 4) = 8
x→4                           x→4
```

(b)
```
Substitute: (9 − 3 − 6)/(−3 + 3) = 0/0
x² + x − 6 = (x + 3)(x − 2)                    (3 × −2 = −6, 3 + −2 = 1)
lim  (x + 3)(x − 2)/(x + 3) = lim  (x − 2) = −3 − 2 = −5
x→−3                          x→−3
```

(c)
```
Substitute: (8 − 8)/(2 − 2) = 0/0
lim  (x − 2)(x² + 2x + 4)/(x − 2) = lim  (x² + 2x + 4) = 4 + 4 + 4 = 12
x→2                                 x→2
```

**B8.**

(a)
```
(2 + h)² − 4 = 4 + 4h + h² − 4 = 4h + h²
lim  (4h + h²)/h = lim  (4 + h) = 4
h→0                h→0
```

(b)
```
(1 + h)³ − 1 = 1 + 3h + 3h² + h³ − 1 = 3h + 3h² + h³
lim  (3h + 3h² + h³)/h = lim  (3 + 3h + h²) = 3
h→0                      h→0
```
(These are the steepness of y = x² at x = 2, and of y = x³ at x = 1. Next week!)

**B9.**

(a)
```
Substitute: (1 − 1)/(1 − 1) = 0/0             → conjugate √x + 1
lim  (√x − 1)(√x + 1)/((x − 1)(√x + 1)) = lim  (x − 1)/((x − 1)(√x + 1))
x→1                                       x→1
                                        = lim  1/(√x + 1) = 1/(1 + 1) = 1/2
                                          x→1
```

(b)
```
Substitute: (√9 − 3)/0 = 0/0                  → conjugate √(x + 9) + 3
Top: (√(x + 9) − 3)(√(x + 9) + 3) = (x + 9) − 9 = x

lim  x/(x(√(x + 9) + 3)) = lim  1/(√(x + 9) + 3) = 1/(3 + 3) = 1/6
x→0                        x→0
```
Check: x = 0.01 gives 0.16662; x = −0.01 gives 0.16671. Heading to 0.1667 = 1/6. ✓

**B10.**
```
Substitute: (1/1 − 1)/(1 − 1) = 0/0

1/x − 1 = 1/x − x/x = (1 − x)/x = −(x − 1)/x

So (1/x − 1)/(x − 1) = −(x − 1)/(x(x − 1)) = −1/x       (cancel, x ≠ 1)

lim  (−1/x) = −1/1 = −1
x→1
```
Table: x = 0.99 → −1.0101; x = 1.01 → −0.9901. Heading to −1. ✓

### Section C

**C11.**
```
(a) lim  7/x = 0                                    (7 ÷ a huge number)
    x→∞
(b) lim  (2 + 3/x)/(1 − 1/x) = (2 + 0)/(1 − 0) = 2  (divide by x)
    x→∞
(c) lim  (1/x + 4/x²)/(1 + 1/x²) = (0 + 0)/(1 + 0) = 0     (divide by x²)
    x→∞
```

**C12.**
```
(a) Divide by x²:  lim  (6 − 1/x)/(3 + 5/x²) = (6 − 0)/(3 + 0) = 2
                   x→∞
(b) Divide by x³:  lim  (5/x³ − 2)/(1 + 1/x²) = (0 − 2)/(1 + 0) = −2
                   x→∞
```

**C13.**

(a)

| x | 2.9 | 2.99 | 3.01 | 3.1 |
|---|---|---|---|---|
| 1/(x − 3)² | 100 | 10,000 | 10,000 | 100 |

Both sides grow without end: lim x→3 1/(x − 3)² = **∞**.

(b)

| x | 2.9 | 2.99 | 3.01 | 3.1 |
|---|---|---|---|---|
| 1/(x − 3) | −10 | −100 | 100 | 10 |

```
lim  1/(x − 3) = +∞          lim  1/(x − 3) = −∞
x→3⁺                         x→3⁻
```

(c) In (a), both sides go **up** together, so we can write the limit as ∞ (it still isn't a number). In (b), the two sides go in **opposite** directions: the limit doesn't exist in any sense. **Check both sides!** Both graphs have the **vertical asymptote x = 3**.

**C14.**
```
(a) lim  sin(5x)/x = lim  5 × sin(5x)/(5x) = 5 × 1 = 5
    x→0              x→0
(b) lim  sin x/(2x) = lim  (1/2) × sin x/x = (1/2) × 1 = 1/2
    x→0               x→0
(c) lim  tan x / x = lim  (sin x / cos x)/x = lim  (sin x / x) × (1/cos x)
    x→0              x→0                    x→0
                   = 1 × 1/cos 0 = 1 × 1/1 = 1
```

**C15.**

(a)
```
−1 ≤ sin(1/x) ≤ 1, so |sin(1/x)| ≤ 1
|x sin(1/x)| = |x| × |sin(1/x)| ≤ |x| × 1 = |x|
So −|x| ≤ x sin(1/x) ≤ |x|

As x → 0:  −|x| → 0  and  |x| → 0
Squeeze:   lim  x sin(1/x) = 0
           x→0
```

(b)
```
−1 ≤ sin x ≤ 1
−1/x ≤ (sin x)/x ≤ 1/x          (divide by x: positive for large x, so no flip)

As x → ∞:  −1/x → 0  and  1/x → 0
Squeeze:   lim  (sin x)/x = 0
           x→∞
```
(Compare: sin x / x → 1 as x → **0**, but → 0 as x → **∞**. Where x is going matters!)

### Section D

**D16.**
(a) As t → ∞, (0.5)^(t/8) → 0 (halving again and again), so M(t) → 300 × 0 = **0 mg**. In the long run, all the medicine leaves the ewe's body (but it never quite reaches zero in the model).
(b)
```
C(0) = 100 − 80 × (0.8)⁰ = 100 − 80 = 20%         (it starts at 20%)
lim  C(t) = 100 − 80 × 0 = 100%                   ((0.8)ᵗ → 0)
t→∞
```
The phone heads for **100%**, getting slower and slower as it nears full: just like a real phone.

**D17.**

(a)
```
s(3 + h) − s(3) = 5(3 + h)² − 5(3)²
                = 5(9 + 6h + h²) − 45
                = 45 + 30h + 5h² − 45
                = 30h + 5h²
average speed   = (30h + 5h²)/h = 30 + 5h        (h ≠ 0)
```

(b)

| h | 1 | 0.1 | 0.01 | 0.001 |
|---|---|---|---|---|
| 30 + 5h (m/s) | 35 | 30.5 | 30.05 | 30.005 |

(c) lim h→0 (30 + 5h) = **30 m/s** at exactly t = 3 s. (At t = 2 it was 20 m/s: the stone gains 10 m/s every second.)

**D18.**

(a)
```
chord gradient = ((−1 + h)² − (−1)²)/h
               = (1 − 2h + h² − 1)/h
               = (−2h + h²)/h
               = −2 + h                (h ≠ 0)
lim  (−2 + h) = −2
h→0
```
The steepness of y = x² at x = −1 is **−2** (going **down**, because the curve falls to the left of the bottom).

(b)
```
chord gradient = (2(1 + h)² − 2(1)²)/h
               = (2(1 + 2h + h²) − 2)/h
               = (2 + 4h + 2h² − 2)/h
               = (4h + 2h²)/h
               = 4 + 2h                (h ≠ 0)
lim  (4 + 2h) = 4
h→0
```
The steepness of y = 2x² at x = 1 is **4**.

**D19.**
(a) |(3x − 1) − 5| = |3x − 6| = |3(x − 2)| = 3|x − 2|.
(b) We want 3|x − 2| < ε, so |x − 2| < ε/3. Choose **δ = ε/3**.
(c) δ = 0.3/3 = **0.1**. Check: x = 2.09 is 0.09 from 2 (less than 0.1 ✓). f(2.09) = 3(2.09) − 1 = 6.27 − 1 = 5.27. |5.27 − 5| = 0.27, which is less than 0.3 ✓.

**D20.**

(a)
```
T(0) = 30 + 60 × (0.8)⁰ = 30 + 60 = 90 °C          (starting temperature)
lim  T(t) = 30 + 60 × 0 = 30 °C
t→∞
```
The milk heads for **30 °C**: the temperature of Bibi's warm kitchen. (Handy: about the right warmth for dahi to set!)

(b)
```
Within 0.5 °C of 30:  |T(t) − 30| < 0.5
                      60 × (0.8)ᵗ < 0.5
                           (0.8)ᵗ < 0.5/60 = 1/120
                     t × log 0.8 < log(1/120)
                     t × (−0.09691) < −2.07918
                               t > −2.07918 / −0.09691    (÷ a negative: < flips to >)
                               t > 21.45
```
Round **up**: **22 minutes**.

Check: T(21) = 30 + 60 × 0.8²¹ = 30.55 (0.55 away: not yet). T(22) = 30 + 60 × 0.8²² = 30.44 (0.44 away ✓).

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b) 10** | Substitute: 3² + 1 = 10 |
| 2 | **(c)** | 0/0 is indeterminate: do algebra |
| 3 | **(c) 10** | (x − 5)(x + 5)/(x − 5) = x + 5 → 10 |
| 4 | **(b) 2** | Same power: 4/2 = 2 |
| 5 | **(b) 1** | The famous limit (radians) |
| 6 | **(d)** | Left ≠ right: no limit |
| 7 | **(c) 0** | Halving again and again |
| 8 | **(c) e** | The definition of e |

### Part B (2 marks each)

**B1.**
```
Substitute: (1 − 4 + 3)/(−1 + 1) = 0/0
x² + 4x + 3 = (x + 1)(x + 3)
lim  (x + 1)(x + 3)/(x + 1) = lim  (x + 3) = −1 + 3 = 2          [1 for factorising, 1 for 2]
x→−1                          x→−1
```

**B2.**
```
Substitute: (4 − 4)/(16 − 16) = 0/0                → conjugate √x + 4
lim  (√x − 4)(√x + 4)/((x − 16)(√x + 4)) = lim  1/(√x + 4) = 1/(4 + 4) = 1/8
x→16                                       x→16                        [1 for conjugate, 1 for 1/8]
```

**B3.**
```
Divide by x²:  lim  (5 − 3/x)/(2 + 7/x²) = (5 − 0)/(2 + 0) = 5/2      [1 for dividing, 1 for 5/2]
               x→∞
```

**B4.**
```
lim  f(x) = 3 − 1 = 2          lim  f(x) = 1² + 2 = 3                 [1 for both one-sided limits]
x→1⁻                           x→1⁺
2 ≠ 3, so lim f(x) does not exist.                                    [1]
          x→1
```

**B5.**
```
lim  sin(4x)/x = lim  4 × sin(4x)/(4x) = 4 × 1 = 4                   [1 for the method, 1 for 4]
x→0              x→0
```

### Part C (6 marks)

**(a)** [2 marks]
```
s(1 + h) − s(1) = 5(1 + h)² − 5(1)²
                = 5(1 + 2h + h²) − 5
                = 5 + 10h + 5h² − 5
                = 10h + 5h²
average speed   = (10h + 5h²)/h = 10 + 5h          (h ≠ 0)
```

**(b)** [2 marks: 1 for the table, 1 for the limit]

| h | 0.1 | 0.01 | 0.001 |
|---|---|---|---|
| 10 + 5h (m/s) | 10.5 | 10.05 | 10.005 |

lim h→0 (10 + 5h) = **10 m/s** at exactly t = 1 s.

**(c)** [2 marks: 1 for T, 1 for the speed]
```
Hits the ground when s(T) = 15.5:
5T² = 15.5
 T² = 3.1
  T = √3.1 ≈ 1.76 s

Average speed from T to T + h:
(5(T + h)² − 5T²)/h = (5T² + 10Th + 5h² − 5T²)/h = (10Th + 5h²)/h = 10T + 5h

lim  (10T + 5h) = 10T = 10 × 1.7607 ≈ 17.6 m/s
h→0
```
The walnut hits the ground at about **17.6 m/s** (about 63 km/h). Don't stand under the tree in autumn!

**Notice:** the speed at any time T is **10T**. At T = 1: 10. At T = 2: 20. At T = 3: 30. That's a formula for the speed at **every** moment. Next week, you'll find formulas like this in one line. They are called **derivatives**.
