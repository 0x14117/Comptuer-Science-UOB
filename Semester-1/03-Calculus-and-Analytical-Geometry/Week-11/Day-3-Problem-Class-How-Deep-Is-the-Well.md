# Calculus Week 11, Day 3: Problem Class: How Deep Is the Well?

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a calculator (radian mode), Thonny, a pebble and a watch (for the homework)

---

## Yesterday, today, tomorrow

- **Yesterday:** curve sketching (concave up and down, points of inflection) and Newton's method.
- **Today:** six real problems that use everything from this week and last: the well, the ladder, Laila's shadow under the lamp, Uncle's water tank, Kaka Ghani's pipe, and the ewe's medicine curve. Then a lab that hunts the well's depth and searches for the cheapest pipe.
- **Tomorrow:** 20 practice problems on your own.

## Our story: Sana's shortcut (Calculus, Chapter 53)

On Tuesday, Zarak brought the well to school.

Not the well itself, of course. The equation. He'd written it on a clean page, with a drawing: the pebble falling, the sound coming back up, and the total time, 2 seconds.

"Fall time: d = 5t², so t = √(d/5)," he explained to Sana and Imran at lunch. "Sound time: d ÷ 340. Add them, and you get 2. But it has a √d and a d, mixed together. You can't get d on its own. So I hunted it with Newton."

He showed them. Start at 20 m. Then 18.89. Then 18.9035. "Eighteen point nine metres. Baba's rope is nineteen. It fits."

Imran was impressed. Sana was staring at the equation, with her head on one side.

"√d and d," she said slowly. "If you call √d something else, like u, then d is u²." She wrote it. "u/√5 + u²/340 = 2. That's a quadratic. There **is** a formula."

Zarak looked at it. She was right. The equation had been a quadratic all along, in disguise.

They did it with the formula. u = 4.3478. d = u² = 18.903. The same answer, exactly.

"So I didn't need Newton," said Zarak, a little sadly.

"You didn't need him **this** time," said Sana. "Next time, the equation won't be so kind." She grinned. "And anyway, you found it first."

> **Big question for you:** Zarak found the answer by a powerful method. Sana found it by looking at the problem in a new way. Both were right. Is it better to have powerful tools, or to be good at seeing problems differently? Can you think of a time when looking at something from a different side made it easy?

---

## How to work today

1. **Draw a picture** for every problem. Label what's fixed with numbers, and what changes with letters.
2. **Related rates** **[N1]** (things changing in time): write an equation linking the letters, then **differentiate with respect to t**. Every letter that changes gets its own d/dt. Put the numbers in **after** you differentiate.
3. **Optimisation:** the five steps from Day 1. Check the **ends**.
4. Write the **units** of every answer, and say what it **means**.

---

## Worked problem 1: How deep is the well? (Newton, and a hidden quadratic)

**Problem:** A pebble is dropped into a well. The splash is heard 2 seconds later. The pebble falls d = 5t² metres in t seconds, and sound travels at 340 m/s. How deep is the well?

**Step 1. The equation.** Fall time + sound time = 2:

```
√(d/5) + d/340 = 2
```

**Method A: Newton.** Let f(d) = √(d/5) + d/340 − 2. Write √(d/5) as (d/5)^(1/2), and use the chain rule:

```
f'(d) = ½(d/5)^(−1/2) × (1/5) + 1/340
      = 1/(2√(5d)) + 1/340
```

Start at d₀ = 20 (the answer if sound were instant: 5 × 2² = 20).

| d | f(d) | f'(d) | d − f(d)/f'(d) |
|---|---|---|---|
| 20 | 0.058824 | 0.052941 | 18.888889 |
| 18.888889 | −0.000794 | 0.054391 | 18.903484 |
| 18.903484 | −0.0000001 | 0.054371 | 18.903486 |

**Method B: Sana's shortcut.** Let u = √d, so d = u²:

```
u/√5 + u²/340 = 2
u²/340 + 0.447214u − 2 = 0
Multiply by 340:  u² + 152.053u − 680 = 0
u = [−152.053 + √(152.053² + 4 × 680)] / 2
  = [−152.053 + √(23120.1 + 2720)] / 2
  = [−152.053 + 160.748] / 2
  = 4.3478
d = u² = 18.90 m
```

(We take the + in the formula, because u = √d can't be negative.)

**Answer:** the well is about **18.9 m** deep. If you forget the sound, you get 20 m: more than a metre too deep. The sound takes 18.9 ÷ 340 ≈ 0.056 s to climb back up.

---

## Worked problem 2: Mamu's ladder, near the bottom (related rates)

**Problem:** From Week 10: Mamu's 5 m ladder slides, the bottom moving away from the wall at 0.3 m/s. With x the bottom's distance from the wall and y the top's height, x² + y² = 25. How fast is the top falling when it is **1 m** from the ground?

**Step 1.** Differentiate x² + y² = 25 with respect to t:

```
2x (dx/dt) + 2y (dy/dt) = 0
dy/dt = −x (dx/dt) / y
```

**Step 2.** When y = 1: x = √(25 − 1) = √24 ≈ 4.899.

```
dy/dt = −4.899 × 0.3 / 1 = −1.47 m/s
```

**Answer:** the top is falling at about **1.47 m/s**: nearly five times as fast as the bottom slides. In Week 10 it was 0.225 m/s at y = 4, and 0.4 m/s at y = 3. As y → 0, dy/dt → ∞ (dividing by a tiny y). Like the shadow at sunset, the last moment is the fastest. That's why a slipping ladder is so dangerous at the end.

---

## Worked problem 3: Laila's shadow under the lamp (similar triangles)

**Problem:** Ustad Gul's shop has a lamp on a pole, 4.8 m high. Laila (1.2 m tall) walks straight away from the pole at 1 m/s. How fast is her shadow getting longer? How fast is the tip of her shadow moving?

**Step 1. Draw.** Let x be Laila's distance from the pole, and s the length of her shadow.

```
  lamp ●
       |\
       | \
  4.8  |  \
       |   \  Laila
       |    \  |
       |     \ | 1.2
       |______\|_______\
          x        s     tip
```

**Step 2. Similar triangles.** **[N2]** The big triangle (lamp, pole foot, tip) and the small one (Laila's head, her feet, tip) have the same shape:

```
s / 1.2 = (x + s) / 4.8
4.8s = 1.2x + 1.2s
3.6s = 1.2x
s = x/3
```

**Step 3. Differentiate with respect to t:**

```
ds/dt = (1/3)(dx/dt) = (1/3)(1) = 0.333 m/s
```

The tip is at distance x + s from the pole:

```
d(x + s)/dt = 1 + 1/3 = 1.333 m/s
```

**Answer:** her shadow grows at **⅓ m/s**, and its tip runs ahead at **1⅓ m/s**, faster than she walks. Notice: neither answer depends on x. Near the lamp or far away, the shadow grows at the same speed. (Very different from the sunset!)

> 💭 **Pause and think:** At sunset, the shadow's speed blew up. Under a lamp, it's steady. What's the difference? (At sunset, the sun's **angle** changes. Under the lamp, the lamp stays still, and only Laila moves.)

---

## Worked problem 4: Uncle's water tank (related rates with a cone)

**Problem:** On Uncle's roof is a water tank shaped like an upside-down cone **[N3]**: 2 m deep, 1 m radius at the top. Water is pumped in at 0.1 m³ per minute. How fast is the water level rising when the water is 1 m deep?

**Step 1. Draw.** Let h be the depth of water and r the radius of the water's surface. By similar triangles, r/h = 1/2, so r = h/2.

**Step 2. Volume of a cone:** V = ⅓πr²h. Put r = h/2:

```
V = ⅓π(h/2)²h = ⅓π × h²/4 × h = πh³/12
```

**Step 3. Differentiate with respect to t** (chain rule: V depends on h, h depends on t):

```
dV/dt = (3πh²/12)(dh/dt) = (πh²/4)(dh/dt)
```

**Step 4. Put in the numbers:** dV/dt = 0.1, h = 1:

```
0.1 = (π × 1/4)(dh/dt)
dh/dt = 0.4/π ≈ 0.127 m/min
```

**Answer:** the water is rising at about **12.7 cm per minute**. As the tank fills, the surface gets wider, so the level rises more and more **slowly**, even though the pump is steady.

---

## Worked problem 5: Kaka Ghani's pipe (optimisation, with the ends)

**Problem:** Kaka Ghani wants a water pipe from the end of the village pipe, at A on the road, to his field at P. P is 100 m from the road, and the point N on the road nearest to P is 300 m from A. Pipe along the road costs Rs 300 per metre (easy digging). Pipe across the field costs Rs 500 per metre (rocks). He'll lay pipe along the road to a point Q, then straight across to P. Where should Q be?

**Step 1. Draw.** Let x = QN, the distance of Q **before** N.

```
  A ─────────────── Q ──── x ──── N    road
                      \           |
                        \         | 100
                          \       |
                            \     |
                              \   |
                                  P  field
```

**Step 2.** Road pipe: 300 − x metres. Field pipe: √(x² + 100²) metres (Pythagoras).

```
C(x) = 300(300 − x) + 500√(x² + 10000)
```

**Step 3. Domain:** 0 ≤ x ≤ 300.

**Step 4.** Differentiate (chain rule on the square root):

```
C'(x) = −300 + 500 × ½(x² + 10000)^(−1/2) × 2x
      = −300 + 500x/√(x² + 10000)
C'(x) = 0:
500x = 300√(x² + 10000)
5x = 3√(x² + 10000)
25x² = 9(x² + 10000)        (squaring both sides)
16x² = 90000
x² = 5625
x = 75 m                     (x ≥ 0)
```

**Step 5. Check, with the ends:**

```
C(0)   = 300 × 300 + 500 × 100     = 90000 + 50000  = Rs 140,000
C(75)  = 300 × 225 + 500 × 125     = 67500 + 62500  = Rs 130,000
C(300) = 0 + 500 × √100000         ≈ Rs 158,114
```

**Answer:** turn off the road **75 m before N** (225 m from A). The cost is **Rs 130,000**: Rs 10,000 less than going all the way along the road, and Rs 28,000 less than going straight across.

(Squaring both sides can make false answers. Always check: 5 × 75 = 375, and 3√(5625 + 10000) = 3 × 125 = 375 ✓.)

---

## Worked problem 6: The ewe's medicine, sketched

**Problem:** From Week 9: the medicine in the ewe's blood is C(t) = 20t/(t² + 4) mg/L, t in hours. You found the peak: 5 mg/L at 2 hours. Now sketch the curve, and find when the medicine is **leaving fastest**.

**Step 1.** C(0) = 0. C > 0 for t > 0.

**Step 2.** Quotient rule, u = 20t, v = t² + 4:

```
C'(t) = [20(t² + 4) − 20t × 2t] / (t² + 4)²
      = (80 − 20t²) / (t² + 4)²
      = 20(4 − t²) / (t² + 4)²
= 0 at t = 2 (t ≥ 0).  C(2) = 40/8 = 5.
+ before, − after: maximum at (2, 5).
```

**Step 3.** Quotient rule again (with the chain rule on the bottom) gives, after simplifying:

```
C''(t) = 40t(t² − 12) / (t² + 4)³
= 0 at t = 0 and t = √12 ≈ 3.46
C(3.46) = 20 × 3.46 / 16 ≈ 4.33
C'(3.46) = 20(4 − 12) / 16² = −160/256 = −0.625
```

For 0 < t < 3.46, C'' < 0 (∩). For t > 3.46, C'' > 0 (∪). So there's an inflection at **(3.46, 4.33)**.

**Step 4.** As t → ∞, C ≈ 20t/t² = 20/t → 0.

**Step 5.**

```
 C
 5|        ● (2, 5)  peak
  |      /   \
4 |     /      ● (3.46, 4.33)  falling fastest
  |    /         \
3 |   /            \
  |  /               \___
2 | /                     \____
  |/                            ‾‾‾‾‾‾‾‾‾
  ●-----+-----+-----+-----+-----+-----+--- t (hours)
  0     1     2     3     4     5     6
```

**Answer:** the medicine peaks at 5 mg/L after 2 hours. It **leaves fastest** at about **3.5 hours**, at 0.625 mg/L per hour. After that, it leaves more and more slowly. (Ask the vet: maybe that's a good time to think about the next dose.)

---

## Maths lab: The well and the pipe

### Part 1: How deep is any well?

Type this program and save it as `well.py`:

```python
# well.py
# How deep is the well? Fall time + sound time = total time.
import math

SOUND = 340    # speed of sound, m/s

def total_time(d):
    return math.sqrt(d / 5) + d / SOUND

def f(d, t):
    return total_time(d) - t

def df(d):
    return 1 / (2 * math.sqrt(5 * d)) + 1 / SOUND

def depth(t):
    d = 5 * t ** 2          # first guess: forget the sound
    while abs(f(d, t)) > 0.000001:
        d = d - f(d, t) / df(d)
    return d

times = [1, 2, 3, 4]
for t in times:
    print("Splash after", t, "s:  depth", round(depth(t), 2), "m",
          "  (without sound:", 5 * t ** 2, "m)")
```

**What you should see:**

```
Splash after 1 s:  depth 4.86 m   (without sound: 5 m)
Splash after 2 s:  depth 18.9 m   (without sound: 20 m)
Splash after 3 s:  depth 41.42 m   (without sound: 45 m)
Splash after 4 s:  depth 71.78 m   (without sound: 80 m)
```

(`SOUND` is in capitals because it's a **constant** **[N4]**: a value that never changes in the program. That's a Python habit, not a rule.)

### Part 2: The cheapest pipe, by searching

Save this as `pipe.py`:

```python
# pipe.py
# Kaka Ghani's pipe: search for the cheapest place to turn off the road.
import math

def cost(x):
    road = 300 * (300 - x)                     # Rs 300 per metre along the road
    field = 500 * math.sqrt(x ** 2 + 100 ** 2)  # Rs 500 per metre across the field
    return road + field

best_x = 0
for x in range(0, 301):         # every whole metre from 0 to 300
    if cost(x) < cost(best_x):
        best_x = x

print("Cheapest turn:", best_x, "m before the field")
print("Cost: Rs", round(cost(best_x)))
print("All along the road first: Rs", round(cost(0)))
print("Straight across the field: Rs", round(cost(300)))
```

**What you should see:**

```
Cheapest turn: 75 m before the field
Cost: Rs 130000
All along the road first: Rs 140000
Straight across the field: Rs 158114
```

**Answer in your notebook:**

1. The deeper the well, the bigger the error if you forget the sound. Why? (Look at the times: which part grows faster?)
2. In `pipe.py`, change the field price from 500 to 400. Where is the cheapest turn now? Check it with calculus: 4x = 3√(x² + 10000).
3. Now change the field price to 300 (the same as the road). What does the search say? Why does that make sense? (Hint: the shortest way.)

### Homework (outside): your own well

If you have a well (or a deep dry hole, or a high bridge over water, with an adult), drop a pebble and time the splash with a phone's stopwatch, three times. Take the average. Put it into `well.py`. Never lean over the edge.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `well.py` runs and prints the table | 2 |
| `pipe.py` runs and prints the result | 2 |
| Question 1 answered with a reason | 2 |
| Question 2: price 400 tried, and checked with calculus | 2 |
| Question 3: price 300 tried, and explained | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Solved the well both ways: Newton, and Sana's u = √d.
- [ ] Found the ladder's speed at y = 1, and understood why it blows up.
- [ ] Used similar triangles for Laila's shadow.
- [ ] Used the cone's volume and the chain rule for Uncle's tank.
- [ ] Found the cheapest pipe, and checked the ends.
- [ ] Sketched the medicine curve, with its peak and inflection.
- [ ] Ran `well.py` and `pipe.py`, answered the questions, and marked my lab.

## Skill tip

**Differentiate first, then put in the numbers.** In related rates, if you put y = 1 into x² + y² = 25 **before** differentiating, the y becomes a constant, and its rate disappears: you'd get nonsense. Write the general equation, differentiate it with respect to t, and only then substitute the "at this moment" values.

## Study tip

**Try a substitution when you see a pattern.** **[N5]** Sana saw √d and d in the same equation, and called √d "u". Whenever an equation has something and its square (eˣ and e²ˣ, √x and x, sin x and sin²x), try giving it a new name. A scary equation often turns into a quadratic.

---

## Connections: how today links to everything else

- **Week 2:** the quadratic formula (Sana's shortcut). **Week 3:** similar triangles and Pythagoras. **Week 9:** the ewe's medicine and the quotient rule.
- **Week 10:** the chain rule in time (related rates), implicit differentiation (the ladder).
- **Days 1 and 2:** optimisation, curve sketching, Newton's method.
- **Programming Week 11:** searching every metre for the cheapest pipe.
- **Physics:** the speed of sound; falling bodies. **Engineering:** the cheapest route for a pipe or a road is a real job.

## End of Calculus, Chapter 53

That evening, Zarak let Baba's rope down the well, with a stone tied to the end, until it went slack on the water. Then he pulled it up and measured the wet part, and the dry part.

Dry part: 18.9 metres. Almost exactly.

"So the sound **does** take time," said Shahzeb, who had held the torch.

"About a twentieth of a second."

"That's nothing."

"It's a metre," said Zarak. "A twentieth of a second is a metre of rope."

Shahzeb dropped a pebble in, and listened to the plop, very seriously, as if he could hear the twentieth of a second if he tried hard enough.

Zarak wrote two lines in his notebook, under the well:

*Newton: 3 steps.*
*Sana: 1 look.*

Then, after a moment, a third:

*Next time, look first.*

---

## A word for you before you sleep

Six problems, and each one was a real thing: a well, a ladder, a shadow, a tank, a pipe, a medicine. That's what calculus is for. Today you also saw two ways to be good at maths: having strong methods, like Newton, and having good eyes, like Sana. You need both. The methods come from practice. The eyes come from always asking, "is there a simpler way to see this?"

---

## Notes (hard words explained)

- **[N1] Related rates:** problems where two or more quantities change in time, linked by an equation; you find one rate from another.
- **[N2] Similar triangles:** triangles with the same shape (same angles) but different sizes. Their sides are in the same ratio.
- **[N3] Cone:** a shape with a circle at one end and a point at the other, like an ice cream cone. Volume ⅓πr²h.
- **[N4] Constant (in Python):** a value that never changes while the program runs; written in CAPITALS by habit.
- **[N5] Substitution:** replacing part of an expression with a new letter, to make it simpler.
