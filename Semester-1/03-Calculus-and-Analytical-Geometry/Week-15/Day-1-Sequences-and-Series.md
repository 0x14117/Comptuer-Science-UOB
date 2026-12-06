# Calculus Week 15, Day 1: Sequences and Series

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, a calculator, Thonny, a small ball

---

## Yesterday, today, tomorrow

- **Last week:** the integral at work: areas between curves, average values, volumes, and the trapezium and Simpson's rules.
- **Today:** the last new week begins, with a look ahead. **Sequences** (lists of numbers that follow a rule) and **series** **[N1]** (adding them up). **Arithmetic** and **geometric** series, and the big surprise: some series go on **for ever** and still add up to a **finite** number.
- **Tomorrow:** **vectors**: arrows with a size and a direction.

## Our story: Will it ever stop? (Calculus, Chapter 71)

On Sunday, Shahzeb was dropping his rubber ball on the courtyard floor, over and over, and watching it bounce.

Bounce. Bounce. Bounce-bounce. Bouncebouncebounce. Then a buzz. Then nothing: just a ball, sitting on the floor.

"Zarak," he said. "In Week 6, you said every bounce is half as high as the one before."

Zarak was surprised he remembered. "Yes. From 2 metres, then 1, then half a metre..."

"So there's always a next bounce. Half of a little bit is still a little bit."

"Yes."

"So it should bounce **for ever**." Shahzeb pointed at the ball, sitting perfectly still. "But it stopped."

Zarak opened his mouth, and then closed it. In Week 6, they'd found the total **distance**: 6 metres. A finite number, even with infinitely many bounces. But Shahzeb was asking about **time**. Infinitely many bounces, each one taking some time. Shouldn't that take for ever?

He thought about Sana, in Week 6, who couldn't sleep because of Zeno **[N2]**: the runner who must cross half the track, then half of what's left, then half of that, for ever, and so can never finish.

On Monday he asked her. "Do you still think about Zeno?"

"Every week," said Sana. "Why?"

"Because Shahzeb's ball stopped. And I think I know why. Each bounce takes less time than the one before, and the times get smaller fast enough that they add up to a **finite** total. Infinitely many pieces, but a finite sum. Like the distance."

Sana looked at him for a long moment. "If that's true," she said, "then Zeno's runner finishes too."

"Madam Shazia says that's today's lesson."

Sana sat down, rather quickly, and got out her notebook.

> **Big question for you:** Can you add up infinitely many numbers and get a finite answer? It sounds impossible. But a ball that bounces infinitely many times still stops, and a runner who crosses infinitely many halves still finishes. What does this tell you about "infinity"? Is it always "too big"?

---

## Today's goals

1. Understand a **sequence** **[N3]**, and write one with a **formula** or a **recursive** rule.
2. Recognise **arithmetic** sequences (add the same each time) and **geometric** sequences (multiply by the same each time).
3. Add up an **arithmetic series** and a **geometric series**, with their formulas.
4. Find the sum of an **infinite geometric series** (when −1 < r < 1): a/(1 − r).
5. Understand **convergence** and **divergence**, and why the **harmonic series** diverges **[N4]**.
6. See e as an infinite series, and add up series with **recursion** in Python.

---

## Part 1: Sequences

A **sequence** is a list of numbers in order, following a rule: a₁, a₂, a₃, ... (say "a one, a two, a three"). Each number is a **term** **[N5]**.

There are two ways to give the rule.

**A formula for the nth term:** aₙ = 2n + 1 gives 3, 5, 7, 9, ...

**A recursive rule:** the first term, and how to get each term from the one before:

```
a₁ = 3,   aₙ = aₙ₋₁ + 2
```

gives 3, 5, 7, 9, ... too. ("Each term is the one before, plus 2.") It's exactly like recursion in Programming this week: a **base case** (a₁ = 3) and a **recursive case**.

### Arithmetic sequences: add the same each time

```
3, 5, 7, 9, ...        (add 2)
120, 125, 130, ...     (add 5: Uncle's rice price, month by month, Week 9)
```

The number you add is the **common difference**, d. With first term a:

```
aₙ = a + (n − 1)d
```

### Geometric sequences: multiply by the same each time

```
2, 1, 0.5, 0.25, ...         (× ½: Shahzeb's ball, Week 6)
500, 1000, 2000, 4000, ...   (× 2: bacteria doubling)
```

The number you multiply by is the **common ratio**, r. With first term a:

```
aₙ = a × rⁿ⁻¹
```

### Limits of sequences

What happens to aₙ as n → ∞? (Week 6, again.)

```
aₙ = 1/n:        1, 0.5, 0.333, 0.25, ...     → 0
aₙ = (½)ⁿ:       0.5, 0.25, 0.125, ...        → 0
aₙ = 2n + 1:     3, 5, 7, ...                 → ∞ (no limit)
aₙ = (−1)ⁿ:      −1, 1, −1, 1, ...            no limit (it never settles)
```

A geometric sequence **[N6]** rⁿ goes to **0** if r is between −1 and 1, and doesn't if r is bigger than 1 (or ≤ −1).

---

## Part 2: Series: adding up

A **series** is what you get when you **add up** the terms of a sequence. Sₙ means "the sum of the first n terms".

### Arithmetic series

**The story of Gauss.** About 240 years ago, a German teacher, wanting some peace, told his class to add up all the numbers from 1 to 100. A boy called Carl Friedrich Gauss **[N7]** had the answer in a minute. He'd noticed:

```
  1 +  2 +  3 + ... +  99 + 100
100 + 99 + 98 + ... +   2 +   1
───────────────────────────────
101 + 101 + 101 + ... + 101 + 101     (100 times)
```

Writing the sum twice, forwards and backwards, every pair adds to 101. So twice the sum is 100 × 101, and the sum is 100 × 101 ÷ 2 = **5050**.

The same trick works for any arithmetic series: pair the first with the last.

```
Sₙ = (n/2) × (first + last) = (n/2) × [2a + (n − 1)d]
```

**Worked example 1: Faheem's wages.** Uncle pays Faheem Rs 500 in his first week, and Rs 50 more each week after that. How much does Faheem earn in 20 weeks?

```
a = 500, d = 50, n = 20
Last week: a₂₀ = 500 + 19 × 50 = 1450
S₂₀ = (20/2) × (500 + 1450) = 10 × 1950 = Rs 19 500
```

### Geometric series

For a geometric series, a different trick. Write the sum, and the sum **times r**:

```
   Sₙ = a + ar + ar² + ... + arⁿ⁻¹
  rSₙ =     ar + ar² + ... + arⁿ⁻¹ + arⁿ
```

Subtract: almost everything cancels!

```
Sₙ − rSₙ = a − arⁿ
Sₙ(1 − r) = a(1 − rⁿ)

      a(1 − rⁿ)
Sₙ = ──────────      (r ≠ 1)
        1 − r
```

**Worked example 2: the grains on the chessboard.** An old story: a wise man asked a king for 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling each time, for all 64 squares.

```
a = 1, r = 2, n = 64
S = 1 × (1 − 2⁶⁴)/(1 − 2) = 2⁶⁴ − 1 ≈ 1.8 × 10¹⁹ grains
```

That's about 18 billion billion grains: more rice than the whole world grows in a thousand years. Doubling grows **astonishingly** fast. (Remember the binary search in Programming Week 11: 2²⁰ is a million. The same doubling, used for good.)

---

## Part 3: Adding up for ever

Now the surprise. What if a geometric series goes on **for ever**?

Look at Sₙ = a(1 − rⁿ)/(1 − r). If r is between −1 and 1, then rⁿ → 0 as n → ∞ (Part 1). So:

```
       a(1 − 0)       a
S∞ =  ─────────  =  ─────          (only when −1 < r < 1)
        1 − r        1 − r
```

**An infinite geometric series with −1 < r < 1 adds up to a/(1 − r).** It **converges** **[N8]**.

### Worked example 3: Zeno's runner

Zeno's runner crosses ½ of the track, then ¼, then ⅛, for ever:

```
½ + ¼ + ⅛ + ... :   a = ½, r = ½
S∞ = (½) / (1 − ½) = (½) / (½) = 1
```

The infinitely many pieces add up to exactly **one** track. The runner finishes. (And if each piece takes half as long as the one before, the time adds up to a finite total too.) Zeno's puzzle, 2400 years old, is answered by a/(1 − r).

### Worked example 4: Shahzeb's ball, distance and time

The ball falls 2 m, then bounces up 1 m and down 1 m, up 0.5 and down 0.5, and so on.

```
Distance = 2 + 2(1 + 0.5 + 0.25 + ...)
         = 2 + 2 × 1/(1 − ½)
         = 2 + 2 × 2 = 6 m
```

That's Week 6's answer, now with a formula.

**The time.** A fall of h metres takes √(h/5) seconds (from h = 5t²). Each bounce is up and down: 2√(h/5). The heights are 1, ½, ¼, ..., so the times are 2√(1/5), 2√(1/10), 2√(1/20), ...: each one √½ ≈ 0.707 times the one before. A geometric series, with r = 0.707!

```
First fall: √(2/5) = 0.632 s
Bounces: a = 2√(1/5) = 0.894 s, r = √½ = 0.707
Bounce time = 0.894 / (1 − 0.707) = 0.894 / 0.293 = 3.05 s
Total ≈ 0.632 + 3.05 ≈ 3.7 seconds
```

**Infinitely many bounces, in under 4 seconds.** That's why Shahzeb's ball stopped. (A real ball loses even more each bounce, and the last tiny bounces turn into a buzz. The maths explains the buzz!)

### Worked example 5: 0.999... = 1

```
0.999... = 0.9 + 0.09 + 0.009 + ...  :  a = 0.9, r = 0.1
S∞ = 0.9 / (1 − 0.1) = 0.9 / 0.9 = 1
```

0.999... (with the 9s going on for ever) is **exactly 1**. Not "nearly". Exactly. It's just another way of writing 1.

### Worked example 6: the ewe's medicine, dose after dose

The vet gives the ewe 100 mg of medicine every 8 hours. Its half-life is 8 hours (Week 5): by the next dose, half of what was there is gone. How much is in the ewe just after a dose, after many days?

```
Just after dose 1:  100
Just after dose 2:  100 + 50
Just after dose 3:  100 + 50 + 25
...
In the long run:    100 + 50 + 25 + ... = 100/(1 − ½) = 200 mg
```

The amount climbs towards **200 mg**, and never goes above it: the **steady state** **[N9]**. Doctors and vets use exactly this sum to choose doses.

> 💭 **Pause and think:** If r = 1 (nothing lost between doses), the amount would grow by 100 mg every 8 hours, for ever: a disaster. The body getting rid of half each time is what keeps the sum finite. Sometimes losing a fraction is what makes things safe.

---

## Part 4: When a series diverges

If a series doesn't add up to a finite number, it **diverges**.

- An infinite **arithmetic** series (with d ≠ 0 or a ≠ 0) always diverges: the terms don't get small.
- A geometric series with r ≥ 1 or r ≤ −1 diverges.

**A warning:** the terms getting small is **necessary**, but **not enough**. The famous example is the **harmonic series**:

```
1 + ½ + ⅓ + ¼ + ⅕ + ...
```

The terms go to 0. But the sum grows **for ever**. Here's a proof, about 650 years old, by Nicole Oresme **[N10]**. Group the terms:

```
1 + ½ + (⅓ + ¼) + (⅕ + ⅙ + ⅐ + ⅛) + (1/9 + ... + 1/16) + ...
       └──> ¼+¼ = ½ ┘   └─── > ⅛ × 4 = ½ ───┘   └─ > 1/16 × 8 = ½ ─┘
```

Each group is bigger than ½. There are infinitely many groups. So the sum is bigger than 1 + ½ + ½ + ½ + ..., which grows without limit.

It grows **very slowly** (the lab shows: it takes 12 367 terms to pass 10), but it never stops growing.

> 💭 **Pause and think:** ½ + ¼ + ⅛ + ... converges (to 1). 1/1 + ½ + ⅓ + ... diverges. Both sets of terms go to zero. The difference is **how fast**. Halving each time is fast enough; 1/n is not.

---

## Part 5: A glimpse ahead: e as a series

Here's something you'll study properly in Calculus II. The number e (Week 10) can be written as an infinite series:

```
e = 1 + 1/1! + 1/2! + 1/3! + 1/4! + ...
  = 1 + 1 + 0.5 + 0.1667 + 0.0417 + 0.0083 + ...
```

(n! means "n factorial **[N11]**": 1 × 2 × 3 × ... × n. You wrote a recursive `factorial` in Programming this week.)

The terms get small **very** fast, so a few terms give e very accurately. And in fact, for any x:

```
eˣ = 1 + x + x²/2! + x³/3! + x⁴/4! + ...
```

Differentiate it term by term: 0 + 1 + x + x²/2! + x³/3! + ... = eˣ again. That's **why** eˣ is its own derivative. This is how calculators work out eˣ, sin x and cos x: by adding up a few terms of a series.

---

## Lab: Adding up for ever, with recursion (Programming Week 15: recursion)

Type this program and save it as `series.py`:

```python
# series.py
# Adding up for ever: three series, with recursion.

def factorial(n):
    if n == 0:                      # base case
        return 1
    return n * factorial(n - 1)     # recursive case

def bounce(n):
    # height of the ball before bounce n: 2 m, then half each time
    if n == 0:
        return 2
    return bounce(n - 1) / 2

# 1. Shahzeb's ball: down 2 m, then up and down each bounce
total = 2
for n in range(1, 31):
    total = total + 2 * bounce(n)
print("Ball, after 30 bounces:", round(total, 6), "m")

# 2. e = 1 + 1/1! + 1/2! + 1/3! + ...
e_sum = 0
for n in range(0, 11):
    e_sum = e_sum + 1 / factorial(n)
    if n in [1, 2, 3, 5, 10]:
        print(f"e, with terms up to 1/{n}!: {e_sum:.8f}")

# 3. The harmonic series: 1 + 1/2 + 1/3 + 1/4 + ...
h_sum = 0
n = 0
targets = [2, 4, 6, 8, 10]
for target in targets:
    while h_sum < target:
        n = n + 1
        h_sum = h_sum + 1 / n
    print("Harmonic sum passes", target, "after", n, "terms")
```

You should see:

```
Ball, after 30 bounces: 6.0 m
e, with terms up to 1/1!: 2.00000000
e, with terms up to 1/2!: 2.50000000
e, with terms up to 1/3!: 2.66666667
e, with terms up to 1/5!: 2.71666667
e, with terms up to 1/10!: 2.71828180
Harmonic sum passes 2 after 4 terms
Harmonic sum passes 4 after 31 terms
Harmonic sum passes 6 after 227 terms
Harmonic sum passes 8 after 1674 terms
Harmonic sum passes 10 after 12367 terms
```

Look at the three: the ball **converges** to 6 (after 30 bounces, it's within a billionth of a metre). The e series converges **very fast** (10 terms give 7 decimal places; math.e is 2.71828183). The harmonic series **diverges**, but so slowly: about 7 times more terms for each extra 2.

**Your turn:**

1. Write a recursive function `term(n)` for the sequence a₁ = 3, aₙ = aₙ₋₁ + 2. Print the first 10 terms. Then add up the first 100. Check with Gauss's formula.
2. Add up the medicine series: 100 + 50 + 25 + ... for 20 doses. How close is it to 200?
3. Change the harmonic series to 1 + 1/4 + 1/9 + 1/16 + ... (1/n²). Does it pass 2? (Run it with a limit on n, like `while h_sum < target and n < 1000000`.) What number does it seem to approach? (Hint: try π²/6.)

**Mark your lab (out of 10):**

- 3 marks: `series.py` runs and gives the output above.
- 3 marks: the recursive `term(n)`, and the sum of 100 terms checked with Gauss.
- 2 marks: the medicine series for 20 doses.
- 2 marks: the 1/n² series tried, and its limit guessed.

---

## Summary (read twice)

- **Sequence:** a list following a rule. A formula for aₙ, or a **recursive** rule (base case + recursive case).
- **Arithmetic:** add d each time. aₙ = a + (n − 1)d. **Sₙ = (n/2)(first + last)** (Gauss: pair them up).
- **Geometric:** multiply by r each time. aₙ = arⁿ⁻¹. **Sₙ = a(1 − rⁿ)/(1 − r)** (multiply by r and subtract).
- **Infinite geometric series:** if −1 < r < 1, **S∞ = a/(1 − r)**. It **converges**. Otherwise it **diverges**.
- Zeno's runner: 1. Shahzeb's ball: 6 m, in about 3.7 s. 0.999... = 1. The medicine: steady state 200 mg.
- The **harmonic series** 1 + ½ + ⅓ + ... **diverges**, even though its terms go to 0.
- **e = 1 + 1 + 1/2! + 1/3! + ...**; eˣ is a series too.

## Checklist: tick when done

- [ ] Can write a sequence by formula and recursively.
- [ ] Can tell arithmetic from geometric, and find d or r.
- [ ] Explained Gauss's trick, and used it for Faheem's wages.
- [ ] Derived the geometric series formula by "multiply by r and subtract".
- [ ] Found S∞ for Zeno, the ball, 0.999... and the medicine.
- [ ] Can explain why the harmonic series diverges.
- [ ] Ran `series.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Find r by dividing.** To check whether a sequence is geometric, divide each term by the one before. If you always get the same number, that's r. (For arithmetic, **subtract** each term from the next: the same number every time is d.) Then check −1 < r < 1 before using a/(1 − r). If r isn't between −1 and 1, there's no infinite sum.

## Study tip

**Drop a ball.** Drop a small ball from a measured height, and watch it bounce. Count the bounces you can hear. Time the whole thing with a phone. Does it stop in a few seconds, as the series says? Then tell someone why a ball that "always bounces again" still stops.

---

## Revision questions

1. Write down the first five terms: (a) aₙ = 3n − 1 (b) aₙ = 5 × 2ⁿ⁻¹ (c) a₁ = 10, aₙ = aₙ₋₁ − 3 (d) a₁ = 81, aₙ = aₙ₋₁/3
2. Find the sum: (a) 1 + 2 + 3 + ... + 50 (b) 5 + 8 + 11 + ... (20 terms) (c) 2 + 4 + 6 + ... + 200
3. Find the sum: (a) 3 + 6 + 12 + ... (8 terms) (b) 1 + ⅓ + ⅑ + ... (6 terms, exact)
4. Find the sum to infinity, if it exists: (a) 8 + 4 + 2 + 1 + ... (b) 1 − ½ + ¼ − ⅛ + ... (c) 1 + 1.1 + 1.21 + ... (d) 0.5 + 0.05 + 0.005 + ...
5. Write 0.777... (sevens for ever) as a fraction, using a geometric series.
6. A ball is dropped from 3 m. Each bounce is ⅔ as high as the one before. Find the total distance it travels.
7. A patient takes 200 mg of medicine every 12 hours. Between doses, 75% of it leaves the body. What is the steady-state amount just after a dose?

## Homework

1. **The chessboard.** Work out how many grains are on the 10th square, the 20th square, and the 30th square. When does it pass a million? A billion? Write the answers in a table.
2. **Find a sequence in life.** A savings plan, the flock growing, the days getting longer, a stack of bricks. Is it arithmetic, geometric, or neither?

---

## Connections: how today links to everything else

- **Week 5:** half-life and exponentials (the medicine). **Week 6:** Zeno, Shahzeb's ball, limits at infinity.
- **Week 9:** Uncle's price, an arithmetic sequence **[N12]**. **Week 10:** e, now as a series.
- **Week 13:** Riemann sums, which were sums of more and more pieces.
- **Programming Week 15:** recursion: base case and recursive case, like a₁ and aₙ = aₙ₋₁ + d. **Programming Week 11:** binary search and doubling.
- **Calculus II (Semester 2):** series properly, tests for convergence, and **Taylor series**: every nice function as an infinite sum.
- **Computer science:** the running time of algorithms is often a series: 1 + 2 + 4 + ... or 1 + 2 + 3 + ...

## End of Calculus, Chapter 71

That evening, Zarak showed Shahzeb the sum: 3.7 seconds.

Shahzeb didn't believe it. So they tested it. Zarak held the ball at exactly 2 metres (measured against the door frame with Baba's tape), and Shahzeb held Zarak's phone, with the stopwatch.

Drop. Bounce, bounce, bounce-bounce-bounce, buzz.

"Two point nine!" said Shahzeb.

Faster than 3.7. Zarak thought about it. "The ball loses more than half each time. It's a real ball, not a perfect one. So r is smaller, and the sum is smaller."

Shahzeb tried it six more times. Two point nine, three point one, two point eight, three point oh... He wrote them all down, very seriously, in the back of Zarak's notebook, under the progress graph.

"So it **does** stop," he said at last, "because the bounces get small fast enough."

"Yes."

Shahzeb nodded, satisfied. Then he picked up the ball and threw it, hard, at the courtyard wall, and it bounced off at an angle and hit Bibi's matka, which went **bong**, and fortunately did not crack.

"That's tomorrow's lesson," said Zarak, rubbing his eyes. "Directions."

---

## A word for you before you sleep

Today you added up infinitely many numbers and got a finite answer, which mathematicians argued about for two thousand years after Zeno. You saw why a ball stops, why 0.999... is 1, and how a vet chooses a dose. And you saw the edge of a huge new country: series, where every function becomes an infinite sum. You'll explore it next semester. Tonight, just enjoy knowing that infinity can be tamed.

---

## Notes (hard words explained)

- **[N1] Series:** the sum of the terms of a sequence.
- **[N2] Zeno of Elea (about 490–430 BC):** a Greek philosopher famous for puzzles about motion and infinity.
- **[N3] Sequence:** a list of numbers in order, following a rule.
- **[N4] Diverge:** not to converge; to grow without limit, or never settle.
- **[N5] Term:** one number in a sequence.
- **[N6] Geometric sequence:** each term is the one before times a fixed number r (the common ratio).
- **[N7] Carl Friedrich Gauss (1777–1855):** a German mathematician, one of the greatest of all time.
- **[N8] Converge:** to get closer and closer to a fixed number.
- **[N9] Steady state:** the level something settles at in the long run.
- **[N10] Nicole Oresme (about 1320–1382):** a French thinker who proved the harmonic series diverges.
- **[N11] Factorial (n!):** 1 × 2 × 3 × ... × n. Also, 0! = 1.
- **[N12] Arithmetic sequence:** each term is the one before plus a fixed number d (the common difference).
