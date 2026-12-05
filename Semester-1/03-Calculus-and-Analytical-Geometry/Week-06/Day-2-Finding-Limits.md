# Calculus Week 6, Day 2: Finding Limits

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Calculus notebook, a pencil, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** what a limit **means**: where f(x) is heading as x gets close to a. Tables, graphs, holes, one-sided limits, and limits that don't exist.
- **Today:** finding limits **exactly**, with algebra, instead of guessing from a table. **Substitution**, **factor and cancel**, **rationalising**, limits **at infinity**, two **famous limits**, and the **precise definition** of a limit.
- **Tomorrow:** the problem class: the shadow at sunset, the tea, and the first look at **how steep** a curve is at one point.

## Our story: How close is close? (Calculus, Chapter 27)

On Tuesday evening, Bibi sent Zarak to the spice shop for one kilo of rice.

The old man with the henna-red hair was weighing for a woman in a blue chador, who was watching the brass taraazu like a hawk.

"One kilo," she said. "Exactly one kilo."

The old man poured rice into the pan. The pan went down, then up, then wobbled. He took out a pinch. Added a few grains. The pointer settled in the middle.

"Exactly?" said the woman.

"Nobody can give you **exactly**," said the old man calmly. "There is always one grain more or one grain less. But tell me how close you want it. Ten grams? I'll pour carefully. One gram? I'll pour very carefully, grain by grain. However close you ask, I can get it that close. That's what a good scale is for."

The woman thought about this, nodded, paid, and left.

Zarak stood with his empty bag, and something clicked. "That's a limit," he said, out loud.

The old man looked at him over his glasses. "That's rice."

"No, I mean... you said: however close she wants it, you can get it that close. If you pour carefully enough." Zarak was thinking fast. "Our teacher says that's what a limit is. She told us on Monday we'd learn the **exact** meaning today. That's it. That's the exact meaning."

The old man weighed Zarak's kilo of rice. "In forty years," he said, "nobody has ever told me my scale was mathematics." He tied the bag with string and handed it over. "Keep it level, young man."

> **Big question for you:** The old man says nobody can give **exactly** one kilo. Is anything in the real world **exact**? Your height, the time, the length of a brick? If nothing is exact, why do mathematicians care so much about exact answers?

---

## Today's goals

1. Find limits by **direct substitution**, when it works.
2. Find **0/0** limits by **factorising and cancelling**, and by **rationalising**.
3. Find limits **at infinity** (x → ∞), and recognise **infinite limits** (f(x) → ∞).
4. Know two **famous limits**: sin x / x → 1, and (1 + 1/n)ⁿ → e. Use the **squeeze** idea.
5. Explain the **precise definition** of a limit, using ε and δ [N1].

---

## Part 1: The easy case: just substitute

For **polynomials** (and most "nice" functions), the limit at a is simply the value at a. Put x = a in.

### Worked example 1

Find lim x→2 (3x² − 5x + 1).

```
lim (3x² − 5x + 1)  =  3(2)² − 5(2) + 1     (substitute x = 2)
x→2                 =  12 − 10 + 1
                    =  3
```

Why does this work? A polynomial's graph has **no holes and no jumps**. Its height near x = 2 is heading to its height at x = 2. (In Week 7, we'll call such functions **continuous**.)

### The limit laws

Limits behave well with + − × ÷. If lim f = L and lim g = M (both at the same a), then:

| Law | In words |
|---|---|
| lim (f + g) = L + M | the limit of a sum is the sum of the limits |
| lim (f − g) = L − M | the same for a difference |
| lim (c·f) = c·L | a number in front comes out |
| lim (f · g) = L · M | the same for a product |
| lim (f / g) = L / M | the same for a quotient, **only if M ≠ 0** |

That last "only if" is where all the interesting limits live.

### Always try substitution first

| What you get when you substitute | What it means |
|---|---|
| A number, like 3 | That's the limit. Done. |
| (a number, not 0) / 0, like 5/0 | The function **blows up**: the limit doesn't exist (or is ±∞). |
| **0/0** | **Don't know yet!** Do some algebra first. |

0/0 is called an **indeterminate form** [N2]: it could turn out to be anything. Yesterday's (x² − 4)/(x − 2) gave 0/0, and the limit was 4.

---

## Part 2: 0/0: factor and cancel

If substituting gives 0/0, there's usually a **common factor** hiding on the top and bottom. Factorise (Week 1 and Week 2!), cancel it, then substitute.

### Worked example 2

Find lim x→1 (x² + 2x − 3)/(x − 1).

```
Substitute x = 1:   (1 + 2 − 3)/(1 − 1) = 0/0          → do algebra

Factorise the top:  x² + 2x − 3 = (x + 3)(x − 1)       (check: 3 × −1 = −3, 3 + (−1) = 2)

   x² + 2x − 3      (x + 3)(x − 1)
   -----------  =  ---------------  =  x + 3          (for x ≠ 1: cancel (x − 1))
      x − 1            x − 1

lim (x + 3) = 1 + 3 = 4
x→1
```

**Answer: 4.**

**Why are we allowed to cancel?** (x − 1)/(x − 1) = 1 only when x ≠ 1. But a limit never looks **at** x = 1, only **near** it. So near 1, the two functions are exactly the same. That's the whole trick.

### Worked example 3: a preview of Wednesday

Find lim h→0 ((3 + h)² − 9)/h.

```
Substitute h = 0:  (9 − 9)/0 = 0/0                     → do algebra

Expand the top:    (3 + h)² − 9 = 9 + 6h + h² − 9 = 6h + h²

   6h + h²      h(6 + h)
   -------  =  ---------  =  6 + h                     (for h ≠ 0)
      h            h

lim (6 + h) = 6
h→0
```

**Answer: 6.** Keep this one in mind: tomorrow you'll see it is **the steepness of the curve y = x² at x = 3**.

---

## Part 3: 0/0 with a square root: rationalise

When there's a square root, you can't factorise easily. Instead, use the trick from Week 1 surds: multiply top and bottom by the **conjugate** [N3]. Remember (a − b)(a + b) = a² − b².

### Worked example 4

Find lim x→4 (√x − 2)/(x − 4).

```
Substitute x = 4:  (2 − 2)/(4 − 4) = 0/0                → do algebra

Multiply top and bottom by (√x + 2):

   (√x − 2)(√x + 2)          x − 4                       (top: (√x)² − 2² = x − 4)
  -------------------  =  ----------------
   (x − 4)(√x + 2)         (x − 4)(√x + 2)

                      =      1                           (for x ≠ 4: cancel (x − 4))
                          -------
                          √x + 2

lim  1/(√x + 2)  =  1/(√4 + 2)  =  1/4
x→4
```

**Answer: 1/4 = 0.25.** Check with a table:

| x | 3.99 | 3.999 | 4.001 | 4.01 |
|---|---|---|---|---|
| (√x − 2)/(x − 4) | 0.25016 | 0.250016 | 0.249984 | 0.24984 |

Both sides head to 0.25. The algebra and the table agree.

---

## Part 4: Limits at infinity, and infinite limits

### x → ∞: what happens far away?

**lim x→∞ f(x) = L** means: as x gets bigger and bigger, without end, f(x) gets closer and closer to L. The line y = L is a **horizontal asymptote** (you met these in Week 5).

The key fact: **1/x → 0 as x → ∞.** (1/10 = 0.1, 1/1000 = 0.001, 1/1,000,000 = 0.000001...) The same for 1/x², 5/x, and so on: a fixed number divided by something huge is tiny.

### Worked example 5

Find lim x→∞ (3x² + 1)/(x² − 5).

**Method:** divide every term, top and bottom, by the **highest power of x on the bottom** (here x²).

```
   3x² + 1        3 + 1/x²
  ---------  =  ----------                 (divide every term by x²)
   x² − 5        1 − 5/x²

As x → ∞:  1/x² → 0  and  5/x² → 0

           3 + 0
   so  →  -------  =  3
           1 − 0
```

**Answer: 3.** Check: x = 10 gives 3.168; x = 100 gives 3.0016; x = 1000 gives 3.000016.

**Shortcut for fractions of polynomials** (compare the highest powers):

| Highest power | Example | Limit as x → ∞ |
|---|---|---|
| Same on top and bottom | (3x² + 1)/(x² − 5) | the ratio of the front numbers: 3/1 = **3** |
| Bigger on the bottom | (4x + 1)/(x² + 2) | **0** |
| Bigger on the top | (x² + 1)/(x + 1) | no limit: it grows **without end** (→ ∞) |

### Exponential decay at infinity

From Week 5, Ustad Gul's tea: T(t) = 20 + 70 × (0.9)ᵗ. As t → ∞, (0.9)ᵗ → 0 (multiplying by 0.9 again and again makes it tiny). So:

```
lim T(t) = 20 + 70 × 0 = 20
t→∞
```

The tea heads for **20 °C**, room temperature. After 30 minutes it's about 23.0 °C; after an hour, about 20.1 °C. It never quite gets there, but there's no doubt where it's heading.

### Infinite limits: f(x) → ∞

Find lim x→2 1/(x − 2)².

```
Substitute x = 2:  1/0  → a number over 0: it blows up.

x = 2.1:   1/(0.1)²  = 1/0.01   = 100
x = 2.01:  1/(0.01)² = 1/0.0001 = 10,000
x = 1.99:  1/(−0.01)² = 10,000          (squared, so positive from both sides too)
```

It grows without end from both sides. We write **lim x→2 1/(x − 2)² = ∞**. Careful: this is a way of saying **how** the limit fails to exist. ∞ is not a number. The line x = 2 is a **vertical asymptote**.

> 💭 **Pause and think:** The tea gets closer and closer to 20 °C, forever, and never arrives. 1/(x − 2)² near x = 2 gets bigger and bigger, forever, and never stops. One is heading somewhere; the other is heading nowhere. Which one is more like learning? Do you think understanding has a limit you get closer and closer to, or does it go on growing for ever?

---

## Part 5: Two famous limits

### Famous limit 1: sin x / x → 1 (x in radians!)

Substitute x = 0: sin 0 / 0 = 0/0. There's no factor to cancel here. Use a table, with your calculator in **radian mode** [N4]:

| x (radians) | 0.1 | 0.01 | 0.001 |
|---|---|---|---|
| sin x / x | 0.998334 | 0.999983 | 0.9999998 |

(For −0.1, −0.01, −0.001 you get exactly the same numbers, because sin(−x) = −sin x, so the two minus signs cancel.)

```
lim  sin x
x→0  -----  =  1         (x in radians)
       x
```

**What it means:** for small angles in radians, **sin x ≈ x**. On the unit circle, when the angle is tiny, the height (sin x) and the arc (x) are almost the same length. This is why radians are the "natural" unit: in **degrees**, sin(0.01°)/0.01 ≈ 0.01745 = π/180, an ugly number. In radians, the answer is simply 1.

This limit is the key to finding the steepness of the sine wave in Week 10.

### Famous limit 2: (1 + 1/n)ⁿ → e

You met this in Week 5. Now you can write it properly:

```
lim  (1 + 1/n)ⁿ  =  e  ≈  2.71828
n→∞
```

| n | 1 | 10 | 100 | 1000 | 1,000,000 |
|---|---|---|---|---|---|
| (1 + 1/n)ⁿ | 2 | 2.594 | 2.705 | 2.717 | 2.718280 |

e is **defined** as this limit. It's a number we can only reach by "closer and closer".

### The squeeze idea

What is lim x→0 x² sin(1/x)? Yesterday, sin(1/x) wobbled wildly near 0, with no limit. But now it's multiplied by x².

sin of anything is between −1 and 1. So:

```
−1  ≤  sin(1/x)  ≤  1
−x² ≤  x² sin(1/x)  ≤  x²        (multiply by x², which is positive)
```

As x → 0, both −x² and x² go to 0. Our function is **squeezed** between them, so it must go to 0 too:

```
lim  x² sin(1/x)  =  0
x→0
```

This is the **squeeze theorem** [N5]: if a function is trapped between two others that head to the same limit, it heads there too. (Think of a goat walking between two walls that come together at a gate. Wherever it wanders, it must come out of the gate.)

---

## Part 6: The precise definition: the old man's scale

Yesterday's meaning, "closer and closer", is good for understanding. But "close" is vague. How close? Mathematicians wanted something **exact**, and it took until the 1800s to get it. Here it is, in the old man's words:

> **"Tell me how close you want f(x) to be to L. I can tell you how close x must be to a, to make sure of it."**

The two "how close" numbers have Greek names:

- **ε** (epsilon) = how close you want **f(x)** to be to **L**: |f(x) − L| < ε. This is the customer's "within ten grams".
- **δ** (delta) = how close **x** must be to **a**: |x − a| < δ. This is the old man's "pour carefully".

Remember Week 2: |x − a| < d means "x is **closer than d** to a". The bolt that had to be 10 mm, give or take 0.1 mm. That's all ε and δ are: **tolerances**.

**The definition:** lim x→a f(x) = L means: **for every** ε > 0, however small, **there is** a δ > 0 such that whenever 0 < |x − a| < δ, we have |f(x) − L| < ε.

(The "0 <" just says x ≠ a: we never look **at** a, only near it.)

### Worked example 6: finding δ

Show that lim x→3 (2x + 1) = 7.

**Step 1: write down what the customer wants.** We want |f(x) − 7| < ε.

```
|f(x) − 7| = |2x + 1 − 7|
           = |2x − 6|
           = 2|x − 3|           (take out the factor 2)
```

**Step 2: work out how carefully to pour.** We want 2|x − 3| < ε, which means |x − 3| < ε/2.

**Step 3: choose δ.** Choose **δ = ε/2**. Then whenever |x − 3| < δ = ε/2:

```
|f(x) − 7| = 2|x − 3| < 2 × ε/2 = ε        ✓
```

**With numbers:**

| Customer wants f(x) within ε of 7 | Keep x within δ = ε/2 of 3 |
|---|---|
| ε = 1 | δ = 0.5 (x between 2.5 and 3.5) |
| ε = 0.1 | δ = 0.05 |
| ε = 0.001 | δ = 0.0005 |

Check one: x = 3.04 is within 0.05 of 3. f(3.04) = 7.08, which is within 0.1 of 7. ✓

**Why δ is half of ε:** the line y = 2x + 1 has gradient 2. It doubles every change in x. So to keep the change in y below ε, keep the change in x below half of ε. A steeper line would need even more careful pouring.

You won't be asked to do hard ε–δ proofs this semester. But you should be able to explain the idea, and find δ for a straight line like this one.

---

## Lab: Limits in Python (Programming Week 6: `for` loops)

Type this in Thonny, save it as `limits.py`, and run it.

```python
# limits.py
# Part 1: watch sin(x)/x as x gets close to 0 (in radians).
import math

print("x           sin(x)/x")
for k in range(1, 7):
    x = 1 / 10 ** k
    print(f"{x:.6f}    {math.sin(x) / x:.10f}")

# Part 2: the old man's scale for f(x) = 2x + 1 near x = 3.
eps = float(input("How close to 7 do you want f(x)? "))
delta = eps / 2
print(f"Keep x within {delta} of 3.")
x = 3 + delta * 0.9
print(f"Try x = {x}: f(x) = {2 * x + 1}, which is {abs(2 * x + 1 - 7):.6f} from 7.")
```

**What you should see** (for an input of 0.1):

```
x           sin(x)/x
0.100000    0.9983341665
0.010000    0.9999833334
0.001000    0.9999998333
0.000100    0.9999999983
0.000010    1.0000000000
0.000001    1.0000000000
How close to 7 do you want f(x)? 0.1
Keep x within 0.05 of 3.
Try x = 3.045: f(x) = 7.09, which is 0.090000 from 7.
```

(Your computer may print 7.09 as 7.089999999999999 or similar: computers store decimals with tiny errors. That's fine.)

`math.sin` works in **radians**, always. `abs()` is Python's absolute value: the distance from 0.

**Try:** run it again with 0.001. Is f(x) always within ε of 7?

---

## Summary (read twice)

- **Try substitution first.** A number → that's the limit. (number ≠ 0)/0 → blows up. **0/0 → do algebra.**
- **Factor and cancel** for 0/0 with polynomials. **Rationalise** (multiply by the conjugate) for 0/0 with square roots.
- **At infinity:** divide by the highest power on the bottom; use 1/x → 0. Same top and bottom power → ratio of front numbers.
- **Infinite limit:** f(x) → ∞ means it grows without end. ∞ is not a number. Vertical asymptote.
- **Famous limits:** sin x / x → 1 as x → 0 (radians); (1 + 1/n)ⁿ → e as n → ∞.
- **Squeeze:** trapped between two functions with the same limit → same limit.
- **ε–δ:** for every ε (how close f(x) must be to L) there is a δ (how close x must be to a). For y = mx + c, δ = ε/m.

---

## Checklist: tick when done

- [ ] Did worked examples 1 to 4 myself, on paper, before looking at the working.
- [ ] Made the table for sin x / x with my calculator in **radian** mode, then switched back.
- [ ] Did worked example 5 (x → ∞) and checked it with x = 100.
- [ ] Explained the old man's scale and ε–δ to someone (or out loud to myself).
- [ ] Ran `limits.py` twice, with two different ε.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Substitute first, every time.** Before any algebra, put the number in. Nine times out of ten in a test, you'll get 0/0, and that **tells you** which method to use: a quadratic on top → factorise; a square root → conjugate. If you get a plain number, you're already finished, and you've saved yourself five minutes of algebra.

## Study tip

**Explain it with something real.** ε–δ looks frightening in symbols. But the old man with the rice explained it without a single symbol. Whenever a definition looks hard, find your own "rice and scale" for it: a real situation where the same thing happens. If you can explain it to Laila or Shahzeb, you really understand it.

---

## Revision questions

1. Find lim x→−1 (x³ − 2x + 5).
2. Find: (a) lim x→5 (x² − 25)/(x − 5) (b) lim x→2 (x² − 5x + 6)/(x − 2)
3. Find lim x→9 (√x − 3)/(x − 9).
4. Find: (a) lim x→∞ (5x + 2)/(2x − 7) (b) lim x→∞ (4x² − x)/(x³ + 1) (c) lim x→∞ (x² + 1)/(x + 1)
5. Find lim x→0 sin(3x)/x. (Hint: sin(3x)/x = 3 × sin(3x)/(3x). What does sin(3x)/(3x) go to?) Check with a table in radian mode.
6. lim x→1 (5x − 2) = 3. (a) Show that |f(x) − 3| = 5|x − 1|. (b) What δ works for any ε? (c) What δ works for ε = 0.01?
7. The tea in a different cup: T(t) = 25 + 60 × (0.85)ᵗ. What does the tea start at, and what does it head towards as t → ∞? What is the room temperature?

## Homework

1. **Your own scale.** Find a job where someone has to be "close enough": a tailor cutting cloth, a mason laying bricks level, a cook adding salt. Who is the "customer" giving ε? Who has to "pour carefully" with δ? Write three sentences.
2. **Five limits, five methods.** Make up your own example of: a limit by substitution, by factorising, by rationalising, at infinity, and one that blows up. Swap with a friend and solve each other's.

---

## Connections: how today links to everything else

- **Week 1:** surds and conjugates (Part 3). **Week 2:** factorising quadratics (Part 2); absolute value as a tolerance (Part 6).
- **Week 4:** fractions of polynomials and their domains.
- **Week 5:** radians (sin x / x), asymptotes, e, the tea.
- **Programming Week 6:** `for` loops; `abs()`.
- **Tomorrow:** worked example 3 becomes the steepness of y = x² at x = 3.
- **Week 7:** continuity (substitution works) and the derivative. **Week 10:** sin x / x gives the derivative of sin x.

## End of Calculus, Chapter 27

Zarak came home with the rice, and found Bibi at the fire, and Laila doing her homework on the floor.

"Laila. Ask me for something."

Laila looked suspicious. "What?"

"Anything. A number. How close you want something."

"I want..." Laila thought. "I want you to stand close to the door."

"How close?"

"One metre."

Zarak took a big step towards the door. "Done. Now smaller."

"Ten centimetres!"

He shuffled. "Done. Smaller."

"One centimetre!" She was laughing now.

He moved his nose almost onto the wooden door. "Done. You can make it as small as you like, and I can always do it. That means..." He turned round, with great importance. "...the **limit** of Zarak, as he walks to the door, is **the door**."

"That's the stupidest thing I ever heard," said Laila, delighted.

Bibi didn't look up from the pot. "Is the rice a full kilo?" she said.

"The old man says nobody can give exactly a kilo."

"He has given me exactly a kilo every week for thirty years," said Bibi. "Wash it."

---

## A word for you before you sleep

Yesterday, a limit was a feeling: "closer and closer". Today, you made it exact, and you did it in two ways: with algebra, which gives the limit as a precise number, and with ε and δ, which say precisely what "close" means. The great mathematicians took two hundred years to write that definition down. You got it from a man weighing rice. Tomorrow, everything you learned this week meets the question Madam Shazia asked on the very first day: **how steep is the path at one point?**

---

## Notes (hard words explained)

- **[N1] ε (epsilon) and δ (delta):** two small letters from the Greek alphabet. In limits, ε is how close f(x) must be to L, and δ is how close x must be to a.
- **[N2] Indeterminate form:** a result like 0/0 that doesn't tell you the answer yet. The limit could be any number, or not exist. You must do more work.
- **[N3] Conjugate:** for √x − 2, the conjugate is √x + 2 (the same two terms with the sign in the middle changed). Multiplying them removes the square root: (√x)² − 2² = x − 4.
- **[N4] Radian mode:** the calculator setting where angles are measured in radians. Usually shown as **R** or **RAD** at the top of the screen. Switch back to **D** (degrees) after!
- **[N5] Squeeze theorem:** if g(x) ≤ f(x) ≤ h(x) near a, and g and h both have limit L at a, then f also has limit L at a. Also called the **sandwich theorem**.
- **Asymptote:** a line that a graph gets closer and closer to. Horizontal (y = L, when x → ∞) or vertical (x = a, when f(x) → ∞).
