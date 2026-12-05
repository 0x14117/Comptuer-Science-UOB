# Calculus Week 7, Day 1: Continuity

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Last week:** **limits**: where a function is heading. Tables, algebra, infinity, ε–δ, and the steepness of y = x² at one point.
- **Today:** **continuity**: functions with no gaps, holes or jumps. The three conditions; the three kinds of break; which functions are continuous; and the **Intermediate Value Theorem**, which finds roots by halving.
- **Tomorrow:** **the derivative**: the steepness of a curve at every point, from first principles.

## Our story: The road with a gap (Calculus, Chapter 31)

On Monday morning, the bus stopped at the nullah below Daggar, and didn't go on.

In the night, the rain had come down the mountain all at once, and taken away a piece of the road: about four metres of it, where the stream crossed. On the near side, the road ended in a broken edge of tar. On the far side, it started again. In between, brown water and stones.

Everybody got out. The men took off their sandals and rolled up their trousers, and the women went upstream to where Kaka Ghani's son had laid planks across, and a goat on the roof rack complained loudly about the whole thing. Zarak carried an old woman's basket across, and Imran carried Zarak's bag, and they were forty minutes late for Calculus.

Madam Shazia didn't seem angry. She seemed pleased.

"The road was broken," she said. "So you couldn't drive across. You had to stop, get out, and jump." She drew a line on the board, with a gap in the middle. "This road is **not continuous**. And that is exactly today's lesson."

She drew another line under it, with no gap. "Yesterday's road was continuous. You could drive from Daggar to the college **without lifting your wheels off it**." She turned to the class. "That's the simplest way to say it. A function is continuous if you can draw its graph **without lifting your pencil**. Now we're going to say it exactly."

> **Big question for you:** The road broke in one night, after years of carrying buses. Most changes in life are slow and smooth: you grow a little every day, you learn a little every week. But some changes are sudden: a flood, an exam result, a death, a wedding. Are the sudden changes more important than the slow ones? Or do they just feel that way?

---

## Today's goals

1. State the **three conditions** for a function to be continuous at a point.
2. Recognise the three kinds of **discontinuity** [N1]: removable, jump and infinite.
3. Find a value (like k) that makes a piecewise function continuous.
4. Know which common functions are continuous, and where.
5. Use the **Intermediate Value Theorem** to show an equation has a root, and find it by **bisection** [N2].

---

## Part 1: What continuous means

**Without lifting your pencil** is the picture. Here are the exact words.

A function f is **continuous at x = a** if **all three** of these are true:

| | Condition | In words | Breaks if... |
|---|---|---|---|
| 1 | f(a) is defined | there **is** a point at x = a | a hole |
| 2 | lim x→a f(x) exists | both sides head to the **same** height | a jump, or a blow-up |
| 3 | lim x→a f(x) = f(a) | the point is **where the curve is heading** | a moved point |

Short version: **lim x→a f(x) = f(a).** (That one line includes all three: f(a) must exist, the limit must exist, and they must be equal.)

If f is continuous at **every** point in an interval, we say it's continuous on that interval.

### Worked example 1: checking the three conditions

Is f(x) = x² + 1 continuous at x = 2?

```
1. f(2) = 2² + 1 = 5                         defined ✓
2. lim (x² + 1) = 5                          exists ✓   (substitution: a polynomial)
   x→2
3. lim f(x) = 5 = f(2)                       equal ✓
   x→2
```

**Yes, continuous at x = 2.** (In fact, it's continuous everywhere: you can draw a parabola without lifting your pencil.)

### Worked example 2: when it fails

Last week's functions, checked at the trouble point:

| Function | Point | 1. f(a)? | 2. Limit? | 3. Equal? | Continuous? |
|---|---|---|---|---|---|
| (x² − 4)/(x − 2) | x = 2 | ✗ (0/0) | 4 | — | **No** (a hole) |
| y = x + 1, but g(3) = 7 | x = 3 | 7 | 4 | ✗ (7 ≠ 4) | **No** (a moved point) |
| Kaka Nai's price P(a) | a = 60 | 200 | ✗ (200 left, 150 right) | — | **No** (a jump) |
| 1/x² | x = 0 | ✗ | ✗ (→ ∞) | — | **No** (a blow-up) |
| The bus fare F(d) | d = 10 | 50 | 50 | ✓ | **Yes** |

The bus fare is the interesting one. It's made of two different rules, but they **meet** at d = 10: the line doesn't break. A piecewise function can be continuous, if its pieces join up.

---

## Part 2: The three kinds of break

```
  REMOVABLE                 JUMP                     INFINITE
  (a hole or moved point)   (two pieces don't meet)  (a blow-up)

      |      •                  |       •——          |    |  |
      |    /                    |                    |    | /
      |  ○                      |  ——○               |   / |
      |/                        |                    | _/  |
      +--------                 +--------            +-----+-------
         a                         a                       a
```

| Kind | What happens | The limit | Can we fix it? |
|---|---|---|---|
| **Removable** | a hole, or one point out of place | **exists** | **Yes**: define (or redefine) f(a) to be the limit |
| **Jump** | left and right limits are different numbers | doesn't exist | No |
| **Infinite** | f(x) → ±∞ (a vertical asymptote) | doesn't exist | No |

**Removable** is the friendly one. It's like the road with one missing brick: put the brick back, and the road is whole. For (x² − 4)/(x − 2), the missing value is 4. Define:

```
f(x) = (x² − 4)/(x − 2)   when x ≠ 2
f(2) = 4
```

Now f is continuous everywhere (it's just the line y = x + 2).

The washed-out road was a **jump**: you can't fix it by adding one brick. You need a bridge.

### Worked example 3: choosing k to join the pieces

Find k so that this function is continuous at x = 2:

```
f(x) = kx + 1     when x < 2
f(x) = x²         when x ≥ 2
```

**Method:** for continuity at 2, the left limit, the right limit and f(2) must all be equal.

```
Left limit:   lim  (kx + 1) = 2k + 1
              x→2⁻
Right limit:  lim  x² = 4          and f(2) = 2² = 4
              x→2⁺

Join them:    2k + 1 = 4
                  2k = 3
                   k = 1.5
```

**Answer: k = 1.5.** Check: from the left, 1.5 × 2 + 1 = 4; from the right, 4. ✓ The pieces meet at (2, 4).

This is what Uncle does when he sets a new price for bulk sugar: he has to choose it so that buying one more kilo never makes the bill go **down**. Joining the pieces.

> 💭 **Pause and think:** Mamu the builder says a wall is only as strong as its weakest join. A function is only continuous if **every** join is smooth. In your own week, where are the "joins": the moments where one part of your day stops and the next one starts? Is there one where you always lose time, or lose your way? What would it take to join it up?

---

## Part 3: Which functions are continuous?

Good news: almost every function you've met is continuous **wherever it's defined**.

| Function | Continuous where? | Breaks where? |
|---|---|---|
| Polynomials (x², 3x³ − x + 5, ...) | **everywhere** | nowhere |
| sin x, cos x | everywhere | nowhere |
| eˣ, 2ˣ (exponentials) | everywhere | nowhere |
| √x | for x ≥ 0 | not defined for x < 0 |
| ln x, log x | for x > 0 | not defined for x ≤ 0 |
| tan x | everywhere except... | 90°, 270°, ... (infinite: asymptotes) |
| Fractions p(x)/q(x) | everywhere except... | where the **bottom = 0** |

And: **sums, differences, products and compositions** of continuous functions are continuous. A fraction of continuous functions is continuous except where the bottom is 0.

### Worked example 4: where does it break?

Where is f(x) = (x + 1)/(x² − 5x + 6) not continuous? What kind of break is each?

```
Bottom = 0:   x² − 5x + 6 = 0
              (x − 2)(x − 3) = 0
              x = 2  or  x = 3
```

At x = 2: the top is 2 + 1 = 3, not 0. So it's (3)/(0): a **blow-up**. Infinite discontinuity.
At x = 3: the top is 3 + 1 = 4, not 0. Again a **blow-up**. Infinite discontinuity.

**Answer:** f is continuous everywhere except x = 2 and x = 3, where it has **infinite** discontinuities (vertical asymptotes).

**Compare:** if the top had also been 0 at one of those points (0/0), the break there might be **removable**: a factor that cancels. Always check the top too.

---

## Part 4: The Intermediate Value Theorem

Here is the most useful thing continuity gives you.

**On the path to the spring**, Zarak starts at the gate, at height 0 m, and ends at the spring, at height 105 m (Week 3). The path has no gaps: his height changes **continuously**. So at some moment, he must have been at **exactly** 50 m. He can't get from 0 to 105 without passing through 50. He can't jump over it.

That's the theorem:

> **Intermediate Value Theorem (IVT)** [N3]: If f is continuous on [a, b], and N is any number between f(a) and f(b), then there is **at least one** c between a and b with f(c) = N.

The most important use: **finding roots**. If f(a) is negative and f(b) is positive (or the other way round), then f must cross **0** somewhere between a and b.

```
   y
   |                 •  f(b) > 0
   |               /
 0 +-------------x-----------     the curve must cross the axis somewhere here
   |           /
   |   • ____/
   |  f(a) < 0
   +---+---------------+------ x
       a               b
```

**Careful:** the function must be **continuous**. 1/x is −1 at x = −1 and +1 at x = 1, but it never equals 0: it jumps across, through its asymptote.

### Worked example 5: showing a root exists

Show that x³ + x − 1 = 0 has a root between 0 and 1.

```
f(x) = x³ + x − 1 is a polynomial, so it is continuous.

f(0) = 0 + 0 − 1 = −1      (negative)
f(1) = 1 + 1 − 1 = 1       (positive)
```

f changes sign between 0 and 1, and it's continuous, so by the IVT there's a c between 0 and 1 with f(c) = 0. **A root exists.** ✓

The IVT tells you a root is **there**, but not **where**. To find it, use the IVT again and again.

### Worked example 6: finding the root by bisection (halving)

**Method:** cut the interval in half. Check the sign at the middle. Keep the half where the sign changes. Repeat.

| Step | Interval | Middle m | f(m) | Sign change in... |
|---|---|---|---|---|
| 1 | [0, 1] | 0.5 | −0.375 | [0.5, 1] (f(1) is +) |
| 2 | [0.5, 1] | 0.75 | +0.172 | [0.5, 0.75] |
| 3 | [0.5, 0.75] | 0.625 | −0.131 | [0.625, 0.75] |
| 4 | [0.625, 0.75] | 0.6875 | +0.012 | [0.625, 0.6875] |
| 5 | [0.625, 0.6875] | 0.65625 | −0.061 | [0.65625, 0.6875] |
| 6 | [0.65625, 0.6875] | 0.671875 | −0.025 | [0.671875, 0.6875] |
| 7 | [0.671875, 0.6875] | 0.679688 | −0.006 | [0.679688, 0.6875] |
| 8 | [0.679688, 0.6875] | 0.683594 | +0.003 | [0.679688, 0.683594] |

Working for step 1: f(0.5) = 0.125 + 0.5 − 1 = −0.375.

After 8 steps, the root is between 0.6797 and 0.6836. Both round to **0.68**. So the root is **x ≈ 0.68** (2 d.p.).

Each step **halves** the interval: after n steps, its width is (1/2)ⁿ. Zeno again! After 20 steps, the width is less than one millionth.

---

## Lab: Bisection in Python (Programming Week 7: functions)

This week in Programming you're learning to write your own **functions** with `def`. Here's a maths function written as a Python function.

```python
# bisection.py
# Find the root of x³ + x − 1 = 0 between 0 and 1, by halving.

def f(x):
    return x ** 3 + x - 1

a = 0
b = 1
for step in range(1, 21):
    middle = (a + b) / 2
    if f(a) * f(middle) <= 0:
        b = middle
    else:
        a = middle
    print(f"Step {step}: the root is between {a:.6f} and {b:.6f}")
```

**How the test works:** f(a) × f(middle) is **negative** when the two have **different signs** (− × + = −). Then the root is in the left half, so we move b to the middle. Otherwise, it's in the right half, so we move a.

**What you should see** (the first few lines and the last):

```
Step 1: the root is between 0.500000 and 1.000000
Step 2: the root is between 0.500000 and 0.750000
Step 3: the root is between 0.625000 and 0.750000
...
Step 20: the root is between 0.682327 and 0.682328
```

The root is **x ≈ 0.682328** (to 6 d.p.).

**Try:** change the function to x³ − 4x + 1 (it has a root between 0 and 1: check f(0) and f(1) first). What root do you get, to 4 d.p.?

---

## Summary (read twice)

- **Continuous at a:** lim x→a f(x) = f(a). Three conditions: f(a) defined; limit exists; they're equal. Picture: no lifting the pencil.
- **Removable** (hole or moved point; limit exists; fix by redefining f(a)). **Jump** (left ≠ right). **Infinite** (blows up).
- **Piecewise:** to make it continuous, make the pieces **meet**: left limit = right limit = f(a). Solve for k.
- Polynomials, sin, cos, eˣ are continuous everywhere. Fractions break where the bottom is 0. √x, ln x only where defined.
- **IVT:** continuous on [a, b] → takes every value between f(a) and f(b). A **sign change** means a **root**.
- **Bisection:** halve, check the sign, keep the half with the sign change, repeat.

---

## Checklist: tick when done

- [ ] Can say the three conditions for continuity without looking.
- [ ] Drew the three kinds of discontinuity.
- [ ] Did worked examples 1 to 6 myself, on paper, before looking at the working.
- [ ] Ran `bisection.py`, and changed it to x³ − 4x + 1.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**For piecewise functions, write three lines.** At the join: (1) left limit = ..., (2) right limit = ..., (3) f(a) = .... Then compare. Students who try to do it in their heads mix up which rule goes with which side. Three lines, every time, and you'll never lose a mark on it.

## Study tip

**Halve the problem.** Bisection isn't only for roots. When you're stuck in a long piece of working, check the line halfway down. Is it right? Then the mistake is in the second half. Wrong? The first half. Halve again. In five checks, you can find one wrong line among thirty. Programmers do exactly this to find bugs.

---

## Revision questions

1. f(x) = (x² − 1)/(x − 1). (a) Which condition fails at x = 1? (b) What kind of discontinuity is it? (c) What value of f(1) would make f continuous?
2. Where is g(x) = (x + 2)/(x² − 9) not continuous? What kind of break is each?
3. Find k so that f is continuous at x = 3: f(x) = x + k when x < 3, and f(x) = 2x − 1 when x ≥ 3.
4. Is the bus fare F(d) continuous at d = 10? Is Kaka Nai's price P(a) continuous at a = 60? Use the three conditions for each.
5. Show that x³ − 4x + 1 = 0 has a root between 0 and 1. Then do **three** steps of bisection by hand, and give the interval the root is in.
6. At 6 a.m., the temperature in Daggar was 4 °C. At 1 p.m., it was 19 °C. Explain why there was a moment when it was exactly 10 °C. Which theorem is this? What do you have to assume about temperature?
7. h(x) = 1/x. h(−1) = −1 and h(1) = 1. Does the IVT say h(c) = 0 for some c between −1 and 1? Why not?

## Homework

1. **Continuous or not?** List ten things that change over time, and sort them: continuous (like temperature, your height, the level of the river) or with jumps (like the number of sheep in the flock, the price of a bus ticket, your age in whole years).
2. **Find a jump that should be a join.** Find a rule, price or system where a jump causes an unfair result (like Kaka Nai's 60th birthday). How would you make it continuous? Write a new rule.

---

## Connections: how today links to everything else

- **Week 4:** piecewise functions, domains. **Week 5:** tan's asymptotes; ln x only for x > 0.
- **Week 6:** limits, holes, jumps, blow-ups. Today is limits put to work.
- **Programming Week 7:** functions with `def`; `bisection.py` uses one.
- **Tomorrow:** the derivative. A function must be continuous to have a derivative (but that's not enough).
- **Week 11:** **Newton's method**, a much faster way than bisection to find roots, using derivatives.
- **Programming Week 11:** bisection is the same idea as **binary search**.

## End of Calculus, Chapter 31

On the way home, the road was still broken.

But something had changed. Somebody, probably the men from the village with Kaka Ghani's tractor, had dragged two big concrete pipes across the stream, and filled the gap above them with stones and earth. It wasn't tar. It was lumpy, and the bus slowed right down and rocked from side to side like a boat. But it crossed. Nobody had to get out.

"Continuous," said Imran, as the bus bumped across. "Not smooth. But continuous."

Zarak laughed. Then he thought about it. Imran was right. The bus's height went up and down horribly, with sharp corners. But there was no gap. You could draw it without lifting your pencil. You just couldn't draw it **neatly**.

"Madam says tomorrow is about smooth," he said. "Not just joined, but smooth. The derivative."

"What's the difference?"

The bus lurched over the last stone, and both of them hit their heads on the window.

"That," said Zarak, rubbing his head. "That's the difference."

---

## A word for you before you sleep

Today, you learned the difference between a road and a broken road. It sounds simple, and in a way it is: no lifting the pencil. But continuity is the floor that the rest of calculus stands on. And with it came your first theorem that **proves** something exists without finding it: the IVT. Then you found it anyway, by halving. Tomorrow, you meet the idea that Madam Shazia has been building towards since the first day. Get some sleep.

---

## Notes (hard words explained)

- **[N1] Discontinuity:** a place where a function is not continuous: a hole, a jump or a blow-up.
- **[N2] Bisection:** cutting something into two equal halves. The bisection method finds a root by halving the interval again and again.
- **[N3] Theorem:** a statement that has been proved true. "Intermediate" means "in between".
- **Continuous:** without gaps, holes or jumps. From a word meaning "holding together".
- **Root (of an equation):** a value of x that makes it true; for f(x) = 0, where the graph crosses the x-axis.
- **Nullah:** a stream bed or small valley that fills with water when it rains.
