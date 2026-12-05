# Calculus Week 4, Day 3: Problem Class: From Sheep to Rupees

**Type:** Problem class (worked problems, done with you) + maths lab
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, Thonny, Desmos if you can

---

## Yesterday, today, tomorrow

- **Yesterday:** composite functions, inverses, transformations, even and odd.
- **Today:** five real problems where functions do real work: wool, a pen, a bus fare, temperatures and a flood. Then a lab: a Python fare calculator, and a graph that finds the biggest pen.
- **Tomorrow:** 20 practice problems.

---

## Our story: The wool function (Calculus, Chapter 18)

On Wednesday evening, Baba was worried about money. Zarak heard him talking to Bibi in the kitchen: the spring wool sale was coming, the price in the bazaar was down this year, and the roof of the animal shed needed new beams before the snow.

"How much do you need for the beams?" Zarak asked, after dinner.

"Mamu says forty thousand," said Baba. "With the wood and his helper."

Zarak got out his notebook. "How much wool does one sheep give?"

"In a year, two and a half kilos. More from a big ram, less from the old ones. But two and a half, on average."

"And the price?"

"Three hundred and fifty a kilo this year. Last year it was four hundred."

Zarak wrote two functions, one under the other. **W(s) = 2.5s**: kilos of wool from s sheep. **M(w) = 350w**: rupees from w kilos of wool. Then he put them together, the way Madam Shazia had shown them: M(W(s)) = 350 × 2.5s = **875s**. Every sheep was worth Rs 875 of wool a year.

"Twenty-eight sheep," he said. "Twenty-four thousand five hundred rupees."

Baba nodded slowly. That was about what he'd thought.

"So for forty thousand," said Zarak, running the function backwards, "you'd need..." He divided. "Forty-five point seven sheep. Forty-six." He looked up. "You don't have enough sheep, Baba. The wool alone won't pay for the beams."

Baba was quiet for a while. "I know," he said at last. "I've known since the price came down. I just didn't have the number." He looked at Zarak's notebook, at the two little functions and the answer at the bottom. "It's easier, somehow, to have the number."

> **Big question for you:** Baba already knew the wool wouldn't be enough, but he says it's "easier to have the number". Why do you think a clear number can make a hard situation easier to face, even when the number is bad news? Is it always better to know?

---

## Worked problem 1: From sheep to rupees (composite and inverse)

**Problem:** W(s) = 2.5s gives the kilos of wool from s sheep in a year. M(w) = 350w gives the rupees from w kilos.
(a) Find the composite M(W(s)), and explain what it means.
(b) How much money do Baba's 28 sheep make?
(c) Find the inverse of M(W(s)). How many sheep would be needed to make Rs 40,000?
(d) If the price goes back up to Rs 400 a kilo, how much would 28 sheep make?

```
(a) M(W(s)) = M(2.5s)
            = 350 × 2.5s
            = 875s
    Meaning: each sheep earns Rs 875 of wool a year.

(b) M(W(28)) = 875 × 28 = Rs 24,500

(c) r = 875s
    s = r/875               (solve for s: this is the inverse)

    s(40000) = 40000/875 = 45.71...
    Baba can't have 0.71 of a sheep, and 45 sheep would make only 45 × 875 = 39,375 (not enough).
    So he would need 46 sheep.

(d) New money function: M₂(w) = 400w
    M₂(W(28)) = 400 × 2.5 × 28 = 400 × 70 = Rs 28,000
```

**Answer:** Rs 875 a sheep; Rs 24,500 from 28 sheep; 46 sheep for Rs 40,000; Rs 28,000 if the price rises to 400.

**Notice in (c):** we **rounded up**, because 45 sheep would fall short. The story decides how to round (Week 2).

---

## Worked problem 2: The biggest pen (domain, range, transformations)

**Problem:** Mamu has 20 m of fencing to make a rectangular pen for the lambs. If one side is x m long:
(a) Show that the area is A(x) = x(10 − x).
(b) What is the domain of A, in real life?
(c) Complete the square to write A(x) in the form k − (x − h)². What is the biggest possible area, and what shape gives it?
(d) What is the range of A?

```
(a) Perimeter: 2 × (x + other side) = 20
    x + other side = 10
    other side = 10 − x
    Area A(x) = x(10 − x)

(b) Both sides must be positive lengths:
    x > 0  and  10 − x > 0, so x < 10.
    Domain: 0 < x < 10.

(c) A(x) = 10x − x²
         = −(x² − 10x)                  (take out a minus sign)
         = −((x − 5)² − 25)             (complete the square: half of −10 is −5)
         = 25 − (x − 5)²

    (x − 5)² is never negative, so A(x) is never more than 25.
    It equals 25 exactly when x − 5 = 0, i.e. x = 5.
    Then the other side is 10 − 5 = 5.

    The biggest area is 25 m², from a 5 m by 5 m SQUARE.

(d) The biggest value is 25 (at x = 5). As x gets close to 0 or 10, A gets close to 0
    (a very thin pen), but never reaches it (x = 0 and x = 10 aren't in the domain).
    Range: 0 < A ≤ 25,  or  (0, 25].
```

**Check with a table:**

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| A(x) | 9 | 16 | 21 | 24 | **25** | 24 | 21 | 16 | 9 |

The biggest value is at x = 5 ✓, and the table is **symmetric** around it.

**Transformations:** A(x) = 25 − (x − 5)² is y = x², flipped upside down, moved right 5, and up 25. Its highest point is (5, 25).

This is a **maximum problem**: finding the biggest possible value. In Week 11, you'll solve problems like this with calculus, even when completing the square doesn't work.

---

## Worked problem 3: The bus fare (piecewise)

**Problem:** The bus company's fare from Daggar is: Rs 50 for any journey up to 10 km; then Rs 6 for each km from 10 to 50; then Rs 4 for each km after 50.
(a) Write the fare F(d) as a piecewise function.
(b) Find F(8), F(30), F(50) and F(80).
(c) Sana's aunt paid Rs 230. How far did she travel?

```
(a)        ⎧ 50                         if 0 < d ≤ 10
   F(d) =  ⎨ 50 + 6(d − 10)             if 10 < d ≤ 50
           ⎩ 50 + 6 × 40 + 4(d − 50)    if d > 50

   The third line: the first 10 km cost 50; the next 40 km (from 10 to 50) cost 6 × 40 = 240;
   then 4 for each km after 50.  So for d > 50:  F(d) = 290 + 4(d − 50).

(b) F(8)  = 50                                      (8 ≤ 10)
    F(30) = 50 + 6(30 − 10) = 50 + 120 = 170          (10 < 30 ≤ 50)
    F(50) = 50 + 6(50 − 10) = 50 + 240 = 290          (10 < 50 ≤ 50)
    F(80) = 290 + 4(80 − 50) = 290 + 120 = 410         (80 > 50)

(c) Rs 230 is between 50 and 290, so she used the middle rule:
    50 + 6(d − 10) = 230
    6(d − 10) = 180
    d − 10 = 30
    d = 40 km
```

**Check (c):** F(40) = 50 + 6 × 30 = 230 ✓.

**Notice:** the fare graph has **no jumps**: at d = 10 both rules give 50, and at d = 50 both give 290. The pieces join up. (Uncle's delivery charge on Day 1 also joined up. Not all piecewise functions do: in Week 7, you'll meet functions with jumps, and see why they matter.)

---

## Worked problem 4: Celsius and Fahrenheit (inverse functions)

**Problem:** F(C) = 9C/5 + 32 changes Celsius to Fahrenheit. (a) Find the inverse function. (b) Show that putting one into the other gives back what you started with. (c) Is there a temperature that's the same in both?

```
(a) y = 9x/5 + 32
    y − 32 = 9x/5
    5(y − 32) = 9x
    x = 5(y − 32)/9
    Inverse: C(F) = 5(F − 32)/9            (Week 2, worked example 7, again!)

(b) F(C(x)) = 9 × [5(x − 32)/9]/5 + 32
            = (x − 32) + 32                 (the 9s and 5s cancel)
            = x  ✓
    Try a number: C(77) = 5 × 45/9 = 25.  F(25) = 45 + 32 = 77.  Back where we started ✓

(c) Same in both: F(x) = x
    9x/5 + 32 = x
    9x + 160 = 5x                            (multiply by 5)
    4x = −160
    x = −40
```

**Answer to (c):** **−40°** is the same in Celsius and Fahrenheit. (On the graph, it's where the line y = 9x/5 + 32 crosses the mirror line y = x. A function and its inverse always meet on y = x, if they meet at all.)

---

## Worked problem 5: The flood comes down the river (transformations)

**Problem:** After heavy rain, Madam Shazia's old colleagues at the dam record how high the river is above normal, h(t) metres, t hours after the rain stops:

| t (hours) | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| h(t) (m) | 2.0 | 2.5 | 3.5 | 4.0 | 3.5 | 2.5 | 2.0 |

At the bridge near Daggar, further down the river, the same flood arrives **3 hours later**, and **0.5 m lower** (the river is wider there).
(a) Write the height at the bridge, D(t), using h.
(b) When is the flood highest at the bridge, and how high?
(c) What is the height at the bridge at t = 5?

```
(a) 3 hours later: replace t with (t − 3)  → move RIGHT 3
    0.5 m lower: subtract 0.5               → move DOWN 0.5
    D(t) = h(t − 3) − 0.5

(b) h is highest at t = 3 (4.0 m).
    D is highest when t − 3 = 3, so t = 6.
    D(6) = h(3) − 0.5 = 4.0 − 0.5 = 3.5 m

(c) D(5) = h(5 − 3) − 0.5 = h(2) − 0.5 = 3.5 − 0.5 = 3.0 m
```

**Answer:** D(t) = h(t − 3) − 0.5. The flood is highest at the bridge 6 hours after the rain stops, at 3.5 m above normal. At t = 5 it's 3.0 m.

**Why "t − 3" and not "t + 3"?** At the bridge, at time t, the water is what the dam had **3 hours earlier**, at time t − 3. So the whole graph moves **right** (later). This is exactly how engineers warn villages downstream: they know the shape of the flood, and they know how long it takes to travel.

---

## Maths lab: Fares and fences

### Part A: The bus fare program (Thonny)

You know `if`, `elif` and `else` from Programming Week 4. Type this, save it as `bus_fare.py`, and run it:

```python
# bus_fare.py
# The bus fare from Daggar, F(d): a piecewise function.

d = float(input("Distance in km: "))

if d <= 0:
    print("That's not a journey!")
elif d <= 10:
    fare = 50
    print(f"Fare: Rs {fare}")
elif d <= 50:
    fare = 50 + 6 * (d - 10)
    print(f"Fare: Rs {fare}")
else:
    fare = 290 + 4 * (d - 50)
    print(f"Fare: Rs {fare}")
```

Test it with 8, 30, 50, 80 and 40. Do you get 50, 170, 290, 410 and 230? (Python shows 170.0 and so on, because d is a float.) Then test it with 0 and −5. (The first `if` protects the **domain**: it refuses inputs that aren't allowed.)

**Your turn:** change the program so that if the distance is more than 200 km, it says "Please take the long-distance coach." (Another piece, and a new edge to the domain.)

### Part B: Finding the biggest pen (squared paper)

**Step 1.** On squared paper, draw axes: x from 0 to 10 across (1 square = 1 m), A from 0 to 26 up (1 square = 2 m²).

**Step 2.** Plot the nine points from the table in worked problem 2, plus (0, 0) and (10, 0) as **empty** circles (not in the domain). Join them with a smooth curve.

**Step 3.** Mark the highest point. Draw a horizontal line through it, and label it **"biggest area: 25 m²"**.

**Step 4.** Now imagine you **didn't know** how to complete the square. How could you find the top of the curve? Look at the curve near the top: on the left side it's going **up**, and on the right it's going **down**. At the very top, for just one moment, it's **flat**: neither up nor down. Its gradient is **0**.

Write in your notebook: **"At the top of a curve, the gradient is zero."** This is the key to Week 11. If you can find where the gradient of a curve is zero, you can find its highest and lowest points, for any function at all.

**Step 5 (Desmos).** Type `A(x) = x(10 - x) {0 < x < 10}`. Click on the top of the curve: Desmos shows the point (5, 25). Then type `y = 25`. It just touches the curve at the top. It's the **tangent** there, and it's flat.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `bus_fare.py` typed, runs, and gives all five correct fares | 3 |
| Tested 0 and −5, and added the 200 km piece | 2 |
| Pen graph drawn with all points, the domain's ends as empty circles | 3 |
| Step 4 sentence written, and the top found in Desmos or on paper | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Tried all five problems myself before reading the working.
- [ ] Rounded the right way in problem 1 (46 sheep, not 45).
- [ ] Wrote and ran `bus_fare.py`, and added the 200 km piece.
- [ ] Drew the pen graph and found the top.
- [ ] Wrote "At the top of a curve, the gradient is zero."
- [ ] Gave myself a lab mark out of 10.

## Skill tip

**Name your functions with their meaning.** W(s) for wool from sheep, M(w) for money from wool, F(d) for fare from distance. When the letters mean something, you can read a composite like M(W(s)) and know at once what it means: money from wool from sheep. It also stops you putting things into the wrong function.

## Study tip

**Ask "what's the input, what's the output?" every time.** Before any function problem, write one line: "Input: ... Output: ..." (for example, "Input: hours after the rain. Output: metres above normal.") Most confusion with functions comes from forgetting which is which.

---

## Connections: how today links to everything else

- **Days 1 and 2:** every idea this week. **Week 2:** completing the square, inverse formulas. **Week 3:** the tangent.
- **Programming Week 4:** `if`, `elif`, `else` (piecewise functions).
- **ICT Week 9 (coming):** spreadsheet formulas like `=IF(A2<=10, 50, ...)` are piecewise functions in a spreadsheet.
- **Week 11:** maximum and minimum problems like the biggest pen, solved with derivatives.
- **Week 14:** the area under the flood graph tells you how much **water** came down the river.

## End of Calculus, Chapter 18

The next morning, before he left for the bus, Zarak found Baba sitting on the step with the flock book open on his knees, the old tin trunk beside him.

"Forty years," said Baba, "and I've never sold a sheep for money unless I had to." He turned the pages slowly. "And I won't start now, for a roof."

"Then how?"

"Your sum says the wool makes twenty-four and a half thousand. Mamu wants forty." He looked at Zarak. "What's forty take away twenty-four and a half?"

"Fifteen and a half thousand."

Baba pointed down the path, at the old walnut tree, the one Sana had written in her table as P1. "Last autumn, the walnut man from Mingora gave me eleven thousand for that tree's nuts. This year it's carrying more. And Mamu will take the rest in wool, a little at a time, because he's Mamu." He closed the book. "So. No sheep."

He put the book back in the tin trunk, very carefully, and closed the lid.

On the bus, Zarak thought about it all the way to the university. He'd made the function. He'd run it forwards and backwards. And the function had been right. But it was Baba who had decided what to do with the answer: the walnuts, and Mamu's patience, and not one sheep. *The function gives you the number*, he thought. *It doesn't tell you what the number is worth.*

---

## A word for you before you sleep

Today, functions did real work: they priced wool, designed a pen, worked out a fare, changed temperatures and tracked a flood. Notice how often you used the ideas from Day 2: composites in the wool, inverses for "how many do we need", transformations for the flood. And notice what the lab showed: the top of the curve is where it's flat. Hold on to that. In seven weeks, it will let you find the best answer to almost any question.

---

## Notes (hard words explained)

- **Maximum:** the biggest value. **Minimum:** the smallest value.
- **Model:** a function that describes something real, closely enough to be useful (like W(s) = 2.5s, even though each sheep is different).
- **Beam:** a long, thick piece of wood that holds up a roof.
