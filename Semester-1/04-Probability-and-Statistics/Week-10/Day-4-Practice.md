# Statistics Week 10, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny (optional: `binomial.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: twins in the two flock books, next spring's chart, Baba's memory, the lucky dice man's Friday, and `binomial.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: The insurance man (Statistics, Chapter 49)

On Friday, a young man in a clean shirt and dusty shoes came up the path with a folder under his arm. He was from a bank in Mingora, and he was selling insurance[N1] for animals.

"Fifteen hundred rupees a year, for one ewe," he said, sitting on the bench with a cup of Bibi's tea. "If she dies of illness or in an accident, the bank pays you thirty thousand."

When he'd gone down the path again, Baba called Zarak over.

"Is this the lucky dice?" he said. "The man with the folding table?"

Zarak thought about it. He knew the number Dr Nasreen used: in a normal year, about 3 ewes in 100 died, from illness or falls or wolves.

"Expected payout: 30 000 times 0.03. Nine hundred rupees." He wrote it down. "You pay fifteen hundred. So on average, the bank gains six hundred rupees per ewe, every year." He looked up. "Yes. It's like the lucky dice. On average, you lose."

"So I shouldn't buy it."

Zarak opened his mouth to say "no", and stopped.

He was thinking about Torn Ear. About the week when she might have had to go. Thirty thousand rupees was the price of a good ewe. In a year when two or three ewes died, Baba would have to sell lambs he wanted to keep, or borrow money, or go without.

"It's not exactly like the lucky dice," he said slowly. "At the lucky dice, you pay a little, to maybe win a lot. That's for fun. With insurance, you pay a little, every year, so that you never **lose** a lot in one bad year." He frowned. "The expected value is the same kind of number. Negative. But what you're buying is different."

"What am I buying?"

"Sleep," said Bibi, from the doorway. "You're buying sleep."

Baba didn't buy insurance for all his ewes. But he bought it for two: the two that, if he lost them, would hurt the flock most.

That afternoon, Zarak did the twenty problems, and got 19½. He lost half a mark on A5: the larger of two dice. He'd counted (3, 3) twice, as if it were two outcomes. *Red dice, blue dice*, he wrote in the margin. *But a double is only one square on the grid.*

> **Big question for you:** Gambling and insurance both have a negative expected value for the customer. People call one foolish and the other wise. What's the real difference? When is it sensible to accept a small, certain loss to avoid a large, uncertain one? Can you think of other things people pay for, that work like insurance?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. For a distribution: check the probabilities **add to 1**.
3. For E(X) and Var(X): make columns **x, P(x), x P(x), x² P(x)**.
4. For a binomial: write **n**, **p** and **r** first, and check **BINS**.
5. "At least" or "at most": think about the **complement**.
6. Finish every answer with a sentence in words.
7. Stuck for 10 minutes? Open [Hints.md](Hints.md), read only that hint, try again.
8. When finished, mark your work with [Answers.md](Answers.md).

---

## Section A: Random variables and expected value

**A1 🟢** (a) Is this a valid probability distribution? Explain.

| x | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| P(X = x) | 0.2 | 0.3 | 0.4 | 0.2 |

(b) Find k so that this one is valid:

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X = x) | 0.1 | 0.25 | k | 0.35 |

**A2 🟢** X is the number of chapattis[N2] Shahzeb eats at breakfast:

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X = x) | 0.3 | 0.4 | 0.2 | 0.1 |

Find E(X). Write a sentence about what it means.

**A3 🟡** For the same X as A2, find Var(X) and SD(X).

**A4 🟡** A game at a school fair: roll a dice. A 6 wins Rs 60; a 5 wins Rs 20; anything else wins nothing. It costs Rs 15 to play.
(a) Find the expected **winnings** and the expected **gain**.
(b) What should it cost, to be a fair game?

**A5 🟠** Two dice are rolled. X = the **larger** of the two numbers (if they're the same, X is that number).
(a) Use the 6 × 6 grid to find the distribution of X. (Hint: how many squares have larger number 1? 2? ...)
(b) Find E(X).

---

## Section B: The binomial distribution

**B6 🟢** Which of these are binomial? For each one, give n and p, or say which BINS condition fails.
(a) The number of heads in 20 tosses of a coin.
(b) The number of cards you draw from a pack until you get an ace.
(c) The number of 4s in 12 rolls of a dice.
(d) The number of rams when 4 lambs are chosen **without** replacement from Baba's 20 lambs (9 rams).

**B7 🟢** X ~ B(4, 0.5). Write the full distribution as a table, using the formula, and find E(X).

**B8 🟡** A dice is rolled 6 times. Find P(exactly two 6s), P(no 6s) and P(at least one 6).

**B9 🟡** 60% of the students at the college walk there. 8 students are chosen at random. Find P(exactly 5 walk) and P(at least 7 walk).

**B10 🟠** Imran guesses every answer on a 10-question multiple-choice test, each with 4 options. Find E(X) and SD(X) for the number he gets right. Then find P(he gets 5 or more right). (Add P(5) up to P(10), or think about which terms are tiny.)

---

## Section C: Mean, spread, and using the binomial

**C11 🟢** X ~ B(50, 0.2). Find E(X) and SD(X).

**C12 🟡** A packet of maize seed says "85% will grow". Mamu plants 20 seeds.
(a) Find the expected number that grow, and the SD.
(b) Only 14 grow. P(X ≤ 14) ≈ 0.067. Is that surprising? What might it tell Mamu about the packet?

**C13 🟡** The Flying Coach is late on 30% of days, independently. Over 20 college days, find the expected number of late days and the SD. P(late on 11 or more days) ≈ 0.017. Write a sentence about what that would suggest, if it happened.

**C14 🟠** P(a ewe has twins) = 0.11. What is the **smallest** number of ewes Baba needs, so that P(at least one set of twins) is more than 0.9? (Hint: P(at least one) = 1 − 0.89ⁿ. Try different n.)

**C15 🔴** Twenty healthy people take a medical test with a 5% false positive rate, independently. Find P(at least two false positives). (Week 9 connection: why would a doctor want to know this?)

---

## Section D: In the world

**D16 🟢** A raffle sells 500 tickets at Rs 20 each. The prizes are one prize of Rs 3000 and two prizes of Rs 1000. Find the expected **winnings** and the expected **gain** for one ticket.

**D17 🟡** The insurance man. A ewe is insured for Rs 30 000 for a cost of Rs 1500 a year. P(the ewe dies in a year) = 0.03.
(a) Find the bank's expected payout per ewe, and its expected profit.
(b) Give one reason Baba might buy the insurance anyway.

**D18 🟡** Imran scores 80% of his penalties. He takes 5. Find P(he scores all 5) and P(he scores at least 4).

**D19 🟠** The lucky dice man changes his game: now **any double** wins Rs 100, and it still costs Rs 20.
(a) Find the expected gain for a player. Is the new game better or worse for the player than the old one (−Rs 6.11)?
(b) A player throws 30 times. Let X = the number of wins. Find E(X). P(X ≥ 5) ≈ 0.576. Explain why most players will feel lucky, even though they lose on average.

**D20 🔴** Baba's feed. Before the snow closes the road, Baba can buy extra feed for twins at **Rs 2500** a sack: one sack for each set of twins he plans for. If there are more sets of twins than sacks, he must buy the rest in spring, carried up by donkey, at **Rs 8000** a sack. Let X ~ B(18, 0.11).

| r | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| P(X = r) | 0.1227 | 0.2731 | 0.2869 | 0.1891 | 0.0877 | 0.0303 | 0.0081 | 0.0017 |

(Ignore 8 or more: the probability is tiny.)
(a) If Baba buys 2 sacks now, he's short by (r − 2) sacks whenever r > 2. Find the expected number of sacks he must buy in spring: Σ (r − 2) × P(r), for r = 3 to 7.
(b) Find his expected total cost if he buys 2 sacks now.
(c) If he buys 3 sacks now, the expected number short is about 0.18. Find his expected total cost.
(d) Which is better: 2 sacks or 3? Is the difference big? What else might Baba think about, besides expected cost?

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Random variables and expected value | A1 to A5 | /5 |
| B: The binomial distribution | B6 to B10 | /5 |
| C: Mean, spread, and using the binomial | C11 to C15 | /5 |
| D: In the world | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 Part 2 and Day 2 Parts 2 to 4, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one with the x, P(x), x P(x) columns.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every distribution checked: adds to 1.
- [ ] Every binomial: n, p and r written first, BINS checked.
- [ ] Every "at least" done with the complement where it saves work.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Gain = winnings − cost.** In money problems, decide first whether X is what you **win** (the prize) or what you **gain** (prize minus cost). The expected gain is the expected winnings minus the cost. Write "X = gain in rupees" at the top of your table, and use +480 and −20 (not 500 and 0) so the table and the question match.

## Study tip

**Check with the program.** `binomial.py` can check any binomial answer: change `n` and `p`, and read off the probabilities. Do each problem by hand first, then check B7, B8, B9, B10 and C12 with the program. If you disagree, look for a wrong p (success or failure?) or a missing nCr.

---

## Connections: how today links to everything else

- **Days 1 to 3:** random variables, expected value, the binomial, twins in the flock.
- **Week 7:** nCr, and the 6 × 6 grid (A5).
- **Week 9:** false positives (C15).
- **Week 11:** the Poisson distribution, for counts with no fixed n: the number of cars on the road in an hour, the number of wolves seen in a winter.
- **Everyday life:** every price for insurance, every lottery ticket, and every "buy now or later?" decision is an expected value problem.

## End of Statistics, Chapter 49

That evening, Zarak showed Baba D20. Two sacks now, or three.

"Two sacks: about 8990 rupees, on average. Three sacks: about 8950." Zarak shrugged. "Almost the same. Three is a tiny bit better."

Baba looked at the two numbers for a long time. Then he said: "And with three sacks, how often do I have to send the donkey down in the snow?"

Zarak checked the table. Four or more sets of twins: 0.0877 + 0.0303 + 0.0081 + 0.0017. About **13%**. "About one spring in eight."

"And with two sacks?"

Three or more: 0.1891 more. "About **32%**. One spring in three."

"Then three," said Baba at once. "The cost is the same. But the donkey, and the snow, and the boy who has to go with it..." He looked at Zarak. "The boy is you."

"Three," agreed Zarak.

---

## A word for you before you sleep

Twenty problems on random variables, expected value and the binomial: fair games and unfair ones, raffles and insurance, penalties and seeds, and a farmer's real decision about feed. You've seen that the expected value is a powerful guide, but not the only one: Bibi's "sleep" and Baba's "the boy who has to go with the donkey" are things a formula doesn't see. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **[N1] Insurance:** you pay a company a small amount regularly; if something bad happens (an animal dies, a house burns), the company pays you a large amount.
- **[N2] Chapatti:** a thin, flat, round bread, cooked on a tawa.
