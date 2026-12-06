# Calculus Week 10, Day 2: Derivatives of sin, cos, eˣ and ln x

**Type:** Lecture 2
**Time:** about 1 hour 30 minutes
**You need:** your Calculus notebook, squared paper, a pencil, a calculator (radian mode!), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the chain rule: differentiate the outside, times the derivative of the inside.
- **Today:** the derivatives of the **wave** (sin x, cos x, tan x) and of **growth** (eˣ, aˣ, ln x). Why e is special. And **implicit differentiation** **[N3]**: slopes of curves like circles, where y isn't on its own.
- **Tomorrow:** the problem class: the tea, the daylight, the shadow and the medicine, all **exactly** at last.

## Our story: Laila's swing (Calculus, Chapter 47)

On Tuesday evening, Laila was on the swing that Baba had hung from the lowest branch of the walnut tree, and Zarak was pushing.

Back. Forward. Back. Forward. At the top of each swing, at the very end, she stopped for an instant, hanging in the air, before she came back down. At the bottom, in the middle, she went fastest, with her plaits flying out behind her.

"Higher!" said Laila.

Zarak stopped pushing, and watched. Where she was: out, middle, back, middle, out. A wave, going back and forth, like the sine graph. And how fast she was going: stopped at the ends, fastest in the middle. That was a wave too. But it was a different wave: its top was where the first wave crossed the middle.

He drew it in the dust with a stick: two waves, one above the other, the second one shifted along by a quarter.

"Zarak! **Higher!**"

"Wait," said Zarak, staring at the dust. "The speed is the slope of the position. The derivative. And the derivative of a wave..." He looked up. "...is another wave."

Laila stopped swinging herself, by dragging her feet in the dust, right across his drawing.

"You're very strange," she said kindly. "Push me."

> **Big question for you:** A wave's slope is another wave, shifted along. A swing's speed is greatest when its position is in the middle, and zero when its position is at the edge. Is there something in your life like that: where the moment of greatest change is in the middle, not at the extremes?

---

## Today's goals

1. Know and use: (sin x)' = cos x, (cos x)' = −sin x, (tan x)' = 1/cos²x (x in **radians**).
2. Explain why e is special: (eˣ)' = eˣ. Use (aˣ)' = aˣ ln a.
3. Know and use (ln x)' = 1/x.
4. Combine all of these with the chain, product and quotient rules.
5. Use **implicit differentiation** to find slopes on curves like x² + y² = 25.

**Calculator: radian mode all day.** Check it now.

---

## Part 1: The derivatives of sin and cos

### The slope of the sine wave

Draw y = sin x for x from 0 to 2π (radians). Then estimate its **slope** at a few points, with a ruler or by eye:

| x | 0 | π/2 | π | 3π/2 | 2π |
|---|---|---|---|---|---|
| sin x | 0 | 1 (top) | 0 | −1 (bottom) | 0 |
| slope of sin x | **1** (steepest up) | **0** (flat top) | **−1** (steepest down) | **0** (flat bottom) | **1** |
| cos x | 1 | 0 | −1 | 0 | 1 |

The slope of sin x matches cos x exactly. Laila's swing: the speed-wave is the position-wave shifted a quarter.

**The slope at 0 is exactly 1.** That's Week 6's famous limit: (sin h − sin 0)/h = sin h / h → 1 as h → 0 (in radians!).

### The proof (from first principles)

You need one fact from trigonometry, the **addition formula** [N1], which you'll prove in a later course:

```
sin(x + h) = sin x cos h + cos x sin h
```

Then:

```
sin(x + h) − sin x     sin x cos h + cos x sin h − sin x
------------------  =  ---------------------------------
        h                              h

                    =  sin x · (cos h − 1)/h  +  cos x · (sin h)/h

As h → 0:   (sin h)/h → 1          (Week 6)
            (cos h − 1)/h → 0      (check with a table: h = 0.01 gives −0.005)

So:  (sin x)' = sin x · 0 + cos x · 1 = cos x
```

> **(sin x)' = cos x       (cos x)' = −sin x       (x in radians)**

Notice the **minus** for cos: at x = 0, cos x is at its top (1) and starting to go **down**, so its slope is 0 and then negative: −sin x.

**Why radians?** In degrees, the slope of sin at 0 is π/180 ≈ 0.01745 (Week 6), not 1, and every formula gets an ugly π/180 in it. Radians are the units where the wave's slope is simple. That's why calculus always uses radians.

### tan x, with the quotient rule

```
tan x = sin x / cos x

u = sin x      u' = cos x
v = cos x      v' = −sin x

(tan x)' = (cos x · cos x − sin x · (−sin x))/cos²x
         = (cos²x + sin²x)/cos²x
         = 1/cos²x                          (sin²x + cos²x = 1, Week 5!)
```

> **(tan x)' = 1/cos²x**   (also written sec²x [N2])

### Worked example 1: with the chain rule

```
(a) y = sin(3x)       dy/dx = cos(3x) × 3 = 3cos(3x)
(b) y = cos(x²)       dy/dx = −sin(x²) × 2x = −2x sin(x²)
(c) y = sin²x = (sin x)²    dy/dx = 2 sin x × cos x = 2 sin x cos x
(d) y = 5 sin(2x + 1)       dy/dx = 5 cos(2x + 1) × 2 = 10cos(2x + 1)
```

At x = 0.5 in (a): 3cos(1.5) = 3 × 0.0707 = **0.212**. (A chord with a tiny h gives 0.212 too.)

### Worked example 2: with the product rule

y = x sin x

```
u = x        u' = 1
v = sin x    v' = cos x

dy/dx = sin x + x cos x
```

---

## Part 2: eˣ, the function that is its own derivative

### The slope of aˣ

For y = aˣ, from first principles:

```
a^(x + h) − aˣ     aˣ · aʰ − aˣ          aʰ − 1
---------------  = ------------  =  aˣ · ------
       h                h                  h
```

So (aˣ)' = aˣ × (a number that depends only on a): the limit of (aʰ − 1)/h, which is the **slope of aˣ at x = 0**.

| a | 2 | 2.5 | 2.7 | 2.8 | 3 |
|---|---|---|---|---|---|
| slope at 0: (aʰ − 1)/h | 0.6931 | 0.9163 | 0.9933 | 1.0296 | 1.0986 |

You met 0.6931 in Week 6 (revision question 3)! For a = 2 the slope is less than 1; for a = 3 it's more than 1. Somewhere between, there's a base where the slope at 0 is **exactly 1**. That base is **e = 2.71828...**, the same e as Week 5's (1 + 1/n)ⁿ.

For that base, (eʰ − 1)/h → 1, so:

> **(eˣ)' = eˣ**
>
> eˣ is its own derivative. Its slope at every point equals its height.

That's what makes e the most important base in mathematics. "Natural growth **[N4]**": the more there is, the faster it grows, **exactly** in proportion.

### Worked example 3: eˣ with the chain rule

```
(a) y = e^(3x)          dy/dx = e^(3x) × 3 = 3e^(3x)
(b) y = e^(−0.1t)       dy/dt = −0.1 e^(−0.1t)
(c) y = e^(x²)          dy/dx = 2x e^(x²)
(d) y = 5e^(−2x) + 3    dy/dx = −10e^(−2x)
```

**The rule:** (e^(kx))' = k·e^(kx). The k comes down in front.

---

## Part 3: ln x, and aˣ for any base

### The derivative of ln x

y = ln x means x = eʸ (Week 5: ln is the log with base e). Differentiate both sides of x = eʸ with respect to x, using the chain rule on the right (eʸ is a function of y, and y is a function of x):

```
x = eʸ
1 = eʸ · dy/dx
dy/dx = 1/eʸ = 1/x            (because eʸ = x)
```

> **(ln x)' = 1/x**   (for x > 0)

Remember the power rule has a gap: x⁻¹ = 1/x is the derivative of... nothing in the power rule (x⁰/0 doesn't work). ln x fills the gap.

### Any base: aˣ = e^(x ln a)

Because a = e^(ln a), we can write aˣ = e^(x ln a). Then by the chain rule:

> **(aˣ)' = aˣ · ln a**

Check: for a = 2, ln 2 = 0.6931. ✓ That's the number in the table. For a = e, ln e = 1, and we get eˣ back. ✓

### Worked example 4: logs and exponentials

```
(a) y = ln(x² + 1)      dy/dx = (1/(x² + 1)) × 2x = 2x/(x² + 1)
(b) y = ln(5x)          dy/dx = (1/(5x)) × 5 = 1/x     (because ln(5x) = ln 5 + ln x!)
(c) y = x ln x          dy/dx = 1 × ln x + x × 1/x = ln x + 1      (product rule)
(d) y = (0.9)ᵗ          dy/dt = (0.9)ᵗ ln 0.9 = −0.1054 × (0.9)ᵗ
```

### Worked example 5: Ustad Gul's tea, exactly

T(t) = 20 + 70 × (0.9)ᵗ

```
dT/dt = 70 × (0.9)ᵗ × ln 0.9

At t = 0:   70 × 1 × (−0.10536) = −7.375 °C per minute
```

In Week 7, with a tiny h, you **estimated** −7.375. Now it's **exact**. And notice: 70 × (0.9)ᵗ = T − 20. So

```
dT/dt = ln 0.9 × (T − 20) ≈ −0.105 (T − 20)
```

**The tea cools at a rate proportional to how much hotter it is than the room.** That's **Newton's law of cooling** **[N5]**, which we promised in Week 7.

> 💭 **Pause and think:** eˣ is the only function (apart from 0) that is exactly its own rate of change: the more there is, the faster it grows, in perfect proportion. Bacteria, money in a bank, rumours, and a cooling cup of tea all follow it. Why do you think so many different things in the world follow the same rule?

---

## Part 4: Implicit differentiation

Some curves aren't written as "y = ...". The circle x² + y² = 25 is one. You could solve for y = ±√(25 − x²), but there's a quicker way: **differentiate both sides as they are**, remembering that y is a function of x. So whenever you differentiate something with y, the chain rule gives an extra **dy/dx**.

```
d/dx (y²) = 2y · dy/dx           (outside: u², inside: y)
d/dx (x²) = 2x                   (as usual)
```

### Worked example 6: the circle

Find the slope of x² + y² = 25 at (3, 4), and the tangent there.

```
2x + 2y · dy/dx = 0              (25 is a constant: derivative 0)
dy/dx = −2x/(2y) = −x/y

At (3, 4):  dy/dx = −3/4
Tangent:    y − 4 = −(3/4)(x − 3)
            y = −0.75x + 6.25
```

**Check with Week 3:** the radius from (0, 0) to (3, 4) has gradient 4/3. The tangent is perpendicular: −3/4. ✓ (4/3 × −3/4 = −1.)

### Worked example 7: a curve that can't be solved for y easily

x² + xy + y² = 7. Find dy/dx at (1, 2).

```
Check the point: 1 + 2 + 4 = 7 ✓

Differentiate:   2x + (1·y + x·dy/dx) + 2y·dy/dx = 0       (xy: product rule!)
Gather dy/dx:    (x + 2y)·dy/dx = −(2x + y)
                 dy/dx = −(2x + y)/(x + 2y)

At (1, 2):       dy/dx = −(2 + 2)/(1 + 4) = −4/5
```

### The power rule for fractions, proved

Now we can keep last week's promise. If y = x^(p/q), then y^q = x^p. Differentiate implicitly:

```
q·y^(q − 1)·dy/dx = p·x^(p − 1)
dy/dx = (p/q) · x^(p − 1)/y^(q − 1) = (p/q) · x^(p/q − 1)        (using y = x^(p/q) and indices)
```

The power rule works for every fraction p/q. ✓

---

## The derivative table (copy it onto your method card)

| f(x) | f'(x) |
|---|---|
| xⁿ | nxⁿ⁻¹ |
| sin x | cos x |
| cos x | −sin x |
| tan x | 1/cos²x |
| eˣ | eˣ |
| e^(kx) | ke^(kx) |
| aˣ | aˣ ln a |
| ln x | 1/x |

Plus the rules: constant multiple, sum, product, quotient, **chain**, and implicit.

---

## Lab: Finding e by its slope (Programming Week 10)

```python
# find_e_again.py
# For y = aˣ, the slope at x = 0 is the limit of (aʰ − 1)/h.
# Which base a makes that slope exactly 1?

def slope_at_0(a):
    h = 0.000001
    return (a ** h - 1) / h

for a in [2, 2.5, 2.7, 2.8, 3]:
    print(f"a = {a}: slope at 0 is {slope_at_0(a):.5f}")

# Bisection (Week 7): find a with slope_at_0(a) = 1, between 2 and 3.
low = 2
high = 3
for step in range(30):
    middle = (low + high) / 2
    if slope_at_0(middle) < 1:
        low = middle
    else:
        high = middle
print(f"The special base is about {middle:.5f}")
```

**What you should see:**

```
a = 2: slope at 0 is 0.69315
a = 2.5: slope at 0 is 0.91629
a = 2.7: slope at 0 is 0.99325
a = 2.8: slope at 0 is 1.02962
a = 3: slope at 0 is 1.09861
The special base is about 2.71828
```

In Week 5, `find_e.py` found e as the limit of (1 + 1/n)ⁿ. Today, a completely different question (which base has slope 1 at 0?) gives the **same** number. That's why e is everywhere.

**Try:** add `import math` and print `math.log(a)` next to each slope. What do you notice?

---

## Summary (read twice)

- **(sin x)' = cos x, (cos x)' = −sin x, (tan x)' = 1/cos²x.** Radians only.
- **(eˣ)' = eˣ.** e is the base whose slope at 0 is exactly 1. (e^(kx))' = ke^(kx).
- **(ln x)' = 1/x.** (aˣ)' = aˣ ln a.
- **Chain rule with all of these:** sin(3x) → 3cos 3x; e^(x²) → 2xe^(x²); ln(x² + 1) → 2x/(x² + 1).
- **Newton's law of cooling:** dT/dt is proportional to (T − room temperature).
- **Implicit:** differentiate both sides; every y-term gets a dy/dx (chain rule); then solve for dy/dx. Circle: dy/dx = −x/y.

---

## Checklist: tick when done

- [ ] Drew sin x and estimated its slope at five points; saw cos x appear.
- [ ] Can explain why e is special, in one sentence.
- [ ] Did worked examples 1 to 7 myself, with my calculator in radian mode.
- [ ] Copied the derivative table onto my method card.
- [ ] Ran `find_e_again.py`, and tried printing `math.log(a)`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**cos gets the minus.** The one sign to remember: (sin x)' = cos x, but (cos x)' = **−**sin x. If you forget, picture the cos graph at x = 0: it's at the top, about to go down. Going down means a negative slope. So the minus belongs to cos.

## Study tip

**Connect new facts to old ones.** Today, 0.693 from Week 6, sin²x + cos²x = 1 from Week 5, bisection from Week 7, and the cooling tea from Week 5 all came back. A fact on its own is easy to forget. A fact that's connected to five others is held in place by all of them. When you learn something new, always ask: where have I seen this before?

---

## Revision questions

1. Differentiate: (a) sin(5x) (b) cos(3x − 1) (c) 4 tan x (d) sin x cos x
2. Differentiate: (a) e^(4x) (b) 3e^(−x) (c) e^(x³) (d) x²eˣ
3. Differentiate: (a) ln(3x + 2) (b) ln(x²) (c) eˣ/x (d) 2ˣ
4. The medicine from Week 5: M(t) = 300 × (0.5)^(t/8). Find M'(t) exactly, and M'(0). Compare with Week 7's estimate.
5. Find the gradient of y = x − sin x at x = 0 and at x = π. Where on 0 ≤ x ≤ 2π is the curve flat?
6. Use implicit differentiation to find dy/dx for x² + y² = 169, and the tangent at (5, 12).
7. Use implicit differentiation: x² − y² = 16. Find dy/dx at (5, 3).

## Homework

1. **Waves around you.** Laila's swing, a pendulum clock, the tide, the seasons. Choose one, sketch its position and its speed against time on the same axes, and mark where the speed is zero and where it's biggest.
2. **Proportional change.** Find something that changes at a rate proportional to its size: the more there is, the faster it changes (up or down). Write a sentence like "the tea cools faster when it is hotter". Is it eˣ (growth) or e^(−x) (decay)?

---

## Connections: how today links to everything else

- **Week 5:** radians, the unit circle, sin²x + cos²x = 1, e, ln, logs; the tea, the medicine, the daylight model.
- **Week 6:** sin h / h → 1 (the slope of sin at 0); (2ʰ − 1)/h → 0.693.
- **Week 7:** estimated rates with tiny h. Today: exact. **Week 3:** circle tangents (implicit).
- **Programming Week 10:** f-strings; and Week 7's functions and bisection.
- **Tomorrow:** every Week 5 model, differentiated exactly.
- **Week 12:** integration: going backwards from these derivatives.

## End of Calculus, Chapter 47

That night, after Laila was asleep, Zarak went out to the walnut tree with a torch and his notebook, and pushed the empty swing.

He counted: one swing there and back took about three seconds. He wrote x(t) = sin(2πt/3) for where the seat was, as a fraction of its furthest point. Then the derivative: (2π/3)cos(2πt/3). At t = 0, in the middle: 2π/3, about 2.1. Fastest. At t = 0.75, at the far end: cos(π/2) = 0. Stopped.

The empty swing slowed down, and stopped too, hanging still under the dark tree.

In the morning, Laila found his drawing in the dust again: two waves, one above the other, a quarter apart. She didn't scuff it out this time. She drew a small swing next to it, with a girl on it, and plaits flying out behind.

---

## A word for you before you sleep

Today you learned the derivatives of the two most important families of functions in the world: the wave (sin and cos) and natural growth (eˣ and ln x). The wave's slope is another wave; growth's slope is itself. With these, and the chain rule, you can now differentiate every function in this course. Tomorrow, the problems from Week 5 come back, the tea, the daylight, the shadow and the medicine, and this time you'll answer them exactly.

---

## Notes (hard words explained)

- **[N1] Addition formula:** a rule for the sine of a sum of two angles: sin(A + B) = sin A cos B + cos A sin B. Proved in a later course.
- **[N2] sec x (secant):** 1/cos x. So sec²x = 1/cos²x.
- **[N3] Implicit:** "not written out". An implicit equation, like x² + y² = 25, doesn't give y on its own.
- **[N4] Natural growth:** growth where the rate is proportional to the amount, like eˣ.
- **[N5] Newton's law of cooling:** a hot object cools at a rate proportional to the difference between its temperature and the room's.
