# Calculus Week 14, Day 1: Areas Between Curves, and Average Value

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, graph paper, a calculator (**radian mode**), Thonny

---

## Yesterday, today, tomorrow

- **Last week:** Riemann sums, the definite integral, and the Fundamental Theorem: ∫ₐᵇ f(x) dx = F(b) − F(a). Baba's field, exactly.
- **Today:** two more uses of the integral. The **area between two curves** (with Chacha Rehmat's mill pond **[N1]**), the **total area** when a curve crosses the axis, and the **average value** **[N2]** of a function (the average height of a curve, the average speed, the average temperature).
- **Tomorrow:** **volumes** (by spinning a curve), and the **trapezium rule**, for integrals with no formula.

## Our story: The mill pond (Calculus, Chapter 66)

On Saturday, Zarak took Baba's wheat to the gharat again, and Chacha Rehmat was standing by his mill pond, looking worried.

The pond was long and narrow, between two curved banks, with the stream coming in at one end and the mill race **[N3]** going out at the other. Every spring, the floods brought down silt **[N4]**, and the pond got shallower.

"This year I must dig it out," said Chacha Rehmat. "The men from the village will help. But they want to know how much work it is. How much mud." He looked at Zarak, white with flour from his eyebrows to his sandals. "Your Kaka Ghani says you measure fields now."

"Fields have one curved side," said Zarak. "Your pond has two."

"Is that harder?"

Zarak looked at the pond. The north bank curved one way, and the south bank curved the other. He imagined the thin strips again, from bank to bank, across the water. Each strip's length wasn't "the height of a curve" any more. It was the **top** bank minus the **bottom** bank.

"No," he said slowly. "It's the same. Just top minus bottom, in every strip."

Chacha Rehmat laughed. "Top minus bottom. That's how I've measured flour for forty years. The full sack, minus the empty sack."

> **Big question for you:** Chacha Rehmat measures flour as "full sack minus empty sack". Zarak measures the pond as "top bank minus bottom bank". Many measurements are really a **difference** between two things. Can you think of others? (Your height on a wall chart? The weight of a goat, when you weigh yourself holding it?)

---

## Today's goals

1. Find the **area between two curves**: ∫ₐᵇ (top − bottom) dx.
2. Find where two curves **cross**, to get the limits.
3. Find the **total area** between a curve and the axis when it crosses the axis.
4. Find the **average value** of a function: (1/(b − a)) ∫ₐᵇ f(x) dx.
5. Test an area program with **assert** **[N5]**, and catch a bad input with **try/except**.

---

## Part 1: The area between two curves

If one curve, y = f(x), is **above** another, y = g(x), from x = a to x = b, the area between them is made of thin strips. Each strip has length **f(x) − g(x)** (top minus bottom) and width dx:

```
 b
 ∫ [f(x) − g(x)] dx       (top minus bottom)
 a
```

```
  y
   |        ___________   y = f(x)  (top)
   |   ___/  │ │ │ │   \___
   |  /      │ │ │ │       \
   | /  ____ │ │ │ │ ____   \
   |/__/    ‾‾‾‾‾‾‾‾‾    \___\  y = g(x)  (bottom)
   +─────────────────────────── x
     a                       b
```

This works even if one or both curves go **below** the x-axis. Top minus bottom is always the length of the strip.

### Worked example 1: between y = x and y = x²

Where do they meet? x = x², so x² − x = 0, x(x − 1) = 0: **x = 0 and x = 1**.

Which is on top between 0 and 1? Try x = 0.5: line 0.5, curve 0.25. The **line** is on top.

```
 1                       1
 ∫ (x − x²) dx = [x²/2 − x³/3]  = (1/2 − 1/3) − (0) = 1/6
 0                       0
```

### Worked example 2: between y = 4 − x² and y = x + 2

**Step 1: where do they meet?**

```
4 − x² = x + 2
0 = x² + x − 2
0 = (x + 2)(x − 1)
x = −2 or x = 1
```

**Step 2: which is on top?** Try x = 0 (between −2 and 1): 4 − 0 = 4, and 0 + 2 = 2. The **parabola** is on top.

**Step 3: integrate top minus bottom.**

```
top − bottom = (4 − x²) − (x + 2) = 2 − x − x²

 1
 ∫ (2 − x − x²) dx = [2x − x²/2 − x³/3]₋₂¹
−2
  = (2 − 1/2 − 1/3) − (−4 − 2 + 8/3)
  = (7/6) − (−10/3)
  = 7/6 + 20/6 = 27/6 = 4.5
```

Careful with (−2)³ = −8, so −(−8)/3 = +8/3. Brackets!

### Worked example 3: Chacha Rehmat's mill pond

Zarak measured the pond with a straight line (a rope) along its middle, 40 m long, from the stream to the mill race. The north bank is n(x) = 0.6x − 0.015x² metres north of the rope, and the south bank is s(x) = −(0.4x − 0.01x²), so it's **south** (negative) of the rope.

```
top − bottom = n(x) − s(x)
             = (0.6x − 0.015x²) − (−0.4x + 0.01x²)
             = 0.6x − 0.015x² + 0.4x − 0.01x²
             = x − 0.025x²

 40
 ∫ (x − 0.025x²) dx = [x²/2 − 0.025x³/3]₀⁴⁰
 0
  = (800 − 0.025 × 64000/3) − 0
  = 800 − 533.33
  = 266.67 m²
```

**Answer:** the pond's surface is about **267 m²**. If the silt is half a metre deep everywhere, that's 267 × 0.5 ≈ **133 m³** of mud to dig out: about 133 tonnes or more. A lot of men for a lot of days.

> 💭 **Pause and think:** The south bank was **below** the rope (negative). But top − bottom took care of it: subtracting a negative made it add. You never needed to think about the axis at all. That's the beauty of "top minus bottom".

---

## Part 2: Total area when a curve crosses the axis

Last week: ∫₀^(2π) sin x dx = 0, because the positive and negative humps cancel. But what if you want the **total** area, counting both humps?

Use "top minus bottom" with the **x-axis** (y = 0) as one of the curves. Where the curve is below the axis, the axis is on top!

**The method:**

1. Find where the curve crosses the axis (solve f(x) = 0).
2. Integrate each piece separately.
3. Add up the **sizes** (make every piece positive).

### Worked example 4: total area between y = x² − 1 and the x-axis, from x = −1 to x = 2

**Step 1:** x² − 1 = 0 at x = ±1. So the pieces are −1 to 1, and 1 to 2.

**Step 2:**

```
 1
 ∫ (x² − 1) dx = [x³/3 − x]₋₁¹ = (1/3 − 1) − (−1/3 + 1) = −2/3 − 2/3 = −4/3
−1

 2
 ∫ (x² − 1) dx = [x³/3 − x]₁² = (8/3 − 2) − (1/3 − 1) = 2/3 + 2/3 = 4/3
 1
```

**Step 3:** total area = 4/3 + 4/3 = **8/3**.

(The plain integral ∫₋₁² (x² − 1) dx = −4/3 + 4/3 = 0. Very different from the area 8/3!)

### Worked example 5: total area under one full wave of sin x

```
 π
 ∫ sin x dx = 2,      and      ∫_π^(2π) sin x dx = [−cos x]_π^(2π) = (−1) − (1) = −2
 0
```

Total area = 2 + 2 = **4**.

---

## Part 3: The average value of a function

### The idea

Imagine Baba's field was **rectangular**, with the same 80 m path and the **same area**. How wide would it be?

```
3466.67 ÷ 80 = 43.33 m
```

That's the **average width** of the field: the height of the rectangle with the same base and the same area as the area under the curve.

```
  w
50|          _______
  |      ___/       \___
43|─────/───────────────\───── average: the river "levelled out"
  |   /                   \
30| /                       \
  +────────────────────────────── x
  0                         80
```

Imagine the river bank was water in a long tank: if you let it settle, it would level out at 43.33 m. The bumps above fill the dips below.

### The formula

The **average value** of f(x) from a to b:

```
                 1      b
 f_average  =  ─────    ∫ f(x) dx
               b − a    a
```

In words: **the area, divided by the width**.

It's just like an ordinary average: add up all the values, then divide by how many. Here, "add up" is the integral, and "how many" is the width b − a.

### Worked example 6: the average of x² from 0 to 2

```
f_average = (1/2) × ∫₀² x² dx = (1/2) × 8/3 = 4/3 ≈ 1.33
```

Not 2 (the average of 0 and 4)! The curve spends more time low down than high up.

### Worked example 7: the bus's average speed

The bus braking: v(t) = 20 − 4t, from t = 0 to t = 5.

```
v_average = (1/5) × ∫₀⁵ (20 − 4t) dt = (1/5) × 50 = 10 m/s
```

This is just **distance ÷ time** = 50 ÷ 5. The average value of a velocity **is** the average speed. (Here it's also the average of 20 and 0, but only because v is a straight line.)

### Worked example 8: the tandoor's average temperature

Bibi's tandoor: T(t) = 20 + 180e^(−0.1t). What's its average temperature in the first 10 minutes?

```
 10
 ∫ (20 + 180e^(−0.1t)) dt = [20t − 1800e^(−0.1t)]₀¹⁰
 0
  = (200 − 1800e⁻¹) − (0 − 1800)
  = 200 − 662.18 + 1800
  = 1337.82

T_average = 1337.82 ÷ 10 ≈ 133.8 °C
```

> 💭 **Pause and think:** The tandoor starts at 200 °C and is at 86 °C after 10 minutes. The average of those two is 143 °C. But the true average is 133.8 °C. Why is it lower? (Hint: it cools fastest at the start, so it spends more of the 10 minutes at the cooler end.)

---

## Lab: Test it, and catch mistakes (Programming Week 14: assert and exceptions)

In Programming this week, you learned to **test** functions with `assert`, and to **catch** and **raise** errors. A program that calculates areas should be tested on answers we already know, and should refuse silly inputs.

Type this program and save it as `between.py`:

```python
# between.py
# The area between two curves, with strips, and tests to check it.

def area_between(top, bottom, a, b, n=1000):
    if b <= a:
        raise ValueError("b must be bigger than a")
    width = (b - a) / n
    total = 0
    for i in range(n):
        x = a + (i + 0.5) * width
        total = total + (top(x) - bottom(x)) * width
    return total

def average(f, a, b, n=1000):
    return area_between(f, zero, a, b, n) / (b - a)

def zero(x):
    return 0

def line(x):
    return x

def square(x):
    return x ** 2

def north(x):
    return 0.6 * x - 0.015 * x ** 2

def south(x):
    return -(0.4 * x - 0.01 * x ** 2)

# Tests: answers we know exactly
assert abs(area_between(line, square, 0, 1) - 1 / 6) < 0.0001
assert abs(average(square, 0, 2) - 4 / 3) < 0.0001
print("All tests passed.")

pond = area_between(north, south, 0, 40)
print("Mill pond area:", round(pond, 2), "m²")

try:
    area_between(line, square, 1, 0)
except ValueError as e:
    print("Caught a mistake:", e)
```

You should see:

```
All tests passed.
Mill pond area: 266.67 m²
Caught a mistake: b must be bigger than a
```

Notes:

- `n=1000` is a **default value** (Programming Week 7): if you don't give n, it's 1000.
- `average` uses `area_between` with the x-axis (`zero`) as the bottom curve: area ÷ width.
- We can't test with `==`, because strips give 0.16666668, not exactly 1/6. So we test that the difference is **tiny**: `abs(...) < 0.0001`.

**Your turn:**

1. Add a test for Worked example 2: the area between `4 - x ** 2` and `x + 2` from −2 to 1 should be 4.5. (Write two new functions first.)
2. Add a test for the tandoor's average temperature (Worked example 8). (`import math`, and `math.exp`.)
3. Break `area_between` on purpose: change `top(x) - bottom(x)` to `bottom(x) - top(x)`. Run it. What happens? Put it right again.
4. Make `area_between` also refuse `n` less than 1, with its own `ValueError` and message. Test it with try/except.

**Mark your lab (out of 10):**

- 3 marks: `between.py` runs and gives the output above.
- 2 marks: the test for Worked example 2 added, and passes.
- 2 marks: the tandoor test added, and passes.
- 1 mark: you broke it on purpose, and wrote what happened.
- 2 marks: the check on n added and tested.

---

## Summary (read twice)

- **Area between two curves:** ∫ₐᵇ (**top − bottom**) dx. Find where they meet (that's often a and b). Test a point to see which is on top.
- It works even when the curves go below the axis.
- **Total area** with the x-axis: find where the curve crosses; integrate each piece; add up the **sizes**.
- **Average value:** (1/(b − a)) ∫ₐᵇ f(x) dx: the area divided by the width. The height of the rectangle with the same area.
- The average of a velocity is the average speed: distance ÷ time.
- Mill pond: 266.67 m². Baba's field: average width 43.33 m. Tandoor, first 10 minutes: 133.8 °C.

## Checklist: tick when done

- [ ] Found the area between y = x and y = x² (1/6).
- [ ] Found where 4 − x² and x + 2 meet, and the area between them (4.5).
- [ ] Found the mill pond's area, with top minus bottom.
- [ ] Found the total area of x² − 1 from −1 to 2 (8/3), and of one sine wave (4).
- [ ] Can say what an average value is, and found three.
- [ ] Ran `between.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Sketch, and test a point.** Before any area-between-curves problem, sketch both curves (even roughly) and shade the area. Then put one x-value from the middle into both functions, to be sure which is on top. If you get top and bottom the wrong way round, your answer comes out negative: a sign to go back.

## Study tip

**Find averages around you.** The average temperature of a day isn't (hottest + coldest) ÷ 2. The average speed of a journey isn't (fastest + slowest) ÷ 2. Whenever you hear an average, ask: "is that a real average, the area divided by the width, or just the middle of the two ends?" Usually, they're different.

---

## Revision questions

1. Find the area between y = x² and y = 2x. (Find where they meet first.)
2. Find the area between y = 6 − x² and y = 2.
3. Find the area between y = x³ and y = x, from x = 0 to x = 1.
4. Find the **total** area between y = x² − 4 and the x-axis, from x = 0 to x = 3.
5. Find the average value of: (a) f(x) = 3x² on [0, 2] (b) f(x) = sin x on [0, π] (c) f(x) = eˣ on [0, 1]
6. The temperature in Buner on a spring day is T(t) = 16 + 6 sin(πt/12) °C, t in hours after 6 am, for 0 ≤ t ≤ 12. Find the average temperature during those 12 hours.
7. Kaka Ghani's field (w = 25 + x/2 − x²/120, 0 ≤ x ≤ 60) has area 1800 m². What is its average width?

## Homework

1. **A difference you can measure.** Weigh yourself, then weigh yourself holding a bag of flour (or a goat, if you have one). What's the difference? You've just done "top minus bottom".
2. **A day's average.** If you have a thermometer, read the temperature every two hours from 6 am to 6 pm. Plot it. Estimate the area under the graph with strips, and divide by 12. Compare with (highest + lowest) ÷ 2.

---

## Connections: how today links to everything else

- **Week 2:** solving quadratics (where the curves meet). **Week 4:** sketching graphs.
- **Week 13:** the definite integral and Riemann sums. Today: the same strips, but from curve to curve.
- **Week 12:** the tandoor and the bus.
- **Programming Week 14:** assert, raise, try/except.
- **Statistics:** the mean of a probability distribution is an integral, very like today's average.
- **Tomorrow:** volumes, and the trapezium rule.

## End of Calculus, Chapter 66

On Sunday, Zarak went back to the gharat with his answer.

"Two hundred and sixty-seven square metres," he said. "If the mud is half a metre deep, about a hundred and thirty cubic metres."

Chacha Rehmat thought about it. "How many baskets is that?"

Zarak hadn't thought about baskets. He measured one of the mill's baskets with his hands: about 30 litres. A cubic metre **[N6]** was 1000 litres. "About... thirty-three baskets for every cubic metre. Four thousand four hundred baskets."

Chacha Rehmat whistled. Then he called out to the men who'd come to help, who were sitting on the wall drinking tea, and told them. There was a lot of discussion in Pashto, and some laughing, and one man pretended to faint.

"Ten men," said Chacha Rehmat at last. "Forty-four baskets each a day. Ten days." He shook Zarak's hand, which left it white with flour. "Now they know. A job you can count is a job you can finish."

---

## A word for you before you sleep

Today the integral learned to measure between two curves, to count both humps of a wave, and to find the true average of anything that changes. "Top minus bottom" and "area divided by width" are two small ideas that you'll use for the rest of your life, in physics, economics and computing, wherever something varies and you need one honest number to describe it.

---

## Notes (hard words explained)

- **[N1] Mill pond:** a pond that stores water to turn a water mill's wheel.
- **[N2] Average value:** the height of the flat line with the same area under it as the curve; area ÷ width.
- **[N3] Mill race:** the channel that carries water from the pond to the mill wheel.
- **[N4] Silt:** fine mud and sand carried by water and left at the bottom.
- **[N5] Assert (in Python):** a line that checks something is true, and stops the program with an error if it isn't.
- **[N6] Cubic metre (m³):** the volume of a box 1 m by 1 m by 1 m; 1000 litres.
