# Calculus Week 7, Day 3: Problem Class: The Steepest Step

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a protractor, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the derivative from first principles: f'(x) = lim h→0 (f(x + h) − f(x))/h. Tangents, rates of change, and corners.
- **Today:** five problems: the steepest step on the path, Imran's stone thrown upwards, how fast the tea cools, the fastest-changing day of the year, and the old man's bulk price. Then a lab that finds rates of change with Python functions.
- **Tomorrow:** 20 practice problems on your own.

## Our story: Forty-five degrees (Calculus, Chapter 33)

On Wednesday after college, Zarak climbed to the steep section of the path with Sana's mother's calculator in one pocket, a protractor in the other, and Baba's walking stick.

In Week 3, he'd found the gradient from the flat rock to the top of the two boulders: 30 metres up over 50 metres across, 0.6, about 31°. On Tuesday night, he'd realised that 31° was an **average**. The path wasn't a straight ramp. At the flat rock, it was gentle. Just below the boulders, it was so steep he had to use his hands. So where, exactly, was it steepest, and how steep?

He laid Baba's stick on the path at the flat rock, along the slope, and held the protractor against it, with a stone on a thread hanging straight down. About 11°. Gentle. He climbed halfway. About 31°. The average, here in the middle. Then, at the last step below the boulders, the one where he had to put his hands down: 44°, maybe 45.

On Thursday, he showed Madam Shazia his three readings. She drew the Week 3 points on the board, with his three angles, and wrote a formula underneath that fitted them all: "An engineer's trick," she said. "We call it fitting a model."

He worked out its derivative at the last step. 1.0. And tan⁻¹(1.0) is exactly 45°.

"Forty-five degrees," he told Baba. "The steepest step on the path is forty-five degrees. Halfway between flat and a wall."

Baba nodded slowly, as if a doctor had finally named an old pain. "I knew it was something," he said.

> **Big question for you:** Zarak measured 44° with a stick and a stone on a thread. The model said 45°. Which one is "right"? When a measurement and a model disagree a little, what should you believe? What if they disagreed a lot?

---

## How to work today

1. Read the problem. Draw the graph or the picture first.
2. Ask: **what is y, what is x, and what does dy/dx mean here?** Write its units.
3. Find the derivative: from first principles, or (for exponentials and sines, which we can't yet do by algebra) with a **very small h** on the calculator.
4. Answer the question in words, with units.

---

## Worked problem 1: The steepest step (a derivative as a steepness)

**Problem:** On the steep section of the path, let u be the distance across from the flat rock, in metres (u = 0 at the rock, u = 50 at the top of the boulders). A good model of the height is

```
H(u) = 40 + 0.2u + 0.008u²       (metres, for 0 ≤ u ≤ 50)
```

(a) Check the model at both ends against Week 3's data. (b) Find H'(u) from first principles. (c) Find the steepness and the angle at the bottom (u = 0) and the top (u = 50). (d) Where is the path exactly as steep as the Week 3 average, 0.6?

**(a)**
```
H(0)  = 40 + 0 + 0 = 40 m                              (the flat rock: 40 m ✓)
H(50) = 40 + 0.2(50) + 0.008(2500) = 40 + 10 + 20 = 70 m   (top of the boulders: 70 m ✓)
```

**(b)** The four steps:

```
Step 1: H(u + h) = 40 + 0.2(u + h) + 0.008(u + h)²
                 = 40 + 0.2u + 0.2h + 0.008(u² + 2uh + h²)
                 = 40 + 0.2u + 0.2h + 0.008u² + 0.016uh + 0.008h²

Step 2: H(u + h) − H(u) = 0.2h + 0.016uh + 0.008h²         (40, 0.2u, 0.008u² all cancel)

Step 3: divide by h:  0.2 + 0.016u + 0.008h

Step 4: h → 0:        H'(u) = 0.2 + 0.016u
```

**(c)** The angle of a slope with gradient m is tan⁻¹(m) (Week 5).

| Where | u | H'(u) = 0.2 + 0.016u | Angle tan⁻¹(H') |
|---|---|---|---|
| the flat rock (bottom) | 0 | 0.2 | 11.3° |
| halfway | 25 | 0.6 | 31.0° |
| below the boulders (top) | 50 | 1.0 | **45.0°** |

The steepness grows steadily all the way up. The steepest step is the **last** one, at 45°.

**(d)**
```
0.2 + 0.016u = 0.6
      0.016u = 0.4
           u = 25
```

At **u = 25 m**, exactly halfway across, the path is as steep as the average. (This is no accident. In Week 11 you'll meet the **Mean Value Theorem**: somewhere on a smooth curve, the tangent is parallel to the chord.)

**What it means:** Week 3's 0.6 was true **on average**, and only true at **one point**. At the bottom, the path is three times gentler; at the top, it's nearly twice as steep. Averages hide things. Derivatives show them.

---

## Worked problem 2: Imran's stone (speed, and the top of the throw)

**Problem:** Imran throws a stone straight up. After t seconds, its height is y(t) = 20t − 5t² metres. (a) Find its velocity [N1] v(t) = y'(t) from first principles. (b) How fast is it moving at t = 0, 1, 2, 3 s? (c) When does it reach the top, and how high is that?

**(a)**
```
Step 1: y(t + h) = 20(t + h) − 5(t + h)²
                 = 20t + 20h − 5t² − 10th − 5h²

Step 2: y(t + h) − y(t) = 20h − 10th − 5h²

Step 3: divide by h:  20 − 10t − 5h

Step 4: h → 0:        v(t) = 20 − 10t   (m/s)
```

**(b)**

| t (s) | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| v(t) = 20 − 10t (m/s) | 20 | 10 | **0** | −10 |
| meaning | thrown up at 20 m/s | slowing | **stopped** | falling down at 10 m/s |

A **negative** velocity means the height is **decreasing**: the stone is coming down.

**(c)** At the very top, the stone stops for an instant: it's neither going up nor down. So **v = 0**.

```
20 − 10t = 0   →   t = 2 s
y(2) = 20(2) − 5(4) = 40 − 20 = 20 m
```

**The stone reaches its highest point, 20 m, after 2 seconds.**

```
  y (m)
 20 +          • ← top: tangent is flat, slope 0
    |       /     \
 15 +     •         •
    |    /           \
    |   /             \
    |  /               \
  0 +-•-----+-----+-----•------ t (s)
      0     1     2     3     4
```

This is the first of a huge idea: **at the top (or bottom) of a smooth curve, the derivative is zero**. In Week 11, you'll use it to find the best, biggest, cheapest and fastest of everything.

---

## Worked problem 3: How fast does the tea cool? (a derivative with a small h)

**Problem:** Ustad Gul's tea: T(t) = 20 + 70 × (0.9)ᵗ °C, t in minutes. How fast is it cooling at t = 0 and at t = 10?

We can't do (0.9)ᵗ by first principles yet (that's Week 10). But we can **estimate** the derivative with a very small h, like the `slope.py` lab. Use h = 0.01:

```
At t = 0:
T(0)    = 20 + 70 × 1          = 90
T(0.01) = 20 + 70 × 0.9^0.01   = 20 + 70 × 0.998947 = 89.92629

rate ≈ (89.92629 − 90)/0.01 = −0.07371/0.01 ≈ −7.37 °C per minute
```

```
At t = 10:
T(10)    = 20 + 70 × 0.9^10    = 44.408
T(10.01) = 20 + 70 × 0.9^10.01 = 44.382

rate ≈ (44.382 − 44.408)/0.01 ≈ −2.6 °C per minute
```

(Use all the calculator digits, and round only at the end. The lab below does this for you.)

**Answer:** when the tea comes out of the pot, it's cooling at about **7.4 °C per minute**. After 10 minutes, only about **2.6 °C per minute**. The minus sign means the temperature is **going down**.

**What it means:** hot tea cools fast; warm tea cools slowly. The hotter it is compared with the room, the faster it loses heat. (This is **Newton's law of cooling**, and in Week 10 you'll see that the rate is exactly proportional to T − 20.)

---

## Worked problem 4: The fastest-changing day (a derivative of a sine wave)

**Problem:** From Week 5, the hours of daylight in Buner on day d of the year are

```
D(d) = 12.15 + 2.25 sin(2π(d − 80)/365)
```

(a) Find, with h = 1 day, how much the day length changes from one day to the next on day 80 (the spring equinox), day 172 (the longest day), and day 355 (around the shortest day). Give the answers in **minutes per day**. (b) When are the days changing fastest?

With your calculator in **radian mode** (Week 5):

```
Day 80:   D(81) − D(80) = 12.1887 − 12.1500 = 0.0387 hours = 0.0387 × 60 ≈ 2.3 minutes
Day 172:  D(173) − D(172) = 14.3990 − 14.3998 ≈ −0.0008 hours ≈ −0.05 minutes
Day 355:  D(356) − D(355) = 9.9017 − 9.9005 ≈ 0.0012 hours ≈ 0.07 minutes
```

**(a)** Around the equinox, each day is about **2.3 minutes longer** than the one before. Around the longest and shortest days, the change is almost **zero**.

**(b)** The days change **fastest** at the equinoxes (around 21 March and 23 September), where the sine wave is steepest. They change **slowest** at the solstices, at the top and bottom of the wave, where the tangent is flat.

That's why, in March, people say the evenings are "suddenly" long: two or three minutes more every day adds up to over an hour in a month. And in June and December, the day length seems to stand still for weeks. (The word **solstice** means "the sun stands still".)

> 💭 **Pause and think:** In problem 2, the stone's speed was zero at the top. Here, the change in day length is zero at the longest day. Both times, the top of the curve has slope zero. Think about your own life: is there something that's at its highest point right now, where things have stopped getting better but haven't started getting worse? How would you know you're at the top?

---

## Worked problem 5: The old man's bulk price (a corner)

**Problem:** The spice shop sells rice at Rs 300 per kg, up to 10 kg. For every kg **above** 10 kg, the price drops to Rs 280. The cost of w kg is

```
C(w) = 300w                    when 0 ≤ w ≤ 10
C(w) = 3000 + 280(w − 10)      when w > 10
```

(a) Is C continuous at w = 10? (b) Find the left and right derivatives at w = 10. Is C differentiable at 10? (c) What does the derivative mean here?

**(a)** Three conditions (Day 1):

```
C(10) = 300 × 10 = 3000                            defined ✓
Left:   lim  300w = 3000
        w→10⁻
Right:  lim  (3000 + 280(w − 10)) = 3000 + 0 = 3000
        w→10⁺
All equal: continuous ✓
```

The bill doesn't jump. (The old man is fair: buying 10.1 kg never costs less than 10 kg.)

**(b)** Each piece is a straight line, so its derivative is its gradient:

```
Left of 10:   C'(w) = 300
Right of 10:  C'(w) = 280
```

300 ≠ 280: there's a **corner** at w = 10. **C is not differentiable at 10.**

**(c)** C'(w) is the **cost of one more kilo**, in rupees per kg. Below 10 kg, each extra kilo costs Rs 300; above 10 kg, Rs 280. Economists call this the **marginal cost** [N2]. At exactly 10 kg, there are two answers depending on which way you go, so there's no single derivative.

---

## Maths lab: Rates of change with Python functions

### Part A: The tea and the daylight (Thonny)

```python
# rates.py
# Estimate rates of change with a very small h.
import math

def tea(t):
    return 20 + 70 * 0.9 ** t

def daylight(d):
    return 12.15 + 2.25 * math.sin(2 * math.pi * (d - 80) / 365)

def tea_rate(t):
    h = 0.001
    return (tea(t + h) - tea(t)) / h

def daylight_rate(d):
    h = 0.001
    return (daylight(d + h) - daylight(d)) / h

print("The tea:")
for t in [0, 5, 10, 20, 30]:
    print(f"  t = {t} min: {tea(t):.2f} °C, cooling at {tea_rate(t):.3f} °C per min")

print("The daylight (minutes gained per day):")
for d in [1, 80, 172, 266, 355]:
    print(f"  day {d}: {daylight(d):.2f} hours, changing by {daylight_rate(d) * 60:.2f} min per day")
```

`math.sin` works in radians, so there's no mode to worry about here.

**What you should see:**

```
The tea:
  t = 0 min: 90.00 °C, cooling at -7.375 °C per min
  t = 5 min: 61.33 °C, cooling at -4.355 °C per min
  t = 10 min: 44.41 °C, cooling at -2.571 °C per min
  t = 20 min: 28.51 °C, cooling at -0.897 °C per min
  t = 30 min: 22.97 °C, cooling at -0.313 °C per min
The daylight (minutes gained per day):
  day 1: 9.95 hours, changing by 0.49 min per day
  day 80: 12.15 hours, changing by 2.32 min per day
  day 172: 14.40 hours, changing by -0.03 min per day
  day 266: 12.01 hours, changing by -2.32 min per day
  day 355: 9.90 hours, changing by 0.05 min per day
```

### Part B: The path (squared paper)

1. Draw the graph of H(u) = 40 + 0.2u + 0.008u² for u = 0, 10, 20, 30, 40, 50. (Work out the six heights first.)
2. With a ruler, draw the **tangent** at u = 0, u = 25 and u = 50, using gradients 0.2, 0.6 and 1.0.
3. Draw the **chord** from (0, 40) to (50, 70). Which tangent is parallel to it?

### Part C: Your turn

In `rates.py`, add a function for Imran's stone, `def stone(t): return 20 * t - 5 * t ** 2`, and a `stone_rate(t)`. Print the rate at t = 0, 1, 2, 3. Do you get 20, 10, 0, −10 (very nearly)?

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `rates.py` runs and prints both tables | 3 |
| Graph of H(u) drawn, with three tangents | 3 |
| Found which tangent is parallel to the chord | 1 |
| Part C: stone functions added and rates checked | 3 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Wrote "what is y, what is x, what does dy/dx mean, units" for every problem.
- [ ] Did problems 1 to 5 with the working covered, then compared.
- [ ] Understood why the derivative is zero at the top of the throw and the longest day.
- [ ] Ran `rates.py`, and added the stone.
- [ ] Drew the path, its tangents and its chord.
- [ ] Lab self-marked out of 10.

## Skill tip

**Always write the units of a derivative.** Units tell you what the number **means**. "−7.4" means nothing. "−7.4 °C per minute" means the tea is losing seven degrees every minute. The units of dy/dx are always (units of y) **per** (unit of x). If you can't say the units, you don't yet know what you've found.

## Study tip

**Measure something yourself.** Zarak's 44° with a stick and a thread made the model's 45° **mean** something to him. This week, measure one rate yourself: how fast a bucket fills, how fast you walk up the stairs, how fast a candle burns down. Do it twice, at different times. Is the rate the same, or does it change? A rate you've measured with your own hands is one you'll never forget.

---

## Connections: how today links to everything else

- **Week 3:** the path's data, and its average gradient 0.6. **Week 5:** tan⁻¹ for angles; the tea; the daylight model in radians.
- **Day 1:** continuity at a join (problem 5). **Day 2:** first principles (problems 1, 2); the corner (problem 5).
- **Programming Week 7:** functions that call other functions (`tea_rate` calls `tea`).
- **Week 10:** derivatives of aˣ and sin x by algebra, so problems 3 and 4 won't need small h.
- **Week 11:** maximum and minimum (slope zero, problem 2); the Mean Value Theorem (problem 1d).
- **Economics:** marginal cost (problem 5).

## End of Calculus, Chapter 33

On Friday, Sana asked to see the 45° step.

They climbed together after college, and Zarak showed her the flat rock (11°), the middle of the slope (31°), and the last step below the boulders, where you have to use your hands. Sana put her own protractor on Baba's stick, and her own thread and stone.

"Forty-four and a half," she said.

"I got forty-four."

"The model says forty-five." She sat down on the boulder and looked at the reading for a long time. "We're both wrong, and the model's wrong too. Probably. Nobody knows exactly."

"Does that matter?"

Sana thought about it in her careful way. "No," she said at last. "We're all close. And we all agree it's the steepest step, and roughly how steep. That's what matters." She stood up. "My mother says engineers don't need the exact answer. They need an answer they know how close it is to the truth."

"That's epsilon," said Zarak.

"That's my mother," said Sana. But she was smiling.

---

## A word for you before you sleep

Today, the derivative went to work. It found the steepest step on a real path, the top of a throw, the cooling of tea, the fastest-changing days of the year, and the price of one more kilo. Each time, the same question: how fast is this changing, right here? And twice, at the top of a curve, the answer was zero. Hold on to that. In Week 11, it becomes one of the most useful ideas in the whole of mathematics.

---

## Notes (hard words explained)

- **[N1] Velocity:** speed in a direction. Positive velocity here means going up; negative means coming down. Speed is the size of the velocity, without the sign.
- **[N2] Marginal cost:** the extra cost of making or buying one more unit. In calculus, it's the derivative of the total cost.
- **Equinox:** the two days of the year (around 21 March and 23 September) when day and night are almost equal.
- **Solstice:** the longest day (around 21 June) and the shortest day (around 21 December) of the year.
- **Model:** a formula that describes something in the real world, close enough to be useful.
