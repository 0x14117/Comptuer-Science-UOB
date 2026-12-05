# Calculus Week 4, Day 1: What Is a Function?

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, Thonny, Desmos if you can

---

## Yesterday, today, tomorrow

- **Last week:** coordinate geometry: points, lines, circles and conics on a grid.
- **Today:** **functions**: what they are, the notation **f(x)**, how to work them out, their **domain** and **range**, the **vertical line test**, and **piecewise** functions (with different rules for different x's).
- **Tomorrow:** **combining** functions, **inverse** functions, and **moving** graphs around.

## Our story: The machine (Calculus, Chapter 16)

On Monday, Madam Shazia brought a cardboard box into class. It had a slot cut in the top, a slot cut in the bottom, and a word written on the side in big letters: **f**.

"This is a machine," she said. "Imran, give me a number."

"Five."

She wrote 5 on a slip of paper and pushed it into the top slot. She put her hand inside the box, fumbled about, and pulled a slip out of the bottom. It said **13**.

"Sana, another number."

"Zero."

In: 0. Out: **3**.

"Zarak?"

"Minus one."

In: −1. Out: **1**.

"What does the machine do?" said Madam Shazia.

The class stared at the three pairs on the board. 5 → 13. 0 → 3. −1 → 1.

"It doubles it," said Zarak slowly, "and adds three."

"Prove it. Give me a number, and tell me what will come out, **before** I put it in."

"Ten," said Zarak. "Twenty-three will come out."

She pushed 10 into the slot. She pulled out a slip. **23**.

"A **function**," said Madam Shazia, putting the box on her desk, "is a machine like this. A number goes in. **Exactly one** number comes out. Every time you put in the same number, you get the same number out. Never two. Never sometimes one and sometimes another." She tapped the box. "And here's the important part. **Calculus is the study of functions.** Not numbers. Not equations. Functions: how the number that comes out **changes** when you change the number you put in."

> **Big question for you:** Madam Shazia's machine always gives the same output for the same input. People aren't like that: ask the same person the same question on two different days, and you might get two different answers. Is that a weakness, or a strength? Would you want to be as reliable as a function?

---

## Today's goals

1. Explain what a **function** is, using inputs and outputs.
2. Use **function notation** f(x), and work out values like f(3) and f(a + 1).
3. Find the **domain** and **range** of a function.
4. Use the **vertical line test** to decide if a graph is a function.
5. Work with **piecewise** functions, and write one as a Python `if` statement.

---

## Part 1: Functions as machines

A **function** **[N1]** is a rule that takes each **input** and gives exactly **one output**.

```
              +---------------+
   input  →   |   double it,  |   →  output
     x        |   then add 3  |       2x + 3
              +---------------+
```

You've already met hundreds of functions without the name:

- **Price:** the input is how many Chargers you buy; the output is how much you pay (900 × the number).
- **Temperature:** the input is a temperature in °C; the output is the same temperature in °F.
- **Area of a square:** the input is the side length; the output is the side squared.
- **The flock book:** the input is a date; the output is how many animals came home that evening.

What makes it a function is: **one input gives one output**. Different inputs **can** give the same output (two different days could both have 46 animals home), but one input can **never** give two different outputs (one evening can't have both 46 and 45 home).

---

## Part 2: Function notation

We give the function a name, usually **f** (for "function"), and write:

```
f(x) = 2x + 3
```

Say it: "f of x equals two x plus three". It means: "the function f takes x, and gives back 2x + 3".

**f(x) does NOT mean f times x.** It means "f, applied to x". The brackets hold the input.

To work out f(4), put 4 **everywhere** there's an x:

### Worked example 1

f(x) = 2x + 3. Find f(4), f(−1), f(0) and f(a).

```
f(4)  = 2(4) + 3 = 8 + 3 = 11
f(−1) = 2(−1) + 3 = −2 + 3 = 1
f(0)  = 2(0) + 3 = 0 + 3 = 3
f(a)  = 2a + 3                   (the input can be a letter: just put it in)
```

**Tip:** when you put a number into a function, **always** put it in brackets first: 2(−1), not 2−1. Brackets protect the signs.

### Worked example 2

g(x) = x² − 3x. Find g(2), g(−1), and g(x + 1).

```
g(2)  = (2)² − 3(2) = 4 − 6 = −2

g(−1) = (−1)² − 3(−1) = 1 + 3 = 4      ((−1)² = +1;  −3 × −1 = +3)

g(x + 1) = (x + 1)² − 3(x + 1)          (replace EVERY x with (x + 1), in brackets)
         = x² + 2x + 1 − 3x − 3          (expand)
         = x² − x − 2                    (collect like terms)
```

**Check g(x + 1) with a number:** let x = 2. Then g(x + 1) = g(3) = 9 − 9 = 0. And x² − x − 2 = 4 − 2 − 2 = 0. ✓

Putting **(x + h)** into a function will be the very first step of calculus, in Week 7. Practise it now.

### Worked example 3: working backwards

f(x) = 2x + 3. For which x is f(x) = 17?

```
2x + 3 = 17           (f(x) = 17 means "the output is 17")
2x = 14
x = 7
```

**Check:** f(7) = 14 + 3 = 17 ✓. Finding the input from the output is **solving an equation** (Week 2).

### Other letters

Functions can have any name, and the input any letter. **A(r) = πr²** is a function called A (area), with input r (radius). **C(n) = 900n** is the cost of n Chargers. Using a letter that means something helps you remember what the function is for.

---

## Part 3: Domain and range

- The **domain** **[N2]** is the set of all the inputs that are **allowed**.
- The **range** **[N3]** is the set of all the outputs that can **come out**.

For f(x) = 2x + 3, you can put in **any** real number, so the domain is **all real numbers**, (−∞, ∞). And any number can come out, so the range is also all real numbers.

But some functions refuse certain inputs. There are two main things that are **not allowed** with real numbers:

1. **Dividing by zero.**
2. **Taking the square root of a negative number.**

### Worked example 4: finding the domain

Find the domain of (a) f(x) = 1/(x − 2) (b) g(x) = √(x − 3) (c) h(x) = √(5 − x)

```
(a) We can't divide by zero, so x − 2 ≠ 0, so x ≠ 2.
    Domain: all real numbers except 2.
    (In intervals: (−∞, 2) and (2, ∞).)

(b) We can't take the square root of a negative, so x − 3 ≥ 0, so x ≥ 3.
    Domain: x ≥ 3,  or  [3, ∞).

(c) 5 − x ≥ 0
    5 ≥ x               (add x to both sides)
    x ≤ 5
    Domain: x ≤ 5,  or  (−∞, 5].
```

**Check (b):** g(7) = √4 = 2 ✓ (allowed). g(3) = √0 = 0 ✓ (allowed). g(2) = √(−1): not a real number ✗ (not allowed).

### Real-life domains

In real problems, the **story** also limits the domain. If C(n) = 900n is the cost of n Chargers, then n must be a whole number, 0 or more: you can't buy −3 or 2.7 Chargers. The domain is {0, 1, 2, 3, ...}, even though the formula would work for any number.

### Worked example 5: finding the range

Find the range of (a) f(x) = x² (b) f(x) = x² + 1 (c) f(x) = −x² + 4

```
(a) x² is never negative (any number squared is 0 or more). It can be 0 (when x = 0),
    and it can be as big as you like.
    Range: f(x) ≥ 0,  or  [0, ∞).

(b) x² ≥ 0, so x² + 1 ≥ 1.
    Range: [1, ∞).

(c) x² ≥ 0, so −x² ≤ 0, so −x² + 4 ≤ 4.     (multiplying by −1 flips the ≥: Week 2!)
    Range: (−∞, 4].
```

**The best way to find a range: draw the graph** (or look at it in Desmos), and see how low and how high it goes.

---

## Part 4: The graph of a function, and the vertical line test

The **graph** of a function f is all the points (x, f(x)). So the output becomes the **y**: y = f(x).

To draw it: make a table of x values, work out f(x) for each, plot, and join with a smooth line.

**Is every graph a function?** No. Remember the rule: one input, one output. On a graph, the input is x. If there's an x with **two** different y's above and below it, it's not a function.

**The vertical line test** **[N4]:** imagine a vertical line (like a wall) sliding across the graph from left to right. If it ever touches the graph **more than once**, the graph is **not** a function.

```
     y = x²               circle x² + y² = 9
                               ___
  \         /                /     \
   \       /     ✓          |   |   |     ✗  the line hits it twice
    \     /                 |   |   |
     \___/                   \__|__/
       |                        |
     a vertical line hits     a vertical line hits
     it once                  it twice
```

- **y = x²:** every vertical line hits it once. **A function.** ✓
- **x² + y² = 9 (a circle):** the line x = 0 hits it at (0, 3) and (0, −3). **Not a function.** ✗ (For one input, x = 0, there are two outputs.)
- **A straight line y = mx + c:** a function ✓. **A vertical line x = 2:** not a function ✗ (one x, infinitely many y's).

> 💭 **Pause and think:** Baba's flock book says that on 2026-11-25, 46 animals came home. Could the flock book ever say two different numbers for the same evening? What would that mean? Why did the Flock Manager program in Programming Week 16 keep only the **latest** count for each day (the `latest_per_day` function)? Was it turning the evenings into a function?

---

## Part 5: Piecewise functions

Sometimes one rule isn't enough. A **piecewise function** **[N5]** uses **different rules for different parts of the domain**.

### Worked example 6: Uncle's delivery charge

Uncle now delivers to nearby villages. He charges Rs 100 for any delivery up to 5 km. After that, he adds Rs 20 for every km beyond 5. Write the charge C as a function of the distance d (km). Find C(3), C(5), C(8).

```
         ⎧ 100                  if 0 < d ≤ 5
C(d) =   ⎨
         ⎩ 100 + 20(d − 5)      if d > 5

C(3) = 100                       (3 ≤ 5: use the top rule)
C(5) = 100                       (5 ≤ 5: still the top rule)
C(8) = 100 + 20(8 − 5)           (8 > 5: bottom rule)
     = 100 + 20 × 3
     = 160
```

**Its graph:** a flat line at 100 from 0 to 5, then a straight line going up with gradient 20.

```
  C
  ^
  |                          /
200 +                      /
  |                      /
  |                    /
100 +--------------- •
  |
  +----+----+----+----+----+----+----+---> d
       1    2    3    4    5    6    7
```

### The absolute value function is piecewise

```
         ⎧  x       if x ≥ 0
|x|  =   ⎨
         ⎩ −x       if x < 0
```

For a negative x, −x is positive: |−4| = −(−4) = 4. Its graph is a V shape, with its point at the origin.

### Piecewise functions in Python

You learned `if` in Programming Week 4. A piecewise function **is** an `if` statement. Type this in Thonny and save it as `delivery.py`:

```python
# delivery.py
# Uncle's delivery charge, C(d).

d = float(input("Distance in km: "))

if d <= 5:
    charge = 100
else:
    charge = 100 + 20 * (d - 5)

print(f"Delivery charge: Rs {charge}")
```

Run it with 3, 5 and 8. Do you get 100, 100 and 160? (Python shows 160.0, because d is a float. It is the same number.) Then try 12.5 km. You should get Rs 250.0.

---

## Summary (read twice)

- A **function** takes each input to **exactly one** output.
- **f(x) = ...** means "f applied to x". To find f(3), replace **every** x with (3), in brackets.
- **Domain:** the allowed inputs. Watch for **dividing by zero** and **square roots of negatives**, and for limits from the story.
- **Range:** the outputs that can come out. Draw the graph to find it.
- **Graph:** the points (x, f(x)). **Vertical line test:** if a vertical line can hit it twice, it's not a function.
- **Piecewise:** different rules for different parts of the domain. In Python, it's an `if`.

---

## Checklist: tick when done

- [ ] Explained Madam Shazia's machine in my own words.
- [ ] Did worked examples 1 to 6 myself, on paper, before looking at the working.
- [ ] Drew y = x² and a circle, and tried the vertical line test on each with a ruler.
- [ ] Drew the graph of Uncle's delivery charge.
- [ ] Typed and ran `delivery.py` with 3, 5, 8 and 12.5.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Brackets in, brackets out.** Every time you put something into a function, put it in brackets first: f(−3) = 2(−3) + 3, g(x + 1) = (x + 1)² − 3(x + 1). Then expand. It's one extra step, and it stops nearly every sign mistake. Zarak's "one thing" from Week 1 was signs: brackets are the cure.

## Study tip

**Find functions everywhere today.** On the bus, in the shop, at home: look for things where one number decides another. The fare depends on the distance. The cooking time depends on the amount of rice. The phone bill depends on the minutes. Write down three, and for each one ask: what's the input? What's the output? Is it one output for each input?

---

## Revision questions

1. f(x) = 5x − 2. Find (a) f(3) (b) f(−2) (c) f(0) (d) the x for which f(x) = 23
2. g(x) = x² + 2x − 1. Find (a) g(1) (b) g(−3) (c) g(a) (d) g(x − 1), simplified
3. Find the domain of: (a) f(x) = 3/(x + 4) (b) g(x) = √(2x − 6) (c) h(x) = x² − 7
4. Find the range of: (a) f(x) = x² − 5 (b) g(x) = 3 − x² (c) h(x) = |x| + 2
5. Which of these are functions? (a) y = 3x − 1 (b) x² + y² = 16 (c) y = x³ (d) x = 4
6. A taxi charges Rs 150 for the first 2 km, and Rs 40 for each km after that. (a) Write the charge as a piecewise function T(d). (b) Find T(1), T(2), T(6).
7. A(r) = πr² gives the area of a circle of radius r. What is its domain, in real life? Why?

## Homework

1. **Your own machine.** Make a function machine from a box (or just a folded paper). Choose a secret rule, like "square it and take away 1". Ask someone at home to give you numbers, and give back the outputs, until they guess the rule. Then swap.
2. **Piecewise at home.** Find one real piecewise rule in your life: a phone package, an electricity bill (WAPDA/PESCO bills have different rates for different amounts), a shop discount for buying more. Write it as a piecewise function, and as a Python `if`.

---

## Connections: how today links to everything else

- **Week 2:** solving f(x) = 17 is solving an equation. Domains use inequalities.
- **Week 3:** every line y = mx + c and every parabola is the graph of a function. A circle isn't.
- **Programming Week 4:** `if` and `else` (piecewise functions). **Programming Week 7:** Python's own functions, with `def`, are machines with inputs and outputs too: same idea!
- **Programming Week 16:** `latest_per_day` made sure each date has one count, like a function.
- **Week 6 onwards:** limits, derivatives and integrals are all things we do **to functions**.

## End of Calculus, Chapter 16

After class, Imran went up to Madam Shazia's desk. "Madam, can I see inside the box?"

She pushed it over. He opened the flaps and looked in.

It was empty. Completely empty.

"But... the slips of paper..."

Madam Shazia opened her left hand. In it was a little stack of slips, already written: 13, 3, 1, 23, and a few more. "I did the sums in my head while you watched the box," she said. "The box doesn't do anything. The rule does."

Imran stared at her. Then he started to laugh. "So the function isn't the box."

"The function is never the box," said Madam Shazia. "It's the **rule**. The box is just a way to see it. A formula is a way to see it. A graph is a way to see it. A table, a Python program, a sentence in Urdu: all ways to see the same rule." She put the empty box under her arm. "This week, you'll learn to see one function in all those ways at once. That's what makes calculus possible."

Walking home, Zarak thought about the flock book in Baba's tin trunk. Forty years of dates, and for each date, a number. *That's a function too*, he thought. *Baba wrote down a function for forty years, and never knew its name.*

---

## A word for you before you sleep

Today you met the most important idea in this whole course. Everything from now to Week 16 is about functions: how they change (derivatives), what they add up to (integrals), what they get close to (limits). And it's not a hard idea: a machine, one number in, one number out. If you understand Madam Shazia's empty box, you understand the heart of calculus. The rest is learning to ask the box better questions.

---

## Notes (hard words explained)

- **[N1] Function:** a rule that takes each input to exactly one output. Written f(x).
- **[N2] Domain:** all the inputs a function allows.
- **[N3] Range:** all the outputs a function can give.
- **[N4] Vertical line test:** a graph is a function only if no vertical line crosses it more than once.
- **[N5] Piecewise function:** a function with different rules for different parts of its domain.
- **Input / output:** what goes into a function, and what comes out.
- **Notation:** a way of writing something with symbols, like f(x).
