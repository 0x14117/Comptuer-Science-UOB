# Calculus Week 13, Day 2: The Fundamental Theorem of Calculus

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, graph paper, a calculator (**radian mode**), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** areas by thin rectangles (Riemann sums), the definite integral ∫ₐᵇ f(x) dx as their limit, signed area, and the area under a velocity graph.
- **Today:** the **Fundamental Theorem of Calculus** **[N1]** **[N2]**: to find an area, you don't need a thousand rectangles. Just find an antiderivative F, and work out **F(b) − F(a)**. Why it's true, how to use it, and substitution with limits.
- **Tomorrow:** the problem class: **Baba's field, exactly**. And more areas.

## Our story: The two halves (Calculus, Chapter 62)

On Tuesday, Madam Shazia came into the classroom and didn't say anything at all.

She drew a curve on the left side of the board, with the area under it shaded, from a fixed line to a moving line. She labelled it **A(x)**: the area so far.

Then she moved the line a tiny bit to the right, and shaded the extra thin strip. Its height was f(x). Its width was h.

"How much did the area grow?" she asked.

"About f(x) times h," said Sana.

"So how **fast** is the area growing? The rate. The extra area, divided by h."

The class worked it out together. f(x) × h, divided by h. Just f(x).

"So the derivative of the area is..."

"f(x)," said Zarak. And then he stopped, because he'd heard what he'd said.

The derivative of the area is the function. So the area is a function whose derivative is f. So the area is an **antiderivative** of f.

Week 12 and Week 13. Going backwards from a rate, and adding up thin strips. They weren't two things. They were **one** thing.

He looked up at Madam Shazia. She was watching him, and she was smiling, the way she'd smiled at the very first lesson, when she'd drawn the steep path and the curved field side by side on the board.

"Newton and Leibniz **[N3]** both found this," she said, "about 350 years ago, and it changed the world. The two big questions of calculus, the slope and the area, are the same question, turned round. That's why it's called the **fundamental** theorem."

Nobody in the class said anything for a moment. Even Imran was quiet.

> **Big question for you:** For twelve weeks, the slope (the derivative) and the area (the integral) seemed to be two different subjects. Then, in one diagram, they turned out to be the same idea, going opposite ways. Have you ever found that two things you thought were separate were really connected? How did it feel?

---

## Today's goals

1. Understand the **area function** **[N4]** A(x), and why A'(x) = f(x).
2. Use the **Fundamental Theorem**: ∫ₐᵇ f(x) dx = F(b) − F(a).
3. Write it with square brackets: [F(x)]ₐᵇ **[N5]**.
4. Use the **properties** of definite integrals.
5. Use **substitution** in a definite integral, by **changing the limits**.
6. Check the theorem against Riemann sums in Python, and **save the results to a file**.

---

## Part 1: The area so far

Fix a starting point a. For any x, let **A(x)** be the area under the curve y = f(x), from a to x: the area "so far".

```
  y
   |          ____
   |     ____/    \___  y = f(x)
   |   _/░░░░░░░░│▓\
   |  /░░░░░░░░░░│▓ │
   | /░░░░A(x)░░░│▓ │
   +──┴──────────┴──┴─── 
      a          x  x+h
```

As x moves to the right, the area A(x) grows. **How fast?**

Move x a tiny bit, to x + h. The area grows by the thin strip ▓, from x to x + h. That strip is almost a rectangle: height f(x), width h.

```
A(x + h) − A(x) ≈ f(x) × h
```

Divide by h:

```
[A(x + h) − A(x)] / h ≈ f(x)
```

The left side is the slope of A, from first principles (Week 7). As h → 0, the strip becomes a perfect rectangle, the ≈ becomes =, and:

```
A'(x) = f(x)
```

**The rate at which the area grows is the height of the curve.** Tall curve: the area grows fast. Short curve: slowly. Below the axis: the (signed) area shrinks.

So A(x) is an **antiderivative** of f(x).

> 💭 **Pause and think:** Imagine painting a wall from left to right, with a roller. The wall's height changes along its length (it's under a sloping roof). The faster rate of painting (square metres per second) happens where the wall is tallest. The rate of area = the height. That's Part 1, with a paint roller.

---

## Part 2: The Fundamental Theorem

We want ∫ₐᵇ f(x) dx: the area from a to b. That's A(b).

We know A is an antiderivative of f. Suppose F is **any** antiderivative of f (the one you'd find with last week's rules). Antiderivatives only differ by a constant (Week 12), so:

```
A(x) = F(x) + C
```

At x = a, the area so far is **zero** (no width yet): A(a) = 0. So:

```
0 = F(a) + C,  so  C = −F(a)
A(x) = F(x) − F(a)
```

At x = b:

```
A(b) = F(b) − F(a)
```

**The Fundamental Theorem of Calculus:**

```
 b
 ∫ f(x) dx = F(b) − F(a),      where F is any antiderivative of f
 a
```

In words: **to find the area under f from a to b, find an antiderivative, and subtract its value at a from its value at b.**

### The square-bracket notation

We write F(b) − F(a) as **[F(x)]ₐᵇ**. It means: "put in the top number, put in the bottom number, subtract."

### Worked example 1: ∫₀² x² dx

```
 2                2
 ∫ x² dx = [x³/3]   = 2³/3 − 0³/3 = 8/3 − 0 = 8/3
 0                0
```

**8/3.** Yesterday it took 10,000 rectangles to get close. Today, one line, and it's **exact**. Archimedes needed a book.

### What happened to the + C?

Try it with + C:

```
[x³/3 + C]₀² = (8/3 + C) − (0 + C) = 8/3
```

The C **cancels**. So for definite integrals, we leave it out. (Only for **definite** integrals! Indefinite ones still need it.)

### Worked example 2: ∫₁³ (2x + 1) dx

```
[x² + x]₁³ = (9 + 3) − (1 + 1) = 12 − 2 = 10
```

Check with geometry: a trapezium with parallel sides 3 and 7 and width 2: ½ × (3 + 7) × 2 = 10 ✓.

### Worked example 3: ∫₀^π sin x dx

```
[−cos x]₀^π = (−cos π) − (−cos 0) = (−(−1)) − (−1) = 1 + 1 = 2
```

One hump of the sine wave has area **exactly 2**. (Yesterday's lab got 2.000001.) Be careful with the double minus signs: write every bracket.

### Worked example 4: ∫₀¹ eˣ dx and ∫₁^e (1/x) dx

```
[eˣ]₀¹ = e¹ − e⁰ = e − 1 ≈ 1.718

[ln x]₁^e = ln e − ln 1 = 1 − 0 = 1
```

The area under 1/x from 1 to e is exactly 1. (That's actually another way to **define** e: the number where this area reaches 1.)

### Worked example 5: the bus, again

The bus braking: v(t) = 20 − 4t, from t = 0 to t = 5.

```
 5
 ∫ (20 − 4t) dt = [20t − 2t²]₀⁵ = (100 − 50) − 0 = 50 m
 0
```

Week 12: 50 m by antiderivative and C. Yesterday: 50 m as the area of a triangle. Today: 50 m by the Fundamental Theorem. Three roads, one place.

---

## Part 3: Properties of definite integrals

These all follow from "signed area" or from F(b) − F(a):

| Property | Why |
|---|---|
| ∫ₐᵃ f(x) dx = 0 | no width, no area. F(a) − F(a) = 0 |
| ∫ᵦᵃ f(x) dx = −∫ₐᵇ f(x) dx | swapping the limits swaps F(b) − F(a) to F(a) − F(b) |
| ∫ₐᵇ f dx + ∫ᵦᶜ f dx = ∫ₐᶜ f dx | the area from a to b, plus from b to c, is from a to c |
| ∫ₐᵇ k f(x) dx = k ∫ₐᵇ f(x) dx | a number in front comes out |
| ∫ₐᵇ (f ± g) dx = ∫ₐᵇ f dx ± ∫ₐᵇ g dx | do each part separately |

**Worked example 6:** if ∫₀³ f(x) dx = 7 and ∫₀⁵ f(x) dx = 12, find ∫₃⁵ f(x) dx.

```
∫₀³ f + ∫₃⁵ f = ∫₀⁵ f
7 + ∫₃⁵ f = 12
∫₃⁵ f(x) dx = 5
```

---

## Part 4: Substitution with limits

When you substitute u for x in a definite integral, the limits are x-values. **Change them into u-values too.** Then you never need to swap back.

### Worked example 7: ∫₀¹ 2x(x² + 1)³ dx

```
u = x² + 1,  du = 2x dx
Change the limits:  x = 0 → u = 0 + 1 = 1
                    x = 1 → u = 1 + 1 = 2
 1                         2
 ∫ 2x(x² + 1)³ dx  =  ∫ u³ du  =  [u⁴/4]₁²  =  16/4 − 1/4  =  15/4
 0                         1
```

**15/4 = 3.75.** (Check the other way: the antiderivative is (x² + 1)⁴/4; [(x² + 1)⁴/4]₀¹ = 16/4 − 1/4 = 15/4 ✓.)

### Worked example 8: ∫₀^(π/2) sin x cos x dx

```
u = sin x,  du = cos x dx
x = 0   → u = sin 0 = 0
x = π/2 → u = sin(π/2) = 1
∫₀¹ u du = [u²/2]₀¹ = ½ − 0 = ½
```

> 💭 **Pause and think:** Why must you change the limits? The 0 and 1 in Example 7 are **x**-values. After the substitution, the variable is u. If you put x-values into a u-formula, you'd be mixing two different rulers. Every screw on the paper, including the limits.

---

## Lab: Two ways, one answer, saved in a file (Programming Week 13: files)

This program finds four areas two ways: with 1000 midpoint strips (yesterday), and with F(b) − F(a) (today). Then it **writes** the results to a file, so you can keep them. (Programming Week 13: `with open(..., "w")` and `write`.)

Type it and save it as `ftc.py`:

```python
# ftc.py
# Two ways to find an area: add up 1000 strips, or use F(b) − F(a).
import math

def mid_sum(f, a, b, n):
    width = (b - a) / n
    total = 0
    for i in range(n):
        x = a + (i + 0.5) * width
        total = total + f(x) * width
    return total

def f1(x):
    return x ** 2

def F1(x):
    return x ** 3 / 3

def f2(x):
    return math.sin(x)

def F2(x):
    return -math.cos(x)

def f3(x):
    return math.exp(x)

def F3(x):
    return math.exp(x)

def f4(x):
    return 1 / x

def F4(x):
    return math.log(x)

problems = [
    ("x^2 from 0 to 2", f1, F1, 0, 2),
    ("sin x from 0 to pi", f2, F2, 0, math.pi),
    ("e^x from 0 to 1", f3, F3, 0, 1),
    ("1/x from 1 to e", f4, F4, 1, math.e),
]

with open("ftc-results.txt", "w") as file:
    for name, f, F, a, b in problems:
        strips = mid_sum(f, a, b, 1000)
        theorem = F(b) - F(a)
        line = f"{name:20} strips {strips:.6f}   F(b) - F(a) {theorem:.6f}"
        print(line)
        file.write(line + "\n")

print("Saved in ftc-results.txt")
```

You should see (and the same lines will be in the file `ftc-results.txt`, in the same folder as your program):

```
x^2 from 0 to 2      strips 2.666666   F(b) - F(a) 2.666667
sin x from 0 to pi   strips 2.000001   F(b) - F(a) 2.000000
e^x from 0 to 1      strips 1.718282   F(b) - F(a) 1.718282
1/x from 1 to e      strips 1.000000   F(b) - F(a) 1.000000
Saved in ftc-results.txt
```

Notes:

- The list holds **tuples of five things**: a name, two functions, and two limits. `for name, f, F, a, b in problems:` unpacks all five.
- We write "pi" and "x^2" in the names, not π and x², because on Windows, files sometimes can't store those symbols without extra settings.

**Your turn:**

1. Open `ftc-results.txt` in Notepad. Are the lines there?
2. Add a fifth problem: ∫₀¹ 2x(x² + 1)³ dx (Worked example 7). For F, use (x² + 1)⁴/4. Do you get 3.75 both ways?
3. Add a sixth: ∫₀^(2π) sin x dx. What do both ways give? Why?
4. **Think:** the strips method needs 1000 steps; the theorem needs 2. Why would anyone ever use the strips? (Hint: Week 12, Day 2, Part 4.)

**Mark your lab (out of 10):**

- 3 marks: `ftc.py` runs, prints the table, and makes the file.
- 2 marks: you opened the file and saw the lines.
- 2 marks: problem 5 added, 3.75 both ways.
- 2 marks: problem 6 added and explained.
- 1 mark: question 4 answered.

---

## Summary (read twice)

- **The area function** A(x) = area from a to x. Its derivative is **f(x)**: the area grows at the rate of the curve's height.
- **The Fundamental Theorem:** ∫ₐᵇ f(x) dx = **F(b) − F(a)**, where F is any antiderivative of f.
- Write it **[F(x)]ₐᵇ**: top, minus bottom. The + C cancels, so leave it out of definite integrals.
- **Properties:** ∫ₐᵃ = 0; swapping limits changes the sign; areas can be split and joined; numbers come out; sums split.
- **Substitution with limits:** change the x-limits into u-limits. Then no need to swap back.
- Slope and area, derivative and integral: **one idea, two directions.**

## Checklist: tick when done

- [ ] Can explain, with a drawing, why A'(x) = f(x).
- [ ] Can say the Fundamental Theorem, and why the + C cancels.
- [ ] Found ∫₀² x² dx = 8/3 in one line.
- [ ] Found ∫₀^π sin x dx = 2, writing every bracket and sign.
- [ ] Used the properties (Worked example 6).
- [ ] Did a substitution with changed limits (Worked examples 7 and 8).
- [ ] Ran `ftc.py`, found the file, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Brackets for every value.** When you work out [F(x)]ₐᵇ, write it as ( F(b) ) − ( F(a) ), with both brackets, even when it seems obvious. Most mistakes in definite integrals are a minus sign lost when F(a) is negative, like −cos 0 = −1. The brackets protect you. (Week 7's one thing, "minus before a bracket", is back.)

## Study tip

**Tell the story of the theorem.** Explain the Fundamental Theorem to someone, using only a drawing and the paint roller: "the area grows as fast as the curve is tall, so the area is the antiderivative". If you can tell it as a story, without symbols, you understand it. Then add the symbols.

---

## Revision questions

1. Find: (a) ∫₀³ x² dx (b) ∫₁⁴ (3x² − 2x) dx (c) ∫₀² (x³ + 1) dx (d) ∫₁⁹ √x dx
2. Find: (a) ∫₀^(π/2) cos x dx (b) ∫₀² e^(2x) dx (exact, and to 2 d.p.) (c) ∫₁⁴ 1/x dx (exact, and to 3 d.p.)
3. Find ∫₋₁² (x² − 1) dx. Is the answer the total area between the curve and the x-axis? Why not?
4. ∫₀⁴ f(x) dx = 10 and ∫₀⁴ g(x) dx = 3. Find: (a) ∫₀⁴ 2f(x) dx (b) ∫₀⁴ (f(x) − g(x)) dx (c) ∫₄⁰ f(x) dx
5. Use a substitution with changed limits: (a) ∫₀¹ 3x²(x³ + 1)⁴ dx (b) ∫₀² x e^(x²) dx (c) ∫₀^(π/2) sin²x cos x dx
6. A car's velocity is v(t) = 3t² − 12t + 15 m/s. How far does it travel from t = 0 to t = 4 s?
7. Show that ∫₀ᵏ x dx = k²/2, and explain why this is the area of a triangle.

## Homework

1. **The paint roller.** Draw a wall with a sloping top on graph paper. Imagine painting it from left to right at a steady speed. Sketch a graph of "area painted so far" against x. Where is it steepest? Mark where the wall is tallest. Are they in the same place?
2. **Write the theorem in your own words**, in one sentence, on the first page of your notebook, where you'll see it every day for the rest of the course.

---

## Connections: how today links to everything else

- **Week 6:** limits. **Week 7:** the derivative from first principles (used in Part 1).
- **Week 12:** antiderivatives, now finding areas. **Yesterday:** Riemann sums, now done in one line.
- **Week 7's one thing:** minus before a bracket, in [F(x)]ₐᵇ.
- **Programming Week 13:** writing results to a file.
- **Tomorrow:** Baba's field, exactly.
- **History:** Newton (England) and Leibniz (Germany) found the theorem separately in the 1660s–1680s, and argued for years about who was first. Leibniz gave us the ∫ and the dx.
- **Everywhere:** every time an engineer, a doctor or a computer turns a rate into a total, this theorem is underneath.

## End of Calculus, Chapter 62

That evening, Zarak went down to the field alone, with his notebook, and sat on the stone wall at the end of the path.

The sun was going down behind the mountain, and the walnut tree's shadow was running out across the grass. He knew how fast now. He knew how steep the path to the spring was, step by step. He knew how much water was in Uncle's tank, and where the bus would stop.

And now he knew that the steepness and the area were the same thing, turned round.

He looked at the field. Nine numbers in his notebook, and a theorem in his head. Tomorrow, in the problem class, he'd find a formula for the river bank, and then...

He didn't do it then. He wanted to do it in the morning, properly, with Madam Shazia watching. And then he wanted to bring the answer home and give it to Baba.

He sat there until the shadow had gone, and walked home in the dark.

---

## A word for you before you sleep

Today you learned the most important theorem in this course, and one of the most important in all of mathematics. Slopes and areas, rates and amounts, derivatives and integrals: two halves of one idea. Everything you did in Weeks 6 to 12 was building up to this one line: ∫ₐᵇ f(x) dx = F(b) − F(a). Write it somewhere you'll see it. You've earned it.

---

## Notes (hard words explained)

- **[N1] Fundamental:** the most basic and important; the foundation everything else stands on.
- **[N2] Theorem:** a statement that has been proved to be true.
- **[N3] Gottfried Leibniz (1646–1716):** a German mathematician and philosopher who, at the same time as Newton, invented calculus; he gave us the symbols ∫ and dx.
- **[N4] Area function:** A(x), the area under a curve from a fixed start a up to x.
- **[N5] [F(x)]ₐᵇ:** F(b) − F(a).
