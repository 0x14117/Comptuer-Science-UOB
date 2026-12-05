# Calculus Week 2, Day 3: Problem Class: Bibi's Storeroom

**Type:** Problem class (worked problems, done with you) + maths lab
**Time:** about 1 hour
**You need:** your Calculus notebook, a pencil, a ruler, squared (graph) paper if you have it, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** quadratic equations (factorising, completing the square, the formula), inequalities and absolute value.
- **Today:** no new ideas. Six real problems from the village and the bazaar, then a **maths lab**: you'll draw a parabola and two straight lines, and **see** the answers to equations on a graph. And you'll write a tiny Python program to check quadratic answers.
- **Tomorrow:** 20 practice problems, on your own.

## How a problem class works

Same as last week: read each problem twice; try it yourself for 5 minutes with the working covered; uncover one line at a time; find the **first** line where yours went different.

---

## Our story: The price list (Calculus, Chapter 8)

On Wednesday after class, Zarak went to Uncle's shop, and found Faheem looking miserable behind the counter.

"Tea," said Faheem, and held up a sheet of paper. It was Uncle's price list, the one stuck to the wall behind the counter. Somebody (Faheem) had knocked a cup of tea over it. Half the prices had turned into brown blots. "Uncle's in Mingora till Friday. A man came in for Headphones and a Keyboard, and I didn't know what to charge. I told him to come back tomorrow."

"Doesn't Uncle have a book?"

"He has the sales book." Faheem pushed it over. "But it only says what each customer **paid**. Not the price of each thing."

Zarak turned the pages. Tuesday: *3 Headphones, 2 Keyboards: Rs 6600.* Saturday: *2 Headphones, 5 Keyboards: Rs 9900.*

Two unknowns. Two equations. He took out his Calculus notebook.

"What are you doing?" said Faheem.

"Simultaneous equations," said Zarak, and Faheem looked at him as if he'd said something in Chinese.

> **Big question for you:** Faheem made a mistake (the tea), and he was frightened of what Uncle would say. But the information wasn't really lost: it was hidden in the sales book, waiting for someone to work it out. When you've made a mistake, is it usually as bad as it first looks? What helps you calm down enough to look for a way to fix it?

---

## Worked problem 1: The lost price list (simultaneous equations)

**Problem:** Find the price of one Headphones and one Keyboard, from Uncle's sales book: 3 Headphones and 2 Keyboards cost Rs 6600; 2 Headphones and 5 Keyboards cost Rs 9900.

```
Let h = the price of one Headphones (Rs), k = the price of one Keyboard (Rs).

3h + 2k = 6600      (1)
2h + 5k = 9900      (2)

To eliminate h, make both h-numbers 6:
(1) × 2:   6h + 4k = 13200      (3)
(2) × 3:   6h + 15k = 29700     (4)

Same sign (+6h, +6h): subtract (3) from (4):
           11k = 16500
           k = 1500             (divide by 11)

Put k = 1500 into (1):
           3h + 2 × 1500 = 6600
           3h + 3000 = 6600
           3h = 3600
           h = 1200
```

**Answer:** Headphones Rs **1200**, Keyboard Rs **1500**.
**Check in both:** (1) 3 × 1200 + 2 × 1500 = 3600 + 3000 = 6600 ✓ (2) 2 × 1200 + 5 × 1500 = 2400 + 7500 = 9900 ✓

---

## Worked problem 2: How many days can Mamu work? (linear inequality)

**Problem:** For Bibi's storeroom, the materials cost Rs 8000, and Mamu's helper charges Rs 1500 a day. Bibi has saved Rs 20,000. What is the greatest number of days the helper can work?

```
Let d = the number of days.

Total cost ≤ money Bibi has:
8000 + 1500d ≤ 20000
1500d ≤ 12000              (subtract 8000 from both sides)
d ≤ 8                      (divide by 1500: positive, no flip)
```

**Answer:** at most **8 days**.
**Check with the story:** 8 days: 8000 + 1500 × 8 = 8000 + 12000 = 20000, exactly Bibi's savings ✓. 9 days would cost 21,500: too much ✓.

---

## Worked problem 3: The path around the storeroom (quadratic, throw one away)

**Problem:** The storeroom is 5 m by 8 m. Bibi wants a stone path of the same width, x metres, all the way around it. Mamu has enough stones for the storeroom **and** path together to cover 70 m². How wide is the path?

Draw it first: the outside rectangle is the storeroom plus a path on **both** sides, so each side grows by 2x.

```
    +-------------------------------+
    |  path                         |
    |   +-----------------------+   |
    |   |                       |   |  5 + 2x
    |   |   storeroom 5 by 8    |   |
    |   +-----------------------+   |
    |                               |
    +-------------------------------+
                 8 + 2x
```

```
Outside area = (5 + 2x)(8 + 2x) = 70

Expand:  40 + 10x + 16x + 4x² = 70
         4x² + 26x + 40 = 70
         4x² + 26x − 30 = 0          (subtract 70: one side 0)
         2x² + 13x − 15 = 0          (divide every term by 2: smaller numbers)

Formula: a = 2, b = 13, c = −15
         b² − 4ac = 169 − 4 × 2 × (−15) = 169 + 120 = 289
         √289 = 17

         x = (−13 ± 17) / 4
         x = 4/4 = 1     or     x = −30/4 = −7.5
```

**Answer:** a path can't be −7.5 m wide, so the path is **1 metre** wide.
**Check:** the outside is 7 m by 10 m = 70 m² ✓.

(It also factorises: 2x² + 13x − 15 = (2x + 15)(x − 1). Can you see it? Either method is fine.)

---

## Worked problem 4: The stone over the river (quadratic formula, decimals)

**Problem:** Zarak stands on a rock 2 m above the river and throws a stone straight up. Its height above the water after t seconds is h = 2 + 15t − 5t². After how many seconds does it hit the water? Give the answer to 2 decimal places.

```
Hits the water when h = 0:
2 + 15t − 5t² = 0
−5t² + 15t + 2 = 0
5t² − 15t − 2 = 0                (multiply every term by −1: a positive a is easier)

a = 5,  b = −15,  c = −2
b² − 4ac = (−15)² − 4 × 5 × (−2)
         = 225 + 40
         = 265

t = (15 ± √265) / 10
√265 ≈ 16.2788

t ≈ (15 + 16.2788)/10 = 3.13     or     t ≈ (15 − 16.2788)/10 = −0.13
```

**Answer:** time can't be negative here (that would be **before** he threw it), so the stone hits the water after about **3.13 seconds**.

> **In Python:** check in Thonny's Shell: `t = 3.1279` then `2 + 15 * t - 5 * t * t`. You'll get a number very close to 0. ✓

---

## Worked problem 5: Mamu's bricks (absolute value)

**Problem:** Mamu's bricks should be 22 cm long, but he accepts any brick within 0.5 cm of that. (a) Write this as an absolute value inequality. (b) Which of these bricks does he accept: 21.4 cm, 22.3 cm, 22.6 cm, 21.5 cm?

```
(a) Let L = the length of a brick (cm).
    |L − 22| ≤ 0.5
    −0.5 ≤ L − 22 ≤ 0.5
    21.5 ≤ L ≤ 22.5                  (add 22 to all three parts)

(b) 21.4:  |21.4 − 22| = |−0.6| = 0.6   > 0.5   rejected
    22.3:  |22.3 − 22| = |0.3|  = 0.3   ≤ 0.5   accepted
    22.6:  |22.6 − 22| = |0.6|  = 0.6   > 0.5   rejected
    21.5:  |21.5 − 22| = |−0.5| = 0.5   ≤ 0.5   accepted (exactly on the edge: ≤ includes it)
```

**Answer:** he accepts the 22.3 cm and 21.5 cm bricks, and rejects the other two.

---

## Worked problem 6: Two phone packages (inequality)

**Problem:** Zarak's phone company offers two monthly packages. **Package A:** Rs 500, plus Rs 2 a minute. **Package B:** Rs 200, plus Rs 5 a minute. For how many minutes a month is Package A cheaper?

```
Let m = minutes per month.

Cost A = 500 + 2m
Cost B = 200 + 5m

A is cheaper when:
500 + 2m < 200 + 5m
300 + 2m < 5m                (subtract 200 from both sides)
300 < 3m                     (subtract 2m from both sides)
100 < m                      (divide by 3)
m > 100
```

**Answer:** Package A is cheaper if Zarak talks for **more than 100 minutes** a month. At exactly 100 minutes, they cost the same: 500 + 200 = Rs 700 and 200 + 500 = Rs 700.

You'll **see** this answer on a graph in the lab.

---

## Maths lab: Seeing equations on a graph

### Part A: A parabola (graph paper)

**Step 1.** Copy and complete this table for **y = x² − 2x − 3**. (Work out each one: for x = −2, y = (−2)² − 2(−2) − 3 = 4 + 4 − 3 = 5.)

| x | −2 | −1 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|
| y | 5 | | | | | | |

**Step 2.** On squared paper, draw two lines crossing at the middle of the page: a flat one (the **x-axis**, numbered −3 to 5) and an upright one (the **y-axis**, numbered −5 to 6). One square = 1. (You'll learn all about these axes in Week 3. For now: go **across** by x, then **up** by y. If y is negative, go **down**.)

**Step 3.** Mark each (x, y) pair from your table with a small dot. Join the dots with a **smooth curve**, not straight lines. You've drawn a **parabola** **[N1]**: a U shape.

**Step 4.** Where does your curve cross the x-axis (where y = 0)? Write the two x values.

**Step 5.** Now solve **x² − 2x − 3 = 0** by factorising. Do you get the same two numbers as in Step 4? You should: (x − 3)(x + 1) = 0, so x = 3 or x = −1.

**This is the big idea: the solutions of a quadratic equation are where its parabola crosses the x-axis.** If the discriminant is negative (no solutions), the parabola floats above the axis (or hangs below it) and never touches.

**Step 6.** Where is the **lowest** point of your parabola? (It should be at x = 1, y = −4.) Notice it's exactly halfway between −1 and 3. Finding the lowest or highest point of a curve is one of the big jobs of calculus (Week 11).

### Part B: Two straight lines (graph paper)

**Step 7.** On a new page, draw the cost of the two phone packages from worked problem 6. Across: minutes, from 0 to 200 (one square = 20 minutes). Up: cost in rupees, from 0 to 1200 (one square = 100 rupees).

| Minutes m | 0 | 100 | 200 |
|---|---|---|---|
| Cost A = 500 + 2m | 500 | | |
| Cost B = 200 + 5m | 200 | | |

**Step 8.** For each package, mark its three points and join them with a **ruler**: they should lie on a straight line. (Linear equations make straight lines!)

**Step 9.** Where do the lines cross? It should be at m = 100, cost = 700: exactly where the packages cost the same. To the **right** of the crossing, which line is lower (cheaper)? That's the answer "m > 100", drawn as a picture.

### Part C: A tiny checking program (Thonny)

You know variables, `input`, `float` and f-strings from Programming Week 2. That's enough to write a program that checks a quadratic answer. Type this into a new file, save it as `check_quadratic.py`, and run it:

```python
# check_quadratic.py
# Checks whether a number x solves a x² + b x + c = 0

print("Check a quadratic answer: a x² + b x + c = 0")
a = float(input("a: "))
b = float(input("b: "))
c = float(input("c: "))
x = float(input("Your answer x: "))

value = a * x * x + b * x + c

print(f"a x² + b x + c with x = {x} gives {value}")
print("If that is 0 (or very, very close to 0), your answer is right.")
```

Try it with problem 3: a = 2, b = 13, c = −15, x = 1. You should see `0.0`. Then try x = −7.5. Also `0.0`: the maths **is** right, even though the story throws that answer away. Now try a **wrong** answer, like x = 2, and see what happens.

(We write `x * x` instead of x². Python does have a power sign, `**`, but you'll meet it properly in Programming Week 3.)

> 💭 **Pause and think:** The program can **check** an answer in a blink, but it can't **find** one. You had to do that. Is that true of computers in general? Later (Week 11, Newton's method) you'll write a program that **finds** answers by guessing and checking, very fast, again and again. Is that "thinking"?

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Part A: table correct, parabola drawn smoothly, crossings at −1 and 3 found | 4 |
| Part B: both lines drawn with a ruler, crossing at (100, 700) found | 3 |
| Part C: program typed, runs, checked with x = 1, x = −7.5 and a wrong answer | 3 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Tried all six problems myself before reading the working.
- [ ] Wrote "Let x = ..." for every word problem.
- [ ] Threw away the impossible answers in problems 3 and 4, and wrote why.
- [ ] Drew the parabola, and saw its crossings match the factorised answers.
- [ ] Drew the two phone lines, and found the crossing.
- [ ] Wrote and ran `check_quadratic.py`.
- [ ] Gave myself a lab mark out of 10.

## Skill tip

**Graph it to check it.** When you've solved an equation, a quick sketch (or Desmos, from next week) will show you if your answer is roughly right: the curve should cross the axis near your numbers. If it crosses at about 3 and you got −30, something's wrong. A picture won't give you the exact answer, but it will catch the big mistakes.

## Study tip

**Do the problem class twice.** Today, follow along. In three days' time, cover all the working, and do the six problems again from the questions only. The second time is when you find out what you really know, and what you were only following.

---

## Connections: how today links to everything else

- **Days 1 and 2:** every method of this week.
- **Programming Week 2:** variables, `input`, `float`, f-strings (the lab program).
- **Programming Week 4:** `if`: you could make `check_quadratic.py` say "Right!" or "Wrong" by itself. Try it after Programming Week 4.
- **Week 3:** the axes, straight lines and parabolas, properly.
- **Week 11:** finding the lowest point of a parabola with calculus.

## End of Calculus, Chapter 8

It took Zarak ten minutes. Faheem watched the whole time, chewing his thumb.

"Headphones, one thousand two hundred. Keyboard, one thousand five hundred," said Zarak at last. "Check: three times twelve hundred is thirty-six hundred, and two times fifteen hundred is three thousand. Sixty-six hundred. It matches Tuesday. And Saturday..." He checked that too. "It matches."

Faheem took a fresh sheet of paper and wrote the two prices in big letters. Then he hesitated. "What about the others? Under the tea?"

They found the Power Bank (Rs 2800) and the Earbuds (Rs 1800) the same way, from two more days in the sales book. The rest of the prices, Faheem knew by heart.

On Friday, Uncle came back from Mingora, and saw the new list on the wall, in Faheem's big careful letters.

"What happened to my list?"

Faheem went red and told him: the tea, the customer, the sales book, Zarak's notebook.

Uncle was quiet for a while. Then he took the old brown-blotted list, folded it, and put it in the drawer with the repair notebook.

"Next time you knock tea on something," he said to Faheem, "call Zarak first." And to Zarak: "Your maths teacher. Tell her that a shopkeeper in Daggar says thank you."

---

## A word for you before you sleep

Six problems today, and not one of them was "solve x² − 5x + 6 = 0". They were stones, bricks, phones and a tea-stained price list. That's what equations are really for: finding the number you need, hidden in the numbers you have. And in the lab you saw something wonderful: an equation and a picture are the **same thing**, seen two ways. The answer to x² − 2x − 3 = 0 is where a curve touches a line. From next week, you'll use that idea every day.

---

## Notes (hard words explained)

- **[N1] Parabola:** the U-shaped (or upside-down U) curve you get when you draw y = ax² + bx + c.
- **x-axis, y-axis:** the flat line and the upright line on a graph. You go across by x and up by y. (Week 3.)
- **Smooth curve:** a line that bends gradually, with no sharp corners. Draw it in one movement of your hand if you can.
