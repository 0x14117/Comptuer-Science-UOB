# Calculus Week 13, Day 3: Problem Class: Baba's Field, Exactly

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, graph paper, a pencil, a calculator (radian mode), Thonny, Notepad

---

## Yesterday, today, tomorrow

- **Yesterday:** the Fundamental Theorem: ∫ₐᵇ f(x) dx = F(b) − F(a). Substitution with limits.
- **Today:** the two big questions of the course, answered: **how big is Baba's field?** and **how high does the path to the spring climb?** Then four more: the rain, Uncle's tank, Bibi's dahi, and Laila's swing (where "how far" and "where" are different). Then a lab that reads the field from a **file**.
- **Tomorrow:** 20 practice problems on your own.

## Our story: Big enough for twelve sheep (Calculus, Chapter 63)

On Wednesday, Zarak put his nine numbers on the board, and Madam Shazia let him do it himself, in front of the class.

"I need a formula for the river bank," he said. "A curve through the points."

He looked at the numbers. 30, 39, 45, 49, 50, 49, 45, 39, 30. Up and down again, symmetric, the top in the middle at 40 metres. "It looks like a parabola," he said. "An upside-down one. Highest at x = 40, where it's 50."

Week 4: a parabola with its top at (40, 50) is w = 50 − k(x − 40)². He needed k. At x = 0, w = 30: 30 = 50 − k × 1600, so k = 20/1600 = 1/80.

w = 50 − (x − 40)²/80.

He checked it against the other measurements. At x = 10: 50 − 900/80 = 38.75. He'd measured 39. At x = 20: 45. Measured 45. At x = 30: 48.75. Measured 49.

"The river fits," said Sana, from the front row.

He multiplied it out: w = 30 + x − x²/80. Then he wrote the integral, from 0 to 80, and the antiderivative, and the brackets, and the numbers, line by line, with brackets around every value, the way the skill tip said.

3466.67 square metres.

He wrote it at the bottom of the board and put a box round it. Then he stood back.

Nobody clapped, because it wasn't that kind of class. But Madam Shazia came and stood next to him, and looked at the box for a long time, and then she said quietly, so only he could hear:

"Week 1. 'How big is this field? Not roughly. Exactly.'"

"Exactly," said Zarak.

> **Big question for you:** In Week 1, Zarak couldn't even begin to answer the field question. In Week 13, he answered it in ten lines. Nothing about the field changed. What changed was him. Think of something that seems impossible for you now. What would you need to learn, week by week, to make it possible?

---

## How to work today

1. **Draw** a graph of the rate or the shape, and shade the area you want.
2. Write the **definite integral** with its limits, and its **units** (rate × time = amount).
3. Find the **antiderivative**. Write [F(x)]ₐᵇ.
4. Put in the top, then the bottom, **in brackets**, and subtract.
5. Say what the answer **means**.

---

## Worked problem 1: How big is Baba's field? (exactly)

**Problem:** The field's straight edge is 80 m along the path. Zarak's measurements of the width, every 10 m, are 30, 39, 45, 49, 50, 49, 45, 39, 30. (a) Find a formula for the river bank. (b) Find the exact area. (c) Compare with the rectangles (3460 m²).

**(a)** The measurements are symmetric, with the top (40, 50). An upside-down parabola with its top at (40, 50):

```
w = 50 − k(x − 40)²
At x = 0, w = 30:  30 = 50 − 1600k,  so k = 1/80
w = 50 − (x − 40)²/80
```

Check against the other measurements:

| x | 10 | 20 | 30 | 40 | 50 | 60 | 70 |
|---|---|---|---|---|---|---|---|
| formula | 38.75 | 45 | 48.75 | 50 | 48.75 | 45 | 38.75 |
| measured | 39 | 45 | 49 | 50 | 49 | 45 | 39 |

Every one within half a metre: as close as Baba's tape could measure.

Multiply out, to make it easy to integrate:

```
(x − 40)² = x² − 80x + 1600
w = 50 − x²/80 + x − 20 = 30 + x − x²/80
```

**(b)**

```
 80
 ∫ (30 + x − x²/80) dx = [30x + x²/2 − x³/240]₀⁸⁰
 0
  = (30 × 80 + 6400/2 − 512000/240) − (0)
  = (2400 + 3200 − 2133.33) − 0
  = 3466.67 m²
```

**(c)** The 8 rectangles gave 3460 m². The exact answer is 3466.67 m². The rectangles were only 6.67 m² short: about 0.2%. Not bad for 8 strips. (Why short? Their flat tops cut under the curve everywhere near the top of the hill.)

**Answer:** Baba's field is **3467 m²** (to the nearest m²), or about **0.35 hectares**. For twelve sheep for a month, that's about **289 m² per sheep**.

---

## Worked problem 2: How high does the path climb?

**Problem:** From Week 7: the steep section of the path to the spring has height H(u) = 40 + 0.2u + 0.008u² metres, where u is the distance along the path from the flat rock (0 ≤ u ≤ 50). Its slope is H'(u) = 0.2 + 0.016u. Suppose you only knew the **slope**. How much height do you gain from the flat rock to the boulders?

The total change in height is the integral of the slope:

```
 50
 ∫ (0.2 + 0.016u) du = [0.2u + 0.008u²]₀⁵⁰
 0
  = (10 + 20) − (0) = 30 m
```

Check: H(50) − H(0) = (40 + 10 + 20) − 40 = 30 ✓.

**Answer:** the steep section climbs **30 m**. Every step's steepness, added up, is the climb.

This is the Fundamental Theorem in its plainest form: **the integral of a rate of change is the total change**:

```
 b
 ∫ H'(u) du = H(b) − H(a)
 a
```

The two big questions of the course, **how steep** (Week 7) and **how big** (today), are joined by this one line.

---

## Worked problem 3: The rain

**Problem:** During a storm, rain falls at r(t) = 6t − t² mm per hour, for 0 ≤ t ≤ 6 hours. How much rain falls altogether? When is it raining hardest?

```
 6
 ∫ (6t − t²) dt = [3t² − t³/3]₀⁶ = (108 − 72) − 0 = 36 mm
 0
```

Hardest: r'(t) = 6 − 2t = 0 at t = 3 hours (r'' = −2, a maximum), when r = 18 − 9 = 9 mm per hour.

**Answer:** **36 mm** of rain. Hardest at 3 hours, at 9 mm/h. (That's a heavy storm: 36 mm on one m² of roof is 36 litres. On Uncle's roof of 50 m², 1800 litres.)

---

## Worked problem 4: Uncle's tank, as an area

**Problem:** Water flows into Uncle's tank at r(t) = 40 − 2t litres per minute. How much flows in during the first 20 minutes? During the 10th minute (from t = 9 to t = 10)?

```
 20
 ∫ (40 − 2t) dt = [40t − t²]₀²⁰ = (800 − 400) − 0 = 400 litres
 0

 10
 ∫ (40 − 2t) dt = [40t − t²]₉¹⁰ = (400 − 100) − (360 − 81) = 300 − 279 = 21 litres
 9
```

**Answer:** 400 L in 20 minutes (Week 12: 100 L at the start + 400 = 500 L ✓). 21 L in the 10th minute.

(The first is the area of a triangle: ½ × 20 × 40 = 400 ✓.)

---

## Worked problem 5: Bibi's dahi, between hours 2 and 4

**Problem:** The bacteria grow at N'(t) = 150e^(0.3t) per hour. How many new bacteria appear between t = 2 and t = 4 hours?

```
 4
 ∫ 150e^(0.3t) dt = [500e^(0.3t)]₂⁴ = (500e^1.2) − (500e^0.6)
 2
  = 500 × 3.3201 − 500 × 1.8221
  = 1660.1 − 911.1 = 749 bacteria
```

**Answer:** about **749** new bacteria in those two hours. (Check: N(4) − N(2) with N = 500e^(0.3t). Same thing.)

---

## Worked problem 6: Laila's swing: where, and how far

**Problem:** The swing's velocity is v(t) = 0.8π cos(2πt/3) m/s. One full swing (there and back) takes 3 seconds. (a) Find ∫₀³ v(t) dt. (b) How far does the seat actually **travel** in one full swing?

**(a)** With the linear-inside shortcut (Week 12), an antiderivative is 1.2 sin(2πt/3):

```
[1.2 sin(2πt/3)]₀³ = (1.2 sin 2π) − (1.2 sin 0) = 0 − 0 = 0
```

**(b)** Zero?! But the seat obviously moved. The integral of velocity gives the **change in position** (the displacement **[N1]**): after a full swing, the seat is back where it started. The forward movement (+ area) and the backward movement (− area) cancel.

To find the **distance travelled** **[N2]**, add the sizes of the pieces. From t = 0 to t = 0.75, the seat goes from the middle to the far end:

```
 0.75
 ∫ v dt = [1.2 sin(2πt/3)]₀^0.75 = 1.2 sin(π/2) − 0 = 1.2 m
 0
```

A full swing is four of these quarter-swings: out, back to the middle, out the other side, back to the middle. **Distance = 4 × 1.2 = 4.8 m.**

**Answer:** displacement **0**, distance travelled **4.8 m**.

> 💭 **Pause and think:** "Where am I?" and "How far have I walked?" are different questions. If you walk to the shop and back, you've walked 2 km, but you're 0 km from home. The integral of velocity answers the first. For the second, add up the sizes of all the pieces, forwards and backwards.

---

## Maths lab: The field from a file (Programming Week 13: files)

In Programming this week, you learned to read data from a file. Real measurements are kept in files, not typed into programs. Let's keep Baba's field in one.

### Step 1: Make the file

Open **Notepad**. Type exactly this (9 measurements, with a heading line):

```
x,w
0,30
10,39
20,45
30,49
40,50
50,49
60,45
70,39
80,30
```

Save it as `field.csv`, in the **same folder** as your Python programs. (In Notepad's Save box, choose "All files" so it doesn't become `field.csv.txt`.)

### Step 2: The program

Save this as `field.py`, in the same folder:

```python
# field.py
# Baba's field: read the measurements from a file, and find the area.

xs = []
ws = []
with open("field.csv") as f:
    f.readline()                       # skip the heading line "x,w"
    for line in f:
        parts = line.strip().split(",")
        xs.append(float(parts[0]))
        ws.append(float(parts[1]))

print("Measurements read:", len(xs))

# Rectangles, using the left edge of each strip
left = 0
for i in range(len(xs) - 1):
    width = xs[i + 1] - xs[i]
    left = left + ws[i] * width

# Rectangles, using the right edge of each strip
right = 0
for i in range(len(xs) - 1):
    width = xs[i + 1] - xs[i]
    right = right + ws[i + 1] * width

# The formula for the river bank: w = 30 + x − x²/80
def F(x):
    return 30 * x + x ** 2 / 2 - x ** 3 / 240

exact = F(80) - F(0)

print("Left rectangles: ", round(left, 1), "m²")
print("Right rectangles:", round(right, 1), "m²")
print("Fundamental Theorem, with the formula:", round(exact, 1), "m²")
print("Per sheep, for twelve sheep:", round(exact / 12), "m²")
```

**What you should see:**

```
Measurements read: 9
Left rectangles:  3460.0 m²
Right rectangles: 3460.0 m²
Fundamental Theorem, with the formula: 3466.7 m²
Per sheep, for twelve sheep: 289 m²
```

Notes:

- `f.readline()` reads **one** line: here, the heading, which we throw away.
- `line.strip().split(",")` cleans the line and cuts it at the comma: `"10,39\n"` becomes `["10", "39"]`. Then `float(...)` makes them numbers.
- The program works out each strip's **width** from the file, so it would still work if the measurements weren't evenly spaced.

**Answer in your notebook:**

1. Add a **trapezium** sum: for each strip, use the **average** of its left and right heights: `(ws[i] + ws[i + 1]) / 2 * width`. What do you get? Is it closer to 3466.7 than the rectangles? (Week 14 will explain why.)
2. Change one measurement in `field.csv` (say, 49 at x = 30 becomes 48), save, and run again. Which answers change? Which doesn't? Why?
3. Measure something curved at home (a table top, a leaf, a pond, a field), every few centimetres or metres, and make your own `.csv` file. Run `field.py` on it (change the file name in `open`, and leave out the formula part).

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `field.csv` made in Notepad, and `field.py` runs and prints the results | 3 |
| Question 1: trapezium sum added, and compared | 3 |
| Question 2: a measurement changed, and explained | 2 |
| Question 3: your own measurements in a file | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Fitted a parabola to Baba's field, and checked it against all nine measurements.
- [ ] Found the exact area of Baba's field: 3466.67 m².
- [ ] Found the climb of the path from its slope: 30 m.
- [ ] Found the rain, the tank, and the dahi as definite integrals.
- [ ] Understood the difference between displacement and distance (the swing).
- [ ] Made `field.csv`, ran `field.py`, answered the questions, and marked my lab.

## Skill tip

**Units of an integral: multiply.** The units of ∫ f(x) dx are (units of f) × (units of x). Width (m) × length (m) = m². Litres per minute × minutes = litres. mm per hour × hours = mm. If your units come out strange, you've integrated the wrong thing, or with respect to the wrong variable.

## Study tip

**Go back to Week 1.** Open Week 1 Day 1 and read Madam Shazia's two questions again: how steep, and how big. Then write, on one page, how you'd now answer each, with the key steps. It's a good way to see how far you've come, and a good page to revise from before the final.

---

## Connections: how today links to everything else

- **Week 1:** the two big questions, answered. **Week 4:** parabolas with a given top (vertex form **[N3]**).
- **Week 7:** the path's height and slope. **Week 11:** the rain's maximum.
- **Week 12:** Uncle's tank and Bibi's dahi; the swing's antiderivative.
- **Days 1 and 2:** Riemann sums; the Fundamental Theorem.
- **Programming Week 13:** reading a CSV **[N4]** file line by line.
- **Week 14:** the trapezium rule; areas between curves; volumes; the average value.
- **Surveying:** **[N5]** land is still measured this way: offsets **[N6]** from a straight line, then a formula.

## End of Calculus, Chapter 63

That evening, Zarak gave Baba the answer.

He'd written it on a clean page, all of it: the nine numbers, the parabola, the integral, the brackets, the box. He'd torn it carefully out of his notebook. At the bottom, in his best writing: *Baba's field: 3467 square metres. Big enough for twelve sheep for a month in spring.*

Baba was sitting on the charpai under the walnut tree. He put on his glasses, which he only used for the flock book, and read the page from the top, slowly, all the way down, his finger moving along the lines even though he couldn't follow the symbols.

When he got to the bottom, he read the last line out loud. "Big enough for twelve sheep for a month in spring."

"Your answer and my answer," said Zarak. "They're the same answer."

Baba nodded slowly. Then he did something Zarak had never seen him do. He went into the house and came back with the tin trunk, the one with the flock books, and opened it, and dug down to the very bottom, to an older book than all the others, his father's, with a cracked leather cover.

He opened it at the first page. In faded ink, in his own father's handwriting, there was a small drawing of a field, with a curved side. Underneath, a number Zarak couldn't read, and a word in Pashto.

"What does it say?"

"It says 'about'," said Baba. "My grandfather measured it with a chain and his eyes. My father copied it into this book, and he wrote, 'about'."

He took Zarak's page, folded it once, and laid it inside the first book, next to the drawing. Then he closed the book, and the trunk.

"Now it says 'exactly'," he said.

---

## A word for you before you sleep

Today you answered the question that this course started with, and you answered it **exactly**. It took thirteen weeks: numbers, algebra, graphs, limits, derivatives, rules, the chain, antiderivatives, sums, and one great theorem. Each was a small step. None of them alone could measure a curved field. Together, they did it in ten lines. That's how all big things are learned. Be proud tonight.

---

## Notes (hard words explained)

- **[N1] Displacement:** the change in position: where you end up compared with where you started (it can be zero).
- **[N2] Distance travelled:** how far you actually moved, counting every step, forwards and backwards.
- **[N3] Vertex form:** a parabola written as y = a(x − h)² + k, with its top or bottom at (h, k).
- **[N4] CSV:** "comma-separated values": a text file where each line holds values separated by commas.
- **[N5] Surveying:** the job of measuring land.
- **[N6] Offset:** in surveying, a measurement at right angles from a straight line to a boundary.
