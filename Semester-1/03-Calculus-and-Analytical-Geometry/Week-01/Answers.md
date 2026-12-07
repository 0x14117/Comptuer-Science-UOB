# Calculus Week 1: Answers (with full working)

**Read this only after you've tried the problem, used the hint, and tried again.**

Every answer here shows **every step**. When you mark your work, look at the steps, not just the last number. If your final answer is right but a step is missing, add the step in a different colour. If your answer is wrong, find the **first line** where your working is different from the working here. That line is your lesson.

> **A note on checking with Python.** If you check a cube root in Thonny's Shell, like `125 ** (1/3)`, you'll get `4.999999999999999` instead of `5`. That's not a mistake in your maths. A computer stores most decimals slightly inaccurately (you'll learn why in ICT Week 5, number systems). Round it in your head: 4.999999999999999 is 5. Your **working** is still the real answer.

---

## Contents

1. [Day 1: Revision questions and homework](#day-1-revision-questions-and-homework)
2. [Day 2: Revision questions and homework](#day-2-revision-questions-and-homework)
3. [Day 3: Maths lab, Step 8](#day-3-maths-lab-step-8)
4. [Day 4: Practice problems A1 to D20](#day-4-practice-problems)
5. [Day 5: Quiz answers](#day-5-quiz-answers)

---

## Day 1: Revision questions and homework

**1.**

- **−6:** an **integer** (a whole number with a minus sign), so also **rational** (−6 = −6/1) and **real**. It is **not** natural or whole, because those have no negatives.
- **0.75:** **rational** (0.75 = 3/4, a fraction of two integers) and **real**. Not an integer, because it isn't a whole number.
- **√2:** **irrational** (its decimal 1.41421... never ends and never repeats) and **real**.

**2.** Put them on a number line, then read from left to right:

```
−10, −3, −0.5, 0.5, 2, π        (π = 3.14..., so it's bigger than 2)
```

**3.**

```
|−7| = 7                  (−7 is 7 steps from 0)

|7 − 10| = |−3|           (work out inside the bars first)
         = 3
```

**4.**

```
(a) −3 − 4 = −7           (start at −3, walk 4 to the left)

(b) 6 − (−2) = 6 + 2      (subtracting a negative = adding)
             = 8

(c) (−5) × (−4) = 20      (same signs → positive; 5 × 4 = 20)

(d) (−24) ÷ 6 = −4        (different signs → negative; 24 ÷ 6 = 4)
```

**5.**

```
(a) 10 − 2 × 3
  = 10 − 6                (× before −)
  = 4

(b) (10 − 2) × 3
  = 8 × 3                 (brackets first)
  = 24

(c) 18 ÷ 3 × 2
  = 6 × 2                 (÷ and × from left to right: ÷ comes first)
  = 12

(d) 4 + (−2) × (3 − 7)
  = 4 + (−2) × (−4)       (brackets first: 3 − 7 = −4)
  = 4 + 8                 (× next: (−2) × (−4) = +8, same signs)
  = 12
```

**6.**

```
(a) 1/2 + 1/3
  = 3/6 + 2/6             (same bottom: 6)
  = 5/6

(b) 3/4 − 2/3
  = 9/12 − 8/12           (same bottom: 12)
  = 1/12

(c) 2/5 × 15/4
  = (2 × 15) / (5 × 4)    (multiply tops, multiply bottoms)
  = 30/20
  = 3/2                   (divide top and bottom by 10)

(d) 3/4 ÷ 3/8
  = 3/4 × 8/3             (flip the second fraction and multiply)
  = 24/12
  = 2
```

**7.**

```
3/5 = 3 ÷ 5 = 0.6         (fraction → decimal: divide)
0.6 × 100 = 60%           (decimal → percentage: × 100)

0.12 = 12/100             (0.12 is 12 hundredths)
     = 3/25               (divide top and bottom by 4)
```

**Homework 2 (A fair share).**

```
4 children: each gets 3/4 of a naan       (3 naans ÷ 4 children)
3 children: each gets 3/3 = 1 naan        (3 naans ÷ 3 children)

How much more: 1 − 3/4 = 4/4 − 3/4 = 1/4 of a naan more
```

(Homework 1 is about your own family's numbers, so there's no single answer. Check that you named each kind correctly using the "pots inside pots" picture.)

---

## Day 2: Revision questions and homework

**1.**

```
(a) 3⁴ = 3 × 3 × 3 × 3 = 9 × 9 = 81

(b) (−2)⁴ = (−2) × (−2) × (−2) × (−2)
          = 4 × 4                       (pair them up: each pair is +4)
          = 16

(c) −2⁴ = −(2⁴)                         (power before the minus)
        = −16

(d) 10⁰ = 1                             (any number to the power 0)

(e) 4⁻² = 1/4²                          (negative power: one over)
        = 1/16
```

**2.**

```
(a) 5³ × 5⁴ = 5³⁺⁴ = 5⁷                 (multiplying: add)
(b) 7⁸ ÷ 7⁵ = 7⁸⁻⁵ = 7³                 (dividing: subtract)
(c) (3²)⁴ = 3²ˣ⁴ = 3⁸                   (power of a power: multiply)
(d) x⁵ × x³ ÷ x² = x⁵⁺³ ÷ x² = x⁸ ÷ x² = x⁸⁻² = x⁶
```

**3.**

```
(a) 16^(1/2) = √16 = 4

(b) 125^(1/3) = ∛125 = 5                (5 × 5 × 5 = 125)

(c) 8^(2/3) = (∛8)²                     (root first, then power)
            = 2²
            = 4
```

**4.**

```
(a) √20 = √(4 × 5) = √4 × √5 = 2√5

(b) √75 = √(25 × 3) = √25 × √3 = 5√3

(c) √27 + √12 = √(9 × 3) + √(4 × 3)
              = 3√3 + 2√3
              = 5√3
```

**5.**

```
(a) 52,000 = 5.2 × 10,000 = 5.2 × 10⁴          (decimal point moves 4 places left)

(b) 0.00071 = 7.1 × 10⁻⁴                       (decimal point moves 4 places right)

(c) 6.1 × 10³ = 6.1 × 1000 = 6100
```

**6.**

```
(a) 4(2x − 3) = 4 × 2x + 4 × (−3)
              = 8x − 12

(b) (x + 6)(x − 2) = x² − 2x + 6x − 12
                   = x² + 4x − 12

(c) (x − 5)² = (x − 5)(x − 5)
             = x² − 5x − 5x + 25          ((−5) × (−5) = +25)
             = x² − 10x + 25
```

**7.**

```
(a) 5x + 15 = 5(x + 3)                    (common factor 5)

(b) x² + 7x + 12: multiply to 12, add to 7 → 3 and 4
    = (x + 3)(x + 4)

(c) x² − 2x − 15: multiply to −15, add to −2
    Signs: one +, one −; the bigger one is −.
    Two numbers that multiply to 15 and are 2 apart: 5 and 3 → −5 and +3
    = (x − 5)(x + 3)
    Check: x² + 3x − 5x − 15 = x² − 2x − 15  ✓

(d) x² − 81 = x² − 9²
            = (x + 9)(x − 9)               (difference of two squares)
```

**Homework 1 (The rumour, in a table).**

| Day | New people (power) | New people (number) |
|---|---|---|
| 0 | 2⁰ | 1 |
| 1 | 2¹ | 2 |
| 2 | 2² | 4 |
| 3 | 2³ | 8 |
| 4 | 2⁴ | 16 |
| 5 | 2⁵ | 32 |
| 6 | 2⁶ | 64 |
| 7 | 2⁷ | 128 |
| 8 | 2⁸ | 256 |
| 9 | 2⁹ | 512 |
| 10 | 2¹⁰ | 1,024 |
| 11 | 2¹¹ | 2,048 |
| 12 | 2¹² | 4,096 |
| 13 | 2¹³ | 8,192 |
| 14 | 2¹⁴ | 16,384 |
| 15 | 2¹⁵ | 32,768 |

- More than 10,000 new people: **Day 14** (Day 13 is only 8,192).
- More than a million new people: 2¹⁹ = 524,288 is not enough, but 2²⁰ = 1,048,576 is. So **Day 20**. Less than three weeks!

---

## Day 3: Maths lab, Step 8

With x = 3, (x + 1)(x + 4) is a rectangle 4 squares by 7 squares.

| Piece | In algebra | Squares (x = 3) |
|---|---|---|
| x by x | x² | 9 |
| 4 by x | 4x | 12 |
| x by 1 | x | 3 |
| 4 by 1 | 4 | 4 |
| **whole** | (x + 1)(x + 4) | **28** |

```
9 + 12 + 3 + 4 = 28,   and   4 × 7 = 28  ✓

(x + 1)(x + 4) = x² + 4x + x + 4
               = x² + 5x + 4
```

---

## Day 4: Practice problems

### Section A: Numbers and negatives

**A1 🟢**

```
3/4 = 0.75

On the number line, from left to right:
−10, −4, −0.5, 0, 3/4, 2.5
```

**A2 🟢**

```
(a) −8 + 3 = −5           (start at −8, walk 3 to the right)

(b) −5 − 7 = −12          (start at −5, walk 7 to the left)

(c) 4 − (−9) = 4 + 9      (subtracting a negative = adding)
             = 13

(d) (−6) × (−7) = 42      (same signs → positive)

(e) 45 ÷ (−9) = −5        (different signs → negative)
```

**A3 🟡**

```
(a) 20 − 4 × 3
  = 20 − 12               (× before −)
  = 8

(b) (20 − 4) × 3
  = 16 × 3                (brackets first)
  = 48

(c) 36 ÷ (2 + 4) × 3
  = 36 ÷ 6 × 3            (brackets first)
  = 6 × 3                 (÷ and × left to right: ÷ first)
  = 18

(d) −3 × (4 − 9) + 2
  = −3 × (−5) + 2         (brackets first)
  = 15 + 2                (× next: same signs → +15)
  = 17
```

**Common mistake in (c):** doing 6 × 3 first, to get 36 ÷ 18 = 2. Division and multiplication are done **from left to right**, in the order they appear.

**A4 🟡**

```
(a) 6 am:     −3 °C
    Noon:     −3 + 11 = 8 °C          (rises 11: add)
    Midnight:  8 − 14 = −6 °C         (falls 14: subtract)

(b) Highest = 8 °C, lowest = −6 °C
    Difference = 8 − (−6)
               = 8 + 6
               = 14 degrees
```

**A5 🟠**

| Number | Kinds | Reason |
|---|---|---|
| (a) −7 | integer, rational, real | a whole number below 0; −7 = −7/1. Not natural or whole (no negatives there). |
| (b) 0 | whole, integer, rational, real | 0 is the one extra in the whole numbers; 0 = 0/1. Not natural (natural numbers start at 1). |
| (c) 2/3 | rational, real | a fraction of two integers. Not an integer. |
| (d) √9 | natural, whole, integer, rational, real | √9 = 3, an ordinary counting number. |
| (e) √5 | irrational, real | 5 isn't a perfect square, so √5 = 2.2360679... never ends or repeats. |
| (f) 0.121212... | rational, real | it repeats in a pattern, so it can be written as a fraction (it's 12/99 = 4/33). |

### Section B: Fractions, decimals and percentages

**B6 🟢**

```
(a) 18/24 = (18 ÷ 6)/(24 ÷ 6) = 3/4

(b) 35/50 = (35 ÷ 5)/(50 ÷ 5) = 7/10
```

**B7 🟡**

```
(a) 2/3 + 1/4
  = 8/12 + 3/12           (same bottom: 12)
  = 11/12

(b) 5/6 − 3/8
  = 20/24 − 9/24          (same bottom: 24.  5/6 = 20/24;  3/8 = 9/24)
  = 11/24

(c) 4/9 × 3/8
  = 12/72                 (multiply tops, multiply bottoms)
  = 1/6                   (divide top and bottom by 12)

(d) 2/5 ÷ 4/15
  = 2/5 × 15/4            (flip and multiply)
  = 30/20
  = 3/2                   (divide by 10)  = 1½

(e) 2½ + 1⅓
  = 5/2 + 4/3             (top-heavy: 2½ = 5/2,  1⅓ = 4/3)
  = 15/6 + 8/6            (same bottom: 6)
  = 23/6
  = 3⅚                    (23 ÷ 6 = 3, remainder 5)
```

**B8 🟡**

```
(a) 7/8 = 7 ÷ 8 = 0.875
    0.875 × 100 = 87.5%

(b) 0.35 = 35/100
         = 7/20           (divide top and bottom by 5)

(c) 45% = 45/100
        = 9/20            (divide top and bottom by 5)
```

**B9 🟠**

```
(a) 15% off means you pay 100% − 15% = 85% of the price.
    Sale price = 85/100 × 2800
               = 0.85 × 2800
               = Rs 2380

    (Or: discount = 15% of 2800 = 0.15 × 2800 = 420.  2800 − 420 = Rs 2380.)

(b) 12 × 2380 = Rs 28,560

(c) Normal price for 12: 12 × 2800 = Rs 33,600
    Difference: 33,600 − 28,560 = Rs 5,040 less

    Check the other way: discount on one is Rs 420.  12 × 420 = Rs 5,040  ✓
```

**B10 🔴**

```
Fraction read: 1/3 + 1/4 = 4/12 + 3/12 = 7/12
Fraction left: 1 − 7/12 = 12/12 − 7/12 = 5/12

5/12 of the book = 50 pages
1/12 of the book = 50 ÷ 5 = 10 pages
12/12 (the whole book) = 12 × 10 = 120 pages

Check: Monday 1/3 of 120 = 40.  Tuesday 1/4 of 120 = 30.
       120 − 40 − 30 = 50 pages left  ✓
```

**The book has 120 pages.**

### Section C: Powers and roots

**C11 🟢**

```
(a) 2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64

(b) (−3)³ = (−3) × (−3) × (−3)
          = 9 × (−3)
          = −27                   (odd power of a negative: negative)

(c) −3² = −(3 × 3)                (power before the minus)
        = −9

(d) 7⁰ = 1

(e) 5⁻² = 1/5²
        = 1/25
```

**C12 🟡**

```
(a) 4³ × 4⁵ = 4³⁺⁵ = 4⁸

(b) 9⁷ ÷ 9⁴ = 9⁷⁻⁴ = 9³

(c) (2³)⁵ = 2³ˣ⁵ = 2¹⁵

(d) x⁴ × x⁶ ÷ x³ = x⁴⁺⁶ ÷ x³
                 = x¹⁰ ÷ x³
                 = x¹⁰⁻³
                 = x⁷

(e) (x²)³ × x = x²ˣ³ × x¹         (x on its own is x¹)
              = x⁶ × x¹
              = x⁷
```

**C13 🟡**

```
(a) 49^(1/2) = √49 = 7

(b) 64^(1/3) = ∛64 = 4                 (4 × 4 × 4 = 64)

(c) 4^(3/2) = (√4)³                    (root first, then power)
            = 2³
            = 8

(d) 1000^(2/3) = (∛1000)²
               = 10²                   (10 × 10 × 10 = 1000)
               = 100
```

**C14 🟠**

```
(a) √48 = √(16 × 3)           (16 is the biggest perfect square that goes into 48)
        = √16 × √3
        = 4√3

    (If you used 4 × 12: √4 × √12 = 2√12 = 2 × 2√3 = 4√3. Same answer, one more step.)

(b) √72 = √(36 × 2)
        = 6√2

(c) √45 + √20 = √(9 × 5) + √(4 × 5)
              = 3√5 + 2√5
              = 5√5

(d) √3 × √12 = √(3 × 12)      (√a × √b = √(ab))
             = √36
             = 6
```

**C15 🔴**

```
(a) 150,000,000 = 1.5 × 10⁸           (point moves 8 places left)
    300,000     = 3 × 10⁵             (point moves 5 places left)

(b) time = distance ÷ speed
         = (1.5 × 10⁸) ÷ (3 × 10⁵)
         = (1.5 ÷ 3) × (10⁸ ÷ 10⁵)    (numbers and powers of 10 separately)
         = 0.5 × 10⁸⁻⁵                (Law 2: subtract)
         = 0.5 × 10³
         = 500 seconds

    (In proper scientific notation: 0.5 × 10³ = 5 × 10².)

(c) 500 ÷ 60 = 8, remainder 20        (8 × 60 = 480;  500 − 480 = 20)
    So 8 minutes 20 seconds.
```

The sunlight you see has been travelling for over 8 minutes. If the Sun went out, you wouldn't know for 8 minutes and 20 seconds.

### Section D: Algebra

**D16 🟢**

```
(a) 5x + 3 − 2x + 7
  = 5x − 2x + 3 + 7          (like terms together)
  = 3x + 10

(b) 4a + 2b − a − 5b
  = 4a − a + 2b − 5b
  = 3a − 3b

(c) 3x² + 2x − x² + 4x
  = 3x² − x² + 2x + 4x       (x² with x², x with x)
  = 2x² + 6x
```

**D17 🟡**

```
(a) 5(2x − 3) = 5 × 2x + 5 × (−3)
              = 10x − 15

(b) −3(x + 4) = (−3) × x + (−3) × 4
              = −3x − 12

(c) (x + 7)(x − 2) = x² − 2x + 7x − 14
                   = x² + 5x − 14

(d) (x − 6)² = (x − 6)(x − 6)
             = x² − 6x − 6x + 36         ((−6) × (−6) = +36)
             = x² − 12x + 36

(e) (3x − 1)(2x + 5) = 3x × 2x + 3x × 5 + (−1) × 2x + (−1) × 5
                     = 6x² + 15x − 2x − 5
                     = 6x² + 13x − 5
```

**Check (e) with x = 2:** (6 − 1)(4 + 5) = 5 × 9 = 45. And 6(4) + 13(2) − 5 = 24 + 26 − 5 = 45. ✓

**D18 🟡**

```
(a) 8x − 12 = 4(2x − 3)              (common factor 4)

(b) x² + 9x + 20: multiply to 20, add to 9
    1 and 20 (21), 2 and 10 (12), 4 and 5 (9) ← 
    = (x + 4)(x + 5)

(c) x² − 3x − 10: multiply to −10, add to −3
    Signs: one +, one −, the bigger is −.  5 and 2 → −5 and +2
    = (x − 5)(x + 2)
    Check: x² + 2x − 5x − 10 = x² − 3x − 10  ✓

(d) x² − 100 = x² − 10²
             = (x + 10)(x − 10)       (difference of two squares)

(e) 3x² + 6x = 3x(x + 2)              (common factor 3x:  3x² ÷ 3x = x;  6x ÷ 3x = 2)
```

**D19 🟠**

```
(a) x² − 9x + 18: multiply to +18, add to −9 → both negative
    −1 and −18 (−19), −2 and −9 (−11), −3 and −6 (−9) ←
    = (x − 3)(x − 6)

(b) 2x² + 5x + 2: try (2x + ?)(x + ?), the numbers multiply to 2: 1 and 2
    Try (2x + 1)(x + 2): middle = 4x + x = 5x  ✓
    = (2x + 1)(x + 2)
    (The other order, (2x + 2)(x + 1), gives a middle of 2x + 2x = 4x ✗)

(c) 9x² − 4 = (3x)² − 2²
            = (3x + 2)(3x − 2)

(d) 2x² − 18 = 2(x² − 9)              (common factor 2 first)
             = 2(x + 3)(x − 3)        (then difference of two squares)
```

**Common mistake in (d):** stopping at 2(x² − 9). "Factorise completely" means keep going while you can.

**D20 🔴**

```
(a) Along one side of the outside square, you walk across:
    1 m of path, then x m of courtyard, then 1 m of path.
    Total: 1 + x + 1 = x + 2 metres.

(b) Path area = big square − courtyard
              = (x + 2)² − x²
              = (x² + 4x + 4) − x²       (expand (x + 2)²: a² + 2ab + b² with a = x, b = 2)
              = 4x + 4                   (x² − x² = 0)

(c) 4x + 4 = 4(x + 1)                    (common factor 4)

(d) x = 6:  path area = 4(6 + 1)
                      = 4 × 7
                      = 28 m²

    Check: big square 8 × 8 = 64 m²
           courtyard  6 × 6 = 36 m²
           path       64 − 36 = 28 m²  ✓
```

**Another way to see 4(x + 1):** cut the path into 4 equal strips, each 1 m wide and (x + 1) m long, going round like the arms of a windmill. Draw it and see!

---

## Day 5: Quiz answers

### Part A (1 mark each)

| Q | Answer | Why |
|---|---|---|
| 1 | **(c)** √7 | 7 isn't a perfect square. √16 = 4 is rational. |
| 2 | **(b)** 3 | −2 − (−5) = −2 + 5 = 3 |
| 3 | **(b)** 10 | ÷ first: 6 ÷ 3 = 2; then 12 − 2 = 10 |
| 4 | **(b)** 75% | 3 ÷ 4 = 0.75; × 100 = 75% |
| 5 | **(c)** 1/4 | 2⁻² = 1/2² = 1/4. A negative power is "one over", not negative. |
| 6 | **(b)** x⁷ | multiplying: add the indices, 3 + 4 = 7 |
| 7 | **(b)** x² + 6x + 9 | (x + 3)(x + 3) = x² + 3x + 3x + 9 |
| 8 | **(c)** 5√2 | √50 = √(25 × 2) = 5√2 |

### Part B (2 marks each)

**B1.**

```
5 − 3 × (2 − 6)
= 5 − 3 × (−4)          (brackets first)            [1 mark]
= 5 − (−12)             (3 × (−4) = −12)
= 5 + 12                (subtracting a negative = adding)
= 17                                                 [1 mark]
```

**B2.**

```
3/5 + 1/2 − 1/4
= 12/20 + 10/20 − 5/20     (same bottom: 20)          [1 mark]
= 17/20                                               [1 mark]
```

**B3.**

```
27^(2/3) = (∛27)² = 3² = 9                            [1 mark]
3⁻² = 1/3² = 1/9
27^(2/3) × 3⁻² = 9 × 1/9 = 1                          [1 mark]
```

**B4.**

```
(2x − 3)(x + 4)
= 2x² + 8x − 3x − 12       (every term × every term)   [1 mark]
= 2x² + 5x − 12                                       [1 mark]
```

**B5.**

```
x² + 2x − 24: multiply to −24, add to +2
One +, one −; the bigger is +.  Pairs 6 and 4 (6 − 4 = 2) → +6 and −4   [1 mark]
= (x + 6)(x − 4)                                      [1 mark]
Check: x² − 4x + 6x − 24 = x² + 2x − 24  ✓
```

### Part C (6 marks)

```
(a) Area = length × width
         = (x + 5)(x − 2)                              [1 mark]
         = x² − 2x + 5x − 10
         = x² + 3x − 10                                [1 mark]

(b) x = 12:
    Length = 12 + 5 = 17 m,  width = 12 − 2 = 10 m
    Area   = 17 × 10 = 170 m²                          [1 mark]

    From (a): 12² + 3 × 12 − 10 = 144 + 36 − 10 = 170 m²  ✓ the same   [1 mark]

(c) Mamu's goats get 2/5, so Baba keeps 1 − 2/5 = 3/5.  [1 mark]
    3/5 × 170 = 510/5 = 102 m²                         [1 mark]

    (Or: Mamu gets 2/5 × 170 = 68 m², and 170 − 68 = 102 m².)
```

### Marking

- Give the full 2 marks in Part B only if the working is shown. A right answer with no working gets **1 mark**.
- Correct working with **one** small slip (a sign, an adding error) gets **1 mark** out of 2.
- In Part C, mark each line as shown in brackets.

Add up your marks: ______ / 24. Your mark out of 20 is (your mark ÷ 24) × 20. For example, Zarak's 15/24 is 15 ÷ 24 × 20 = **12.5/20**.
