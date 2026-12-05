# Calculus Week 5, Day 2: Exponentials and Logarithms

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a scientific calculator (or Thonny)

---

## Yesterday, today, tomorrow

- **Yesterday:** trigonometry: angles, sin, cos, tan, the unit circle, waves.
- **Today:** **exponential functions** (things that multiply: growth and decay); the special number **e**; and **logarithms**, the inverse of exponentials, with their laws; solving equations where x is in the power.
- **Tomorrow:** the problem class: shadows, sunlight and yoghurt.

## Our story: A spoon of yesterday (Calculus, Chapter 22)

On Tuesday night, Zarak watched Bibi make dahi.

She warmed the milk in the big pot, tested it with her finger ("warm, not hot, like a baby's bath"), poured it into the clay pot, and then stirred in one spoonful of yesterday's dahi. Then she wrapped the pot in an old shawl and put it in the corner by the stove.

"Just one spoon?" said Zarak. "For the whole pot?"

"One spoon is plenty. By morning it's all dahi."

Zarak thought about this. One spoonful, and a whole pot. He remembered something from Programming that week: the `while` loop, repeating and repeating until something changed.

The next day he asked Madam Shazia. "The good bacteria in the spoon," she said. "In warm milk, each one splits into two about every half an hour. Then each of those splits into two. One spoon has maybe a million of them. By morning..." She did a quick sum. "Twenty half-hours. Two to the power twenty. A million times a million."

"The rumour," said Zarak. "Week 1. Doubling. It's the same."

"It's the same," said Madam Shazia. "Doubling makes rumours, dahi, diseases, populations and computer memory. These are **exponential functions**, and they grow faster than anything you've met so far. And when you want to ask '**how long** until it doubles to a million?', you need their inverse. It's called a **logarithm**."

> **Big question for you:** Bibi's spoon of yesterday's dahi has been passed down, spoon to pot, day after day, for who knows how many years. Some families say their dahi culture is older than the house. What else is passed down like that in your family, a little each day, so that something old stays alive?

---

## Today's goals

1. Recognise **exponential growth** and **decay**, and write them as f(x) = a·bˣ.
2. Describe the graph of an exponential function.
3. Explain what the number **e** is, and find it with a Python `while` loop.
4. Explain what a **logarithm** is, and change between exponential and log form.
5. Use the **laws of logarithms**.
6. Solve **exponential equations** using logarithms.

---

## Part 1: Exponential functions

In Week 1, the rumour doubled every day: 1, 2, 4, 8, 16, ... On day x, 2ˣ people heard it. When the **x is in the power**, the function is **exponential** **[N1]**:

```
f(x) = a · bˣ        a = the starting amount (when x = 0)
                     b = what you multiply by each step (the "base")
```

- If **b > 1**, it grows: **exponential growth**.
- If **0 < b < 1**, it shrinks: **exponential decay** **[N2]**.

Compare it with a **linear** function, which **adds** the same amount each step:

| x | 0 | 1 | 2 | 3 | 4 | 5 | 10 | 20 |
|---|---|---|---|---|---|---|---|---|
| Linear: 2x + 1 (add 2) | 1 | 3 | 5 | 7 | 9 | 11 | 21 | 41 |
| Exponential: 2ˣ (times 2) | 1 | 2 | 4 | 8 | 16 | 32 | 1,024 | 1,048,576 |

At first the linear one is ahead. By x = 20, the exponential is 25,000 times bigger. **Exponential growth always wins in the end.**

### Worked example 1: dahi

A spoonful of dahi has 1000 bacteria (in a small drop we're watching). They double every 30 minutes. (a) Write a function for the number after t hours. (b) How many after 3 hours?

```
(a) Every 30 minutes = 2 doublings every hour. In t hours: 2t doublings.
    N(t) = 1000 · 2^(2t)

(b) N(3) = 1000 · 2^(2 × 3)
         = 1000 · 2⁶
         = 1000 · 64
         = 64,000 bacteria
```

### Worked example 2: medicine (decay)

Baba gives a sick lamb 200 mg of medicine. Every 6 hours, the lamb's body removes **half** of what's left. (a) Write a function for the amount left after t hours. (b) How much is left after 18 hours?

```
(a) Every 6 hours: × 1/2.  In t hours there are t/6 halvings.
    M(t) = 200 · (1/2)^(t/6)

(b) M(18) = 200 · (1/2)^(18/6)
          = 200 · (1/2)³
          = 200 · 1/8
          = 25 mg
```

The time it takes to halve (here 6 hours) is called the **half-life** **[N3]**.

### The graph of an exponential

```
  y = 2ˣ                              y = (1/2)ˣ

  y                                   y
  |              /                    | \
  |             /                     |  \
  |           .'                      |   '.
  |        .-'                        |     '-.
  1 +---.-'                            1 +       '-.___
  |_.-'                               |              '----.____
  +----------------- x                +------------------------- x
       0                                   0
```

For **any** y = bˣ (with b > 0, b ≠ 1):

- It goes through **(0, 1)**, because b⁰ = 1 (Week 1!).
- It's **always positive**: range y > 0. It never touches the x-axis.
- The x-axis (y = 0) is an **asymptote**: growth curves get very close to it on the left; decay curves on the right.
- Domain: all real numbers.

---

## Part 2: The number e

Imagine something that grows by 100% in a year: it doubles. 1 becomes 2.

But what if the growth happens in **smaller steps**? Grow 50% every half year: 1 × 1.5 × 1.5 = 2.25. A little more than 2, because the second half-year's growth grows on the first half's growth too.

Grow by 1/n, n times: (1 + 1/n)ⁿ. What happens as the steps get smaller and smaller?

| n (number of steps) | (1 + 1/n)ⁿ |
|---|---|
| 1 | 2 |
| 10 | 2.5937... |
| 100 | 2.7048... |
| 1,000 | 2.7169... |
| 1,000,000 | 2.71828... |

It doesn't grow for ever. It settles down, closer and closer to a special number:

```
e = 2.718281828459...
```

**e** **[N4]** is (like π) an **irrational** number. It's what you get when growth happens **continuously**, every instant, the way the dahi bacteria really grow (not in neat half-hour jumps). The function **y = eˣ** is called **the** exponential function, and in Week 10 you'll see why calculus loves it more than any other: it is its own derivative.

### Find e with a `while` loop

You learned `while` loops in Programming Week 5. Type this in Thonny, save it as `find_e.py`, and run it:

```python
# find_e.py
# Watch (1 + 1/n) ** n get closer and closer to e.

n = 1
while n <= 1000000:
    value = (1 + 1 / n) ** n
    print(f"n = {n:>8}:  {value:.10f}")
    n = n * 10
```

(`{n:>8}` lines the numbers up on the right, in 8 spaces.) Watch the digits settle: 2.7..., 2.71..., 2.718..., 2.7182... Each time n gets 10 times bigger, you get roughly one more correct digit.

> 💭 **Pause and think:** As n gets bigger and bigger, (1 + 1/n)ⁿ gets closer and closer to e, but never quite reaches it. Is it fair to say the answer "is" e, if it never gets there? This exact question, "what does it get close to?", is the subject of **next week**: **limits**. You've just met your first one.

---

## Part 3: Logarithms

The rumour reaches 1000 people on day... what? 2ˣ = 1000. Solve for x.

You can't, with anything you know so far. The x is stuck **in the power**. We need the **inverse** of the exponential function (Week 4). That inverse is the **logarithm** **[N5]**.

```
log_b(y) = x     means     bˣ = y
```

**In words:** "log base b of y" is **the power you raise b to, to get y**.

- log₂(8) = 3, because 2³ = 8.
- log₁₀(1000) = 3, because 10³ = 1000.
- log₃(1/9) = −2, because 3⁻² = 1/9.
- log₅(1) = 0, because 5⁰ = 1. (log of 1 is always 0.)
- log₇(7) = 1, because 7¹ = 7.

**Two special logs** have their own buttons on a calculator:

- **log** (with no base written) usually means **log₁₀**: the "common log".
- **ln** means **logₑ**: the "**natural log**". ln is the inverse of eˣ: ln(eˣ) = x and e^(ln x) = x.

### Worked example 3

(a) Write 2⁵ = 32 in log form. (b) Write log₄(64) = 3 in exponential form. (c) Find log₂(16), log₁₀(0.01), and log₉(3).

```
(a) log₂(32) = 5

(b) 4³ = 64

(c) log₂(16):    2 to what power is 16?    2⁴ = 16       → 4
    log₁₀(0.01): 10 to what power is 0.01?  10⁻² = 1/100 → −2
    log₉(3):     9 to what power is 3?      9^(1/2) = √9 = 3 → 1/2
```

**You can't take the log of 0 or a negative number**, because bˣ is always positive (Part 1). So the domain of log_b(x) is **x > 0**.

### Logs and binary (ICT Week 5)

How many binary digits (bits) do you need to count Baba's 46 animals? With 5 bits you can count 0 to 31 (2⁵ = 32 different numbers): not enough. With 6 bits, 0 to 63 (2⁶ = 64): enough. **The number of bits is about log₂ of the number.** log₂(46) ≈ 5.5, so round up to 6 bits. Computer scientists use log₂ every day. In Data Structures (Year 2), you'll learn that searching a sorted list of a million names takes only about log₂(1,000,000) ≈ 20 steps.

---

## Part 4: The laws of logarithms

The laws of logs come straight from the laws of indices (Week 1), because logs **are** indices.

| Law of indices | Law of logs | In words |
|---|---|---|
| bᵐ × bⁿ = bᵐ⁺ⁿ | log(xy) = log x + log y | the log of a product is the sum of the logs |
| bᵐ ÷ bⁿ = bᵐ⁻ⁿ | log(x/y) = log x − log y | the log of a quotient is the difference |
| (bᵐ)ⁿ = bᵐⁿ | log(xⁿ) = n log x | a power comes down in front |

(These work for any base, as long as all the logs use the same one.)

**Check the first law with numbers:** log₂(8 × 4) = log₂(32) = 5. And log₂8 + log₂4 = 3 + 2 = 5 ✓.

**Careful:** log(x + y) is **not** log x + log y. (The same trap as √(a + b) in Week 1.)

### Worked example 4

Simplify (a) log 50 + log 2 (b) log₃(81) using the power law (c) Write log(x²y/z) in terms of log x, log y and log z.

```
(a) log 50 + log 2 = log(50 × 2)       (product law)
                   = log 100
                   = 2                  (10² = 100)

(b) log₃(81) = log₃(3⁴)                 (81 = 3⁴)
             = 4 log₃(3)                (power law)
             = 4 × 1
             = 4

(c) log(x²y/z) = log(x²) + log(y) − log(z)     (product and quotient laws)
               = 2 log x + log y − log z        (power law)
```

---

## Part 5: Solving exponential equations

The **power law** is the key: it brings x **down from the power**.

### Worked example 5

Solve 2ˣ = 20. Give x to 2 decimal places.

```
2ˣ = 20
log(2ˣ) = log(20)          (take log of both sides: keep the balance level!)
x log 2 = log 20           (power law: the x comes down)
x = log 20 / log 2         (divide both sides by log 2)
  = 1.3010 / 0.3010
  ≈ 4.32
```

**Check:** 2^4.32 ≈ 19.97 ✓ (in Python: `2 ** 4.32`).

(You can use log₁₀ or ln: both give the same answer, as long as you use the same one top and bottom.)

### Worked example 6: the rumour reaches a million

In Week 1, the rumour had 2ⁿ new hearers on day n. On which day do more than a million new people hear it?

```
2ⁿ > 1,000,000
n log 2 > log 1,000,000         (take logs: log is an increasing function, so the > stays)
n log 2 > 6                     (log₁₀(10⁶) = 6)
n > 6 / log 2
n > 6 / 0.30103
n > 19.93
```

So on **day 20**. That's exactly what you found in Week 1's homework by making a table. Logarithms got there in three lines.

### Worked example 7: when is the medicine gone?

The lamb's medicine: M(t) = 200 · (1/2)^(t/6). The vet says it stops working below 10 mg. After how many hours?

```
200 · (1/2)^(t/6) < 10
(1/2)^(t/6) < 0.05                       (divide by 200)
2^(t/6) > 20                             (flip both sides: (1/2)^k < 0.05 means 2^k > 1/0.05 = 20)
(t/6) log 2 > log 20                     (take logs)
t/6 > log 20 / log 2 = 4.32              (from example 5!)
t > 25.9 hours
```

**Answer:** after about **26 hours**, the medicine drops below 10 mg. So the vet says: give the next dose after one day.

---

## Summary (read twice)

- **Exponential:** f(x) = a·bˣ. b > 1: growth; 0 < b < 1: decay. Always positive; passes (0, a); asymptote y = 0.
- **Doubling time / half-life:** the time to multiply by 2 or by 1/2.
- **e ≈ 2.71828**: (1 + 1/n)ⁿ as n gets huge. y = eˣ is "the" exponential function.
- **Logarithm:** log_b(y) = x means bˣ = y. log means log₁₀; **ln** means logₑ. Only for positive numbers.
- **Laws:** log(xy) = log x + log y; log(x/y) = log x − log y; log(xⁿ) = n log x. log(x + y) is NOT log x + log y.
- **Solve bˣ = c:** take logs, bring x down: x = log c / log b.

---

## Checklist: tick when done

- [ ] Made the linear vs exponential table myself, up to x = 10.
- [ ] Did worked examples 1 to 7 myself, on paper, before looking at the working.
- [ ] Ran `find_e.py` and watched e appear.
- [ ] Drew y = 2ˣ and y = (1/2)ˣ from tables, on the same axes.
- [ ] Checked the product law with my own numbers.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Read a log as a question.** When you see log₂(32), don't panic. Read it as a question: "**2 to what power is 32?**" Then count: 2, 4, 8, 16, 32: five. So log₂(32) = 5. Every log is a question about powers.

## Study tip

**Feel how fast exponentials grow.** Take a sheet of paper and fold it in half. Again. Again. Each fold doubles its thickness. Try to fold it 8 times (you probably can't!). A sheet folded 42 times (if you could) would reach the Moon. Doing this once will help you believe exponential growth for the rest of your life.

---

## Revision questions

1. A village has 2000 people, and the population grows by 3% a year. (a) Write P(t), the population after t years. (b) Find P(10), to the nearest person.
2. A cup of tea has 80 mg of caffeine, with a half-life of 5 hours. Write C(t), and find how much is left after 15 hours.
3. Write in log form: (a) 3⁴ = 81 (b) 10⁻¹ = 0.1. Write in exponential form: (c) log₂(64) = 6 (d) ln(1) = 0
4. Find, without a calculator: (a) log₂(128) (b) log₅(1/25) (c) log₁₀(10000) (d) log₄(2) (e) ln(e³)
5. Simplify: (a) log 4 + log 25 (b) log₂(40) − log₂(5) (c) 3 log 2 + log 125
6. Solve, giving x to 2 decimal places: (a) 3ˣ = 50 (b) 5^(2x) = 200 (c) 1.5ˣ = 10
7. How many bits do you need to store a number up to 1000? Use logs.

## Homework

1. **The paper fold.** Do the paper-folding experiment. Measure the thickness of 100 sheets of your notebook (with a ruler), and divide by 100 to get one sheet. Then work out the thickness after 10, 20, 30 and 42 folds. Compare the last one with the distance to the Moon (about 384,000 km).
2. **Bibi's dahi.** If one bacterium becomes two every 30 minutes, how long (in hours) until one becomes a million? Use logs. Then ask Bibi how long her dahi takes to set. Does your answer make sense? (Remember, the spoon starts with many bacteria, not one.)

---

## Connections: how today links to everything else

- **Week 1:** powers and the laws of indices; the rumour; scientific notation. **Week 4:** inverse functions (log is the inverse of the exponential; their graphs are mirror images in y = x).
- **ICT Week 5:** binary: bits, bytes and powers of 2. log₂ counts bits.
- **Programming Week 5:** the `while` loop in `find_e.py`.
- **Week 6:** limits: (1 + 1/n)ⁿ → e is a limit.
- **Week 10:** the derivatives of eˣ and ln x.
- **Data Structures (Year 2):** binary search takes about log₂ n steps; the speed of algorithms is measured with logs and exponentials.

## End of Calculus, Chapter 22

In the morning, Bibi unwrapped the shawl and lifted the lid. The milk had become dahi: thick, white, firm enough to hold a spoon upright.

Zarak did the sum in his notebook while she served it. If the spoon held a million bacteria, and they doubled every half an hour, how long until there were... how many in a pot? He didn't know. He guessed: a million million. 10¹². That's 10⁶ times more than the start. 2ⁿ = 10⁶. n = 6 / log 2 ≈ 20 doublings. Twenty half-hours.

"Ten hours," he said.

Bibi looked at the clock on the wall. "I put it in at nine last night. It's seven now." She thought. "Ten hours."

"The maths says ten hours."

"My mother said overnight," said Bibi. "Same thing." She put a spoonful of the new dahi into a small clean bowl and covered it with a plate. "For tomorrow," she said.

Zarak looked at the small bowl. One spoonful of today, to make tomorrow. He thought of Madam Shazia's mistake diary, one thing a week, each week built on the last. *It's the same*, he thought. *Everything grows from a spoonful of yesterday.*

---

## A word for you before you sleep

Today you met the fastest-growing functions in mathematics, and the slowest-growing ones too: logarithms, which take a huge number and tell you, quietly, how many doublings it took to get there. Together, exponentials and logs describe how things grow and shrink: dahi, rumours, medicine, populations, and the speed of computer programs. With trigonometry yesterday, you now know all the main families of functions. Next week, calculus itself begins.

---

## Notes (hard words explained)

- **[N1] Exponential function:** a function with the variable in the power, like 2ˣ or eˣ. It multiplies by the same amount at each step.
- **[N2] Exponential decay:** shrinking by the same fraction at each step, like (1/2)ˣ.
- **[N3] Half-life:** the time it takes for an amount to fall to half.
- **[N4] e:** a special irrational number, about 2.71828, the limit of (1 + 1/n)ⁿ as n grows. The base of natural growth.
- **[N5] Logarithm:** the inverse of an exponential. log_b(y) is the power you raise b to, to get y.
- **Natural log (ln):** the logarithm with base e.
- **Dahi:** yoghurt, made by adding a little old yoghurt to warm milk.
