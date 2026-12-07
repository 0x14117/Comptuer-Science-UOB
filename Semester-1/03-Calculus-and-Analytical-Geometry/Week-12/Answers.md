# Calculus Week 12: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Mark your **working**, not just the last number. If your answer is wrong, find the **first line** where your working is different from the working here. Answers can look different and still be right: ⅔x^(3/2) and ⅔x√x are the same. And **check** any answer by differentiating it.

**Every indefinite integral needs + C.** A missing + C is half a mark lost.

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
(a) x⁶/6 + C
(b) 8 × x⁴/4 + C = 2x⁴ + C
(c) 7x + C
(d) x⁻³/(−3) + C = −1/(3x³) + C
```

**2.**
```
∫ (3x² + 4x − 1) dx = 3 × x³/3 + 4 × x²/2 − x + C = x³ + 2x² − x + C
Check: (x³ + 2x² − x + C)' = 3x² + 4x − 1 ✓
```

**3.**
```
(a) ∫ 6x^(1/2) dx = 6 × x^(3/2)/(3/2) + C = 6 × ⅔ x^(3/2) + C = 4x^(3/2) + C
(b) ∫ 2x⁻² dx = 2 × x⁻¹/(−1) + C = −2/x + C
(c) ∫ (x² + 3x) dx = x³/3 + 3x²/2 + C
(d) ∫ (x³/x² + 2/x²) dx = ∫ (x + 2x⁻²) dx = x²/2 − 2/x + C
```

**4.**
```
(a) 5 sin x + C
(b) 2 × (−cos x) + C = −2 cos x + C
(c) e^(4x)/4 + C
(d) 3 ln|x| + C
```

**5.**
```
(a) sin(3x)/3 + C
(b) −cos(x/2) ÷ ½ + C = −2 cos(x/2) + C
(c) eˣ − e^(−x)/(−1) + C = eˣ + e^(−x) + C
```

**6.**
```
y = ∫ (4x − 3) dx = 2x² − 3x + C
At (1, 6):  6 = 2 − 3 + C,  so C = 7
y = 2x² − 3x + 7
```

**7.**
```
v(t) = ∫ −10 dt = −10t + C₁.   v(0) = 0, so C₁ = 0.   v(t) = −10t
y(t) = ∫ −10t dt = −5t² + C₂.  y(0) = 45, so C₂ = 45.  y(t) = 45 − 5t²
Ground: 45 − 5t² = 0, t² = 9, t = 3 s
```
It hits the ground after **3 seconds**, at v(3) = −30 m/s (30 m/s downwards).

---

## Day 2: Revision questions

**1.**
```
(a) u = x³ + 2, du = 3x² dx.
    ∫ u⁴ du = u⁵/5 + C = (x³ + 2)⁵/5 + C
(b) u = x² − 1, du = 2x dx, so x dx = ½ du.
    ½ ∫ u⁶ du = u⁷/14 + C = (x² − 1)⁷/14 + C
(c) u = x⁴ + 1, du = 4x³ dx.
    ∫ u^(1/2) du = ⅔ u^(3/2) + C = ⅔(x⁴ + 1)^(3/2) + C
```

**2.**
```
(a) (2x + 5)⁵/5 ÷ 2 + C = (2x + 5)⁵/10 + C
(b) (4x + 1)^(3/2)/(3/2) ÷ 4 + C = ⅔ × ¼ (4x + 1)^(3/2) + C = (4x + 1)^(3/2)/6 + C
(c) −cos(3x + 2)/3 + C
(d) e^(1 − 2x)/(−2) + C = −½e^(1 − 2x) + C
```

**3.**
```
(a) u = 3x², du = 6x dx.  ∫ eᵘ du = eᵘ + C = e^(3x²) + C
(b) u = sin x, du = cos x dx.  ∫ eᵘ du = e^(sin x) + C
(c) u = cos x, du = −sin x dx, so sin x dx = −du.
    −∫ u⁴ du = −u⁵/5 + C = −cos⁵x/5 + C
```

**4.**
```
(a) The top 2x is the derivative of x² + 5:  ln(x² + 5) + C
(b) The top 2x + 3 is the derivative of x² + 3x + 1:  ln|x² + 3x + 1| + C
(c) The derivative of x³ + 8 is 3x². We have x², so:
    ⅓ ∫ 3x²/(x³ + 8) dx = ⅓ ln|x³ + 8| + C
```

**5.**
```
∫ tan x dx = ∫ sin x/cos x dx
u = cos x, du = −sin x dx, so sin x dx = −du
= −∫ 1/u du = −ln|u| + C = −ln|cos x| + C
```

**6.**
```
y = ∫ x(x² + 1)³ dx.  u = x² + 1, x dx = ½ du.
y = ½ ∫ u³ du = u⁴/8 + C = (x² + 1)⁴/8 + C
At (0, 2):  2 = 1/8 + C,  so C = 15/8
y = (x² + 1)⁴/8 + 15/8
```

**7.** With u = x² + 1, du = 2x dx. But there's **no x** outside the bracket to make the du, so an x would be left over. Instead, multiply it out:
```
(x² + 1)³ = x⁶ + 3x⁴ + 3x² + 1
∫ (x⁶ + 3x⁴ + 3x² + 1) dx = x⁷/7 + 3x⁵/5 + x³ + x + C
```

---

## Day 4: Practice problems

### Section A

**A1.**
```
(a) x⁷/7 + C
(b) 5 × x⁵/5 + C = x⁵ + C
(c) x⁴ − 3x² + 2x + C
(d) 9x + C
```

**A2.**
```
(a) ∫ x⁻² dx = x⁻¹/(−1) + C = −1/x + C
(b) ∫ 3x^(1/2) dx = 3 × ⅔ x^(3/2) + C = 2x^(3/2) + C
(c) ∫ x^(−1/2) dx = x^(1/2)/(½) + C = 2√x + C
```

**A3.**
```
∫ (x² − x − 6) dx = x³/3 − x²/2 − 6x + C
```

**A4.**
```
(a) ∫ (2x² − 5) dx = 2x³/3 − 5x + C
(b) ∫ (x^(3/2) + 4x^(−1/2)) dx = x^(5/2)/(5/2) + 4 × x^(1/2)/(½) + C
                               = ⅖ x^(5/2) + 8√x + C
```

**A5.**
```
f(x) = ∫ (6x² − 2x + 1) dx = 2x³ − x² + x + C
f(1) = 4:  2 − 1 + 1 + C = 4,  so C = 2
f(x) = 2x³ − x² + x + 2
```

### Section B

**B6.**
```
(a) 4 sin x + C     (b) −3 cos x + C     (c) 2eˣ + C     (d) 5 ln|x| + C
```

**B7.**
```
(a) e^(6x)/6 + C
(b) sin(5x)/5 + C
(c) −cos(πx)/π + C
(d) 8 × e^(−4x)/(−4) + C = −2e^(−4x) + C
```

**B8.**
```
(eˣ + 1)² = e^(2x) + 2eˣ + 1
∫ (e^(2x) + 2eˣ + 1) dx = ½e^(2x) + 2eˣ + x + C
```

**B9.**
```
y = ∫ (cos x + 2x) dx = sin x + x² + C
At (0, 3):  3 = 0 + 0 + C,  so C = 3
y = sin x + x² + 3
```

**B10.**
```
f'(x) = ∫ (12x − 4) dx = 6x² − 4x + C₁
f'(1) = 3:  6 − 4 + C₁ = 3,  so C₁ = 1.    f'(x) = 6x² − 4x + 1
f(x) = ∫ (6x² − 4x + 1) dx = 2x³ − 2x² + x + C₂
f(1) = 2:  2 − 2 + 1 + C₂ = 2,  so C₂ = 1
f(x) = 2x³ − 2x² + x + 1
```

### Section C

**C11.**
```
(a) (5x − 2)⁵/5 ÷ 5 + C = (5x − 2)⁵/25 + C
(b) (2x + 1)^(3/2)/(3/2) ÷ 2 + C = (2x + 1)^(3/2)/3 + C
(c) ln|3x + 1|/3 + C
```

**C12.**
```
u = x³ − 1, du = 3x² dx, so 6x² dx = 2 du
∫ u⁵ × 2 du = 2u⁶/6 + C = u⁶/3 + C = (x³ − 1)⁶/3 + C
Check: d/dx [(x³ − 1)⁶/3] = 6(x³ − 1)⁵ × 3x² / 3 = 6x²(x³ − 1)⁵ ✓
```

**C13.**
```
(a) u = x² + 9, x dx = ½ du
    ½ ∫ u^(−1/2) du = ½ × u^(1/2)/(½) + C = √u + C = √(x² + 9) + C
(b) u = x² + 1, du = 2x dx
    ∫ eᵘ du = eᵘ + C = e^(x² + 1) + C
```

**C14.**
```
(a) u = cos x, du = −sin x dx, so sin x dx = −du
    −∫ u² du = −u³/3 + C = −cos³x/3 + C
(b) The top 3x² + 2 is the derivative of x³ + 2x:
    ln|x³ + 2x| + C
(c) The top eˣ is the derivative of 1 + eˣ:
    ln(1 + eˣ) + C        (1 + eˣ is always positive)
```

**C15.**
```
u = x − 1, du = dx, and x = u + 1
∫ x(x − 1)⁵ dx = ∫ (u + 1)u⁵ du
              = ∫ (u⁶ + u⁵) du
              = u⁷/7 + u⁶/6 + C
              = (x − 1)⁷/7 + (x − 1)⁶/6 + C
```
If you left the x outside as x, you have an x inside a u-integral: a screw from a different phone. Every x must change. (Zarak's half mark.)

### Section D

**D16.**
```
(a) v(t) = ∫ −10 dt = −10t + C.   v(0) = 0, so v(t) = −10t
    h(t) = ∫ −10t dt = −5t² + C.  h(0) = 80, so h(t) = 80 − 5t²
(b) 80 − 5t² = 0, t² = 16, t = 4 s.   v(4) = −40 m/s
```
It hits the water after **4 seconds**, going at **40 m/s** (144 km/h).

**D17.**
```
s(t) = ∫ (2 + 0.5t) dt = 2t + 0.25t² + C.   s(0) = 0, so C = 0.
s(8) = 16 + 0.25 × 64 = 16 + 16 = 32 m
```

**D18.**
```
(a) V(t) = ∫ 30e^(−0.1t) dt = 30 × e^(−0.1t)/(−0.1) + C = −300e^(−0.1t) + C
    V(0) = 0:  0 = −300 + C,  so C = 300
    V(t) = 300 − 300e^(−0.1t) = 300(1 − e^(−0.1t))
(b) V(10) = 300(1 − e⁻¹) = 300 × 0.63212 ≈ 189.6 litres
(c) e^(−0.1t) is always positive, so V(t) is always less than 300.
    As t → ∞, e^(−0.1t) → 0, and V(t) → 300. It gets closer and closer, but never reaches it.
```
The flow keeps slowing down, so the drum never quite gets 300 litres from this pipe. (300 is a **limit**, from Week 6.)

**D19.**
```
(a) 30 m/s for 1 s:  30 m
(b) v(t) = 30 − 6t,  stops when t = 5 s
    s(t) = 30t − 3t².  s(5) = 150 − 75 = 75 m
(c) 30 + 75 = 105 m
```
More than a hundred metres. Nearly a third of it is gone before the brakes even start.

**D20.**
```
(a) A(t) = ∫ 12/(t + 1) dt = 12 ln(t + 1) + C     (t + 1 > 0, so no |...|)
    A(0) = 0:  12 ln 1 + C = 0, and ln 1 = 0, so C = 0
    A(t) = 12 ln(t + 1)
(b) A(3) = 12 ln 4 = 12 × 1.38629 ≈ 16.64 mg
(c) 12 ln(t + 1) = 24
    ln(t + 1) = 2
    t + 1 = e² = 7.38906
    t ≈ 6.39 hours
```

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(c)** | add one to the power, divide by the new power |
| 2 | **(b)** | (−cos x)' = sin x |
| 3 | **(c)** | divide by 2 |
| 4 | **(a)** | the n = −1 case |
| 5 | **(b)** | constants differentiate to 0, so any constant could have been there |
| 6 | **(b)** | (3x + 1)³/3, then ÷ 3 for the linear inside |
| 7 | **(a)** | the top is the derivative of the bottom |
| 8 | **(c)** | s = t³ + C, C = 0, s(2) = 8 |

### Part B (2 marks each)

**B1.**
```
∫ (6x² − 4x⁻² + 3x^(1/2)) dx
= 6 × x³/3 − 4 × x⁻¹/(−1) + 3 × x^(3/2)/(3/2) + C                 (1 mark)
= 2x³ + 4/x + 2x^(3/2) + C                                        (1 mark)
```

**B2.**
```
∫ 2 cos 2x dx = 2 × sin 2x/2 = sin 2x
∫ e^(−x) dx = e^(−x)/(−1) = −e^(−x)                                (1 mark)
Answer: sin 2x − e^(−x) + C                                        (1 mark, with the + C!)
```

**B3.**
```
u = x³ + 4, du = 3x² dx, so x² dx = ⅓ du                          (1 mark)
⅓ ∫ u⁵ du = u⁶/18 + C = (x³ + 4)⁶/18 + C                           (1 mark)
```

**B4.**
```
y = ∫ (3x² − 2x) dx = x³ − x² + C                                  (1 mark)
At (2, 1):  1 = 8 − 4 + C,  so C = −3.   y = x³ − x² − 3            (1 mark)
```

**B5.**
```
u = sin x, du = cos x dx                                           (1 mark)
∫ u⁵ du = u⁶/6 + C = sin⁶x/6 + C                                   (1 mark)
```

### Part C (6 marks)

**(a)**
```
v(t) = ∫ (3 − 0.3t) dt = 3t − 0.15t² + C                           (1 mark)
From rest: v(0) = 0, so C = 0.   v(t) = 3t − 0.15t²                  (1 mark)
```

**(b)**
```
v(10) = 30 − 15 = 15 m/s = 15 × 3.6 = 54 km/h                       (1 mark)
```
a(t) = 3 − 0.3t is positive for all t < 10, so the bike speeds up the whole time. At t = 10, a = 0: v'(t) = 0, the top of the speed curve (Week 11). (1 mark)

**(c)**
```
s(t) = ∫ (3t − 0.15t²) dt = 1.5t² − 0.05t³ + C.  s(0) = 0, so C = 0. (1 mark)
s(10) = 150 − 50 = 100 m                                           (1 mark)
```
