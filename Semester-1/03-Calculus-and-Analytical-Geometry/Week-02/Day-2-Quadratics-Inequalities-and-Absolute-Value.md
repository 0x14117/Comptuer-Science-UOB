# Calculus Week 2, Day 2: Quadratic Equations, Inequalities and Absolute Value

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Calculus notebook, a pencil, an eraser, a ruler, Thonny (for checking)

---

## Yesterday, today, tomorrow

- **Yesterday:** linear equations, changing the subject, word problems, simultaneous equations.
- **Today:** **quadratic equations** (with x²): by factorising, by completing the square, and with the **quadratic formula**. Then **inequalities** (< and >), and **absolute value** equations and inequalities.
- **Tomorrow:** the problem class: Mamu's new room, and a maths lab where you draw a curve.

## Our story: Two answers (Calculus, Chapter 7)

On Tuesday evening, Mamu Sher Khan came to the house with a roll of string and a bundle of thin wooden pegs. Bibi wanted a new storeroom, for the flour and the winter wood.

"Forty square metres," Mamu said. "That's what the roof beams will cover. And Bibi wants it 3 metres longer than it is wide, so it fits along the back wall." He handed Zarak the string. "You're the university student. How wide?"

Zarak sat down on the step with his notebook. *Let x = the width.* Then the length was x + 3. Area is width times length.

x(x + 3) = 40

He expanded it: x² + 3x = 40. Then he stopped. There was an x². Yesterday's balance didn't work: he couldn't get x alone. He tried subtracting 3x and got x² = 40 − 3x, which still had x on both sides.

He thought about last week's lessons: factorising. *If one side were zero...* He moved the 40 over.

x² + 3x − 40 = 0

Two numbers that multiply to −40 and add to 3. One plus, one minus, the bigger one plus. Eight and five. (x + 8)(x − 5) = 0.

"Five," he said. "Or minus eight."

Mamu laughed. "Minus eight metres? Is the room going to be built inside the hill?"

"No... The maths gives two answers. But a wall can't be minus eight metres long. So it's five. Five metres wide, eight metres long."

Mamu pegged out a rectangle in the dust, five steps by eight, and stood in the middle of it, looking around. "Forty square metres," he said. "Bibi will want it bigger, of course."

> **Big question for you:** The maths gave Zarak two answers, and he had to use his common sense to throw one away. Do you think maths can ever give you the whole answer on its own? Or does a human always have to decide which answer makes sense in the real world?

---

## Today's goals

1. Solve **quadratic equations** by **factorising**.
2. Solve quadratic equations by **completing the square**, and with the **quadratic formula**.
3. Use the **discriminant** to say how many solutions a quadratic has.
4. Solve **linear inequalities**, and show the answer on a number line and in **interval notation**.
5. Solve equations and inequalities with **absolute value**.

---

## Part 1: Quadratic equations by factorising

A **quadratic equation** **[N1]** has an x² in it (and no higher power). Every quadratic can be written in the **standard form**:

```
ax² + bx + c = 0         (a is not 0)
```

### The key idea: the zero rule

If two numbers multiply to give **zero**, then at least one of them **must be zero**. (Try it: what two numbers multiply to 0? One of them has to be 0.) This is called the **zero product rule** **[N2]**.

So if (x + 8)(x − 5) = 0, then either x + 8 = 0 (so x = −8), or x − 5 = 0 (so x = 5).

**This only works with zero.** If (x + 8)(x − 5) = 12, you can't say anything about the brackets: 12 could be 3 × 4, or 2 × 6, or 1.5 × 8...

**The method:**

1. Move everything to one side, so the other side is **0**.
2. **Factorise** (Week 1).
3. Set each bracket equal to zero, and solve.
4. **Check** both answers.

### Worked example 1

Solve x² − 5x + 6 = 0.

```
x² − 5x + 6 = 0                 (already = 0)
(x − 2)(x − 3) = 0              (multiply to +6, add to −5: −2 and −3)

Either  x − 2 = 0    or    x − 3 = 0
        x = 2                  x = 3
```

**Check:** x = 2: 4 − 10 + 6 = 0 ✓. x = 3: 9 − 15 + 6 = 0 ✓.

### Worked example 2

Solve x² + 3x = 10.

```
x² + 3x = 10
x² + 3x − 10 = 0                (subtract 10: make one side 0 FIRST)
(x + 5)(x − 2) = 0              (multiply to −10, add to +3: +5 and −2)

x + 5 = 0  or  x − 2 = 0
x = −5         x = 2
```

**Check:** x = −5: 25 − 15 = 10 ✓. x = 2: 4 + 6 = 10 ✓.

### Worked example 3: two special kinds

Solve (a) x² = 49 (b) x² − 4x = 0

```
(a) x² = 49
    x = 7  or  x = −7           (both 7² and (−7)² are 49)
    We write this as  x = ±7    (± means "plus or minus")

(b) x² − 4x = 0
    x(x − 4) = 0                (common factor x)
    x = 0  or  x − 4 = 0
    x = 0  or  x = 4
```

**Careful with (b)!** It's tempting to divide both sides by x, to get x − 4 = 0, so x = 4. But then you **lose** the answer x = 0. Never divide both sides by something that could be zero. Factorise instead.

**Careful with (a)!** Don't forget the negative answer. A quadratic usually has **two** answers.

---

## Part 2: Completing the square

Not every quadratic factorises nicely. Try x² − 4x + 1 = 0: no two whole numbers multiply to 1 and add to −4. We need another method.

**Completing the square** **[N3]** uses the pattern from Week 1: (x + 3)² = x² + 6x + 9. Notice: the number inside the bracket (3) is **half** of the number in front of x (6).

### Worked example 4

Solve x² + 6x + 5 = 0 by completing the square.

```
x² + 6x + 5 = 0

Half of 6 is 3. So think of (x + 3)², which is x² + 6x + 9.
We have x² + 6x, which is (x + 3)² minus the extra 9:

x² + 6x = (x + 3)² − 9

So:
(x + 3)² − 9 + 5 = 0
(x + 3)² − 4 = 0
(x + 3)² = 4                    (add 4 to both sides)
x + 3 = ±2                      (square root of both sides: don't forget ±!)

x + 3 = 2   or   x + 3 = −2
x = −1           x = −5
```

**Check:** x = −1: 1 − 6 + 5 = 0 ✓. x = −5: 25 − 30 + 5 = 0 ✓. (This one does factorise, as (x + 1)(x + 5), so you can check that way too.)

The great thing about completing the square: it **always** works, even when factorising doesn't. And if you do it once with letters a, b and c instead of numbers, you get a formula that solves **every** quadratic.

---

## Part 3: The quadratic formula

If ax² + bx + c = 0, then:

```
         −b ± √(b² − 4ac)
    x = ------------------
               2a
```

This is the **quadratic formula** **[N4]**. It comes from completing the square on ax² + bx + c = 0 (see the "Pause and think" below). Learn it by heart. Say it out loud: "x equals minus b, plus or minus the square root of b squared minus four a c, all over two a."

### Worked example 5

Solve 2x² + 3x − 2 = 0 with the formula.

```
a = 2,  b = 3,  c = −2                  (write these down first: watch the signs!)

b² − 4ac = 3² − 4 × 2 × (−2)
         = 9 − (−16)
         = 9 + 16
         = 25

x = (−3 ± √25) / (2 × 2)
  = (−3 ± 5) / 4

x = (−3 + 5)/4 = 2/4 = 1/2     or     x = (−3 − 5)/4 = −8/4 = −2
```

**Check:** x = 1/2: 2 × 1/4 + 3/2 − 2 = 1/2 + 3/2 − 2 = 2 − 2 = 0 ✓. x = −2: 2 × 4 − 6 − 2 = 0 ✓.

### Worked example 6

Solve x² − 4x + 1 = 0. Give exact answers (as surds), and answers to 3 decimal places.

```
a = 1,  b = −4,  c = 1

b² − 4ac = (−4)² − 4 × 1 × 1
         = 16 − 4
         = 12

x = (−(−4) ± √12) / (2 × 1)
  = (4 ± √12) / 2
  = (4 ± 2√3) / 2                (√12 = √(4 × 3) = 2√3: Week 1 surds!)
  = 2 ± √3                       (divide both parts by 2)

x = 2 + √3 ≈ 3.732     or     x = 2 − √3 ≈ 0.268
```

**Check in Thonny's Shell:** `x = 2 + 3 ** 0.5` then `x * x - 4 * x + 1`. You'll get something like `0.0` or a tiny number like `8.9e-16` (that's 0.00000000000000089: the computer's rounding, as in Week 1). Either way, it's zero. ✓

### The discriminant: how many answers?

The part under the square root, **b² − 4ac**, is called the **discriminant** **[N5]**. It tells you how many answers there are, before you even finish:

| b² − 4ac | Number of real solutions | Why |
|---|---|---|
| positive (> 0) | **two** | ± gives two different numbers |
| zero (= 0) | **one** (a "repeated" root) | ± 0 gives the same number twice |
| negative (< 0) | **none** | you can't take the square root of a negative number |

### Worked example 7

How many solutions do these have? (a) x² + 2x + 5 = 0 (b) x² − 6x + 9 = 0

```
(a) a = 1, b = 2, c = 5:   b² − 4ac = 4 − 20 = −16   negative → no real solutions

(b) a = 1, b = −6, c = 9:  b² − 4ac = 36 − 36 = 0    zero → one solution
    x = 6/2 = 3             (and indeed x² − 6x + 9 = (x − 3)², so x = 3)
```

> 💭 **Pause and think:** Where does the formula come from? Take ax² + bx + c = 0, divide everything by a, and complete the square exactly as in worked example 4, with letters. It's hard, but if you manage it, you'll never need to "learn" the formula again: you'll know where it lives. (Try it after the practice. It's in the Answers file if you get stuck.)

---

## Part 4: Inequalities

An **inequality** **[N6]** compares two things that might **not** be equal:

| Sign | Meaning | Example |
|---|---|---|
| < | less than | 3 < 5 |
| > | greater than | 5 > 3 |
| ≤ | less than or equal to | x ≤ 4 means x can be 4, or anything below it |
| ≥ | greater than or equal to | age ≥ 18 to vote |

**Memory tip:** the sign is a mouth, and it always opens towards the **bigger** number.

The answer to an inequality is usually not one number but a whole **range** of numbers. We show it on a number line: a **filled** dot ● means "this number is included" (≤, ≥); an **empty** dot ○ means "not included" (<, >).

```
x < 5:       <===============○-----
                             5

x ≥ −2:      -----●===============>
                 −2
```

### Solving inequalities: the same as equations, with ONE exception

You can add, subtract, multiply and divide both sides, just like the balance. **But:** if you multiply or divide both sides by a **negative** number, you must **flip** the sign.

**Why?** 2 < 5 is true. Multiply both sides by −1: −2 and −5. But −2 is **bigger** than −5 (it's further right on the number line). So −2 > −5. The sign has flipped. Multiplying by a negative turns the number line round, like a mirror.

### Worked example 8

Solve (a) 3x − 4 < 11 (b) −2x + 3 ≥ 9

```
(a) 3x − 4 < 11
    3x < 15                     (add 4 to both sides)
    x < 5                       (divide by 3: positive, so no flip)

(b) −2x + 3 ≥ 9
    −2x ≥ 6                     (subtract 3)
    x ≤ −3                      (divide by −2: NEGATIVE, so FLIP ≥ to ≤)
```

**Check (b):** try x = −4 (which should work): −2(−4) + 3 = 8 + 3 = 11, and 11 ≥ 9 ✓. Try x = 0 (which shouldn't): 0 + 3 = 3, and 3 ≥ 9 is false ✓. Good: the answer behaves as it should.

### Double inequalities

### Worked example 9

Solve −1 < 2x + 3 ≤ 9.

This means 2x + 3 is **between** −1 and 9. Do the same thing to **all three** parts:

```
−1 < 2x + 3 ≤ 9
−4 < 2x ≤ 6                     (subtract 3 from all three parts)
−2 < x ≤ 3                      (divide all three by 2)
```

On a number line:

```
      -----○===============●-----
          −2               3
```

### Interval notation

Calculus books often write a range with brackets. A **round** bracket means "not included"; a **square** bracket means "included":

| Inequality | Interval | In words |
|---|---|---|
| −2 < x ≤ 3 | (−2, 3] | from −2 (not included) to 3 (included) |
| 1 ≤ x ≤ 4 | [1, 4] | from 1 to 4, both included |
| x < 5 | (−∞, 5) | everything below 5 |
| x ≥ −2 | [−2, ∞) | −2 and everything above |

The sign **∞** means **infinity** **[N7]**: "goes on for ever". It's never included (you can never reach it), so it always gets a round bracket.

---

## Part 5: Absolute value equations and inequalities

Remember from Week 1: **|x|** is the **distance** of x from 0. And **|x − a|** is the **distance between x and a** on the number line. Thinking of it as a distance makes everything easy.

### Worked example 10

Solve (a) |x − 3| = 5 (b) |2x + 1| = 7

```
(a) |x − 3| = 5  means "x is 5 away from 3".
    Walk 5 right from 3, or 5 left from 3:
    x − 3 = 5    or    x − 3 = −5
    x = 8              x = −2

    Check: |8 − 3| = |5| = 5 ✓    |−2 − 3| = |−5| = 5 ✓

(b) |2x + 1| = 7: the thing inside is either 7 or −7.
    2x + 1 = 7    or    2x + 1 = −7
    2x = 6              2x = −8
    x = 3               x = −4

    Check: |7| = 7 ✓    |−8 + 1| = |−7| = 7 ✓
```

### Worked example 11: Madam Shazia's reservoir

At the dam, the water level must stay **within 2 metres of 470 m** above sea level. Write this as an absolute value inequality, and solve it.

```
Let h = the water level (m).
"Within 2 m of 470" means the distance between h and 470 is at most 2:

|h − 470| ≤ 2

So h − 470 is between −2 and 2:
−2 ≤ h − 470 ≤ 2
468 ≤ h ≤ 472                    (add 470 to all three parts)
```

**Answer:** the level must be between **468 m and 472 m** (the interval [468, 472]).

**The two rules (think "distance"):**

| Inequality | Means | Answer |
|---|---|---|
| \|x − a\| < d | x is **closer** than d to a | a − d < x < a + d (one piece, in the middle) |
| \|x − a\| > d | x is **further** than d from a | x < a − d **or** x > a + d (two pieces, outside) |

### Worked example 12

Solve |x − 1| > 4.

```
"x is more than 4 away from 1": too far left, or too far right.

x − 1 < −4    or    x − 1 > 4
x < −3              x > 5
```

On a number line: two pieces, with a gap in the middle.

```
<=========○-----------------------○=========>
         −3                       5
```

> 💭 **Pause and think:** |x − 470| ≤ 2 is how an engineer writes "close enough". Every machine part has a **tolerance**: a bolt might have to be 10 mm, give or take 0.1 mm: |d − 10| ≤ 0.1. In Week 6, the definition of a **limit** uses exactly this idea: "as close as you like". You've just met the most important idea in calculus, wearing work clothes.

---

## Summary (read twice)

- **Quadratic:** ax² + bx + c = 0. Make one side **0**, then factorise, and use the **zero rule**. Never divide by x: you lose x = 0.
- **Completing the square:** x² + bx = (x + b/2)² − (b/2)². Always works.
- **Quadratic formula:** x = (−b ± √(b² − 4ac)) / 2a. Write a, b, c down first, with their signs.
- **Discriminant** b² − 4ac: positive → 2 solutions, zero → 1, negative → none.
- **Inequalities:** like equations, but **flip the sign** when you multiply or divide by a negative.
- Number lines: ● included, ○ not included. Intervals: [ ] included, ( ) not; ∞ always ( ).
- **Absolute value = distance.** |x − a| = d → x = a ± d. |x − a| < d → one piece in the middle. |x − a| > d → two pieces outside.

---

## Checklist: tick when done

- [ ] Explained the zero product rule to someone (or out loud to myself).
- [ ] Did worked examples 1 to 12 myself, on paper, before looking at the working.
- [ ] Wrote the quadratic formula from memory three times.
- [ ] Checked example 6 in Thonny's Shell.
- [ ] Drew the number lines for examples 9 and 12.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Write a, b and c first.** Before using the quadratic formula, always write a line like "a = 2, b = −3, c = −5", **with the signs**. Then put them into the formula in brackets: (−3)², not −3². More marks are lost in the quadratic formula from a missing minus sign than from anything else.

## Study tip

**Learn a formula by using it, not by staring at it.** Write the quadratic formula at the top of a page. Then solve five quadratics with it, writing the formula out again each time. By the fifth time, you'll find you don't need to look. That's how formulas really go into memory: through your pencil, not your eyes.

---

## Revision questions

1. Solve by factorising: (a) x² − 7x + 12 = 0 (b) x² + x − 20 = 0 (c) x² = 5x (d) x² − 64 = 0
2. Solve by completing the square: x² + 4x − 5 = 0
3. Solve with the formula, giving exact answers: (a) x² + 2x − 4 = 0 (b) 3x² − 5x + 1 = 0
4. Use the discriminant to say how many solutions: (a) x² + x + 1 = 0 (b) 4x² − 4x + 1 = 0 (c) x² − 3x − 7 = 0
5. Solve, and show on a number line: (a) 5x + 2 > 17 (b) 4 − 3x ≤ 10 (c) 1 ≤ 3x − 2 < 7
6. Write in interval notation: (a) x > 4 (b) −1 ≤ x < 6 (c) x ≤ 0
7. Solve: (a) |x + 2| = 6 (b) |x − 5| < 3 (c) |x| ≥ 2

## Homework

1. **Two answers.** Make up a story problem (like Bibi's storeroom) that leads to a quadratic equation, where one answer makes sense and the other doesn't. Solve it, and write one sentence explaining which answer you threw away, and why.
2. **Close enough.** Find three "tolerances" in real life: things that must be "about right", but not exact (the weight of a bag of flour, the time a bus leaves, the length of a brick from Mamu). Write each one as an absolute value inequality, like |w − 10| ≤ 0.2.

---

## Connections: how today links to everything else

- **Week 1:** factorising (Part 1), surds (example 6), absolute value as distance (Part 5).
- **Programming Week 4:** `if` statements use exactly these signs: `<`, `>`, `<=`, `>=`. Python writes ≤ as `<=`.
- **Week 3:** a quadratic is a **parabola** (a U-shaped curve), and its solutions are where the curve crosses the x-axis.
- **Week 4:** inequalities describe the **domain** of a function: which x's are allowed.
- **Week 6:** the definition of a **limit** is built from absolute value inequalities, like |x − a| < d.
- **Week 11:** finding the **largest** or **smallest** value of something (the biggest field for a given fence) needs equations like today's.

## End of Calculus, Chapter 7

The next morning, Mamu came back with a cart of stones, and found Zarak's notebook still on the step where he'd left it. He couldn't read much English, but he could read numbers, and he followed the lines down the page with a thick finger: x(x + 3) = 40, and then the brackets, and then the two answers, 5 and −8, and the −8 crossed out with a neat line.

When Zarak came out, Mamu was still holding it.

"You crossed one out," he said.

"It didn't make sense. A wall can't be minus eight."

Mamu nodded slowly. "When I was young, I worked for a contractor in Peshawar. He had a big book of numbers from an engineer, for a building. He followed it exactly. One of the numbers was wrong, a mistake by the engineer, a beam much too thin. Everyone could see it was too thin, just by looking. But it was written in the book, so he built it." He gave Zarak the notebook. "The roof came down in the first monsoon. Nobody was hurt, thank God."

He picked up the first stone of Bibi's storeroom.

"The numbers are a good servant," he said. "But you must always look at the wall."

---

## A word for you before you sleep

Today was a big day: three ways to solve a quadratic, inequalities that flip, and absolute values that split into two. If it felt like a lot, that's because it **was** a lot. But notice what kept coming back: the zero rule, the balance, and "distance from a number". Three simple ideas, doing a lot of work. And notice Zarak's −8: maths gives you all the possible answers, and then **you** decide which one fits the world. That's not a weakness of maths. It's the reason the world needs people who understand it.

---

## Notes (hard words explained)

- **[N1] Quadratic equation:** an equation with x² as the highest power of x. Standard form: ax² + bx + c = 0.
- **[N2] Zero product rule:** if two numbers multiply to give 0, at least one of them is 0.
- **[N3] Completing the square:** rewriting x² + bx as (x + b/2)² − (b/2)², so that a quadratic can be solved by taking a square root.
- **[N4] Quadratic formula:** x = (−b ± √(b² − 4ac)) / 2a. It solves any quadratic ax² + bx + c = 0.
- **[N5] Discriminant:** b² − 4ac, the part under the square root in the formula. Its sign tells you how many solutions there are.
- **[N6] Inequality:** a maths sentence using <, >, ≤ or ≥ instead of =.
- **[N7] Infinity (∞):** the idea of something going on for ever, bigger than any number. It isn't a number itself.
- **±:** "plus or minus". x = ±7 means x = 7 or x = −7.
- **Interval:** a range of numbers on the number line, like [468, 472].
- **Tolerance:** how far from the exact value something is allowed to be, and still be acceptable.
