# Statistics Week 10, Day 1: Random Variables and Expected Value

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, two dice

---

## Yesterday, today, tomorrow

- **Last week:** Bayes' theorem. The vet's letter. Torn Ear came back to the flock.
- **Today:** a new kind of question: not "how likely is this?" but "**how many**?" or "**how much**?" **Random variables**[N1], **probability distributions**[N2], and the **expected value**: the long-run average of a game, a gamble or a flock.
- **Tomorrow:** the **binomial distribution**: how many successes in a fixed number of tries.

## Our story: The lucky dice (Statistics, Chapter 46)

On Friday, there was a man at the bazaar in Daggar with a folding table, a cloth with a picture of two dice on it, and a tin box of money.

"Lucky dice!" he called. "Twenty rupees a throw! Double six wins five hundred! Five hundred rupees for twenty!"

Imran stopped. Zarak, who was carrying a sack of flour for Bibi, stopped too, because Imran had his hand in his pocket.

"Five hundred for twenty," said Imran. "That's twenty-five times your money."

"Imran."

"Just once." He put a twenty-rupee note on the cloth, and threw. A three and a five. The man took the note, with a sympathetic face. Imran threw again. And again. A crowd had gathered. On the fifth throw, he got a six and a four, and the crowd groaned, and Imran laughed and said, "Nearly!" and walked away a hundred rupees lighter.

"I was close," he said, on the way to the bus. "Six and four. Next time."

Zarak put the flour sack down on a wall. "Imran. What's P(double six)?"

"One in thirty-six. Red dice, blue dice." Imran grinned. "I know. But the prize is twenty-five times. That's good, isn't it?"

"Twenty-five times. But the chance is one in **thirty-six**." Zarak found a pencil. "Think of thirty-six throws. You pay twenty each time: seven hundred and twenty rupees. You win, on average, once: five hundred. So for every thirty-six throws, you lose two hundred and twenty. That's about six rupees every throw."

Imran looked at the number. Then he looked back at the man with the folding table, who was taking another twenty rupees from a boy younger than Shahzeb.

"So it's not luck," he said slowly. "He doesn't need luck. He just needs **people**."

"He needs a lot of throws," said Zarak. "Every throw, on average, he makes six rupees. A hundred throws on a Friday, and he goes home with six hundred."

Imran was quiet all the way to the bus. Then he said, "That's what Sir Javed would call... what? The average of a game?"

"I think," said Zarak, "it's what we're doing on Monday."

> **Big question for you:** The man at the bazaar wins about six rupees a throw, on average, and he knows it. Every player thinks about the five hundred. Lotteries, prize schemes and betting apps all work the same way. Is it fair to run a game that you know players will lose, on average, if the players choose to play? What would make it fair, or unfair?

---

## Today's goals

By the end of today you can:

1. Explain what a **random variable** is, and write its **probability distribution** as a table.
2. Check that a distribution is valid (probabilities between 0 and 1, adding to 1).
3. Find the **expected value** E(X), and say what it means.
4. Find the **variance** and **standard deviation** of a random variable.
5. Decide whether a game is **fair**.

---

## Part 1: Random variables

Until now, an **event** was a set of outcomes: "a 6", "a double", "a rainy day". Often we want a **number** from each outcome instead: how many heads, how much money, how many lambs.

> A **random variable** is a number whose value depends on chance. We use a capital letter, like **X**. Its possible values are small letters, like **x**.

Examples:

- X = the number you roll on one dice. Possible values: 1, 2, 3, 4, 5, 6.
- X = the number of heads when you toss 2 coins. Possible values: 0, 1, 2.
- X = the number of lambs a ewe has this spring. Possible values: 1 or 2 (ignoring the rare triplets).
- X = the money you gain from one throw at the lucky dice: +480 or −20.

These are all **discrete** random variables (Week 1: counted, separate values). In Week 11, you'll meet **continuous** ones (measured, like a lamb's weight).

### The probability distribution

> A **probability distribution** lists every value x of X, and its probability P(X = x).

Two rules: every probability is **between 0 and 1**, and they **add up to 1** (something must happen).

### Worked example 1: one dice

| x | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| P(X = x) | 1/6 | 1/6 | 1/6 | 1/6 | 1/6 | 1/6 |

Check: 6 × 1/6 = 1 ✓.

### Worked example 2: heads in two coins

Sample space (red coin, blue coin): HH, HT, TH, TT, each 1/4.

| x (heads) | 0 | 1 | 2 |
|---|---|---|---|
| P(X = x) | 1/4 | 2/4 | 1/4 |

Check: 1/4 + 2/4 + 1/4 = 1 ✓. (HT and TH **both** give X = 1. Red coin, blue coin!)

> 💭 **Pause and think:** In Week 6, you found the distribution of the **sum** of two dice: P(2) = 1/36 up to P(7) = 6/36 and back down to P(12) = 1/36. That was a probability distribution, and the sum was a random variable. You've been using them for four weeks without the name.

---

## Part 2: Expected value

In Week 3, the mean of a frequency table was Σfx ÷ Σf. If you divide each frequency by the total, you get relative frequencies, and the mean is Σ x × (relative frequency).

A probability is a **long-run relative frequency** (Week 6). So:

> The **expected value** of X, written **E(X)** or **μ** (mu):
> ```
> E(X) = Σ x × P(X = x)
> ```
> Multiply each value by its probability, and add.

It's the **long-run average**: the mean of X if you repeated the experiment thousands of times.

### Worked example 3: one dice

```
E(X) = 1 × 1/6 + 2 × 1/6 + 3 × 1/6 + 4 × 1/6 + 5 × 1/6 + 6 × 1/6
     = 21/6 = 3.5
```

**In words:** if you roll a dice many times, the average of your rolls will be close to 3.5.

You can **never** roll a 3.5. The expected value doesn't have to be a possible value. It's like "the average family has 2.84 children" (Week 8 midterm): no family has 2.84 children, but it's a true and useful summary.

### Worked example 4: the lucky dice

Let X = Imran's **gain** (in rupees) from one throw. If he wins, he gets 500 back for his 20: a gain of **+480**. If he loses, a gain of **−20**.

| x (gain, Rs) | +480 | −20 |
|---|---|---|
| P(X = x) | 1/36 | 35/36 |

```
E(X) = 480 × 1/36 + (−20) × 35/36
     = 480/36 − 700/36
     = −220/36
     ≈ −6.11 rupees
```

**In words:** on average, a player **loses about Rs 6.11** on every throw. Over 100 throws, about Rs 611. That's the man's income.

### Fair games

> A game is **fair** if the expected gain is **0**: in the long run, nobody wins or loses.

### Worked example 5: what prize would be fair?

For the lucky dice to be fair, the expected **prize** must equal the cost: prize × 1/36 = 20, so the prize would have to be **Rs 720**. The man pays 500. The missing 220 rupees per 36 throws is his profit.

> 💭 **Pause and think:** Every lottery, every prize scheme and every betting game is set up so that E(gain) is negative for the player. That's not a secret; it's how the organiser pays for the stall, the prizes, and their own dinner. If you play, you're paying for entertainment, not investing. Is that how the players see it?

### Worked example 6: lambs per ewe

From the new flock book: P(twins) ≈ 0.11. Let X = the number of lambs a ewe has.

| x | 1 | 2 |
|---|---|---|
| P(X = x) | 0.89 | 0.11 |

```
E(X) = 1 × 0.89 + 2 × 0.11 = 0.89 + 0.22 = 1.11 lambs per ewe
```

For 18 ewes: 18 × 1.11 = **19.98**, about **20 lambs**. This spring, Baba's 18 ewes had exactly 20 lambs. ✓ Expected value is how a farmer plans: how much feed, how many pens, how much money at the bazaar.

---

## Part 3: Variance and standard deviation

The expected value is the **centre**. As in Week 4, we also want the **spread**.

> **Variance** of X:
> ```
> Var(X) = Σ (x − μ)² × P(X = x)
> ```
> **Shortcut** (easier):
> ```
> Var(X) = Σ x² × P(X = x)  −  μ²
> ```
> **Standard deviation:** SD(X) = σ = √Var(X).

Exactly like Week 4's shortcut σ² = Σx² ÷ n − x̄², with probabilities instead of ÷ n.

### Worked example 7: one dice

```
Σ x² P(x) = (1 + 4 + 9 + 16 + 25 + 36) × 1/6 = 91/6 ≈ 15.167
Var(X)    = 15.167 − 3.5² = 15.167 − 12.25 = 2.917   (exactly 35/12)
SD(X)     = √2.917 ≈ 1.71
```

**In words:** a dice roll is 3.5 on average, give or take about 1.7.

### Worked example 8: lambs per ewe

```
Σ x² P(x) = 1 × 0.89 + 4 × 0.11 = 0.89 + 0.44 = 1.33
Var(X)    = 1.33 − 1.11² = 1.33 − 1.2321 = 0.0979
SD(X)     = √0.0979 ≈ 0.31
```

### Shift and stretch (Week 4 again)

If Y = aX + b (multiply every value by a, then add b):

```
E(Y) = a × E(X) + b          SD(Y) = |a| × SD(X)
```

Adding b moves the centre but not the spread; multiplying by a stretches both. Example: Laila's game pays Rs 10 for every point on a dice. Y = 10X: E(Y) = 35 rupees, SD(Y) = 17.1 rupees.

---

## Summary (read twice)

- A **random variable** X is a number that depends on chance. **Discrete**: separate, countable values.
- A **probability distribution** lists every value and its probability. All between 0 and 1; they **add to 1**.
- **Expected value** E(X) = μ = Σ x P(x): the **long-run average**. It doesn't have to be a possible value.
- A game is **fair** if E(gain) = 0. Almost every real gambling game has E(gain) < 0 for the player.
- **Variance** Var(X) = Σ x² P(x) − μ². **SD** = √Var(X): the "give or take".
- **Shift and stretch:** E(aX + b) = aE(X) + b; SD(aX + b) = |a| SD(X).
- One dice: μ = 3.5, σ ≈ 1.71. Lucky dice: E(gain) ≈ −Rs 6.11. Lambs per ewe: 1.11.

## Checklist: tick when done

- [ ] Wrote the distributions for one dice and for heads in two coins, and checked they add to 1.
- [ ] Found E(X) for one dice, and explained why 3.5 is a sensible answer.
- [ ] Found the expected gain at the lucky dice, and the fair prize.
- [ ] Found the expected number of lambs for 18 ewes, and checked it against the flock book.
- [ ] Found the variance and SD of one dice with the shortcut.
- [ ] Did the revision questions.

## Skill tip

**Add a column.** For E(X) and Var(X), turn the distribution table on its side and add columns: x, P(x), **x P(x)**, **x² P(x)**. Add each column down. Σ x P(x) is μ; Σ x² P(x) − μ² is the variance. It's the same layout as the fx table in Week 3, and it stops you missing a value.

## Study tip

**Roll and check.** Roll a dice 30 times, and find the average of your rolls. Is it close to 3.5? Then put all your results together with someone else's: 60 rolls. Closer? This is the law of large numbers again, and it's what "expected" really means: not what happens next time, but what the average settles down to.

---

## Revision questions

1. X has this distribution:

   | x | 0 | 1 | 2 | 3 |
   |---|---|---|---|---|
   | P(X = x) | 0.1 | 0.3 | k | 0.2 |

   Find k. Then find E(X), Var(X) and SD(X).
2. Three coins are tossed. X = the number of heads. Write the distribution (list all 8 outcomes first), and find E(X).
3. A raffle[N3] sells 200 tickets at Rs 50 each. There is one prize of Rs 5000. Find the expected gain for someone who buys one ticket.
4. One of Bibi's hens lays 0 eggs a day with probability 0.2, 1 egg with probability 0.7, and 2 eggs with probability 0.1. Find the expected number of eggs a day from one hen. How many eggs a day should Bibi expect from 10 such hens?
5. X is the score on one dice. Y = 2X + 1. Find E(Y) and SD(Y).
6. Shahzeb says: "The expected value of a dice is 3.5. That's silly, you can't roll 3.5." Explain to him what 3.5 means.
7. A spinner shows 1, 2, 3 or 4, equally likely. You win 10 rupees times the number shown. It costs Rs 30 to play. Find the expected gain. Is the game fair?

## Homework

**Find a game.** Find a real game of chance near you: a raffle, a prize draw, a shop's "scratch and win", a game at a fair. Find out (or estimate) the cost, the prizes and the chances. Work out the expected gain for a player. Who wins in the long run?

---

## Connections: how today links to everything else

- **Week 3:** the mean of a frequency table: expected value is the same idea, with probabilities.
- **Week 4:** variance and SD; shift and stretch.
- **Week 6:** the distribution of the sum of two dice; long-run relative frequency.
- **Tomorrow:** the binomial distribution, a special random variable with its own formula for E(X).
- **Computer science:** the expected running time of an algorithm, the expected number of collisions in a hash table, and the reward in machine learning are all expected values.

## End of Statistics, Chapter 46

On Monday, Sir Javed wrote E(X) = Σ x P(x) on the board, and the lucky dice example underneath it, and Imran put his hand up before he'd finished.

"I lost a hundred rupees to that man on Friday."

The class laughed. Sir Javed didn't. "Then you've paid for the best lesson in this course," he said. "What's the expected gain?"

"Minus six rupees eleven paisa a throw," said Imran. "I lost a hundred in five throws. That's minus twenty each. Worse than expected."

"Unlucky," said Sir Javed.

"No, sir." Imran was grinning. "**Expected**. Expected to lose. Just not that much."

On Friday, the man with the folding table was at the bazaar again. Imran walked past him without slowing down. Then he stopped, came back, and stood at the edge of the crowd for a minute, watching, with his arms folded, counting throws under his breath.

"Twenty-three throws," he said, when he caught up with Zarak at the bus. "One double six. He took four hundred and sixty. Paid out five hundred." He frowned. "He **lost** forty rupees."

"Twenty-three throws is a small sample," said Zarak.

"I know." Imran looked back. "But I wanted to see him lose. Just once."

---

## A word for you before you sleep

Today you met the random variable: a number decided by chance. You learned to write its distribution, and to find its expected value: what it averages out to in the long run. That one idea explains why the man at the bazaar always goes home richer, why farmers can plan for lambs they haven't seen yet, and why "you could win" is the most expensive sentence in the world. Tomorrow: the binomial distribution.

---

## Notes (hard words explained)

- **[N1] Random variable:** a number whose value is decided by chance, like the score on a dice.
- **[N2] Probability distribution:** a list of all the possible values of a random variable, with the probability of each.
- **[N3] Raffle:** a game where people buy numbered tickets, and one or more tickets are drawn at random to win prizes.
