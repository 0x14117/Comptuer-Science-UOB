# Calculus Week 4, Day 2: Combining, Inverting and Moving Functions

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, Desmos if you can

---

## Yesterday, today, tomorrow

- **Yesterday:** what a function is; f(x) notation; domain and range; the vertical line test; piecewise functions.
- **Today:** **composite** functions (one machine after another); **inverse** functions (running a machine backwards); **transformations** (moving and stretching graphs); and **even** and **odd** functions.
- **Tomorrow:** the problem class: from sheep to rupees.

## Our story: The water mill (Calculus, Chapter 17)

On Tuesday afternoon, Bibi sent Zarak and Shahzeb down to the river with a sack of wheat for the **gharat**, the old water mill.

The gharat was a small stone hut built right over a stream that ran down into the river. Inside, it was dark and loud, and everything was covered in white dust. The water turned a wooden wheel under the floor, and the wheel turned the big round millstone, and the miller, an old man called Chacha Rehmat, poured the wheat into a wooden funnel above the stone.

Zarak watched it all and thought: *a machine. Wheat goes in, flour comes out.*

"How much flour will we get?" he asked.

"For every ten kilos of wheat, you get nine of flour," said Chacha Rehmat. "The tenth kilo is mine. That's the price of the gharat." He'd been doing it for sixty years.

"So nine-tenths of the wheat," said Zarak. "If w is the wheat, the flour is 0.9w."

Shahzeb was drawing in the flour dust on the floor with his finger. "And then Bibi makes rotis," he said. "Lots of rotis."

"About twelve rotis for every kilo of flour," said Zarak, who had watched Bibi a thousand times. "So that's another machine. Flour goes in, rotis come out."

He sat on a sack and did it in his head. Wheat into the gharat. Flour out. Flour into Bibi's kitchen. Rotis out. **Two machines, one after the other.**

"Five kilos of wheat," he said to Shahzeb. "Four and a half of flour. Fifty-four rotis."

Shahzeb looked at the sack. "That's not enough," he said seriously. "I can eat ten."

> **Big question for you:** The gharat has worked the same way for hundreds of years, with no electricity, using only the river. Chacha Rehmat takes one kilo in ten as his payment, as his father did. Is there something in your village that has worked the same way for a very long time? Why do you think some old ways last, while others disappear?

---

## Today's goals

1. Find **composite** functions f(g(x)) and g(f(x)), and explain why the order matters.
2. Break a complicated function into an **inside** and an **outside** function.
3. Find the **inverse** of a function, and check it.
4. Explain why only **one-to-one** functions have inverses, and how to fix that.
5. **Move** and **stretch** graphs: y = f(x) + k, f(x − h), −f(x), af(x).
6. Decide if a function is **even**, **odd** or neither.

---

## Part 1: Composite functions: one machine after another

When the output of one function becomes the input of another, we get a **composite function** **[N1]**.

```
         +-----------+               +-----------+
   x  →  |     g     |  →  g(x)  →   |     f     |  →  f(g(x))
         +-----------+               +-----------+
            first                       second
```

**f(g(x))** means: first do g to x, then do f to the answer. Read it from the **inside out**, like opening a parcel. (It's also written (f ∘ g)(x), "f after g".)

### Worked example 1

f(x) = 2x + 1 and g(x) = x². Find (a) f(g(3)) (b) g(f(3)) (c) f(g(x)) (d) g(f(x))

```
(a) f(g(3)):  first g(3) = 3² = 9.
              Then f(9) = 2(9) + 1 = 19.

(b) g(f(3)):  first f(3) = 2(3) + 1 = 7.
              Then g(7) = 7² = 49.

(c) f(g(x)) = f(x²)                (g(x) = x² goes into f)
            = 2(x²) + 1
            = 2x² + 1

(d) g(f(x)) = g(2x + 1)            (f(x) = 2x + 1 goes into g)
            = (2x + 1)²
            = 4x² + 4x + 1         (expand: Week 1)
```

**Check (c) with x = 3:** 2(9) + 1 = 19 ✓, the same as (a). **Check (d):** 4(9) + 12 + 1 = 49 ✓.

**The order matters!** f(g(3)) = 19 but g(f(3)) = 49. "Square, then double and add one" is different from "double and add one, then square". It's like putting on socks and then shoes, compared with shoes and then socks.

### Worked example 2: the gharat and the kitchen

The gharat: F(w) = 0.9w turns w kg of wheat into kg of flour. Bibi's kitchen: R(f) = 12f turns f kg of flour into rotis. Find R(F(w)), and the number of rotis from 5 kg of wheat.

```
R(F(w)) = R(0.9w)          (the flour from w kg of wheat goes into the kitchen)
        = 12 × 0.9w
        = 10.8w

R(F(5)) = 10.8 × 5 = 54 rotis
```

So every kilo of wheat becomes about 10.8 rotis. The composite function skips the middle: wheat straight to rotis.

### Breaking a function into inside and outside

Often we need to go the other way: look at a complicated function, and see the two simpler machines inside it. This will be **essential** in Week 10 (the chain rule).

### Worked example 3

Write each as f(g(x)): (a) h(x) = (3x − 1)⁵ (b) k(x) = √(x² + 4)

```
(a) What's done to x first?  3x − 1.     Inside:  g(x) = 3x − 1
    What's done to that?     ...⁵        Outside: f(u) = u⁵
    Check: f(g(x)) = (3x − 1)⁵ ✓

(b) Inside:  g(x) = x² + 4
    Outside: f(u) = √u
    Check: f(g(x)) = √(x² + 4) ✓
```

(We used **u** for the outside function's input, so as not to confuse it with x. Any letter is fine.)

---

## Part 2: Inverse functions: running the machine backwards

The **inverse** **[N2]** of a function f is the function that **undoes** it. It's written **f⁻¹** (say "f inverse").

**Careful:** f⁻¹(x) does **not** mean 1/f(x). The little −1 here is a name, not a power.

If f takes 3 to 7, then f⁻¹ takes 7 back to 3.

```
          f                                  f⁻¹
   3  ────────→  7                    7  ────────→  3
```

### How to find an inverse

1. Write **y = f(x)**.
2. **Solve for x** (make x the subject: Week 2).
3. **Swap** the letters x and y, so the inverse is written as a function of x.

### Worked example 4

Find the inverse of f(x) = 3x − 4. Check it with x = 5.

```
y = 3x − 4
y + 4 = 3x               (add 4)
x = (y + 4)/3            (divide by 3: x is the subject)

Swap x and y:
f⁻¹(x) = (x + 4)/3
```

**Check:** f(5) = 15 − 4 = 11. f⁻¹(11) = (11 + 4)/3 = 15/3 = 5. Back to 5 ✓.

**In words:** f says "times 3, then take 4". The inverse undoes it in **reverse order**: "add 4, then divide by 3". (Socks and shoes again: to undo, take off the shoes first.)

### Worked example 5: the gharat backwards

How much wheat must Bibi send to the gharat to get 54 rotis?

```
Rotis from wheat: r = 10.8w
Solve for w:       w = r/10.8
So the inverse is  w(r) = r/10.8

w(54) = 54/10.8 = 5 kg of wheat
```

### Not every function has an inverse

Think about g(x) = x². g(3) = 9 and g(−3) = 9. If you ran it backwards from 9, should you get 3 or −3? You can't tell. A machine that sends two inputs to the same output **can't be undone**.

A function has an inverse only if it's **one-to-one** **[N3]**: every output comes from just **one** input. On a graph, the test is the **horizontal line test**: if a horizontal line ever hits the graph more than once, there's no inverse.

**The fix:** cut down the domain. If we only allow x ≥ 0, then x² **is** one-to-one, and its inverse is **√x**. That's why √9 means only 3, not −3 (Week 1).

### The picture of an inverse

The graph of f⁻¹ is the graph of f, **reflected in the line y = x** (as if y = x were a mirror). Try it in Desmos: type `y = 3x - 4`, `y = (x + 4)/3` and `y = x`. The first two are mirror images across the third.

---

## Part 3: Transformations: moving graphs

If you know the graph of y = f(x), you can draw lots of related graphs **without** a table, by moving it.

| New function | What happens to the graph | Example from y = x² |
|---|---|---|
| y = f(x) **+ k** | moves **up** by k (down if k is negative) | y = x² + 3: up 3 |
| y = f(x **− h**) | moves **right** by h | y = (x − 2)²: right 2 |
| y = f(x **+ h**) | moves **left** by h | y = (x + 2)²: left 2 |
| y = **−**f(x) | flips upside down (reflects in the x-axis) | y = −x²: an upside-down U |
| y = f(**−x**) | flips left to right (reflects in the y-axis) | |
| y = **a**f(x) | stretches up and down by a | y = 3x²: a narrower U |

**The surprising one:** f(x − 2) moves the graph **right**, not left. Why? Because to get the same output as before, x now has to be 2 **bigger**. The point that was at x = 0 is now at x = 2. (It's the same "opposite sign" you met in the circle equation, (x − a)² + ...: the centre is at +a.)

### Worked example 6

Describe how to get the graph of y = (x − 2)² + 1 from y = x². Where is its lowest point?

```
y = x²
→ y = (x − 2)²        move right 2
→ y = (x − 2)² + 1    then move up 1

The lowest point of y = x² is (0, 0).
Move it right 2 and up 1: (2, 1).
```

**Check:** at x = 2, y = 0 + 1 = 1. Any other x makes (x − 2)² positive, so y > 1. So (2, 1) really is the lowest point ✓. The **range** is y ≥ 1.

Notice: this is **completing the square** from Week 2, used to draw a graph. y = x² − 4x + 5 = (x − 2)² + 1. So the parabola y = x² − 4x + 5 has its lowest point at (2, 1).

### Try it in Desmos with sliders

Type **y = a(x − h)² + k** into Desmos. It will offer to make **sliders** for a, h and k. Click "all". Now drag each slider and watch:

- **h** slides the parabola left and right.
- **k** slides it up and down.
- **a** makes it narrower, wider, or (if negative) upside down.

Spend five minutes playing. It's the fastest way to understand transformations.

> 💭 **Pause and think:** In Week 3, Zarak's path profile went up 105 m over 400 m. Imagine the whole hill was lifted 1000 m higher, onto a mountain (the graph moves **up** 1000). Would the **steepness** of any part of the path change? What about if the hill was stretched to be twice as tall (y = 2f(x))? Remember your answers: they're two of the first rules of differentiation (Week 9).

---

## Part 4: Even and odd functions

Some functions have a special symmetry.

- **Even** **[N4]:** f(−x) = f(x) for every x. The graph is the **same on both sides** of the y-axis, like a face. Examples: x², x⁴, |x|.
- **Odd** **[N5]:** f(−x) = −f(x) for every x. The graph looks the same if you **spin it half a turn** around the origin. Examples: x, x³.
- Most functions are **neither**.

### Worked example 7

Is each function even, odd, or neither? (a) f(x) = x⁴ − 2x² (b) g(x) = x³ + x (c) h(x) = x² + x

```
(a) f(−x) = (−x)⁴ − 2(−x)² = x⁴ − 2x² = f(x)          → EVEN
            ((−x)⁴ = x⁴ and (−x)² = x²: even powers remove the minus)

(b) g(−x) = (−x)³ + (−x) = −x³ − x = −(x³ + x) = −g(x)  → ODD
            ((−x)³ = −x³: odd powers keep the minus)

(c) h(−x) = (−x)² + (−x) = x² − x
    That's not h(x) = x² + x, and not −h(x) = −x² − x.  → NEITHER
```

(This is where the names come from: functions made only of **even** powers of x are even; only **odd** powers, odd.)

---

## Summary (read twice)

- **Composite:** f(g(x)) = do g first, then f. Work **inside out**. f(g(x)) and g(f(x)) are usually **different**.
- To break a function into parts: what's done to x **first** is the **inside**; what's done after is the **outside**.
- **Inverse f⁻¹:** undoes f. Write y = f(x), solve for x, swap x and y. Check: f⁻¹(f(a)) = a.
- Only **one-to-one** functions have inverses (horizontal line test). Restrict the domain to fix it (x² with x ≥ 0 → √x). The graph of f⁻¹ is the mirror image of f in y = x.
- **Transformations:** f(x) + k up; f(x − h) **right**; −f(x) upside down; f(−x) left-right flip; af(x) stretch.
- **Even:** f(−x) = f(x), symmetric about the y-axis. **Odd:** f(−x) = −f(x), symmetric about the origin.

---

## Checklist: tick when done

- [ ] Did worked examples 1 to 7 myself, on paper, before looking at the working.
- [ ] Checked worked example 4 with a different number of my own.
- [ ] Drew y = 3x − 4, its inverse and y = x on the same axes (or in Desmos).
- [ ] Played with the sliders for y = a(x − h)² + k for five minutes.
- [ ] Answered the "Pause and think" about lifting and stretching the hill.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Inside out, step by step.** For f(g(3)), don't try to do it in one go. Write two lines: "g(3) = ..." then "f(that) = ...". For f(g(x)), write "f(g(x)) = f( ... )" with g(x) copied into the brackets **first**, then replace every x in f's rule with that bracket. Slow and sure.

## Study tip

**Undo your day.** Inverses are about reversing steps in the opposite order. Tonight, think of something you did today with several steps (making tea: boil water, add tea, add milk, add sugar). Write the steps, then write what "undoing" it would look like, in reverse order. Some steps can be undone, and some can't (you can't un-add sugar!). Which ones? That's the difference between a function with an inverse and one without.

---

## Revision questions

1. f(x) = x + 5 and g(x) = 3x. Find (a) f(g(2)) (b) g(f(2)) (c) f(g(x)) (d) g(f(x))
2. f(x) = x² − 1 and g(x) = 2x + 3. Find f(g(x)) and g(f(x)), simplified.
3. Write each as f(g(x)), saying what f and g are: (a) (x + 7)³ (b) √(5x − 2) (c) 1/(x² + 1)
4. Find the inverse of: (a) f(x) = x + 9 (b) f(x) = 4x − 3 (c) f(x) = (x − 1)/2. Check each one.
5. Explain why f(x) = x² + 1 (for all real x) has no inverse. How could you fix it?
6. Describe how to get each graph from y = x², and give its lowest (or highest) point:
   (a) y = x² − 4 (b) y = (x + 3)² (c) y = (x − 1)² + 2 (d) y = −x² + 5
7. Even, odd or neither? (a) f(x) = 3x² + 1 (b) f(x) = x⁵ (c) f(x) = x + 1

## Homework

1. **Chains at home.** Find a real chain of two "machines" at home, like the gharat and the kitchen: milk → yoghurt → lassi, or money → mobile load → minutes. Write each step as a function, and then write the composite. Then write its inverse: how much do you need to start with, to get a certain amount at the end?
2. **Desmos art.** Using only transformations of y = x² (moving, flipping, stretching), and some straight lines, try to draw a simple picture in Desmos: a face, a bowl, a mountain range. Restricting domains helps: in Desmos, `y = x^2 {-1 < x < 1}` draws only the part between −1 and 1.

---

## Connections: how today links to everything else

- **Week 1:** expanding brackets (composites). **Week 2:** changing the subject (inverses); completing the square (transformations). **Week 3:** the circle's "opposite signs"; reflections and the line y = x.
- **Programming Week 7 (coming):** calling one Python function inside another: `print(round(average(marks), 1))`. That's a composite.
- **ICT Week 5 (coming):** converting decimal to binary and back again: a function and its inverse.
- **Week 5:** logarithms are the **inverse** of exponential functions; inverse trig functions.
- **Week 10:** the **chain rule** for derivatives works on composite functions, inside and outside.

## End of Calculus, Chapter 17

It took the gharat an hour to grind the wheat. Chacha Rehmat filled their sack with warm flour, and then, before he tied it, he scooped a tenth of it into his own tin: his price.

On the way home up the hill, Shahzeb carried a small bag, and Zarak carried the big sack, and they talked about machines.

"If you put the flour back in the gharat," said Shahzeb, "does it turn back into wheat?"

Zarak laughed. "No. You can't un-grind flour."

"Why not?"

Zarak thought about it properly. "Because lots of different wheat could make the same flour. Once it's flour, you can't tell which grains it came from." He shifted the sack on his shoulder. "It's like x squared. Three and minus three both give nine. Once you've got nine, you can't tell which one it came from. The machine can't go backwards."

Shahzeb didn't know what x squared was. But he nodded wisely, as if he did.

"But you can work backwards on paper," Zarak went on. "If Bibi wants fifty-four rotis, I can tell her: five kilos of wheat. That's the inverse. Not the gharat going backwards. Just the sum going backwards."

That evening, Bibi made rotis from the new flour. Zarak counted them as she stacked them in the cloth: fifty-three. Shahzeb had eaten one straight off the tawa.

"Fifty-four," said Zarak, pointing at Shahzeb. "The function was right. The data was eaten."

---

## A word for you before you sleep

Today you learned to connect machines together, to run them backwards, and to slide their graphs around. These might seem like tricks, but they're the grammar of the language of functions. In Week 10, when you meet the chain rule, you'll be breaking functions into "inside" and "outside" without thinking, because you practised it today. And in Week 5, every logarithm you meet will be an inverse. A good grammar makes every sentence after it easier.

---

## Notes (hard words explained)

- **[N1] Composite function:** a function made by doing one function and then another: f(g(x)).
- **[N2] Inverse function:** the function that undoes another. If f(3) = 7, then f⁻¹(7) = 3.
- **[N3] One-to-one:** a function where every output comes from just one input. Only one-to-one functions have inverses.
- **[N4] Even function:** f(−x) = f(x). Its graph is symmetric about the y-axis.
- **[N5] Odd function:** f(−x) = −f(x). Its graph looks the same after a half-turn about the origin.
- **Transformation:** moving, flipping or stretching a graph.
- **Gharat:** a traditional water mill, used in the mountains of Pakistan to grind grain using a stream.
- **Tawa:** a flat iron pan for cooking rotis.
