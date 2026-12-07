# Calculus Week 13, Day 1: Area and Riemann Sums

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, **graph paper**, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Last week:** antiderivatives: going backwards from a rate to an amount, the + C, and substitution.
- **Today:** the other big question of calculus: **area**. How to find the area under a curve by cutting it into thin rectangles (**Riemann sums**), and what happens when the rectangles get thinner and thinner: the **definite integral** **[N1]**.
- **Tomorrow:** the **Fundamental Theorem of Calculus**: the astonishing link between today's areas and last week's antiderivatives.

## Our story: Nine numbers (Calculus, Chapter 61)

On Monday, Zarak brought his nine numbers to school.

He'd already drawn the field at home, on graph paper: the straight path along the bottom, 80 metres, and nine dots above it, at 0, 10, 20, all the way to 80, at heights 30, 39, 45, 49, 50, 49, 45, 39, 30. He'd joined the dots with a smooth curve: the river bank.

He showed Madam Shazia at the start of the lesson.

She looked at it for a long time. Then she went to the board and drew the same field, much bigger. And between each pair of measurements, she drew a tall, thin rectangle, from the path up to the river.

"What's the area of one rectangle?"

"Ten metres wide," said Zarak. "Times its height. The first one: ten times thirty. Three hundred square metres."

"And the field?"

"About... all the rectangles, added up."

"About," she said. "Not exactly. Look at the tops." Where the river curved, each rectangle's top was a straight line, cutting under the curve, or sticking over it. "There's a little error at the top of every strip. How do you make the errors smaller?"

Zarak looked at the strips. "Thinner strips. More of them."

"And when they're infinitely thin?"

He knew the answer before he said it. Week 6. The limit. Closer and closer, as close as you like. "No error."

Madam Shazia nodded, and wrote one word at the top of the board, very large, and underlined it twice.

**INTEGRAL.**

"The same ∫ as last week," she said. "The long S. I told you it meant **sum**. Now you'll see why."

> **Big question for you:** A curved shape can't be measured with a ruler. But it can be cut into pieces that **can** be measured, and the pieces added up. Is this how we understand most hard things: by cutting them into small pieces we can understand? Can you think of a big, hard thing in your life that you understood one small piece at a time?

---

## Today's goals

1. Estimate the area of a curved shape by adding up **rectangles**: left and right sums.
2. See that thinner rectangles give better estimates, and that the limit is the **exact** area.
3. Read **sigma notation**: Σ **[N2]**.
4. Understand the **definite integral**: ∫ₐᵇ f(x) dx, the limit of the sums.
5. Find some definite integrals from **geometry** (triangles, trapezia, circles), and understand **negative area**.
6. Compute Riemann sums in Python, and watch them close in on the exact answer.

---

## Part 1: Baba's field, in rectangles

Here are Zarak's measurements: x is the distance along the path, and w is the width of the field (from the path to the river) at that point. All in metres.

| x | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 |
|---|---|---|---|---|---|---|---|---|---|
| w | 30 | 39 | 45 | 49 | 50 | 49 | 45 | 39 | 30 |

```
 w
50|              ___●___
  |          ●‾‾‾       ‾‾‾●
45|       ●                    ●
  |    ●     river bank           ●
35|
30| ●                                ●
  | |                                |
  | |            the field           |
  | |                                |
  +─┴────────────────────────────────┴── x
    0   10   20   30   40   50   60   70   80
                  the path
```

### Left rectangles

Cut the field into 8 strips, each 10 m wide. For each strip, use the width at its **left** edge as the height.

```
Strip 0–10:   10 × 30 = 300
Strip 10–20:  10 × 39 = 390
Strip 20–30:  10 × 45 = 450
Strip 30–40:  10 × 49 = 490
Strip 40–50:  10 × 50 = 500
Strip 50–60:  10 × 49 = 490
Strip 60–70:  10 × 45 = 450
Strip 70–80:  10 × 39 = 390
                        ─────
Left sum:               3460 m²
```

A quicker way: take out the 10: 10 × (30 + 39 + 45 + 49 + 50 + 49 + 45 + 39) = 10 × 346 = **3460 m²**.

### Right rectangles

Use the width at each strip's **right** edge instead:

```
Right sum = 10 × (39 + 45 + 49 + 50 + 49 + 45 + 39 + 30) = 10 × 346 = 3460 m²
```

The same! That's because Baba's field is **symmetric** **[N3]**: the left half is a mirror of the right half. On the way up (0 to 40), the left rectangles are too short, and on the way down (40 to 80), they're too tall. The errors cancel out.

**Answer:** Baba's field is about **3460 m²** (about a third of a hectare **[N4]**). This is an **estimate**. Tomorrow, we'll find the exact answer.

> 💭 **Pause and think:** Baba said the field is "big enough for twelve sheep for a month in spring". That's his unit of area. How many square metres is that per sheep for a month? (About 290.) Baba's answer and Zarak's answer are both right; they're in different units, for different jobs.

---

## Part 2: The area under a curve

Now a curve we know exactly: **y = x²**, from x = 0 to x = 2. What's the area between the curve and the x-axis?

### With 4 rectangles

Width of each: (2 − 0)/4 = **0.5**. The strips start at 0, 0.5, 1, 1.5.

**Left sum** (heights at the left edges: x = 0, 0.5, 1, 1.5):

```
0.5 × (0² + 0.5² + 1² + 1.5²) = 0.5 × (0 + 0.25 + 1 + 2.25) = 0.5 × 3.5 = 1.75
```

**Right sum** (heights at the right edges: x = 0.5, 1, 1.5, 2):

```
0.5 × (0.5² + 1² + 1.5² + 2²) = 0.5 × (0.25 + 1 + 2.25 + 4) = 0.5 × 7.5 = 3.75
```

Draw it on graph paper. You'll see:

| Strip | Left height | Right height | The curve in this strip goes from... |
|---|---|---|---|
| 0 to 0.5 | 0 | 0.25 | 0 up to 0.25 |
| 0.5 to 1 | 0.25 | 1 | 0.25 up to 1 |
| 1 to 1.5 | 1 | 2.25 | 1 up to 2.25 |
| 1.5 to 2 | 2.25 | 4 | 2.25 up to 4 |

In every strip, the curve rises. So the left height is the **lowest** point of the curve in that strip, and the right height is the **highest**.

Because x² is **increasing**, the left rectangles are all **under** the curve (too small), and the right rectangles all stick **over** it (too big). So:

```
1.75 < true area < 3.75
```

That's a wide gap. We need thinner strips.

### With more rectangles

The lab (below) does the adding for you. Here's what it finds:

| Number of strips n | Left sum | Right sum |
|---|---|---|
| 4 | 1.750000 | 3.750000 |
| 10 | 2.280000 | 3.080000 |
| 100 | 2.626800 | 2.706800 |
| 1000 | 2.662668 | 2.670668 |
| 10000 | 2.666267 | 2.667067 |

Both columns are closing in on the same number: **2.6666...** = **8/3**. The gap between them shrinks as the strips get thinner. In the limit, as n → ∞, both become **exactly 8/3**.

> 💭 **Pause and think:** About 2250 years ago, **Archimedes** **[N5]** of Syracuse found the area under a parabola in almost exactly this way, by filling it with smaller and smaller triangles and adding them up. He had no algebra, no calculator, and no computer. It took him a whole book. You'll do it tomorrow in one line.

---

## Part 3: Sigma notation

Adding many terms needs a short way to write it. The Greek capital letter **Σ** (sigma, an S for **sum**) means "add up":

```
  4
  Σ  i²  =  1² + 2² + 3² + 4²  =  1 + 4 + 9 + 16  =  30
 i=1
```

Read it: "the sum, for i from 1 to 4, of i squared". The i = 1 at the bottom is where to start, the 4 at the top is where to stop.

It's exactly a Python `for` loop:

```python
total = 0
for i in range(1, 5):
    total = total + i ** 2
```

A **Riemann sum** **[N6]** in sigma notation, with n strips of width Δx **[N7]** (say "delta x": a small change in x):

```
  n
  Σ  f(xᵢ) Δx       where Δx = (b − a)/n, and xᵢ is a point in strip i
 i=1
```

Height × width, added up for every strip. (Named after **Bernhard Riemann** **[N8]**, a German mathematician who made the idea exact in 1854.)

---

## Part 4: The definite integral

As the strips get thinner (n → ∞, Δx → 0), the Riemann sum gets closer and closer to the exact area. That limit is called the **definite integral**:

```
 b
 ∫ f(x) dx  =  the limit, as n → ∞, of  Σ f(xᵢ) Δx
 a
```

Look how the notation copies the sum:

| Riemann sum | Definite integral |
|---|---|
| Σ (sum, a Greek S) | ∫ (a long S) |
| f(xᵢ): the height | f(x): the height |
| Δx: a small width | dx: an infinitely thin width |

The numbers **a** and **b** are the **limits of integration** **[N9]**: where the area starts and stops. (A different meaning of "limit" from Week 6. Sorry: mathematicians reuse words.)

So:

```
 2
 ∫ x² dx = 8/3
 0
```

### Definite and indefinite

| Indefinite integral (Week 12) | Definite integral (today) |
|---|---|
| ∫ f(x) dx | ∫ₐᵇ f(x) dx |
| A **function**, + C | A **number** |
| "What did I differentiate to get f?" | "What's the area under f, from a to b?" |

They look almost the same. Tomorrow you'll find out why. It isn't a coincidence.

### Area below the axis counts as negative

The Riemann sum uses f(x) × Δx. If the curve is **below** the x-axis, f(x) is negative, so the rectangles count as **negative** area.

So the definite integral is a **signed** area: area above the axis **minus** area below it.

```
   y
  1|   ___
   |  /   \        +
   | /     \
 0 +────────\───────────── x
   0        π\       /2π
             \     /       −
 −1|          ‾‾‾‾
```

```
  2π
  ∫ sin x dx = 0      (the + hump and the − hump cancel exactly)
  0
```

If you want the **total** area (counting both humps as positive), you have to do each part separately and add their sizes. Week 14 does this properly.

### Integrals you can do with geometry

When the graph makes a simple shape, you can find the definite integral with an area formula.

**Worked example 1:** ∫₀⁴ (x + 1) dx

The graph of y = x + 1 from 0 to 4 makes a **trapezium** with parallel sides 1 (at x = 0) and 5 (at x = 4), and width 4:

```
Area = ½ × (1 + 5) × 4 = 12
```

**Worked example 2:** ∫₋₃³ √(9 − x²) dx

y = √(9 − x²) is the top half of the circle x² + y² = 9 (Week 3), radius 3. From −3 to 3, it's a **half circle**:

```
Area = ½ × π × 3² = 9π/2 ≈ 14.14
```

**Worked example 3:** ∫₋₂² x³ dx

y = x³ is **odd** (Week 4): its graph from −2 to 0 is an upside-down copy of the graph from 0 to 2. The negative part cancels the positive part:

```
 2
 ∫ x³ dx = 0
−2
```

---

## Part 5: Distance is the area under the velocity graph

Last week, the bus braked: v(t) = 20 − 4t, from t = 0 to t = 5. You found the stopping distance by integrating: **50 m**.

Now draw the velocity graph:

```
  v (m/s)
20 ●
   |\
   | \
   |  \       area = distance
10 |   \
   |    \
   |     \
 0 +──────●────── t (s)
   0      5
```

It's a triangle, with base 5 and height 20. Its area is ½ × 5 × 20 = **50**. The same 50!

**The area under a velocity graph is the distance travelled.** Why? In a tiny time Δt, the bus goes about v × Δt metres: speed × time. That's a thin rectangle under the graph. Add them all up: the area.

And the same is true for any rate. The area under the **flow rate** graph of Uncle's tank is the water that went in. The area under the **growth rate** of Bibi's dahi is the number of new bacteria.

So now we have two ways to get from a rate to an amount:

1. **Last week:** find an antiderivative.
2. **Today:** find the area under the graph.

They gave the **same answer** for the bus. Is that a coincidence? Tomorrow: no. It's the most important theorem in calculus.

---

## Lab: Thinner and thinner (Programming: loops and functions)

Open Thonny. Type this program and save it as `riemann.py`:

```python
# riemann.py
# The area under y = x² from 0 to 2, with n thin rectangles.

def f(x):
    return x ** 2

def left_sum(a, b, n):
    width = (b - a) / n
    total = 0
    for i in range(n):
        x = a + i * width              # the LEFT edge of strip i
        total = total + f(x) * width
    return total

def right_sum(a, b, n):
    width = (b - a) / n
    total = 0
    for i in range(1, n + 1):
        x = a + i * width              # the RIGHT edge of strip i
        total = total + f(x) * width
    return total

print("   n      left       right")
for n in [4, 10, 100, 1000, 10000]:
    print(f"{n:5}   {left_sum(0, 2, n):.6f}   {right_sum(0, 2, n):.6f}")
print("Exact: 8/3 =", round(8 / 3, 6))
```

You should see:

```
   n      left       right
    4   1.750000   3.750000
   10   2.280000   3.080000
  100   2.626800   2.706800
 1000   2.662668   2.670668
10000   2.666267   2.667067
Exact: 8/3 = 2.666667
```

(`{n:5}` makes n take 5 spaces, and `{...:.6f}` shows 6 decimal places: both from Programming Week 6.)

Look at the code: it's the sigma notation, Σ f(xᵢ)Δx, written as a `for` loop.

**Your turn:**

1. Add a `mid_sum` function, which uses the **middle** of each strip: `x = a + (i + 0.5) * width`, for i in `range(n)`. Add a third column. How close is the midpoint sum with n = 4? With n = 100?
2. Change `f` to `x ** 3`, from 0 to 2. What number do the sums close in on? (Guess a fraction.)
3. Change `f` to `math.sin(x)` (add `import math`), from 0 to `math.pi`. What number do they close in on? Then from 0 to `2 * math.pi`. Explain the second answer.

**Mark your lab (out of 10):**

- 3 marks: `riemann.py` runs and gives the output above.
- 3 marks: `mid_sum` added; you wrote how close it is for n = 4 and n = 100.
- 2 marks: x³ from 0 to 2 tried, and the answer guessed.
- 2 marks: sin x from 0 to π and to 2π tried, and the second explained.

---

## Summary (read twice)

- To find a curved area: cut it into **thin rectangles**, height × width, and add them up: a **Riemann sum**.
- **Left** and **right** sums: use the height at the left or right edge of each strip. For an increasing function, left is too small and right too big.
- **Thinner strips → better estimate.** In the limit, the sum gives the exact area.
- **Σ** means "add up". Σ f(xᵢ)Δx is a `for` loop.
- **Definite integral:** ∫ₐᵇ f(x) dx = the limit of the Riemann sums. It's a **number**: the **signed area** **[N10]** (above the axis +, below −).
- Some integrals can be done by **geometry**: triangles, trapezia, half circles, odd functions.
- **The area under a rate graph is the amount**: under velocity, distance.
- Baba's field ≈ **3460 m²** (8 strips).

## Checklist: tick when done

- [ ] Drew Baba's field on graph paper, with the 8 left rectangles, and found 3460 m².
- [ ] Found the left and right sums for x² from 0 to 2 with 4 strips, by hand.
- [ ] Can read Σ notation, and write it as a `for` loop.
- [ ] Can say what ∫ₐᵇ f(x) dx means, and how it differs from ∫ f(x) dx.
- [ ] Found ∫₀⁴ (x + 1) dx and ∫₋₃³ √(9 − x²) dx by geometry.
- [ ] Saw that the bus's 50 m is the area of a triangle under the velocity graph.
- [ ] Ran `riemann.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Draw the rectangles.** Before you compute any Riemann sum, sketch the curve and draw the rectangles on it. You'll see at once whether your estimate is too big or too small, and you won't mix up the left and right edges. A sum you can see is a sum you can trust.

## Study tip

**Count squares.** Draw y = x² from 0 to 2 on graph paper, with 1 cm for 0.1 on the x-axis and 1 cm for 0.5 on the y-axis, and **count** the squares under the curve (count a square if more than half of it is under). Turn the count into an area. How close do you get to 8/3? This is the oldest way of finding areas, and it builds a real feeling for what an integral is.

---

## Revision questions

1. Use 4 left rectangles and 4 right rectangles to estimate the area under y = x² + 1 from x = 0 to x = 4. Which is too big, and why?
2. Write out in full, and work out: (a) Σ (from i = 1 to 5) of 2i (b) Σ (from i = 1 to 4) of (i² − 1)
3. Use 5 right rectangles to estimate ∫₀¹ x³ dx. Is it too big or too small?
4. Use geometry to find: (a) ∫₀⁶ 3 dx (b) ∫₀⁴ 2x dx (c) ∫₁³ (2x + 1) dx
5. Use geometry to find ∫₀² √(4 − x²) dx. (Hint: what fraction of a circle?)
6. Without calculating, say whether each is positive, negative or zero: (a) ∫₀^π sin x dx (b) ∫_π^(2π) sin x dx (c) ∫₋₁¹ x⁵ dx (d) ∫₋₁¹ x² dx
7. A goat walks at v(t) = 0.5 m/s for 10 s, then stands still for 5 s, then walks at 1 m/s for 6 s. Draw the velocity graph, and find how far the goat goes, from the area.

## Homework

1. **Measure a curved shape.** Find something with a curved edge: a leaf, a puddle's outline, a pond, a field. Draw it on graph paper (or lay the leaf on it). Rule lines every 1 cm and measure the width at each line. Use rectangles to estimate the area.
2. **Speed graph.** Next time you travel (on foot, bicycle, bus), note roughly your speed every few minutes. Draw a velocity graph. Find the area under it. Does it match how far you went?

---

## Connections: how today links to everything else

- **Week 1:** Madam Shazia's question: "how big is this field?" Answered today (roughly) and tomorrow (exactly). **Week 3:** circles (the half circle). **Week 4:** odd functions.
- **Week 6:** limits: the definite integral is a limit of sums. **Week 7:** the derivative was also a limit (of slopes).
- **Week 12:** the ∫ sign, and the bus's 50 m. Today: the same 50 m as an area.
- **Programming:** Σ is a `for` loop. **Week 12 lab:** tank_steps.py added up rate × dt: a Riemann sum.
- **Tomorrow:** the Fundamental Theorem: areas from antiderivatives.
- **Week 14:** better sums (trapezia), areas between curves, volumes.

## End of Calculus, Chapter 61

That evening, Zarak drew Baba's field again on a fresh sheet of graph paper, very carefully, and coloured in the eight rectangles in eight different colours, using all of Laila's pencils.

Laila wanted her pencils back. Then she saw the drawing and forgot.

"It's like a bar chart," she said. "We do those at school. How many children like mangoes."

"It is a bar chart," said Zarak. "A bar chart of the field."

Laila looked at the coloured strips, with the river curving across the tops of them, and the little triangles of field that the rectangles missed, and the little bits of river they swallowed.

"The tops are wrong," she said.

"A bit. Tomorrow I'll make them right."

"With thinner strips?"

He looked at her in surprise. "Who told you that?"

"Nobody," said Laila. "It's obvious. If you make them really, really thin, the tops don't matter." She took back her pencils. "Like grains of rice in a bowl. You can't see the gaps."

She went off to bed. Zarak looked at the drawing for a long time, thinking that Archimedes had needed a whole book, and Laila had needed one sentence.

---

## A word for you before you sleep

Today you met the second great idea of calculus. The first was the derivative: the slope at a point, as a limit of slopes. The second is the integral: the area under a curve, as a limit of sums. One cuts things into tiny pieces of **change**; the other adds up tiny pieces of **amount**. Tomorrow you'll discover that they are, in a deep way, the same idea, run in opposite directions.

---

## Notes (hard words explained)

- **[N1] Definite integral:** ∫ₐᵇ f(x) dx; a number: the signed area under f from a to b.
- **[N2] Σ (sigma):** the Greek capital S; means "add up all of these".
- **[N3] Symmetric:** the same on both sides, like a mirror image.
- **[N4] Hectare:** 10,000 m², a unit for measuring land (about 2.5 acres).
- **[N5] Archimedes (about 287–212 BC):** a Greek mathematician and engineer from Syracuse, in Sicily.
- **[N6] Riemann sum:** an estimate of an area, made by adding up thin rectangles.
- **[N7] Δx (delta x):** a small change in x; here, the width of each strip.
- **[N8] Bernhard Riemann (1826–1866):** a German mathematician who made the idea of the integral exact.
- **[N9] Limits of integration:** a and b, where the area starts and stops.
- **[N10] Signed area:** area above the x-axis counts as positive, below as negative.
