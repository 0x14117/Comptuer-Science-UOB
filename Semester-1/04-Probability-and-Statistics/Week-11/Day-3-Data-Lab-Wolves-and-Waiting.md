# Statistics Week 11, Day 3: Data Lab: Wolves and Waiting

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** continuous random variables: probability = area; the uniform distribution; triangles; the median of a curve.
- **Today:** two real data sets. Baba's five wolf sticks (counts: Poisson?) and Zarak's twenty bus waits (measurements: uniform?). Check each model against the data. And `poisson.py`, which compares the sticks with the formula and simulates 1000 bus waits.
- **Tomorrow:** 20 practice problems.

## Our story: Seven notches (Statistics, Chapter 53)

By Thursday, the new stick had three deep cuts on it: three weeks of this winter. And between them, **seven** small notches.

Baba had noticed. He didn't say anything about it, but on Wednesday evening he'd spent an hour on the wall at the back of the fold, fitting new stones into the top, and on Thursday morning the dogs were tied by the gate instead of by the house.

"Seven in three weeks," said Zarak, when Baba finally mentioned it, at dinner. "On the old sticks, it's 1.2 a week. So in three weeks, you'd expect..." He did it in his head. "3.6."

"Seven is nearly double."

"It is." Zarak got his notebook. It was a Poisson question: a count, in a fixed time, with λ = 3.6 for three weeks. He worked out P(0) up to P(6), and added them, and took the total from 1.

"If nothing has changed," he said, "and the wolves come at the same rate as on your father's sticks, then seven or more in three weeks would happen about **7 times in 100**."

Baba frowned. "So it's chance?"

"It **could** be chance. Seven in a hundred isn't very rare. About one winter in fourteen would start like this, even if nothing had changed." Zarak hesitated. "But it could also mean the wolves are bolder this year. Three weeks isn't enough to tell."

"Then what do I do?"

Zarak thought about the insurance man, and the feed, and the donkey in the snow. "What does the wall cost?"

"An hour of my time. Some stones."

"And if the wolves **are** bolder, and you don't build it?"

Baba didn't answer that. He didn't need to. He'd already built it.

"You did the right thing," said Zarak. "Even if it's only chance. The wall costs almost nothing. A ewe costs thirty thousand rupees." He looked at the seven notches. "And we'll know more in a few weeks. If the next weeks are high too, it's probably not chance."

Baba nodded slowly. "More notches, more sure," he said.

It was, Zarak thought, the best one-line summary of statistics he'd ever heard.

> **Big question for you:** Seven visits in three weeks might be chance (about 7 in 100) or might mean the wolves are bolder. Baba built the wall anyway, because it was cheap and the risk was serious. When should we act **before** we're sure? When should we wait for more evidence? How does the cost of being wrong change your answer?

---

## How to work today

1. For counts, check the Poisson conditions, and compare the **mean** and **variance**.
2. For expected counts, multiply each probability by the number of weeks.
3. Scale λ to the time in the question **before** you use the formula.
4. For measurements, draw the data first, then compare with the density shape.
5. Finish every task with **sentences in words**.

---

## The data

### Baba's wolf sticks

Wolf visits in each winter week, from five sticks (5 winters × 12 weeks):

| Winter | Week 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A (oldest) | 0 | 2 | 0 | 2 | 2 | 3 | 1 | 0 | 0 | 1 | 1 | 0 | 12 |
| B | 0 | 1 | 4 | 2 | 1 | 2 | 1 | 2 | 0 | 1 | 1 | 2 | 17 |
| C | 2 | 4 | 3 | 2 | 0 | 0 | 1 | 1 | 3 | 1 | 0 | 0 | 17 |
| D | 2 | 2 | 1 | 2 | 0 | 3 | 1 | 1 | 0 | 0 | 0 | 1 | 13 |
| E (last winter) | 3 | 1 | 1 | 0 | 1 | 3 | 0 | 0 | 2 | 1 | 0 | 1 | 13 |

### Zarak's bus waits

Zarak timed his wait for the Flying Coach (every 20 minutes in winter) on 20 mornings, arriving without checking the time. Minutes:

```
14, 3, 9, 18, 6, 12, 2, 16, 7, 12, 19, 5, 10, 1, 15, 8, 13, 4, 17, 9
```

---

## Task 1: Are the wolves Poisson? (15 minutes)

(a) Make a frequency table of the 60 weekly counts: how many weeks had 0 visits, 1, 2, 3, 4?
(b) Find the mean number of visits per week, and the variance (use Σ x² f ÷ Σf − mean²).
(c) Are the mean and variance close? What does that suggest?
(d) Think about the three Poisson conditions for wolf visits. Which one are you least sure about? Why?

---

## Task 2: Observed and expected (10 minutes)

Use **λ = 1.2**.

(a) Find P(X = 0), P(X = 1), P(X = 2), P(X = 3) and P(X = 4) for X ~ Po(1.2).
(b) Multiply each by 60 to get the **expected** number of weeks. Make a table: observed, expected.
(c) Draw both on one bar chart (observed and expected bars side by side, in two colours).
(d) Write two sentences: does the Poisson model fit Baba's sticks?

---

## Task 3: Whole winters, and this winter (10 minutes)

(a) For a whole 12-week winter, what is λ? What is the SD (√λ)?
(b) The five winters had 12, 17, 17, 13 and 13 visits. Is any winter more than 2 SDs from λ? Was any winter unusual?
(c) **This winter:** 7 visits in the first 3 weeks. Find λ for 3 weeks. Using P(X ≤ 6) ≈ 0.927 for that λ, find P(X ≥ 7). Write a sentence for Baba.
(d) For one **night**, λ = 1.2 ÷ 7. Find P(at least one visit on a given night).

---

## Task 4: Is the bus wait uniform? (10 minutes)

The model: W ~ U(0, 20).

(a) Draw a dot plot of Zarak's 20 waits on a scale from 0 to 20. Does it look flat?
(b) Find the mean of the 20 waits. Compare it with E(W) = 10.
(c) What fraction of the waits were under 5 minutes? What does the model say? And over 15 minutes?
(d) The SD of the 20 waits is about 5.36 minutes. Compare with the model's SD.
(e) Write two sentences: does the uniform model fit?

---

## Task 5: Let Python check (20 minutes)

There's no `math` module yet in Programming, so we write **e** ourselves (from Calculus Week 5). From Programming Week 9, you know `list.count()`, which counts how many times a value appears in a list. From Week 6, `random.random()` gives a random decimal from 0 up to (not including) 1.

Type this in Thonny, and save it as `poisson.py`:

```python
# poisson.py
# Baba's wolf sticks against the Poisson distribution, and a simulation of bus waits.
import random

E = 2.718281828459045


def factorial(n):
    result = 1
    for k in range(1, n + 1):
        result = result * k
    return result


def poisson(lam, r):
    return E ** (-lam) * lam ** r / factorial(r)


# Part 1: the wolf sticks (visits in each of 60 winter weeks)
sticks = [0, 2, 0, 2, 2, 3, 1, 0, 0, 1, 1, 0,
          0, 1, 4, 2, 1, 2, 1, 2, 0, 1, 1, 2,
          2, 4, 3, 2, 0, 0, 1, 1, 3, 1, 0, 0,
          2, 2, 1, 2, 0, 3, 1, 1, 0, 0, 0, 1,
          3, 1, 1, 0, 1, 3, 0, 0, 2, 1, 0, 1]

weeks = len(sticks)
lam = sum(sticks) / weeks
print("Weeks:", weeks, " Visits:", sum(sticks), " Mean:", round(lam, 2))

print("Visits  Observed  Poisson")
for r in range(5):
    observed = sticks.count(r)
    expected = weeks * poisson(lam, r)
    print(r, "      ", observed, "      ", round(expected, 1), "*" * observed)

# Part 2: simulate 1000 waits for a bus that comes every 20 minutes
waits = []
for i in range(1000):
    waits.append(random.random() * 20)

short = 0
for w in waits:
    if w < 5:
        short = short + 1

print()
print("Mean wait:", round(sum(waits) / len(waits), 2), "minutes")
print("Fraction under 5 minutes:", short / len(waits))
```

Run it. Part 1 is always the same; Part 2 changes a little each time. You should see something like:

```
Weeks: 60  Visits: 72  Mean: 1.2
Visits  Observed  Poisson
0        19        18.1 *******************
1        20        21.7 ********************
2        13        13.0 *************
3        6        5.2 ******
4        2        1.6 **

Mean wait: 10.21 minutes
Fraction under 5 minutes: 0.243
```

(a) Do Part 1's numbers match your Tasks 1 and 2?

(b) Add a line to Part 1 that prints the **variance** of the sticks. (Hint: make a loop that adds up `(x - lam) ** 2` for every x in `sticks`, then divide by `weeks`.)

(c) In Part 2, `random.random() * 20` makes a number from 0 up to 20. Why does that give a uniform distribution? What would `random.random() * 30` model?

(d) Change Part 2 to count the waits **over 15** minutes. What fraction do you get? What should it be?

(e) Add this winter's first three weeks to the bottom of `sticks`, as `3, 2, 2` (7 visits). Run it again. How much does the mean change? Why so little?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: frequency table; mean and variance; comment on the conditions | 2 |
| Task 2: five probabilities; expected counts; chart; sentences | 2 |
| Task 3: λ and SD for a winter; unusual winters; this winter's P(X ≥ 7); one night | 2 |
| Task 4: dot plot; mean, fractions and SD compared with the model; sentences | 2 |
| Task 5: `poisson.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Made the frequency table of wolf visits, and found the mean and variance.
- [ ] Compared the sticks with Po(1.2), in a table and a chart.
- [ ] Checked whole winters and this winter against the model.
- [ ] Drew the bus waits, and compared them with U(0, 20).
- [ ] Typed and ran `poisson.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**A model is a claim you can check.** "Wolf visits are Poisson with λ = 1.2" and "bus waits are uniform from 0 to 20" are **claims** about the world. You check a claim by comparing what it **predicts** (expected counts, the mean, the SD, the fraction under 5) with what you **see**. Close enough? Use the model. Far off? Find out why. That's the whole of science in two sentences.

## Study tip

**Count your own rare events.** Keep a "tally stick" for one week: a strip of paper in your pocket, with a line for each day, and a notch each time something rare happens (a power cut, a phone call from a cousin, a dog barking at night). At the end, find the mean per day. Then next week, use Po(mean) to predict how many days will have none. Check.

---

## Connections: how today links to everything else

- **Days 1 and 2:** the Poisson distribution and the uniform distribution, tested on real data.
- **Week 5:** "more than 2 SDs from the mean is unusual" (Task 3).
- **Week 10:** the twins compared with the binomial; today, the wolves compared with the Poisson.
- **Programming Week 9:** `list.count()` and building a list with `append`.
- **Week 14:** "seven in three weeks: chance, or a real change?" is a **hypothesis test**. You've just done your first one, without the name.

## End of Statistics, Chapter 53

That night, after Zarak had run `poisson.py` and shown Baba the two columns of numbers, observed and expected, side by side, Baba went out to check the fold[N1].

He was gone a long time. When he came back, he had snow on his shoulders and a strange look on his face.

"Tracks," he said. "By the new wall. They came up to it, and walked along it, and went away."

He took the new stick from the shelf, and his knife, and cut an eighth notch.

Then, after a moment, he looked at Zarak.

"Is eight in three weeks still chance?"

Zarak did it in his head, roughly. Eight, when you'd expect 3.6. Smaller than seven in a hundred. Maybe two or three in a hundred.

"Less likely," he said. "Getting less likely, every notch."

Baba nodded. He put the stick back on the shelf, carefully, with the others.

"Then tomorrow," he said, "I'll make the wall higher."

---

## A word for you before you sleep

Today you tested two models against real data: Poisson for Baba's wolf sticks, uniform for Zarak's bus waits. Both fitted well. You also met, without its name, the most important question in statistics: is this unusual result just chance, or has something changed? Baba's answer, "more notches, more sure", is exactly right. In three weeks, you'll learn to put a number on it.

---

## Notes (hard words explained)

- **[N1] Fold:** an enclosure with a wall or fence, where sheep are kept safe at night.
