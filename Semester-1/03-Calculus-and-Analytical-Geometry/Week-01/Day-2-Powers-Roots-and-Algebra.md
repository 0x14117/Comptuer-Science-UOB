# Calculus Week 1, Day 2: Powers, Roots and Algebra

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Calculus notebook, a pencil, an eraser, Thonny (for checking)

---

## Yesterday, today, tomorrow

- **Yesterday:** the kinds of numbers, the number line, negative numbers, BODMAS, fractions, decimals and percentages.
- **Today:** **powers** (multiplying a number by itself again and again), **roots** (going backwards), **scientific notation** (writing very big and very small numbers), and the start of **algebra**: **expanding** and **factorising**.
- **Tomorrow:** the problem class: Baba's grazing shares, and a small maths lab.

## Our story: The rumour (Calculus, Chapter 2)

On Thursday, Zarak sat in the middle row. Madam Shazia noticed, and said nothing, but she nodded once.

"A question," she said. "On Monday morning, one person in Daggar hears a rumour. That the new bridge on the river is going to be closed." She wrote **1** on the board. "By Monday evening, that person has told two people. Now three people know. On Tuesday, each of the two new people tells two more. On Wednesday, each of those tells two more. And so on. Every day, each new person tells two others."

She drew a little tree on the board: one dot, two dots under it, four under those, eight under those.

"How many **new** people hear it on the tenth day?"

Imran, next to Zarak, whispered: "Twenty. Two people a day, ten days."

Zarak looked at the tree. One, two, four, eight. It wasn't going up by two. It was **doubling**.

"It's more than twenty," he said, out loud, before he could stop himself.

"How much more?" said Madam Shazia.

Zarak counted on his fingers. "Sixteen, thirty-two, sixty-four, a hundred and twenty-eight, two hundred and fifty-six, five hundred and twelve..." He lost count of which day he was on.

"Good," said Madam Shazia. "You see the pattern. Now, let me show you a way to stop using your fingers."

She wrote: **2¹⁰**.

"Two, multiplied by itself ten times. One thousand and twenty-four people, on the tenth day alone. On the twentieth day, it's more than a million. That's why a rumour reaches the whole valley in a week." She tapped the little number. "This is called a **power**. It is how a rumour spreads, how a disease spreads, how money grows in a bank, and how fast a computer gets every year. Calculus loves powers."

> **Big question for you:** A rumour doubles every day, but the truth often moves slowly, one person at a time. Why do you think a false story can travel faster than a true one? What can one person do to slow it down?

---

## Today's goals

1. Explain what a **power** is, and use the **laws of indices** (the rules for powers).
2. Understand **zero**, **negative** and **fraction** powers.
3. Find **square roots** and **cube roots**, and simplify **surds**.
4. Write big and small numbers in **scientific notation**.
5. Use letters for numbers, and **simplify** expressions.
6. **Expand** brackets, and **factorise** expressions, including quadratics.

---

## Part 1: Powers

A **power** **[N1]** is a short way of writing "multiply this number by itself, again and again".

```
2⁵ = 2 × 2 × 2 × 2 × 2 = 32
     \_______________/
        5 twos
```

- The big number at the bottom (2) is the **base**.
- The small number at the top (5) is the **index** **[N2]** (or **exponent**, or **power**). It says how many times the base appears.
- We say "two to the power five", or "two to the fifth".
- 5² is "five **squared**" (= 25), because it's the area of a square with sides 5. 5³ is "five **cubed**" (= 125): the volume of a cube with sides 5.

**Careful with negatives:**

- (−3)² = (−3) × (−3) = **9** (negative times negative is positive: yesterday's rule).
- −3² means −(3²) = −(3 × 3) = **−9** (BODMAS: the power comes first, then the minus).
- (−2)³ = (−2) × (−2) × (−2) = 4 × (−2) = **−8**. An **odd** power of a negative number stays negative.

> **In Python:** Python writes a power as `**`. In Thonny's Shell, type `2 ** 10` and press Enter. You'll get `1024`. (You'll meet `**` properly in Programming Week 3. For now, it's just a calculator button.)

### The laws of indices

There are only a few rules, and each one makes sense if you write the powers out in full. **Don't learn them as magic. Learn why.**

**Law 1: multiplying, add the indices.**

```
2³ × 2⁴ = (2 × 2 × 2) × (2 × 2 × 2 × 2) = 2⁷
```

Three twos, then four more twos: seven twos. So **aᵐ × aⁿ = aᵐ⁺ⁿ**.

**Law 2: dividing, subtract the indices.**

```
         2 × 2 × 2 × 2 × 2
2⁵ ÷ 2² = ------------------ = 2 × 2 × 2 = 2³
               2 × 2
```

Two twos on the bottom cancel two on the top. Five take away two leaves three. So **aᵐ ÷ aⁿ = aᵐ⁻ⁿ**.

**Law 3: a power of a power, multiply the indices.**

```
(2³)² = 2³ × 2³ = 2³⁺³ = 2⁶
```

Two lots of three twos is six twos. So **(aᵐ)ⁿ = aᵐˣⁿ**.

**Law 4: a power of a product: each part gets the power.**

(2 × 5)³ = 2³ × 5³ = 8 × 125 = 1000. And 10³ = 1000. ✓

### Zero and negative powers

What is 2⁰? You can't "multiply 2 by itself zero times". So let's use Law 2, and let it tell us.

```
2³ ÷ 2³ = 2³⁻³ = 2⁰       (Law 2)
2³ ÷ 2³ = 8 ÷ 8 = 1       (anything divided by itself is 1)
```

Both are the same calculation, so **2⁰ = 1**. In fact, **a⁰ = 1** for any number a (except 0).

Now look at this pattern. Each step down, we **divide by 2**:

| Power | 2³ | 2² | 2¹ | 2⁰ | 2⁻¹ | 2⁻² | 2⁻³ |
|---|---|---|---|---|---|---|---|
| Value | 8 | 4 | 2 | 1 | 1/2 | 1/4 | 1/8 |

So a **negative power means "one over"**: **a⁻ⁿ = 1/aⁿ**. A negative power does **not** make the number negative! 2⁻³ = 1/8 = 0.125, which is positive.

### Fraction powers (roots)

What could 9^(1/2) mean? Use Law 3:

```
(9^(1/2))² = 9^(1/2 × 2) = 9¹ = 9
```

So 9^(1/2) is a number which, **squared**, gives 9. That's 3. A power of **1/2** means **square root**. A power of **1/3** means **cube root**.

---

### Worked example 1

Simplify 3⁴ × 3² ÷ 3³, and work out its value.

```
  3⁴ × 3² ÷ 3³
= 3⁴⁺² ÷ 3³          (Law 1: multiplying, add the indices)
= 3⁶ ÷ 3³
= 3⁶⁻³               (Law 2: dividing, subtract the indices)
= 3³
= 27
```

Check in Thonny's Shell: `3 ** 4 * 3 ** 2 / 3 ** 3` gives `27.0`. ✓

### Worked example 2

Work out 2⁻³ and 5⁰ and (2²)³.

```
2⁻³ = 1 / 2³         (negative power: one over)
    = 1 / 8
    = 0.125

5⁰  = 1              (any number to the power 0 is 1)

(2²)³ = 2²ˣ³         (Law 3: power of a power, multiply)
      = 2⁶
      = 64
```

### Worked example 3

Work out 8^(1/3) and 27^(2/3).

```
8^(1/3) = cube root of 8      (power 1/3 means cube root)
        = 2                   (because 2 × 2 × 2 = 8)

27^(2/3) = (27^(1/3))²        (Law 3: 2/3 = 1/3 × 2; take the root first)
         = 3²                 (cube root of 27 is 3, because 3 × 3 × 3 = 27)
         = 9
```

**Tip:** with a fraction power, do the **root first** (the bottom of the fraction), then the power (the top). Small numbers are easier to work with.

> 💭 **Pause and think:** Why is 0⁰ left out of the rule "a⁰ = 1"? Try to use Law 2 to work it out: 0³ ÷ 0³. What goes wrong? (Hint: what did yesterday's lecture say about dividing by zero?)

---

## Part 2: Roots and surds

The **square root** **[N3]** of a number is the number which, multiplied by itself, gives it. √25 = 5, because 5 × 5 = 25.

- √ always means the **positive** root. (−5) × (−5) is also 25, but √25 means just 5.
- You **can't** take the square root of a negative number in real numbers. √(−4) has no answer on the number line, because any number times itself is positive or zero.
- The **cube root**, ∛, goes with cubes: ∛64 = 4, because 4 × 4 × 4 = 64. And ∛(−8) = −2 is fine, because (−2)³ = −8.

**Perfect squares** to learn by heart: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. (Say them out loud while walking. It helps.)

### Surds

√2, √3 and √12 are not whole numbers, and they're irrational (Day 1). A root that can't be simplified to a whole number is called a **surd** **[N4]**. Mathematicians usually **keep** them as surds, because the decimal is never exact.

The key rule: **√(a × b) = √a × √b**. We use it to pull perfect squares out from under the root.

### Worked example 4

Simplify √12, √50 and √18 + √8.

```
√12 = √(4 × 3)       (look for a perfect square factor: 4)
    = √4 × √3        (split the root)
    = 2√3            (√4 = 2)

√50 = √(25 × 2)      (25 is a perfect square)
    = √25 × √2
    = 5√2

√18 + √8 = √(9 × 2) + √(4 × 2)
         = 3√2 + 2√2         (simplify each one first)
         = 5√2               (3 lots of √2, plus 2 lots of √2)
```

Check: √18 + √8 in decimals is 4.2426 + 2.8284 = 7.0711. And 5√2 = 5 × 1.41421 = 7.0711. ✓

**Careful:** √9 + √16 = 3 + 4 = 7. But √(9 + 16) = √25 = 5. **You can split a root over × but NOT over +.** This is one of the most common mistakes in all of maths.

---

## Part 3: Scientific notation

Tarbela's reservoir held about **13,690,000,000** cubic metres of water when it was built. A grain of sand is about **0.0005** metres across. Counting all those zeros is slow, and it's easy to miss one.

**Scientific notation** **[N5]** writes a number as:

```
(a number from 1 up to, but not including, 10) × (a power of 10)
```

- 13,690,000,000 = 1.369 × 10¹⁰ (move the decimal point 10 places left, so the power is +10)
- 0.0005 = 5 × 10⁻⁴ (move the decimal point 4 places right, so the power is −4)

**Big numbers → positive power. Small numbers (less than 1) → negative power.**

### Worked example 5

(a) Write 4,500,000 in scientific notation. (b) Write 3.2 × 10⁻³ as an ordinary number. (c) Work out (3 × 10⁴) × (2 × 10⁵).

```
(a) 4,500,000 = 4.5 × 1,000,000      (we want a number between 1 and 10: 4.5)
              = 4.5 × 10⁶             (1,000,000 has six zeros)

(b) 3.2 × 10⁻³ = 3.2 ÷ 1000           (negative power: divide)
               = 0.0032               (move the point 3 places left)

(c) (3 × 10⁴) × (2 × 10⁵)
  = (3 × 2) × (10⁴ × 10⁵)             (multiply the numbers, and the powers of 10, separately)
  = 6 × 10⁴⁺⁵                         (Law 1)
  = 6 × 10⁹
```

> **In Python:** Python writes scientific notation with an `e`: `4.5e6` means 4.5 × 10⁶. Type `4.5e6` in the Shell and you'll get `4500000.0`. When a number gets very big or very small, Python will show you this `e` form itself, so it's good to recognise it.

---

## Part 4: Algebra: letters for numbers

When Baba says "I'll give each grandchild the same number of walnuts", he doesn't yet know the number. But he can still talk about it. Algebra **[N6]** is just that: using a **letter** for a number you don't know yet, or a number that can change.

- **x** might be the number of walnuts each child gets. Then 3 children get **3x** walnuts (3x means 3 × x; we don't write the ×).
- An **expression** **[N7]** is a mix of numbers and letters, like 3x + 5. It has no `=` sign.
- **Terms** are the parts joined by + or −. In 3x + 5, the terms are 3x and 5.
- **Like terms** have exactly the same letters and powers. 3x and 7x are like terms. 3x and 3x² are **not**.

**Simplifying = collecting like terms.** You can only add apples to apples.

```
  4x + 3y + 2x − y
= 4x + 2x + 3y − y       (put like terms next to each other)
= 6x + 2y                (4x + 2x = 6x;  3y − y = 2y)
```

The laws of indices work with letters too: x³ × x² = x⁵, and x⁶ ÷ x² = x⁴.

---

## Part 5: Expanding brackets

**Expanding** **[N8]** means removing the brackets by multiplying. The thing outside multiplies **everything** inside.

### Worked example 6

Expand (a) 3(x + 4) (b) −2(x − 5)

```
(a) 3(x + 4) = 3 × x + 3 × 4
             = 3x + 12

(b) −2(x − 5) = (−2) × x + (−2) × (−5)
              = −2x + 10              (negative × negative = positive!)
```

Part (b) is where most marks are lost. The −2 multiplies the −5 too, and two negatives make a positive.

### Two brackets: every term times every term

For (x + 3)(x + 2), each of the 2 terms in the first bracket multiplies each of the 2 terms in the second. That's 2 × 2 = **4** multiplications. A **grid** helps you not miss any:

```
          |   x    |   +2
   -------+--------+--------
     x    |   x²   |   2x
   -------+--------+--------
    +3    |   3x   |   6
```

Add everything in the boxes: x² + 2x + 3x + 6 = **x² + 5x + 6**.

### Worked example 7

Expand (a) (x − 4)(x + 1) (b) (2x + 1)(x − 3)

```
(a) (x − 4)(x + 1)
  = x × x + x × 1 + (−4) × x + (−4) × 1     (every term times every term)
  = x² + x − 4x − 4
  = x² − 3x − 4                             (collect like terms: x − 4x = −3x)

(b) (2x + 1)(x − 3)
  = 2x × x + 2x × (−3) + 1 × x + 1 × (−3)
  = 2x² − 6x + x − 3
  = 2x² − 5x − 3                            (−6x + x = −5x)
```

**How to check an expansion:** put in a number for x, say x = 2, on **both** sides. For (a): (2 − 4)(2 + 1) = (−2)(3) = −6, and 2² − 3(2) − 4 = 4 − 6 − 4 = −6. ✓ Same answer, so it's very likely right.

### Three special patterns

These come up again and again, all the way to Week 16. Learn them, but also **know where they come from** (expand them yourself once):

| Pattern | Example |
|---|---|
| (a + b)² = a² + 2ab + b² | (x + 5)² = x² + 10x + 25 |
| (a − b)² = a² − 2ab + b² | (x − 3)² = x² − 6x + 9 |
| (a + b)(a − b) = a² − b² | (x + 4)(x − 4) = x² − 16 |

**The biggest mistake in algebra:** (x + 5)² is **not** x² + 25. You've forgotten the middle term, 10x. Check with x = 1: (1 + 5)² = 36, but 1² + 25 = 26. Not the same!

> 💭 **Pause and think:** Why does the middle term **disappear** in (x + 4)(x − 4)? Draw the grid. What happens to +4x and −4x? Can you use this to work out 21 × 19 in your head? (Hint: 21 × 19 = (20 + 1)(20 − 1).)

---

## Part 6: Factorising

**Factorising** **[N9]** is expanding **backwards**: putting the brackets back in. Expanding is like mixing flour and water into dough. Factorising is looking at the dough and working out what went in. It's harder, because you have to **search**.

### Step 1: always look for a common factor first

### Worked example 8

Factorise (a) 6x + 9 (b) 4x² − 10x

```
(a) 6x + 9
    Both 6 and 9 can be divided by 3.
  = 3(2x + 3)                 (6x ÷ 3 = 2x;  9 ÷ 3 = 3)

    Check by expanding: 3 × 2x + 3 × 3 = 6x + 9  ✓

(b) 4x² − 10x
    Both terms can be divided by 2, and both have an x. Common factor: 2x.
  = 2x(2x − 5)                (4x² ÷ 2x = 2x;  10x ÷ 2x = 5)

    Check: 2x × 2x − 2x × 5 = 4x² − 10x  ✓
```

### Step 2: quadratics, x² + bx + c

A **quadratic** **[N10]** has an x² in it. To factorise x² + bx + c into (x + p)(x + q), look at what expanding does:

```
(x + p)(x + q) = x² + (p + q)x + pq
```

So we need two numbers p and q that:

- **multiply** to give c (the number at the end), and
- **add** to give b (the number in front of x).

### Worked example 9

Factorise x² + 5x + 6.

```
We need two numbers that multiply to 6 and add to 5.

Pairs that multiply to 6:   1 and 6  (add to 7)
                            2 and 3  (add to 5)  ← this one!

So  x² + 5x + 6 = (x + 2)(x + 3)

Check: (x + 2)(x + 3) = x² + 3x + 2x + 6 = x² + 5x + 6  ✓
```

### Worked example 10

Factorise (a) x² − x − 12 (b) x² − 7x + 10

```
(a) Multiply to −12, add to −1.
    Since they multiply to a NEGATIVE, one is positive and one is negative.
    Pairs: 1 and −12 (add −11), −1 and 12 (add 11), 2 and −6 (add −4),
           −2 and 6 (add 4), 3 and −4 (add −1) ← this one!
    x² − x − 12 = (x + 3)(x − 4)
    Check: x² − 4x + 3x − 12 = x² − x − 12  ✓

(b) Multiply to +10, add to −7.
    They multiply to a POSITIVE but add to a NEGATIVE: both must be negative.
    Pairs: −1 and −10 (add −11), −2 and −5 (add −7) ← this one!
    x² − 7x + 10 = (x − 2)(x − 5)
    Check: x² − 5x − 2x + 10 = x² − 7x + 10  ✓
```

**Sign guide:**

| c (the end number) is... | b is... | Then p and q are... |
|---|---|---|
| positive | positive | both positive |
| positive | negative | both negative |
| negative | either | one positive, one negative |

### Step 3: the difference of two squares

If you see **something² − something²**, use the third special pattern backwards: **a² − b² = (a + b)(a − b)**.

### Worked example 11

Factorise (a) x² − 49 (b) 4x² − 25

```
(a) x² − 49 = x² − 7²          (49 = 7²)
            = (x + 7)(x − 7)

(b) 4x² − 25 = (2x)² − 5²      (4x² = (2x)², and 25 = 5²)
             = (2x + 5)(2x − 5)
```

### Step 4 (a little harder): ax² + bx + c, when a isn't 1

### Worked example 12

Factorise 2x² + 7x + 3.

```
The 2x² must come from 2x × x, so try:  (2x + ?)(x + ?)

The two numbers must multiply to 3: so they're 1 and 3 (in some order).

Try (2x + 1)(x + 3): middle terms are 2x × 3 + 1 × x = 6x + x = 7x  ✓
(Try (2x + 3)(x + 1): middle terms are 2x + 3x = 5x  ✗  not 7x.)

So 2x² + 7x + 3 = (2x + 1)(x + 3)

Check: 2x² + 6x + x + 3 = 2x² + 7x + 3  ✓
```

This is **trial and check**. It's fine to try more than once. Mathematicians do it all the time; they just write the trials down.

> 💭 **Pause and think:** Expanding always works: you follow the steps and you get the answer. Factorising sometimes needs guesses. Many things in life are like this: easy to do, hard to undo. Mixing two colours of paint is easy; separating them is impossible. Can you think of another example? (Computers use this idea to keep passwords safe. You'll meet it in Information Security.)

---

## Summary (read twice)

- **Power:** aⁿ = a × a × ... × a (n times). **Laws:** aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ.
- **a⁰ = 1. a⁻ⁿ = 1/aⁿ** (one over, not negative). **a^(1/2) = √a, a^(1/3) = ∛a.**
- **Surds:** √(ab) = √a × √b; pull out perfect squares. √(a + b) is **not** √a + √b.
- **Scientific notation:** (1 to 10) × 10ⁿ. Big → positive n; small → negative n.
- **Algebra:** collect like terms. **Expand:** every term times every term. (a + b)² = a² + 2ab + b², not a² + b².
- **Factorise:** common factor first; then two numbers that **multiply to c and add to b**; a² − b² = (a + b)(a − b).
- **Check every expansion and factorisation** by expanding back, or by putting in a number.

---

## Checklist: tick when done

- [ ] Wrote out 2³ × 2⁴ in full to see why the indices add.
- [ ] Copied the table from 2³ down to 2⁻³ and explained it in my own words.
- [ ] Wrote the perfect squares up to 144 from memory.
- [ ] Did worked examples 1 to 12 myself, on paper, before looking at the working here.
- [ ] Checked worked example 7(a) by putting in x = 2 on both sides.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Check by putting in a number.** You've just done some algebra and you're not sure it's right. Pick an easy number (x = 2 or x = 3; avoid 0 and 1, which can hide mistakes), and put it into the question and into your answer. If you get two different numbers, there's a mistake somewhere. If they match, you're very probably right. It takes 30 seconds, and it can save you marks in every test this semester.

## Study tip

**Learn the "why", once, properly.** You could learn "aᵐ × aⁿ = aᵐ⁺ⁿ" as a magic rule. But if you forget it in a test, it's gone. If instead you remember **why** (three twos and four twos make seven twos), you can rebuild the rule any time, in ten seconds, from nothing. A rule you understand can't be forgotten in the same way.

---

## Revision questions

1. Work out, showing your working: (a) 3⁴ (b) (−2)⁴ (c) −2⁴ (d) 10⁰ (e) 4⁻²
2. Simplify, leaving your answer as a power: (a) 5³ × 5⁴ (b) 7⁸ ÷ 7⁵ (c) (3²)⁴ (d) x⁵ × x³ ÷ x²
3. Work out: (a) 16^(1/2) (b) 125^(1/3) (c) 8^(2/3)
4. Simplify: (a) √20 (b) √75 (c) √27 + √12
5. Write in scientific notation: (a) 52,000 (b) 0.00071. Write as an ordinary number: 6.1 × 10³.
6. Expand and simplify: (a) 4(2x − 3) (b) (x + 6)(x − 2) (c) (x − 5)²
7. Factorise: (a) 5x + 15 (b) x² + 7x + 12 (c) x² − 2x − 15 (d) x² − 81

## Homework

1. **The rumour, in a table.** In your notebook, make a table with two columns: "Day" (0 to 15) and "New people who hear it". Day 0 is Monday morning, when 1 person hears it; Day 1 is 2 new people, Day 2 is 4, and so on. Write each value as a power of 2 **and** as an ordinary number. On which day do more than 10,000 new people hear it? (Buner has roughly a million people. On which day would the new people alone be more than that?)
2. **Expand, then check.** Make up three of your own pairs of brackets, like (x + 2)(x − 7). Expand each one, then check it by putting x = 3 into both the brackets and your answer.

---

## Connections: how today links to everything else

- **ICT Week 5 (coming):** number systems. Binary is built entirely from powers of 2: 1, 2, 4, 8, 16... and computer memory is measured in them: 1 kilobyte is 2¹⁰ = 1024 bytes.
- **Programming Week 3 (coming):** the `**` operator, and Python's order of operations.
- **Week 2 (next week):** we use factorising to **solve** quadratic equations.
- **Week 9:** the most important rule of differentiation, the **power rule**, is all about indices. Negative and fraction powers will be everywhere. Today's work is what makes Week 9 easy.

## End of Calculus, Chapter 2

At the end of class, Madam Shazia gave them a challenge. "On the board. Factorise x² − x − 12. First to get it right goes home five minutes early."

Hands went up. Imran said (x − 3)(x + 4). Madam Shazia expanded it on the board, line by line: x² + 4x − 3x − 12 = x² + x − 12. "Close. The middle sign is wrong." Somebody else said (x − 6)(x + 2). She expanded that too. Wrong again.

Zarak had written all the pairs in his notebook, the way she'd shown them. One and minus twelve. Two and minus six. Three and minus four. Three and minus four added to minus one.

He didn't put his hand up. He wasn't sure. He checked it once more, putting in x = 2: (2 + 3)(2 − 4) = 5 × −2 = −10. And 4 − 2 − 12 = −10. The same.

A girl in the front row, with her hair tied back and a very neat notebook, said: "(x + 3)(x − 4)."

"Correct, Sana. Go home." But Sana didn't leave. She turned round in her seat, and looked straight at Zarak's notebook, open on his desk with its list of pairs and its little check at the bottom.

"You had it too," she said. "Why didn't you say?"

Zarak shrugged. "I wasn't sure."

"You checked it," said Sana. "With x equals two. I saw." She thought for a moment. "That's more than I did. I just guessed and got lucky."

Then she picked up her bag and went home five minutes early, and Zarak sat looking at his little check, and thought: *I knew. I actually knew.*

---

## A word for you before you sleep

Today you learned a language: powers, roots, letters for numbers. A language feels strange at first: the little raised numbers, the brackets, the x that could be anything. But every word you learned today will appear in every week from now to Week 16. If expanding felt slow, good: do it slowly, line by line, with a check at the end. Speed comes later, by itself. Being sure is better than being fast.

---

## Notes (hard words explained)

- **[N1] Power:** a number multiplied by itself a certain number of times. 2⁵ = 2 × 2 × 2 × 2 × 2.
- **[N2] Index (plural: indices):** the small raised number in a power, saying how many times to multiply. Also called the **exponent**.
- **[N3] Square root:** the number which, multiplied by itself, gives the number you started with. √36 = 6. The **cube root** does the same with three copies: ∛27 = 3.
- **[N4] Surd:** a root that isn't a whole number and is kept in root form, like √2 or 3√5, because its decimal never ends.
- **[N5] Scientific notation:** writing a number as (a number from 1 to just under 10) × (a power of 10). 3,000,000 = 3 × 10⁶.
- **[N6] Algebra:** the part of maths that uses letters (like x and y) to stand for numbers.
- **[N7] Expression:** a group of numbers, letters and signs, like 2x + 7, with no `=` sign. (When it has an `=`, it's an **equation**: next week.)
- **[N8] Expand:** to multiply out brackets, so that there are no brackets left.
- **[N9] Factorise:** to write an expression as a multiplication of brackets (or a number times a bracket). The opposite of expanding.
- **[N10] Quadratic:** an expression where the highest power of x is 2, like x² + 5x + 6.
- **Like terms:** terms with exactly the same letters and powers, like 3x and −5x, which can be added together.
- **Base:** the number being multiplied in a power. In 2⁵, the base is 2.
