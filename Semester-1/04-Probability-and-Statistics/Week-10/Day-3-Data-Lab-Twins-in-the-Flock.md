# Statistics Week 10, Day 3: Data Lab: Twins in the Flock

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, squared paper, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the binomial distribution: BINS, P(X = r) = nCr pʳ (1 − p)ⁿ⁻ʳ, E(X) = np, Var(X) = np(1 − p).
- **Today:** twins in the two flock books, a binomial chart for next spring, Baba's memory of his father's twins, the lucky dice man's Friday, and a Python program, `binomial.py`, that draws a distribution in stars and simulates 1000 springs.
- **Tomorrow:** 20 practice problems.

## Our story: My father's twins (Statistics, Chapter 48)

On Thursday evening, Baba looked at Zarak's sheep's-head chart again, and frowned.

"Two sets of twins," he said. "That's a poor spring. In my father's time, we had twins every year. Three, four sets. Sometimes five."

Bibi, who was mending a shawl[N1] by the lamp, didn't look up. "Your father had more ewes."

"Not many more."

"And you were eight years old," said Bibi, "and every lamb looked like two to you."

Baba made the sound he made when Bibi was right and he didn't want her to be. Zarak got the old flock book out of the tin trunk. It didn't go back to Baba's father's time; it was Baba's own first book, forty years old. But it had a column for twins.

Eleven ewes had given birth that year. One set of twins: lambs 5 and 10.

"Eleven ewes, one set," said Zarak. "That's 9%. This spring, eighteen ewes, two sets. 11%." He looked up. "It's about the same, Baba."

"One year," said Baba. "One year doesn't tell you anything."

Zarak stopped. That was exactly what Sir Javed would say. One year each. Small samples. The same problem as the lamb weights.

"You're right," he said. "One year doesn't tell us much. But I can tell you something else." He turned to a clean page. "If the chance really is 11%, then with eleven ewes, how often would you get three or more sets of twins, like you remember?"

He did the binomial. It took him five minutes.

"About one year in nine."

Baba was quiet for a moment. "So it happens."

"It happens. Not every year. But often enough that you'd remember it." Zarak hesitated. "And you'd remember the good years more than the ordinary ones."

"Hmph," said Baba. But he didn't argue, and Bibi, by the lamp, smiled at her shawl.

> **Big question for you:** Baba remembers "twins every year" from his childhood. The data says that three or more sets in a year would happen about one year in nine: often enough to remember, but not every year. Our memories keep the unusual and drop the ordinary. How much should we trust "in the old days" stories? What would you need, to check one?

---

## How to work today

1. For every binomial, write **n**, **p** and **r** first, and check **BINS**.
2. Use the complement for "at least" questions.
3. Check that a whole distribution adds to 1, and that its peak is near **np**.
4. Draw charts on squared paper with a labelled axis from 0.
5. Finish every task with **sentences in words**, ones you could say to Baba.

---

## Task 1: How often are there twins? (10 minutes)

From the two flock books:

| Book | Ewes that gave birth | Sets of twins |
|---|---|---|
| Old (40 years ago) | 11 | 1 |
| New (this spring) | 18 | 2 |

(a) Estimate P(twins) from each book, as a decimal to 3 places.
(b) Combine the two books (Week 3: use totals!). Estimate P(twins) from all 29 ewes.
(c) Are the two estimates very different? Why should we be careful about comparing them? (Think about sample size.)

---

## Task 2: Next spring (15 minutes)

Use **X ~ B(18, 0.11)** for the number of sets of twins next spring.

(a) Check the four BINS conditions for this situation. Which one are you least sure about? Why?
(b) Use the formula to find P(X = 0), P(X = 1) and P(X = 2). (The others: P(3) ≈ 0.189, P(4) ≈ 0.088, P(5) ≈ 0.030.)
(c) Draw a bar chart of the distribution for r = 0 to 5, on squared paper.
(d) Find P(X ≤ 1) and P(X ≥ 3).
(e) Find E(X) and SD(X). Write a sentence for Baba: "Next spring, expect about ... sets of twins, give or take ...".

---

## Task 3: Baba's memory (10 minutes)

Forty years ago, 11 ewes gave birth. Suppose P(twins) was 0.11 then too. Let Y ~ B(11, 0.11).

(a) Find P(Y = 0), P(Y = 1) and P(Y = 2).
(b) Find P(Y ≥ 3). (Use the complement.)
(c) The old book shows Y = 1. Is that surprising if p = 0.11? Explain.
(d) Baba remembers "three, four sets, sometimes five" in his father's time. Use (b) to write two kind sentences to Baba about his memory.

---

## Task 4: The lucky dice man's Friday (10 minutes)

The man at the bazaar takes **100** throws on a Friday. Each throw is a double six with probability 1/36, independently. Let W = the number of double sixes (wins).

(a) Explain why W ~ B(100, 1/36). Find E(W).
(b) Find P(W = 0): the chance that nobody wins all day.
(c) He takes Rs 2000 (100 × 20) and pays Rs 500 for each win. Write his profit in terms of W. Find his expected profit.
(d) He **loses** money if he pays out more than Rs 2000: that is, if W ≥ 5. Using P(W ≤ 4) ≈ 0.854, find P(W ≥ 5). How often does he have a losing Friday?

---

## Task 5: Let Python draw it (20 minutes)

From Programming Week 9, you know lists, `append`, and `for` loops over `range`. From Week 7, functions. From Week 1, `"*" * 12` makes a string of 12 stars.

Type this in Thonny, and save it as `binomial.py`:

```python
# binomial.py
# The binomial distribution: a table, a star chart, and a simulation.
import random


def factorial(n):
    result = 1
    for k in range(1, n + 1):
        result = result * k
    return result


def comb(n, r):
    return factorial(n) // (factorial(r) * factorial(n - r))


def binom(n, r, p):
    return comb(n, r) * p ** r * (1 - p) ** (n - r)


n = 18
p = 0.11

# Part 1: the table and a star chart
probs = []
for r in range(n + 1):
    probs.append(binom(n, r, p))

print("Twins among", n, "ewes, p =", p)
for r in range(7):
    stars = "*" * round(probs[r] * 100)
    print(r, round(probs[r], 3), stars)
print("Total of all", n + 1, "probabilities:", round(sum(probs), 4))
print("Mean np =", round(n * p, 2))

# Part 2: simulate 1000 springs
springs = 1000
counts = []
for r in range(n + 1):
    counts.append(0)

for s in range(springs):
    twins = 0
    for ewe in range(n):
        if random.randint(1, 100) <= 11:
            twins = twins + 1
    counts[twins] = counts[twins] + 1

print()
print("1000 simulated springs:")
for r in range(7):
    print(r, counts[r], "springs  (expected about", round(probs[r] * springs), ")")
```

Run it. Part 1 is always the same; Part 2 changes a little each time. You should see something like:

```
Twins among 18 ewes, p = 0.11
0 0.123 ************
1 0.273 ***************************
2 0.287 *****************************
3 0.189 *******************
4 0.088 *********
5 0.03 ***
6 0.008 *
Total of all 19 probabilities: 1.0
Mean np = 1.98

1000 simulated springs:
0 123 springs  (expected about 123 )
1 248 springs  (expected about 273 )
2 296 springs  (expected about 287 )
3 191 springs  (expected about 189 )
4 104 springs  (expected about 88 )
5 27 springs  (expected about 30 )
6 6 springs  (expected about 8 )
```

(a) Change `n = 18` to `n = 11`. Do the probabilities match your answers to Task 3? (Part 2 still uses 11%: why?)

(b) Use the program for Task 4: set `n = 100` and `p = 1 / 36`. Change `<= 11` in the simulation to something that gives a 1 in 36 chance (hint: `random.randint(1, 36) == 1`). Does P(0) match Task 4(b)?

(c) In Part 1, what is **one star** worth? Why do we multiply by 100 before rounding?

(d) Explain in words what `counts[twins] = counts[twins] + 1` does. Why does the list `counts` need n + 1 items, not n?

(e) The simulated counts are never exactly the expected ones. Is that a problem? What would make them closer?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: three estimates; a sensible comment on sample size | 1 |
| Task 2: BINS checked; three probabilities; chart; P(≤ 1), P(≥ 3); np and SD; sentence for Baba | 3 |
| Task 3: probabilities; P(Y ≥ 3); two kind sentences | 2 |
| Task 4: E(W), P(W = 0), expected profit, P(losing Friday) | 2 |
| Task 5: `binomial.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Estimated P(twins) from each book and from both together.
- [ ] Checked BINS, and drew the binomial chart for next spring.
- [ ] Found how often 11 ewes give 3 or more sets of twins.
- [ ] Found the lucky dice man's expected profit and how often he loses.
- [ ] Typed and ran `binomial.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Sample size before conclusions.** Task 1 gave 9% and 11%. They **look** different, but with only 11 and 18 ewes, one extra set of twins would change either number by 5 or 9 percentage points. Before you say two percentages are different, ask: how many cases is each one based on? In Weeks 13 and 14, you'll learn to measure exactly how much a small sample can wobble.

## Study tip

**Simulate when you doubt.** If you're not sure a formula is right, simulate it. `binomial.py` checks the formula with 1000 fake springs in a second. In Programming, this is called **testing**: a second, independent way to get the same answer. In Statistics, it's what Sir Javed calls "two ways, one answer".

---

## Connections: how today links to everything else

- **Days 1 and 2:** expected value and the binomial distribution, on the real flock.
- **Week 3:** combining groups with totals (Task 1).
- **Programming Week 9:** lists, `append` and indexes, used for real; `counts` is a list of tallies.
- **Week 12:** the star chart for large n looks like a bell. That's the normal distribution.
- **Weeks 13 and 14:** how much can a small sample wobble? Is 9% really different from 11%?

## End of Statistics, Chapter 48

That night, Zarak ran `binomial.py` with n = 11, and showed Baba the stars on the laptop screen: a tall row for one set of twins, a shorter one for two, and a short row of only nine stars for three.

"That's how often you'd get three sets," he said. "With eleven ewes. Nine stars out of a hundred."

Baba studied the screen. Then he said, unexpectedly, "Do it again. With the pretend springs."

Zarak ran the simulation. A thousand springs in a second. 119 of them had three or more sets of twins.

"Again."

98.

"Again."

124.

Baba sat back. "So sometimes it's more, and sometimes less, even when nothing changes."

"Even when nothing changes."

"Then how will you know," said Baba, "if my lambs are really bigger? If the numbers jump about like this when nothing changes?"

Zarak looked at him. It was the best question anyone had asked him all term. It was the whole of Weeks 13 and 14, in one sentence, from a man who couldn't read.

"That," he said, "is exactly what I have to learn."

---

## A word for you before you sleep

Today you used the binomial distribution on real data: twins in two flock books, a forecast for next spring, an honest look at an old memory, and a stall at the bazaar that loses money about one Friday in seven and still gets rich. You also saw something important in the simulation: numbers jump about by chance, even when nothing has changed. Learning to tell a real change from a chance wobble is where this course is going next.

---

## Notes (hard words explained)

- **[N1] Shawl:** a large piece of cloth worn over the shoulders or head, for warmth.
