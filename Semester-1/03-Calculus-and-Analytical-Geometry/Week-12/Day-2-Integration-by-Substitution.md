# Calculus Week 12, Day 2: Integration by Substitution

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, a calculator (**radian mode**), Thonny, your method card

---

## Yesterday, today, tomorrow

- **Yesterday:** antiderivatives: going backwards, the + C, the power rule backwards, the table backwards, and finding C.
- **Today:** **integration by substitution** **[N1]**: the chain rule, backwards. How to integrate a function inside a function, by giving the inside a new name, u.
- **Tomorrow:** the problem class: rates into amounts. The tank, the bus, the sick lamb, Bibi's dahi, and more.

## Our story: Every screw on the paper (Calculus, Chapter 57)

On Monday, Zarak went to Uncle's shop after college, and found Faheem sitting on the floor surrounded by pieces of a phone.

"I took it apart," said Faheem, unhappily. "To change the screen. Now I can't put it back. There's a screw left over."

Uncle came out from the back, and looked at the floor, and sighed the sigh of a man who had seen this many times.

He took a clean sheet of paper and a pen. "Again," he said. "Take it apart again. This time, every screw goes on the paper, in a row, in the order it came out. Next to each one, write where it came from."

Faheem started again, slowly. Screw: *back, top left*. Screw: *back, top right*. Bracket: *over the battery*. Small screw: *bracket*.

"Now the new screen. Now put it back, from the **end** of the row to the start."

Half an hour later, the phone was together. Nothing left over. It switched on.

"The left-over screw," said Uncle, picking it up from the floor, "came from a different phone. Last week." He put it in a tin.

Zarak was thinking about yesterday's lecture. Taking something apart was easy, like differentiating: you just follow the steps. Putting it back together was hard, like integrating. Unless you **wrote down** every step as you went.

The next morning, Madam Shazia wrote **substitution** on the board, and said: "Write down every change you make. When you change x into u, everything with an x must change. Nothing left over."

Zarak wrote in the margin: *every screw on the paper.*

> **Big question for you:** Uncle's rule is: write each step down as you take something apart, so you can put it back. Where else is it important to keep a record of what you changed, so you can undo it later? (Think of cooking, building, computers, or even an argument with a friend.)

---

## Today's goals

1. Recognise when an integral is a **chain rule backwards**: a function of an inside, times the derivative of the inside.
2. Use **substitution** in five steps: choose u, find du **[N2]**, swap everything, integrate, swap back.
3. Use the **linear inside** **[N3]** shortcut: ∫ f(ax + b) dx = F(ax + b)/a + C.
4. Use the **f'/f** pattern: ∫ f'(x)/f(x) dx = ln|f(x)| + C.
5. Know that some integrals **can't** be done with a formula.
6. Check antiderivatives in Python, with functions stored in a **dictionary**.

---

## Part 1: The chain rule, backwards

From Week 10, the chain rule:

```
d/dx [(x² + 1)⁴] = 4(x² + 1)³ × 2x
```

So, going backwards:

```
∫ 4(x² + 1)³ × 2x dx = (x² + 1)⁴ + C
```

Look at the shape of the thing inside the ∫:

```
4(x² + 1)³   ×   2x
└─ outside ─┘    └─ the derivative of the inside ─┘
   (of the inside)
```

**The pattern:** when you see a function of an inside, **multiplied by the derivative of that inside**, it came from the chain rule. You can go backwards.

> 💭 **Pause and think:** Which of these has the pattern? (a) ∫ 3x²(x³ + 5)⁷ dx (b) ∫ (x³ + 5)⁷ dx (c) ∫ cos(x²) × 2x dx. (Answer: (a) and (c). In (b), the 3x² is missing, so there's nothing to "undo" the chain with.)

---

## Part 2: Substitution in five steps

Spotting the pattern by eye works for easy ones. For the rest, use **substitution**: give the inside a new name, u.

1. **Choose u:** usually the **inside** of a bracket, a root, or a power.
2. **Find du:** differentiate: du/dx = ..., so **du = (...) dx**.
3. **Swap everything:** replace every x-thing with a u-thing. **No x may be left over.** (Every screw on the paper.)
4. **Integrate** in u. It should now be a simple one from the table.
5. **Swap back:** put u = (the inside) back in. Add + C.

### Worked example 1: ∫ 2x(x² + 1)³ dx

```
1. u = x² + 1
2. du/dx = 2x,  so  du = 2x dx
3. ∫ (x² + 1)³ × 2x dx  =  ∫ u³ du        (the 2x dx becomes du)
4.                      =  u⁴/4 + C
5.                      =  (x² + 1)⁴/4 + C
```

**Check** (always!): d/dx [(x² + 1)⁴/4] = 4(x² + 1)³ × 2x / 4 = 2x(x² + 1)³ ✓

### Worked example 2: when the number is wrong: ∫ x(x² + 4)⁵ dx

```
1. u = x² + 4
2. du = 2x dx.  But we only have x dx, not 2x dx.
   So:  x dx = ½ du
3. ∫ (x² + 4)⁵ × x dx = ∫ u⁵ × ½ du = ½ ∫ u⁵ du
4.                    = ½ × u⁶/6 + C = u⁶/12 + C
5.                    = (x² + 4)⁶/12 + C
```

A wrong **number** is fine: divide it out. A wrong **x-power** is not fine: if du = 2x dx and you have x² dx, the trick doesn't work.

### Worked example 3: a root: ∫ x√(x² + 4) dx

```
1. u = x² + 4
2. du = 2x dx, so x dx = ½ du
3. ∫ √(x² + 4) × x dx = ∫ √u × ½ du = ½ ∫ u^(1/2) du
4.                    = ½ × u^(3/2)/(3/2) + C = ⅓ u^(3/2) + C
5.                    = ⅓(x² + 4)^(3/2) + C
```

### Worked example 4: with eˣ: ∫ x e^(x²) dx

```
1. u = x²   (the power is the inside)
2. du = 2x dx, so x dx = ½ du
3. ∫ e^(x²) × x dx = ∫ eᵘ × ½ du
4.                 = ½ eᵘ + C
5.                 = ½ e^(x²) + C
```

### Worked example 5: with sin and cos: ∫ sin³x cos x dx

```
1. u = sin x   (sin³x = (sin x)³: the inside is sin x)
2. du = cos x dx
3. ∫ (sin x)³ × cos x dx = ∫ u³ du
4.                       = u⁴/4 + C
5.                       = sin⁴x/4 + C
```

> 💭 **Pause and think:** How do you choose u? Look for something whose **derivative is also there** (up to a number). In Example 5, cos x is the derivative of sin x, and it's sitting right there. If you choose u = cos x instead, du = −sin x dx, and there's no sin x to match. Try it and see it fail.

---

## Part 3: Two shortcuts

### Shortcut 1: a linear inside: ∫ f(ax + b) dx

When the inside is **ax + b** (a straight line), du = a dx, so dx = du/a. The answer is always "integrate as usual, then **divide by a**":

```
∫ (3x + 1)⁵ dx = (3x + 1)⁶/6 ÷ 3 + C = (3x + 1)⁶/18 + C
∫ cos(4x − 1) dx = sin(4x − 1)/4 + C
∫ e^(5x + 2) dx = e^(5x + 2)/5 + C
∫ 1/(2x + 3) dx = ln|2x + 3|/2 + C
```

Check the first: d/dx [(3x + 1)⁶/18] = 6(3x + 1)⁵ × 3/18 = (3x + 1)⁵ ✓

You already did this yesterday for e^(kx) and cos(kx). It works for any linear inside.

**Warning:** this works **only** for a straight-line inside. ∫ (x² + 1)⁵ dx is **not** (x² + 1)⁶/(6 × 2x). There's no 2x outside to cancel. (You'd have to multiply it all out.)

### Shortcut 2: the top is the derivative of the bottom: ∫ f'(x)/f(x) dx

```
∫ 2x/(x² + 1) dx
1. u = x² + 1,  du = 2x dx
3. = ∫ 1/u du
4. = ln|u| + C
5. = ln(x² + 1) + C          (x² + 1 is always positive, so no |...| needed)
```

In general:

```
∫ f'(x)/f(x) dx = ln|f(x)| + C
```

**When the top is the derivative of the bottom, the answer is ln of the bottom.**

```
∫ 3x²/(x³ + 7) dx = ln|x³ + 7| + C
∫ cos x/sin x dx = ln|sin x| + C
∫ x/(x² + 9) dx = ½ ∫ 2x/(x² + 9) dx = ½ ln(x² + 9) + C     (fix the number first)
```

---

## Part 4: Integrals with no formula

Look at these two:

```
∫ x e^(x²) dx = ½ e^(x²) + C        (Example 4: easy)
∫ e^(x²) dx   = ???
```

The second one has no x outside, so substitution has nothing to work with. And here's the surprise: **nobody can do it**. Not "it's hard". It has been **proved** that there is no formula for it, made of powers, roots, eˣ, ln, sin and cos.

It's just like Abel and the x⁵ equation (Week 11): some questions have no formula. And just like then, we can still find the **numbers**, very accurately, with a good method. You'll see how in Week 14 (numerical integration). And in Statistics, e^(−x²) is the famous bell curve, and its integral is in every statistics table, worked out by numbers.

> 💭 **Pause and think:** Differentiating is always possible: there's a rule for everything. Integrating is not. Taking apart is easy; putting together is hard, and sometimes impossible without the instructions. Why do you think the world is made like that?

---

## Lab: Checking integrals (Programming Week 12: dictionaries)

You can always check an antiderivative by differentiating it. Today, Python does it for you, with the slope trick from Week 7: (F(x + h) − F(x − h))/(2h) should be very close to f(x).

There's one new idea: in Python, you can **store functions in a tuple or a dictionary**, just like numbers or strings. Here, each value in the dictionary is a **tuple** of two functions: (f, F).

Type this program and save it as `check_integrals.py`:

```python
# check_integrals.py
# Check antiderivatives: is F'(x) the same as f(x)?
import math

def f1(x):
    return 2 * x * (x ** 2 + 1) ** 3

def F1(x):
    return (x ** 2 + 1) ** 4 / 4

def f2(x):
    return x * math.sqrt(x ** 2 + 4)

def F2(x):
    return (x ** 2 + 4) ** 1.5 / 3

def f3(x):
    return math.sin(x) ** 3 * math.cos(x)

def F3(x):
    return math.sin(x) ** 4 / 4

def f4(x):
    return x * math.exp(x ** 2)

def F4(x):
    return math.exp(x ** 2)          # a mistake! Can you find it?

problems = {
    "2x(x²+1)³":    (f1, F1),
    "x√(x²+4)":     (f2, F2),
    "sin³x cos x":  (f3, F3),
    "x e^(x²)":     (f4, F4),
}

h = 0.00001
for name, pair in problems.items():
    f, F = pair
    worst = 0
    for x in [0.3, 0.7, 1.1, 1.5]:
        slope = (F(x + h) - F(x - h)) / (2 * h)
        gap = abs(slope - f(x))
        if gap > worst:
            worst = gap
    if worst < 0.001:
        print(name, ": correct")
    else:
        print(name, ": WRONG (out by up to", round(worst, 3), ")")
```

You should see:

```
2x(x²+1)³ : correct
x√(x²+4) : correct
sin³x cos x : correct
x e^(x²) : WRONG (out by up to 14.232 )
```

Notice: `f, F = pair` unpacks **[N4]** the tuple, just as in Programming. And `f` and `F` are now **names for functions**, so `f(x)` and `F(x)` call them.

**Your turn:**

1. Fix `F4` (Worked example 4 has the answer), and run it again. All four should say "correct".
2. Add a fifth problem: ∫ (3x + 1)⁵ dx = (3x + 1)⁶/18. Write `f5` and `F5`, and add them to the dictionary.
3. Add a sixth: ∫ 2x/(x² + 1) dx = ln(x² + 1). (`math.log` is ln.)
4. Put in a **wrong** answer on purpose: for problem 5, try (3x + 1)⁶/6 (the "forgot to divide by 3" mistake). How big is the gap? Then put it right again.

**Mark your lab (out of 10):**

- 3 marks: `check_integrals.py` runs and gives the output above.
- 2 marks: you found and fixed the mistake in `F4`.
- 3 marks: problems 5 and 6 added, both "correct".
- 2 marks: you tried the wrong answer in question 4, and wrote down the gap.

---

## Summary (read twice)

- **Chain rule backwards:** a function of an inside **times the derivative of the inside**.
- **Substitution in five steps:** choose u (the inside); du = u' dx; swap **everything** (no x left over); integrate; swap back, + C.
- A wrong **number** in du: divide it out (x dx = ½ du). A wrong **x-power**: the substitution doesn't work.
- **Linear inside:** ∫ f(ax + b) dx = F(ax + b)/a + C. Only for ax + b.
- **f'/f:** ∫ f'(x)/f(x) dx = ln|f(x)| + C. "Top is the derivative of the bottom: ln of the bottom."
- Some integrals, like ∫ e^(x²) dx, have **no formula**. We find their values by numbers (Week 14).
- **Always check by differentiating.**

## Checklist: tick when done

- [ ] Can spot the chain-rule pattern, and say which of (a), (b), (c) in Part 1 have it.
- [ ] Did Worked examples 1–5 with all five steps, and checked each one.
- [ ] Can use the linear-inside shortcut, and know when it doesn't work.
- [ ] Can use the f'/f pattern.
- [ ] Know that ∫ e^(x²) dx has no formula.
- [ ] Ran `check_integrals.py`, fixed F4, added problems 5 and 6, and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Write u and du in a box.** At the side of your working, draw a little box with two lines: "u = ..." and "du = ... dx". Then, when you swap, look at the box. It's Uncle's paper with the screws on: you'll never lose track of what you changed, and swapping back at the end is easy.

## Study tip

**Try the wrong u on purpose.** For one example, choose a bad u and see what happens: the x's don't all disappear, or you get something harder. Seeing it fail teaches you **why** the right choice works, and next time, you'll see the right u faster.

---

## Revision questions

1. Use the substitution given: (a) ∫ 3x²(x³ + 2)⁴ dx, u = x³ + 2 (b) ∫ x(x² − 1)⁶ dx, u = x² − 1 (c) ∫ 4x³√(x⁴ + 1) dx, u = x⁴ + 1
2. Use the linear-inside shortcut: (a) ∫ (2x + 5)⁴ dx (b) ∫ √(4x + 1) dx (c) ∫ sin(3x + 2) dx (d) ∫ e^(1 − 2x) dx
3. Find: (a) ∫ 6x e^(3x²) dx (b) ∫ cos x e^(sin x) dx (c) ∫ cos⁴x sin x dx
4. Use the f'/f pattern: (a) ∫ 2x/(x² + 5) dx (b) ∫ (2x + 3)/(x² + 3x + 1) dx (c) ∫ x²/(x³ + 8) dx
5. Find ∫ tan x dx. (Hint: tan x = sin x/cos x. What is the derivative of cos x?)
6. A curve has gradient dy/dx = x(x² + 1)³ and passes through (0, 2). Find its equation.
7. Explain why ∫ (x² + 1)³ dx can't be done by the substitution u = x² + 1. How **can** you do it?

## Homework

1. **Take something apart, Uncle's way.** With permission, take apart something simple: a pen, a torch, a lock. Lay every piece out in order on a sheet of paper, with labels. Put it back together from the end of the row. Did it work first time?
2. **Make your own.** Write down three functions with an inside, like (x² + 3)⁵. Differentiate each with the chain rule. Now give someone only your answers, and ask them to integrate. Can they get back to your functions?

---

## Connections: how today links to everything else

- **Week 7:** the slope trick, used in the lab. **Week 10:** the chain rule, which substitution undoes; ln, for f'/f.
- **Yesterday:** the basic integrals that substitution turns things into.
- **Week 11:** Abel and the x⁵ equation: no formula. Today: ∫ e^(x²) dx, no formula either.
- **Programming Week 12:** tuples, dictionaries, unpacking, and now functions stored as values.
- **Week 14:** numerical integration, for integrals with no formula. **Statistics:** the bell curve.
- **Semester 2 (Calculus II):** more methods: integration by parts (the product rule backwards), partial fractions.

## End of Calculus, Chapter 57

On Thursday, Faheem came to the house with a broken radio that Kaka Ghani had given him to fix.

He had a sheet of paper with him, already ruled into rows. He laid the radio on the charpai and began to take it apart, putting each screw on the paper and writing next to it in his big, uneven letters: *back, left. back, right. knob. knob nut.*

Zarak watched him. Faheem didn't look up. He was concentrating so hard that his tongue was sticking out.

When the radio was in pieces, he found the problem (a wire that had come off), fixed it with Zarak's help and a hot nail, and put it all back from the bottom of the paper to the top.

Nothing left over. The radio crackled, and then a man's voice came out of it, reading the news from Peshawar.

Faheem folded the paper carefully and put it in his pocket.

"I'm keeping it," he said. "In case it breaks again. Then I won't even have to write it."

Zarak thought about this, and then copied his whole substitution box from the lecture onto a fresh page, as neatly as he could, for the same reason.

---

## A word for you before you sleep

Today you learned to undo the chain rule. It's the most useful method of integration, and you'll use it in nearly every integral from now on. The secret is not cleverness but **care**: name the inside, write down du, change every x, and check at the end. Like Uncle's paper, it turns something hard into a list of small, safe steps.

---

## Notes (hard words explained)

- **[N1] Substitution:** putting one thing in the place of another; here, a new letter u in place of an expression in x.
- **[N2] du:** a tiny change in u. We write du = u'(x) dx, which links a tiny change in u to a tiny change in x.
- **[N3] Linear:** shaped like a straight line: ax + b.
- **[N4] Unpack (in Python):** take the parts of a tuple and give each one its own name: `f, F = pair`.
- **Elementary function:** a function made from powers, roots, eˣ, ln, sin, cos, and their combinations.
