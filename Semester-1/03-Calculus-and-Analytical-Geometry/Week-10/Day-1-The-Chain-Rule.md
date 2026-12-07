# Calculus Week 10, Day 1: The Chain Rule

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Last week:** the power, sum, product and quotient rules.
- **Today:** the **chain rule** **[N2]**, for a function **inside** another function, like (3x + 1)⁵ or √(1 + x²). Then the chain rule with the product and quotient rules, and with **time** (how fast a ripple's area grows).
- **Tomorrow:** the derivatives of **sin, cos, eˣ and ln x**, and **implicit** differentiation.

## Our story: Faheem's bicycle (Calculus, Chapter 46)

On Monday, Faheem rode up to the house on a bicycle that had belonged to Uncle when Uncle was young: black, heavy, with a bell that only rang if you hit it with your hand.

"Calculus boy," he said. "Uncle says you can tell me how fast I'm going without a speedometer."

Zarak looked at the bicycle. Pedals. A big gear **[N3]** wheel at the pedals, a chain, a small gear wheel at the back. He counted the teeth: 44 at the front, 16 at the back. "Every time you turn the pedals once, the chain pulls 44 teeth round. The back wheel has 16 teeth, so it turns 44 ÷ 16 = 2.75 times."

He measured the back wheel with Baba's tape. About 2.1 metres round. "And every time the back wheel turns once, you move 2.1 metres. So every time you turn the pedals once..." He multiplied. "2.75 times 2.1. About 5.8 metres."

"So?"

"So count your pedal turns. If you turn them once a second, you're going 5.8 metres per second." He did it in his head. "About 21 kilometres an hour."

Faheem rode off down the lane, counting out loud. Zarak watched him go, and thought about the numbers: metres per wheel turn, times wheel turns per pedal turn, times pedal turns per second. A chain of rates, each one feeding the next, multiplied together.

The next morning, Madam Shazia wrote **the chain rule** on the board. Zarak almost laughed out loud.

> **Big question for you:** On a bicycle, your legs turn the pedals, the pedals turn the chain, the chain turns the wheel, and the wheel moves you. Each part only does a small job, passing the motion on to the next. Where else do you see chains like this, in nature, in a village, or in people? What happens if one link breaks?

---

## Today's goals

1. Recognise a **composite** function (a function inside a function), and name its **inside** and **outside**.
2. Use the **chain rule**: dy/dx = (dy/du) × (du/dx).
3. Differentiate powers of brackets, roots of brackets, and 1 over brackets, without expanding.
4. Combine the chain rule with the product and quotient rules.
5. Use the chain rule with **time**: how fast one thing changes because another does.

---

## Part 1: Functions inside functions

In Week 4, you met **composite** functions: f(g(x)), where g acts first (the **inside**) and f acts on the result (the **outside**).

| Function | Inside, u = | Outside, y = |
|---|---|---|
| (3x + 1)⁵ | 3x + 1 | u⁵ |
| √(1 + x²) | 1 + x² | √u |
| 1/(2x − 5)² | 2x − 5 | 1/u² = u⁻² |
| (60 − 2x)² | 60 − 2x | u² |

To differentiate (3x + 1)⁵ with last week's rules, you'd have to expand (3x + 1)⁵: five brackets multiplied together. Nobody wants that. The chain rule does it in one line.

---

## Part 2: The chain rule

> **The chain rule:** if y is a function of u, and u is a function of x, then
>
> ```
> dy     dy     du
> --  =  --  ×  --
> dx     du     dx
> ```
>
> **In words:** differentiate the **outside** (leaving the inside alone), then **multiply by the derivative of the inside**.

It's Faheem's bicycle: (metres per wheel turn) × (wheel turns per pedal turn) = metres per pedal turn. Rates multiply along a chain.

**Why it's true (a sketch):** a small change Δx makes a small change Δu, which makes a small change Δy. And

```
Δy     Δy     Δu
--  =  --  ×  --          (the Δu's cancel: it's just fractions)
Δx     Δu     Δx
```

As Δx → 0, Δu → 0 too (the inside is continuous), and each fraction becomes a derivative.

### Worked example 1: (3x + 1)⁵

```
Inside:   u = 3x + 1        du/dx = 3
Outside:  y = u⁵            dy/du = 5u⁴

dy/dx = 5u⁴ × 3 = 15(3x + 1)⁴
```

At x = 1: 15 × 4⁴ = 15 × 256 = **3840**.

**Shortcut once you're used to it:** "5 times the bracket to the 4, times the derivative of the bracket, 3."

### Worked example 2: (x² + 1)³

```
Inside:   u = x² + 1        du/dx = 2x
Outside:  y = u³            dy/du = 3u²

dy/dx = 3(x² + 1)² × 2x = 6x(x² + 1)²
```

### Worked example 3: √(1 + x²)

```
Rewrite:  y = (1 + x²)^(1/2)

Inside:   u = 1 + x²        du/dx = 2x
Outside:  y = u^(1/2)       dy/du = (1/2)u^(−1/2)

dy/dx = (1/2)(1 + x²)^(−1/2) × 2x = x/√(1 + x²)
```

At x = 2: 2/√5 ≈ **0.894**.

### Worked example 4: 1/(2x − 5)²

```
Rewrite:  y = (2x − 5)⁻²

dy/dx = −2(2x − 5)⁻³ × 2 = −4(2x − 5)⁻³ = −4/(2x − 5)³
```

At x = 3: −4/1³ = **−4**.

**The most common mistake:** forgetting to multiply by the derivative of the inside. d/dx (3x + 1)⁵ is **not** 5(3x + 1)⁴. You must multiply by 3. The inside is a link in the chain too.

---

## Part 3: The chain rule with other rules

Real functions often need **two** rules: a product or quotient on the outside, and a chain inside one of the parts. Use the u-v box, and use the chain rule to fill in u' or v'.

### Worked example 5: Mamu's tray again

Last week, you expanded V = x(60 − 2x)². Now do it without expanding.

```
u = x               u' = 1
v = (60 − 2x)²      v' = 2(60 − 2x) × (−2) = −4(60 − 2x)        (chain rule!)

dV/dx = u'v + uv'
      = (60 − 2x)² − 4x(60 − 2x)
      = (60 − 2x)[(60 − 2x) − 4x]          (take out the common factor (60 − 2x))
      = (60 − 2x)(60 − 6x)
```

dV/dx = 0 when 60 − 2x = 0 (x = 30) or 60 − 6x = 0 (**x = 10**). The same answers as last week, and the answer comes out **already factorised**. Taking out a common factor is often the key step after the chain rule.

### Worked example 6: product and chain

y = x(2x + 1)³

```
u = x               u' = 1
v = (2x + 1)³       v' = 3(2x + 1)² × 2 = 6(2x + 1)²

dy/dx = (2x + 1)³ + 6x(2x + 1)²
      = (2x + 1)²[(2x + 1) + 6x]          (common factor (2x + 1)²)
      = (2x + 1)²(8x + 1)
```

At x = 1: 3² × 9 = **81**.

### Worked example 7: quotient and chain

y = x/√(x² + 1)

```
u = x                   u' = 1
v = (x² + 1)^(1/2)      v' = (1/2)(x² + 1)^(−1/2) × 2x = x/√(x² + 1)

dy/dx = (u'v − uv')/v²
      = (√(x² + 1) − x · x/√(x² + 1)) / (x² + 1)
```

Multiply the top and bottom by √(x² + 1) to clear the small fraction:

```
      = ((x² + 1) − x²) / (x² + 1)^(3/2)
      = 1/(x² + 1)^(3/2)
```

At x = 1: 1/2^(3/2) ≈ **0.354**.

> 💭 **Pause and think:** Worked example 7 started messy and ended very simply: 1/(x² + 1)^(3/2). Mathematicians often say that a messy answer is a sign you haven't finished. Is that true outside mathematics? When something in your life looks complicated, is there sometimes a simpler truth underneath, if you keep working at it?

---

## Part 4: The chain rule with time

Often, something depends on x, and x itself is changing with **time**. Then the chain rule says:

```
dy     dy     dx
--  =  --  ×  --
dt     dx     dt
```

How fast y changes = (how much y changes per unit of x) × (how fast x changes).

### Worked example 8: a ripple in the spring

Zarak drops a pebble into the still pool at the spring. A circular ripple spreads out, its radius growing at **0.5 m per second**. How fast is the **area** inside the ripple growing when the radius is 3 m?

```
A = πr²             dA/dr = 2πr
dr/dt = 0.5 m/s

dA/dt = dA/dr × dr/dt = 2πr × 0.5 = πr

At r = 3:   dA/dt = 3π ≈ 9.42 m² per second
```

**What it means:** even though the radius grows **steadily**, the area grows **faster and faster**, because the ripple's edge (2πr, the circumference **[N4]**) gets longer. Each new ring of water is longer than the last. (It's Baba's lambs' pen again, in a circle!)

This kind of problem is called **related rates** [N1]. You'll do more in Week 11.

---

## Lab: The chain rule as text (Programming Week 10: strings)

This week in Programming you're learning about **strings**. Here's a program that writes the chain rule out as text, and then checks it with numbers.

```python
# chain.py
# The derivative of y = (ax + b)ⁿ by the chain rule, checked with a chord.

a = int(input("a = "))
b = int(input("b = "))
n = int(input("n = "))
x = float(input("At x = "))

def y(x):
    return (a * x + b) ** n

inside = f"({a}x + {b})"
print("y     = " + inside + "^" + str(n))
print("dy/dx = " + str(n) + " × " + inside + "^" + str(n - 1) + " × " + str(a))

rule = n * (a * x + b) ** (n - 1) * a
h = 0.000001
chord = (y(x + h) - y(x)) / h
print(f"At x = {x}: the rule gives {rule:.3f}, a chord gives {chord:.3f}")
```

**Run it** with a = 3, b = 1, n = 5, x = 1. You should see:

```
y     = (3x + 1)^5
dy/dx = 5 × (3x + 1)^4 × 3
At x = 1.0: the rule gives 3840.000, a chord gives 3840.006
```

**Then run it** with a = 2, b = −5, n = −2, x = 3 (worked example 4). You'll see `(2x + -5)`, which looks ugly.

**Try:** use an `if` to build the inside string properly: if b is negative, write `(2x - 5)` instead of `(2x + -5)`. (Hint: `abs(b)` gives 5.)

---

## Summary (read twice)

- **Composite function:** **[N5]** a function inside a function. Name the **inside** (u) and the **outside**.
- **Chain rule:** dy/dx = dy/du × du/dx. Differentiate the outside (leave the inside alone), **times the derivative of the inside**.
- (ax + b)ⁿ → n(ax + b)ⁿ⁻¹ × a. Roots and fractions: rewrite as powers first.
- **With other rules:** use the u-v box, and the chain rule for u' or v'. Then **take out common factors**.
- **With time:** dy/dt = dy/dx × dx/dt. A steadily growing radius makes the area grow faster and faster.

---

## Checklist: tick when done

- [ ] Can name the inside and outside of each function in the Part 1 table.
- [ ] Can explain the chain rule with Faheem's bicycle.
- [ ] Did worked examples 1 to 8 myself, on paper, before looking.
- [ ] Ran `chain.py` twice, and fixed the `+ -5` with an `if`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Say "times the inside" out loud.** For the first week of the chain rule, every time you differentiate a bracket, say (quietly!) "...times the derivative of the inside". It's the step everybody forgets. After a week, your hand will do it without your mouth.

## Study tip

**Check with an easy case.** If you're not sure about a chain rule answer, try a case you can do another way. (2x)³: chain rule gives 3(2x)² × 2 = 24x². Expanding: 8x³, derivative 24x². ✓ If the rule works on the easy case, you've probably understood it.

---

## Revision questions

1. Name the inside and outside, then differentiate: (a) (2x − 7)⁴ (b) (x³ + 1)⁵ (c) (1 − 4x)³
2. Differentiate: (a) √(3x + 1) (b) 1/(x² + 4) (c) 6/(5 − x)²
3. Differentiate y = (x² − 3x)⁴, and find the gradient at x = 1.
4. Use the product and chain rules: y = x²(3x − 1)⁴. Take out common factors.
5. Use the quotient and chain rules: y = (2x + 1)²/(x − 1).
6. Find the equation of the tangent to y = √(x² + 9) at x = 4.
7. A square ink stain on a cloth grows so that its side increases by 0.2 cm per minute. How fast is its area growing when the side is 5 cm?

## Homework

1. **Chains of rates.** Find a chain of three rates in your life, like Faheem's bicycle. (Rupees per kilo × kilos per sack × sacks per week. Litres per bucket × buckets per trip × trips per day.) Write it as a chain rule, with units, and see the units cancel.
2. **Gears.** If you can find a bicycle, count the teeth on the front and back gears, measure the back wheel, and work out how far it goes for one turn of the pedals.

---

## Connections: how today links to everything else

- **Week 4:** composite functions, inside and outside. **Week 9:** the power, product and quotient rules: used inside every chain.
- **Week 3:** circles (the ripple). **Week 9 Day 3:** the lambs' pen and Mamu's tray.
- **Programming Week 10:** strings, `+` to join them, `str()`.
- **Tomorrow:** the chain rule makes sin(3x), e^(−0.1t) and ln(x² + 1) easy.
- **Week 11:** related rates and optimisation. **Week 12:** integration by substitution: the chain rule backwards.

## End of Calculus, Chapter 46

Faheem came back an hour later, red in the face.

"I counted," he said. "Down the lane and back to the shop: two hundred and forty pedal turns. It took me two minutes."

Zarak worked it out on the wall with a stone. 240 turns in 120 seconds: 2 turns per second. 5.8 metres per turn. "11.6 metres per second. That's..." He multiplied by 3.6. "Nearly 42 kilometres an hour."

Faheem's face went from red to proud. "Forty-two!"

"Down the hill," said Zarak. "Most of it was down the hill."

"The bus from Daggar only gets to forty-three," said Faheem, ignoring this completely. And he rode off to tell everyone he was nearly as fast as a bus.

---

## A word for you before you sleep

Today, the last of the big differentiation rules: the chain rule. With it, you can differentiate any function built from other functions, however deep they're nested, one link at a time. It's also the most **used** rule in all of calculus: in physics, in economics, and inside every machine that learns. Tomorrow, the chain rule meets the wave and the growth curve: sin, cos, eˣ and ln x.

---

## Notes (hard words explained)

- **[N1] Related rates:** problems where two quantities are linked, and you find how fast one changes from how fast the other changes.
- **[N2] Chain rule:** the rule for differentiating a composite function: dy/dx = dy/du × du/dx.
- **[N3] Gear:** a wheel with teeth that turns another wheel (directly or with a chain).
- **[N4] Circumference:** the distance around a circle: 2πr.
- **[N5] Composite function:** a function made by putting one function inside another, like f(g(x)).
