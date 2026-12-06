# Calculus Week 10, Day 3: Problem Class: Exactly at Last

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a calculator (radian mode), Thonny, a stick and a watch (for the homework)

---

## Yesterday, today, tomorrow

- **Yesterday:** the derivatives of sin, cos, tan, eˣ, aˣ and ln x; implicit differentiation.
- **Today:** six problems that go back to Weeks 5 and 7, and answer them **exactly**: the tea, the daylight, the shadow at sunset, the medicine, Laila's swing, and the signal circle. Then a lab comparing exact answers with Week 7's estimates.
- **Tomorrow:** 20 practice problems on your own.

## Our story: How fast is the shadow? (Calculus, Chapter 48)

In Week 6, Madam Shazia had asked Zarak a question he couldn't answer: "How fast is the shadow moving when the sun is at ten degrees?"

On Wednesday, he answered it.

The shadow's length was 15.5/tan θ. He needed its rate of change **in time**, and θ itself was changing in time, as the sun went down. A chain: (how the shadow changes with the angle) × (how the angle changes with time). He'd found the first part with the quotient rule and yesterday's (tan θ)' = 1/cos²θ. For the second part, he'd watched the sun on Sunday with Baba's stick and a watch, and it had dropped about ten degrees in the last hour before it set.

He worked it out on the bus. 1.5 metres a minute, at ten degrees. At thirty degrees, only about 18 centimetres a minute. At two degrees, 37 metres a minute.

He showed Madam Shazia at the start of the lesson. She read it carefully, all the way down, the way she always did.

"Week 6," she said. "Four weeks ago. You couldn't do this."

"No."

"What changed?"

Zarak thought about it. "The chain rule. And the derivative of tan. And..." He stopped. "And I stopped being afraid of questions I couldn't answer yet. I just wrote them down and waited."

Madam Shazia put the page down, and for a moment she didn't say anything at all.

> **Big question for you:** Zarak wrote down a question he couldn't answer, and four weeks later he could. Do you have a question you can't answer yet, in maths or in life? Write it down somewhere safe. What would you need to learn to answer it?

---

## How to work today

1. **Calculator in radian mode.** Convert any degrees to radians first (× π/180).
2. Name the function, the variable, and the rule(s): chain, product, quotient, and which derivative from the table.
3. Write the **units** of every rate.
4. Compare with the Week 5 or Week 7 answer when there is one.

---

## Worked problem 1: Ustad Gul's tea, exactly

**Problem:** T(t) = 20 + 70 × (0.9)ᵗ °C, t in minutes.
(a) Find dT/dt exactly. (b) How fast is the tea cooling at t = 0? (c) When is it cooling at exactly 1 °C per minute?

**(a)** Using (aᵗ)' = aᵗ ln a:

```
dT/dt = 70 × (0.9)ᵗ × ln 0.9
      = 70 × (0.9)ᵗ × (−0.10536)
      = −7.375 × (0.9)ᵗ        °C per minute
```

**(b)** At t = 0: dT/dt = **−7.375 °C per minute**. (Week 7's estimate, with h = 0.01, was −7.37.)

**(c)** Cooling at 1 °C per minute means dT/dt = −1:

```
−7.375 × (0.9)ᵗ = −1
         (0.9)ᵗ = 1/7.375 = 0.13559
              t = ln 0.13559 / ln 0.9 = (−1.9982)/(−0.10536) ≈ 19.0 minutes
```

After about **19 minutes**, the tea is cooling at 1 °C a minute. (Check: T(19) ≈ 29.5 °C, so it's 9.5 °C above the room, and 0.105 × 9.5 ≈ 1. Newton's law of cooling.)

---

## Worked problem 2: The daylight, exactly

**Problem:** D(d) = 12.15 + 2.25 sin(2π(d − 80)/365) hours, on day d.
(a) Find D'(d). (b) How fast is the day length changing on day 80 (the equinox **[N2]**), in minutes per day? (c) On day 120 (the end of April)?

**(a)** Chain rule. Inside: u = 2π(d − 80)/365, du/dd = 2π/365.

```
D'(d) = 2.25 × cos(2π(d − 80)/365) × 2π/365
      = 0.03873 × cos(2π(d − 80)/365)        hours per day
```

**(b)** Day 80: cos(0) = 1.

```
D'(80) = 0.03873 hours per day = 0.03873 × 60 = 2.32 minutes per day
```

The fastest change of the year: **2.32 minutes a day**. (Week 7's estimate with h = 1 day: 2.3.)

**(c)** Day 120: cos(2π × 40/365) = cos(0.6886) = 0.7722.

```
D'(120) = 0.03873 × 0.7722 = 0.02991 hours per day ≈ 1.79 minutes per day
```

At the end of April, the days are still getting longer, by about **1.8 minutes a day**, but more slowly than in March.

**What it means:** the biggest rate is just the **amplitude × 2π/period** **[N3]**: 2.25 × 2π/365. A taller wave, or a shorter one, changes faster.

---

## Worked problem 3: How fast is the shadow moving? (chain rule in time)

**Problem:** The walnut tree's shadow is s = 15.5/tan θ metres, where θ is the sun's angle. Near sunset, the sun's angle falls by about 10° per hour. How fast is the shadow growing when θ = 30°, 10° and 2°?

**Step 1: ds/dθ** (θ in radians). Quotient rule, with u = 15.5, v = tan θ:

```
ds/dθ = (0 × tan θ − 15.5 × 1/cos²θ)/tan²θ
      = −15.5/(cos²θ × tan²θ)
      = −15.5/sin²θ                    (cos²θ × sin²θ/cos²θ = sin²θ)
```

**Step 2: dθ/dt.** 10° per hour, going **down**: dθ/dt = −10 × π/180 = **−π/18 radians per hour**.

**Step 3: the chain rule.**

```
ds/dt = ds/dθ × dθ/dt = (−15.5/sin²θ) × (−π/18) = 15.5π/(18 sin²θ)     metres per hour
```

| θ | sin²θ | ds/dt (m per hour) | m per minute |
|---|---|---|---|
| 30° | 0.25 | 10.8 | 0.18 |
| 10° | 0.0302 | 89.7 | **1.50** |
| 2° | 0.00122 | 2221 | 37.0 |

**Answer:** at 30°, the shadow creeps: 18 cm a minute. At 10°, **1.5 m a minute**: that's Madam Shazia's question, answered. At 2°, 37 m a minute: faster than a person walks. As θ → 0, sin²θ → 0, and the speed blows up. That's why the shadow "runs" at sunset.

---

## Worked problem 4: The ewe's medicine, exactly

**Problem:** M(t) = 300 × (0.5)^(t/8) mg. (a) Find M'(t). (b) Show that M'(t) is always the same fraction of M(t). (c) Find M'(0).

**(a)** Write (0.5)^(t/8) as a^u with u = t/8. Chain rule: (a^u)' = a^u ln a × u'.

```
M'(t) = 300 × (0.5)^(t/8) × ln 0.5 × (1/8)
      = 300 × (0.5)^(t/8) × (−0.69315/8)
      = −0.08664 × 300 × (0.5)^(t/8)
```

**(b)** 300 × (0.5)^(t/8) is M(t) itself. So:

```
M'(t) = −0.08664 × M(t)
```

The medicine always leaves at **8.664% of what's there, per hour**. In Week 7 (D20), you found 0.0866 with a tiny h, three times, and noticed it was the same. Now you know **why**: it's ln 2 / 8.

**(c)** M'(0) = −0.08664 × 300 = **−25.99 mg per hour**.

---

## Worked problem 5: Laila's swing (velocity and acceleration of a wave)

**Problem:** The seat of Laila's swing moves x(t) = 1.2 sin(2πt/3) metres from the middle, t in seconds.
(a) Find the velocity v(t) and the acceleration a(t). (b) What's the greatest speed, and where is the seat then? (c) Show that a(t) = −k × x(t) for a number k.

**(a)**
```
v(t) = 1.2 × cos(2πt/3) × 2π/3 = 0.8π cos(2πt/3) ≈ 2.513 cos(2πt/3)        m/s
a(t) = 0.8π × (−sin(2πt/3)) × 2π/3 = −(1.6π²/3) sin(2πt/3) ≈ −5.264 sin(2πt/3)   m/s²
```

**(b)** The biggest value of cos is 1, at t = 0 (and t = 1.5, 3, ...). Then x = 1.2 sin(0) = 0: **the middle**. The greatest speed is **2.51 m/s** (about 9 km/h), at the bottom of the swing. Speed is 0 at t = 0.75 s, at the far end (x = 1.2 m).

**(c)**
```
a(t) = −(2π/3)² × 1.2 sin(2πt/3) = −(2π/3)² × x(t) ≈ −4.39 x(t)
```

The acceleration always points **back towards the middle**, and is bigger the further the seat is from the middle. Anything that moves like this is called **simple harmonic motion** [N1]: swings, springs, pendulum clocks, guitar strings. All of them are sine waves, for this reason.

> 💭 **Pause and think:** The swing is always pulled back towards the middle, harder the further it goes. Is there something in your life that works like that: the further you go from it, the harder it pulls you back? Home? Habit? Family? Is that pull a good thing?

---

## Worked problem 6: The signal circle (implicit)

**Problem:** From Week 8's practice midterm (C1): the circle (x − 2)² + (y + 3)² = 25. Find the slope of the circle at (5, 1) by implicit differentiation, and check it against the Week 8 answer.

```
2(x − 2) + 2(y + 3) × dy/dx = 0              (chain rule on both brackets)
dy/dx = −(x − 2)/(y + 3)

At (5, 1):  dy/dx = −3/4
```

Week 8 found the tangent's gradient −3/4 by "perpendicular to the radius". ✓ Two completely different methods, same answer.

---

## Maths lab: Exact against estimate

```python
# exact.py
# Week 7 estimated these rates with a tiny h. Now we have the exact formulas.
import math

def tea_rate_exact(t):
    return 70 * 0.9 ** t * math.log(0.9)

def tea_rate_estimate(t):
    h = 0.001
    tea_now = 20 + 70 * 0.9 ** t
    tea_later = 20 + 70 * 0.9 ** (t + h)
    return (tea_later - tea_now) / h

print("Minutes   Exact rate   Week 7 estimate   Difference")
for t in [0, 5, 10, 20, 30]:
    exact = tea_rate_exact(t)
    estimate = tea_rate_estimate(t)
    print(f"{t:7}   {exact:10.5f}   {estimate:15.5f}   {abs(exact - estimate):10.6f}")
```

`math.log` is the **natural** log, ln (base e).

**What you should see:**

```
Minutes   Exact rate   Week 7 estimate   Difference
      0     -7.37524          -7.37485     0.000389
      5     -4.35500          -4.35477     0.000229
     10     -2.57159          -2.57145     0.000135
     20     -0.89666          -0.89661     0.000047
     30     -0.31264          -0.31263     0.000016
```

**Answer in your notebook:**
1. How big are the differences? Would the Week 7 estimates have been good enough for Ustad Gul?
2. Change h to 0.1. What happens to the differences? Why?
3. Add two more functions for the **daylight** (exact rate: `0.03873 * math.cos(2 * math.pi * (d - 80) / 365)`), and print a table for days 1, 80, 172, 266, 355, in minutes per day.

### Homework (outside): measure the shadow's speed

One evening, stand a straight stick upright in flat ground. About an hour before sunset, mark the end of its shadow with a stone, and note the time. Mark it again every 10 minutes until sunset. Measure the gaps between the stones. Does the shadow move faster and faster? Draw a graph.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `exact.py` runs and prints the table | 2 |
| Question 1 answered with a reason | 2 |
| Question 2: h = 0.1 tried, and explained | 2 |
| Question 3: daylight added, table printed | 2 |
| Shadow measured (or a plan written, if it's cloudy) | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Calculator in radian mode all lesson.
- [ ] Did problems 1 to 6 with the working covered, then compared.
- [ ] Compared problems 1, 2 and 4 with the Week 5 and Week 7 answers.
- [ ] Understood why the shadow's speed blows up at sunset.
- [ ] Ran `exact.py`, and added the daylight.
- [ ] Lab self-marked out of 10.

## Skill tip

**For a rate in time, write the chain first.** "ds/dt = ds/dθ × dθ/dt". Then find each piece separately, with its units. The units must chain too: (metres per radian) × (radians per hour) = metres per hour. If the units don't chain, a piece is wrong.

## Study tip

**Go back to old questions.** You've now answered four questions from Weeks 5, 6 and 7 that you couldn't fully answer then. Look back through your notebook for any other question you left half-answered or estimated. Can you answer it exactly now? Going back is one of the best ways to see how far you've come, and to make old knowledge strong.

---

## Connections: how today links to everything else

- **Week 5:** every model here: the tea, the daylight, the shadow, the medicine. **Week 6:** the shadow at sunset (→ ∞). **Week 7:** the estimates with tiny h. **Week 8:** the signal circle.
- **Days 1–2:** the chain rule, the derivative table, implicit differentiation.
- **Programming Week 10:** formatting a table with f-strings (`:10.5f`).
- **Week 11:** related rates, and optimisation with these functions.
- **Physics:** simple harmonic motion (the swing).

## End of Calculus, Chapter 48

On Sunday evening, Zarak and Baba sat on the wall again, above the walnut tree, and Zarak put a stone at the tip of the shadow every ten minutes.

The first gap, an hour before sunset, was a few steps. Then longer. The last one, just as the sun touched the mountain, was so long that Zarak had to run down into Kaka Ghani's wheat to put the stone down, and by the time he got there, the shadow had gone.

He came back up, out of breath, with the last stone still in his hand.

"Too fast," said Baba.

"Thirty-seven metres a minute, at two degrees," said Zarak. "I worked it out. I just couldn't run fast enough."

Baba took the stone out of his hand and turned it over, as if it was something important.

"Keep this one," he said. "For your jar. It's the stone that was too slow for the sun."

---

## A word for you before you sleep

Today, four questions from weeks ago got exact answers: how fast the tea cools, how fast the days lengthen, how fast the shadow runs, and why the medicine always leaves at the same percentage. And the swing showed you why so many things in nature move as sine waves. Calculus is now a complete tool for rates: the rules, the table, the chain. Tomorrow, 20 problems to make it yours.

---

## Notes (hard words explained)

- **[N1] Simple harmonic motion:** back-and-forth motion where the pull back to the middle is proportional to the distance from the middle. It always makes a sine wave.
- **[N2] Equinox:** a day (around 21 March or 23 September) when day and night are nearly equal.
- **[N3] Amplitude:** the greatest distance a wave goes from its middle.
