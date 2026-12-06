# Calculus Week 9, Day 1: The Power, Sum and Constant Rules

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Last week:** the midterm, and a plan for the second half.
- **Today:** the first **rules of differentiation**: the **power rule** (proved with Khayyam's triangle **[N3]**), the **constant multiple** and **sum** rules. Derivatives of any polynomial in one line. Tangents and **normals**. The **second derivative** **[N4]**.
- **Tomorrow:** the **product** and **quotient** rules.

## Our story: Khayyam's triangle (Calculus, Chapter 41)

On Monday morning, the question was still on the board from Friday: d/dx (x⁷) = ?, and next to it, in Madam Shazia's handwriting, **7x⁶**.

"How do we **know**?" she said. "Imran started first principles on Friday, and stopped at (x + h)⁷. Nobody wants to multiply (x + h) by itself seven times." She drew a small triangle of numbers on the board:

```
            1
          1   1
        1   2   1
      1   3   3   1
    1   4   6   4   1
```

"Each number is the sum of the two above it. Who knows what this is called?"

Nobody did.

"In Europe, they call it Pascal's triangle, after a Frenchman in the 1600s. But it was known in Baghdad and in Persia six hundred years earlier. The mathematician and poet **Omar Khayyam** **[N5]** wrote about it nearly a thousand years ago. In Iran, it's still called **Khayyam's triangle**." She tapped the bottom row. "These are the numbers in front of every term when you multiply out (x + h)⁴. And this triangle will prove the power rule for us, for every whole number at once, without multiplying anything."

Sana's hand was already up. "Omar Khayyam, the poet? From the Rubaiyat?"

"The same man," said Madam Shazia. "He also measured the length of the year more accurately than anyone in Europe did for five hundred years. Some people are poets **and** mathematicians." She smiled. "Some people are shepherds and mathematicians, too."

Zarak looked down at his notebook, and didn't look up for a while.

> **Big question for you:** Omar Khayyam was a poet, an astronomer and a mathematician. Today we usually say people are "good at arts" **or** "good at science". Is that a real difference, or one we've made up? Can the same mind love poems and equations?

---

## Today's goals

1. Prove the **power rule** for whole-number powers, using Khayyam's triangle.
2. Use the power rule for **any** power: negative and fractional too.
3. Use the **constant multiple** and **sum/difference** rules to differentiate any polynomial.
4. **Rewrite** before you differentiate: roots and fractions as powers; expand brackets; divide out.
5. Find **tangents** and **normals** [N1].
6. Find the **second derivative**, and say what it means.

---

## Part 1: The power rule, and why it's true

### Khayyam's triangle

Multiply out (x + h)ⁿ for small n:

```
(x + h)¹ = x + h                                     1  1
(x + h)² = x² + 2xh + h²                             1  2  1
(x + h)³ = x³ + 3x²h + 3xh² + h³                     1  3  3  1
(x + h)⁴ = x⁴ + 4x³h + 6x²h² + 4xh³ + h⁴             1  4  6  4  1
```

The numbers in front are the rows of the triangle. And look at the **second** number in each row: 1, 2, 3, 4. In row n, it's always **n**. So for any whole number n:

```
(x + h)ⁿ = xⁿ + n·xⁿ⁻¹·h + (terms with h², h³, ...)
```

### The proof

Now first principles for f(x) = xⁿ is easy:

```
Step 1: f(x + h) = xⁿ + n·xⁿ⁻¹·h + (terms with h², h³, ...)

Step 2: f(x + h) − f(x) = n·xⁿ⁻¹·h + (terms with h², h³, ...)       (xⁿ cancels)

Step 3: divide by h:  n·xⁿ⁻¹ + (terms with h, h², ...)              (every other term still has an h)

Step 4: h → 0:        f'(x) = n·xⁿ⁻¹                                (all those terms → 0)
```

> **The power rule:** d/dx (xⁿ) = n·xⁿ⁻¹
>
> **In words:** bring the power down in front, then take one off the power.

We've proved it for whole numbers n = 1, 2, 3, .... It is also true for **negative** and **fractional** powers. You checked two of those in Week 7 (1/x and √x) from first principles. The full proof for every power comes in Week 10.

### Worked example 1: powers

```
d/dx (x⁷)    = 7x⁶
d/dx (x¹⁰⁰)  = 100x⁹⁹
d/dx (x)     = 1·x⁰ = 1           (x is x¹)
d/dx (x⁻²)   = −2x⁻³              (the power goes DOWN: −2 − 1 = −3)
d/dx (x^(1/3)) = (1/3)x^(−2/3)    (1/3 − 1 = −2/3)
```

**Careful with negative powers:** take one off means −2 → −3, not −1. Draw a number line if you need to.

---

## Part 2: The constant multiple and sum rules

### A number in front stays in front

> **Constant multiple rule:** d/dx (c·f(x)) = c·f'(x)

Why? From first principles, (c·f(x + h) − c·f(x))/h = c × (f(x + h) − f(x))/h, and the c just waits outside the limit (Week 6's limit laws).

```
d/dx (5x⁴) = 5 × 4x³ = 20x³
d/dx (−3x²) = −3 × 2x = −6x
```

### Add the slopes

> **Sum and difference rule:** d/dx (f(x) ± g(x)) = f'(x) ± g'(x)

If two curves are added, their slopes add. (Again, from the limit laws: the limit of a sum is the sum of the limits.)

### And a constant on its own vanishes

> **Constant rule:** d/dx (c) = 0

A flat line has slope 0. So **+ 5**, **− 2**, **+ 100** all disappear when you differentiate.

### Worked example 2: a whole polynomial

Differentiate y = 3x³ − 4x² + 7x − 2.

```
dy/dx = 3(3x²) − 4(2x) + 7(1) − 0
      = 9x² − 8x + 7
```

**One term at a time.** Each term: number in front × power, and take one off the power.

Compare that with first principles in Week 7! The same answer, in one line.

---

## Part 3: Rewrite first

The power rule needs **powers of x**. If a function isn't written that way, **rewrite it** first (Week 1's laws of indices).

| You see | Rewrite as | Why |
|---|---|---|
| 1/x³ | x⁻³ | a⁻ⁿ = 1/aⁿ |
| 4/x² | 4x⁻² | the 4 stays on top |
| √x | x^(1/2) | a^(1/2) = √a |
| ∛x | x^(1/3) | |
| x√x | x^(3/2) | x¹ × x^(1/2) = x^(3/2) |
| 1/√x | x^(−1/2) | |
| (x + 2)(x − 3) | x² − x − 6 | **expand** first |
| (x³ + 5x)/x | x² + 5 | **divide** each term by x first |

### Worked example 3: negative and fractional powers

(a) y = 1/x³

```
y = x⁻³
dy/dx = −3x⁻⁴ = −3/x⁴
```

(b) y = 6√x

```
y = 6x^(1/2)
dy/dx = 6 × (1/2)x^(−1/2) = 3x^(−1/2) = 3/√x
```

(c) y = x√x

```
y = x^(3/2)
dy/dx = (3/2)x^(1/2) = (3/2)√x
```

### Worked example 4: expand or divide first

(a) y = (x + 2)(x − 3)

```
y = x² − 3x + 2x − 6 = x² − x − 6           (expand)
dy/dx = 2x − 1
```

**Warning:** the derivative of a product is **not** the product of the derivatives. (x + 2)' × (x − 3)' = 1 × 1 = 1, which is wrong. Expand first (or use tomorrow's product rule).

(b) y = (x³ + 5x)/x

```
y = x³/x + 5x/x = x² + 5        (for x ≠ 0)
dy/dx = 2x
```

> 💭 **Pause and think:** Rewriting a problem in a different form, before you solve it, is one of the most powerful moves in mathematics. 1/x³ looks hard; x⁻³ looks easy. They're the same thing. In your own life, is there a problem that looks hard the way it's usually described, but might look easy if you described it differently?

---

## Part 4: Tangents and normals

The **tangent** at a point has gradient m = f'(a). The **normal** is the line through the same point, **perpendicular** to the tangent (Week 3: m₁ × m₂ = −1), so its gradient is **−1/m**.

```
   y         normal (at right angles to the tangent)
   |            \
   |             \      / tangent
   |              \   /
   |               •          the curve
   |             /  \
   |          /      \
   +------------------------- x
```

### Worked example 5

Find the tangent and the normal to y = x³ − 2x at x = 2.

```
Point:     y(2) = 8 − 4 = 4                  → (2, 4)
Gradient:  dy/dx = 3x² − 2,   at x = 2: 3(4) − 2 = 10

Tangent:   y − 4 = 10(x − 2)
           y = 10x − 16

Normal:    gradient = −1/10
           y − 4 = −(1/10)(x − 2)
           y = −0.1x + 0.2 + 4
           y = −0.1x + 4.2
```

### Worked example 6: where is the curve flat?

Where does y = x³ − 3x have a horizontal tangent?

```
dy/dx = 3x² − 3 = 0
        3x² = 3
         x² = 1
          x = 1  or  x = −1          (look for the other answer!)

x = 1:   y = 1 − 3 = −2              → (1, −2)
x = −1:  y = −1 + 3 = 2              → (−1, 2)
```

The curve is flat at **(1, −2)** and **(−1, 2)**: a bottom and a top. In Week 11, these are called **stationary points** [N2].

---

## Part 5: The second derivative

If you differentiate f'(x), you get the **second derivative**, written **f''(x)** ("f double dash") or **d²y/dx²**. It tells you **how fast the slope is changing**.

### Worked example 7: the falling stone

```
s(t) = 5t²                distance fallen (m)
s'(t) = 10t               velocity (m/s): how fast the distance changes
s''(t) = 10               acceleration (m/s²): how fast the velocity changes
```

The acceleration **[N6]** is **10 m/s²**, the same at every moment: every second, the stone falls 10 m/s faster. This is **gravity** (more exactly, 9.8 m/s²).

### Worked example 8

f(x) = x⁴ − 3x² + 5x. Find f'(x) and f''(x).

```
f'(x)  = 4x³ − 6x + 5
f''(x) = 12x² − 6
```

What the second derivative tells you about the **shape** of a curve (whether it bends up like a cup or down like a cap) is Week 11.

---

## Lab: Rules and lists (Programming Week 9: lists)

This week in Programming you're learning **lists**. Here are two programs that use them.

### Part A: Khayyam's triangle

```python
# pascal.py
# Build the rows of Khayyam's (Pascal's) triangle with lists.
# Row n gives the numbers in front of each term of (x + h)ⁿ.

row = [1]
print(0, row)
for n in range(1, 8):
    new_row = [1]
    for i in range(len(row) - 1):
        new_row.append(row[i] + row[i + 1])
    new_row.append(1)
    row = new_row
    print(n, row, "  second number:", row[1])
```

**What you should see:**

```
0 [1]
1 [1, 1]   second number: 1
2 [1, 2, 1]   second number: 2
3 [1, 3, 3, 1]   second number: 3
4 [1, 4, 6, 4, 1]   second number: 4
5 [1, 5, 10, 10, 5, 1]   second number: 5
6 [1, 6, 15, 20, 15, 6, 1]   second number: 6
7 [1, 7, 21, 35, 35, 21, 7, 1]   second number: 7
```

The second number in row n is always n. That's the n in nxⁿ⁻¹.

### Part B: Checking the rules

```python
# rules.py
# Check a derivative found with the rules against a chord with a tiny h.

def f(x):
    return 3 * x ** 3 - 4 * x ** 2 + 7 * x - 2

def by_rules(x):
    return 9 * x ** 2 - 8 * x + 7

def by_chord(x):
    h = 0.00001
    return (f(x + h) - f(x)) / h

xs = [-2, -1, 0, 1, 2, 3]
for x in xs:
    print(f"x = {x}: rules give {by_rules(x)}, chord gives {by_chord(x):.3f}")
```

**What you should see:**

```
x = -2: rules give 59, chord gives 59.000
x = -1: rules give 24, chord gives 24.000
x = 0: rules give 7, chord gives 7.000
x = 1: rules give 8, chord gives 8.000
x = 2: rules give 27, chord gives 27.000
x = 3: rules give 64, chord gives 64.000
```

**Try:** change `f` and `by_rules` to revision question 2 below. If the two columns disagree, your derivative is wrong.

---

## Summary (read twice)

- **Power rule:** d/dx (xⁿ) = nxⁿ⁻¹. Proved for whole numbers with Khayyam's triangle; true for every power.
- **Constant multiple:** (cf)' = cf'. **Sum/difference:** (f ± g)' = f' ± g'. **Constant:** (c)' = 0.
- **Polynomials:** one term at a time. 3x³ − 4x² + 7x − 2 → 9x² − 8x + 7.
- **Rewrite first:** roots and fractions as powers; expand brackets; divide out. The derivative of a product is **not** the product of derivatives.
- **Tangent:** gradient f'(a). **Normal:** gradient −1/f'(a). Both through (a, f(a)).
- **Horizontal tangent:** solve f'(x) = 0.
- **Second derivative** f''(x) = d²y/dx²: the rate of change of the slope. Distance → velocity → acceleration.

---

## Checklist: tick when done

- [ ] Wrote out (x + h)² to (x + h)⁴ and saw the triangle.
- [ ] Can explain the proof of the power rule in four lines.
- [ ] Did worked examples 1 to 8 myself, on paper, before looking.
- [ ] Ran `pascal.py` and `rules.py`.
- [ ] Revision questions answered, and checked one with `rules.py`. [N] words in my word book.

## Skill tip

**Rewrite on its own line.** Before you differentiate anything with a root, a fraction or brackets, write a line that starts "y =" with everything as powers of x. Only then differentiate. Most mistakes with these rules happen when people try to rewrite and differentiate at the same time, in their heads.

## Study tip

**Notice when a long method becomes a short one.** Last week, x³ took six lines of first principles. Today, one. That isn't cheating: the six lines **proved** that the one line is true. Whenever a shortcut appears in maths, ask "where did it come from?" once, properly. Then use it with confidence, because you know it's not magic.

---

## Revision questions

1. Differentiate: (a) x⁹ (b) 4x⁵ (c) 7 (d) −2x
2. Find dy/dx for y = 2x⁴ − 5x³ + x − 9.
3. Rewrite as powers, then differentiate: (a) y = 4/x² (b) y = 6√x (c) y = 1/√x
4. y = (2x − 1)². Expand, then find dy/dx.
5. y = (x³ − 4x)/x. Simplify, then find dy/dx.
6. Find the equations of the tangent and the normal to y = x² − 4x + 1 at x = 3.
7. f(x) = x⁴ − 3x². Find f'(x) and f''(x). Where is the curve flat?

## Homework

1. **Khayyam's triangle.** Draw the triangle down to row 8 by hand. Then find three patterns in it besides "the second number is n". (Look at the sums of the rows, at the diagonals, and at the odd and even numbers.)
2. **Who was Omar Khayyam?** Ask at home, or look in a library: he was a poet too. Find one line of his poetry (in Persian, Urdu or English), and copy it into the back of your notebook.

---

## Connections: how today links to everything else

- **Week 1:** laws of indices (Part 3). **Week 2:** expanding brackets (Part 4). **Week 3:** perpendicular gradients (normals).
- **Week 6:** limit laws (why the sum and constant rules work). **Week 7:** first principles, which proves today's shortcuts.
- **Programming Week 9:** lists, `append`, `len`, indexes (`pascal.py`).
- **Tomorrow:** the product and quotient rules: derivatives of products and fractions that you **can't** easily expand.
- **Week 11:** stationary points and the second derivative test.
- **Week 15:** Khayyam's triangle again, in the **binomial theorem**.

## End of Calculus, Chapter 41

That evening, Zarak taught Laila the triangle with Baba's walnuts.

One walnut at the top. Two below it. Then three rows of walnuts in the courtyard dust, and for each new row, Laila added the two walnuts above, and put that many walnuts in a little pile. 1, 3, 3, 1. 1, 4, 6, 4, 1. By row six, they'd run out of walnuts, and Bibi was asking where they'd all gone.

"What's it for?" said Laila, looking at the piles.

"It tells you how to multiply out (x + h) to any power, without multiplying," said Zarak. "And that proves the power rule. A man called Omar Khayyam knew about it a thousand years ago. He was a poet."

"A poet." Laila looked at the triangle of piles again, with new respect. "Did he write a poem about it?"

"I don't know," said Zarak. "Maybe."

Laila thought about it, and then said, very seriously, in the voice she used for reciting at school:

"*One, and one, and two, and one;*
*Add the two above, and you're done.*"

Then she collected the walnuts, every one of them, and took them back to Bibi.

---

## A word for you before you sleep

Today, differentiation became fast. Any polynomial, any power, in one line: power down, one off. You proved it with a triangle that has been passed from Baghdad to Persia to China to France, across a thousand years, and that a girl in Buner just turned into a poem. Tomorrow: what to do when two functions are **multiplied** or **divided**, and you can't just expand.

---

## Notes (hard words explained)

- **[N1] Normal (line):** the line through a point on a curve that is **perpendicular** (at right angles) to the tangent there. Its gradient is −1 ÷ (the tangent's gradient).
- **[N2] Stationary point:** a point where the curve is flat: the derivative is 0.
- **[N3] Khayyam's triangle (Pascal's triangle):** a triangle of numbers where each is the sum of the two above it. Row n gives the numbers in front of the terms of (x + h)ⁿ.
- **[N4] Second derivative:** the derivative of the derivative, f''(x) or d²y/dx².
- **[N5] Omar Khayyam (1048–1131):** a Persian mathematician, astronomer and poet, famous for the Rubaiyat (four-line poems).
- **[N6] Acceleration:** how fast velocity changes. Units: m/s², metres per second, per second.
