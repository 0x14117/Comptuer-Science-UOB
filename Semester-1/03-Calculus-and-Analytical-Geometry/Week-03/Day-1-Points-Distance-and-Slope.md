# Calculus Week 3, Day 1: Points, Distance and Slope

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, Thonny (for checking)

---

## Yesterday, today, tomorrow

- **Last week:** equations and inequalities. You found x.
- **Today:** the **coordinate plane**: every point gets two numbers, (x, y). Then three tools: the **distance** between two points (with Pythagoras' rule), the **midpoint**, and the **gradient** (the slope, or steepness) of a line.
- **Tomorrow:** the **equation of a straight line**, the **circle**, and the other **conic sections**.

## Our story: The fly on the ceiling (Calculus, Chapter 11)

On Monday, Madam Shazia came in and didn't say anything. She just looked up at the ceiling, for a long time, until the whole class was looking up too.

"There's a fly," she said. "There, near the fan. Tell me where it is."

"Near the fan," said Imran.

"Not good enough. If I leave the room, and come back, and the fly has moved, how could you tell me exactly where it is now? With numbers?"

The class was quiet. Then Sana said: "Measure from the walls. So many centimetres from the front wall, and so many from the side wall."

Madam Shazia smiled. "Four hundred years ago, a Frenchman called **René Descartes** was lying in bed, sick, watching a fly on his ceiling. And he had exactly your idea, Sana. Two numbers. How far from this wall, how far from that wall. Two numbers say exactly where the fly is, and nothing else in the world has the same two numbers." She picked up a marker. "From that one idea came the whole of analytical geometry. Every map on your phone. Every picture on a computer screen. Every game." She drew two lines on the board, crossing in the middle. "And the answer to my first question: how steep is the path?"

Zarak sat up.

"Today you'll learn to measure the steepness of a straight line between two points. Not yet the steepness at one exact point: that's Week 7. But you have to be able to walk before you can run."

> **Big question for you:** Descartes was sick in bed when he had his idea. Many great ideas come at strange moments: in the bath, on a walk, just before sleep. Why do you think ideas often come when we're **not** trying hard? Have you ever had an idea like that?

---

## Today's goals

1. Draw the **coordinate plane**, and plot points in all four **quadrants**.
2. Use **Pythagoras' rule**, and find the **distance** between two points.
3. Find the **midpoint** of two points.
4. Find the **gradient** (slope) of a line through two points, and explain what it means.
5. Recognise positive, negative, zero and undefined gradients.

---

## Part 1: The coordinate plane

Take the number line from Week 1. Now draw a second number line, **upright**, crossing the first at 0. You've made the **coordinate plane** **[N1]** (also called the Cartesian plane, after Descartes).

```
                        y
                        ^
  4                     |
  3                     |       A
  2         B           |
  1                     |
    ----+---+---+---+---O---+---+---+---+---> x
 -1                     |
 -2             C       |           D
 -3                     |
 -4                     |
       -4  -3  -2  -1       1   2   3   4

   A(2, 3)    B(−3, 2)    C(−2, −2)    D(3, −2)
```

- The flat line is the **x-axis**. The upright line is the **y-axis**. They cross at the **origin** **[N2]**, O, which is (0, 0).
- Every point has two **coordinates** **[N3]**, written **(x, y)**: first how far **across** (right is positive, left is negative), then how far **up** (up is positive, down is negative).
- **Across first, then up.** A way to remember it: "along the corridor, then up the stairs". Or: x comes before y in the alphabet.

The axes cut the plane into four **quadrants** **[N4]**:

| Quadrant | x | y | Example |
|---|---|---|---|
| I (top right) | + | + | A(2, 3) |
| II (top left) | − | + | B(−3, 2) |
| III (bottom left) | − | − | C(−2, −2) |
| IV (bottom right) | + | − | D(3, −2) |

A point **on** an axis isn't in any quadrant. (4, 0) is on the x-axis; (0, −3) is on the y-axis.

**Do it now:** draw axes on squared paper from −5 to 5 each way, and plot A, B, C and D. Then plot (0, 4), (−5, 0), and (−1, −4).

---

## Part 2: Pythagoras' rule

Before we can find distances, we need the most famous rule in geometry.

In a **right-angled triangle** **[N5]** (a triangle with one square corner, like the corner of a page), the longest side, opposite the square corner, is called the **hypotenuse** **[N6]**. **Pythagoras' rule** **[N7]** says:

```
            |\
            | \
          a |  \  c       (c is the hypotenuse)
            |   \
            |____\
               b

            a² + b² = c²
```

**The square of the hypotenuse equals the sum of the squares of the other two sides.**

### Worked example 1

A right-angled triangle has sides 3 cm and 4 cm next to the square corner. How long is the hypotenuse?

```
c² = a² + b²
   = 3² + 4²
   = 9 + 16
   = 25
c  = √25 = 5 cm
```

**Draw it** on squared paper: 3 squares up, 4 squares across, then measure the slanting side with your ruler. It's 5. (Builders all over Pakistan use this "3, 4, 5" trick with a measuring tape to make a perfectly square corner for a new house. Ask Mamu.)

**Why does it work?** Draw a square on each side of the 3-4-5 triangle. The squares have areas 9, 16 and 25. And 9 + 16 = 25. The two small squares exactly fill the big one. This has been true of **every** right-angled triangle anyone has ever drawn, for 2,500 years.

---

## Part 3: The distance between two points

To find the distance between two points, make them the ends of a hypotenuse, and draw a right-angled triangle underneath.

```
  y
  ^
  |                 • Q(4, 6)
  |                /|
  |               / |
  |              /  |  rise = 6 − 2 = 4
  |             /   |
  |    P(1, 2) •----+
  |              run = 4 − 1 = 3
  +-----------------------> x
```

- Across (the **run**): from x = 1 to x = 4 is 4 − 1 = **3**.
- Up (the **rise**): from y = 2 to y = 6 is 6 − 2 = **4**.
- Pythagoras: distance² = 3² + 4² = 25, so distance = **5**.

In general, the **distance formula** **[N8]** from (x₁, y₁) to (x₂, y₂) is:

```
d = √( (x₂ − x₁)² + (y₂ − y₁)² )
```

(The little ₁ and ₂ are just labels: "the x of the first point" and "the x of the second point". Say them "x one" and "x two".)

### Worked example 2

Find the distance between (−2, 3) and (4, −5).

```
x₁ = −2,  y₁ = 3,  x₂ = 4,  y₂ = −5          (write them down first: watch the signs)

x₂ − x₁ = 4 − (−2) = 4 + 2 = 6
y₂ − y₁ = −5 − 3 = −8

d = √(6² + (−8)²)
  = √(36 + 64)                   ((−8)² = +64: squaring removes the minus)
  = √100
  = 10
```

**Check with a drawing:** 6 across, 8 down. A 6-8-10 triangle is the 3-4-5 triangle, doubled. ✓

### Worked example 3

Find the distance from the origin to (2, 3). Give the exact answer and the answer to 2 decimal places.

```
d = √((2 − 0)² + (3 − 0)²)
  = √(4 + 9)
  = √13               (exact: 13 has no perfect-square factor)
  ≈ 3.61
```

> **In Python** (you met `**` in Programming Week 3): `((4 - (-2)) ** 2 + (-5 - 3) ** 2) ** 0.5` in the Shell gives `10.0`. A power of 0.5 is a square root (Week 1!).

**Does the order matter?** No. From (4, −5) to (−2, 3): (−2 − 4)² + (3 − (−5))² = (−6)² + 8² = 36 + 64 = 100. Same. Squaring makes every difference positive, so it doesn't matter which point you call "first". (The distance from home to the spring is the same as from the spring to home, even if one feels longer!)

---

## Part 4: The midpoint

The **midpoint** **[N9]** is exactly halfway between two points. Its x is halfway between the two x's (their **average**), and its y is halfway between the two y's.

```
Midpoint of (x₁, y₁) and (x₂, y₂)  =  ( (x₁ + x₂)/2 ,  (y₁ + y₂)/2 )
```

### Worked example 4

Find the midpoint of (a) (1, 2) and (7, 8) (b) (−3, 4) and (5, −2).

```
(a) x: (1 + 7)/2 = 8/2 = 4
    y: (2 + 8)/2 = 10/2 = 5
    Midpoint (4, 5)

(b) x: (−3 + 5)/2 = 2/2 = 1
    y: (4 + (−2))/2 = 2/2 = 1
    Midpoint (1, 1)
```

**Check (a):** the distance from (1, 2) to (4, 5) is √(9 + 9) = √18, and from (4, 5) to (7, 8) is also √(9 + 9) = √18. Equal, so (4, 5) is halfway. ✓

---

## Part 5: The gradient (slope)

Now, at last, **steepness**.

The **gradient** **[N10]** (or **slope**) of a straight line says how steep it is: **how far up you go for every 1 step across**.

```
             rise       y₂ − y₁
gradient m = ----  =  ---------
             run        x₂ − x₁
```

We use the letter **m** for gradient. (Nobody is sure why. One idea is the French word *monter*, "to climb".)

### Worked example 5

Find the gradient of the line through P(1, 2) and Q(4, 8).

```
m = (8 − 2)/(4 − 1)
  = 6/3
  = 2
```

**Meaning:** for every 1 step to the right, the line goes **2 up**. It's a steep climb.

### Worked example 6

Find the gradient of the line through (−2, 5) and (3, −5).

```
m = (−5 − 5)/(3 − (−2))
  = −10/5
  = −2
```

**Meaning:** for every 1 step to the right, the line goes **2 down**. A **negative** gradient means the line goes **downhill** as you walk to the right.

**Careful:** in the gradient, the order **inside** each bracket must match: if you start the top with y₂, start the bottom with x₂. (8 − 2)/(4 − 1) is right. (8 − 2)/(1 − 4) is **wrong**: it gives −2, the wrong sign.

### The four kinds of gradient

```
  positive         negative          zero             undefined
  (uphill)         (downhill)        (flat)           (straight up)

      /            \                                  |
     /              \               ______            |
    /                \                                |
   m > 0            m < 0            m = 0            m undefined
```

- **Zero gradient:** a flat line, like y = 3. The rise is 0, so m = 0/run = 0.
- **Undefined gradient:** a vertical line, like x = 2. The run is 0, so m = rise/0, and **you can't divide by 0**. A wall has no gradient: it's not a slope you can walk up at all.

### Gradient in real life: the road sign

On the Karakoram Highway, or the road up to Malam Jabba, you may see a sign with a lorry on a slope and **"10%"**. That means the road rises **10 m for every 100 m across**: a gradient of 10/100 = **0.1**.

### Worked example 7: Baba's path, on average

From Baba's house to the spring, the path goes **400 m** across (measured flat, as on a map) and rises **105 m**. What is its **average** gradient? Write it as a percentage.

```
m = rise/run
  = 105/400
  = 0.2625
  ≈ 26%                    (× 100)
```

On average, the path climbs about 26 m for every 100 m across. That's very steep for a path: far steeper than a road.

> 💭 **Pause and think:** This is only the **average** gradient from bottom to top. Baba says some parts of the path are almost flat, and one part, between two boulders, is so steep his knees hurt every evening. One number for the whole path hides all of that. How could you find the steepness of **each part**? And how small would the parts have to be to find the steepness at **one exact point**? Hold on to this question. It's the question that calculus was invented to answer.

---

## Summary (read twice)

- A point is **(x, y)**: across first, then up. The axes cross at the **origin** (0, 0). Four **quadrants**.
- **Pythagoras:** a² + b² = c², where c is the hypotenuse (the longest side, opposite the right angle).
- **Distance:** d = √((x₂ − x₁)² + (y₂ − y₁)²).
- **Midpoint:** ((x₁ + x₂)/2, (y₁ + y₂)/2): the average of the x's and of the y's.
- **Gradient:** m = rise/run = (y₂ − y₁)/(x₂ − x₁). Keep the order the same on top and bottom.
- m > 0 uphill; m < 0 downhill; m = 0 flat; vertical lines have **no** (undefined) gradient.
- A 10% slope means m = 0.1.

---

## Checklist: tick when done

- [ ] Drew axes and plotted all the points in Part 1, in all four quadrants.
- [ ] Drew a 3-4-5 triangle and measured the hypotenuse.
- [ ] Did worked examples 1 to 7 myself, on paper, before looking at the working.
- [ ] Checked example 2 in Thonny's Shell.
- [ ] Drew the four kinds of gradient in my notebook.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Label before you calculate.** Before using the distance, midpoint or gradient formula, write: x₁ = ..., y₁ = ..., x₂ = ..., y₂ = ..., with the signs. Then put them into the formula in **brackets**: (−5 − 3), not −5 − 3 with a bracket forgotten. Most mistakes in coordinate geometry are a lost minus sign in the first line.

## Study tip

**Always sketch.** Even a rough sketch of the two points, without squared paper, tells you a lot: is the line going uphill or downhill (so is m positive or negative)? Roughly how far apart are they? If your sketch goes uphill and your answer is m = −2, you know straight away that something's wrong.

---

## Revision questions

1. Which quadrant is each point in? (a) (3, −7) (b) (−2, −9) (c) (−4, 1) (d) (0, 5)
2. A right-angled triangle has shorter sides 5 cm and 12 cm. How long is the hypotenuse?
3. Find the distance between: (a) (0, 0) and (6, 8) (b) (2, −1) and (5, 3) (c) (−3, −2) and (1, 2) (exact answer)
4. Find the midpoint of: (a) (2, 6) and (8, 10) (b) (−4, 3) and (2, −7)
5. Find the gradient of the line through: (a) (1, 1) and (3, 7) (b) (−1, 4) and (2, −2) (c) (−3, 5) and (4, 5) (d) (2, 1) and (2, 6)
6. A road rises 24 m over 300 m across. What is its gradient, as a decimal and as a percentage?
7. The midpoint of A and B is (3, 4). A is (1, 1). What are the coordinates of B?

## Homework

1. **Map your room.** Choose one corner of your room (or the courtyard) as the origin. Using paces (or a measuring tape), find the coordinates of five things: the door, the window, your bed, a cupboard, the light. Draw the map on squared paper. Use the distance formula to work out the distance from the door to your bed, then check by pacing it.
2. **Find a slope.** Find a slope near your home: a ramp, a road, a path. Estimate its rise and run (by pacing, and by eye for the height). Work out its gradient. Is it steeper or less steep than Baba's path (26%)?

---

## Connections: how today links to everything else

- **Week 1:** the number line (now there are two), negative numbers, squares and square roots, surds.
- **ICT Week 4 (coming):** pictures are stored as grids of pixels, each with an (x, y) position. On a computer screen, (0, 0) is usually the **top left**, and y goes **down**!
- **Programming Week 3:** `**` and `** 0.5` for squares and square roots.
- **Tomorrow:** the equation of a straight line uses the gradient m.
- **Week 7:** the gradient **at one point** on a curve: the **derivative**. Everything in calculus begins with today's rise over run.

## End of Calculus, Chapter 11

That evening, Zarak told Baba about the gradient.

"So for the whole path," he said, "it's about twenty-six. Twenty-six metres up for every hundred across. But that's the average. Madam says to find the steepness of each part, you have to measure each part."

"How do you measure how high a place is?" said Baba. "You can't put a measuring tape in the air."

Zarak didn't know. But Mamu Sher Khan, who had come for dinner, put down his bread.

"Water," said Mamu. "Water always finds its level." He went out to his cart and came back with a long, clear plastic pipe, coiled up, with water inside it. "When I build a wall, and I want the top of the wall at this end to be at the same height as the top at that end, twenty metres away, I hold one end of the pipe here and one end there. The water in both ends is always at the same height. Always. Water doesn't lie."

Zarak stared at the pipe. "So if I hold one end on the path, and the other end higher up the hill... the water tells me where the same height is."

"And then you measure how far up you are from there," said Mamu, "with a tape."

Baba looked at the two of them, and shook his head, smiling. "Fifty years I've walked that path, and nobody ever needed to know how steep it was."

"Madam needs to know," said Zarak.

"Then on Saturday," said Baba, "we'll measure it. You, me, Mamu, and the water."

---

## A word for you before you sleep

Today, the number line grew a second line, and every point in the world got its own two numbers. That sounds simple, and it is. But it's one of the greatest ideas people have ever had, because it joins two parts of maths that had been separate for two thousand years: **shapes** (which you draw) and **numbers** (which you calculate). From today, every line and curve has an equation, and every equation has a picture. And you took the first step towards Madam Shazia's first question: you can now measure how steep a straight path is.

---

## Notes (hard words explained)

- **[N1] Coordinate plane:** a flat surface with two number lines (axes) crossing at right angles. Every point on it has an (x, y).
- **[N2] Origin:** the point (0, 0), where the axes cross.
- **[N3] Coordinates:** the pair of numbers (x, y) that says exactly where a point is.
- **[N4] Quadrant:** one of the four quarters of the plane made by the axes.
- **[N5] Right-angled triangle:** a triangle with one square corner (a right angle, 90°).
- **[N6] Hypotenuse:** the longest side of a right-angled triangle, opposite the right angle.
- **[N7] Pythagoras' rule:** in a right-angled triangle, a² + b² = c², where c is the hypotenuse. Named after a Greek thinker who lived about 2,500 years ago.
- **[N8] Distance formula:** d = √((x₂ − x₁)² + (y₂ − y₁)²). It's Pythagoras' rule, used on a grid.
- **[N9] Midpoint:** the point exactly halfway between two points.
- **[N10] Gradient (slope):** how steep a line is: the rise divided by the run. Written m.
- **Average:** add up the numbers, and divide by how many there are.
