# Calculus Week 13: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. For definite integrals, the most common mistake is a lost minus sign in ( top ) − ( bottom ): check your brackets first.

**Calculator: radian mode.**

---

## Contents

1. [Day 1: Revision questions](#day-1-revision-questions)
2. [Day 2: Revision questions](#day-2-revision-questions)
3. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
4. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions

**1.** Width (4 − 0)/4 = 1. f(x) = x² + 1: f(0) = 1, f(1) = 2, f(2) = 5, f(3) = 10, f(4) = 17.
```
Left sum  = 1 × (1 + 2 + 5 + 10) = 18
Right sum = 1 × (2 + 5 + 10 + 17) = 34
```
The **right** sum is too big: the curve is increasing, so the height at the right edge is the highest in each strip, and the rectangles stick out above the curve. (The exact value, from Day 2, is 76/3 ≈ 25.33.)

**2.**
```
(a) 2 + 4 + 6 + 8 + 10 = 30
(b) (1 − 1) + (4 − 1) + (9 − 1) + (16 − 1) = 0 + 3 + 8 + 15 = 26
```

**3.** Width 0.2. Right edges: 0.2, 0.4, 0.6, 0.8, 1.
```
0.2 × (0.008 + 0.064 + 0.216 + 0.512 + 1) = 0.2 × 1.8 = 0.36
```
Too **big** (x³ is increasing, so right rectangles stick out). The exact value is ¼ = 0.25.

**4.**
```
(a) A rectangle, 6 wide and 3 high: 18
(b) A triangle, base 4, height 2 × 4 = 8: ½ × 4 × 8 = 16
(c) A trapezium: at x = 1, height 3; at x = 3, height 7; width 2:
    ½ × (3 + 7) × 2 = 10
```

**5.** y = √(4 − x²) is the top half of the circle of radius 2. From 0 to 2, it's a **quarter** circle:
```
¼ × π × 2² = π ≈ 3.14
```

**6.**
```
(a) Positive: sin x is above the axis from 0 to π.
(b) Negative: sin x is below the axis from π to 2π.
(c) Zero: x⁵ is odd; the two halves cancel.
(d) Positive: x² is never below the axis.
```

**7.** The velocity graph is three flat pieces (rectangles):
```
0.5 × 10 + 0 × 5 + 1 × 6 = 5 + 0 + 6 = 11 m
```

---

## Day 2: Revision questions

**1.**
```
(a) [x³/3]₀³ = (27/3) − (0) = 9
(b) [x³ − x²]₁⁴ = (64 − 16) − (1 − 1) = 48
(c) [x⁴/4 + x]₀² = (4 + 2) − (0) = 6
(d) [⅔x^(3/2)]₁⁹ = (⅔ × 27) − (⅔ × 1) = 18 − ⅔ = 52/3 ≈ 17.33
```

**2.**
```
(a) [sin x]₀^(π/2) = (1) − (0) = 1
(b) [½e^(2x)]₀² = (½e⁴) − (½) = ½(e⁴ − 1) ≈ 26.80
(c) [ln x]₁⁴ = (ln 4) − (0) = ln 4 ≈ 1.386
```

**3.**
```
[x³/3 − x]₋₁² = (8/3 − 2) − (−1/3 + 1) = (2/3) − (2/3) = 0
```
**No**, it's not the total area. From −1 to 1, x² − 1 is **below** the axis, so that part counts as negative. It cancels the positive part from 1 to 2 exactly. (The total area is 4/3 + 4/3 = 8/3.)

**4.**
```
(a) 2 × 10 = 20
(b) 10 − 3 = 7
(c) −10
```

**5.**
```
(a) u = x³ + 1, du = 3x² dx. x = 0 → u = 1; x = 1 → u = 2.
    ∫₁² u⁴ du = [u⁵/5]₁² = 32/5 − 1/5 = 31/5 = 6.2
(b) u = x², x dx = ½ du. x = 0 → u = 0; x = 2 → u = 4.
    ½ ∫₀⁴ eᵘ du = ½[eᵘ]₀⁴ = ½(e⁴ − 1) ≈ 26.80
(c) u = sin x, du = cos x dx. x = 0 → u = 0; x = π/2 → u = 1.
    ∫₀¹ u² du = [u³/3]₀¹ = 1/3
```

**6.**
```
∫₀⁴ (3t² − 12t + 15) dt = [t³ − 6t² + 15t]₀⁴ = (64 − 96 + 60) − (0) = 28 m
```
(v is never negative here, because 3t² − 12t + 15 = 3(t − 2)² + 3 ≥ 3. So 28 m is the distance, too.)

**7.**
```
∫₀ᵏ x dx = [x²/2]₀ᵏ = k²/2 − 0 = k²/2
```
The graph of y = x from 0 to k makes a triangle with base k and height k: area ½ × k × k = k²/2 ✓.

---

## Day 4: Practice problems

### Section A

**A1.**
```
(a) 1 + 2 + 3 + 4 + 5 + 6 = 21
(b) 3(1) + 3(4) + 3(9) + 3(16) = 3 + 12 + 27 + 48 = 90
```

**A2.**
```
(a) A rectangle, 5 × 4 = 20
(b) A triangle, base 6, height 3: ½ × 6 × 3 = 9
(c) Two triangles, each ½ × 2 × 2 = 2. Total 4.
```

**A3.** Width 0.5. f(0) = 1, f(0.5) = 1.25, f(1) = 2, f(1.5) = 3.25, f(2) = 5.
```
(a) Left  = 0.5 × (1 + 1.25 + 2 + 3.25) = 0.5 × 7.5 = 3.75
(b) Right = 0.5 × (1.25 + 2 + 3.25 + 5) = 0.5 × 11.5 = 5.75
(c) The left sum is too small: x² + 1 is increasing, so each left height is the lowest in its strip.
(d) [x³/3 + x]₀² = (8/3 + 2) − (0) = 14/3 ≈ 4.667
```

**A4.** Width 0.5. Middles 1.25, 1.75, 2.25, 2.75.
```
0.5 × (1/1.25 + 1/1.75 + 1/2.25 + 1/2.75)
= 0.5 × (0.8 + 0.571429 + 0.444444 + 0.363636)
= 0.5 × 2.179509 = 1.0898
Exact: ln 3 = 1.0986
```
Only 0.009 out (less than 1%) with 4 strips. Midpoints are much better than edges.

**A5.**
```
∫₋₃³ x³ dx = 0                  (x³ is odd)
∫₋₃³ √(9 − x²) dx = ½π(3)² = 9π/2   (half a circle of radius 3)
Total: 9π/2 ≈ 14.14
```

### Section B

**B6.**
```
(a) [x²]₀³ = 9 − 0 = 9
(b) [x⁴/4]₁² = 16/4 − 1/4 = 15/4
(c) [x³/3 + x²/2]₀¹ = (1/3 + 1/2) − 0 = 5/6
(d) [4x^(3/2)]₁⁴ = (4 × 8) − (4 × 1) = 32 − 4 = 28
```

**B7.**
```
(a) [sin x]₀^π = (0) − (0) = 0
(b) [−cos x]₀^(π/3) = (−½) − (−1) = ½
(c) [eˣ]₀^(ln 2) = (2) − (1) = 1
(d) [ln x]₁^(e²) = (2) − (0) = 2
```
In (a), the + part (0 to π/2) and the − part (π/2 to π) cancel.

**B8.**
```
[x³ − 2x² + x]₋₁² = (8 − 8 + 2) − ((−1) − 2 + (−1))
                  = (2) − (−4)
                  = 6
```

**B9.**
```
(a) ∫₀⁶ f = ∫₀² f + ∫₂⁶ f = 5 + (−3) = 2
(b) ∫₆² f = −∫₂⁶ f = −(−3) = 3
(c) 3 × 2 − 2 × 4 = 6 − 8 = −2
```

**B10.**
```
[x² + x]₀ᵏ = k² + k = 12
k² + k − 12 = 0
(k + 4)(k − 3) = 0
k = 3   (k must be positive)
```

### Section C

**C11.**
```
[(2x + 1)⁴/8]₀¹ = (81/8) − (1/8) = 80/8 = 10
```

**C12.**
```
u = x² + 1, x dx = ½ du.  x = 0 → u = 1;  x = 2 → u = 5.
½ ∫₁⁵ u² du = ½ [u³/3]₁⁵ = ½ (125/3 − 1/3) = ½ × 124/3 = 62/3 ≈ 20.67
```

**C13.**
```
u = x², x dx = ½ du.  x = 0 → u = 0;  x = 1 → u = 1.
½ ∫₀¹ eᵘ du = ½ [eᵘ]₀¹ = ½(e − 1) ≈ 0.859
```

**C14.**
```
u = sin x, du = cos x dx.  x = 0 → u = 0;  x = π/2 → u = 1.
∫₀¹ u³ du = [u⁴/4]₀¹ = ¼
```

**C15.**
```
u = x² + 16, x dx = ½ du.  x = 0 → u = 16;  x = 3 → u = 25.
½ ∫₁₆²⁵ u^(−1/2) du = ½ [2u^(1/2)]₁₆²⁵ = [√u]₁₆²⁵ = 5 − 4 = 1
```

### Section D

**D16.**
```
[3t + t²]₀⁴ = (12 + 16) − 0 = 28 m
```

**D17.**
```
(a) ∫₀⁴ 2e^(−0.5t) dt = [−4e^(−0.5t)]₀⁴ = (−4e⁻²) − (−4) = 4 − 4e⁻² ≈ 3.46 litres
(b) As t → ∞, −4e^(−0.5t) → 0. So the total is 0 − (−4) = 4 litres.
```
The bucket holds (at least) 4 litres, and leaks more and more slowly, but never more than 4 L altogether.

**D18.**
```
∫₀⁶⁰ (25 + x/2 − x²/120) dx = [25x + x²/4 − x³/360]₀⁶⁰
  = (1500 + 3600/4 − 216000/360) − 0
  = 1500 + 900 − 600
  = 1800 m²
```
Kaka Ghani's field is **1800 m²**, about half of Baba's 3467 m². **Kaka Ghani** was right: smaller.

**D19.**
```
(a) [2t² − t³/3]₀⁴ = (32 − 64/3) − 0 = 32/3 ≈ 10.67 mm
(b) 32/3 × 30 = 320 litres
```

**D20.**
```
(a) [t³/3 − 2t² + 3t]₀³ = (9 − 18 + 9) − 0 = 0
    The beetle ends where it started.
(b) t² − 4t + 3 = (t − 1)(t − 3) = 0  →  t = 1 s and t = 3 s
(c) From 0 to 1: [t³/3 − 2t² + 3t]₀¹ = 1/3 − 2 + 3 = 4/3   (forwards)
    From 1 to 3: (0) − (4/3) = −4/3                           (backwards)
    Distance = 4/3 + 4/3 = 8/3 ≈ 2.67 cm
```

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | 2 + 4 + 6 = 12 |
| 2 | **(c)** | a rectangle, 2 × 3 |
| 3 | **(a)** | [x³/3]₀¹ = 1/3 |
| 4 | **(c)** | top minus bottom |
| 5 | **(b)** | no width, no area |
| 6 | **(d)** | swapping the limits changes the sign |
| 7 | **(a)** | x³ is odd |
| 8 | **(c)** | [−cos x]₀^π = 1 + 1 |

### Part B (2 marks each)

**B1.**
```
[x⁴ − x²]₁³                                                  (1 mark)
= (81 − 9) − (1 − 1) = 72                                    (1 mark)
```

**B2.** Width 0.5. f(0) = 0, f(0.5) = 0.125, f(1) = 1, f(1.5) = 3.375, f(2) = 8.
```
(a) Left  = 0.5 × (0 + 0.125 + 1 + 3.375) = 0.5 × 4.5 = 2.25     (1 mark)
(b) Right = 0.5 × (0.125 + 1 + 3.375 + 8) = 0.5 × 12.5 = 6.25    (1 mark)
```
(The exact value is 4, between them.)

**B3.**
```
[sin x + 2x]₀^(π/2) = (1 + π) − (0 + 0)                       (1 mark)
= 1 + π ≈ 4.14                                               (1 mark)
```

**B4.**
```
u = x² + 1, du = 2x dx, so 6x dx = 3 du.  Limits: 0 → 1, 1 → 2.   (1 mark)
3 ∫₁² u² du = [u³]₁² = 8 − 1 = 7                               (1 mark)
```

**B5.**
```
[2 ln x]₁^e = (2 ln e) − (2 ln 1)                             (1 mark)
= 2 − 0 = 2                                                  (1 mark)
```

### Part C (6 marks)

**(a)**
```
w(0) = 3,   w(3) = 3 + 3 − 9/6 = 4.5,   w(6) = 3 + 6 − 36/6 = 3     (1 mark)
w'(x) = 1 − x/3 = 0  →  x = 3.   w''(x) = −1/3 < 0: a maximum.       (1 mark)
```

**(b)**
```
∫₀⁶ (3 + x − x²/6) dx = [3x + x²/2 − x³/18]₀⁶                  (1 mark)
= (18 + 18 − 216/18) − 0 = 18 + 18 − 12 = 24 m²               (1 mark)
```

**(c)**
```
w(0) = 3,  w(2) = 3 + 2 − 4/6 = 4.333,  w(4) = 3 + 4 − 16/6 = 4.333
Left sum = 2 × (3 + 4.333 + 4.333) = 2 × 11.667 = 23.33 m²
Off by 24 − 23.33 = 0.67 m² (about 3%)                       (1 mark)
Seeds: 24 ÷ 4 = 6 packets                                    (1 mark)
```
