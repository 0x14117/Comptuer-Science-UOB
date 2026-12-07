# Calculus Week 12, Day 1: Antiderivatives

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, a calculator, Thonny, your method card with the derivative table

---

## Yesterday, today, tomorrow

- **Last week:** what the derivative can do: maximums and minimums, the best fence and tin, curve sketching, Newton's method, related rates.
- **Today:** calculus goes **backwards**. If you know the derivative, can you find the function? This is called an **antiderivative** **[N1]**, or an **integral** **[N2]**. The rules, the mysterious **+ C**, and how to find C.
- **Tomorrow:** **integration by substitution**: the chain rule, backwards.

## Our story: Think of a number (Calculus, Chapter 56)

On Sunday evening, Laila had a new trick, and she was doing it to everybody.

"Think of a number," she said to Zarak. "Don't tell me. Double it. Add ten. Halve it. Take away the number you first thought of."

Zarak did it in his head. 7. 14. 24. 12. 5.

"Five!" said Laila, triumphantly.

"How did you know?"

"I always know." She looked very pleased. Then, because she couldn't keep a secret for long: "It's always five. The doubling and the halving cancel. The number you thought of goes away. Only the ten is left, and half of ten is five."

Zarak thought about it. "So you can undo the steps."

"Some of them. I can't tell what your number **was**. Only what's left."

That gave Zarak an idea. "Now you think of a function," he said. "Differentiate it. Tell me the answer, and I'll tell you what you thought of."

Laila had been listening to the derivative chant for two weeks. She thought hard, whispering. "x squared. Two x. The answer is two x."

"Two x," said Zarak. "So you thought of... x squared."

"Yes!"

Shahzeb, who'd been listening, put his hand up. "My turn. I thought of a function. The derivative is two x."

"x squared."

"**No**," said Shahzeb, delighted. "x squared **plus seven**."

Zarak opened his mouth, and closed it again. Shahzeb was right. The 7 disappears when you differentiate. Just like Laila's number disappearing in her trick. Going forwards, it vanishes. Going backwards, you can never get it back.

"Plus something," Zarak said slowly. "When you go backwards, you always have to say: plus something. Because you can't know."

"Plus **seven**," said Shahzeb.

> **Big question for you:** When you differentiate, the constant disappears, and when you go backwards, you can't know what it was. Some things in life can be undone, and some can't, completely. Can you think of something that can only be **partly** undone? What information is lost for ever?

---

## Today's goals

1. Understand an **antiderivative**: a function F whose derivative is f.
2. Understand why every antiderivative has a **+ C**, and what the family of curves **[N3]** looks like.
3. Use the notation **∫ f(x) dx**.
4. Integrate powers, sums, roots and fractions, and the table functions (eˣ, 1/x, sin, cos).
5. Find **C** from a starting value **[N4]**, and go from acceleration to velocity to position.
6. Store a polynomial in a **dictionary**, and differentiate and integrate it in Python.

---

## Part 1: Going backwards

Differentiation goes **from** a function **to** its rate:

```
       differentiate
F(x)  ─────────────→  f(x)
      ←─────────────
      antidifferentiate
```

An **antiderivative** of f(x) is a function F(x) whose derivative is f(x): **F'(x) = f(x)**.

To find one, ask: "**what did I differentiate to get this?**"

| f(x) | Ask: what gives this? | Antiderivative F(x) | Check: F'(x) |
|---|---|---|---|
| 2x | x² gives 2x | x² | 2x ✓ |
| 3x² | x³ gives 3x² | x³ | 3x² ✓ |
| cos x | sin x gives cos x | sin x | cos x ✓ |
| eˣ | eˣ gives eˣ | eˣ | eˣ ✓ |
| 5 | 5x gives 5 | 5x | 5 ✓ |

**Always check** by differentiating your answer. You should get back what you started with. It's the best safety net in all of calculus: you can **always** check an antiderivative.

> 💭 **Pause and think:** Differentiating is like following a recipe. Antidifferentiating is like tasting a dish and working out the recipe. Which is harder? Why?

---

## Part 2: The + C

From Shahzeb's game: x², x² + 7, x² − 3 and x² + 100 **all** have derivative 2x. The constant disappears.

So the antiderivative of 2x is not one function. It's a **family**:

```
F(x) = x² + C,   where C is any constant
```

C is called the **constant of integration** **[N5]**. Every member of the family is the same curve, moved **up or down**:

```
   y          x² + 4
   |      \   /
   |   \   \_/  x² + 2
   |    \   _
   |  \  \_/   x²
   |   \  _
   |    \/     x² − 2
   +---------------- x
```

They're all parallel: at any x, they have the **same gradient** (2x). Only their height is different.

### The notation

We write the family of antiderivatives like this:

```
∫ 2x dx = x² + C
```

Read it as "**the integral of 2x, d-x, is x squared plus C**".

- **∫** is a long S, for **sum**. (Next week, you'll see why: an integral adds up tiny pieces.)
- **2x** is the function you're integrating (the **integrand** **[N6]**).
- **dx** says x is the variable. Think of ∫ and dx as the two slices of bread in a sandwich, with the function in the middle.

**Never forget the + C.** Without it, the answer is incomplete. In a quiz, it costs a mark.

---

## Part 3: The rules

### The power rule, backwards

Differentiating: (xⁿ)' = nxⁿ⁻¹. Bring the power down, then take one off.

Backwards, do the opposite, in the opposite order: **add one to the power, then divide by the new power**.

```
∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C        (for any n except n = −1)
```

Check: differentiate xⁿ⁺¹/(n + 1). You get (n + 1)xⁿ/(n + 1) = xⁿ ✓.

### Worked example 1: powers

```
∫ x³ dx   = x⁴/4 + C
∫ x⁷ dx   = x⁸/8 + C
∫ 1 dx    = ∫ x⁰ dx = x¹/1 + C = x + C
∫ x⁻³ dx  = x⁻²/(−2) + C = −1/(2x²) + C
```

Careful with negative powers: −3 + 1 = −2, not −4.

### Constant multiples and sums

Just like differentiating: numbers in front stay, and you can do each term separately.

```
∫ k f(x) dx = k ∫ f(x) dx
∫ [f(x) ± g(x)] dx = ∫ f(x) dx ± ∫ g(x) dx
```

(One + C at the end is enough for the whole thing.)

### Worked example 2: a polynomial

```
∫ (6x² − 4x + 5) dx = 6 × x³/3 − 4 × x²/2 + 5x + C
                    = 2x³ − 2x² + 5x + C
```

Check: (2x³ − 2x² + 5x + C)' = 6x² − 4x + 5 ✓

### Worked example 3: rewrite first

Just like Week 9: roots and fractions become **powers** first.

```
∫ √x dx = ∫ x^(1/2) dx = x^(3/2) / (3/2) + C = ⅔ x^(3/2) + C = ⅔ x√x + C

∫ 4/x³ dx = ∫ 4x⁻³ dx = 4 × x⁻²/(−2) + C = −2x⁻² + C = −2/x² + C

∫ (x² + 1)/x² dx = ∫ (1 + x⁻²) dx = x + x⁻¹/(−1) + C = x − 1/x + C
```

Dividing by 3/2 is the same as multiplying by 2/3.

**Warning:** there is no product rule or quotient rule for integrals. ∫ x × x dx is **not** (x²/2)(x²/2). Multiply out first: ∫ x² dx = x³/3 + C.

### The table, backwards

Read the derivative table from right to left:

| Derivative table | So, integrating |
|---|---|
| (sin x)' = cos x | ∫ cos x dx = sin x + C |
| (cos x)' = −sin x | ∫ sin x dx = **−cos x** + C |
| (eˣ)' = eˣ | ∫ eˣ dx = eˣ + C |
| (e^(kx))' = ke^(kx) | ∫ e^(kx) dx = **(1/k)** e^(kx) + C |
| (ln x)' = 1/x | ∫ 1/x dx = ln\|x\| + C |

Notes:

- **∫ sin x dx = −cos x.** The minus is there because (−cos x)' = −(−sin x) = sin x ✓. This sign is the most common mistake in the whole topic.
- **∫ e^(kx) dx: divide by k.** Differentiating multiplies by k, so integrating divides. ∫ e^(3x) dx = ⅓e^(3x) + C. Check: (⅓e^(3x))' = ⅓ × 3e^(3x) = e^(3x) ✓.
- **∫ 1/x dx = ln|x|.** This is the "n = −1" case that the power rule can't do (it would divide by zero). The |x| (absolute value, Week 2) lets x be negative too.
- In the same way: ∫ cos(kx) dx = (1/k) sin(kx) + C and ∫ sin(kx) dx = −(1/k) cos(kx) + C.

### Worked example 4: the table

```
∫ (3 cos x + 2 sin x) dx = 3 sin x − 2 cos x + C

∫ (e^(2x) + 1/x) dx = ½e^(2x) + ln|x| + C

∫ 4 cos(2x) dx = 4 × ½ sin(2x) + C = 2 sin(2x) + C

∫ 6/x dx = 6 ln|x| + C
```

> 💭 **Pause and think:** Laila's trick lost your number. Differentiating loses the constant. Can you think of anything else that differentiating loses? (Hint: is there anything else that differentiates to zero? Only constants. So the + C is the **only** thing lost. That's why one C is enough.)

---

## Part 4: Finding C

Sometimes you know **one point** on the curve. Then you can find C, and pick the one member of the family that goes through that point.

### Worked example 5: a curve through a point

A curve has gradient dy/dx = 3x² − 4, and passes through (2, 5). Find its equation.

```
y = ∫ (3x² − 4) dx = x³ − 4x + C
At (2, 5):  5 = 8 − 8 + C
            C = 5
y = x³ − 4x + 5
```

Check: at x = 2, y = 8 − 8 + 5 = 5 ✓, and dy/dx = 3x² − 4 ✓.

### Worked example 6: Imran's stone, backwards

In Week 7, Imran threw a stone straight up, and you were **given** its height, y = 20t − 5t², and found its velocity and acceleration by differentiating.

Now go backwards. All you know is:

- Gravity pulls it down: its acceleration is **a = −10 m/s²** (always, near the ground).
- He threw it upwards at **20 m/s**: v(0) = 20.
- It started at ground level: y(0) = 0.

**Step 1: velocity.** Velocity is the antiderivative of acceleration:

```
v(t) = ∫ −10 dt = −10t + C₁
v(0) = 20:  20 = 0 + C₁,  so C₁ = 20
v(t) = 20 − 10t
```

**Step 2: height.** Height is the antiderivative of velocity:

```
y(t) = ∫ (20 − 10t) dt = 20t − 5t² + C₂
y(0) = 0:  0 = 0 − 0 + C₂,  so C₂ = 0
y(t) = 20t − 5t²
```

Exactly Week 7's formula. And this time, you **built** it from just three facts: gravity, the throw, and the start.

```
         differentiate          differentiate
height  ──────────────→ velocity ──────────────→ acceleration
y(t)    ←────────────── v(t)    ←────────────── a(t)
          integrate               integrate
          (+ starting height)     (+ starting speed)
```

Each time you go backwards, you need **one** starting fact to find C.

> 💭 **Pause and think:** This is how engineers and scientists use calculus every day. They rarely know the formula for **where** something is. They know the **forces** on it (which give the acceleration) and how it **started**. Integration builds the rest. A rocket's path, a ball's flight, a car's braking: all built backwards from the acceleration.

### Worked example 7: Uncle's tank filling

Water flows into Uncle's tank at a rate of r(t) = 40 − 2t litres per minute (the pressure drops as the village pipe empties). The tank had 100 litres at t = 0. How much is in it after 10 minutes?

```
V(t) = ∫ (40 − 2t) dt = 40t − t² + C
V(0) = 100:  C = 100
V(t) = 40t − t² + 100
V(10) = 400 − 100 + 100 = 400 litres
```

From a **rate**, we found an **amount**. That's what integration is for.

---

## Lab: Polynomials in a dictionary (Programming Week 12: dictionaries)

In Programming this week, you learned **dictionaries**: keys and values. A polynomial is a perfect dictionary: the **key** is the power, and the **value** is the number in front.

```
2x³ − 4x + 5   →   {3: 2, 1: -4, 0: 5}
```

(The 5 is 5x⁰, so its key is 0.)

Open Thonny. Type this program and save it as `poly.py`:

```python
# poly.py
# A polynomial as a dictionary: {power: number in front}
# {3: 2, 1: -4, 0: 5} means 2x³ − 4x + 5

def show(p):
    text = ""
    for power in sorted(p, reverse=True):
        text = text + " + " + str(p[power]) + "x^" + str(power)
    return text[3:]          # cut off the first " + "

def derivative(p):
    d = {}
    for power, number in p.items():
        if power != 0:                       # a constant disappears
            d[power - 1] = number * power
    return d

def antiderivative(p):
    a = {}
    for power, number in p.items():
        a[power + 1] = round(number / (power + 1), 4)
    return a

f = {3: 2, 1: -4, 0: 5}
print("f(x)            =", show(f))
print("f'(x)           =", show(derivative(f)))
F = antiderivative(f)
print("F(x)            =", show(F), "+ C")
print("F'(x)           =", show(derivative(F)))
```

You should see:

```
f(x)            = 2x^3 + -4x^1 + 5x^0
f'(x)           = 6x^2 + -4x^0
F(x)            = 0.5x^4 + -2.0x^2 + 5.0x^1 + C
F'(x)           = 2.0x^3 + -4.0x^1 + 5.0x^0
```

Read the last line: differentiating the antiderivative gives back f(x) (with decimals). The check works.

Look at the two functions side by side:

- `derivative`: new power = power − 1, new number = number × power. The **constant** (power 0) is dropped: that's the lost information.
- `antiderivative`: new power = power + 1, new number = number ÷ (power + 1). Nothing can bring the constant back, so we print "+ C".

**Your turn:**

1. Use `poly.py` to integrate 6x² − 4x + 5 (Worked example 2). Type it as a dictionary. Does it match?
2. Differentiate `f` twice: `derivative(derivative(f))`. Then integrate it twice. Do you get back to f? What's missing?
3. **Challenge:** the output is ugly: "+ -4x^1" and "x^0". Improve `show` so it prints `2x^3 - 4x + 5`. (Hints: if the number is negative, write " - " and the number without its minus sign (`abs`); if the power is 1, write just "x"; if the power is 0, write just the number.)
4. **Think:** why would `antiderivative` crash for the power −1? Which rule of integration does that match?

**Mark your lab (out of 10):**

- 3 marks: `poly.py` runs and gives the output above.
- 2 marks: you checked Worked example 2 with it.
- 2 marks: you did question 2 and explained what was missing.
- 3 marks: you improved `show` (question 3), or answered question 4 clearly.

---

## Summary (read twice)

- An **antiderivative** of f is a function F with **F' = f**. Ask: "what did I differentiate to get this?"
- Every antiderivative has a **+ C** (the constant disappeared when you differentiated). The answers are a family of parallel curves.
- **∫ f(x) dx = F(x) + C**. ∫ is a long S, for sum.
- **Power rule:** ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1): add one, divide by the new power. **Rewrite** roots and fractions as powers first. **Multiply out** products first.
- **The table backwards:** ∫ cos x = sin x; ∫ sin x = **−**cos x; ∫ eˣ = eˣ; ∫ e^(kx) = e^(kx)/k; ∫ 1/x = ln|x|. Always + C.
- **Always check** by differentiating your answer.
- **Finding C:** put in one known point. Acceleration → velocity → position, with one starting fact each time.

## Checklist: tick when done

- [ ] Played Laila's "think of a number" game and Shahzeb's "+ seven" game with someone.
- [ ] Can say why there's a + C, and draw the family of curves for x² + C.
- [ ] Integrated powers, sums, roots and fractions (Worked examples 1–3).
- [ ] Wrote the backwards table on my method card, with the minus on −cos x.
- [ ] Found C for a curve through a point, and built Imran's stone from a = −10.
- [ ] Ran `poly.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Check every antiderivative by differentiating.** It takes ten seconds, and it catches nearly every mistake: a wrong power, a wrong divide, a missing minus on −cos x. Differentiation is the easy direction, so use it to check the hard one. Write a small ✓ next to each answer you've checked.

## Study tip

**Say both directions.** When you chant the derivative table, add the backwards line: "sin goes to cos; so cos comes from sin. Cos goes to minus sin; so sin comes from minus cos." Saying both directions together makes the table work both ways in your head.

---

## Revision questions

1. Find: (a) ∫ x⁵ dx (b) ∫ 8x³ dx (c) ∫ 7 dx (d) ∫ x⁻⁴ dx
2. Find: ∫ (3x² + 4x − 1) dx. Check your answer by differentiating.
3. Rewrite first, then integrate: (a) ∫ 6√x dx (b) ∫ 2/x² dx (c) ∫ x(x + 3) dx (d) ∫ (x³ + 2)/x² dx
4. Find: (a) ∫ 5 cos x dx (b) ∫ 2 sin x dx (c) ∫ e^(4x) dx (d) ∫ 3/x dx
5. Find: (a) ∫ cos(3x) dx (b) ∫ sin(x/2) dx (c) ∫ (eˣ − e^(−x)) dx
6. A curve has dy/dx = 4x − 3 and passes through (1, 6). Find its equation.
7. A stone is dropped (starting speed 0) from the top of a 45 m cliff. Its acceleration is −10 m/s². Find v(t) and its height y(t). When does it hit the ground?

## Homework

1. **Backwards in life.** Find three things where you know a **rate** and want an **amount**: litres per minute and a full bucket; rupees per day and savings at the end of the month; kilometres per hour and the distance home. For each, what's the "+ C" (the starting amount)?
2. **The game.** Play Shahzeb's game with someone in your family who has done some maths: think of a function, differentiate it, give them the answer. Can they find your function? Can they find your C?

---

## Connections: how today links to everything else

- **Week 2:** absolute value, in ln|x|. **Week 5:** eˣ and ln x.
- **Week 7:** Imran's stone, now built backwards. **Week 9:** the power rule. **Week 10:** the derivative table, read backwards.
- **Programming Week 12:** a polynomial as a dictionary.
- **Tomorrow:** the chain rule backwards (substitution).
- **Week 13:** the definite integral: why ∫ means "sum", and the **area** under a curve. Baba's field.
- **Physics:** from force to acceleration to velocity to position: integration twice.

## End of Calculus, Chapter 56

At dinner, Shahzeb was still playing.

"I'm thinking of a function," he announced to Bibi. "Its derivative is zero."

Bibi, who had not studied calculus, and had just made dinner for the whole family, said, "Is it the dal?"

"It's **seven**," said Shahzeb. "Seven's derivative is zero. Because seven never changes."

"Like your grandmother," said Baba.

Everybody laughed, and Bibi threw a piece of bread at him. But Zarak sat thinking about it afterwards. Seven never changes, so its rate is zero. And if you only know the rate, you know how a thing **changes**, but never where it **started**. For that, someone has to tell you. Laila's trick needed his first number. The stone needed its first speed. The tank needed its first hundred litres.

The rate tells you the journey. Only the start tells you where you are.

---

## A word for you before you sleep

Today you started the second half of calculus. Differentiation took a function and found its rate. Integration takes a rate and finds the function, the amount, the position. The rules look like the old ones, turned round. Tomorrow, the chain rule turned round. And next week, a surprise: the same ∫ will find the area of Baba's curved field.

---

## Notes (hard words explained)

- **[N1] Antiderivative:** a function whose derivative is the one you were given; going backwards.
- **[N2] Integral / integration:** another name for the antiderivative and for finding it. Next week, it will also mean "adding up tiny pieces".
- **[N3] Family of curves:** many curves with the same shape, each moved up or down.
- **[N4] Initial condition:** a fact about the start (like v(0) = 20), used to find C.
- **[N5] Constant of integration:** the + C; the starting value that is lost when you differentiate.
- **[N6] Integrand:** the function inside the integral sign, the one you are integrating.
