# Calculus Week 7, Day 2: The Derivative

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** continuity: no gaps, holes or jumps. The IVT, and bisection.
- **Today:** **the derivative**: the steepness of a curve at **one point**, and then at **every** point. Found from **first principles** (straight from the limit). Tangent lines, rates of change, and where a derivative doesn't exist.
- **Tomorrow:** the problem class: the steepest step on the path, the speed of the walnut, and the fastest-changing day of the year.

## Our story: The ruler on the curve (Calculus, Chapter 32)

On Tuesday, Madam Shazia drew a big smooth curve on the board: a hill, like the path to the spring, rising slowly, then steeply, then flattening off at the top.

Then she took the long wooden board ruler and held it against the curve, so that it just **touched** it at one point, near the bottom.

"This ruler is a straight line. It touches the curve at one point, and goes the same way as the curve there. Its slope is the slope of the path at that point." She slid the ruler slowly up the hill, keeping it touching, tilting it as she went. Near the bottom it lay almost flat. Halfway up, it stood up steeply. At the top, it was flat again.

"Watch the ruler's slope. Low. Higher. Higher. Steepest... **here**." She stopped. "Then less. Less. Flat." She took the ruler away. "Every point on the curve has its own slope. That's a **new function**: for each x, the slope of the curve at x. We call it the **derivative**."

Zarak watched the ruler go up and down the hill in his mind, tilting and tilting back. It was like the way Baba walked up the path: leaning forward more and more on the steep part, then straightening up at the top.

"Baba's knees," he said, before he could stop himself.

The class laughed. Madam Shazia didn't.

"Go on."

"My grandfather says his knees know the steepest place on the path. They hurt most there. His knees are measuring the... the slope at each point. They're measuring the derivative."

"Then your grandfather," said Madam Shazia, "has been doing calculus for sixty years without a pencil." She picked up the chalk. "Let's learn to do it with one."

> **Big question for you:** Baba's knees "know" the steepness of the path without any mathematics. Many people know things through their bodies or their work: the farmer who can smell rain, the mason who sees a wall isn't straight. Is that knowledge as real as mathematics? What can the mathematics add, that the knees can't?

---

## Today's goals

1. Define the **derivative at a point** as a limit, and find it from first principles.
2. Find the **derivative function** f'(x) from first principles, for x², x³, linear functions, 1/x and √x.
3. Spot the pattern for powers of x.
4. Find the **equation of the tangent** to a curve at a point.
5. Explain the derivative as a **rate of change**, with units.
6. Recognise points where a function is **not differentiable** [N1]: corners and jumps.

---

## Part 1: The derivative at a point

Last week, you found the steepness of y = x² at x = 3 by taking chords, and shrinking them. That calculation has a name.

> **The derivative of f at x = a** is
>
> ```
>              f(a + h) − f(a)
> f'(a) = lim  ---------------
>         h→0         h
> ```
>
> if this limit exists. It is the **gradient of the tangent** to the curve at (a, f(a)).

Say it: "f dash of a" or "f prime of a".

The fraction (f(a + h) − f(a))/h is the **gradient of the chord** from x = a to x = a + h: the "rise over run" of Week 3. As h → 0, the chord turns into the tangent.

```
   y
   |                     /  chord (h big)
   |                   •
   |                 / /
   |               /  /    chord (h smaller)
   |             /   •
   |           /   / ____ tangent (h → 0)
   |         •  /___/
   |      ___/_/
   |    _/  (a, f(a))
   +----+-----------+------ x
        a         a + h
```

Finding a derivative straight from this limit is called working **from first principles** [N2].

### Worked example 1: f(x) = x² at x = 3 (again)

```
f(3 + h) − f(3) = (3 + h)² − 9 = 9 + 6h + h² − 9 = 6h + h²

f'(3) = lim  (6h + h²)/h = lim  (6 + h) = 6
        h→0                h→0
```

**f'(3) = 6.** Same as last week, now with its proper name.

---

## Part 2: The derivative function

Instead of a = 3, use a **general** x. Then you get the slope at **every** point at once: a new function, **f'(x)**, called the **derivative** of f.

```
               f(x + h) − f(x)
f'(x) = lim    ---------------
        h→0          h
```

### Worked example 2: f(x) = x²

```
Step 1: f(x + h) = (x + h)² = x² + 2xh + h²

Step 2: f(x + h) − f(x) = x² + 2xh + h² − x² = 2xh + h²

Step 3: divide by h:  (2xh + h²)/h = 2x + h          (h ≠ 0)

Step 4: let h → 0:    f'(x) = lim  (2x + h) = 2x
                              h→0
```

**f'(x) = 2x.** Now check it against last week's lab table (`chords.py`):

| x | 1 | 2 | 3 | 4 | 5 | −2 |
|---|---|---|---|---|---|---|
| 2x | 2 | 4 | 6 | 8 | 10 | −4 |

Exactly the pattern you found. Now you've **proved** it.

**The four steps**, every time: (1) write f(x + h); (2) subtract f(x); (3) divide by h; (4) let h → 0.

### Worked example 3: f(x) = x³

You need (x + h)³. Multiply (x + h)² = x² + 2xh + h² by (x + h):

```
(x + h)³ = x³ + 3x²h + 3xh² + h³

Step 2: f(x + h) − f(x) = 3x²h + 3xh² + h³
Step 3: divide by h:      3x² + 3xh + h²
Step 4: h → 0:            f'(x) = 3x²
```

**f'(x) = 3x².** At x = 2, the slope of y = x³ is 3 × 4 = 12.

### Worked example 4: a straight line, f(x) = 3x + 2

```
Step 1: f(x + h) = 3(x + h) + 2 = 3x + 3h + 2
Step 2: f(x + h) − f(x) = 3h
Step 3: 3h/h = 3
Step 4: f'(x) = 3
```

**f'(x) = 3.** Of course: a straight line has the **same** slope everywhere, and y = 3x + 2 has gradient 3 (Week 3, y = mx + c). The derivative agrees.

And a **constant**, f(x) = 7? f(x + h) − f(x) = 7 − 7 = 0, so **f'(x) = 0**. A flat line has slope 0.

### Worked example 5: f(x) = 1/x

```
Step 1: f(x + h) = 1/(x + h)

Step 2: 1/(x + h) − 1/x = x/(x(x + h)) − (x + h)/(x(x + h))      (common bottom)
                        = (x − x − h)/(x(x + h))
                        = −h/(x(x + h))

Step 3: divide by h:  −1/(x(x + h))

Step 4: h → 0:        f'(x) = −1/(x · x) = −1/x²
```

**f'(x) = −1/x².** It's always negative: y = 1/x always goes **down** as x increases (Week 4's graph).

### Worked example 6: f(x) = √x

This needs last week's conjugate trick.

```
Steps 1–3:  (√(x + h) − √x)/h

Multiply top and bottom by (√(x + h) + √x):

   (x + h) − x                h                    1
  -------------------  =  -------------------  =  -----------------
  h(√(x + h) + √x)       h(√(x + h) + √x)        √(x + h) + √x

Step 4: h → 0:   f'(x) = 1/(√x + √x) = 1/(2√x)
```

**f'(x) = 1/(2√x)**, for x > 0. At x = 4: 1/(2 × 2) = 1/4. (Day 2 of last week found exactly this number in a different way!)

---

## Part 3: The pattern

Put the results side by side, written as powers (Week 1: 1/x = x⁻¹, √x = x^(1/2)):

| f(x) | as a power | f'(x) | as a power |
|---|---|---|---|
| 7 | 7x⁰ | 0 | 0 |
| x | x¹ | 1 | 1x⁰ |
| x² | x² | 2x | 2x¹ |
| x³ | x³ | 3x² | 3x² |
| 1/x | x⁻¹ | −1/x² | −1x⁻² |
| √x | x^(1/2) | 1/(2√x) | (1/2)x^(−1/2) |

Do you see it? **The power comes down in front, and the power goes down by one.**

```
f(x) = xⁿ    →    f'(x) = n·xⁿ⁻¹
```

This is the **power rule**. It works for every power, whole or fraction, positive or negative. You'll prove it in Week 9, and after that you'll never need first principles for powers again. But today, the point is to see **where** it comes from: from the limit, every time.

**Notation.** There are two common ways to write the derivative:

| Leibniz [N3] | Lagrange | Say it |
|---|---|---|
| dy/dx | f'(x) | "d y by d x" / "f dash of x" |

dy/dx reminds you that it came from (change in y)/(change in x), as the changes shrink to nothing. It is **not** a fraction you can cancel: it's one symbol.

---

## Part 4: The tangent line

The **tangent** at x = a passes through the point (a, f(a)), with gradient f'(a). From Week 3, a line through (x₁, y₁) with gradient m is y − y₁ = m(x − x₁). So:

```
Tangent at x = a:   y − f(a) = f'(a)(x − a)
```

### Worked example 7

Find the equation of the tangent to y = x² at x = 3.

```
Point:     f(3) = 9                → (3, 9)
Gradient:  f'(x) = 2x, so f'(3) = 6
Tangent:   y − 9 = 6(x − 3)
           y − 9 = 6x − 18
               y = 6x − 9
```

**Check:** at x = 3, the line gives 6(3) − 9 = 9 ✓ (it goes through the point). Near x = 3, the curve and line are very close: at x = 3.1, the curve is 9.61, the line 9.6.

---

## Part 5: The derivative as a rate of change

The slope of a graph is "how fast y changes when x changes". So the derivative is a **rate of change** [N4], with units of **(units of y) per (unit of x)**.

| y | x | dy/dx means | Units |
|---|---|---|---|
| distance fallen s (m) | time t (s) | **speed** | m/s |
| height of the path (m) | distance across (m) | **steepness** | m per m |
| tea temperature (°C) | time (min) | **cooling rate** | °C per min |
| daylight (hours) | day of year | how fast days are lengthening | hours per day |

### Worked example 8: the falling stone

s(t) = 5t². From first principles (like worked example 2, with 5 in front):

```
s(t + h) − s(t) = 5(t + h)² − 5t² = 5(t² + 2th + h²) − 5t² = 10th + 5h²
divide by h:     10t + 5h
h → 0:           s'(t) = 10t
```

**The speed at time t is 10t m/s.** At t = 2: 20 m/s. At t = 3: 30 m/s. At t = 1.76 (when the walnut lands): 17.6 m/s. All of last week's answers, in **one line**. This is what Madam Shazia meant.

---

## Part 6: When there is no derivative

Not every continuous function has a derivative everywhere.

### Corners: f(x) = |x| at x = 0

```
   y
   |\        /
   | \      /       slope −1 on the left, +1 on the right
   |  \    /
   |   \  /
   |    \/          a sharp corner at (0, 0)
   +-----+------ x
         0
```

```
Chord gradient at 0:  (|0 + h| − |0|)/h = |h|/h

From the right (h > 0):  |h|/h = h/h = 1
From the left  (h < 0):  |h|/h = −h/h = −1
```

The left and right limits are different (−1 and 1), so **the limit doesn't exist: |x| is not differentiable at 0.** There's no single tangent at a corner: you can balance the ruler at many different angles.

|x| **is** continuous at 0 (no lifting the pencil). So:

> **Continuous does not mean differentiable.** A corner is joined, but not **smooth**.

That was Imran and Zarak's bumpy bus: continuous, but full of corners.

### Jumps and holes

If f is **not continuous** at a, it can't be differentiable there either. (The chord from a point to the far side of a jump stands up more and more steeply as h → 0.) So:

> **Differentiable ⇒ continuous.** But **not** the other way round.

```
    differentiable  ⊂  continuous  ⊂  all functions
    (smooth)           (joined)
```

> 💭 **Pause and think:** "Joined" and "smooth" are different. A conversation can be joined (nobody walks out) but not smooth (full of sharp turns). A friendship, a week of study, a journey: think of one that was joined but not smooth. What made the corners? Did they matter in the end?

---

## Lab: Checking derivatives with Python (Programming Week 7: functions)

```python
# slope.py
# Estimate the derivative of f(x) = x³ with a very small h,
# and compare with the formula from first principles, 3x².

def f(x):
    return x ** 3

def slope(x, h):
    return (f(x + h) - f(x)) / h

for x in [-2, -1, 0, 1, 2, 3]:
    estimate = slope(x, 0.0001)
    exact = 3 * x ** 2
    print(f"x = {x}: chord gradient {estimate:.4f}, formula 3x² gives {exact}")
```

**What you should see:**

```
x = -2: chord gradient 11.9994, formula 3x² gives 12
x = -1: chord gradient 2.9997, formula 3x² gives 3
x = 0: chord gradient 0.0000, formula 3x² gives 0
x = 1: chord gradient 3.0003, formula 3x² gives 3
x = 2: chord gradient 12.0006, formula 3x² gives 12
x = 3: chord gradient 27.0009, formula 3x² gives 27
```

The chord gradients are **very** close to 3x², but not exact. (They're 3x² + 3xh + h², from worked example 3, with h = 0.0001.)

**Try:**
1. Change `f` to `return 1 / x` and `exact` to `-1 / x ** 2`. Remove 0 from the list (why?).
2. Change `f` to `return abs(x)`, and print `slope(0, 0.0001)` and `slope(0, -0.0001)`. What do you get? Why?

---

## Summary (read twice)

- **f'(a) = lim h→0 (f(a + h) − f(a))/h**: the gradient of the tangent at x = a.
- **First principles, four steps:** write f(x + h); subtract f(x); divide by h; let h → 0.
- **Results:** constant → 0; mx + c → m; x² → 2x; x³ → 3x²; 1/x → −1/x²; √x → 1/(2√x).
- **Pattern (power rule):** xⁿ → n·xⁿ⁻¹ (proved in Week 9).
- **Tangent:** y − f(a) = f'(a)(x − a).
- **Rate of change:** units of y per unit of x. s(t) = 5t² → speed 10t m/s.
- **Not differentiable** at corners (|x| at 0), jumps, holes. Differentiable ⇒ continuous, not the reverse.

---

## Checklist: tick when done

- [ ] Can write the definition of f'(x) from memory.
- [ ] Did worked examples 2 to 6 myself, with the four steps written out.
- [ ] Found the tangent to y = x² at x = 3, and checked it at x = 3.1.
- [ ] Ran `slope.py`, and tried 1/x and |x|.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Don't let h → 0 too early.** If you put h = 0 before dividing, you get 0/0 and you're stuck. Always: expand, subtract, **cancel the h** (every term on top should have an h), and only then let h → 0. If, after subtracting, there's a term on top **without** an h, you've made a mistake in step 1 or 2: the f(x) terms should always cancel completely.

## Study tip

**Learn the four steps by heart, like a recipe.** First principles looks long, but it's always the same four steps in the same order. Write them on a card: (1) f(x + h), (2) subtract f(x), (3) divide by h, (4) h → 0. Bibi doesn't think about each step of making roti; her hands just know. Do five examples, and your hands will know too.

---

## Revision questions

1. From first principles, find the derivative of f(x) = x² + 3x.
2. From first principles, find the derivative of f(x) = 5 − 2x. Explain your answer using the graph.
3. From first principles, find the derivative of f(x) = 2x². What is the gradient of the curve at x = −1?
4. Find the equation of the tangent to y = x³ at x = 2. (Use f'(x) = 3x².)
5. Using f'(x) = −1/x², find the gradient of y = 1/x at x = 2 and at x = −2. What do you notice?
6. g(x) = |x − 3|. (a) Is g continuous at x = 3? (b) Is g differentiable at x = 3? Explain with left and right chord gradients.
7. A stone falls s(t) = 5t² metres. Using s'(t) = 10t: (a) how fast is it falling at t = 4 s? (b) When is it falling at 25 m/s?

## Homework

1. **Rates of change at home.** Find four things that change, and write the rate of change with its units: like "the bucket fills at 2 litres per minute". For one of them, say if the rate is steady (a straight-line graph) or changing (a curve).
2. **The ruler game.** Draw a large smooth hill on squared paper. Hold a ruler against it at five points, and estimate the slope at each (rise over run, from the ruler). Plot your five slopes on a second graph. That second graph is the derivative.

---

## Connections: how today links to everything else

- **Week 1:** powers, negative and fractional indices (Part 3). **Week 3:** gradient, y − y₁ = m(x − x₁). **Week 2:** absolute value. **Week 4:** the graph of 1/x.
- **Week 6:** limits, the conjugate, chords → tangents. **Yesterday:** continuity.
- **Programming Week 7:** two functions, `f` and `slope`, one using the other.
- **Week 9:** differentiation **rules** (power, product, quotient), so you rarely need first principles.
- **Week 11:** using derivatives: the highest and lowest points, speeds, and Newton's method.

## End of Calculus, Chapter 32

That evening, Zarak found Baba in the courtyard, rubbing his knees with mustard oil.

"Baba. Our teacher says your knees do calculus."

Baba looked at his knees as if they had done something behind his back. "Do they?"

"They know how steep the path is at each step. That's called the derivative. It's the most important thing in the subject. We spent six weeks getting to it."

Baba thought about it, still rubbing. "Six weeks to learn what my knees know."

"But your knees can only tell you about this path," said Zarak. "With the derivative, I can work out how steep **any** path is. Even one I've never walked. Even one on the moon. As long as someone gives me the curve."

Baba stopped rubbing, and looked at him for a long moment.

"Then your knees," he said, "will not have to hurt as much as mine." He put the cap back on the oil bottle. "That is a good thing to learn. Now help me up."

---

## A word for you before you sleep

Today, you met the derivative. It took six weeks to get here, and it took the human race two thousand years, from Zeno to Newton. You found the slope of x², x³, 1/x and √x at every point, straight from the limit. You saw the power rule appear out of the pattern. And you learned that the speed of a falling stone, the steepness of a path and the cooling of tea are all the same idea. If you understood half of today, you've understood the centre of calculus. The rest of the course is learning to use it.

---

## Notes (hard words explained)

- **[N1] Differentiable:** having a derivative. f is differentiable at a if the limit f'(a) exists.
- **[N2] First principles:** working straight from the definition, without any shortcuts or rules.
- **[N3] Leibniz:** Gottfried Leibniz (1646–1716), a German mathematician who invented calculus at the same time as Isaac Newton in England. The dy/dx notation is his.
- **[N4] Rate of change:** how fast one thing changes compared with another, like metres per second or degrees per minute.
- **Derivative:** the slope of a function at each point; a new function, f'(x) or dy/dx.
- **Tangent:** the straight line that touches a curve at a point, with the same slope as the curve there.
