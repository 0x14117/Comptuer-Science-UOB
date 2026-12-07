# Statistics Week 8, Day 2: Midterm Revision, Part 2 (Weeks 5 to 7)

**Type:** Revision
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, your mistake diary, your weak spots list from yesterday, a calculator, one clean sheet of paper (for your method card)

---

## Yesterday, today, tomorrow

- **Yesterday:** revised Weeks 1 to 4: data, sampling, charts, averages and spread.
- **Today:** revise Weeks 5 to 7: outliers, z-scores, probability, conditional probability, trees and counting. Then make your **method card**[N1]: one page that says which method to use for which kind of question.
- **Tomorrow:** a full practice midterm.

## Our story: Three questions (Statistics, Chapter 37)

On Tuesday, Sir Javed didn't teach anything new. He wrote three questions on the board, and drew a box around them.

```
Before ANY probability question, ask:

1. WHAT ARE THE OUTCOMES?    Are they equally likely?
                             (Red dice, blue dice.)
2. AND, OR, or AT LEAST ONE?  Multiply, add (minus the
                             overlap), or 1 − P(none).
3. IS THERE A "GIVEN"?        Then shrink. Which way round?
```

"Twenty years ago," he said, "in the census office, our chief had a sign over his desk. It said: *The question is never hard. Not reading it is hard.*" He tapped the box. "Three questions. Ask them every time, before you write a single number, and most of the hard questions become easy."

Imran put up his hand. "What if there isn't a 'given'?"

"Then you've answered question 3," said Sir Javed. "Good. Move on."

That evening, Laila found Zarak at the kitchen table, writing his method card in very small handwriting. She took his Statistics notebook, opened it at Week 7, Day 1, and covered the answers with her hand.

"Baba's frost," she said. "There was an early frost. What's the chance of early snow?"

"Question 1: the outcomes are the 40 winters. Question 2: not 'and' or 'or'. Question 3: **given** an early frost. So I shrink to the frost row: 15 winters. 9 of them had early snow. **9 out of 15.** 0.6."

"Now the other way round. There was early snow. What's the chance there was an early frost?"

"Given early snow. Shrink to the snow column: 12 winters. 9 had frost. 9 out of 12. 0.75."

Laila looked at the notebook. "Right both times." She closed it. "You've got it."

"I had it on Monday last week, too," said Zarak. "And then the bus and the rain." He wrote one more line at the bottom of the card: *Say "of the ..." out loud. Then write.*

> **Big question for you:** Sir Javed's chief said "The question is never hard. Not reading it is hard." Think of a time you got something wrong, not because you didn't know how, but because you didn't read carefully: a question, a message, an instruction. Why is careful reading so hard, especially when we feel confident?

---

## How to revise

The same method as yesterday: **read** the summary aloud, **cover** it, answer the quick-fire questions **from memory**, **check** with [Answers.md](Answers.md) (section **Day 2**), add mistakes to your **weak spots** list, then do the warm-ups with full working and a sentence.

---

## Week 5 summary: Outliers, shape and z-scores

- **Fences:** lower fence = Q1 − 1.5 × IQR; upper fence = Q3 + 1.5 × IQR. Outside a fence = **outlier**.
- **Modified box plot:** whiskers go to the last values **inside** the fences; outliers are drawn as separate points.
- **What to do with an outlier:** check it. A mistake? Fix it (or remove it, and say so). Real? **Keep** it, use the median and IQR, mention it, and ask **why**. Not sure? Report both.
- **Shape** from a picture, a box plot, or mean vs median. Box plots can't show two humps.
- **SOCS:** describe any data with **S**hape, **O**utliers, **C**entre, **S**pread, in context.
- **z-score** z = (x − x̄) ÷ σ: how many SDs above (+) or below (−) the mean. No units. Use it to compare across different groups.
- |z| > 2: unusual. |z| > 3: very unusual. **Always say which group** the z-score is compared with.
- Back to a value: **x = x̄ + zσ**.
- **Percentile rank** = (number of values below ÷ n) × 100. 80% (a score) is not the 80th percentile (a position).

### Quick-fire

1. Q1 = 20 and Q3 = 30. Find the fences.
2. What are the steps for dealing with an outlier?
3. What does SOCS stand for?
4. Find z for x = 70, when x̄ = 60 and σ = 4. Is 70 unusual?
5. In a group with mean 50 and SD 6, what value has z = −1.5?
6. What's the difference between scoring 80% and being at the 80th percentile?

### Warm-up problems

**W9.** This spring's rams have mean weight 4.2 kg and SD 0.25 kg. The ewes have mean 3.6 kg and SD 0.3 kg.
(a) A ram weighs 4.5 kg, and an ewe weighs 4.1 kg. Find each z-score. Which lamb is more unusual **in its own group**?
(b) What does a ram with z = −1 weigh?

**W10.** The number of passengers on the morning Flying Coach on 11 days:
18, 21, 22, 24, 25, 25, 27, 28, 30, 31, 52
(a) Find the five-number summary and the fences. Is there an outlier?
(b) Find the mean. Compare it with the median.
(c) Which pair would you report: mean and SD, or median and IQR? Why?

---

## Week 6 summary: Probability

- **Experiment, outcome, sample space S, event.** An event is a **set** of outcomes.
- **Three ways to find a probability:** **reasoning** (equally likely outcomes: P(A) = number in A ÷ total), **data** (relative frequency), **judgement** (a careful guess).
- **0 ≤ P ≤ 1.** All the outcomes add to 1. **Complement:** P(not A) = 1 − P(A).
- **Law of large numbers:** the more trials, the closer the relative frequency gets to the true probability.
- **Two dice:** **36** equally likely outcomes (red dice, blue dice). P(sum 7) = 6/36.
- **A and B:** both (the overlap). **A or B:** at least one of them.
- **Addition rule:** P(A or B) = P(A) + P(B) − P(A and B).
- **Mutually exclusive:** can't both happen. Then P(A or B) = P(A) + P(B).
- **Expected number** = P × number of trials.

### Quick-fire

1. What's the difference between an outcome and an event? Give an example with one dice.
2. P(A) = 0.27. Find P(not A).
3. Two dice are rolled. Find P(the sum is 7).
4. P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.1. Find P(A or B).
5. What does "mutually exclusive" mean? Give an example with one dice.
6. What does the law of large numbers say?

### Warm-up problems

**W11.** 60 people at Chacha's shop chose a drink:

| | Tea | Lassi | Total |
|---|---|---|---|
| **Men** | 24 | 12 | 36 |
| **Women** | 10 | 14 | 24 |
| **Total** | 34 | 26 | 60 |

One person is chosen at random. Find (a) P(tea), (b) P(a woman and lassi), (c) P(a woman or lassi), using the addition rule. Check (c) by counting the cells.

**W12.** Two dice are rolled.
(a) Find P(the sum is 10 or more). List the outcomes.
(b) Find P(a double **or** a sum of 10 or more).

---

## Week 7 summary: Conditional probability, trees and counting

- **P(A | B)** = "**of the** B's, what fraction are A?" From a table: **shrink** to the B row or column. Formula: P(A and B) ÷ P(B).
- **P(A | B) ≠ P(B | A).** (Frost and snow. The bus and the rain. The vet's test.)
- **Independent:** P(A | B) = P(A). Knowing B doesn't change A. Test: P(A and B) = P(A) × P(B)?
- Independent is **not** the same as mutually exclusive.
- **Multiplication rule:** P(A and B) = P(A) × P(B | A). If independent: P(A) × P(B).
- **Trees:** a probability on **every** branch; each pair adds to 1. **Multiply along** a path; **add** different paths.
- **Without replacement:** the second branch probabilities **change**.
- **At least one** = 1 − P(none).
- **Multiplication principle:** m ways, then n ways: m × n.
- **n!** = n × (n − 1) × ... × 1. **0! = 1.**
- **Permutations** (order matters): nPr = n! ÷ (n − r)!. **Combinations** (order doesn't): nCr = n! ÷ (r!(n − r)!). **Swap test:** if swapping two chosen things makes a different result, order matters.
- **Identical things:** divide by the ways to arrange them (SHEEP: 5! ÷ 2! = 60).
- **Natural frequencies:** imagine 1000 cases, fill a table of **counts**, then shrink.

### Quick-fire

1. What does P(A | B) mean, in words starting "Of the ..."?
2. P(A) = 0.3, P(B) = 0.6 and P(A and B) = 0.18. Are A and B independent?
3. Explain why two mutually exclusive events (each with probability more than 0) can't be independent.
4. A dice is rolled twice. Find P(at least one 6).
5. What are 5! and 0!?
6. Find 8C3 and 8P3. Which one counts the ways to choose a committee of 3 from 8?

### Warm-up problems

**W13.** A bag has 5 red and 3 green beads. Two are taken **without** replacement.
(a) Draw a tree, with a probability on every branch.
(b) Find P(both green).
(c) Find P(both the same colour).

**W14.** (a) How many 4-digit codes can be made from the digits 0 to 9, if digits **can** repeat?
(b) How many, if digits **can't** repeat?
(c) How many ways can you choose 3 books from 10, to take on a journey?
(d) How many different arrangements are there of the letters of LAILA?

---

## Your method card (30 minutes)

Take one clean sheet of paper. On it, write **which method to use for which kind of question**. Not every formula: the **first move**. Use small, neat writing. Here's a start; finish it in your own words.

| When the question says ... | My first move |
|---|---|
| "What kind of variable?" | Can I average it? Counted or measured? |
| "What kind of sample?" | Some from each = stratified. All from some = cluster. |
| "Is it biased?" | Who was left out? Who chose to answer? How was it asked? |
| A list of numbers | **Sort**, write n, circle the middle. |
| A frequency table | Add a **fx** column. Divide by **Σf**. |
| Grouped data | **Midpoints.** Say "estimate". |
| "Spread" | Outliers or skew: IQR. Symmetric: SD. |
| "Is it an outlier?" | Fences: Q1 − 1.5 × IQR, Q3 + 1.5 × IQR. |
| "Which is more unusual?" | z-scores, each in its **own** group. |
| Any probability | Sir Javed's three questions. |
| Two dice | The 6 × 6 grid. |
| "Given", "if", "of those who" | **Shrink.** Say "of the ..." out loud. Which way round? |
| "At least one" | 1 − P(none). |
| Two things, one after another | A **tree**. Without replacement: change the second branches. |
| "How many ways?" | Does **order** matter? (Swap test.) nPr or nCr. |
| A rare disease and a test | **1000 cases**, a table of counts. |
| **Every** answer | A **sentence** saying what it means. |

At the bottom of the card, write your **seven "one things"** from your mistake diary.

> 💭 **Pause and think:** Seven weeks of statistics, on one page. Is that surprising? A good method card shows that statistics is not hundreds of separate facts, but a few ideas used again and again. Which "first move" on your card did you use most often in seven weeks?

---

## Checklist: tick when done

- [ ] Read each week's summary aloud.
- [ ] Answered all 18 quick-fire questions from memory, then checked them.
- [ ] Did the 6 warm-up problems with full working and a sentence, and checked them.
- [ ] Made my method card, with Sir Javed's three questions and my seven "one things".
- [ ] Redid yesterday's weak spots, and crossed off the ones I now get right.

## Skill tip

**Write the question in symbols first.** Before working out any probability, write what you're finding in symbols: P(rain | late), P(at least one 6), P(both green). It takes five seconds. Then look at it: is the "given" on the right side? Does "at least one" mean you need the complement? Half of all probability mistakes are mistakes in **this** line, not in the arithmetic.

## Study tip

**Make your own card. Don't copy someone else's.** Sana's method card might be beautiful, but writing your own is what puts the methods into **your** head. The card is useful in the exam room only in your memory: you can't take it in. So the making is the revising.

---

## Connections: how today links to everything else

- **Weeks 5 to 7:** today's whole page.
- **Weeks 1 to 4:** z-scores need the mean and SD (Week 4); probability from data is relative frequency (Week 2).
- **Calculus Week 8:** a method card there too. Keep them side by side.
- **Week 9:** Bayes' theorem: a formula for the "which way round" problem, and the vet's results.

## End of Statistics, Chapter 37

That evening, Zarak finished his method card at the kitchen table, while Bibi made rotis on the tawa[N2].

Shahzeb climbed onto the bench beside him and read it, very slowly, with his finger.

"Sort. Shrink. Swap test." He looked up. "Your card is all S's."

Zarak looked at it. Sort the numbers. Shrink to the row. Swap test for order. **S**ome from each, all from **s**ome. And at the very bottom, in capitals: **SAY WHAT IT MEANS.**

"Statistics," said Shahzeb, with satisfaction. "That's an S too."

"STATISTIKS," said Laila, from the stove. "With a K."

Shahzeb threw a piece of roti at her, and Bibi told them both to stop, and Zarak folded the card and put it in his pocket, with the stratified-cluster card, and the Calculus card. Three cards. Two exams. One Thursday.

---

## A word for you

Seven weeks are now revised. You've got a weak spots list, a method card, and Sir Javed's three questions. Tomorrow you'll sit a full practice paper, in exam conditions, with a timer. Treat it like the real thing: it's a rehearsal, and a rehearsal is where you're allowed to make mistakes. Then you'll make fewer on Thursday.

---

## Notes (hard words explained)

- **[N1] Method card:** a one-page summary of which method to use for each kind of question. Making it is a way of revising.
- **[N2] Tawa:** a flat, round iron pan for cooking rotis.
