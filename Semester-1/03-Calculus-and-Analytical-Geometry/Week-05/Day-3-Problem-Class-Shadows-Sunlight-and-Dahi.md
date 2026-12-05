# Calculus Week 5, Day 3: Problem Class: Shadows, Sunlight and Dahi

**Type:** Problem class (worked problems, done with you) + maths lab
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a scientific calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** exponentials, e, logarithms and their laws.
- **Today:** six problems: three with trigonometry (a tree, the rock, the path), one with a sine wave (the hours of daylight in Buner), and two with exponentials and logs (dahi and a cooling cup of tea). Then a lab: two Python `while` loops.
- **Tomorrow:** 20 practice problems.

---

## Our story: The shortest day (Calculus, Chapter 23)

On Wednesday, Madam Shazia asked: "What's the shortest day of the year?"

"Twenty-first of December," said Sana.

"And how long is it, in Buner? From sunrise to sunset?"

Nobody knew. Zarak thought of winter on the hill: Baba bringing the flock home in the dark at five o'clock, and the frost on the courtyard until nearly nine.

"About ten hours," said Madam Shazia. "And the longest day, in June, about fourteen and a half. In between, the day length goes up and down, up and down, every year, for ever." She drew a wave on the board. "What kind of function goes up and down for ever?"

"Sine," said Imran, surprising everyone, including himself.

"Sine," said Madam Shazia. "The Earth goes round the Sun, and the day length goes round with it. Today we'll write the function for Buner's sunlight. And then..." She held up a small clay pot, covered with a cloth. "Zarak's grandmother has sent us some dahi. We'll work out how long it took to make."

The class laughed. But at the end of the lesson, they ate the dahi, and it was very good.

> **Big question for you:** People in Buner have always known that the days get shorter in winter, without any sine functions. Farmers planted, shepherds moved their flocks, and festivals happened by the length of the days. What does writing it as a function **add** to what people already knew? Is it more useful, or just different?

---

## Worked problem 1: The walnut tree (tan, angle of elevation)

**Problem:** Zarak stands 20 m from the foot of the old walnut tree on the path. He looks up at the top, at an **angle of elevation** **[N1]** of 35° (measured with a protractor and a straw). His eyes are 1.5 m above the ground. How tall is the tree?

Draw it first: a right-angled triangle from Zarak's **eye**, 20 m across to the trunk, and up to the top.

```
                                 • top
                              /  |
                           /     |
                        /        |  h (above eye level)
                     /  35°      |
         eye  •-------------------+
              |       20 m        |
          1.5 |                   | 1.5
              |___________________|
```

```
tan 35° = opposite/adjacent = h/20
h = 20 × tan 35°
  = 20 × 0.7002
  ≈ 14.0 m              (height of the top above Zarak's eyes)

Tree height = 14.0 + 1.5 = 15.5 m       (don't forget his eye height!)
```

**Answer:** the walnut tree is about **15.5 m** tall.

---

## Worked problem 2: How far back? (tan, solving for the adjacent)

**Problem:** The big rock is 12 m tall. How far from its foot must you stand so that its top is at an angle of elevation of 30°? (Ignore eye height.)

```
tan 30° = 12/d
d × tan 30° = 12            (multiply both sides by d)
d = 12/tan 30°
  = 12/(1/√3)               (exact value: tan 30° = 1/√3)
  = 12√3
  ≈ 20.8 m
```

**Answer:** about **20.8 m** away (exactly 12√3 m).

---

## Worked problem 3: Up the steep section (sin and cos)

**Problem:** The steep section of the path makes an angle of 31° with the flat, and is 58.31 m long (walking along it). (a) How much does it rise? (b) How far across does it go? (c) Compare with Sana's measurements in Week 3.

```
The path is the hypotenuse (58.31 m). The rise is opposite 31°; the run is adjacent.

(a) rise = 58.31 × sin 31°
         = 58.31 × 0.5150
         ≈ 30.0 m

(b) run = 58.31 × cos 31°
        = 58.31 × 0.8572
        ≈ 50.0 m
```

**(c)** Sana's table: from (200, 40) to (250, 70): **50 m across, 30 m up**. ✓ Trigonometry (Week 5) and coordinate geometry (Week 3) agree. They're two ways of describing the same triangle.

---

## Worked problem 4: The hours of daylight in Buner (a sine model)

**Problem:** In Buner, the longest day (around 21 June, day 172 of the year) has about 14.4 hours of daylight, and the shortest (around 21 December, day 355) has about 9.9 hours.
(a) Find the **middle** value and the **amplitude** of the wave.
(b) A model is D(t) = 12.15 + 2.25 sin(2π(t − 80)/365), where t is the day of the year (t = 1 is 1 January). Explain each number in it.
(c) Use the model to find the daylight on 5 December (day 339).

```
(a) Middle = (14.4 + 9.9)/2 = 24.3/2 = 12.15 hours
    Amplitude = (14.4 − 9.9)/2 = 4.5/2 = 2.25 hours
```

**(b)** The numbers in D(t) = 12.15 + 2.25 sin(2π(t − 80)/365):

- **12.15:** the middle line (Week 4: the graph is moved **up** 12.15).
- **2.25:** the amplitude (the graph is **stretched** by 2.25).
- **365:** the **period**: one year. (Dividing by 365 and multiplying by 2π makes sin go round once in 365 days.)
- **t − 80:** the wave is moved **right** by 80 days, so it crosses the middle (12.15 hours, going up) on day 80, around **21 March**: the spring **equinox** **[N2]**, when day and night are equal everywhere.

```
(c) D(339) = 12.15 + 2.25 sin(2π(339 − 80)/365)
           = 12.15 + 2.25 sin(2π × 259/365)
           = 12.15 + 2.25 sin(4.4585)              (radians!)
           = 12.15 + 2.25 × (−0.9679)
           ≈ 12.15 − 2.18
           ≈ 9.97 hours
```

**Answer:** about **10 hours** of daylight on 5 December. Just a little more than the shortest day, two weeks later.

**Check the model on the longest day:** D(172) = 12.15 + 2.25 sin(2π × 92/365) = 12.15 + 2.25 × 0.9999 ≈ 14.4 ✓.

(This is a simple model. Real daylight also depends on hills: in a deep valley, the sun rises later over the mountains!)

---

## Worked problem 5: How long does dahi take? (exponential, log)

**Problem:** Bibi's spoonful of dahi has about a million (10⁶) bacteria. They double every 30 minutes. The pot is set when there are about a million million (10¹²). How long does it take?

```
Let t = time in hours. In t hours there are 2t doublings.
Number = 10⁶ × 2^(2t)

10⁶ × 2^(2t) = 10¹²
2^(2t) = 10⁶                          (divide by 10⁶)
2t × log 2 = log(10⁶) = 6             (take logs; power law)
2t = 6/log 2 = 6/0.30103 = 19.93
t ≈ 9.97 hours
```

**Answer:** about **10 hours**. Bibi puts the dahi in at 9 at night, and it's ready at 7 in the morning. The maths and Bibi's mother agree.

---

## Worked problem 6: When can you drink Ustad Gul's tea? (exponential decay)

**Problem:** Ustad Gul's tea comes out of the pot at 90 °C. In the room at 20 °C, its temperature after t minutes is T(t) = 20 + 70 × (0.9)ᵗ. Zarak likes to drink it at 50 °C. How long must he wait?

```
20 + 70 × 0.9ᵗ = 50
70 × 0.9ᵗ = 30                       (subtract 20)
0.9ᵗ = 3/7                           (divide by 70)
t × log 0.9 = log(3/7)               (take logs)
t = log(3/7) / log 0.9
  = (−0.3680) / (−0.0458)            (both logs are negative: a negative ÷ negative is positive)
  ≈ 8.0 minutes
```

**Answer:** about **8 minutes**. Check: T(8) = 20 + 70 × 0.9⁸ = 20 + 70 × 0.4305 ≈ 50.1 °C ✓.

**What the function says:** it's an exponential decay, but not down to 0. The "20 +" means the tea cools towards the **room temperature**, 20 °C, and gets closer and closer to it, but never quite reaches it. The line T = 20 is an **asymptote**.

---

## Maths lab: Two `while` loops

### Part A: Doubling dahi (Thonny)

Type this, save it as `dahi.py`, and run it:

```python
# dahi.py
# How many half-hours until a million bacteria become a million million?

bacteria = 1000000          # 10 to the power 6
half_hours = 0

while bacteria < 1000000000000:     # 10 to the power 12
    bacteria = bacteria * 2
    half_hours = half_hours + 1

print(f"Half-hours needed: {half_hours}")
print(f"That's {half_hours / 2} hours.")
print(f"Bacteria at the end: {bacteria}")
```

You should get **20 half-hours = 10.0 hours**. That's the **whole-number** version of worked problem 5 (19.93 doublings, rounded up to 20). The loop counts the doublings one by one; the logarithm jumps straight to the answer.

**Your turn:** change the program so it asks for the number of bacteria at the start (use `int(input(...))`). How long does it take if the spoon has only 1000 bacteria? Only 1?

### Part B: A year of daylight (Thonny + squared paper)

Python's `math` toolbox has `sin` and `pi` (you met `import math` in Day 1). Type this, save it as `daylight.py`, and run it:

```python
# daylight.py
# Hours of daylight in Buner, from the model in worked problem 4.

import math

day = 1
while day <= 365:
    hours = 12.15 + 2.25 * math.sin(2 * math.pi * (day - 80) / 365)
    print(f"Day {day:>3}: {hours:.1f} hours")
    day = day + 30
```

It prints the daylight every 30 days through the year. Then:

1. On squared paper, plot the 13 points: day across (1 square = 30 days), hours up (from 9 to 15, 1 square = 0.5 hours). Join them with a smooth curve. You should see one complete wave.
2. Mark the longest day and the shortest day.
3. Where is the curve **steepest**? (That's when the days are changing length fastest: around March and September. Ask an older person if they notice the evenings getting longer quickly in March.)
4. Where is it **flat**? (At the top and the bottom: June and December, when the day length hardly changes for a few weeks. Remember Week 4's lab: **at the top of a curve, the gradient is zero**.)

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `dahi.py` runs and gives 20 half-hours; changed to ask for the starting number | 3 |
| Tried 1000 and 1 bacteria, and wrote the times | 1 |
| `daylight.py` runs and prints 13 values | 2 |
| Graph drawn with a smooth wave, longest and shortest days marked | 2 |
| Steepest and flattest parts found and explained | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Tried all six problems myself before reading the working.
- [ ] Drew a triangle for every trigonometry problem, and remembered eye height in problem 1.
- [ ] Checked my calculator was in degree mode for problems 1 to 3, and radian mode (or Python) for problem 4.
- [ ] Wrote and ran `dahi.py` and `daylight.py`.
- [ ] Drew the year of daylight, and found its steepest and flattest parts.
- [ ] Gave myself a lab mark out of 10.

## Skill tip

**Check one method with another.** In problem 3, trigonometry gave 30 m up and 50 m across, and Sana's measurements from Week 3 gave the same. In problem 5, logarithms gave 19.93 doublings and the `while` loop gave 20. When two different methods agree, you can trust the answer. Whenever you can, check a calculation a second, different way.

## Study tip

**Notice cycles.** This week, notice things that go round and round: the time the sun sets each evening, the phases of the moon, the times of prayer through the year, the tide of people at Ustad Gul's in the morning and evening. Each one is a periodic function. Ask: what's its period? What's its amplitude?

---

## Connections: how today links to everything else

- **Days 1 and 2:** trigonometry, exponentials and logs. **Week 3:** the path's measurements. **Week 4:** transformations of graphs (the daylight model).
- **Programming Week 5:** `while` loops (both labs).
- **Week 6:** the tea cools towards 20 °C but never reaches it. "Gets closer and closer to" is a **limit**.
- **Week 7:** the gradient of the daylight curve: how fast the days are changing length. That's a derivative.

## End of Calculus, Chapter 23

That evening, Zarak copied the numbers from `daylight.py` into his notebook, the way he had printed them in the lab. Then he went out into the courtyard to find Baba.

"Baba. When do the evenings get longer fastest?"

Baba was mending a halter in the last of the light. He didn't look up. "After the Nauroz. In the spring. Every evening you come home and the light is later than the evening before. You can feel it." He pulled the knot tight. "And in autumn, the same, but it runs away from you. Then in the middle of winter, it stops. Nothing changes for weeks. The darkest time."

Zarak looked at his graph. The steepest parts: March and September. The flat bottom: December, right now.

"That's what the curve says," he said. "Exactly that."

Baba held up the halter to the last of the light, checking the knot. "Then the curve has been watching the sky as long as I have," he said.

Zarak looked at the sky. The sun had already gone behind the mountain, and it was only a quarter to five. *Day 339*, he thought. *Nine point nine seven hours.* And in a few weeks, the curve would turn, and start, slowly, to climb.

---

## A word for you before you sleep

Today, sin described the seasons, tan measured a tree, and logarithms timed Bibi's dahi. Notice how often the problem was really about **change**: how fast the daylight is changing, when the tea gets cool enough, how quickly the bacteria multiply. All week, the question has been getting closer: not just "how much?", but "how fast?". Next week, we start to answer it properly, with limits.

---

## Notes (hard words explained)

- **[N1] Angle of elevation:** the angle you look **up** from the flat to see something above you.
- **[N2] Equinox:** one of two days a year (around 21 March and 23 September) when day and night are about equal everywhere on Earth.
- **Nauroz:** the spring festival around 21 March, celebrated in parts of Pakistan and nearby countries.
- **Halter:** a rope or strap put round an animal's head, used to lead it.
