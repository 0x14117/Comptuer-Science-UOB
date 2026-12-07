# Calculus Week 9, Day 2: The Product and Quotient Rules

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the power rule (proved with Khayyam's triangle), the constant multiple and sum rules, tangents, normals and the second derivative.
- **Today:** the **product rule** **[N2]** for f(x)·g(x), and the **quotient rule** for f(x)/g(x). Why they're true, how to use them, and how to choose the right rule.
- **Tomorrow:** the problem class: Uncle's prices, Ustad Gul's cost per cup, a new pen for the lambs, and the bus.

## Our story: Uncle's question (Calculus, Chapter 42)

On Tuesday evening, Uncle called Zarak over to the counter of the shop, where he was frowning at a notebook full of numbers.

"You're the calculus boy now," he said. "Tell me something. Since Faheem's video, more people come to the shop. So last month I put up the price of basmati rice, a little: five rupees a month. Now I sell less of it. Ten kilos a month less." He tapped the notebook. "Am I earning more from the rice, or less?"

Zarak looked at the numbers. Price: Rs 120 a kilo, going **up** by Rs 5 a month. Sales: 300 kilos a month, going **down** by 10 kilos a month.

"The money from rice is price times kilos," he said slowly. "And **both** of them are changing. One's going up, one's going down."

"So which wins?"

"I don't know yet," said Zarak honestly. "We learned yesterday that if you **add** two things, you add how fast they change. But when you **multiply**..." He stopped. "I'll find out tomorrow. We're doing it in class."

Uncle laughed. "Tomorrow, then. If the answer is 'less', I'll put the price back down, and you can tell Faheem it was calculus."

The next morning, Madam Shazia wrote on the board: **d/dx (u·v) = ?** And Zarak, for the first time in nine weeks, knew exactly why he needed the answer before she gave it.

> **Big question for you:** Uncle raised his price and sold less. Sometimes in life, two things change at once and pull in opposite directions: more money but less free time; a better job but further from home. How do you decide whether, overall, you're better off? Can you put a number on it, or is it something else?

---

## Today's goals

1. Explain, with a picture, why the derivative of a product is **not** the product of the derivatives.
2. Use the **product rule**: (uv)' = u'v + uv'.
3. Use the **quotient rule**: (u/v)' = (u'v − uv')/v².
4. Choose the best method: expand, divide, product rule or quotient rule.
5. Use the product rule for real rates: two things changing at once.

---

## Part 1: The product rule

### Why it isn't just u' × v'

Think of a **rectangle**: width u, height v, area A = uv. Now let **both** sides grow a little: u grows by Δu [N1], and v grows by Δv. How much does the area grow?

```
          u                Δu
    +-----------------+--------+
    |                 |        |
 Δv |     u·Δv        | Δu·Δv  |   ← a thin strip on top, and a tiny corner
    +-----------------+--------+
    |                 |        |
    |                 |        |
  v |     u·v         |  v·Δu  |   ← a thin strip on the side
    |  (the old area) |        |
    |                 |        |
    +-----------------+--------+
```

```
New area − old area = v·Δu + u·Δv + Δu·Δv
```

Two thin strips, and a tiny corner. Divide by Δx and let Δx → 0. The strips become **v·u'** and **u·v'**. The corner, Δu·Δv, is so tiny (small × small) that it disappears in the limit.

> **The product rule:** if y = u·v, then dy/dx = u'v + uv'
>
> **In words:** the first's derivative times the second, **plus** the first times the second's derivative.

The wrong answer, u' × v', is just the **corner**: the tiny bit that vanishes. That's why it's so wrong.

### Worked example 1: check it against expanding

y = (x² + 1)(3x − 2)

```
u = x² + 1      u' = 2x
v = 3x − 2      v' = 3

dy/dx = u'v + uv'
      = 2x(3x − 2) + (x² + 1)(3)
      = 6x² − 4x + 3x² + 3
      = 9x² − 4x + 3
```

**Check by expanding first:** y = 3x³ − 2x² + 3x − 2, so dy/dx = 9x² − 4x + 3. ✓ The same.

**Method:** write u, u', v, v' in a little box **first**. Then put them into the rule.

### Worked example 2

y = (2x + 1)(x³ − x)

```
u = 2x + 1      u' = 2
v = x³ − x      v' = 3x² − 1

dy/dx = 2(x³ − x) + (2x + 1)(3x² − 1)
      = 2x³ − 2x + 6x³ − 2x + 3x² − 1
      = 8x³ + 3x² − 4x − 1
```

### Worked example 3: when expanding is awkward

y = √x (x² + 4). Find the gradient at x = 4.

```
u = √x = x^(1/2)       u' = 1/(2√x)
v = x² + 4             v' = 2x

dy/dx = (x² + 4)/(2√x) + √x · 2x

At x = 4:  (16 + 4)/(2 × 2) + 2 × 2 × 4 = 20/4 + 16 = 5 + 16 = 21
```

The gradient at x = 4 is **21**.

---

## Part 2: The quotient rule

For a fraction y = u/v, where u and v are both functions of x:

> **The quotient rule:** if y = u/v, then dy/dx = (u'v − uv') / v²
>
> **In words** (the old way to remember it): "**low d-high, minus high d-low, over the square of what's below.**"
> (low = v, the bottom; high = u, the top; "d" = derivative of.)

**The order matters**: it's a **minus**, so u'v comes **first**. (In the product rule, with a plus, the order didn't matter.)

### Why it's true (using the product rule)

```
y = u/v,   so   u = y·v
Differentiate both sides with the product rule:
     u' = y'v + yv'
Solve for y':
     y' = (u' − yv')/v
Replace y with u/v:
     y' = (u' − (u/v)v')/v = (u'v − uv')/v²      (multiply top and bottom by v)
```

### Worked example 4

y = (2x + 1)/(x − 3)

```
u = 2x + 1      u' = 2
v = x − 3       v' = 1

dy/dx = (u'v − uv')/v²
      = (2(x − 3) − (2x + 1)(1)) / (x − 3)²
      = (2x − 6 − 2x − 1) / (x − 3)²            (minus before the bracket!)
      = −7/(x − 3)²
```

The gradient is **always negative** (a negative number over a square), so the curve goes down everywhere. And it blows up at x = 3: the vertical asymptote.

### Worked example 5

y = x²/(x + 1)

```
u = x²          u' = 2x
v = x + 1       v' = 1

dy/dx = (2x(x + 1) − x²(1)) / (x + 1)²
      = (2x² + 2x − x²) / (x + 1)²
      = (x² + 2x) / (x + 1)²
```

**Leave the bottom as (x + 1)².** Don't expand it: it's more useful as a square (you can see it's never negative, and where it's zero).

### Worked example 6: a tangent

Find the tangent to y = 1/(x² + 1) at x = 1.

```
u = 1           u' = 0
v = x² + 1      v' = 2x

dy/dx = (0 × (x² + 1) − 1 × 2x)/(x² + 1)² = −2x/(x² + 1)²

At x = 1:   y = 1/2,     dy/dx = −2/(2²) = −1/2
Tangent:    y − 1/2 = −(1/2)(x − 1)
            y = −x/2 + 1
```

---

## Part 3: Which method?

Before you start, choose. The fastest correct method is the best one.

| The function | Best method | Example |
|---|---|---|
| Powers of x added together | Power rule, term by term | 3x⁴ − 2x + 5 |
| Roots or 1/x... | Rewrite as powers, then power rule | 4/x³ + √x |
| Product of two **short** brackets | Expand, then power rule (or product rule) | (x + 2)(x − 5) |
| Product that's **awkward** to expand | Product rule | √x (x² + 4) |
| Fraction with a **single term** on the bottom | Divide each term, then power rule | (x³ + 5x)/x |
| Fraction with **more than one term** on the bottom | Quotient rule | (2x + 1)/(x − 3) |

### Worked example 7: two ways, same answer

y = (x² + 3)/x

**Way 1: divide first.**
```
y = x + 3/x = x + 3x⁻¹
dy/dx = 1 − 3x⁻² = 1 − 3/x²
```

**Way 2: quotient rule.**
```
dy/dx = (2x · x − (x² + 3) · 1)/x² = (x² − 3)/x² = 1 − 3/x²
```

The same. Way 1 is quicker.

> 💭 **Pause and think:** There are often several correct ways to solve a problem, and some are faster than others. Mamu says a good builder doesn't just know how to use every tool; he knows which tool to pick up **first**. In your studies, do you spend time choosing the method before you start, or do you just start with the first one you think of?

---

## Part 4: Two things changing at once

Back to Uncle's rice. Let t be the time in months.

```
p(t) = price per kg (Rs)        p = 120,   p' = +5 Rs per month
n(t) = kg sold per month        n = 300,   n' = −10 kg per month
R(t) = p · n = money from rice per month
```

By the product rule:

```
R' = p'n + pn'
   = 5 × 300 + 120 × (−10)
   = 1500 − 1200
   = +300 Rs per month (per month)
```

**R' is positive: Uncle's money from rice is still going up**, by about Rs 300 more each month. The price rise adds Rs 1,500; the lost sales take away Rs 1,200. The price rise wins, for now.

But notice: as the price keeps rising, sales may fall faster. The day that p'n + pn' becomes **negative**, Uncle should stop raising the price. (In Week 11, you'll find the **best** price exactly.)

### Ustad Gul's cost per cup (quotient rule)

From Week 2: each cup of tea costs Ustad Gul Rs 25 to make, plus Rs 300 a day for gas. For x cups a day, the total cost is C = 300 + 25x, and the **average cost per cup** **[N3]** is

```
A(x) = (300 + 25x)/x

u = 300 + 25x     u' = 25
v = x             v' = 1

A'(x) = (25x − (300 + 25x))/x² = −300/x²
```

A'(x) is always **negative**: the more cups he sells, the cheaper each cup becomes (the gas is shared between more cups). At 50 cups, A'(50) = −300/2500 = **−0.12 Rs per cup**, for each extra cup. (You could also divide first: A = 300/x + 25, A' = −300/x². Same answer, quicker!)

---

## Lab: Checking the rules (Programming Week 9: lists)

```python
# product_quotient.py
# Check the product rule and the quotient rule against chords.

def p(x):
    return (x ** 2 + 1) * (3 * x - 2)

def p_rule(x):
    return 2 * x * (3 * x - 2) + (x ** 2 + 1) * 3

def q(x):
    return (2 * x + 1) / (x - 3)

def q_rule(x):
    return -7 / (x - 3) ** 2

h = 0.00001
xs = [-1, 0, 1, 2, 4, 5]
for x in xs:
    p_chord = (p(x + h) - p(x)) / h
    q_chord = (q(x + h) - q(x)) / h
    print(f"x = {x}: product {p_rule(x)} vs {p_chord:.3f}   quotient {q_rule(x):.4f} vs {q_chord:.4f}")
```

**What you should see:**

```
x = -1: product 16 vs 16.000   quotient -0.4375 vs -0.4375
x = 0: product 3 vs 3.000   quotient -0.7778 vs -0.7778
x = 1: product 8 vs 8.000   quotient -1.7500 vs -1.7500
x = 2: product 31 vs 31.000   quotient -7.0000 vs -7.0001
x = 4: product 131 vs 131.000   quotient -7.0000 vs -6.9999
x = 5: product 208 vs 208.000   quotient -1.7500 vs -1.7500
```

(Tiny differences in the last digit, like −7.0001, come from h not being exactly 0.)

**Why is 3 not in the list?** Try adding it, and see what happens. Then explain why.

**Try:** change `p` and `p_rule` to the **wrong** rule, u' × v' = 2x × 3. How badly do the columns disagree?

---

## Summary (read twice)

- **Product rule:** (uv)' = u'v + uv'. Picture: a rectangle growing on two sides; the tiny corner vanishes.
- **Quotient rule:** (u/v)' = (u'v − uv')/v². "Low d-high minus high d-low, over the square of what's below." **Order matters.**
- **Always** write u, u', v, v' first. **Minus before a bracket** in the quotient rule!
- Leave the bottom as a square.
- **Choose:** power rule → rewrite → expand or divide → product or quotient rule.
- **Two changing things multiplied:** R' = p'n + pn'. Each part of the sum is one effect.

---

## Checklist: tick when done

- [ ] Drew the growing rectangle, and can explain the product rule from it.
- [ ] Can say the quotient rule from memory ("low d-high...").
- [ ] Did worked examples 1 to 7 myself, writing u, u', v, v' each time.
- [ ] Worked out Uncle's R' and explained it in words.
- [ ] Ran `product_quotient.py`, tried x = 3, and tried the wrong rule.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**The u-v box.** Before any product or quotient rule, draw a small box with four cells: u, u', v, v'. Fill all four. Only then write the rule. It takes ten seconds and prevents most mistakes, because you're never doing two things (finding derivatives and putting them together) at the same time.

## Study tip

**Check a rule with one number.** After using the quotient rule, put x = 1 (or any easy number) into your answer, and compare with a chord on the calculator: (f(1.001) − f(1))/0.001. If they agree, you're almost certainly right. One number, one minute: a cheap insurance policy.

---

## Revision questions

1. Use the product rule: y = (x + 4)(x² − 3). Check by expanding.
2. Use the product rule: y = x³(2x − 5).
3. Use the quotient rule: y = (3x − 1)/(x + 2).
4. Use the quotient rule: y = x/(x² + 4). Where is the gradient zero?
5. y = (x² + 3)/x. Find dy/dx in **two** ways, and show they agree.
6. Find the equation of the tangent to y = (x + 1)/(x − 1) at x = 2.
7. A shop sells sugar at Rs 80 a kg, and the price is rising by Rs 2 a week. It sells 500 kg a week, but sales are falling by 15 kg a week. Is the money from sugar going up or down? By how much per week?

## Homework

1. **Two things at once.** Find something at home or in the bazaar that is a **product** of two changing things (money = price × amount; area = length × width; total milk = goats × milk per goat). Make up numbers for how fast each is changing, and use the product rule to find how fast the product is changing.
2. **Ask Uncle (or any shopkeeper).** Has a price change ever made them sell less? Did they earn more or less overall? Write their answer, and say whether R' = p'n + pn' explains it.

---

## Connections: how today links to everything else

- **Week 1:** minus before a bracket (the quotient rule!). **Week 2:** Ustad Gul's tea costs. **Week 4:** functions of functions are next week; today, functions multiplied and divided.
- **Yesterday:** the power rule, used inside every product and quotient.
- **Programming Week 9:** lists of test values (`xs`).
- **Week 10:** the **chain rule**: functions inside functions, like (3x + 1)⁵.
- **Week 11:** the best price for Uncle (maximum revenue **[N4]**).

## End of Calculus, Chapter 42

On Wednesday evening, Zarak went back to the shop with his notebook.

"Plus three hundred," he said. "Your money from rice is still going up, by about three hundred rupees more each month. The price rise gives you fifteen hundred. The lost customers take away twelve hundred. The price wins."

Uncle looked at the working, which he couldn't follow, and then at the bottom line, which he could. "So I keep the price going up?"

"For now. But each month, the price is higher, and maybe people stop buying even faster. When the minus part gets bigger than the plus part..." Zarak drew a line across the page. "Then stop."

Uncle was quiet for a while. Then he said, "Your grandfather says the same thing about the walnut harvest. If you shake the tree too hard, you get more walnuts today and fewer next year." He closed the notebook. "I'll keep the price where it is. Rice is not walnuts, but your grandfather is usually right."

Faheem, stacking soap at the back, called out, "Tell him it was my video!"

"It was your video," said Zarak, "and calculus."

---

## A word for you before you sleep

Today you learned the two rules for functions multiplied and divided, and you saw why the obvious guess (just multiply the derivatives) is wrong: it's the tiny corner of a growing rectangle, the part that vanishes. You can now differentiate almost anything made of powers, sums, products and quotients. One piece is missing: a function **inside** another, like (3x + 1)⁵. That's next week's chain rule. Tomorrow: Uncle, Ustad Gul and the lambs, in the problem class.

---

## Notes (hard words explained)

- **[N1] Δ (delta), Δu:** "a small change in u". (Capital delta, Δ, is the Greek letter D, for difference.)
- **[N2] Product:** the result of multiplying. **Quotient:** the result of dividing.
- **[N3] Average cost:** the total cost divided by the number of things made.
- **[N4] Revenue:** the money a shop takes in from selling, before costs are taken away.
