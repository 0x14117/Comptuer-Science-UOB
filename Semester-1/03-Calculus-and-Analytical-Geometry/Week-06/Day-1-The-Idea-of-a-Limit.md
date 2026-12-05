# Calculus Week 6, Day 1: The Idea of a Limit

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Last week:** trigonometry, exponentials and logarithms: the last of the "rebuilding" weeks.
- **Today:** calculus begins. The **limit**: what a function gets **close to** as x gets close to a number. Finding limits from **tables** and **graphs**; **one-sided** limits; limits that **don't exist**; and the answer to Zeno.
- **Tomorrow:** finding limits with **algebra**; limits at **infinity**; the precise definition; and two famous limits.

## Our story: Closer and closer (Calculus, Chapter 26)

On Monday, Madam Shazia wrote one fraction on the board, and nothing else.

```
x² − 4
------
x − 2
```

"Zarak. What is this when x = 2?"

Zarak worked it out. "Two squared minus four is zero. Two minus two is zero. Zero over zero." He stopped. "You can't divide by zero."

"So it has no value at x = 2. The function isn't **defined** there. Now: what about x = 2.1?"

He used Sana's mother's calculator, which Sana had lent him again. "4.41 minus 4 is 0.41. Over 0.1. It's 4.1."

"x = 2.01?"

"4.0401 minus 4... 0.0401 over 0.01. 4.01."

"x = 2.001?"

"4.001."

"And from the other side? 1.99? 1.999?"

"3.99. 3.999."

Madam Shazia drew an arrow on the board, pointing at the number 4 from both sides. "At x = 2, the function doesn't exist. There's a hole. But as x gets **closer and closer** to 2, from either side, the function gets **closer and closer** to 4. We say: **the limit, as x goes to 2, is 4**." She wrote it:

```
lim    x² − 4
x→2   -------  =  4
       x − 2
```

"This is the first idea of calculus," she said. "Not what a function **is** at a point. What it's **heading towards**. Last week, Zarak walked towards the spring by halves. He never got there by halves, but there was no doubt at all about where he was heading." She tapped the 4. "And from Wednesday, we'll use this to answer the question from the first day: how steep is the path, **at one exact point**."

> **Big question for you:** Madam Shazia says calculus cares about where a function is **heading**, not where it **is**. In life, too, we sometimes judge people by where they are now, and sometimes by the direction they're going. Which do you think matters more? Is someone who's improving every week better off than someone who's good but not changing?

---

## Today's goals

1. Explain in words what **lim x→a f(x) = L** means.
2. Estimate a limit from a **table of values**, from both sides.
3. Read limits from a **graph**, including at holes and jumps.
4. Find **one-sided limits**, and use them to decide if a limit exists.
5. Recognise limits that **don't exist**: jumps, blow-ups, and wild wobbles.

---

## Part 1: What a limit means

```
lim f(x) = L
x→a
```

Say it: "the limit of f of x, as x tends to a, is L". It means:

> **As x gets closer and closer to a (but not equal to a), f(x) gets closer and closer to L.**

Three important things:

1. **x never actually equals a.** We only care about x **near** a. What happens **at** a (even if f(a) doesn't exist, or is something different) doesn't matter.
2. x approaches a from **both sides**: from the left (numbers just below a) and from the right (just above).
3. L must be **one** number that f(x) gets as close to as you like, from both sides.

### Worked example 1: a table of values

Estimate lim x→2 (x² − 4)/(x − 2).

| x (from the left) | 1.9 | 1.99 | 1.999 | → 2 ← | 2.001 | 2.01 | 2.1 | x (from the right) |
|---|---|---|---|---|---|---|---|---|
| f(x) | 3.9 | 3.99 | 3.999 | → ? ← | 4.001 | 4.01 | 4.1 | |

From both sides, f(x) heads towards **4**.

```
lim    (x² − 4)/(x − 2) = 4
x→2
```

(Why 4? Tomorrow you'll see: x² − 4 = (x − 2)(x + 2), so for every x except 2, the function is just x + 2. Near 2, that's near 4.)

### The graph has a hole

The graph of f(x) = (x² − 4)/(x − 2) is the straight line y = x + 2, with **one point missing**: (2, 4). We draw it with an **open circle** ○, a **hole**.

```
  y
  |            /
  5 +         /
  |          /
  4 +       ○       ← the hole at (2, 4): f(2) doesn't exist
  |        /
  3 +     /
  |      /
  +-----+---+---+---- x
        1   2   3
```

The limit is 4: the height the graph is heading for, from both sides, even though the point itself is missing.

---

## Part 2: Limits from a graph

To find lim x→a f(x) from a graph: put your finger on the curve to the **left** of a, and slide it towards x = a. Note the height it's heading for. Do the same from the **right**. If both heights are the same number L, the limit is L.

**It doesn't matter what happens exactly at x = a.** The point could be missing (a hole), or it could be somewhere else entirely.

### Worked example 2

The function g is the line y = x + 1, except that g(3) = 7 (one point moved up out of line).

```
  y
  7 +           •       ← g(3) = 7: the point is here
  |
  5 +
  4 +           ○       ← but the line is heading here
  3 +         /
  2 +       /
  |       /
  +-----+---+---+---+--- x
        1   2   3   4
```

```
lim g(x) = 4        (the curve heads to height 4 from both sides)
x→3

g(3) = 7            (the actual value at 3)
```

The limit (4) and the value (7) are **different**. And that's fine. The limit only cares about **nearby** x's.

---

## Part 3: One-sided limits

Sometimes the function heads to **different** places from the left and the right. We write:

```
lim  f(x)       the limit from the LEFT  (x a little less than a)
x→a⁻

lim  f(x)       the limit from the RIGHT (x a little more than a)
x→a⁺
```

**The rule:** the (two-sided) limit **exists** only if the left and right limits both exist and are **equal**.

```
lim f(x) = L     exactly when     lim f(x) = lim f(x) = L
x→a                              x→a⁻       x→a⁺
```

### Worked example 3: Kaka Nai's prices

Kaka Nai charges children under 10 Rs 100, and people from 10 to 60 Rs 200 (Week 4). Let P(a) be the price at age a. Find the one-sided limits at a = 10, and say whether lim a→10 P(a) exists.

```
         ⎧ 100   if a < 10
P(a) =   ⎨
         ⎩ 200   if 10 ≤ a ≤ 60

From the left (ages just under 10: 9.9, 9.99, ...):   P = 100
    lim  P(a) = 100
    a→10⁻

From the right (ages just over 10: 10.1, 10.01, ...):  P = 200
    lim  P(a) = 200
    a→10⁺

100 ≠ 200, so  lim P(a)  DOES NOT EXIST.
              a→10
```

(P(10) = 200 does exist: a ten-year-old pays 200. But the **limit** doesn't. The graph **jumps**.)

---

## Part 4: Three ways a limit can fail to exist

**1. A jump.** The left and right limits are different (Kaka Nai's staircase).

**2. A blow-up.** The function grows without end. Look at f(x) = 1/x² near 0:

| x | ±0.1 | ±0.01 | ±0.001 |
|---|---|---|---|
| 1/x² | 100 | 10,000 | 1,000,000 |

It doesn't head towards any number: it just gets bigger and bigger. We write **lim x→0 1/x² = ∞**, but this is a way of saying **the limit does not exist** (∞ isn't a number), and **how** it fails: by growing without end. The line x = 0 is a **vertical asymptote**. (Last week's sunset shadow did exactly this: as the angle → 0, the shadow → ∞.)

And 1/x is worse: from the right it goes to +∞, from the left to −∞.

**3. A wild wobble.** f(x) = sin(1/x) near x = 0. As x gets close to 0, 1/x gets huge, and sin of it goes up and down between −1 and 1 faster and faster, infinitely many times. It never settles down near one number. The limit doesn't exist. (Look at it in Desmos: `y = sin(1/x)`, and zoom in near 0. It's strange and beautiful.)

> 💭 **Pause and think:** Kaka Nai's prices jump at age 10. Do **people** jump? On your tenth birthday, did you suddenly become different from the day before? Most things in nature change smoothly, without jumps: your height, the temperature, the level of the river, the height of the path. Prices, rules and grades jump. Why do you think human-made rules have jumps when nature doesn't?

---

## Part 5: Zeno, answered

Zarak walks halfway to the spring, then half of what's left, and so on. After n steps, the fraction of the way he has walked is:

| Steps n | 1 | 2 | 3 | 4 | 10 | 20 |
|---|---|---|---|---|---|---|
| Distance walked | 1/2 | 3/4 | 7/8 | 15/16 | 1023/1024 | 1,048,575/1,048,576 |
| Distance left | 1/2 | 1/4 | 1/8 | 1/16 | 1/1024 | 1/1,048,576 |

The distance left is (1/2)ⁿ. As n gets bigger, (1/2)ⁿ gets closer and closer to 0 (exponential decay, Week 5). So the distance walked gets closer and closer to 1:

```
lim  (1 − (1/2)ⁿ) = 1
n→∞
```

So **1/2 + 1/4 + 1/8 + 1/16 + ... = 1** exactly. Infinitely many steps, and they add up to a **finite** distance: the whole way to the spring.

**Imran** was right that each step leaves half the gap. **Sana** was right that he gets there. The limit is how both can be true: an infinite number of pieces can add up to a finished whole. (And if each step takes half the time of the one before, the infinite number of steps takes a finite time too. That's why people really do reach springs.)

### Check it with Python (Programming Week 6: `for` loops)

```python
# zeno.py
# Add up 1/2 + 1/4 + 1/8 + ... for more and more steps.

walked = 0
step = 0.5
for n in range(1, 31):
    walked = walked + step
    step = step / 2
    if n % 5 == 0:
        print(f"After {n} steps: walked {walked:.10f}, left {1 - walked:.10f}")
```

Watch "walked" creep towards 1, and "left" shrink towards 0.

---

## Summary (read twice)

- **lim x→a f(x) = L** means: as x gets close to a (but not equal to a), f(x) gets close to L.
- The value **at** a doesn't matter: it can be missing (a hole) or different.
- Estimate a limit with a **table**: x values closer and closer to a, from **both** sides.
- **One-sided limits:** x → a⁻ (from the left), x → a⁺ (from the right). The limit exists only if both are equal.
- A limit **doesn't exist** if there's a **jump**, a **blow-up** (→ ∞), or a **wild wobble**.
- **Zeno:** 1/2 + 1/4 + 1/8 + ... = 1, because the gap (1/2)ⁿ → 0.

---

## Checklist: tick when done

- [ ] Made the table for (x² − 4)/(x − 2) myself, with a calculator.
- [ ] Drew the graph with its hole.
- [ ] Did worked examples 1 to 3 myself, on paper, before looking at the working.
- [ ] Drew a graph with a jump, a graph with a blow-up, and looked at sin(1/x) in Desmos.
- [ ] Ran `zeno.py`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Go to both sides.** For every limit, check from the **left** and from the **right**. Use numbers like a − 0.1, a − 0.01, a − 0.001 and a + 0.1, a + 0.01, a + 0.001. If the two sides head to different places, the limit doesn't exist, however nice each side looks on its own.

## Study tip

**Say it in words before symbols.** "lim x→2 f(x) = 4" is easy to write without understanding. Before you write it, say it out loud: "as x gets closer and closer to 2, f of x gets closer and closer to 4". If you can't say it, you haven't understood it. If you can, the symbols are just shorthand.

---

## Revision questions

1. Write in words: (a) lim x→5 f(x) = 3 (b) lim x→0⁺ g(x) = −1
2. Make a table (x = 2.9, 2.99, 2.999 and 3.1, 3.01, 3.001) to estimate lim x→3 (x² − 9)/(x − 3).
3. Estimate with a table: lim x→0 (2ˣ − 1)/x. (Use x = ±0.1, ±0.01, ±0.001.)
4. f(x) is the line y = 2x, except f(1) = 5. Find lim x→1 f(x) and f(1).
5. The bus fare F(d) from Week 4 is 50 for d ≤ 10 and 50 + 6(d − 10) for 10 < d ≤ 50. Find the left and right limits at d = 10. Does the limit exist?
6. Kaka Nai: P = 200 for 10 ≤ a ≤ 60, and P = 150 for a > 60. Find lim a→60⁻ P(a) and lim a→60⁺ P(a). Does the limit at 60 exist?
7. Does lim x→0 1/x exist? Use a table from both sides to explain.

## Homework

1. **A limit in your life.** Find something that gets closer and closer to a value but never quite reaches it: a cup of tea cooling to room temperature, a ball bouncing lower and lower, the battery percentage on a phone that's charging near 100%. Describe it with a limit: "as ... gets bigger, ... gets closer to ...".
2. **Jumps and smooth changes.** Make two lists: five things in your life that change **smoothly** (no jumps), and five that **jump** (prices, rules, marks...). For one of each, sketch a graph.

---

## Connections: how today links to everything else

- **Week 2:** absolute value as distance: "close to" will mean |x − a| is small (tomorrow).
- **Week 4:** piecewise functions (jumps); holes in a domain.
- **Week 5:** asymptotes; e as the limit of (1 + 1/n)ⁿ; the shadow at sunset.
- **Programming Week 6:** `for` loops and `range` (zeno.py).
- **Week 7:** continuity (functions with no jumps or holes) and the **derivative**, which is a limit.
- **Week 13:** the **integral** is also a limit: of sums of thinner and thinner rectangles.
- **Week 15:** infinite series, like Zeno's.

## End of Calculus, Chapter 26

After class, Sana caught up with Zarak on the path to the bus stand.

"I've been thinking about Zeno all weekend," she said. "I couldn't sleep on Saturday."

"Because of the halves?"

"Because I thought Imran was right. There's always half left. You can't do infinitely many things." She shook her head. "But today it made sense. The pieces get smaller so fast that they add up to something finished. One. Not more than one, ever, and not less, in the end." She was quiet for a bit. "It's strange, though. You can't ever **do** infinitely many things. But the limit says what they add up to anyway."

"Madam says that's the whole trick," said Zarak. "You never do the infinite thing. You just see where it's going."

The bus came, dusty, with goats on the roof rack. Sana got on first, then stopped on the step and turned round.

"Zarak. In Week 1, you sat at the back."

"I know."

"And now you're explaining Zeno to me."

Zarak didn't know what to say to that. The bus driver hooted. Sana went in and sat down, and Zarak climbed up after her, thinking: *closer and closer. That's what it's been. Not a jump. Closer and closer.*

---

## A word for you before you sleep

Today, calculus began, and its first idea turned out to be very simple: **where is this heading?** Not where it is now, but where it's going, as you get closer and closer. With that one idea, you answered a puzzle that troubled the world's greatest thinkers for two thousand years. On Wednesday, you'll use it to answer Madam Shazia's question from the very first day. You're nearly there.

---

## Notes (hard words explained)

- **[N1] Limit:** the value a function gets closer and closer to as x gets closer and closer to a number. Written lim x→a f(x).
- **Tends to (→):** gets closer and closer to. "x → 2" is said "x tends to 2".
- **One-sided limit:** a limit from only the left (x → a⁻) or only the right (x → a⁺).
- **Hole:** a single missing point in a graph, drawn as an open circle ○.
- **Defined:** having a value. f(2) is "not defined" if you can't work it out (for example, 0/0).
- **Infinity (∞):** not a number, but the idea of growing without end.
