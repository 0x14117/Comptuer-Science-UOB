# Statistics Week 10, Day 2: The Binomial Distribution

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, a coin

---

## Yesterday, today, tomorrow

- **Yesterday:** random variables, probability distributions, expected value E(X), variance and SD. The lucky dice: E(gain) ≈ −Rs 6.11.
- **Today:** the most useful random variable of all: the **binomial**[N1]. The number of "successes" in a fixed number of independent tries: twins among 18 ewes, heads in 10 tosses, seeds that grow, questions guessed right. Its formula, its conditions, and its mean np.
- **Tomorrow:** the data lab: twins in the flock, and a Python program that draws a binomial distribution with stars.

## Our story: Next spring (Statistics, Chapter 47)

On Tuesday evening, Baba was doing his winter accounts.

He did them every year at about this time, on the back of an old calendar, in a mixture of numbers and little drawings that only he understood. A sack meant feed. A sheep's head meant a lamb to sell. A small circle meant a rupee, and a big circle meant a thousand.

"Zarak," he said, without looking up. "Next spring. How many twins?"

"I don't know, Baba. Nobody knows."

"I know nobody knows." Baba tapped the calendar. "But I have to buy the feed now, before the snow closes the road. Twins need more. Their mothers need more milk. If I have two sets of twins, I need this much." He drew one sack. "If I have five, I need this much." He drew two. "So. How many?"

Zarak thought about it. Eighteen ewes. Each one, about 11% chance of twins, like this year. Each one separate: one ewe having twins didn't make the next one more or less likely, as far as anyone knew.

"Expected value," he said slowly. "Eighteen times 0.11. About two sets of twins."

"About two," said Baba. "But could it be five?"

"It **could** be. I don't know how likely." Zarak frowned. "It's like tossing eighteen coins, but each coin only lands 'twins' one time in nine. How many 'twins' do I get?" He shook his head. "I'd have to draw a tree with eighteen levels."

"Then don't," said Baba, practically. "Ask your teacher."

The next morning, Sir Javed listened to the question, and smiled, and wrote on the board:

```
X ~ B(18, 0.11)
```

"Your grandfather," he said, "has just asked for the binomial distribution."

> **Big question for you:** Baba can't know how many twins he'll get, but he still has to decide how much feed to buy, now. Every farmer, shopkeeper and government makes decisions like this: before the future happens, using probabilities. Is it better to plan for the **expected** number, the **worst** case, or something in between? What would you do, if buying too little feed meant hungry lambs, and too much meant wasted money?

---

## Today's goals

By the end of today you can:

1. Build a binomial probability from a tree, and see where the formula comes from.
2. Check the four **conditions** for a binomial (BINS).
3. Use the formula P(X = r) = nCr × pʳ × (1 − p)ⁿ⁻ʳ.
4. Find P(at least ...) and P(at most ...).
5. Use **E(X) = np** and **Var(X) = np(1 − p)**.

---

## Part 1: Where the formula comes from

Start small. **Three** ewes, each with P(twins) = 0.11, independently. Let X = the number of ewes with twins. What is P(X = 1)?

Write T for twins (p = 0.11) and S for a single lamb (1 − p = 0.89). Exactly one T can happen in **three** ways:

```
T S S :  0.11 × 0.89 × 0.89 = 0.11 × 0.89²
S T S :  0.89 × 0.11 × 0.89 = 0.11 × 0.89²
S S T :  0.89 × 0.89 × 0.11 = 0.11 × 0.89²
```

Every path has **one** T and **two** S's, so every path has the **same** probability: 0.11¹ × 0.89². How many paths? The number of ways to choose **which 1** of the 3 ewes has the twins: **3C1 = 3** (Week 7!).

```
P(X = 1) = 3 × 0.11 × 0.89² = 3 × 0.11 × 0.7921 ≈ 0.261
```

That's the whole idea: **(number of paths) × (probability of one path)**.

---

## Part 2: The conditions (BINS)

A random variable X is **binomial** when:

| Letter | Condition | Twins in 18 ewes |
|---|---|---|
| **B** | **Binary**: each try has two outcomes, "success" or "failure" | twins, or not |
| **I** | **Independent**: one try doesn't affect another | one ewe's twins don't change another's chances (we assume) |
| **N** | **Number** of tries is fixed: n | n = 18 ewes |
| **S** | **Same** probability of success p on every try | p = 0.11 for each |

Then we write **X ~ B(n, p)**: "X is binomial with n tries and success probability p."

"Success" just means "the thing we're counting". It doesn't have to be good: a sick sheep, a late bus, a failed seed can all be "successes".

### When it's **not** binomial

- **No fixed n:** "the number of rolls until the first 6". You don't know how many tries in advance.
- **p changes:** picking 3 students from 5 boys and 5 girls **without** replacement. After a girl is picked, P(girl) changes (Week 7). Not binomial (unless the group is huge).
- **Not independent:** the number of rainy days in a week. Rain often comes in spells, so one rainy day makes the next more likely. Binomial is only a rough model.
- **More than two outcomes:** the score on a dice (six outcomes). But "the number of **6s** in 10 rolls" **is** binomial: each roll is a 6 or not.

---

## Part 3: The binomial formula

> If X ~ B(n, p), then for r = 0, 1, 2, ..., n:
> ```
> P(X = r) = nCr × pʳ × (1 − p)ⁿ⁻ʳ
> ```
> **nCr** counts the paths; **pʳ (1 − p)ⁿ⁻ʳ** is the probability of one path: r successes and n − r failures.

### Worked example 1: twelve healthy ewes (Week 9, Task 4)

Each of 12 healthy ewes has P(false positive) = 0.05. X = the number of false positives. X ~ B(12, 0.05).

```
P(X = 0) = 12C0 × 0.05⁰ × 0.95¹² = 1 × 1 × 0.5404       ≈ 0.540
P(X = 1) = 12C1 × 0.05¹ × 0.95¹¹ = 12 × 0.05 × 0.5688   ≈ 0.341
P(X = 2) = 12C2 × 0.05² × 0.95¹⁰ = 66 × 0.0025 × 0.5987 ≈ 0.099
```

```
P(X ≥ 2) = 1 − P(X = 0) − P(X = 1) = 1 − 0.540 − 0.341 = 0.119
```

**In words:** with 12 healthy ewes, there's about a 34% chance of exactly one false positive, and about a 12% chance of two or more. Last week, we found P(at least one) ≈ 0.46: that's 1 − P(X = 0) = 1 − 0.540 ✓.

### Worked example 2: Baba's twins

X ~ B(18, 0.11). The whole distribution (each one worked out with the formula; check two of them yourself):

| r (sets of twins) | 0 | 1 | 2 | 3 | 4 | 5 | 6 or more |
|---|---|---|---|---|---|---|---|
| P(X = r) | 0.123 | 0.273 | 0.287 | 0.189 | 0.088 | 0.030 | 0.010 |

For example:

```
P(X = 2) = 18C2 × 0.11² × 0.89¹⁶ = 153 × 0.0121 × 0.1550 ≈ 0.287
```

**In words for Baba:** two sets of twins is the most likely number (about 29%). One or three are also quite likely. Five or more is unlikely: about 0.030 + 0.010 = 0.04, roughly 1 spring in 25.

### Worked example 3: Mamu's seeds

Mamu plants 10 seeds. Each grows with probability 0.8, independently. X ~ B(10, 0.8). Find P(at least 8 grow).

```
P(X = 8)  = 10C8 × 0.8⁸ × 0.2² = 45 × 0.16777 × 0.04 ≈ 0.302
P(X = 9)  = 10C9 × 0.8⁹ × 0.2¹ = 10 × 0.13422 × 0.2  ≈ 0.268
P(X = 10) = 10C10 × 0.8¹⁰       = 0.10737               ≈ 0.107

P(X ≥ 8) = 0.302 + 0.268 + 0.107 ≈ 0.678
```

**In words:** about 2 times in 3, at least 8 of Mamu's 10 seeds will grow.

### Worked example 4: guessing a test

Laila's English test has 8 multiple-choice questions, each with 4 options. To pass, she needs 4 right. Shahzeb asks: "Could you pass just by guessing?" X ~ B(8, 0.25).

```
P(X ≥ 4) = P(4) + P(5) + P(6) + P(7) + P(8)
         = 0.0865 + 0.0231 + 0.0038 + 0.0004 + 0.0000
         ≈ 0.114
```

**In words:** by pure guessing, Laila would pass about 1 time in 9. Not impossible, but not a plan.

> 💭 **Pause and think:** "At least" and "at most" questions need you to add several probabilities. If there are many to add, use the **complement**: P(X ≥ 1) = 1 − P(X = 0). How would you find P(X ≤ 7) for Laila's test, quickly?

---

## Part 4: Mean and standard deviation

You could find E(X) for a binomial with Σ x P(x), but there's a beautiful shortcut:

> If X ~ B(n, p):
> ```
> E(X)   = n × p
> Var(X) = n × p × (1 − p)
> SD(X)  = √(n p (1 − p))
> ```

E(X) = np makes sense: 18 ewes, each with an 11% chance: you'd expect 11% of 18.

| Example | n | p | E(X) = np | SD = √(np(1 − p)) |
|---|---|---|---|---|
| False positives in 12 ewes | 12 | 0.05 | 0.6 | 0.75 |
| Baba's twins | 18 | 0.11 | 1.98 | 1.33 |
| Mamu's seeds | 10 | 0.8 | 8 | 1.26 |
| Laila guessing | 8 | 0.25 | 2 | 1.22 |

**In words for Baba:** "About 2 sets of twins, give or take about 1 or 2." He should buy feed for 2 or 3 sets, and keep a little money aside in case of 4.

---

## Summary (read twice)

- **Binomial** X ~ B(n, p): the number of successes in **n** independent tries, each with the **same** success probability **p**.
- **BINS:** Binary, Independent, Number fixed, Same p. Check all four.
- **P(X = r) = nCr × pʳ × (1 − p)ⁿ⁻ʳ**: (number of paths) × (probability of one path).
- **At least / at most:** add the probabilities, or use the complement.
- **E(X) = np. Var(X) = np(1 − p).**
- Twins in 18 ewes: most likely 2 (0.287); E(X) = 1.98, SD ≈ 1.33.

## Checklist: tick when done

- [ ] Built P(exactly 1 twin set in 3 ewes) from the three paths.
- [ ] Can say the four BINS conditions, and give an example that breaks each one.
- [ ] Worked out the twelve-ewes probabilities with the formula.
- [ ] Checked two values in Baba's twins table myself.
- [ ] Found P(at least 8 seeds) and P(passing by guessing).
- [ ] Used np and np(1 − p) for all four examples.
- [ ] Did the revision questions.

## Skill tip

**Write n, p and r first.** Before any binomial calculation, write three lines: **n = ...**, **p = ...** (the probability of the thing you're **counting**), **r = ...** (or the list of r's you need). Half of all binomial mistakes are using the wrong p: the probability of failure instead of success. If you're counting seeds that **fail**, p is the probability of failing.

## Study tip

**Check with the total.** If you work out a whole binomial distribution, add all the probabilities: they must come to 1 (or 0.999 or 1.001 after rounding). And the most likely value should be close to np. Two quick checks that catch most slips.

---

## Revision questions

1. Which of these are binomial? For each one that isn't, say which BINS condition fails.
   (a) The number of 6s in 10 rolls of a dice.
   (b) The number of rolls until the first 6.
   (c) The number of girls when 3 students are picked from 5 boys and 5 girls, without replacement.
   (d) The number of rainy days in a week, if each day has P(rain) = 0.2 independently.
2. X ~ B(5, 0.5). Find P(X = 2) and P(X ≥ 4).
3. X ~ B(6, 0.2). Find P(X = 0), P(X ≥ 1), E(X) and SD(X).
4. The Flying Coach is late on 30% of days, independently. In a 5-day week, find P(exactly 2 late days) and P(no late days).
5. 20 seeds each grow with probability 0.9. Find the expected number that grow, the SD, and P(all 20 grow).
6. In the Week 8 midterm (B9), Mamu planted 4 seeds, each failing with probability 0.1. Show that the number that fail is binomial, and use the binomial formula to find P(at least one fails).
7. Imran scores 70% of his penalties. He takes 10. Find P(he scores exactly 7). What is the most likely number of goals? (Work out P(6), P(7) and P(8) to decide.)

## Homework

**Toss and compare.** Toss a coin 4 times and count the heads. Do this 32 times, and make a frequency table for 0, 1, 2, 3, 4 heads. B(4, 0.5) predicts the frequencies 32 × 1/16, 32 × 4/16, 32 × 6/16, 32 × 4/16, 32 × 1/16 = 2, 8, 12, 8, 2. How close did you get?

---

## Connections: how today links to everything else

- **Week 7:** nCr counts the paths; trees and independence.
- **Week 9:** the twelve ewes and their false positives.
- **Yesterday:** E(X) and Var(X): today's np and np(1 − p) are shortcuts for them.
- **Tomorrow:** the lab: twins in the flock, and `binomial.py`.
- **Week 12:** for large n, the binomial's bar chart looks like a smooth bell: the **normal distribution**.
- **Week 14:** hypothesis tests often ask: "Is this many successes surprising, if p is what we think?"

## End of Statistics, Chapter 47

That evening, Zarak took his notebook out to Baba, and showed him the table: 0, 1, 2, 3, 4, 5, with a probability under each.

Baba couldn't read the decimals. So Zarak drew it for him, the way Baba drew his accounts: a column of little sheep's heads for each number, as tall as its probability. One head for 0. Three for 1. Three for 2. Two for 3. One for 4. And for 5, a very small sheep's head, smudged.

Baba looked at it for a long time.

"So two," he said. "Or one. Or three. Not five."

"Not usually five. Five is about one spring in thirty."

Baba nodded. Then he took his pencil and, on the back of the calendar, drew one sack, and then, a little smaller, half of another sack next to it.

"Enough for three," he said. "And a little more. In case."

"In case of four," said Zarak.

"In case of God," said Baba, and put the calendar away.

---

## A word for you before you sleep

Today you met the binomial distribution: the number of successes in a fixed number of independent tries. You built its formula from a tree, learned the four conditions that make it work, and found its mean, np, in one line. You can now answer questions like Baba's, "how many twins next spring?", not with one number, but with a whole picture of what might happen. Tomorrow, the lab.

---

## Notes (hard words explained)

- **[N1] Binomial:** "bi" means two. A binomial random variable counts results that have two possible outcomes each time: success or failure.
