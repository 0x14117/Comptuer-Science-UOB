# Calculus Week 10: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Many derivatives can be written in more than one correct form (2 sin x cos x or sin 2x; 1/cos²x or sec²x): both are right.

**Calculator: radian mode.** On the calculator, **ln** is the natural log (base e). **log** is base 10.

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
(a) Outside u⁴, inside 2x − 7 (derivative 2):
    4(2x − 7)³ × 2 = 8(2x − 7)³
(b) Outside u⁵, inside x³ + 1 (derivative 3x²):
    5(x³ + 1)⁴ × 3x² = 15x²(x³ + 1)⁴
(c) Outside u³, inside 1 − 4x (derivative −4):
    3(1 − 4x)² × (−4) = −12(1 − 4x)²
```

**2.**
```
(a) (3x + 1)^(1/2)  →  ½(3x + 1)^(−1/2) × 3 = 3 / (2√(3x + 1))
(b) (x² + 4)⁻¹      →  −1(x² + 4)⁻² × 2x  = −2x / (x² + 4)²
(c) 6(5 − x)⁻²      →  6 × (−2)(5 − x)⁻³ × (−1) = 12 / (5 − x)³
```
In (c), two minus signs: one from the power, one from the inside. They cancel.

**3.**
```
dy/dx = 4(x² − 3x)³ × (2x − 3)
At x = 1: x² − 3x = 1 − 3 = −2, and 2x − 3 = −1.
dy/dx = 4 × (−2)³ × (−1) = 4 × (−8) × (−1) = 32
```

**4.** u = x², u' = 2x; v = (3x − 1)⁴, v' = 4(3x − 1)³ × 3 = 12(3x − 1)³.
```
dy/dx = 2x(3x − 1)⁴ + x² × 12(3x − 1)³
      = 2x(3x − 1)³ [ (3x − 1) + 6x ]
      = 2x(3x − 1)³(9x − 1)
```

**5.** u = (2x + 1)², u' = 2(2x + 1) × 2 = 4(2x + 1); v = x − 1, v' = 1.
```
dy/dx = [ 4(2x + 1)(x − 1) − (2x + 1)² × 1 ] / (x − 1)²
      = (2x + 1)[ 4(x − 1) − (2x + 1) ] / (x − 1)²
      = (2x + 1)(4x − 4 − 2x − 1) / (x − 1)²
      = (2x + 1)(2x − 5) / (x − 1)²
```

**6.**
```
y = (x² + 9)^(1/2)
dy/dx = ½(x² + 9)^(−1/2) × 2x = x / √(x² + 9)
At x = 4: y = √25 = 5, gradient = 4/5 = 0.8
Tangent: y − 5 = 0.8(x − 4)
         y = 0.8x + 1.8
```

**7.** Area A = s². Chain rule with time:
```
dA/dt = (dA/ds) × (ds/dt) = 2s × 0.2
At s = 5: dA/dt = 2 × 5 × 0.2 = 2 cm² per minute
```

---

## Day 2: Revision questions

**1.**
```
(a) cos(5x) × 5 = 5 cos(5x)
(b) −sin(3x − 1) × 3 = −3 sin(3x − 1)
(c) 4 × 1/cos²x = 4/cos²x
(d) Product rule, u = sin x, v = cos x:
    cos x × cos x + sin x × (−sin x) = cos²x − sin²x
```

**2.**
```
(a) 4e^(4x)
(b) 3 × (−1)e^(−x) = −3e^(−x)
(c) e^(x³) × 3x² = 3x²e^(x³)
(d) Product rule: 2x eˣ + x² eˣ = xeˣ(x + 2)
```

**3.**
```
(a) 1/(3x + 2) × 3 = 3/(3x + 2)
(b) ln(x²) = 2 ln x, so the derivative is 2/x.
    (Or chain rule: 1/x² × 2x = 2/x. Same.)
(c) Quotient rule, u = eˣ, v = x:
    (eˣ × x − eˣ × 1)/x² = eˣ(x − 1)/x²
(d) 2ˣ ln 2
```

**4.**
```
M'(t) = 300 × (0.5)^(t/8) × ln 0.5 × (1/8)
      = −(300 ln 2 / 8) × (0.5)^(t/8)
      ≈ −37.49 × (0.5)^(t/8)
M'(0) = −300 × 0.693147 / 8 ≈ −25.99 mg per hour
```
Week 7's estimate (D20, with h = 0.01) was −25.98. Very close, but the exact answer is better: −25.99, and now we know where it comes from.

**5.**
```
dy/dx = 1 − cos x
At x = 0: 1 − cos 0 = 1 − 1 = 0
At x = π: 1 − cos π = 1 − (−1) = 2
Flat: 1 − cos x = 0, so cos x = 1, so x = 0 or x = 2π.
```

**6.**
```
2x + 2y dy/dx = 0
dy/dx = −x/y
At (5, 12): dy/dx = −5/12
Tangent: y − 12 = −(5/12)(x − 5)
         12y − 144 = −5x + 25
         5x + 12y = 169
```
(Or y = −(5/12)x + 169/12. Check: 5 × 5 + 12 × 12 = 25 + 144 = 169 ✓)

**7.**
```
2x − 2y dy/dx = 0
dy/dx = x/y
At (5, 3): dy/dx = 5/3
```
(Check the point: 25 − 9 = 16 ✓)

---

## Day 4: Practice problems

### Section A

**A1.**
```
(a) 4(x + 3)³ × 1 = 4(x + 3)³
(b) 5(2x − 1)⁴ × 2 = 10(2x − 1)⁴
(c) 3(5 − x)² × (−1) = −3(5 − x)²
```

**A2.**
```
(a) (4x + 1)^(1/2)  →  ½(4x + 1)^(−1/2) × 4 = 2/√(4x + 1)
(b) (3x + 2)⁻¹      →  −1(3x + 2)⁻² × 3 = −3/(3x + 2)²
```

**A3.**
```
dy/dx = 3(x² + 2x)² × (2x + 2)
At x = 1: x² + 2x = 3, and 2x + 2 = 4.
dy/dx = 3 × 9 × 4 = 108
```

**A4.** u = x, u' = 1; v = (x + 1)⁴, v' = 4(x + 1)³.
```
dy/dx = 1 × (x + 1)⁴ + x × 4(x + 1)³
      = (x + 1)³ [ (x + 1) + 4x ]
      = (x + 1)³(5x + 1)
```

**A5.** u = (x + 1)², u' = 2(x + 1); v = x² + 1, v' = 2x.
```
dy/dx = [ 2(x + 1)(x² + 1) − (x + 1)² × 2x ] / (x² + 1)²
      = 2(x + 1)[ (x² + 1) − x(x + 1) ] / (x² + 1)²
      = 2(x + 1)(x² + 1 − x² − x) / (x² + 1)²
      = 2(x + 1)(1 − x) / (x² + 1)²
      = 2(1 − x²) / (x² + 1)²
```
Gradient zero: 1 − x² = 0, so **x = 1 or x = −1**. (The bottom is never zero.)
At x = 1: y = 4/2 = 2. At x = −1: y = 0/2 = 0. So the flat points are (1, 2) and (−1, 0).

### Section B

**B6.**
```
(a) 3 cos x
(b) −sin(4x) × 4 = −4 sin(4x)
(c) cos(x/2) × ½ = ½ cos(x/2)
(d) 1/cos²(2x) × 2 = 2/cos²(2x)
```

**B7.**
```
(a) u = x², v = sin x:  2x sin x + x² cos x
(b) u = sin x, v = x:   (cos x × x − sin x × 1)/x² = (x cos x − sin x)/x²
```

**B8.**
```
(a) (sin x)³: 3(sin x)² × cos x = 3 sin²x cos x
(b) (cos 3x)²: three layers: the square, the cos, the 3x.
    2 cos(3x) × (−sin(3x)) × 3 = −6 sin(3x) cos(3x)
```
If you got −2 sin(3x) cos(3x), you forgot the 3 from the innermost layer. That's Zarak's mistake. Count the layers.

**B9.**
```
dy/dx = cos x − sin x
Flat: cos x − sin x = 0
      sin x = cos x
      tan x = 1
x = π/4 or x = 5π/4      (0 ≤ x ≤ 2π)
At x = π/4:  y = √2/2 + √2/2 = √2 ≈ 1.414
At x = 5π/4: y = −√2/2 − √2/2 = −√2 ≈ −1.414
```

**B10.**
```
(a) v(t) = 0.5 × (−sin 4t) × 4 = −2 sin(4t) m/s
    a(t) = −2 cos(4t) × 4 = −8 cos(4t) m/s²
(b) −16 x(t) = −16 × 0.5 cos(4t) = −8 cos(4t) = a(t) ✓
(c) Speed = |v| = 2|sin 4t|. The biggest value of |sin| is 1,
    so the greatest speed is 2 m/s.
    Then sin(4t) = ±1, so cos(4t) = 0, so x = 0.
```
The weight is fastest **in the middle**, exactly like Laila's swing. (And from (b), its acceleration is zero there.)

### Section C

**C11.**
```
(a) 5e^(5x)
(b) 4 × (−2)e^(−2x) = −8e^(−2x)
(c) ln(7x) = ln 7 + ln x, so the derivative is 0 + 1/x = 1/x
(d) 3ˣ ln 3
```

**C12.**
```
(a) u = x, v = e^(2x):  1 × e^(2x) + x × 2e^(2x) = e^(2x)(1 + 2x)
(b) 1/(x² + 4) × 2x = 2x/(x² + 4)
(c) u = eˣ, v = 1 + eˣ:
    [ eˣ(1 + eˣ) − eˣ × eˣ ] / (1 + eˣ)²
    = (eˣ + e²ˣ − e²ˣ) / (1 + eˣ)²
    = eˣ / (1 + eˣ)²
```

**C13.**
```
dy/dx = 1 × ln x + x × 1/x = ln x + 1
Flat: ln x + 1 = 0
      ln x = −1
      x = e⁻¹ = 1/e ≈ 0.368
y = (1/e) × ln(1/e) = (1/e) × (−1) = −1/e ≈ −0.368
```
The flat point is (1/e, −1/e) ≈ (0.368, −0.368).

**C14.**
```
(a) dy/dx = e^(−x²) × (−2x) = −2x e^(−x²)
    Product rule, u = −2x, v = e^(−x²):
    d²y/dx² = −2 × e^(−x²) + (−2x) × (−2x e^(−x²))
            = −2e^(−x²) + 4x² e^(−x²)
            = (4x² − 2) e^(−x²)
(b) −2x e^(−x²) = 0. e^(−x²) is never 0, so x = 0.
    The curve is flat at (0, 1).
(c) (4x² − 2) e^(−x²) = 0, so 4x² = 2, x² = ½,
    x = ±1/√2 ≈ ±0.707
```
This is the famous **bell curve** shape. You'll meet it again in Statistics.

**C15.**
```
(a) y = (1/ln 10) × ln x
    dy/dx = (1/ln 10) × (1/x) = 1/(x ln 10)
(b) At x = 10: 1/(10 × ln 10) = 1/(10 × 2.302585) ≈ 0.0434
```
If you got 0.1, you used **log** 10 (which is 1) instead of **ln** 10. Zarak did this too.

### Section D

**D16.**
```
(a) N'(t) = 500 × 0.3 e^(0.3t) = 150 e^(0.3t)
(b) N'(0) = 150 × 1 = 150 bacteria per hour
    N'(5) = 150 × e^1.5 = 150 × 4.4817 ≈ 672.3 bacteria per hour
(c) N'(t) = 150 e^(0.3t) = 0.3 × 500 e^(0.3t) = 0.3 × N(t)
```
(t in hours.) Meaning: at every moment, the bacteria grow at **30% of how many there are, per hour**. The more there are, the faster they grow.

**D17.**
```
(a) dT/dt = 70 × (−0.05) e^(−0.05t) = −3.5 e^(−0.05t) °C per minute
(b) At t = 0: −3.5 × 1 = −3.5. Cooling at 3.5 °C per minute.
(c) −3.5 e^(−0.05t) = −1
    e^(−0.05t) = 1/3.5
    −0.05t = ln(1/3.5) = −ln 3.5 = −1.25276
    t = 1.25276 / 0.05 ≈ 25.06 minutes
```

**D18.**
```
2x + 2y dy/dx = 0, so dy/dx = −x/y
At (6, −8): dy/dx = −6/(−8) = 3/4
Tangent: y − (−8) = ¾(x − 6)
         y + 8 = 0.75x − 4.5
         y = 0.75x − 12.5
```
(Or 3x − 4y = 50. Check: 3 × 6 − 4 × (−8) = 18 + 32 = 50 ✓)

**D19.**
```
(a) y + x dy/dx = 0
    dy/dx = −y/x
    At (3, 4): dy/dx = −4/3
(b) 2x + 3(y + x dy/dx) + 2y dy/dx = 0
    2x + 3y + (3x + 2y) dy/dx = 0
    dy/dx = −(2x + 3y)/(3x + 2y)
    At (1, 2): dy/dx = −(2 + 6)/(3 + 4) = −8/7
```
(Check (a) another way: y = 12/x, dy/dx = −12/x² = −12/9 = −4/3 ✓)

**D20.**
```
(a) 2x (dx/dt) + 2y (dy/dt) = 0
    so x (dx/dt) + y (dy/dt) = 0
(b) x = 3, y = √(25 − 9) = 4, dx/dt = 0.3
    3 × 0.3 + 4 × dy/dt = 0
    dy/dt = −0.9/4 = −0.225 m/s
(c) x = 4, y = 3, dx/dt = 0.3
    4 × 0.3 + 3 × dy/dt = 0
    dy/dt = −1.2/3 = −0.4 m/s
```
The top slides down at 22.5 cm/s, then 40 cm/s. The bottom moves at a steady speed, but the top goes **faster and faster** as it gets lower. (As y → 0, dy/dt blows up, like the shadow at sunset.)

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | 3(2x + 1)² × 2 = 6(2x + 1)² |
| 2 | **(b)** | sin goes to cos |
| 3 | **(a)** | −sin(2x) × 2 |
| 4 | **(c)** | (e^(kx))' = ke^(kx) |
| 5 | **(b)** | 1/x |
| 6 | **(c)** | ln(5x) = ln 5 + ln x, derivative 1/x |
| 7 | **(c)** | (aˣ)' = aˣ ln a |
| 8 | **(a)** | 2x + 2y dy/dx = 0, so dy/dx = −x/y |

### Part B (2 marks each)

**B1.**
```
y = (x² + 5)^(1/2)
dy/dx = ½(x² + 5)^(−1/2) × 2x = x/√(x² + 5)          (1 mark)
At x = 2: 2/√9 = 2/3 ≈ 0.667                          (1 mark)
```

**B2.** u = x², u' = 2x; v = e^(3x), v' = 3e^(3x).
```
dy/dx = 2x e^(3x) + x² × 3e^(3x)                      (1 mark)
      = x e^(3x)(2 + 3x)                              (1 mark)
```

**B3.** Three layers: the square, the sin, the 2x.
```
y = (sin 2x)²
dy/dx = 2 sin(2x) × cos(2x) × 2                       (1 mark for the first two layers)
      = 4 sin(2x) cos(2x)                             (1 mark for the × 2)
```
(Also right: 2 sin(4x), using 2 sin A cos A = sin 2A.)

**B4.**
```
dy/dx = 2e^(2x). At x = 0: gradient = 2e⁰ = 2.        (1 mark)
Point: y = e⁰ = 1, so (0, 1).
Tangent: y − 1 = 2(x − 0), so y = 2x + 1             (1 mark)
```

**B5.**
```
2x + (y + x dy/dx) + 2y dy/dx = 0                    (1 mark)
(x + 2y) dy/dx = −(2x + y)
dy/dx = −(2x + y)/(x + 2y)
At (1, 2): dy/dx = −(2 + 2)/(1 + 4) = −4/5 = −0.8     (1 mark)
```

### Part C (6 marks)

**(a)**
```
T(0) = 20 + 180 × e⁰ = 20 + 180 = 200 °C              (1 mark)
dT/dt = 180 × (−0.1) e^(−0.1t) = −18 e^(−0.1t)        (1 mark)
```

**(b)**
```
At t = 0:  dT/dt = −18 × 1 = −18 °C per minute        (1 mark)
At t = 10: dT/dt = −18 e^(−1) = −18 × 0.36788
                 ≈ −6.62 °C per minute                (1 mark)
```
It's cooling at 18 °C a minute at first, and only 6.62 °C a minute after 10 minutes.

**(c)**
```
T − 20 = 180 e^(−0.1t)
−0.1(T − 20) = −0.1 × 180 e^(−0.1t) = −18 e^(−0.1t) = dT/dt ✓
```
In words: the tandoor cools at a rate **proportional to how much hotter it is than the air** (20 °C). The hotter it is, the faster it cools. (1 mark, for the proof and the words)
```
−18 e^(−0.1t) = −3
e^(−0.1t) = 3/18 = 1/6
−0.1t = ln(1/6) = −ln 6
t = 10 ln 6 ≈ 17.92 minutes
T = 20 + 180 × (1/6) = 20 + 30 = 50 °C                 (1 mark)
```
(Check: −0.1 × (50 − 20) = −3 ✓)
