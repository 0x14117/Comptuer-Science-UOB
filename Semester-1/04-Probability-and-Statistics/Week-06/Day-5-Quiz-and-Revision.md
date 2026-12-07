# Statistics Week 6, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on probability.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **two events in a row**: tree diagrams, the multiplication rule, **independence**, **conditional probability** ("the chance of A, **given** B"), and counting with permutations and combinations.

## Our story: The red dice and the blue dice (Statistics, Chapter 30)

The quiz came back on Thursday: **23/24**.

One mark lost, in Part B, question 3. Two coins. "List the sample space, and find P(at least one head)."

Zarak had written: *S = {two heads, one head and one tail, two tails}. P(at least one head) = 2/3.*

He stared at it in red ink. It was **Shahzeb's mistake**. The very mistake from Laila's game: counting the **results** (two heads, one of each, two tails) instead of the **equally likely outcomes** (HH, HT, TH, TT). "One head and one tail" happens two ways, HT and TH, so it's twice as likely as the others. The right answer was 3/4.

He'd explained this to Shahzeb himself, on the kitchen floor, with a grid of 36 squares. And then, with the clock running, he'd done exactly what Shahzeb did.

"It's because it **looks** right," he said to Sana. "Three results. It looks like three equal pieces."

"That's why Sir Javed always says 'red coin, blue coin'," said Sana. "If you imagine they're different colours, you can't forget that HT and TH are different."

Imran had got 22, and was proud of the fact that he'd **not** made that mistake. "Because I always draw the table," he said. "Even for coins. Even when it's babyish."

That evening, Zarak wrote in his mistake diary:

*Red dice, blue dice. List the outcomes so that each one is equally likely.*

Six "one things". He noticed that this was the first one that was really about probability, and not about reading or checking. A new part of the course, a new kind of mistake.

> **Big question for you:** Zarak knew the right method, explained it to his brother, and still made the mistake under pressure, because the wrong answer **looked** right. Our brains are very good at seeing patterns, and sometimes they see patterns that aren't there. Can you think of a time when something "looked obviously true" but was wrong? How do you protect yourself against your own brain's shortcuts?

---

## Part 1: Revision (20 minutes)

### Week 6 in one page

| Day | The big ideas |
|---|---|
| 1 | **Experiment**, **outcome**, **sample space S**, **event**. **Reasoning**: equally likely outcomes, P(A) = number in A ÷ total. **0 ≤ P ≤ 1.** **Complement**: P(not A) = 1 − P(A). **Data**: P ≈ relative frequency; more trials, better estimate (**law of large numbers**). **Judgement**: subjective probability. Baba's early snow: 12/40 = 0.3. |
| 2 | **Two dice**: 36 equally likely outcomes; P(7) = 6/36, P(12) = 1/36. **Venn diagrams.** **A and B**: both (overlap). **A or B**: at least one. **Addition rule**: P(A or B) = P(A) + P(B) − P(A and B). **Mutually exclusive**: can't both happen; then just add. All outcomes add to 1. **Two-way tables**. |
| 3 | Shahzeb's cup by hand (with replacement). The flock by sex and colour. P(heavy): old 1/12, new 10/20. `dice_sim.py`: 36 000 rolls, the law of large numbers. |
| 4 | 20 problems. **Expected number** = P × number of trials. "30% chance of rain" means it rains on about 3 in 10 such days. |

### Quick self-test (out loud)

1. What's the difference between an outcome and an event? Give an example.
2. When can you use P(A) = favourable ÷ total? When can't you?
3. What is the complement rule? Give an example where it saves work.
4. What does the law of large numbers say?
5. Why are there 36 outcomes for two dice, and not 11?
6. What does "A or B" mean in probability? What's the addition rule?
7. What does "mutually exclusive" mean? Give two events that are, and two that aren't.
8. How do you find P(A and B) and P(A or B) from a two-way table?

### Your mistake diary

Read it from the first page. Six weeks, six "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and ruler. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. A fair dice is rolled. P(an odd number) is
   (a) 1/6  (b) 1/2  (c) 1/3  (d) 2/3
2. P(A) = 0.35. P(not A) is
   (a) 0.65  (b) 0.35  (c) 1.35  (d) 0
3. Two dice are rolled. P(sum = 2) is
   (a) 2/36  (b) 1/12  (c) 1/6  (d) 1/36
4. Which two events are mutually exclusive?
   (a) a lamb is a ram; a lamb is white  (b) one dice shows 1; the same dice shows 6  (c) it rains; it's windy  (d) a student is a boy; a student plays cricket
5. Shahzeb's cup has 20 slips, 9 of them rams. P(picking a ram) is
   (a) 9  (b) 0.09  (c) 0.45  (d) 0.55
6. P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2. P(A or B) is
   (a) 0.9  (b) 0.7  (c) 0.2  (d) 1.1
7. A fair coin is tossed 1000 times. The relative frequency of heads will probably be close to
   (a) 0.1  (b) 1  (c) 0  (d) 0.5
8. Which **cannot** be a probability?
   (a) 0  (b) 1  (c) 1.5  (d) 0.01

### Part B: Short answers (10 marks, 2 each)

1. A bag has 3 red, 7 blue and 5 white beads. One is taken at random. Find P(blue) and P(not white).
2. It rained on 12 of the last 40 days. Estimate P(rain) on a day like these. About how many rainy days would you expect in the next 30?
3. Two coins are tossed. List the sample space, and find P(at least one head).
4. In a class of 30, 16 are in the maths club, 10 in the science club, and 4 in both. A student is picked at random. Find P(maths or science) and P(neither).
5. Two dice are rolled. Find P(sum = 6 or sum = 8). Explain why you can just add.

### Part C: Laila's survey (6 marks)

In Week 1, Laila asked 25 children at her school whether they walk more than 30 minutes to school. Here are her results, by girls and boys:

| | More than 30 min | 30 min or less | Total |
|---|---|---|---|
| **Girls** | 7 | | 14 |
| **Boys** | | 7 | |
| **Total** | 11 | | 25 |

(a) Copy and complete the table. (1 mark)
(b) One of the 25 children is picked at random. Find P(girl) and P(walks more than 30 min). (1 mark)
(c) Find P(girl and walks more than 30 min). (1 mark)
(d) Find P(girl or walks more than 30 min), using the addition rule. Check your answer by counting. (2 marks)
(e) Laila's school has 300 children. If her 25 are a fair sample, about how many children at the school walk more than 30 minutes? (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. A probability bigger than 1 or less than 0 gets 0 for that part, however good the working.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 6, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 7 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, writing every sample space in full |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 6** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the sixth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 6 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 6 in the README, and put a stone in the jar.

## Skill tip

**Colour the coins.** Whenever two (or more) coins, dice or children are involved, give them names or colours in your head: red dice and blue dice, first child and second child. Then HT and TH, or (2, 5) and (5, 2), are obviously different outcomes. It's the simplest way to make sure your outcomes are equally likely.

## Study tip

**Midterm in two weeks.** Week 8 is the midterm, covering Weeks 1 to 7. This weekend, spend 20 minutes reading all six "Week in one page" tables, from Week 1 to Week 6. Mark any line you can't explain. Those lines are your revision list.

---

## Connections: how today links to everything else

- **Week 7:** two events in a row, tree diagrams, independence and conditional probability.
- **Week 8:** the midterm, Weeks 1 to 7.
- **Week 9:** Bayes' theorem: the vet's test, and Baba's second big question.
- **Week 10:** probability distributions: the table of dice sums is your first one.

## End of Statistics, Chapter 30

On Saturday, Zarak put the sixth stone in the Statistics jar.

Shahzeb, who had been waiting, held out his hand. In it were two dice: one red, one blue, borrowed from Laila's game.

"For the jar," he said.

"Dice aren't stones," said Zarak.

"They're probability stones," said Shahzeb, with the patience of a seven-year-old explaining something obvious to a grown-up. "Red dice, blue dice. So you don't forget."

Zarak looked at him. "Did you read my mistake diary?"

Shahzeb looked at the ceiling, at the floor, and at the jar, and said nothing at all, which was an answer.

Zarak laughed. He took the two dice, and dropped them into the jar, on top of the six stones. They rattled down and landed, the red one showing a 3 and the blue one a 4.

"Seven," said Shahzeb, satisfied. "The most likely one."

---

## A word for you

Six weeks of statistics, and the first week of probability. You can now find a probability by reasoning, from data, or by judgement; combine events with "and" and "or"; use the addition rule and the complement; and read probabilities from tables and Venn diagrams. Next week, things happen **one after another**: two lambs, two tests, two days of rain. And you'll meet the most important idea in probability: what changes when you **know** something.

---

## Notes (hard words explained)

- **Shortcut (of the brain):** a quick way of thinking that is usually right but sometimes wrong.
- **Revision list:** a list of the things you need to study again.
