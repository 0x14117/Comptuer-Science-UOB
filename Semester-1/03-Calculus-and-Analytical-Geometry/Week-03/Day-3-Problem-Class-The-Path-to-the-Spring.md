# Calculus Week 3, Day 3: Problem Class: The Path to the Spring

**Type:** Problem class (worked problems, done with you) + maths lab
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, Thonny, Desmos if you can

---

## Yesterday, today, tomorrow

- **Yesterday:** straight lines, perpendicular lines, circles and the conic sections.
- **Today:** real measurements of Baba's path. Six problems use **every** idea from this week. Then a lab: a Python program that measures any part of a path, and a drawing of the path's shape.
- **Tomorrow:** 20 practice problems.

---

## Our story: Water doesn't lie (Calculus, Chapter 13)

On Saturday morning, the four of them climbed the path: Baba in front with his stick, Mamu with the coiled water pipe over his shoulder, Zarak with his notebook and a long measuring tape borrowed from Imran's father, and Sana, who had heard about the plan and invited herself.

At each place where the path changed steepness, they stopped. Mamu held one end of the pipe on the ground at the lower point, and Zarak carried the other end up the path until the water in his end sank right down to the ground. "Same height as Mamu's end," said Mamu. Then they measured across with the tape, and Sana wrote it all down in her neat columns.

It took them all morning. By the time they reached the spring, the sun was high, and they sat by the water and ate the bread Bibi had sent. Sana copied her table into Zarak's notebook:

| Point | Where | Across from the house (m) | Height above the house (m) |
|---|---|---|---|
| P0 | Baba's gate | 0 | 0 |
| P1 | the old walnut tree | 100 | 15 |
| P2 | the flat rock | 200 | 40 |
| P3 | the top of the two boulders | 250 | 70 |
| P4 | the broken wall | 350 | 95 |
| P5 | the spring | 400 | 105 |

"Now," said Sana, "we find out if Baba's knees are right."

> **Big question for you:** It took four people a whole morning to collect six pairs of numbers. Every number on a chart or in a newspaper was collected by somebody, somewhere, often with a lot of effort. Next time you see a number in the news, who do you think measured it, and how? Can you always trust it?

---

## Worked problem 1: The steepness of each part (gradient)

**Problem:** Find the gradient of each of the five sections of the path. Which is the steepest? Does it match what Baba said?

```
P0 → P1:  m = (15 − 0)/(100 − 0)    = 15/100 = 0.15     (15%)
P1 → P2:  m = (40 − 15)/(200 − 100) = 25/100 = 0.25     (25%)
P2 → P3:  m = (70 − 40)/(250 − 200) = 30/50  = 0.6      (60%)
P3 → P4:  m = (95 − 70)/(350 − 250) = 25/100 = 0.25     (25%)
P4 → P5:  m = (105 − 95)/(400 − 350)= 10/50  = 0.2      (20%)
```

**Answer:** the steepest section is **P2 → P3**, between the flat rock and the top of the two boulders, with a gradient of **0.6** (60%). That's exactly the place Baba pointed to: "halfway down, where the track goes almost straight up between two boulders". His knees were right.

It's more than twice as steep as the average of the whole path (0.2625, from Day 1). One average number hid it completely.

---

## Worked problem 2: How long is the path? (distance)

**Problem:** Find the length of each section, walking along the slope (not across the map), and the total length of the path, to the nearest metre. Baba says the path is about 560 of his paces, and one of his paces is about 0.75 m. Does that agree?

```
P0 → P1:  √(100² + 15²) = √(10000 + 225)  = √10225  ≈ 101.12 m
P1 → P2:  √(100² + 25²) = √(10000 + 625)  = √10625  ≈ 103.08 m
P2 → P3:  √(50² + 30²)  = √(2500 + 900)   = √3400   ≈  58.31 m
P3 → P4:  √(100² + 25²) = √(10000 + 625)  = √10625  ≈ 103.08 m
P4 → P5:  √(50² + 10²)  = √(2500 + 100)   = √2600   ≈  50.99 m

Total ≈ 101.12 + 103.08 + 58.31 + 103.08 + 50.99 = 416.58 ≈ 417 m

Baba's paces: 560 × 0.75 = 420 m
```

**Answer:** the path is about **417 m** long. Baba's paces give **420 m**: only 3 m different. Two completely different ways of measuring (Pythagoras, and an old man's legs) agree to within 1%.

**Notice:** the path along the ground (417 m) is a little longer than the distance across on the map (400 m), because it goes uphill. On a steep section the difference is bigger: P2 → P3 is 50 m across but 58 m to walk.

---

## Worked problem 3: The equation of the steep section (line from two points)

**Problem:** Find the equation of the straight line through P2(200, 40) and P3(250, 70). Use it to find how high you are when you're 230 m across.

```
m = 0.6                          (from problem 1)

y − 40 = 0.6(x − 200)            (point P2)
y − 40 = 0.6x − 120
y = 0.6x − 80

At x = 230:  y = 0.6 × 230 − 80 = 138 − 80 = 58 m
```

**Check with P3:** 0.6 × 250 − 80 = 150 − 80 = 70 ✓.

**Answer:** y = 0.6x − 80. At 230 m across, you are about **58 m** above the house.

**Careful:** this is only true **if** the path is straight between P2 and P3. Is it? We only measured the two ends. (Keep this in mind for the lab.)

---

## Worked problem 4: A resting stone (midpoint)

**Problem:** Bibi asks Mamu to put a big flat stone exactly halfway up the steep section, P2 to P3, so that old people can rest. Where should it go?

```
Midpoint of (200, 40) and (250, 70):
x = (200 + 250)/2 = 450/2 = 225
y = (40 + 70)/2 = 110/2 = 55
```

**Answer:** at **(225, 55)**: 225 m across from the house, 55 m above it.
**Check:** it's on the line from problem 3: 0.6 × 225 − 80 = 135 − 80 = 55 ✓.

---

## Worked problem 5: Is there a phone signal at the spring? (circle)

**Problem:** A new mobile phone tower has been put up on the hillside at T(300, 60). It gives a signal up to 150 m away (in a circle, seen from above, using the same across and up numbers). (a) Write the equation of the edge of the signal circle. (b) Is there a signal at the spring, P5(400, 105)? At Baba's gate, P0(0, 0)?

```
(a) Centre (300, 60), radius 150:
    (x − 300)² + (y − 60)² = 150²
    (x − 300)² + (y − 60)² = 22500

(b) Spring:  distance from T = √((400 − 300)² + (105 − 60)²)
                             = √(100² + 45²)
                             = √(10000 + 2025)
                             = √12025
                             ≈ 109.7 m
             109.7 < 150, so the spring is INSIDE the circle: signal ✓

    Gate:    distance from T = √((0 − 300)² + (0 − 60)²)
                             = √(90000 + 3600)
                             = √93600
                             ≈ 305.9 m
             305.9 > 150, so the gate is OUTSIDE: no signal ✗
```

**Answer:** there **is** a signal at the spring (about 110 m from the tower), but **not** at Baba's gate (about 306 m away). (This is a simplified model: real signals depend on hills and walls too.)

**Quick way, without the square root:** compare the **squares**: 12025 < 22500, so inside. Programmers use this trick all the time, because square roots are slow for computers.

---

## Worked problem 6: Where the shortcut meets the path (two lines crossing)

**Problem:** A goat track goes straight up the hillside from P1(100, 15) with a gradient of 0.5. Where does it meet the steep section of the path (y = 0.6x − 80)? Does it really meet the path between P2 and P3?

```
Goat track:  y − 15 = 0.5(x − 100)
             y = 0.5x − 50 + 15
             y = 0.5x − 35

Where they cross:
0.6x − 80 = 0.5x − 35
0.1x = 45                     (subtract 0.5x; add 80)
x = 450
y = 0.6 × 450 − 80 = 190
```

**Answer:** the two lines cross at (450, 190). But the steep section only goes from x = 200 to x = 250! So the goat track **never meets** the steep section: the two lines would only cross far beyond the spring, in the air above the hill. The goat track must reach the path somewhere else, or not at all.

**The lesson:** an equation of a line goes on for ever, but a real path has two ends. Always check that your answer is inside the part that's real. (Like the −8 m wall in Week 2.)

---

## Maths lab: Measuring a path with Python and a picture

### Part A: A path-measuring program (Thonny)

You know variables, `input()`, `float()`, operators and `**` (Programming Weeks 2 and 3). That's all you need. Type this into Thonny, save it as `path_section.py`, and run it:

```python
# path_section.py
# Measures one straight section of a path, from (x1, y1) to (x2, y2).

print("=== Path section measurer ===")
x1 = float(input("Start: metres across? "))
y1 = float(input("Start: metres up? "))
x2 = float(input("End: metres across? "))
y2 = float(input("End: metres up? "))

run = x2 - x1
rise = y2 - y1

length = (run ** 2 + rise ** 2) ** 0.5     # Pythagoras
gradient = rise / run                      # rise over run
mid_x = (x1 + x2) / 2
mid_y = (y1 + y2) / 2

print(f"Length along the ground: {length:.2f} m")
print(f"Gradient: {gradient:.3f} ({gradient * 100:.1f}%)")
print(f"Midpoint: ({mid_x}, {mid_y})")
```

(`{length:.2f}` means "show 2 decimal places". You met it in Programming Week 3.)

**Run it five times**, once for each section in Sana's table. Check that your program's answers match worked problems 1, 2 and 4.

**Then try:** P0 = (0, 0) to P5 = (400, 105), the whole path in one go. The program says the gradient is 0.263 (about 26%, the average from Day 1), and the length is 413.55 m. Why is that length **shorter** than the 416.58 m you got by adding the sections? (Hint: a straight line is the shortest way between two points. The real path bends.)

**What happens** if you give two points with the same "across" number, like (5, 0) and (5, 10)? Try it. Read the error message. Why does it happen? (Day 1: vertical lines have **no** gradient. You can't divide by 0. In Programming Week 4, you'll learn `if` to check for this first.)

### Part B: The shape of the path (squared paper or Desmos)

**Step 1.** On squared paper, draw axes: across from 0 to 400 (1 square = 25 m), up from 0 to 120 (1 square = 10 m). Plot the six points P0 to P5, and join them with straight lines with a ruler. This is a **profile** **[N1]** of the path: what it would look like if you cut the hill in half and looked at it from the side.

(In Desmos: type `(0,0)`, `(100,15)`, `(200,40)`, `(250,70)`, `(350,95)`, `(400,105)` on separate lines; then, in a table (the + button, "table"), put the six points in and click on the column to join them with lines.)

**Step 2.** The steepest section, P2 to P3, stands out. Now look at the real path in your mind (or in a photo). Is the ground between the flat rock and the top of the boulders really a perfectly **straight** line? Of course not. It's steeper at the bottom, perhaps, and gentler at the top, with a bump in the middle.

**Step 3.** Draw, in a different colour, a **curve** from P2 to P3 that is steeper at the start and flatter at the end. Its **average** gradient is still 0.6 (it starts and ends at the same points). But at the start, it's steeper than 0.6, and at the end, gentler.

**Step 4.** Write this question in your notebook, and underline it: **"What is the gradient of the curve at exactly one point?"** To answer it, we'd need to measure smaller and smaller sections around that point, until the section is so small it's just one point. That's the **derivative**, and it's Week 7.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Program typed and runs; results for all five sections match problems 1, 2, 4 | 4 |
| Explained why the whole-path length is shorter than the sum of the sections | 1 |
| Tried a vertical section, and explained the error | 1 |
| Profile drawn to scale with all six points | 2 |
| Curve drawn on P2–P3, and the Week 7 question written | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Tried all six problems myself before reading the working.
- [ ] Found the steepest section, and checked it matches Baba's knees.
- [ ] Typed and ran `path_section.py` for all five sections.
- [ ] Drew the profile of the path.
- [ ] Wrote and underlined the Week 7 question.
- [ ] Gave myself a lab mark out of 10.

## Skill tip

**Check the answer is in the real part.** An equation of a line or a circle goes on for ever, but real things have edges: a path has two ends, a field has fences, a day has 24 hours. After solving, ask: is my x inside the range where this equation is true? In problem 6, the maths was perfect, but the answer was in the air above the hill.

## Study tip

**Collect your own data.** Sana's table took a whole morning, and it was worth it, because now the numbers **mean** something. When you can, make up your problems from things you've measured yourself: your room, your street, your walk to the bus. Maths about your own life sticks in your memory much better than maths about a textbook's.

---

## Connections: how today links to everything else

- **Days 1 and 2:** gradient, distance, midpoint, line equations, circles, crossing lines.
- **Programming Weeks 2 and 3:** input, float, f-strings, `**`. **Programming Week 4:** `if` (to avoid the divide-by-zero error).
- **ICT Week 10 (coming):** line charts in a spreadsheet draw a profile just like Part B.
- **Week 7:** the gradient at one point (the derivative): the question you underlined.
- **Week 14:** the length of a **curved** path, with calculus.

## End of Calculus, Chapter 13

Sana did the five gradients in her head while Zarak was still writing the first one. Then she waited, and let him finish.

"Point six," said Zarak at last. "Between the flat rock and the boulders. Sixty per cent."

He turned to Baba, and pointed down the path. "There. The steepest place. Your knees were right."

Baba nodded, as if he'd never doubted it.

"But it's still not the answer," said Zarak. He showed them the profile he'd started to draw, the straight lines from point to point. "Madam wants the steepness at one exact point. This is only the average from the flat rock to the boulders. Inside that, it's steeper in some places and gentler in others."

"So measure more points," said Mamu. "Every ten metres."

"Then every metre," said Sana slowly, frowning. "Then every centimetre. Then every millimetre..." She stopped. "It never ends. You'd need infinitely many points."

Mamu laughed and started coiling up his water pipe. "Then you'll be here a long time. I have a wall to build."

But Sana was still frowning at the notebook. "No," she said. "There must be a way to do it without measuring for ever."

Zarak looked at her, and then at the line going up between the boulders, and thought of Madam Shazia saying: *By the end of this semester, you'll be able to answer both of them.*

"There is," he said. "Week Seven."

---

## A word for you before you sleep

Today, the maths came out of the notebook and up a real hill. You found the steepest part of a real path, the length of a walk, a phone signal and a resting stone, using only what you learned this week. And you met the question that will drive the next four weeks: what is the steepness at **one exact point**? You can't measure it with a tape, however small. You'll need a new idea. It's coming.

---

## Notes (hard words explained)

- **[N1] Profile:** a side view of the ground: a graph of height against distance across.
- **Model:** a simplified version of something real, made with maths, that's close enough to be useful (like the signal circle).
- **Data:** facts and numbers collected by measuring or counting.
