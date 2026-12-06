# Calculus Week 11, Day 2: Curve Sketching and Newton's Method

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, graph paper, a calculator (**radian mode**), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** increasing and decreasing, maximums and minimums, the sign table, the second derivative test, the ends of an interval, and optimisation in five steps.
- **Today:** two more jobs for the derivative. **Curve sketching:** draw the shape of any graph from its derivatives, without plotting a hundred points. **Newton's method:** solve equations that algebra can't, by sliding down tangent lines.
- **Tomorrow:** the problem class: the well, the ladder, the lamp and more.

## Our story: The equation with no formula (Calculus, Chapter 52)

On Monday, Sana asked Madam Shazia a question at the end of the lesson.

"For x² equations, there's the formula. Is there a formula for every equation?"

Madam Shazia smiled, as if she'd been waiting for someone to ask. She wrote on the board:

x³ − 2x − 5 = 0

"In 1669, Isaac Newton **[N1]** wrote this equation in his notebook," she said. "There **is** a formula for x³ equations, but it's so long and ugly that almost nobody uses it. For x⁵ equations, there is **no** formula at all. A young Norwegian called Niels Abel **[N2]** proved it, about two hundred years ago, when he was twenty-one. Nobody will ever find one."

The class was quiet.

"So how did Newton solve it?"

"He didn't solve it. He **hunted** it." She drew the graph: a curve crossing the x-axis somewhere between 2 and 3. "Start at a guess, x = 2. Draw the tangent there. Follow the tangent down to the axis. That's your new guess. Do it again. And again."

She did it twice on the board. 2. 2.1. 2.0946.

"Each time, the number of correct digits roughly **doubles**," she said. "Three steps, and you have the answer to seven decimal places. Better than any formula."

Zarak copied it down, and thought: it's like Programming. Binary search halves the gap each step. This does something even faster.

> **Big question for you:** Some problems have a neat formula. Many real ones don't, and you have to hunt for the answer, getting closer and closer. Is a "close enough" answer, found by a good method, as valuable as an exact one? When is close enough good enough, and when isn't it?

---

## Today's goals

1. Use f''(x) to say where a curve is **concave up** **[N3]** (∪) or **concave down** **[N4]** (∩), and find **points of inflection**.
2. Sketch a curve in five steps: intercepts **[N5]**, stationary points, inflection, ends, sketch.
3. Understand **Newton's method**: x_new = x − f(x)/f'(x), and why it works (the tangent line).
4. Use Newton's method by hand and in Python.
5. Compare Newton's method with **bisection** **[N6]** (binary search for a root **[N7]**).

---

## Part 1: The shape of a curve: concave up and concave down

f'(x) tells you whether the curve goes up or down. **f''(x)** tells you how it **bends**.

| f''(x) | the gradient is... | the curve bends like... | name |
|---|---|---|---|
| **positive** | increasing | a cup, ∪ (holds water) | **concave up** |
| **negative** | decreasing | a cap, ∩ (spills water) | **concave down** |

A **point of inflection** **[N8]** is where the bending **changes**: from ∪ to ∩, or from ∩ to ∪. There, f''(x) = 0 **and changes sign**.

> 💭 **Pause and think:** Imagine driving along the curve on a motorbike, left to right. Concave up (∪): you're turning left. Concave down (∩): you're turning right. The point of inflection is the exact moment you straighten the handlebars, before turning the other way. Can you think of a road near you with a point of inflection?

Careful, again: f''(x) = 0 is **not enough**. It must also **change sign**. For y = x⁴, f''(x) = 12x² is 0 at x = 0, but it's positive on both sides: ∪ then ∪. No inflection.

---

## Part 2: Curve sketching in five steps

1. **Intercepts.** Where does it cross the y-axis (put x = 0)? The x-axis (solve y = 0, if it's easy)?
2. **Stationary points.** Solve f'(x) = 0. Find y. Classify each (sign table, or f'').
3. **Inflection.** Solve f''(x) = 0. Check the sign changes. Find y.
4. **Ends.** What happens to y when x is very big (x → ∞) and very negative (x → −∞)?
5. **Sketch.** Plot the special points, then join them smoothly with the right shapes.

### Worked example 1: y = x³ − 3x²

**Step 1. Intercepts.**

```
x = 0:  y = 0. So (0, 0).
y = 0:  x³ − 3x² = 0
        x²(x − 3) = 0
        x = 0 or x = 3. So (0, 0) and (3, 0).
```

**Step 2. Stationary points.**

```
dy/dx = 3x² − 6x = 3x(x − 2) = 0
x = 0:  y = 0
x = 2:  y = 8 − 12 = −4
d²y/dx² = 6x − 6
At x = 0:  −6 < 0  →  maximum at (0, 0)
At x = 2:   6 > 0  →  minimum at (2, −4)
```

**Step 3. Inflection.**

```
d²y/dx² = 6x − 6 = 0  →  x = 1,  y = 1 − 3 = −2
x < 1: 6x − 6 < 0 (∩).   x > 1: 6x − 6 > 0 (∪).   It changes sign.
Point of inflection at (1, −2).
```

**Step 4. Ends.** For big x, the x³ is much bigger than the 3x². So:

```
x → ∞:   y → ∞       (up on the right)
x → −∞:  y → −∞      (down on the left)
```

**Step 5. Sketch.**

```
   y
   |
   |                         /
   0 ----●-----------------●----- x
   |    /(0,0) \          /(3,0)
   |   /   max   \       /
   |  /           ● (1,−2)  inflection
   | /             \   /
   |/               \_/
                    ●
                  (2,−4)  min
```

It comes up from the bottom left, over the hill at (0, 0), down through the inflection at (1, −2), into the valley at (2, −4), and up through (3, 0) to the top right. Check: is the inflection point exactly halfway between the max and min? (Yes: x = 1 is halfway between 0 and 2. This is true for every cubic.)

### Worked example 2: y = xe^(−x), the rain in the river

After a storm in the mountains, the river below the village rises, then slowly falls. A simple model of the **extra** water is y = xe^(−x) (x in hours, y in metres).

**Step 1.** x = 0: y = 0. y = 0: xe^(−x) = 0, and e^(−x) is never 0, so x = 0 only.

**Step 2.** Product rule, with u = x, v = e^(−x), v' = −e^(−x):

```
dy/dx = e^(−x) − xe^(−x) = e^(−x)(1 − x) = 0
x = 1,  y = 1 × e⁻¹ = 1/e ≈ 0.368
Sign table: x < 1: (1 − x) > 0, so +.   x > 1: (1 − x) < 0, so −.
+ then −: a maximum at (1, 0.368).
```

**Step 3.** Product rule again, on e^(−x)(1 − x):

```
d²y/dx² = −e^(−x)(1 − x) + e^(−x)(−1)
        = e^(−x)(−1 + x − 1)
        = e^(−x)(x − 2)
= 0 when x = 2,  y = 2e⁻² ≈ 0.271
x < 2: negative (∩).   x > 2: positive (∪).   Inflection at (2, 0.271).
```

**Step 4.** As x → ∞, e^(−x) shrinks much faster than x grows, so y → 0. (The river goes back to normal.)

**Step 5.**

```
   y
0.4|      ● (1, 0.368)  highest water
   |    /   \
0.3|   /     ● (2, 0.271)  inflection: falling fastest
   |  /        \
0.2| /           \
   |/              \__
0.1|                   \___
   |                        ‾‾‾‾‾‾‾‾‾‾‾‾‾
   ●-------+-------+-------+-------+------ x (hours)
   0       1       2       3       4
```

**What it means:** the river is highest after **1 hour**. It falls **fastest** at **2 hours** (the inflection: the gradient is most negative there). Then it falls more and more slowly, back to normal.

> 💭 **Pause and think:** At an inflection point, the gradient is at its biggest or its smallest. Why? (Hint: f'' is the gradient of f'. Where f'' = 0, f' is... flat. A stationary point of f'.)

---

## Part 3: Newton's method

### The idea

You want to solve f(x) = 0: find where the curve crosses the x-axis. You can't do it with algebra. So:

1. Make a guess, x₀.
2. Draw the **tangent** at x₀. A tangent is a straight line, and straight lines are easy.
3. Find where the tangent crosses the x-axis. That's your next guess, x₁. It's usually much closer.
4. Repeat.

```
   y
   |              /
   |             /  curve
   |            ●  (x₀, f(x₀))
   |          / |
   |        /   |
   |  tangent   |
   |     /      |
---+----●--●----+------- x
       x₁ root  x₀
```

### The formula

The tangent at x₀ has gradient f'(x₀) and passes through (x₀, f(x₀)):

```
y − f(x₀) = f'(x₀)(x − x₀)
```

It crosses the axis where y = 0:

```
−f(x₀) = f'(x₀)(x − x₀)
x − x₀ = −f(x₀)/f'(x₀)
x = x₀ − f(x₀)/f'(x₀)
```

**Newton's method:**

```
x_new = x − f(x)/f'(x)
```

Say it: "the new x is the old x, minus f over f-dash."

### Worked example 3: √2 without a √ button

√2 is the answer to x² − 2 = 0. So f(x) = x² − 2, f'(x) = 2x. Start at x₀ = 1.

```
x₁ = 1 − (1 − 2)/(2 × 1)          = 1 − (−1)/2       = 1.5
x₂ = 1.5 − (2.25 − 2)/(2 × 1.5)   = 1.5 − 0.25/3     = 1.416667
x₃ = 1.416667 − (2.006944 − 2)/2.833333               = 1.414216
x₄ = 1.414214 (to 6 d.p.)
```

The calculator says √2 = 1.41421356... Correct digits: 1, then 1, then 3, then 6, then 12. They **double** each step.

(The Babylonians **[N9]**, nearly 4000 years ago, found √2 like this on clay tablets: "average your guess and 2 ÷ your guess". Check: x − (x² − 2)/(2x) = (x + 2/x)/2. The same thing!)

### Worked example 4: Newton's own equation

f(x) = x³ − 2x − 5, f'(x) = 3x² − 2.

First, find a starting point: f(2) = 8 − 4 − 5 = −1 and f(3) = 27 − 6 − 5 = 16. The sign changes, so a root is between 2 and 3. f(2) is closer to 0, so start at x₀ = 2.

```
x₁ = 2 − f(2)/f'(2)  = 2 − (−1)/10  = 2.1
f(2.1)  = 9.261 − 4.2 − 5 = 0.061
f'(2.1) = 3 × 4.41 − 2 = 11.23
x₂ = 2.1 − 0.061/11.23 = 2.1 − 0.005432 = 2.094568
x₃ = 2.0945515
```

**Answer:** x ≈ **2.0945515**. Check: 2.0945515³ − 2 × 2.0945515 − 5 ≈ 0.0000000. ✓

### When Newton's method goes wrong

- **A flat tangent:** if f'(x) = 0, you divide by zero. A flat line never reaches the axis. Choose another start.
- **A bad start:** far from the root, the tangent can throw you somewhere silly, or to a **different** root.

So: always find a good start first (where the sign of f changes), and check your answer by putting it back into f.

---

## Part 4: Bisection: binary search for a root

There's a slower but **safer** method, and you already know it from Programming: **binary search**.

If f(low) < 0 and f(high) > 0, the root is between them. Look at the middle. If f(middle) < 0, the root is in the right half; otherwise, the left half. Throw the other half away. Repeat.

Each step **halves** the gap. It always works (if the sign changes), but it's slow: about **3 or 4 steps per decimal place**.

| | Bisection | Newton |
|---|---|---|
| Needs | a sign change | f'(x), and a good start |
| Each step | halves the gap | roughly doubles the correct digits |
| Can fail? | No | Yes (flat tangent, bad start) |
| Speed | slow and steady | very fast |

---

## Lab: Hunting a root (Programming Week 11: searching)

Open Thonny. Type this program and save it as `newton.py`:

```python
# newton.py
# Newton's method for x³ − 2x − 5 = 0 (Newton's own example, 1669)

def f(x):
    return x ** 3 - 2 * x - 5

def df(x):
    return 3 * x ** 2 - 2

x = 2
steps = 0
while abs(f(x)) > 0.0000001:
    x = x - f(x) / df(x)
    steps = steps + 1
    print("Step", steps, ": x =", round(x, 10))

print("Root:", round(x, 7), "after", steps, "steps")
```

You should see:

```
Step 1 : x = 2.1
Step 2 : x = 2.0945681211
Step 3 : x = 2.0945514817
Root: 2.0945515 after 3 steps
```

(`abs(f(x))` is the size of f(x), without its sign. The loop keeps going until f(x) is extremely close to 0.)

Now the binary search way. Save this as `bisection.py`:

```python
# bisection.py
# Binary search for a root of x³ − 2x − 5 = 0

def f(x):
    return x ** 3 - 2 * x - 5

low = 2       # f(2) = −1, below zero
high = 3      # f(3) = 16, above zero
steps = 0
while high - low > 0.0000001:
    mid = (low + high) / 2
    if f(mid) < 0:
        low = mid     # the root is in the right half
    else:
        high = mid    # the root is in the left half
    steps = steps + 1

print("Root:", round((low + high) / 2, 7), "after", steps, "steps")
```

You should see:

```
Root: 2.0945515 after 24 steps
```

The same answer. Newton: **3** steps. Bisection: **24**.

### Your turn

1. Change `newton.py` to find √2: f(x) = x² − 2, f'(x) = 2x, start at 1. How many steps? Do you get the numbers from Worked example 3?
2. Change `newton.py` to find ∛10 (the cube root of 10). What is f(x)? What is f'(x)? Where would you start?
3. In `newton.py`, start at x = 0 instead of 2. How many steps now? Look at the printed x values: where do they jump? Then start at x = 0.8165. What is the first x you get? Why? (Work out f'(0.8165). The tangent there is nearly flat.) If a program ever runs for ever, press the red **Stop** button in Thonny.

**Mark your lab (out of 10):**

- 3 marks: `newton.py` runs and gives the output above.
- 2 marks: `bisection.py` runs and gives the output above.
- 2 marks: you found √2 and ∛10 with Newton's method.
- 3 marks: you tried starts at 0 and 0.8165, and wrote in your notebook what happened, and why.

---

## Summary (read twice)

- f'' > 0: **concave up** ∪ (cup). f'' < 0: **concave down** ∩ (cap).
- **Point of inflection:** f'' = 0 **and changes sign**. The curve changes its bend. The gradient is biggest or smallest there.
- **Sketching in five steps:** intercepts; stationary points (and their kind); inflection; ends; sketch.
- **Newton's method:** x_new = x − f(x)/f'(x). It follows the tangent down to the axis. The correct digits roughly double each step.
- Find a start where **f changes sign**. Newton fails if f'(x) = 0 or the start is bad. Always check the answer in f.
- **Bisection** is binary search for a root: slow (halves each step) but never fails.

## Checklist: tick when done

- [ ] Can say what concave up, concave down and a point of inflection mean.
- [ ] Sketched y = x³ − 3x² in five steps on graph paper.
- [ ] Sketched the river curve y = xe^(−x), and said what the max and the inflection mean.
- [ ] Derived x_new = x − f(x)/f'(x) from the tangent line.
- [ ] Found √2 by hand with Newton's method, to 6 d.p.
- [ ] Ran `newton.py` and `bisection.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Make a table for Newton's method.** By hand, use four columns: x, f(x), f'(x), and x − f(x)/f'(x). Fill one row per step, and copy the last column into the first column of the next row. Keep all the calculator digits until the end. It's neat, fast, and hard to make mistakes in.

## Study tip

**Sketch, then check.** After you sketch a curve by hand, check it with Desmos (or a quick Python table of values). If they're different, don't just copy the computer: find **which step** went wrong. Was it a sign in f'? A wrong y-value? That's where the learning is.

---

## Revision questions

1. For y = x³ − 6x²: find where it is concave up and concave down, and the point of inflection.
2. Sketch y = x³ − 3x + 2. Find the intercepts (hint: x = 1 is a root; factorise), stationary points, inflection and ends.
3. Sketch y = 3x⁴ − 4x³. Show that (0, 0) is a stationary point of inflection, not a turning point.
4. Use Newton's method with x₀ = 2 to find √5 to 4 d.p. Show each step.
5. Use Newton's method to solve x³ + x − 1 = 0, starting at x₀ = 1, to 4 d.p.
6. Use Newton's method to solve cos x = x, starting at x₀ = 1. (Hint: f(x) = cos x − x. Radian mode!)
7. Why does Newton's method fail if you start at x₀ = 0 for f(x) = x² − 2? Draw the tangent there.

## Homework

1. **Square roots like the Babylonians.** Find √10 by "average your guess and 10 ÷ your guess", starting at 3. How many steps until your calculator can't tell the difference?
2. **Sketch from life.** Sketch the temperature of a day (from cold dawn, to hot afternoon, to cool night) as a curve. Mark the maximum, and where it's rising fastest (an inflection). At what time do you think each happens?

---

## Connections: how today links to everything else

- **Week 3:** the equation of a tangent line, which gives Newton's formula. **Week 4:** graphs and their shapes. **Week 6:** limits at infinity, for the ends of a curve.
- **Yesterday:** stationary points and the second derivative test.
- **Week 10:** the product rule with eˣ, for the river curve.
- **Programming Week 11:** binary search is bisection. **Data Structures and Algorithms:** you'll compare the speed of algorithms properly, and Newton's "doubling the digits" is called quadratic convergence.
- **Numerical methods, later:** your calculator's √ button, and every computer that solves equations, uses ideas like Newton's.

## End of Calculus, Chapter 52

That evening, Zarak dropped a pebble into the well behind the house, and listened.

One. Two. Plop.

"Two seconds," he said to Baba, who was filling the bucket. "So it's twenty metres deep. Five t squared. Five times four."

Baba wound the rope up and looked at it, coiled on the ground. "I tied this rope myself," he said. "It's nineteen metres. And it reaches the water with a little to spare."

Zarak frowned. Nineteen, not twenty. Where was the missing metre?

Then he heard it again, in his head. The plop. The plop has to **come back up**. The sound takes time too. Two seconds was the stone falling **and** the sound climbing.

He tried to write an equation for it, sitting on the edge of the well. It had a square root in it, and a plain d, mixed together. He couldn't solve it.

Then he smiled. He didn't have to solve it. He could **hunt** it.

---

## A word for you before you sleep

Today you learned to see a whole curve from a few numbers, and to solve equations that have no formula. Newton's method is more than 350 years old, and it's still inside the calculators, phones and computers you'll program. Every time you press √ on a calculator, something like Newton's tangent is sliding down to the answer.

---

## Notes (hard words explained)

- **[N1] Isaac Newton (1643–1727):** English scientist, one of the inventors of calculus.
- **[N2] Niels Abel (1802–1829):** Norwegian mathematician who proved that there is no formula for equations with x⁵.
- **[N3] Concave up:** bending like a cup (∪); the gradient is increasing.
- **[N4] Concave down:** bending like a cap (∩); the gradient is decreasing.
- **[N5] Intercept:** where a graph crosses an axis.
- **[N6] Bisection:** cutting in two. Here, halving the gap where the root is.
- **[N7] Root:** a solution of f(x) = 0; where the graph crosses the x-axis.
- **[N8] Point of inflection:** where the curve changes from ∪ to ∩, or ∩ to ∪.
- **[N9] Babylonians:** people who lived in Mesopotamia (now Iraq) about 4000 years ago, and wrote mathematics on clay tablets.
- **Iteration:** doing the same step again and again, each time using the last answer. Newton's method is an **iterative** method.
