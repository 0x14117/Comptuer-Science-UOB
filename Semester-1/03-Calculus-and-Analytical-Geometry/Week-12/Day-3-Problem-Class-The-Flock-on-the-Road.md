# Calculus Week 12, Day 3: Problem Class: The Flock on the Road

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, a pencil, a calculator (radian mode), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** integration by substitution: the chain rule backwards, the linear-inside shortcut, and f'/f.
- **Today:** six problems where you know a **rate** and must find an **amount**: the bus braking for the flock, the bus pulling away, Uncle's tank, Bibi's dahi, the tandoor, and Laila's swing. Then a lab that adds up tiny amounts, one step at a time: a first look at next week.
- **Tomorrow:** 20 practice problems on your own.

## Our story: Fifty metres (Calculus, Chapter 58)

On Tuesday morning, Baba was taking the flock across the main road to the river pasture, and Zarak was helping, at the back with a stick.

The bus from Daggar came round the bend.

It was going fast, the way it always did on that stretch. Zarak saw the driver see the sheep. He heard the brakes: a long, rising squeal. The bus shook. The passengers' heads all went forward at once. And it stopped, with its front bumper **[N1]** about ten metres from Old Grey, who looked at it with mild interest and went on crossing.

The driver leaned out of his window. He was a big man with a grey beard, and he didn't look angry. He looked like a man whose heart was going very fast.

"Baba-ji," he called. "Not on the bend. I need fifty metres to stop. Fifty metres! On the bend I can't see you until sixty."

Baba raised a hand, and nodded, and said something polite. The bus went on, more slowly.

But Zarak was doing sums. Fifty metres. Where did the driver get fifty from? He must have learned it, the way Baba knew the steepness of the path: from years of stopping. But could you **work it out**?

You'd need to know how fast the bus was going, and how hard the brakes slowed it. A speed, and a rate of change of speed. And from those, a distance.

A rate, and you want an amount. Going backwards.

> **Big question for you:** The driver knows his stopping distance **[N2]** from experience. Zarak wants to know it from calculation. Which would you trust more? What can experience know that a calculation can't, and what can a calculation know that experience can't?

---

## How to work today

1. Write down **what you're given** (a rate, and a starting value **[N3]**) and **what you want** (an amount).
2. **Integrate** the rate. Don't forget **+ C**.
3. Use the **starting value** to find C.
4. Then answer the question, with **units**, and say what it **means**.
5. **Check** your formula: differentiate it (do you get the rate back?) and put in t = 0 (do you get the start back?).

---

## Worked problem 1: How far to stop? (the bus braking)

**Problem:** The bus is going at 20 m/s (72 km/h). The brakes slow it down at 4 m/s² (its acceleration is −4 m/s²). (a) Find its velocity v(t) after the brakes go on. (b) When does it stop? (c) How far does it travel while stopping?

**(a)** Integrate the acceleration. Start: v(0) = 20.

```
v(t) = ∫ −4 dt = −4t + C
v(0) = 20:  C = 20
v(t) = 20 − 4t
```

**(b)** It stops when v = 0: 20 − 4t = 0, so **t = 5 s**.

**(c)** Integrate the velocity. Start: s(0) = 0 (count from where the brakes go on).

```
s(t) = ∫ (20 − 4t) dt = 20t − 2t² + C
s(0) = 0:  C = 0
s(t) = 20t − 2t²
s(5) = 100 − 50 = 50 m
```

**Answer:** the bus stops after **5 seconds**, in **50 metres**: exactly what the driver said. Calculus agrees with forty years of driving.

**Check:** s'(t) = 20 − 4t = v(t) ✓. s(0) = 0 ✓.

**What if he was going faster?** Try 25 m/s (90 km/h), the same brakes:

```
v(t) = 25 − 4t,  stops at t = 6.25 s
s(t) = 25t − 2t²
s(6.25) = 156.25 − 78.125 = 78.1 m
```

25% faster, but **56%** further to stop. (In general, the stopping distance is v₀²/8 here: the starting speed **squared**. Double the speed, and it takes **four** times as far.) On the bend, where the driver could only see 60 m ahead, 90 km/h would have reached Old Grey.

> 💭 **Pause and think:** This is why speed limits near villages and schools are so much lower. A little more speed means a lot more stopping distance. And this doesn't even count the time before the driver's foot reaches the brake (about 1 second: another 20 m at 20 m/s!).

---

## Worked problem 2: The bus pulls away

**Problem:** From Week 9: starting from rest, the bus's velocity is v(t) = 0.6t + 0.06t² m/s, for the first 10 seconds. How far does it go in those 10 seconds?

```
s(t) = ∫ (0.6t + 0.06t²) dt = 0.3t² + 0.02t³ + C
s(0) = 0:  C = 0
s(10) = 0.3 × 100 + 0.02 × 1000 = 30 + 20 = 50 m
```

**Answer:** **50 m** in 10 seconds. (Its speed at 10 s is v(10) = 6 + 6 = 12 m/s, about 43 km/h. So that's where "the bus from Daggar only gets to forty-three" comes from!)

---

## Worked problem 3: Uncle's tank

**Problem:** Water flows into Uncle's tank at r(t) = 40 − 2t litres per minute. At t = 0, there are 100 litres in the tank. (a) Find V(t). (b) When does the water stop flowing? (c) How much is in the tank then?

**(a)**
```
V(t) = ∫ (40 − 2t) dt = 40t − t² + C
V(0) = 100:  C = 100
V(t) = 40t − t² + 100
```

**(b)** The flow stops when r(t) = 0: 40 − 2t = 0, so **t = 20 minutes**.

**(c)**
```
V(20) = 800 − 400 + 100 = 500 litres
```

**Answer:** after 20 minutes, the flow stops, with **500 litres** in the tank.

Notice: in (b), the **rate** is zero. And V(t) is at its **maximum** there (V' = r = 0: last week's idea!). The tank fills until the flow stops, and then can't get any fuller.

---

## Worked problem 4: Bibi's dahi

**Problem:** The bacteria in Bibi's dahi grow at a rate N'(t) = 150e^(0.3t) per hour. At t = 0, there are 500. (a) Find N(t). (b) How many after 4 hours?

**(a)** Linear inside (0.3t): divide by 0.3.

```
N(t) = ∫ 150e^(0.3t) dt = 150 × e^(0.3t)/0.3 + C = 500e^(0.3t) + C
N(0) = 500:  500 = 500 × 1 + C,  so C = 0
N(t) = 500e^(0.3t)
```

**(b)**
```
N(4) = 500e^1.2 = 500 × 3.3201 ≈ 1660 bacteria
```

**Answer:** about **1660**. And look: N(t) = 500e^(0.3t) is exactly the model from Week 10 (D16). There, you went **forwards** (from N to N'). Today, **backwards** (from N' to N). Both directions agree.

---

## Worked problem 5: Bibi's tandoor, from its cooling rate

**Problem:** From last week's quiz: the tandoor cools at dT/dt = −18e^(−0.1t) °C per minute. At t = 0, it's 200 °C. (a) Find T(t). (b) What is the temperature after 10 minutes? (c) When is it 40 °C, cool enough for Bibi to clean?

**(a)**
```
T(t) = ∫ −18e^(−0.1t) dt = −18 × e^(−0.1t)/(−0.1) + C = 180e^(−0.1t) + C
T(0) = 200:  200 = 180 + C,  so C = 20
T(t) = 20 + 180e^(−0.1t)
```

The C = 20 is the **air temperature**: where the tandoor ends up, when e^(−0.1t) has shrunk to nothing.

**(b)**
```
T(10) = 20 + 180e^(−1) = 20 + 180 × 0.36788 ≈ 86.2 °C
```

**(c)**
```
20 + 180e^(−0.1t) = 40
180e^(−0.1t) = 20
e^(−0.1t) = 1/9
−0.1t = ln(1/9) = −ln 9
t = 10 ln 9 ≈ 22.0 minutes
```

**Answer:** about **22 minutes** after the bread comes out.

---

## Worked problem 6: Laila's swing, backwards (substitution)

**Problem:** The velocity of Laila's swing is v(t) = 0.8π cos(2πt/3) m/s. At t = 0, the seat is in the middle: x(0) = 0. Find x(t).

**Substitution:** u = 2πt/3, du = (2π/3) dt, so dt = (3/(2π)) du.

```
x(t) = ∫ 0.8π cos(2πt/3) dt
     = 0.8π × ∫ cos u × (3/(2π)) du
     = 0.8π × 3/(2π) × sin u + C
     = 1.2 sin(2πt/3) + C
x(0) = 0:  0 = 1.2 sin 0 + C = C,  so C = 0
x(t) = 1.2 sin(2πt/3)
```

**Answer:** x(t) = 1.2 sin(2πt/3) m: the swing goes **1.2 m** each way from the middle. Exactly the Week 10 formula, built backwards from its velocity.

(With the shortcut: ∫ cos(kt) dt = sin(kt)/k, with k = 2π/3. 0.8π ÷ (2π/3) = 0.8π × 3/(2π) = 1.2 ✓)

---

## Maths lab: Adding up tiny amounts

Every problem today, you integrated with a formula. But there's another way, which works even when there's **no** formula (remember ∫ e^(x²) dx): **add up tiny amounts**.

In a tiny time dt, the water flowing in is about **rate × dt**. Add up all those tiny amounts, step by step, and you get the total.

Type this program and save it as `tank_steps.py`:

```python
# tank_steps.py
# Uncle's tank: add up tiny amounts of water, one small step at a time.

def rate(t):
    return 40 - 2 * t           # litres per minute

dt = 0.01                       # a tiny step: 0.01 minutes
volume = 100                    # litres at the start
t = 0
record = {}                     # minute -> litres

while t < 20:
    volume = volume + rate(t) * dt      # water added in this tiny step
    t = round(t + dt, 2)
    if t == int(t):                     # a whole minute: write it down
        record[int(t)] = volume

for minute in [5, 10, 15, 20]:
    exact = 40 * minute - minute ** 2 + 100
    print("Minute", minute, ": steps", round(record[minute], 2),
          "  exact", exact)
```

**What you should see:**

```
Minute 5 : steps 275.05   exact 275
Minute 10 : steps 400.1   exact 400
Minute 15 : steps 475.15   exact 475
Minute 20 : steps 500.2   exact 500
```

The dictionary `record` keeps the volume at each whole minute: the key is the minute, the value is the litres. (`int(t)` cuts off the decimal part, so `t == int(t)` is true only for whole numbers.)

**Answer in your notebook:**

1. The steps are always a little **too big**. Why? (Hint: in each tiny step, the program uses the rate at the **start** of the step. Is the rate going up or down during the step?)
2. Change `dt` to 0.1, and then to 0.001 (and change the `round(t + dt, 2)` to `round(t + dt, 3)`). How do the answers change? What happens as dt → 0?
3. Change the program for Bibi's dahi: rate 150e^(0.3t) (use `math.exp`, and `import math`), start 500, from 0 to 4 hours. Do you get close to 1660?

This is the big idea of next week: an integral is a **sum of tiny pieces**. That's why ∫ is a long S. You've just done one.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `tank_steps.py` runs and prints the table | 3 |
| Question 1 answered with a reason | 2 |
| Question 2: dt = 0.1 and 0.001 tried, and explained | 2 |
| Question 3: dahi version runs and gets close to 1660 | 3 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Found the bus's stopping distance, and saw why speed matters so much.
- [ ] Found how far the bus goes in 10 seconds.
- [ ] Found when Uncle's tank stops filling, and how full it is.
- [ ] Built Bibi's dahi and tandoor models backwards from their rates.
- [ ] Built Laila's swing backwards with substitution.
- [ ] Checked each formula by differentiating it and putting in t = 0.
- [ ] Ran `tank_steps.py`, answered the questions, and marked my lab.

## Skill tip

**The constant has a meaning.** In every problem today, C meant something real: the starting distance, the starting water, the air temperature. Don't just find C: say what it **is**. If your C doesn't make sense (a tank starting with −50 litres), something has gone wrong.

## Study tip

**Go round the circle.** For each model this week, go both ways: from the function to its rate (differentiate), and from the rate back to the function (integrate, with the start). Write them on one page with arrows in both directions. When both ways agree, you really understand the model.

---

## Connections: how today links to everything else

- **Week 5:** the dahi, the tea and the tandoor models. **Week 7:** Imran's stone (velocity and acceleration).
- **Week 9:** the bus from Daggar. **Week 10:** Laila's swing; the dahi forwards. **Week 11:** a maximum where the rate is zero.
- **Days 1 and 2:** integration, + C, substitution.
- **Programming Week 12:** a dictionary as a record of results.
- **Week 13:** the definite integral: adding up tiny pieces, properly.
- **Physics:** stopping distances; Newton's laws. **Road safety:** why speed limits exist.

## End of Calculus, Chapter 58

On Saturday, Zarak walked down to the bend in the road with Baba's tape measure and a piece of chalk.

He stood where the flock crossed, and walked back up the road, round the bend, until he could just see the crossing from the middle of the road. He marked the spot with chalk. Then he measured.

Sixty-one metres.

The driver had said sixty. Zarak had worked out fifty to stop, from 72 km/h, with good brakes. Plus about twenty metres before the driver's foot even reached the brake: seventy. More than sixty-one.

He sat down on the wall at the side of the road and looked at the chalk mark for a long time.

That evening, he showed Baba the numbers. Baba read them, slowly, the way Madam Shazia did, all the way down.

"So it's not safe," said Baba.

"Not on the bend. Not if he's going fast."

Baba nodded. He was quiet for a while. "My father crossed the flock there," he said. "And I've crossed it there for forty years."

"I know."

"Then we'll cross at the straight," said Baba. "Below Kaka Ghani's. It's a longer walk."

He said it simply, the way he said everything. But Zarak knew what it meant: a longer walk, twice a day, every day, for the rest of Baba's life, because of a page of sums.

He felt proud, and a little bit afraid, both at once.

---

## A word for you before you sleep

Today, every rate became an amount: speeds became distances, flows became litres, cooling became temperatures. And one of those amounts changed a real decision: where Baba crosses the road. That's the responsibility **[N4]** that comes with mathematics. Your numbers can keep people, and sheep, safe. So check them, every time.

---

## Notes (hard words explained)

- **[N1] Bumper:** the bar across the front and back of a vehicle.
- **[N2] Stopping distance:** how far a vehicle goes from when the brakes are pressed until it stops.
- **[N3] Initial value:** the value at the start (t = 0), used to find C.
- **[N4] Responsibility:** a duty to do something well, because it matters to other people.
- **Reaction time:** the time between seeing danger and pressing the brake (about 1 second).
