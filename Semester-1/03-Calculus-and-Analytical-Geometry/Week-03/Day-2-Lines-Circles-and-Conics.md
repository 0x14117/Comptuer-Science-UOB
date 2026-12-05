# Calculus Week 3, Day 2: Lines, Circles and Conic Sections

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a piece of string, Desmos if you can (desmos.com/calculator)

---

## Yesterday, today, tomorrow

- **Yesterday:** the coordinate plane, Pythagoras, distance, midpoint and gradient.
- **Today:** the **equation of a straight line** (y = mx + c, and other forms); **parallel** and **perpendicular** lines; where two lines **cross**; the **equation of a circle**; and the four **conic sections**: circle, ellipse, parabola and hyperbola.
- **Tomorrow:** the problem class: measuring the path to the spring.

## Our story: The torch (Calculus, Chapter 12)

On Tuesday, Madam Shazia closed the curtains, switched off the lights, and switched on a torch.

She pointed it straight at the white wall. A bright **circle** appeared.

"A torch makes a cone of light," she said. "When the wall cuts straight across the cone, you get a circle." She tilted the torch a little. The circle stretched into an **oval**. "Tilt it, and the circle stretches. This is called an **ellipse**. The Earth goes round the Sun on a path this shape."

She tilted it more, until the top edge of the light was exactly parallel to the wall. The oval opened at one end, and its sides ran off up the wall and never met. "A **parabola**. The shape a stone makes when you throw it. The shape of the dish on Ustad Gul's roof that brings in the cricket."

She tilted it still more, almost flat along the wall. The curve opened wider. "A **hyperbola**." She switched the lights back on. "Four curves. All of them cut from one cone. The Greeks called them the **conic sections**, two thousand years ago, and they studied them only because they were beautiful. Nobody thought they were useful." She smiled. "Two thousand years later, the planets turned out to move on them."

At home that evening, Zarak noticed something he'd seen a thousand times without seeing it. Bibi's milk goat, Chitti, who stayed at home when the flock went up the hill, was tied to a peg in the courtyard with a rope. She had eaten every blade of grass she could reach. The patch she'd eaten was a perfect circle.

> **Big question for you:** The Greeks studied conic sections for their beauty, and the use came 2,000 years later. Today, people often ask "what's the use of this?" before they'll learn something. Is it wrong to learn something just because it's beautiful or interesting? Can you think of something you love that has no "use"?

---

## Today's goals

1. Use **y = mx + c**, and read the gradient and y-intercept from it.
2. Find the equation of a line from a point and a gradient, or from two points.
3. Use the **general form** ax + by + c = 0, and find where a line crosses the axes.
4. Recognise **parallel** and **perpendicular** lines from their gradients.
5. Find where two lines cross.
6. Write and read the **equation of a circle**, including by completing the square.
7. Recognise the **parabola**, **ellipse** and **hyperbola** from their equations.

---

## Part 1: The equation of a straight line

Every straight line (except a vertical one) can be written as:

```
y = mx + c
```

- **m** is the **gradient** (from yesterday).
- **c** is the **y-intercept** **[N1]**: where the line crosses the y-axis. (Put x = 0: y = m × 0 + c = c.)

So in **y = 2x + 1**, the gradient is 2 and the line crosses the y-axis at (0, 1).

### Worked example 1

Draw the line y = 2x + 1 for x from −2 to 3.

```
Make a table: choose x, work out y = 2x + 1.

x   | −2 | −1 |  0 |  1 |  2 |  3
y   | −3 | −1 |  1 |  3 |  5 |  7
```

Plot the points and join them with a ruler. They lie on one straight line, crossing the y-axis at 1, and going up 2 for every 1 across. ✓

**Every point on the line fits the equation, and every point that fits the equation is on the line.** Is (4, 9) on it? 2 × 4 + 1 = 9. Yes. Is (4, 10)? No.

### A line from a point and a gradient

If a line has gradient m and goes through the point (x₁, y₁), its equation is:

```
y − y₁ = m(x − x₁)
```

(This comes straight from the gradient: for any other point (x, y) on the line, (y − y₁)/(x − x₁) = m. Multiply both sides by (x − x₁).)

### Worked example 2

Find the equation of the line with gradient 3 through (2, 5).

```
y − y₁ = m(x − x₁)
y − 5 = 3(x − 2)            (m = 3, x₁ = 2, y₁ = 5)
y − 5 = 3x − 6              (expand)
y = 3x − 1                  (add 5 to both sides)
```

**Check:** does (2, 5) fit? 3 × 2 − 1 = 5. ✓

### A line from two points

**Step 1:** find the gradient. **Step 2:** use either point with y − y₁ = m(x − x₁).

### Worked example 3

Find the equation of the line through (1, 3) and (3, 7).

```
m = (7 − 3)/(3 − 1) = 4/2 = 2

Using (1, 3):
y − 3 = 2(x − 1)
y − 3 = 2x − 2
y = 2x + 1
```

**Check with the other point:** 2 × 3 + 1 = 7. ✓ (It's the line from example 1!)

### The general form, and where a line crosses the axes

Lines are also written in **general form** **[N2]**: **ax + by + c = 0**, with everything on one side.

### Worked example 4

The line 2x + 3y − 6 = 0. (a) Write it as y = mx + c, and give its gradient. (b) Find where it crosses each axis.

```
(a) 2x + 3y − 6 = 0
    3y = −2x + 6               (move the other terms to the right)
    y = −(2/3)x + 2            (divide everything by 3)
    Gradient m = −2/3;  y-intercept 2

(b) Crosses the y-axis where x = 0:   3y − 6 = 0,  y = 2.   Point (0, 2)
    Crosses the x-axis where y = 0:   2x − 6 = 0,  x = 3.   Point (3, 0)
```

**Quick way to draw any line:** find where it crosses both axes, plot those two points, and join them with a ruler.

### Special lines

- **y = 4** is a **horizontal** line (every point has y = 4; gradient 0).
- **x = −2** is a **vertical** line (every point has x = −2; no gradient). It can't be written as y = mx + c.
- **y = x** goes through the origin at 45°, with gradient 1.

---

## Part 2: Parallel and perpendicular lines

**Parallel** **[N3]** lines never meet: they have the **same gradient**. y = 2x + 1 and y = 2x − 5 are parallel.

**Perpendicular** **[N4]** lines cross at a right angle (a square corner). Their gradients multiply to **−1**:

```
m₁ × m₂ = −1        so   m₂ = −1/m₁       ("flip it, and change the sign")
```

The perpendicular to a line with gradient 2 has gradient −1/2. The perpendicular to a gradient of −3/4 has gradient 4/3.

**Check it with the 3-4-5 triangle:** draw a line going 3 up and 4 across (m = 3/4). Turn your page a quarter-turn. That line now goes 4 across... backwards, and 3 up: m = −4/3. And 3/4 × (−4/3) = −1. ✓

### Worked example 5

Find the equation of the line perpendicular to y = 2x + 1, through the point (4, 1).

```
Gradient of y = 2x + 1:      m₁ = 2
Perpendicular gradient:      m₂ = −1/2          (flip 2/1 → 1/2, change sign)

y − 1 = −(1/2)(x − 4)
y − 1 = −(1/2)x + 2
y = −(1/2)x + 3
```

**Check:** (4, 1): −(1/2)(4) + 3 = −2 + 3 = 1 ✓. And 2 × (−1/2) = −1 ✓.

---

## Part 3: Where two lines cross

The point where two lines cross is on **both** lines, so it fits **both** equations at the same time. That's exactly **simultaneous equations** (Week 2)!

### Worked example 6

Where do y = −x + 7 and y = 2x + 1 cross?

```
Both are "y = ...", so the right sides are equal where they cross:
2x + 1 = −x + 7
3x + 1 = 7                  (add x)
3x = 6
x = 2
y = 2 × 2 + 1 = 5           (put x = 2 into either equation)
```

**Answer:** they cross at **(2, 5)**. **Check** in the other equation: −2 + 7 = 5 ✓.

Last week, in the lab, the two phone packages crossed at (100, 700). That was this, exactly.

---

## Part 4: The circle

A **circle** **[N5]** is every point that is the **same distance** (the **radius** **[N6]**, r) from one point (the **centre**). Chitti the goat, tied with a rope of length r to a peg, can reach every point within r of the peg, and the edge of what she can reach is a circle.

If the centre is (a, b) and (x, y) is any point on the circle, then the **distance** from (a, b) to (x, y) is r. Using yesterday's distance formula, and squaring both sides:

```
(x − a)² + (y − b)² = r²
```

That's the **equation of a circle**, with centre (a, b) and radius r.

If the centre is the origin (0, 0), it's simply: **x² + y² = r²**.

### Worked example 7

(a) Write the equation of the circle with centre (0, 0) and radius 5. Is (3, 4) on it? Is (4, 4)?
(b) Write the equation of the circle with centre (2, −1) and radius 3.

```
(a) x² + y² = 5²
    x² + y² = 25

    (3, 4):  3² + 4² = 9 + 16 = 25  ✓  on the circle  (it's the 3-4-5 triangle again!)
    (4, 4):  4² + 4² = 16 + 16 = 32, and 32 > 25: OUTSIDE the circle

(b) (x − 2)² + (y − (−1))² = 3²
    (x − 2)² + (y + 1)² = 9        (careful: y − (−1) = y + 1)
```

**Careful with signs:** in (x − 2)² + (y + 1)² = 9, the centre is **(2, −1)**, not (−2, 1). The signs inside the brackets are the **opposite** of the centre's coordinates.

### Worked example 8: finding the centre by completing the square

Find the centre and radius of the circle x² + y² − 6x + 4y − 3 = 0.

```
Group the x's and the y's:
(x² − 6x) + (y² + 4y) − 3 = 0

Complete the square for each (Week 2):
x² − 6x = (x − 3)² − 9          (half of −6 is −3)
y² + 4y = (y + 2)² − 4          (half of 4 is 2)

(x − 3)² − 9 + (y + 2)² − 4 − 3 = 0
(x − 3)² + (y + 2)² = 16        (add 9, 4 and 3 to both sides: 9 + 4 + 3 = 16)

Centre (3, −2),  radius √16 = 4
```

> 💭 **Pause and think:** Bibi wants Chitti to eat the grass right up to the wall, but not to reach Bibi's vegetable patch. The peg is 6 m from the wall and 8 m from the patch. How long should the rope be? Is there any length that works? (Think: circle, distance, and a sensible answer.)

---

## Part 5: The conic sections

Here are the four curves from Madam Shazia's torch. You don't need to work with all of them in detail this semester, but you must **recognise** each one from its equation.

| Name | Simplest equation | Shape | Where you meet it |
|---|---|---|---|
| **Circle** | x² + y² = r² | round | wheels, the edge of Chitti's grass |
| **Ellipse** **[N7]** | x²/a² + y²/b² = 1 | a stretched circle (oval) | the orbits of the Earth and the planets; a round plate seen from the side |
| **Parabola** **[N8]** | y = ax² (or y = ax² + bx + c) | U-shaped | the path of a thrown stone; satellite dishes; torch reflectors |
| **Hyperbola** **[N9]** | x²/a² − y²/b² = 1 | two separate curves, opening away from each other | the shadow of a lampshade on a wall; some comet paths |

**How to tell them apart from the equation:**

- Only **one** of x and y is squared (y = x²): **parabola**.
- Both squared, **added**, with the **same** number underneath: **circle**.
- Both squared, **added**, with **different** numbers underneath: **ellipse**.
- Both squared, but **subtracted**: **hyperbola**.

### Worked example 9: the ellipse

Sketch x²/25 + y²/9 = 1, by finding where it crosses the axes.

```
Crosses the x-axis where y = 0:
x²/25 = 1,  x² = 25,  x = ±5         points (5, 0) and (−5, 0)

Crosses the y-axis where x = 0:
y²/9 = 1,  y² = 9,  y = ±3           points (0, 3) and (0, −3)
```

Plot the four points, and join them with a smooth oval. It's 10 wide and 6 tall. (If the two numbers underneath were the same, it would be a circle.)

### Try it in Desmos

Open **desmos.com/calculator** on a phone or computer. Type each of these, one per line, and watch them appear:

```
y = 2x + 1
x^2 + y^2 = 25
(x - 2)^2 + (y + 1)^2 = 9
x^2/25 + y^2/9 = 1
y = x^2
x^2/4 - y^2/9 = 1
```

(In Desmos, `^` means "to the power". Type `x^2` for x².) Then change the numbers and watch the curves move. Try y = 3x + 1, then y = −3x + 1. What changes? Try (x − 4)² + y² = 9. What moves?

No phone or computer? Draw each one on squared paper using a table of values. It takes longer, but you'll understand each curve better.

---

## Summary (read twice)

- **y = mx + c:** m = gradient, c = y-intercept.
- **Point and gradient:** y − y₁ = m(x − x₁). **Two points:** find m first, then use one point.
- **General form:** ax + by + c = 0. To draw it, find where it crosses each axis (put x = 0, then y = 0).
- **Parallel:** same m. **Perpendicular:** m₁ × m₂ = −1 (flip and change sign).
- **Where lines cross:** solve them as simultaneous equations.
- **Circle:** (x − a)² + (y − b)² = r², centre (a, b), radius r. Signs in brackets are the opposite of the centre's. Complete the square to find the centre.
- **Conics:** circle, ellipse (x²/a² + y²/b² = 1), parabola (y = ax²), hyperbola (x²/a² − y²/b² = 1).

---

## Checklist: tick when done

- [ ] Drew y = 2x + 1 from a table of values.
- [ ] Did worked examples 1 to 9 myself, on paper, before looking at the working.
- [ ] Drew a 3-4-5 line, turned the page, and checked the perpendicular rule.
- [ ] Drew a circle with a pencil, string and a pin (or a stick in the ground), and wrote its equation.
- [ ] Typed the six equations into Desmos (or drew them on squared paper).
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Draw a circle like Chitti.** You don't need a compass. Tie a pencil to a piece of string, hold the other end down with your finger (or a pin) at the centre, and draw round, keeping the string tight. The string is the radius. Builders, gardeners and carpet-makers have drawn circles this way for thousands of years.

## Study tip

**Play.** Today's Desmos part isn't just practice. It's play. Change numbers, see what happens, and try to predict before you press Enter. "If I make the 2 into a 5, the line will get steeper." Playing with an idea is how mathematicians really get to know it, and it's how you'll remember it in a test.

---

## Revision questions

1. Write down the gradient and y-intercept of: (a) y = 4x − 3 (b) y = −x + 6 (c) y = 5 (d) 2y = 6x + 8
2. Find the equation of the line: (a) with gradient −2 through (1, 4) (b) through (0, −1) and (2, 5) (c) through (−2, 3) and (4, 0)
3. Find where 3x + 4y − 12 = 0 crosses each axis. Draw the line.
4. Are these lines parallel, perpendicular, or neither? (a) y = 3x + 2 and y = 3x − 7 (b) y = 2x and y = −(1/2)x + 4 (c) y = x + 1 and y = 2x + 1
5. Find where y = 3x − 2 and y = x + 4 cross.
6. (a) Write the equation of the circle with centre (−1, 3) and radius 2. (b) Find the centre and radius of x² + y² + 8x − 2y + 8 = 0.
7. Say whether each is a circle, ellipse, parabola or hyperbola: (a) x² + y² = 49 (b) y = 3x² − 2 (c) x²/16 + y²/4 = 1 (d) x²/9 − y²/16 = 1

## Homework

1. **Chitti's circle.** If you have an animal tied up, or can tie a string to a peg in the ground, measure the rope. Choose the peg as the origin. Write the equation of the circle the animal can reach. Then find two points on it, and check they fit the equation.
2. **Conics in your life.** Find one example of each conic section around you (a circle, an ellipse, a parabola, and, if you can, a hyperbola: try the shadow of a lamp on the wall). Draw each one, and write where you found it.

---

## Connections: how today links to everything else

- **Week 1:** expanding brackets and the special patterns (in the circle equation). **Week 2:** simultaneous equations (where lines cross); completing the square (finding a circle's centre); the parabola from the lab.
- **ICT Week 10 (coming):** spreadsheet charts draw straight lines and curves from tables of values, exactly like Part 1.
- **Programming:** in games, a circle equation checks if two things are touching: is the distance less than the radius?
- **Week 4:** functions. y = mx + c is the simplest function of all.
- **Week 7 and Week 10:** the **tangent**: a straight line that just touches a curve at one point. Its gradient is the derivative.

## End of Calculus, Chapter 12

After dinner, Zarak took a piece of chalk out into the courtyard. Chitti watched him with her yellow eyes.

He measured her rope with his arms. About four metres. He pulled it tight, held the chalk against the rope, and walked round, drawing on the packed earth. The chalk line followed the edge of the eaten grass almost exactly.

Shahzeb came out to watch. "What are you doing?"

"Chitti's circle," said Zarak. "x squared plus y squared equals sixteen."

Shahzeb looked at the goat, and at the circle, and at his cousin, as if they had all gone mad. "Chitti can't do sums."

"No," said Zarak. "But she eats in a circle anyway. The circle isn't in her head. It's in the rope."

Shahzeb thought about this for a while. Then he went and got his own piece of chalk, and drew a much smaller circle round the peg, inside Zarak's.

"That one's mine," he said, and sat down in the middle of it, and Chitti came over and ate the grass by his feet.

---

## A word for you before you sleep

Today, every straight line got an equation, and so did every circle. And you met four curves that the Greeks found beautiful long before anyone found them useful. Notice the pattern this week: every new idea is built from older ones. The circle equation is just the distance formula, which is just Pythagoras. The crossing point is just simultaneous equations. Maths isn't a pile of separate tricks. It's one building, and every week you're adding a floor.

---

## Notes (hard words explained)

- **[N1] y-intercept:** the point where a line or curve crosses the y-axis. In y = mx + c, it's c.
- **[N2] General form:** a line written as ax + by + c = 0, with all the terms on one side.
- **[N3] Parallel:** going in the same direction, always the same distance apart, never meeting.
- **[N4] Perpendicular:** crossing at a right angle (90°, a square corner).
- **[N5] Circle:** all the points that are the same distance from one centre point.
- **[N6] Radius:** the distance from the centre of a circle to its edge.
- **[N7] Ellipse:** a stretched circle: an oval shape.
- **[N8] Parabola:** a U-shaped curve, like y = x².
- **[N9] Hyperbola:** a curve in two separate pieces, opening away from each other.
- **Conic sections:** the four curves you get by cutting a cone: circle, ellipse, parabola, hyperbola.
- **Tangent:** a straight line that touches a curve at one point without crossing it there.
