# Calculus Week 9, Day 3: Problem Class: The Lambs' New Pen

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny, a square of paper (any size) and scissors

---

## Yesterday, today, tomorrow

- **Yesterday:** the product rule and the quotient rule.
- **Today:** five problems that use all of this week's rules: the lambs' growing pen, the bus pulling away, Uncle's best price, the ewe's medicine, and Mamu's tin tray. Then a lab with lists.
- **Tomorrow:** 20 practice problems on your own.

## Our story: Two sides growing (Calculus, Chapter 43)

On Thursday after college, Zarak helped Baba make the lambs' pen bigger.

The lambs were getting too big for it. Baba had decided not to knock it down, but to move two of its walls outwards a little every day, one stone at a time, when he came back from the hill: half a metre a day on the long side, and a bit less on the short side.

Zarak carried stones. Baba set them, slowly, testing each one with his hand.

"How much bigger does it get each day?" said Baba, straightening up.

Zarak thought about the rectangle on Madam Shazia's board. Two strips and a tiny corner. "It's length times width. Both are growing. So the area grows by **the growth of the length, times the width**, plus **the length, times the growth of the width**." He did it in his head. "Today, nearly four square metres. But it'll be more each day, because the walls are getting longer, so each strip is longer."

Baba looked at the pen. Then at Zarak.

"That's true," he said, as if he'd suspected it all along. "The first day of a wall is the hardest. But the last day of a field is the biggest." He set another stone. "Your great-grandfather used to say that. I never knew it was mathematics."

> **Big question for you:** Baba's grandfather said "the first day of a wall is the hardest, but the last day of a field is the biggest". Small, steady work grows faster and faster as it builds on itself. Is that true of learning? Of saving money? Of friendship? Where in your life is something growing on top of what you've already built?

---

## How to work today

1. Read the problem. **Name** the function, and what x (or t) is.
2. **Choose the rule** before you start (yesterday's table): power, rewrite, expand, product, quotient.
3. Write **u, u', v, v'** for any product or quotient.
4. Answer in words, with **units**.

---

## Worked problem 1: The lambs' pen (product rule, in time)

**Problem:** Baba's pen is a rectangle. After t days, its length is L(t) = 6 + 0.5t metres and its width is W(t) = 4 + 0.3t metres.
(a) Find how fast the area is growing at t = 0 and at t = 10. (b) Check by expanding.

**(a)** A = L × W. Product rule:

```
u = L = 6 + 0.5t      u' = 0.5
v = W = 4 + 0.3t      v' = 0.3

dA/dt = u'v + uv' = 0.5(4 + 0.3t) + (6 + 0.5t)(0.3)

At t = 0:   0.5 × 4 + 6 × 0.3 = 2 + 1.8 = 3.8 m² per day
At t = 10:  L = 11, W = 7:    0.5 × 7 + 11 × 0.3 = 3.5 + 3.3 = 6.8 m² per day
```

**(b)** Expand first:

```
A = (6 + 0.5t)(4 + 0.3t) = 24 + 1.8t + 2t + 0.15t² = 24 + 3.8t + 0.15t²
dA/dt = 3.8 + 0.3t
At t = 0: 3.8 ✓       At t = 10: 3.8 + 3 = 6.8 ✓
```

**Answer:** at first, the pen grows by **3.8 m² per day**. After 10 days, by **6.8 m² per day**: nearly twice as fast, although Baba moves the walls at the same speed. Each strip is longer, because the walls are longer. That's Baba's grandfather's saying.

---

## Worked problem 2: The bus pulls away (velocity and acceleration)

**Problem:** The bus pulls away from Daggar bus stand. In the first 10 seconds, it travels s(t) = 0.3t² + 0.02t³ metres.
(a) Find v(t) and a(t). (b) How fast is the bus going at t = 10 s, in m/s and km/h **[N3]**? (c) What is its acceleration then?

**(a)** Power rule, term by term:

```
v(t) = s'(t) = 0.6t + 0.06t²       (m/s)
a(t) = v'(t) = 0.6 + 0.12t         (m/s²)
```

**(b)**
```
v(10) = 0.6(10) + 0.06(100) = 6 + 6 = 12 m/s
12 m/s × 3.6 = 43.2 km/h            (1 m/s = 3600 m per hour = 3.6 km/h)
```

**(c)**
```
a(10) = 0.6 + 1.2 = 1.8 m/s²
```

**What it means:** the acceleration itself is **growing**: the driver presses the pedal harder and harder. That can't go on for long (no bus accelerates for ever). The model is only for the first 10 seconds. After that, the driver changes gear and the formula changes.

---

## Worked problem 3: How high should Uncle's price go? (a first optimisation)

**Problem:** From Uncle's notebook: at Rs 120 a kilo he sells 300 kg a month, and every Rs 1 more on the price loses about 2 kg of sales. So at price p, he sells n = 540 − 2p kilos a month.
(a) Write the revenue **[N4]** R(p) and find dR/dp. (b) Find dR/dp at p = 120. Should Uncle raise the price? (c) At what price is dR/dp = 0? Compare the revenue at that price with the revenue at Rs 120.

**(a)**
```
R(p) = p × n = p(540 − 2p) = 540p − 2p²
dR/dp = 540 − 4p           (Rs of revenue per Rs of price)
```

**(b)**
```
dR/dp at p = 120:  540 − 480 = 60
```
Positive: raising the price by Rs 1 adds about Rs 60 a month. (Yesterday, at Rs 5 a month, that was 5 × 60 = Rs 300 a month: the same answer, measured a different way!) **Yes, raising the price still helps.**

**(c)**
```
540 − 4p = 0   →   p = 135

At p = 135:  n = 540 − 270 = 270 kg;   R = 135 × 270 = Rs 36,450
At p = 120:  n = 300 kg;               R = 120 × 300 = Rs 36,000
```

At **Rs 135**, the slope of the revenue is zero: the top of the curve. Above Rs 135, raising the price **loses** money. The best price is Rs 135, for Rs 450 more a month.

```
  R (Rs)
36,450 +             • ← top: slope 0
       |          /     \
36,000 +      •             •
       |   /                  \
       +--+------+------+------+---- p (Rs)
         110    120    135    150
```

This is your first **optimisation** [N1]: finding the best value by setting the derivative to zero. Week 11 is all about it.

---

## Worked problem 4: The ewe's injection (quotient rule)

**Problem:** The vet gives a sick ewe an injection. t hours later, the amount of medicine in her blood is C(t) = 20t/(t² + 4) milligrams per litre.
(a) Find C'(t). (b) How fast is it changing at t = 1 and t = 4? (c) When is the amount highest, and how high?

**(a)** Quotient rule:

```
u = 20t          u' = 20
v = t² + 4       v' = 2t

C'(t) = (20(t² + 4) − 20t(2t)) / (t² + 4)²
      = (20t² + 80 − 40t²) / (t² + 4)²
      = (80 − 20t²) / (t² + 4)²
```

**(b)**
```
C'(1) = (80 − 20)/(5²) = 60/25 = 2.4 mg/L per hour     (rising)
C'(4) = (80 − 320)/(20²) = −240/400 = −0.6 mg/L per hour   (falling)
```

**(c)** Highest where C'(t) = 0, so the top is 0:

```
80 − 20t² = 0   →   t² = 4   →   t = 2  (or t = −2: not allowed, time can't be negative)
C(2) = 40/8 = 5 mg/L
```

**Answer:** the medicine **rises** for 2 hours, reaches its **highest level, 5 mg/L, after 2 hours**, then slowly **falls**. Vets use exactly this kind of curve to decide when to give the next dose.

> 💭 **Pause and think:** The medicine rises, reaches a peak **[N5]**, and falls. So does a stone thrown up, a day's temperature, a cricket ball, a career, an argument. Why do so many things rise, peak and fall? Is there anything in your life that only rises, and never falls?

---

## Worked problem 5: Mamu's tin tray (the biggest box)

**Problem:** Mamu has a square sheet of tin, 60 cm by 60 cm. He wants to make an open tray for Bibi's drying apricots, by cutting a square of side x cm from each corner and folding up the sides. What x gives the biggest volume?

```
   +--+--------------+--+
   |x |              |  |
   +--+              +--+
   |                    |
   |    60 − 2x         |        fold up the four flaps
   |                    |        → a box with base (60 − 2x) by (60 − 2x)
   +--+              +--+          and height x
   |  |              |  |
   +--+--------------+--+
```

**(a) The volume:**

```
V(x) = x(60 − 2x)²
     = x(3600 − 240x + 4x²)
     = 4x³ − 240x² + 3600x          (expand first: easier than the product rule here)
```

**(b) The derivative, set to zero:**

```
dV/dx = 12x² − 480x + 3600 = 0
         x² − 40x + 300 = 0          (divide by 12)
        (x − 10)(x − 30) = 0
         x = 10  or  x = 30          (look for the other answer...)
```

**(c) Check which answers are allowed:** x = 30 would cut the whole sheet away (60 − 60 = 0): a tray with no base, volume 0. **Not allowed.** So **x = 10 cm**. (...but check it's allowed!)

```
V(10) = 10 × 40² = 10 × 1600 = 16,000 cm³ = 16 litres
Check nearby:  V(5) = 5 × 50² = 12,500       V(15) = 15 × 30² = 13,500      (both smaller ✓)
```

**Answer:** cut **10 cm squares** from the corners. The tray holds **16 litres**.

When Zarak told Mamu, Mamu nodded. "A sixth of the side," he said. "My teacher taught me that forty years ago. For any square sheet." 60 ÷ 6 = 10. Mamu's rule of thumb [N2] and the calculus agree.

---

## Maths lab

### Part A: The bus, with a list (Programming Week 9: lists)

```python
# bus.py
# The bus pulling away from Daggar bus stand.
# Distance s(t) = 0.3t² + 0.02t³ metres, for 0 ≤ t ≤ 10 seconds.

def s(t):
    return 0.3 * t ** 2 + 0.02 * t ** 3

def v(t):
    return 0.6 * t + 0.06 * t ** 2

def a(t):
    return 0.6 + 0.12 * t

speeds = []
for t in range(0, 11):
    speeds.append(v(t))
    print(f"t = {t:2} s: s = {s(t):6.1f} m, v = {v(t):5.2f} m/s ({v(t) * 3.6:5.1f} km/h), a = {a(t):.2f} m/s²")

print("Fastest speed in the table:", max(speeds), "m/s")
```

**What you should see** (first lines and last):

```
t =  0 s: s =    0.0 m, v =  0.00 m/s (  0.0 km/h), a = 0.60 m/s²
t =  1 s: s =    0.3 m, v =  0.66 m/s (  2.4 km/h), a = 0.72 m/s²
...
t = 10 s: s =   50.0 m, v = 12.00 m/s ( 43.2 km/h), a = 1.80 m/s²
Fastest speed in the table: 12.0 m/s
```

**Answer in your notebook:** (1) The bus goes 50 m in 10 seconds. What is its **average** speed? Why is it less than 12 m/s? (2) Change `range(0, 11)` to `range(0, 31)`. What speed does the model give at 30 s, in km/h? Is that believable for a bus on the road to Daggar? What does that tell you about models?

### Part B: Mamu's tray (paper and scissors)

1. Take a square of paper. Measure its side, and call it S.
2. Cut a square of side S/6 from each corner, fold up the sides, and tape them.
3. Make a second tray with S/4 corners, and a third with S/10 corners.
4. Fill each with rice or sand (or work out the volumes). Which holds the most?

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `bus.py` runs and prints 11 rows and the fastest speed | 3 |
| Question (1) answered: average speed, and why it's less | 2 |
| Question (2): speed at 30 s, and a sentence about models | 2 |
| Three paper trays made, volumes compared, S/6 the biggest | 3 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Named the function, the variable and the rule before each problem.
- [ ] Did problems 1 to 5 with the working covered, then compared.
- [ ] Understood why the pen grows faster each day.
- [ ] Understood why dR/dp = 0 and C'(t) = 0 give the top of a curve.
- [ ] Ran `bus.py`, and answered both questions.
- [ ] Made three paper trays.
- [ ] Lab self-marked out of 10.

## Skill tip

**After setting a derivative to zero, check each answer in the story.** Mamu's x = 30 and the ewe's t = −2 are correct algebra, but impossible in the real world. Write a short reason for keeping or throwing away each one: "x = 30: no base, not allowed." It's the Week 2 lesson again: maths gives all the answers; **you** choose which ones fit.

## Study tip

**Ask the people who know by experience.** Mamu knew "a sixth of the side" from his teacher, forty years ago. Baba knew the pen grows faster each day. Many people around you know results that calculus proves. When you learn a new result, ask an older person if they know it from their work. You'll often be surprised, and you'll remember it far better.

---

## Connections: how today links to everything else

- **Week 2:** quadratics, and throwing away answers that don't fit. **Week 4:** the biggest pen (Week 4, Day 3): the top of a curve is flat.
- **Days 1–2:** every rule this week.
- **Week 7:** velocity; **Week 9 Day 1:** acceleration as the second derivative.
- **Programming Week 9:** a list of speeds, `append` and `max`.
- **Week 11:** optimisation: the best price, the biggest box, the shortest path. Problems 3, 4 and 5 were previews.

## End of Calculus, Chapter 43

Mamu made the tray on Saturday, with 10 cm corners, exactly as he'd always done.

Bibi laid the apricots in it, cut in half, orange side up, in neat rows, and put it on the roof in the sun. It held more apricots than her old tray, which Mamu had made with 15 cm corners because he had been in a hurry.

"Your old tray was too deep," said Zarak. "Deep, but small at the bottom. You lose more by making the base smaller than you gain by making the sides taller."

Bibi looked at him over the tray. "Do you know," she said, "your Mamu has been telling me that for thirty years."

From the courtyard, Mamu called up, "**Forty** years."

---

## A word for you before you sleep

Today, all of this week's rules went to work at once: a pen that grows faster every day, a bus whose acceleration grows, the best price for Uncle's rice, the peak of a medicine in the blood, and the biggest tray from a square of tin. And three times, setting the derivative to zero found the **best** answer. That's the most useful idea in applied mathematics, and you've just met it properly for the first time. Tomorrow: 20 problems on your own.

---

## Notes (hard words explained)

- **[N1] Optimisation:** finding the best possible value: the biggest, smallest, cheapest or fastest. In calculus, usually by setting a derivative to zero.
- **[N2] Rule of thumb:** a simple, practical rule learned from experience, not from a proof.
- **[N3] km/h:** kilometres per hour. To change m/s to km/h, multiply by 3.6.
- **[N4] Revenue:** money coming in from sales.
- **[N5] Peak:** the highest point.
