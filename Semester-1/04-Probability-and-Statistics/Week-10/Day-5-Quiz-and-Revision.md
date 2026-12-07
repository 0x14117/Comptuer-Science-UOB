# Statistics Week 10, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on random variables, expected value and the binomial. And the insurance man.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** the **Poisson distribution**[N1] (counts with no fixed number of tries, like wolves in a winter) and **continuous** random variables (measured, like weights), where probability becomes **area**.

## Our story: At most (Statistics, Chapter 50)

The quiz came back on Thursday: **23/24**.

Part C was about goats: Sana's family's goats, in fact, because Sir Javed had asked her for real numbers. Ten goats, each with a 40% chance of twins. Sana was so pleased to see her goats in a quiz that she forgot to be nervous, and got 24.

Zarak lost one mark, on C(c). *Find the probability that **at most** one goat has twins.*

He'd found P(X = 1) = 0.0403, and written it down, and moved on.

But "at most one" meant **one or fewer**. One, **or zero**. He'd forgotten P(X = 0) = 0.0060. The answer was 0.0464.

He looked at it for a long time. It was such a small number to lose a mark for. 0.006. Less than one percent. But it wasn't about the size of the number. It was about the word.

"At most," said Imran, looking over his shoulder. He'd got the same question right, for once, and was enjoying it. "At most means 'this many or fewer'. Including none. I wrote all of them: zero, one. I learned that from a cricket match." He grinned. "At most six balls. You can't bowl seven. But you can bowl none, if it rains."

That evening, Zarak opened his mistake diary.

*At most includes zero. At least includes the number itself. List every r before you add.*

Ten "one things" now. He read them from the first page, as Sir Javed said to every week. *Underline the key word* was the first. *At most includes zero* was the tenth. They were the same lesson, ten weeks apart.

> **Big question for you:** Zarak's first "one thing" (Week 1) and his tenth (Week 10) were really the same: read the key word carefully. Some lessons have to be learned again and again, in new forms, before they stick. What lesson have you had to learn more than once? Why didn't it stick the first time?

---

## Part 1: Revision (20 minutes)

### Week 10 in one page

| Day | The big ideas |
|---|---|
| 1 | **Random variable** X: a number decided by chance. **Probability distribution**: every value and its probability; all between 0 and 1, **adding to 1**. **Expected value** E(X) = μ = Σ x P(x): the **long-run average**; it doesn't have to be a possible value. **Fair game**: E(gain) = 0. **Var(X)** = Σ x² P(x) − μ²; SD = √Var. **E(aX + b) = aE(X) + b; SD(aX + b) = \|a\| SD(X)**. Dice: 3.5, SD 1.71. Lucky dice: −Rs 6.11. Lambs per ewe: 1.11. |
| 2 | **Binomial** X ~ B(n, p): successes in n tries. **BINS**: Binary, Independent, Number fixed, Same p. **P(X = r) = nCr pʳ (1 − p)ⁿ⁻ʳ** (paths × one path). **E(X) = np; Var(X) = np(1 − p).** At least / at most: add, or use the complement. Twins in 18 ewes: most likely 2; E = 1.98, SD 1.33. Guessing 8 questions: P(pass) ≈ 0.11. |
| 3 | Twins: old 1/11, new 2/18, combined 3/29 ≈ 0.10. Small samples wobble. 11 ewes, P(3 or more) ≈ 0.11: Baba's memory. Lucky dice man: E(profit) ≈ Rs 611 per 100 throws; loses about 1 Friday in 7. `binomial.py`: star chart and 1000 springs. |
| 4 | 20 problems. Insurance: negative expected value, but buys "sleep". Feed: 3 sacks, not 2: same expected cost, fewer donkey trips in the snow. |

### Quick self-test (out loud)

1. What is a random variable? Give two examples from the flock.
2. What two things must be true of a probability distribution?
3. How do you find E(X)? What does it mean?
4. What makes a game fair?
5. What's the shortcut formula for Var(X)?
6. What are the four BINS conditions? Give an example that breaks each one.
7. Write the binomial formula. What does nCr count?
8. What are the mean and variance of B(n, p)?

### Your mistake diary

Read it from the first page. Nine weeks, nine "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and ruler. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. A random variable is
   (a) a variable in a Python program  (b) a number whose value depends on chance  (c) any letter in a formula  (d) a probability
2. The probabilities in a probability distribution must add up to
   (a) 0  (b) 100  (c) 1  (d) the expected value
3. X takes the values 1, 2 and 3 with probabilities 0.5, 0.3 and 0.2. E(X) is
   (a) 1.7  (b) 2  (c) 6  (d) 0.6
4. A game is fair when the expected gain is
   (a) 0  (b) positive  (c) negative  (d) equal to the cost
5. Which of these is binomial?
   (a) the number of tosses until the first head  (b) the score on one dice  (c) the number of heads in 10 tosses  (d) a lamb's weight
6. X ~ B(10, 0.3). E(X) is
   (a) 0.3  (b) 3  (c) 7  (d) 2.1
7. X ~ B(10, 0.3). Var(X) is
   (a) 3  (b) 0.21  (c) 2.1  (d) 1.45
8. X ~ B(5, 0.2). P(X = 0) is about
   (a) 0  (b) 0.2  (c) 0.328  (d) 0.8

### Part B: Short answers (10 marks, 2 each)

1. X has this distribution. Find k, and then E(X).

   | x | 0 | 1 | 2 | 3 |
   |---|---|---|---|---|
   | P(X = x) | 0.2 | 0.4 | 0.3 | k |

2. For the X in B1, find Var(X) and SD(X).
3. A game: pay Rs 10, toss two coins. Two heads wins Rs 30 (so your gain is +20); anything else, you lose your Rs 10. Find the expected gain. What prize would make it fair?
4. X ~ B(8, 0.25). Find P(X = 2) and P(X = 0).
5. Mamu plants 15 seeds, each growing with probability 0.8, independently. Find the expected number that grow, the SD, and P(all 15 grow).

### Part C: Sana's goats (6 marks)

Sana's family has 10 goats that will give birth this spring. Each has a 40% chance of twins, independently. Let X = the number of goats with twins.

(a) Explain why X is binomial. Give n and p. (1 mark)
(b) Find P(X = 4). (1 mark)
(c) Find P(**at most** one goat has twins). (2 marks)
(d) Find E(X) and SD(X). (1 mark)
(e) This spring, only one goat had twins. Use (c) to say whether that's surprising. (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer without a sentence, where one is asked for, loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 10, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 11 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, with the columns x, P(x), x P(x) |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 10** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the tenth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 10 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 10 in the README, and put a stone in the jar.

## Skill tip

**Translate the words into r's.** Before adding binomial probabilities, write the r's out in full:

| Words | r's |
|---|---|
| exactly 3 | 3 |
| at most 3 | 0, 1, 2, 3 |
| fewer than 3 | 0, 1, 2 |
| at least 3 | 3, 4, ..., n (or 1 − P(0, 1, 2)) |
| more than 3 | 4, 5, ..., n (or 1 − P(0, 1, 2, 3)) |

"At most" and "at least" both **include** the number. "Fewer than" and "more than" don't.

## Study tip

**Read your diary as a list of habits.** Ten "one things" is not ten facts; it's a short list of habits that cover most of your mistakes: read the key word; frame first; does it make sense; which kind; ask why; red dice, blue dice; which way round; say what it means; the posterior is the new prior; at most includes zero. Before the final in Week 16, read the list every day.

---

## Connections: how today links to everything else

- **Week 3:** the mean of a frequency table: expected value is its long-run version.
- **Week 7:** nCr counts the paths in a binomial.
- **Week 11:** the Poisson distribution: counts with no fixed n. And continuous random variables.
- **Week 12:** the normal distribution: for large n, the binomial's chart becomes a smooth bell.
- **Week 14:** "Is 14 seeds out of 20 surprising?" becomes a proper hypothesis test.

## End of Statistics, Chapter 50

On Saturday, Zarak put the tenth stone in the Statistics jar.

That same morning, before the snow came, a man from Daggar brought three sacks of feed up the path on a donkey, and Baba paid him, and stacked them in the dry corner of the storeroom, under a sheet.

"Three," he said to Zarak, patting the top sack. "Enough for three sets. And a little hay, in case of four."

"In case of God," said Zarak.

Baba looked at him sharply, and then laughed, his short, surprised bark. "You're learning," he said.

That night, the first real snow fell: not the light dust of November, but the thick, quiet kind that fills the path in an hour. In the morning, Baba came in from the sheepfold, stamping his boots, and said, "Wolf tracks. By the stream."

Laila looked up. "How many wolves?"

"One. Maybe two." Baba sat down by the stove. "Some winters, I see no tracks at all. Some winters, five or six times. You can't say how many tries it gets, a wolf. It just comes, or it doesn't."

Zarak looked at him. *No fixed number of tries.* That wasn't binomial. There was no n.

He looked at the Week 11 page of the course plan, at the first word of the title, and smiled.

*Poisson.*

---

## A word for you

Ten weeks. You can now describe data, reason about chance, turn conditional probabilities round, and model "how many?" with random variables and the binomial distribution. You've used expected value to see through a gambling stall, to understand insurance, and to help a shepherd buy the right amount of feed. Next week: counts with no fixed number of tries, and the first step from counting to measuring.

---

## Notes (hard words explained)

- **[N1] Poisson:** a probability distribution for the number of times something happens in a fixed time or space, like wolves in a winter. Named after a French mathematician, Siméon Denis Poisson. Say it "PWAH-son".
