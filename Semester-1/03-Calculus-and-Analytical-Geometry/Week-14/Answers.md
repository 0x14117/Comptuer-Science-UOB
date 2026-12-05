# Calculus Week 14: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. For areas, check you did top minus bottom. For volumes, check you **squared** f(x).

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
Meet: x² = 2x → x(x − 2) = 0 → x = 0, 2.  Test x = 1: 2x = 2, x² = 1. The line is on top.
∫₀² (2x − x²) dx = [x² − x³/3]₀² = (4 − 8/3) − 0 = 4/3
```

**2.**
```
Meet: 6 − x² = 2 → x² = 4 → x = ±2. The parabola is on top (at x = 0: 6 > 2).
∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3) − (−8 + 8/3) = 16/3 + 16/3 = 32/3
```

**3.**
```
At x = 0.5: x = 0.5 > x³ = 0.125. The line is on top.
∫₀¹ (x − x³) dx = [x²/2 − x⁴/4]₀¹ = 1/2 − 1/4 = 1/4
```

**4.**
```
x² − 4 = 0 at x = 2 (and −2, outside). Split at 2.
∫₀² (x² − 4) dx = [x³/3 − 4x]₀² = (8/3 − 8) − 0 = −16/3      (below the axis)
∫₂³ (x² − 4) dx = (9 − 12) − (8/3 − 8) = −3 + 16/3 = 7/3     (above)
Total area = 16/3 + 7/3 = 23/3 ≈ 7.67
```

**5.**
```
(a) (1/2) × [x³]₀² = (1/2) × 8 = 4
(b) (1/π) × [−cos x]₀^π = (1/π) × 2 = 2/π ≈ 0.637
(c) (1/1) × [eˣ]₀¹ = e − 1 ≈ 1.718
```

**6.**
```
∫₀¹² 16 dt = 192
∫₀¹² 6 sin(πt/12) dt = 6 × [−(12/π) cos(πt/12)]₀¹² = 6 × (12/π)(−cos π + cos 0) = 6 × (12/π) × 2 = 144/π
Average = (192 + 144/π)/12 = 16 + 12/π ≈ 19.8 °C
```

**7.**
```
Average width = 1800 ÷ 60 = 30 m
```

---

## Day 2: Revision questions

**1.**
```
V = π ∫₀³ x² dx = π [x³/3]₀³ = 9π ≈ 28.3
```
It's a **cone**, with radius 3 (at x = 3) and height 3: ⅓π(3²)(3) = 9π ✓.

**2.**
```
V = π ∫₀¹ (x²)² dx = π ∫₀¹ x⁴ dx = π [x⁵/5]₀¹ = π/5 ≈ 0.628
```

**3.**
```
V = π ∫₀² (2√x)² dx = π ∫₀² 4x dx = π [2x²]₀² = 8π ≈ 25.1
```

**4.**
```
V = π ∫₀¹ (eˣ)² dx = π ∫₀¹ e^(2x) dx = π [½e^(2x)]₀¹ = (π/2)(e² − 1) ≈ 10.04
```

**5.** h = 0.5. Values of x³ at 0, 0.5, 1, 1.5, 2: 0, 0.125, 1, 3.375, 8.
```
≈ 0.25 × [0 + 2(0.125 + 1 + 3.375) + 8] = 0.25 × [8 + 9] = 0.25 × 17 = 4.25
Exact: [x⁴/4]₀² = 4
```
Too **big**: x³ bends upwards (concave up) here, so the straight tops of the trapezia lie **above** the curve.

**6.** h = 0.5. Values of 1/x at 1, 1.5, 2, 2.5, 3: 1, 0.666667, 0.5, 0.4, 0.333333.
```
≈ 0.25 × [1 + 2(0.666667 + 0.5 + 0.4) + 0.333333]
= 0.25 × [1.333333 + 3.133333]
= 0.25 × 4.466667 = 1.1167
Exact: ln 3 = 1.0986
```
A little too big (1/x is concave up).

**7.** h = 10. Areas πr²: 100π, 144π, 196π, 256π.
```
V ≈ (10/2) × [100π + 2(144π + 196π) + 256π] = 5 × 1036π = 5180π ≈ 16 273 cm³ ≈ 16.3 litres
```

---

## Day 4: Practice problems

### Section A

**A1.**
```
Meet: x² = 4, x = ±2. y = 4 on top.
∫₋₂² (4 − x²) dx = [4x − x³/3]₋₂² = (8 − 8/3) − (−8 + 8/3) = 16/3 + 16/3 = 32/3 ≈ 10.67
```

**A2.**
```
∫₀¹ (x − x³) dx = [x²/2 − x⁴/4]₀¹ = 1/2 − 1/4 = 1/4
```

**A3.**
```
Meet: x² = x + 6 → (x − 3)(x + 2) = 0 → x = −2, 3. Line on top.
∫₋₂³ (x + 6 − x²) dx = [x²/2 + 6x − x³/3]₋₂³
  = (9/2 + 18 − 9) − (2 − 12 + 8/3)
  = (13.5) − (−22/3)
  = 13.5 + 7.333 = 125/6 ≈ 20.83
```

**A4.**
```
x³ − 4x = x(x − 2)(x + 2) = 0 at −2, 0, 2.
∫₋₂⁰ (x³ − 4x) dx = [x⁴/4 − 2x²]₋₂⁰ = (0) − (4 − 8) = 4      (above the axis)
∫₀² (x³ − 4x) dx = (4 − 8) − (0) = −4                        (below)
Total area = 4 + 4 = 8
∫₋₂² (x³ − 4x) dx = 4 + (−4) = 0
```
The plain integral is 0 because the function is **odd**: the piece above the axis and the piece below cancel. The total area counts both as positive.

**A5.**
```
cos x is on top from 0 to π/4 (they meet at π/4).
∫₀^(π/4) (cos x − sin x) dx = [sin x + cos x]₀^(π/4)
  = (√2/2 + √2/2) − (0 + 1)
  = √2 − 1 ≈ 0.414
```

### Section B

**B6.**
```
(1/4) × [x² + x]₀⁴ = (1/4) × 20 = 5.     f(2) = 5 ✓
```
For a **straight line**, the bit above the middle value on one side exactly balances the bit below on the other, so the average is the middle value.

**B7.**
```
(a) (1/2) × [x⁴/4]₀² = (1/2) × 4 = 2
(b) (1/4) × [⅔x^(3/2)]₀⁴ = (1/4) × ⅔ × 8 = 4/3 ≈ 1.33
```

**B8.**
```
(1/(π/2)) × [sin x]₀^(π/2) = (2/π) × 1 = 2/π ≈ 0.637
```

**B9.**
```
∫₀²⁰ (25 + 70e^(−0.05t)) dt = [25t − 1400e^(−0.05t)]₀²⁰
  = (500 − 1400e⁻¹) − (0 − 1400)
  = 500 − 515.03 + 1400
  = 1384.97
Average = 1384.97 ÷ 20 ≈ 69.2 °C
```

**B10.**
```
(1/c) × [x³/3]₀ᶜ = (1/c) × c³/3 = c²/3 = 12
c² = 36,  c = 6
```

### Section C

**C11.**
```
A cylinder, radius 3, length 5.
V = π ∫₀⁵ 3² dx = π [9x]₀⁵ = 45π ≈ 141.4
Check: πr²h = π × 9 × 5 = 45π ✓
```

**C12.**
```
V = π ∫₀² x⁴ dx = π [x⁵/5]₀² = 32π/5 ≈ 20.1
```

**C13.**
```
V = π ∫₁³ x⁻² dx = π [−1/x]₁³ = π(−1/3 − (−1)) = 2π/3 ≈ 2.09
```
(If you got π ln 3, you forgot to square: Zarak's half mark.)

**C14.**
```
V = π ∫₀^π sin x dx = π [−cos x]₀^π = π(1 + 1) = 2π ≈ 6.28
```

**C15.**
```
(a) V = π ∫₀¹⁰ (100 − x²) dx = π [100x − x³/3]₀¹⁰ = π(1000 − 333.33) = 2000π/3 ≈ 2094 cm³
(b) V = π [100x − x³/3]₅¹⁰ = π[(1000 − 333.33) − (500 − 41.67)] = π(666.67 − 458.33)
      = 625π/3 ≈ 654.5 cm³
(c) (625π/3) ÷ (2000π/3) = 625/2000 = 0.3125
```
Exactly the same fraction as Bibi's bowl (0.3125)! For **any** hemisphere, filling it to half its depth fills **31.25%** of it. The size doesn't matter, only the shape.

### Section D

**D16.**
```
h = 0.5. Values 0, 0.25, 1, 2.25, 4.
≈ 0.25 × [0 + 2(0.25 + 1 + 2.25) + 4] = 0.25 × 11 = 2.75
Exact 8/3 ≈ 2.667. Too big (x² is concave up).
```

**D17.**
```
h = 2. Distance = ∫₀¹⁰ v dt ≈ (2/2) × [0 + 2(3 + 5 + 6 + 6) + 5] = 1 × 45 = 45 m
```

**D18.**
```
h = 0.25.
x:            0      0.25      0.5       0.75      1
√(1 + x³):    1      1.007782  1.060660  1.192424  1.414214
≈ 0.125 × [1 + 2(1.007782 + 1.060660 + 1.192424) + 1.414214]
= 0.125 × [2.414214 + 6.521732]
= 0.125 × 8.935946 ≈ 1.117
```
(With many strips, the value is 1.1114.)

**D19.**
```
h = π/4. Values 0, 0.707107, 1, 0.707107, 0. Factors 1, 4, 2, 4, 1.
≈ (π/12) × [0 + 4(0.707107) + 2(1) + 4(0.707107) + 0]
= (π/12) × 7.656854 ≈ 2.0046
Exact: 2. Only 0.2% out with 4 strips.
```

**D20.**
```
(a) h = 1. Depths 0, 0.4, 0.7, 0.8, 0.6, 0.3, 0. Factors 1, 4, 2, 4, 2, 4, 1.
    ≈ (1/3) × [0 + 4(0.4) + 2(0.7) + 4(0.8) + 2(0.6) + 4(0.3) + 0]
    = (1/3) × [1.6 + 1.4 + 3.2 + 1.2 + 1.2]
    = (1/3) × 8.6 ≈ 2.867 m²
(b) 2.867 × 0.5 ≈ 1.43 m³ per second
(c) 1.43 × 1000 × 60 ≈ 86 000 litres per minute
```

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(b)** | top minus bottom |
| 2 | **(c)** | area ÷ width |
| 3 | **(c)** | discs: π × radius² |
| 4 | **(c)** | 1/2 − 1/3 |
| 5 | **(a)** | a flat line's average is itself |
| 6 | **(b)** | ends once, middles twice, times h/2 |
| 7 | **(b)** | a cylinder: π × 2² × 3 |
| 8 | **(c)** | 2 + 2 |

### Part B (2 marks each)

**B1.**
```
Meet: x² = 2x → x = 0, 2. Line on top.                          (1 mark)
∫₀² (2x − x²) dx = [x² − x³/3]₀² = 4 − 8/3 = 4/3                 (1 mark)
```

**B2.**
```
∫₀³ (x² + 1) dx = [x³/3 + x]₀³ = 9 + 3 = 12                      (1 mark)
Average = 12 ÷ 3 = 4                                            (1 mark)
```

**B3.**
```
V = π ∫₀³ (2x)² dx = π ∫₀³ 4x² dx = π [4x³/3]₀³ = 36π ≈ 113.1     (1 mark)
Cone: radius 2 × 3 = 6, height 3: ⅓π(36)(3) = 36π ✓              (1 mark)
```

**B4.**
```
h = 0.5. Values 1, 0.4444, 0.25, 0.16, 0.1111.
≈ 0.25 × [1 + 2(0.4444 + 0.25 + 0.16) + 0.1111] = 0.25 × 2.82 = 0.705   (1 mark)
Exact: [−1/x]₁³ = −1/3 + 1 = 2/3 ≈ 0.667. The rule is a bit too big.    (1 mark)
```

**B5.**
```
x² − 2x = x(x − 2) = 0 at 0 and 2. Split at 2.
∫₀² (x² − 2x) dx = [x³/3 − x²]₀² = 8/3 − 4 = −4/3     (below)
∫₂³ (x² − 2x) dx = (9 − 9) − (8/3 − 4) = 4/3            (above)     (1 mark)
Total area = 4/3 + 4/3 = 8/3                                         (1 mark)
```

### Part C (6 marks)

**(a)**
```
r(0) = 3 cm,  r(8) = 3 + 1.6 = 4.6 cm                          (1 mark)
V = π ∫₀⁸ (3 + 0.2x)² dx                                        (1 mark)
```

**(b)**
```
(3 + 0.2x)² = 9 + 1.2x + 0.04x²
V = π [9x + 0.6x² + 0.04x³/3]₀⁸
  = π (72 + 38.4 + 6.827) = 117.227π ≈ 368 cm³                  (2 marks)
```

**(c)**
```
Radii at 0, 4, 8: 3, 3.8, 4.6.  Areas: 9π, 14.44π, 21.16π.
T = (4/2) × [9π + 2(14.44π) + 21.16π] = 2 × 59.04π = 118.08π ≈ 371 cm³
```
A little too **big** (by about 3 cm³): πr² grows like a parabola that bends upwards, so the straight tops sit above it. (1 mark)
```
2000 ÷ 368 ≈ 5.4  →  5 full cups from one kettle               (1 mark)
```
