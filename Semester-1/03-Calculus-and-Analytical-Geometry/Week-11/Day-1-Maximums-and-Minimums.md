# Calculus Week 11, Day 1: Maximums and Minimums

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, a calculator, Thonny, a piece of string about 60 cm long

---

## Yesterday, today, tomorrow

- **Last week:** the chain rule, the derivative table (sin, cos, eˣ, ln x), and implicit differentiation. The rules are finished.
- **Today:** the derivative goes to work. Where a function goes **up** and **down**, how to find its **highest** and **lowest** points, how to tell which is which, and how to find the **best** answer to a real problem (**optimisation** **[N1]**).
- **Tomorrow:** **curve sketching** (the shape of a graph from its derivatives) and **Newton's method** (solving equations that algebra can't).

## Our story: Kaka Ghani's fence (Calculus, Chapter 51)

On Saturday, Kaka Ghani came to the wall with a roll of wire over his shoulder.

"Your shadow-chasing trampled my wheat," he said to Zarak. He didn't sound very angry. "So now you can help me."

The goats had been getting into his vegetables, down by the river. He had 60 metres of wire. He wanted to fence a rectangle against the river bank, so the river made one side and the wire made the other three.

He had already put sticks in the ground, three times. A long thin strip by the water: 5 metres out and 50 metres along. A deep narrow one: 25 out and 10 along. A middle one: 10 out and 40 along.

"Which one holds the most vegetables?" he asked.

Zarak worked out the areas on the back of his hand. 5 × 50 = 250. 25 × 10 = 250. 10 × 40 = 400.

"The middle one," he said. "But maybe there's a better one."

"Maybe there is," said Kaka Ghani. "There's always a better one. That's why I'm asking you, and not trying every stick in the valley."

Zarak looked at the three shapes. The thin one was too thin. The narrow one was too narrow. Somewhere in between, there was a best one, where making it any deeper or any longer would make it **smaller**. At the very top of the hill of areas, the hill is flat.

"Flat," he said out loud. "The derivative is zero."

> **Big question for you:** Kaka Ghani's best field is not the longest, and not the deepest: it's somewhere in the middle, a balance. Is "the best" often a balance between two extremes? Think of food, sleep, work, or speed. Can you have too much of a good thing?

---

## Today's goals

1. Use the sign of f'(x) to say where a function is **increasing** **[N2]** and **decreasing**.
2. Find **stationary points** (where f'(x) = 0) and say whether each is a **maximum**, a **minimum**, or neither.
3. Use the **first derivative test** (a sign table) and the **second derivative test**.
4. Find the **biggest and smallest** values on a closed interval: check the stationary points **and the ends**.
5. Solve **optimisation** problems in five steps.
6. Search a list for the best answer in Python, and compare it with calculus.

---

## Part 1: Up and down

The derivative is the gradient. So:

| If f'(x) is... | the graph is... | |
|---|---|---|
| **positive** (> 0) | going **up** (increasing) | ↗ |
| **negative** (< 0) | going **down** (decreasing) | ↘ |
| **zero** | **flat** for an instant (stationary) | → |

### Worked example 1: f(x) = x³ − 3x

**Step 1.** Differentiate, and **factorise**:

```
f'(x) = 3x² − 3 = 3(x² − 1) = 3(x − 1)(x + 1)
```

**Step 2.** Find where f'(x) = 0: x = −1 and x = 1. These split the number line into three parts.

**Step 3.** Test one number in each part (a **sign table**):

| x | x < −1 (try −2) | −1 | −1 < x < 1 (try 0) | 1 | x > 1 (try 2) |
|---|---|---|---|---|---|
| f'(x) | 3(−3)(−1) = **+9** | 0 | 3(−1)(1) = **−3** | 0 | 3(1)(3) = **+9** |
| shape | ↗ | → | ↘ | → | ↗ |

**Answer:** f is increasing for x < −1 and x > 1, and decreasing for −1 < x < 1.

Now look at the shape: ↗ → ↘. Up, flat, down: that's the **top of a hill**. And ↘ → ↗: down, flat, up: the **bottom of a valley**.

```
f(−1) = (−1)³ − 3(−1) = −1 + 3 = 2      a maximum: (−1, 2)
f(1)  = 1 − 3 = −2                      a minimum: (1, −2)
```

> 💭 **Pause and think:** Why do we only need to test **one** number in each part? (Hint: can f'(x) change from + to − without passing through 0? Not if f' is a smooth curve: it would have to cross zero, and we've found all the zeros.)

---

## Part 2: Stationary points, and which kind

A **stationary point** **[N3]** is where f'(x) = 0: the graph is flat for an instant. There are three kinds:

```
   maximum             minimum           point of inflection
                                            (flat, but no turn)
     ___                                         ___/
   /     \           \       /             ___/
  /       \           \_____/             /
  ↗  →  ↘             ↘  →  ↗            ↗  →  ↗
```

A maximum or minimum is also called a **turning point** **[N4]**, because the graph turns round.

### Test 1: the first derivative test (the sign table)

Look at the sign of f'(x) just **before** and just **after** the point:

| Before | After | Kind |
|---|---|---|
| + | − | **maximum** (up, then down) |
| − | + | **minimum** (down, then up) |
| + | + | neither: a **point of inflection** **[N5]** (up, flat, up) |
| − | − | neither: a **point of inflection** (down, flat, down) |

This test **always works**.

### Test 2: the second derivative test

Remember f''(x): the derivative of the derivative, the gradient of the gradient.

- At a **maximum**, the gradient goes from + to −. It's **falling**, so f'' < 0. The curve is shaped like a frown: ∩.
- At a **minimum**, the gradient goes from − to +. It's **rising**, so f'' > 0. The curve is shaped like a smile: ∪.

| At a stationary point, if f''(x) is... | it's a... |
|---|---|
| **negative** | maximum (∩, "frown") |
| **positive** | minimum (∪, "smile") |
| **zero** | **don't know!** Use the sign table. |

**Memory trick:** a **positive** person **smiles** (∪, minimum). A **negative** person **frowns** (∩, maximum).

### Worked example 2: y = 2x³ − 9x² + 12x + 1

```
dy/dx = 6x² − 18x + 12
      = 6(x² − 3x + 2)
      = 6(x − 1)(x − 2)
dy/dx = 0 when x = 1 or x = 2

y at x = 1:  2 − 9 + 12 + 1 = 6
y at x = 2:  16 − 36 + 24 + 1 = 5

d²y/dx² = 12x − 18
At x = 1:  12 − 18 = −6 < 0   →  maximum at (1, 6)
At x = 2:  24 − 18 = 6 > 0    →  minimum at (2, 5)
```

### Worked example 3: when the second derivative test gives up

Look at y = x³ and y = x⁴. Both have dy/dx = 0 at x = 0, and both have d²y/dx² = 0 at x = 0. The second derivative test says "don't know". So use the sign table:

```
y = x³:  dy/dx = 3x². Try x = −1: +3. Try x = 1: +3.
         + then +: up, flat, up. A point of inflection. Not a turning point.

y = x⁴:  dy/dx = 4x³. Try x = −1: −4. Try x = 1: +4.
         − then +: a minimum at (0, 0).
```

> 💭 **Pause and think:** f''(x) = 0 means the test **can't tell**. It does **not** mean "point of inflection". y = x⁴ has f''(0) = 0, but (0, 0) is a perfectly good minimum. Write this warning on your method card.

---

## Part 3: The biggest and smallest on an interval

A maximum from Part 2 is a **local** maximum: the top of **a** hill, the highest point **near** it. But there might be a higher hill somewhere else, or the graph might climb higher at the **end** of the interval.

The **global** maximum is the highest point on the **whole** interval.

### The closed interval method

To find the biggest and smallest values of f(x) for a ≤ x ≤ b:

1. Find the stationary points **inside** the interval.
2. Work out f at each stationary point **and at both ends**, x = a and x = b.
3. The biggest of these is the global maximum **[N6]**. The smallest is the global minimum.

### Worked example 4: f(x) = x³ − 3x, for −2 ≤ x ≤ 3

From Example 1, the stationary points are x = −1 and x = 1. Both are inside.

```
f(−2) = −8 + 6 = −2       (end)
f(−1) = −1 + 3 = 2        (local max)
f(1)  = 1 − 3 = −2        (local min)
f(3)  = 27 − 9 = 18       (end)
```

**Answer:** the biggest value is **18**, at x = 3, the **end**. The smallest is **−2**, at both x = −2 and x = 1.

The local maximum **[N7]** (2) is nowhere near the biggest value. Without checking the ends, you'd have got it wrong.

> 💭 **Pause and think:** On the path to the spring, the steepest step was the **last** one, at the top (Week 7). That was an end point too. Do you remember? The steepness kept growing, and never had a flat moment. The best was at the edge.

---

## Part 4: Optimisation: finding the best

**Optimisation** means finding the best: the biggest area, the least metal, the lowest cost, the shortest time. You've already done three (Mamu's tray, Uncle's rice price, the ewe's medicine). Today, a method that works every time.

### The five steps

1. **Draw** a picture. Name the things that can change with letters.
2. **Write** the thing you want to make best (area, cost...) as a formula. If it has **two** letters, use the other information (the **constraint** **[N8]**) to get rid of one. Now it's a function of **one** letter.
3. **Domain:** **[N9]** which values are allowed? (Lengths can't be negative.)
4. **Differentiate**, set it to **0**, solve.
5. **Check** it's a max (or min): second derivative, or the ends. Then **answer the question**, in words, with units.

### Worked example 5: Kaka Ghani's fence

**Step 1.** Let x be the distance **out** from the river (two sides), and y the length **along** the river (one side). The river is the fourth side.

```
        river ~~~~~~~~~~~~~~~~~~~~~~~~
        |                            |
      x |                            | x
        |____________________________|
                      y
```

**Step 2.** We want the biggest area: A = xy. Two letters. The constraint is the wire: 2x + y = 60, so y = 60 − 2x.

```
A(x) = x(60 − 2x) = 60x − 2x²
```

**Step 3.** x > 0, and y > 0 means 60 − 2x > 0, so x < 30. Domain: 0 < x < 30.

**Step 4.**

```
A'(x) = 60 − 4x = 0
       x = 15
```

**Step 5.** A''(x) = −4 < 0, so it's a maximum (a frown). y = 60 − 2(15) = 30.

```
A = 15 × 30 = 450 m²
```

**Answer:** Kaka Ghani should go **15 m out** from the river and **30 m along** it. That holds **450 m²**, more than any of his three tries (250, 250, 400).

Notice: the side along the river is **twice** the depth. That's the best shape for any length of wire, when a river is one side. (Try it with 100 m.)

### Worked example 6: Ustad Gul's tea tin

Ustad Gul wants a round tin, with a lid, to hold exactly **1000 cm³** of tea leaves. Tin costs money. What radius r and height h use the **least metal**?

**Step 1.** A cylinder **[N10]**: radius r, height h.

**Step 2.** The metal is the surface area: two circles (top and bottom) and the side, which unrolls into a rectangle (2πr long, h high):

```
S = 2πr² + 2πrh
```

Two letters. The constraint is the volume: πr²h = 1000, so h = 1000/(πr²). Put it in:

```
S = 2πr² + 2πr × 1000/(πr²)
  = 2πr² + 2000/r
```

**Step 3.** r > 0.

**Step 4.**

```
S'(r) = 4πr − 2000/r²
4πr − 2000/r² = 0
4πr = 2000/r²
r³ = 2000/(4π) = 500/π = 159.15
r = ∛159.15 ≈ 5.42 cm
```

**Step 5.** S''(r) = 4π + 4000/r³. Both parts are positive, so S'' > 0: a minimum (a smile).

```
h = 1000/(π × 5.419²) ≈ 10.84 cm
S = 2π(5.419)² + 2000/5.419 ≈ 184.5 + 369.1 = 553.6 cm²
```

**Answer:** radius about **5.4 cm**, height about **10.8 cm**, using about **554 cm²** of tin.

Look: h ≈ 10.84 = 2 × 5.42. The height **equals the diameter**. The best tin is as tall as it is wide. Next time you see a tin of food, check whether the maker knew this.

> 💭 **Pause and think:** Many real tins are **taller** than they are wide. So why don't makers always use the "best" shape? (Think: what else matters, apart from metal? How it fits in a hand, on a shelf, in a box. "Best" depends on what you are measuring.)

---

## Lab: Searching for the best (Programming Week 11: searching)

In Programming this week, you learned **linear search**: look at every item, one by one. Today, use it to find the best fence, by trying lots of widths, and see whether it agrees with calculus.

Open Thonny. Type this program (don't copy and paste: typing is practice) and save it as `best_fence.py`:

```python
# best_fence.py
# Kaka Ghani's fence: search a list for the biggest area.

def area(x):
    return x * (60 - 2 * x)

# Make a list of widths: 0, 0.5, 1, ..., 30
widths = []
x = 0
while x <= 30:
    widths.append(x)
    x = x + 0.5

areas = []
for w in widths:
    areas.append(area(w))

# Linear search for the biggest area
best_i = 0
for i in range(len(areas)):
    if areas[i] > areas[best_i]:
        best_i = i

print("Widths tried:", len(widths))
print("Best width:", widths[best_i], "m")
print("Length along the river:", 60 - 2 * widths[best_i], "m")
print("Biggest area:", areas[best_i], "m²")
print("Calculus said: x = 15, area = 450 m²")
```

You should see:

```
Widths tried: 61
Best width: 15.0 m
Length along the river: 30.0 m
Biggest area: 450.0 m²
Calculus said: x = 15, area = 450 m²
```

The search tried 61 widths. Calculus tried **none**: it went straight to the answer.

### Your turn: the tea tin

Save this as `best_tin.py`. This time, look for the **smallest**, so the `>` becomes `<`:

```python
# best_tin.py
# Ustad Gul's tea tin: 1000 cm³. Which radius uses the least metal?
import math

def metal(r):
    h = 1000 / (math.pi * r ** 2)
    return 2 * math.pi * r ** 2 + 2 * math.pi * r * h

radii = []
r = 1
while r <= 15:
    radii.append(r)
    r = round(r + 0.01, 2)

best_i = 0
for i in range(len(radii)):
    if metal(radii[i]) < metal(radii[best_i]):
        best_i = i

r = radii[best_i]
print("Radii tried:", len(radii))
print("Best radius:", r, "cm")
print("Height:", round(1000 / (math.pi * r ** 2), 2), "cm")
print("Least metal:", round(metal(r), 1), "cm²")
print("Calculus said: r =", round((500 / math.pi) ** (1 / 3), 3), "cm")
```

You should see:

```
Radii tried: 1401
Best radius: 5.42 cm
Height: 10.84 cm
Least metal: 553.6 cm²
Calculus said: r = 5.419 cm
```

(The `round(r + 0.01, 2)` keeps r tidy. Without it, adding 0.01 again and again gives numbers like 5.419999999, because computers store decimals in binary.)

**Questions for your notebook:**

1. The search tried 1401 radii and got 5.42. Calculus got 5.419... in four lines. Which is more exact? Which is easier to trust if you don't know calculus?
2. What happens if you change the step from 0.01 to 0.5? Is the answer still right?
3. The search only looks between 1 and 15. What could go wrong if the best answer were outside that range?

**Mark your lab (out of 10):**

- 3 marks: `best_fence.py` runs and gives the output above.
- 3 marks: `best_tin.py` runs and gives the output above.
- 2 marks: you tried step 0.5 for the tin, and wrote what happened.
- 2 marks: you answered the three questions in your notebook.

---

## Summary (read twice)

- f'(x) > 0: **increasing** (↗). f'(x) < 0: **decreasing** (↘). f'(x) = 0: **stationary** (→).
- **Factorise** f'(x), find where it's zero, then make a **sign table**.
- **+ then −: maximum. − then +: minimum.** Same sign both sides: point of inflection.
- **Second derivative test:** f'' < 0 → maximum (frown ∩). f'' > 0 → minimum (smile ∪). f'' = 0 → **don't know**, use the sign table.
- **Closed interval:** check the stationary points **and the ends**. The biggest is the global max.
- **Optimisation in five steps:** draw; formula in **one** letter (use the constraint); domain; differentiate = 0; check, and answer with units.
- Best fence with a river: 15 m by 30 m, 450 m². Best tin: height = diameter.

## Checklist: tick when done

- [ ] Made the sign table for x³ − 3x.
- [ ] Found and classified the stationary points of 2x³ − 9x² + 12x + 1 both ways.
- [ ] Understood why f'' = 0 means "don't know" (x³ and x⁴).
- [ ] Found the biggest value of x³ − 3x on −2 ≤ x ≤ 3, at an end.
- [ ] Followed the five steps for the fence and the tin.
- [ ] Ran `best_fence.py` and `best_tin.py`, and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Always factorise f'(x).** A factorised derivative, like 6(x − 1)(x − 2), tells you the zeros straight away, and makes the sign table easy: just look at the sign of each bracket. If you leave it as 6x² − 18x + 12, you'll have to do the work twice.

## Study tip

**Do the string experiment.** Take a piece of string 60 cm long. Lay it on a table along a ruler edge (the "river") to make three sides of a rectangle. Try 5 cm out, 10, 15, 20, 25. Draw round each one and count the squares, or multiply. Seeing the area grow and then shrink, with your own hands, makes "flat at the top" something you'll never forget.

---

## Revision questions

1. For f(x) = x² − 6x + 5: find f'(x), say where f is increasing and decreasing, and find the minimum point.
2. Find the stationary points of y = x³ − 12x, and use a sign table to say which is a maximum and which a minimum.
3. Find the stationary points of y = x³ − 6x² + 9x + 2, and use the second derivative test to classify them.
4. Find the stationary point of y = x⁴ − 4x³. (Two places have dy/dx = 0.) Classify both. Careful: one has d²y/dx² = 0.
5. Find the biggest and smallest values of f(x) = x³ − 3x² for −1 ≤ x ≤ 4.
6. Two numbers add up to 20. What is the biggest their product can be?
7. Kaka Ghani buys 100 m of wire, and this time fences **all four** sides of a rectangle (no river). What is the biggest area?

## Homework

1. **Best around you.** Find a real thing that someone has made "best" in some way: a tin, a field, a bus timetable, a recipe. What were they trying to make biggest or smallest? What was the constraint?
2. **String rectangles.** With your 60 cm string and the table edge, find the best rectangle by experiment (Study tip). Was it 15 by 30?

---

## Connections: how today links to everything else

- **Week 2:** factorising quadratics, which finds the stationary points. **Week 4:** graphs of functions, increasing and decreasing.
- **Week 7:** the steepest step was at the end. **Week 9:** Mamu's tray, Uncle's price and the ewe's medicine, the first optimisation problems.
- **Week 10:** the chain rule and the table, so you can optimise any function.
- **Programming Week 11:** linear search finds the best by trying everything; calculus goes straight there.
- **Tomorrow:** curve sketching uses all of today's ideas, plus f'' for the shape.
- **Later in your degree:** optimisation is the heart of machine learning ("gradient descent": walk downhill until the gradient is zero), operations research and economics.

## End of Calculus, Chapter 51

On Sunday, Kaka Ghani put in the posts: two at 15 metres from the river, and the long side of 30 metres between them. Zarak held the end of the wire while he hammered.

When it was finished, Kaka Ghani walked all the way round it, slowly, with his hands behind his back.

"Four hundred and fifty," he said. "Fifty more than my best guess."

"Fifty square metres more onions," said Zarak.

"Fifty square metres more onions." Kaka Ghani nodded. Then he looked at the field for a long time, the way Baba looked at walls. "My father," he said, "would have done it by eye. And he would have got four hundred and fifty, because he'd fenced fields for sixty years. You did it in one afternoon, with a pencil."

He thought about it.

"I don't know which is better," he said at last. "But yours is quicker."

---

## A word for you before you sleep

Today the derivative stopped being a rule and became a tool. Where the gradient is zero, something is at its best or its worst: the biggest field, the least metal, the lowest cost. Engineers, farmers, shopkeepers and computer programs all ask this question every day: "what is the best I can do?" Now you can answer it.

---

## Notes (hard words explained)

- **[N1] Optimisation:** finding the best (biggest or smallest) value.
- **[N2] Increasing / decreasing:** going up / going down, as you read the graph from left to right.
- **[N3] Stationary point:** a point where the gradient is zero; the graph is flat for an instant.
- **[N4] Turning point:** a maximum or a minimum, where the graph turns round.
- **[N5] Point of inflection:** a point where the curve changes from bending one way (∪) to the other (∩). If it's also flat, it's a stationary point of inflection, like y = x³ at 0.
- **[N6] Global maximum:** the highest point on the **whole** interval.
- **[N7] Local maximum:** the top of a hill; higher than everything **near** it.
- **[N8] Constraint:** a rule that limits your choices, like "only 60 m of wire".
- **[N9] Domain:** the values of x that are allowed.
- **[N10] Cylinder:** a tin shape: two equal circles joined by a curved side.
