# Statistics Week 11, Day 2: Continuous Random Variables

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** the Poisson distribution: wolves, customers and typing mistakes. P(X = r) = e^(−λ) λʳ / r!; mean = variance = λ.
- **Today:** **continuous**[N1] random variables: weights, times, distances, things you **measure**. Why P(X = exactly 3.5) is 0. **Probability = area** under a **density curve**[N2]. The **uniform** distribution (waiting for a bus), triangle shapes, and the median of a curve.
- **Tomorrow:** the data lab: wolf sticks and bus waits.

## Our story: Exactly four kilos (Statistics, Chapter 52)

On Tuesday, Sir Javed asked a question that sounded too easy.

"What's the probability that a lamb, picked at random from Baba Zarak's flock, weighs **exactly** four kilograms?"

Imran put his hand up at once. "From the flock book. Count the lambs that weigh 4.0."

"There's one," said Zarak. "Lamb 4 in the old book. And one in the new."

"Exactly 4.0?" said Sir Javed. "Or 4.0 on the hook scale, which rounds to the nearest tenth? A lamb that weighs 4.03 kilograms. Is that four?"

"No," said Sana. "Not exactly."

"On the digital scale, it says 4.03. Is a lamb of 4.031 kilograms four?" Nobody answered. "On a better scale, 4.0312. And better still, 4.03118..." He drew a long row of digits on the board that trailed off the edge. "To weigh **exactly** four, every one of these digits, forever, would have to be zero. What's the chance of that?"

The room was quiet.

"Zero," said Sana slowly. "It's zero. Nothing weighs **exactly** four."

"Then what's the probability a lamb weighs between 3.9 and 4.1?"

"That's not zero," said Imran. "Lots of lambs are between 3.9 and 4.1."

"Good." Sir Javed drew a smooth hill on the board. "Then for things we **measure**, we stop asking 'what's the chance of this exact value?' We ask 'what's the chance of this **range**?' And the answer is not a bar any more." He shaded a thin strip under the hill, between 3.9 and 4.1. "It's an **area**."

> **Big question for you:** No lamb weighs exactly four kilograms, no journey takes exactly fifty minutes, and nobody is exactly 165 cm tall. Yet we say these things all the time, and they're useful. When is "exactly" a sensible word to use, and when is it misleading? Is there anything in nature that comes in exact amounts?

---

## Today's goals

By the end of today you can:

1. Explain the difference between a **discrete** and a **continuous** random variable.
2. Explain why P(X = a) = 0 for a continuous X, and why that makes < and ≤ the same.
3. Find probabilities as **areas** under a density curve, for rectangles and triangles.
4. Use the **uniform distribution**: its probabilities, mean and SD.
5. Find the **median** of a simple continuous distribution.

---

## Part 1: From a histogram to a curve

### Discrete or continuous?

| Discrete (counted) | Continuous (measured) |
|---|---|
| Number of lambs, wolves, customers, heads | Weight, time, height, temperature, distance |
| Separate values: 0, 1, 2, ... | Any value in a range: 3.8, 3.81, 3.812, ... |
| Probability **bars**: P(X = r) | Probability **areas**: P(a < X < b) |
| Binomial, Poisson | Uniform, triangle, **normal** (next week) |

### Histograms with area

In Week 2, you drew histograms of lamb weights. If the bars have **different widths**, we make the **area** of each bar show the proportion, by using **relative frequency density**:

```
height = relative frequency ÷ class width
```

Then each bar's **area** = height × width = relative frequency, and the areas add to **1**.

### Worked example 1: twenty lambs

| Weight w (kg) | Frequency | Relative frequency | Width | Density (height) | Area |
|---|---|---|---|---|---|
| 3.0 ≤ w < 3.5 | 4 | 0.2 | 0.5 | 0.4 | 0.2 |
| 3.5 ≤ w < 4.0 | 6 | 0.3 | 0.5 | 0.6 | 0.3 |
| 4.0 ≤ w < 5.0 | 10 | 0.5 | 1.0 | 0.5 | 0.5 |
| **Total** | **20** | **1** | | | **1** ✓ |

The last class is twice as wide, so its bar is only 0.5 high, even though it has the most lambs. Its **area** (0.5) shows that half the lambs are in it.

### The curve

Now imagine weighing **thousands** of lambs, with very thin classes. The tops of the bars join into a smooth **curve**. This curve is the **probability density function**, or **density curve**, f(x).

> For a **continuous** random variable X with density curve f(x):
> 1. The curve is never below the axis: f(x) ≥ 0.
> 2. The **total area** under the curve is **1**.
> 3. **P(a < X < b) = the area under the curve between a and b.**

And because a single value has no width, its area is zero:

> **P(X = a) = 0** for any single value a. So **P(X < a) = P(X ≤ a)**. For continuous variables, < and ≤ give the same answer.

The height f(x) is **not** a probability. Only **areas** are probabilities. (A density can even be more than 1, if the range is narrow.)

> 💭 **Pause and think:** For the **binomial** (discrete), P(X ≤ 3) and P(X < 3) are different: one includes P(X = 3). For a **continuous** variable they're the same. Why? What would you need to be careful about if a question about **counts** used "less than"?

---

## Part 2: The uniform distribution

The simplest density is **flat**: every value in a range is equally likely.

> **Uniform distribution** X ~ U(a, b): X can be anything from a to b, all equally likely.
> ```
> f(x) = 1 / (b − a)     for a ≤ x ≤ b   (a rectangle)
> ```
> ```
> P(c < X < d) = (d − c) / (b − a)       (for a ≤ c < d ≤ b)
> E(X) = (a + b) / 2
> Var(X) = (b − a)² / 12      SD = (b − a) / √12
> ```

The density is a rectangle of width (b − a), so its height must be 1/(b − a) to make the area 1.

### Worked example 2: waiting for the Flying Coach

In winter, the Flying Coach leaves the Daggar bus stand every **20 minutes**. Zarak doesn't check the time; he just arrives. His wait W (minutes) is uniform: W ~ U(0, 20).

```
f(w) = 1/20 = 0.05    for 0 ≤ w ≤ 20
```

```
P(W < 5)      = 5 × 0.05 = 0.25
P(8 < W < 12) = 4 × 0.05 = 0.2
P(W > 15)     = 5 × 0.05 = 0.25
E(W)          = (0 + 20) / 2 = 10 minutes
SD(W)         = 20 / √12 ≈ 5.77 minutes
```

**In words:** Zarak waits 10 minutes on average, give or take about 6. A quarter of the time he waits less than 5 minutes, and a quarter of the time more than 15.

---

## Part 3: Triangle shapes

Many real things are **most likely in the middle** and less likely at the ends. A simple model is a **triangle**.

### Worked example 3: Laila's walk

Laila's walk to school takes between 20 and 40 minutes, most likely about 30. Model it with a triangle: a density that rises in a straight line from 0 at 20 minutes to a peak at 30, then falls to 0 at 40.

**Height of the peak:** the total area must be 1. Area of a triangle = ½ × base × height:

```
½ × 20 × h = 1   →   h = 0.1
```

**P(T < 25):** the area to the left of 25 is a small triangle. At 25 (halfway up the left side) the height is half the peak: 0.05.

```
P(T < 25) = ½ × 5 × 0.05 = 0.125
```

By symmetry, P(T > 35) = 0.125 too, so P(25 < T < 35) = 1 − 0.125 − 0.125 = **0.75**.

**In words:** three days in four, Laila's walk takes between 25 and 35 minutes; one day in eight, it takes more than 35.

---

## Part 4: The median of a continuous distribution

> The **median** m of a continuous random variable is the value with **half the area** (0.5) to its left.

For a symmetric shape, it's the middle: the median of U(0, 20) is 10; the median of Laila's triangle is 30. For a lopsided shape, you need algebra.

### Worked example 4: a lopsided triangle

On a snowy winter morning in Daggar, the depth X (cm) of new snow is modelled by a triangle density that **rises** from 0 at x = 0 to a peak at x = 10 (deeper falls, up to 10 cm, are more common than very light ones). Its density is:

```
f(x) = x / 50     for 0 ≤ x ≤ 10
```

Check the area: a triangle with base 10 and height f(10) = 10/50 = 0.2. Area = ½ × 10 × 0.2 = 1 ✓.

**P(X < m)** is a triangle with base m and height m/50:

```
P(X < m) = ½ × m × m/50 = m² / 100
```

For the median, set this to 0.5:

```
m² / 100 = 0.5   →   m² = 50   →   m = √50 ≈ 7.07 cm
```

**In words:** on half of these snowy mornings, there's less than about 7.1 cm of new snow. The median is to the **right** of the middle (5), because the density is higher on the right: more of the area is there.

(To find the **mean** of a curved or lopsided density, you need **integration**, which you'll meet in Calculus Weeks 12 and 13.)

---

## Part 5: A look ahead

Look again at the twenty lambs' histogram, and imagine thousands of lambs. The shape you'd get is **symmetric, with one hump in the middle, and tails that fade away on both sides**: a **bell**. Lamb weights, heights, exam marks, measurement errors: thousands of measured things in nature have this shape.

It's called the **normal distribution**, and it's next week's whole topic.

---

## Summary (read twice)

- **Continuous** random variables are **measured**: weight, time, height. **Discrete** ones are **counted**.
- A **density curve** f(x) ≥ 0 has **total area 1**. **P(a < X < b) = area** between a and b.
- **P(X = a) = 0** for any single value, so **< and ≤ are the same**. The height f(x) is not a probability.
- **Relative frequency density** = relative frequency ÷ class width: makes a histogram's areas add to 1.
- **Uniform** U(a, b): f = 1/(b − a); P(c < X < d) = (d − c)/(b − a); mean (a + b)/2; SD (b − a)/√12.
- **Triangles:** area = ½ × base × height. Use similar triangles for the height partway up.
- **Median:** the value with half the area to its left.
- Bus wait U(0, 20): mean 10, SD ≈ 5.77, P(W < 5) = 0.25.

## Checklist: tick when done

- [ ] Can explain why no lamb weighs **exactly** 4 kg, in probability terms.
- [ ] Drew the twenty lambs' histogram with density heights, and checked the areas add to 1.
- [ ] Found four probabilities, the mean and the SD for the bus wait.
- [ ] Found the peak height of Laila's triangle, and P(T < 25).
- [ ] Found the median of the lopsided triangle by algebra.
- [ ] Did the revision questions.

## Skill tip

**Sketch, shade, then calculate.** For every continuous probability, draw the density shape (a rectangle, a triangle), mark the numbers on the axis, and **shade** the area you want. Then the calculation is just the area of the shaded shape. Without the sketch, it's easy to find the area on the wrong side.

## Study tip

**Link it to Calculus.** In Calculus Weeks 12 and 13, you'll learn to find the area under **any** curve with integration. Write a note now in your Calculus notebook: "Statistics Week 11: probability = area under a density curve." When you get to integration, come back to this page and find the mean of the lopsided triangle. It's 6.67 cm. Can you show it?

---

## Revision questions

1. The Wagon leaves every 30 minutes, and you arrive at random. W ~ U(0, 30). Find P(W < 10), P(W > 25), E(W) and SD(W).
2. Explain to Imran, in two sentences, why P(a lamb weighs exactly 3.5 kg) = 0, but P(3.45 < weight < 3.55) is not 0.
3. X has a symmetric triangle density from 0 to 4, with its peak at 2. Find the height of the peak, P(X < 1) and P(1 < X < 3).
4. X has density f(x) = x/8 for 0 ≤ x ≤ 4. Check that the total area is 1. Find P(X < 2), and the median of X.
5. Draw a histogram with relative frequency density for these 20 values: 3.0 ≤ w < 3.5: 4 lambs; 3.5 ≤ w < 4.0: 6 lambs; 4.0 ≤ w < 5.0: 10 lambs. Explain why the last bar is lower, even though it has the most lambs.
6. X ~ U(2, 8). Find f(x), P(3 < X < 5) and E(X).
7. Discrete or continuous? (a) The time Imran takes to run 100 m. (b) The number of eggs in a basket. (c) The temperature at noon. (d) The number of wolf visits in a week. (e) A lamb's weight.

## Homework

**Wait and record.** For the next 10 times you wait for something that comes regularly (a bus, a wagon, the call to prayer, a kettle to boil when you don't watch it), write down how long you waited. Draw a dot plot. Does it look flat, like a uniform distribution, or does it have a hump?

---

## Connections: how today links to everything else

- **Week 1:** discrete and continuous variables: today they become discrete and continuous **random** variables.
- **Week 2:** histograms: today, with density, so that area = proportion.
- **Week 5:** percentiles: the median is the 50th percentile of a curve.
- **Calculus Weeks 12 and 13:** integration: the area under any curve, so the probability for any density.
- **Week 12:** the normal distribution: the most important density curve of all.
- **Computer science:** `random.random()` in Python gives a uniform U(0, 1) number. Every simulation is built on it.

## End of Statistics, Chapter 52

On the bus home, Imran was quiet for a long time. Then he said, "So nothing weighs exactly four kilos."

"Nothing."

"And nobody is exactly my height. Or exactly any age. You're never exactly eighteen; you're eighteen and some days and some hours and some seconds." He frowned. "So everything we measure is a little bit wrong."

"Not wrong," said Zarak. "Rounded. When we say 'four kilos', we mean 'between 3.95 and 4.05'. That's a range. That's an area."

Imran thought about this. "So every number we've written down all year, every lamb weight, every time, was secretly a range."

"Every one."

Imran looked out of the window at the mountains going past, white and huge in the evening light. "That's either very clever," he said, "or very annoying. I haven't decided."

---

## A word for you before you sleep

Today you crossed the line from counting to measuring. For counts, probability lives on separate bars. For measurements, it spreads out under a curve, and every probability is an **area**. You worked out areas for rectangles and triangles, found the median of a curve, and met the uniform distribution. Tomorrow, the lab: Baba's wolf sticks and Zarak's bus waits, side by side.

---

## Notes (hard words explained)

- **[N1] Continuous:** without gaps. A continuous random variable can take any value in a range, not just separate values.
- **[N2] Density curve:** a curve whose area (not height) gives probabilities. The total area under it is 1.
