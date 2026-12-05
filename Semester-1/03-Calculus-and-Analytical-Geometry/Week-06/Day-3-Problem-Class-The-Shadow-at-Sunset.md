# Calculus Week 6, Day 3: Problem Class: The Shadow at Sunset

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** finding limits exactly: substitution, factor and cancel, rationalising, limits at infinity, sin x / x → 1, and ε–δ.
- **Today:** five problems from Zarak's world, each with a limit inside: the shadow at sunset, the tea, Shahzeb's bouncing ball, a falling stone, and the **steepness of a curve at one point**. Then a lab with two `for` loops.
- **Tomorrow:** 20 practice problems on your own.

## Our story: The shadow at sunset (Calculus, Chapter 28)

On Wednesday evening, Zarak sat with Baba on the wall above the walnut tree, and they watched the shadow.

At five o'clock, the tree's shadow was already long: it reached past the path and into Kaka Ghani's wheat. By half past five, it had crossed the wheat, and its top was climbing the far bank. The sun was a hand's width above the mountains.

"It's running," said Baba. "Every evening I watch it. At noon it hardly moves. Now look at it go."

Zarak had his notebook on his knee. Last week, he'd lost two marks on this exact question. Now he knew what to write.

"The shadow is the height over tan of the angle," he said. "15.5 over tan θ. When the sun goes down, θ goes to zero, and tan θ goes to zero, and dividing by something nearly zero gives something enormous. The limit is infinity. The shadow has no end."

"No end?" Baba looked at the shadow, which had now reached the bottom of the far hill. "It looks like it ends there."

"It ends where the ground stops being flat. On flat ground that went on for ever, when the sun is just touching the edge of the world, the shadow would go on for ever too." Zarak frowned. "But it never actually gets there. When θ is exactly zero, the sun has set, and there's no shadow at all."

Baba thought about this for a long time, the way he thought about everything. The sun touched the mountain. The shadow of the walnut tree, and the shadow of the wall, and the shadows of the two of them sitting on it, all stretched out across the valley together, longer and longer, and then they were gone: one shadow, the whole valley, evening.

"So at the end," said Baba, "everything's shadow is the same length."

Zarak opened his mouth to say that wasn't mathematics. Then he closed it again. It was, a bit.

> **Big question for you:** At noon, the tree's shadow hardly moves. At sunset, it races. The sun moves across the sky at the same steady speed all day. So why does the shadow speed change so much? (Today's problems will help you answer this.)

---

## How to work today

1. Read the problem. Draw a picture or a table **before** any algebra.
2. Find where the **limit** is hiding: what is getting close to what?
3. Try the method from Day 2: **substitute first**. Then a table, or algebra.
4. Cover the working, try it yourself, then compare.

---

## Worked problem 1: The shadow at sunset (a limit that blows up)

**Problem:** The walnut tree is 15.5 m tall. When the sun is θ degrees above the ground, the shadow is s(θ) = 15.5 / tan θ metres long. Find the shadow for θ = 30°, 10°, 1° and 0.1°, and find lim θ→0⁺ s(θ).

```
                                   • top of tree
                                   |
                                   |  15.5 m
             θ                     |
  sun's ray •----------------------+
             <-------- s ---------->
                 (the shadow)
```

tan θ = opposite/adjacent = 15.5/s, so **s = 15.5/tan θ**. (Week 5.)

| θ | 30° | 10° | 1° | 0.1° |
|---|---|---|---|---|
| tan θ | 0.5774 | 0.1763 | 0.01746 | 0.001745 |
| s = 15.5/tan θ | 26.8 m | 87.9 m | 888 m | 8881 m |

**Substitute first:** θ = 0 gives 15.5/tan 0 = 15.5/0: a number over 0. It **blows up**.

```
lim   15.5 / tan θ  =  ∞
θ→0⁺
```

**Answer:** as the sun sinks towards the horizon, the shadow grows **without end**. At 1°, nearly a kilometre. At 0.1°, nearly 9 km, longer than the whole valley.

**Why only from the right (0⁺)?** θ is the sun's height above the ground. Negative θ means the sun is below the horizon: no shadow at all. So only the one-sided limit makes sense.

**Answering the Big question:** going from 30° to 20° (10 degrees) adds about 16 m to the shadow. Going from 2° to 1° (just 1 degree) adds about 444 m. Near 0, tan θ is tiny, and dividing by a tiny number that is getting tinier makes the answer **change very fast**. The sun moves steadily; the shadow does not.

---

## Worked problem 2: When is the tea "basically" 20 °C? (a limit at infinity, with ε)

**Problem:** Ustad Gul's tea: T(t) = 20 + 70 × (0.9)ᵗ, t in minutes. (a) Find lim t→∞ T(t). (b) How long until the tea is within 1 °C of its limit? (c) Within 0.1 °C?

**(a)** As t → ∞, (0.9)ᵗ → 0. So T(t) → 20 + 70 × 0 = **20 °C**.

**(b)** "Within 1 °C of 20" means |T(t) − 20| < 1. This is Day 2's **ε**, with ε = 1.

```
|T(t) − 20| = 70 × (0.9)ᵗ             (always positive, so no | | needed)

70 × (0.9)ᵗ < 1
     (0.9)ᵗ < 1/70                   (divide by 70)
 t × log 0.9 < log(1/70)              (take logs of both sides: Week 5)
         t   > log(1/70) / log 0.9   (log 0.9 is NEGATIVE, so the < flips to >: Week 2!)
         t   > 40.3
```

Check: t = 40 gives 70 × 0.9⁴⁰ = 1.03 (not quite); t = 41 gives 0.93 (yes). **After 41 minutes**, the tea is within 1 °C of room temperature.

**(c)** Same method with ε = 0.1: 70 × (0.9)ᵗ < 0.1 gives t > 62.2. **After 63 minutes.**

**What this shows:** a limit at infinity has its own "old man's scale". **For every ε** (how close to 20 °C you want), **there is a time** after which the tea stays that close. A smaller ε needs a longer wait, but there is **always** a time that works. That's exactly what lim t→∞ T(t) = 20 means.

---

## Worked problem 3: Shahzeb's bouncing ball (infinitely many bounces, finite distance)

**Problem:** Shahzeb drops a rubber ball from 2 m onto the stone floor of the courtyard. Each bounce goes up **half** as high as the one before. It bounces for ever (in theory). How far does it travel in total?

```
2 m  •
     |        1 m
     |       •
     |      / \       0.5 m
     |     /   \     •        0.25
     |    /     \   / \      •
     |   /       \ /   \    / \   ...
  ---+--+---------+-----+--+---+----- floor
```

Down 2 m. Then for each bounce: **up** and **down** the same height: 1 m up, 1 m down, then 0.5 up, 0.5 down, and so on.

```
Total = 2 + 2 × (1 + 1/2 + 1/4 + 1/8 + ...)
```

The bracket is Zeno! On Day 1, 1/2 + 1/4 + 1/8 + ... = 1. So 1 + 1/2 + 1/4 + ... = 1 + 1 = 2.

```
Total = 2 + 2 × 2 = 6 m
```

**Answer:** the ball travels **6 m** in total, even though it bounces infinitely many times.

Check with the first few bounces:

| After | Distance so far |
|---|---|
| the drop | 2 |
| bounce 1 (1 up, 1 down) | 4 |
| bounce 2 (0.5 + 0.5) | 5 |
| bounce 3 (0.25 + 0.25) | 5.5 |
| bounce 4 | 5.75 |
| bounce 5 | 5.875 |

The gap to 6 halves each time: 2, 1, 0.5, 0.25, 0.125. It heads for **6**.

> 💭 **Pause and think:** A real ball stops bouncing after a few seconds. So does the infinite model lie? Or is it telling the truth in a different way: that all those tiny bounces at the end add up to almost nothing? A model is a story about the world, not the world itself. When is it good enough?

---

## Worked problem 4: How fast is the stone falling? (average speed → speed at one moment)

**Problem:** From the cliff above the Barandu river, about 30 m high, Shahzeb drops a stone. After t seconds, it has fallen about **s(t) = 5t²** metres. How fast is it going at exactly **t = 2 seconds**?

You know how to find an **average** speed: distance ÷ time. But "at exactly 2 seconds" is one moment: zero time, zero distance, 0/0. So we use a **limit**.

**Step 1: the average speed from t = 2 to a little later, t = 2 + h.**

```
distance fallen in that time = s(2 + h) − s(2)
                             = 5(2 + h)² − 5(2)²
                             = 5(4 + 4h + h²) − 20
                             = 20 + 20h + 5h² − 20
                             = 20h + 5h²

average speed = distance/time = (20h + 5h²)/h = 20 + 5h        (h ≠ 0)
```

**Step 2: a table (smaller and smaller h).**

| h (seconds) | 1 | 0.1 | 0.01 | 0.001 |
|---|---|---|---|---|
| average speed = 20 + 5h (m/s) | 25 | 20.5 | 20.05 | 20.005 |

**Step 3: the limit.**

```
lim (20 + 5h) = 20
h→0
```

**Answer:** at exactly t = 2 s, the stone is falling at **20 m/s** (72 km/h: as fast as the bus on the main road).

This is called the **instantaneous speed** [N1]: the limit of average speeds over shorter and shorter times. It's what a speedometer shows.

---

## Worked problem 5: How steep is y = x² at x = 3? (the gradient at one point)

**Problem:** This is Madam Shazia's question from the very first day: "How steep is the path **at one exact point**?" Find the steepness of the curve y = x² at the point (3, 9).

**The problem:** gradient needs **two** points: (y₂ − y₁)/(x₂ − x₁) (Week 3). At one point, there's only one. 0/0 again.

**The idea:** take a second point **near** (3, 9): the point (3 + h, (3 + h)²). Draw the straight line through both. This line is called a **chord** [N2]. Find its gradient. Then slide the second point closer and closer.

```
   y
   |                          /
16 +                     • (4, 16)
   |                   / /
   |                 /  /        chord for h = 1: gradient 7
   |               /   /
   |             /    /
 9 +-----------•     /           tangent at (3, 9): gradient 6
   |         / (3,9)
   |       /
   |     /    the chords get closer and closer to the tangent
   +----+----+----+----+---- x
             3    4
```

**Gradient of the chord:**

```
   (3 + h)² − 3²      9 + 6h + h² − 9      6h + h²
  ---------------  =  ---------------  =  --------  =  6 + h        (h ≠ 0)
   (3 + h) − 3              h                h
```

This is worked example 3 from Day 2!

| h | 1 | 0.1 | 0.01 | 0.001 | −0.001 | −0.1 |
|---|---|---|---|---|---|---|
| chord gradient 6 + h | 7 | 6.1 | 6.01 | 6.001 | 5.999 | 5.9 |

```
lim (6 + h) = 6
h→0
```

**Answer:** the steepness of y = x² at x = 3 is **6**. The straight line that touches the curve at (3, 9) with gradient 6 is called the **tangent** [N3].

**Compare problems 4 and 5.** They are the **same calculation**: (f(a + h) − f(a))/h, then h → 0. In problem 4 it gave a speed; in problem 5, a steepness. Next week, this limit gets its own name: the **derivative**. It is the main tool of calculus, and you've just used it twice.

---

## Maths lab: Two `for` loops

### Part A: Chords closing in (Thonny)

```python
# chords.py
# The gradient of the chord on y = x * x, from x = a to x = a + h,
# for smaller and smaller h.

a = float(input("Find the steepness of y = x² at x = "))
for k in range(0, 7):
    h = 1 / 10 ** k
    gradient = ((a + h) ** 2 - a ** 2) / h
    print(f"h = {h:.6f}   chord gradient = {gradient:.6f}")
```

**Run it** with a = 3. You should see 7, 6.1, 6.01, ... closing in on 6. The last line says 6.000001: that's just 6 + h, with h = 0.000001. (If you print more decimal places, you may also see tiny errors, because the computer's decimals are not perfect when h is very small.)

**Then try** a = 1, 2, 4, 5 and −2. Fill in this table in your notebook:

| a | 1 | 2 | 3 | 4 | 5 | −2 |
|---|---|---|---|---|---|---|
| steepness of y = x² at a | | | 6 | | | |

**Look for the pattern.** What is the steepness at x = a, in terms of a? (Next week, you'll prove it.)

### Part B: The shadow table (Thonny)

```python
# shadow.py
# The walnut tree's shadow as the sun sinks.
import math

height = 15.5
for angle in [60, 45, 30, 20, 10, 5, 2, 1, 0.5, 0.1]:
    shadow = height / math.tan(math.radians(angle))
    print(f"Sun at {angle}°: shadow {shadow:.1f} m")
```

`math.radians(angle)` changes degrees into radians, because `math.tan` works in radians (Week 5).

**What you should see:**

```
Sun at 60°: shadow 8.9 m
Sun at 45°: shadow 15.5 m
Sun at 30°: shadow 26.8 m
Sun at 20°: shadow 42.6 m
Sun at 10°: shadow 87.9 m
Sun at 5°: shadow 177.2 m
Sun at 2°: shadow 443.9 m
Sun at 1°: shadow 888.0 m
Sun at 0.5°: shadow 1776.1 m
Sun at 0.1°: shadow 8880.8 m
```

**Answer in your notebook:**

1. At what angle is the shadow exactly as long as the tree is tall? Why? (Think: tan 45°.)
2. What happens to the shadow each time the angle **halves** (from 2° to 1° to 0.5°)? Why? (Hint: for small angles, tan θ ≈ θ in radians: Day 2's famous limit.)

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `chords.py` runs and closes in on 6 for a = 3 | 2 |
| Table filled for six values of a | 2 |
| Pattern found for the steepness of y = x² at a | 2 |
| `shadow.py` runs and prints 10 lines | 2 |
| Questions 1 and 2 answered with reasons | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Drew a picture or table before every worked problem.
- [ ] Did problems 1 to 5 with the working covered, then compared.
- [ ] Understood why problems 4 and 5 are the same calculation.
- [ ] Ran `chords.py` for six values of a, and found the pattern.
- [ ] Ran `shadow.py`, and answered both questions.
- [ ] Lab self-marked out of 10.

## Skill tip

**Find the limit hiding in the question.** Words like "at exactly", "in the long run", "eventually", "as ... gets smaller", "for ever" and "at sunset" all mean a limit is coming. Underline them. Then ask: what is getting close to what? Write it as "lim ... → ..." before you do anything else.

## Study tip

**Do the table first, the algebra second.** A table of numbers tells you what the answer **should** be. Then the algebra tells you **why**. If the two disagree, one of them is wrong, and you've caught a mistake before the examiner did. Good students check; great students check in two different ways.

---

## Connections: how today links to everything else

- **Week 2:** inequalities flip when you multiply by a negative (problem 2).
- **Week 3:** gradient between two points (problem 5). **Week 5:** tan and the shadow; the tea; logs.
- **Day 1:** Zeno's sum (problem 3). **Day 2:** 0/0 and factorising (problems 4, 5).
- **Programming Week 6:** `for` loops over a list and over `range`.
- **Week 7:** problems 4 and 5 become the **derivative**: the speed of anything, the steepness of anything.
- **Physics:** the falling stone is Galileo's law: speed grows by about 10 m/s every second.

## End of Calculus, Chapter 28

The next morning, Zarak showed Madam Shazia his shadow table.

She read it all the way down, nodding. "Good. Now, you said: the shadow's speed changes even though the sun's speed doesn't. Can you tell me **how fast** the shadow is moving at, say, ten degrees?"

Zarak thought. "Not yet. I could find how far it moves between ten and nine degrees, and divide by the time. That's an average." He stopped. "And then make the gap smaller and smaller."

"And then?"

"And then it's a limit. Like the falling stone." He looked up. "It's the same thing every time, isn't it? The speed of the stone. The steepness of the curve. The speed of the shadow. They're all the same limit."

Madam Shazia didn't say yes. She just smiled, and wrote a word at the top of the board for next week, and covered it with her hand before anyone could read it.

Imran, in the second row, leaned across. "What did she write?"

"I don't know," said Zarak. But he thought he could guess.

---

## A word for you before you sleep

Look at what you did today. You found the length of a shadow that has no end, the moment a cup of tea is "basically" cold, the total distance of a ball that never stops bouncing, the speed of a stone at a single instant, and the steepness of a curve at a single point. Five questions that sound impossible, each answered with one idea: **closer and closer**. The last two are the doorway to the rest of calculus. Next week, you walk through it.

---

## Notes (hard words explained)

- **[N1] Instantaneous speed:** the speed at one exact moment, not averaged over a time. Found as a limit of average speeds over shorter and shorter times.
- **[N2] Chord:** a straight line joining two points on a curve.
- **[N3] Tangent (line):** a straight line that **touches** a curve at one point, with the same steepness as the curve there. (A different meaning from tan θ, though the word comes from the same Latin word, "touching".)
- **Horizon:** the line where the land (or sea) seems to meet the sky.
- **Galileo:** an Italian scientist (1564–1642) who first measured how things fall.
