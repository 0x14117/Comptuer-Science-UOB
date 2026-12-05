# Statistics Week 7, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on conditional probability, trees and counting. And the vet's test.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** the **midterm**: revision of Weeks 1 to 7, a practice test, and the real test (50 marks).

## Our story: Which way round? (Statistics, Chapter 35)

The quiz came back on Thursday: **23/24**.

One mark lost, in Part C, question (d). The bus and the rain. "The bus is late. What's the probability that it rained?"

Zarak had looked at his tree, found the branch "rain, then late", and written: *P = 0.5.*

But 0.5 was P(late | rain): the chance of the bus being late **if** it rains. The question asked the other way round: P(rain | late), the chance it rained **if** the bus is late. That needed the whole tree: all the ways the bus could be late (rain and late, dry and late), and then the fraction of those that were rainy. 0.2 ÷ 0.32 = **0.625**.

He stared at it. P(A | B) is not P(B | A). He'd written it in his notes on Monday, in capital letters, and underlined it twice. He'd explained it to Laila. He'd **lived** it, with the vet's test, the night before last.

"It's the same mistake as Baba's," he said to Sana. "Baba heard 'the test catches 90% of sick sheep' and thought it meant '90% of positive sheep are sick'. I read 'late given rain' when it said 'rain given late'."

"Everybody does it," said Sana. "My father reads the newspaper and does it every morning. 'Most accidents happen near home, so home is dangerous.'" She grinned. "Of course most accidents happen near home. That's where most people are, most of the time."

Imran had got 21, and lost two marks on the same question. "I didn't even know there was a 'way round'," he said cheerfully. "I thought 'given' was just a fancy word for 'and'."

That evening, Zarak opened his mistake diary.

*Which way round? P(A | B) is not P(B | A). Say "of the ..." first.*

Seven "one things". He read them all. He noticed that the last two were about probability, and that they were both about the **same** kind of mistake: something that **looked** like the right answer, because it used the right numbers in the wrong order.

Next week, the midterm. And then, the week after, Bayes. Sir Javed had promised that Bayes would fix the "way round" problem for ever.

Zarak hoped so. In twelve days, the vet's results would come back.

> **Big question for you:** "Most accidents happen near home" doesn't mean home is dangerous. "Most people in hospital are old" doesn't mean being old puts you in hospital (well, partly). Can you think of a statement in the news, or something people say, that mixes up P(A | B) and P(B | A)? How would you explain the mistake to the person who said it, kindly?

---

## Part 1: Revision (20 minutes)

### Week 7 in one page

| Day | The big ideas |
|---|---|
| 1 | **Conditional probability** P(A \| B): "of the B's, what fraction are A?" Table: shrink to the B row/column. Formula: P(A and B) ÷ P(B). **P(A \| B) ≠ P(B \| A).** **Independent**: P(A \| B) = P(A) (not the same as mutually exclusive). **Multiplication rule**: P(A and B) = P(A) × P(B \| A); if independent, P(A) × P(B). **Trees**: multiply along, add across; branches add to 1. **Without replacement**: probabilities change. **At least one** = 1 − P(none). Frost: P(early snow \| early frost) = 0.6. |
| 2 | **Multiplication principle**: m × n. **n!** (0! = 1). **Permutations** (order matters) nPr = n! ÷ (n − r)!. **Combinations** (order doesn't) nCr = n! ÷ (r!(n − r)!). Swap test. **Pascal's triangle**. **Probability by counting**: 20C3 = 1140; P(3 rams) = 84/1140. |
| 3 | Frost both ways: P(snow \| frost) = 0.6, P(frost \| snow) = 0.75. Two lambs by tree **and** by counting. Twins in two ewes. Spotty and the bazaar. `counting.py`. |
| 4 | 20 problems. Identical letters: divide by their arrangements. **The vet's test**: P(sick \| positive) ≈ 0.27, not 0.9: the disease is rare. |

### Quick self-test (out loud)

1. What does P(A | B) mean? How do you find it from a two-way table?
2. Give an example where P(A | B) and P(B | A) are very different.
3. What does "independent" mean? How is it different from "mutually exclusive"?
4. What is the multiplication rule? When can you use the simpler version?
5. How do you find a path probability on a tree? How do you combine paths?
6. Why do the probabilities change on the second branch when you don't replace?
7. What's the quick way to find P(at least one)?
8. How do you decide between a permutation and a combination?

### Your mistake diary

Read it from the first page. Seven weeks, seven "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and ruler. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. P(A | B) means the probability of
   (a) A and B  (b) A, given that B has happened  (c) B, given that A has happened  (d) A or B
2. A and B are independent, with P(A) = 0.3 and P(B) = 0.5. P(A and B) is
   (a) 0.8  (b) 0.15  (c) 0.2  (d) 0.35
3. 5! is
   (a) 120  (b) 25  (c) 15  (d) 5
4. 6C2 is
   (a) 30  (b) 12  (c) 36  (d) 15
5. In which of these does the **order** matter?
   (a) choosing 3 lambs for the bazaar  (b) choosing a cricket team  (c) a lock code  (d) choosing a committee
6. Two coins are tossed. P(at least one head) is
   (a) 1/4  (b) 1/2  (c) 3/4  (d) 1
7. When you pick twice **without** replacement, the two picks are
   (a) independent  (b) not independent  (c) mutually exclusive  (d) impossible
8. Two dice are rolled. P(both show 6 | the first shows 6) is
   (a) 1/36  (b) 1/12  (c) 1/2  (d) 1/6

### Part B: Short answers (10 marks, 2 each)

1. 40 students: 15 live in the hostel, and 12 of them passed the exam. Of the 25 who live at home, 15 passed. Find P(passed | hostel) and P(hostel | passed).
2. A bag has 3 green and 2 yellow beads. Two are taken without replacement. Find P(both green) and P(one of each colour).
3. On any day in April, P(rain) = 0.25, independently. Find the probability of at least one rainy day in 3 days.
4. 8 students stand for the class committee. How many ways can 3 be chosen for the committee? How many ways can a president, secretary and treasurer be chosen?
5. P(A) = 0.6, P(B) = 0.5, and P(A and B) = 0.3. Find P(B | A). Are A and B independent? Show how you know.

### Part C: The bus and the rain (6 marks)

On a winter morning in Daggar, P(rain) = 0.4. If it rains, the Flying Coach is late with probability 0.5. If it's dry, the bus is late with probability 0.2.

(a) Draw a tree diagram: first rain or dry, then late or on time. Write the probability on every branch. (1 mark)
(b) Find P(rain and late). (1 mark)
(c) Find P(late). (2 marks)
(d) The bus is late. Find the probability that it rained, P(rain | late). (1 mark)
(e) Are "rain" and "late" independent? Explain. (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. A tree without probabilities on every branch loses 1 mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 7, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to the midterm with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the tree diagrams and conditional probabilities from Day 1 |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 7** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the seventh stone in the Statistics jar.
4. **Get ready for the midterm.** Make a list of the topics from Weeks 1 to 7 you feel least sure of. Bring it to Week 8, Day 1.

---

## Checklist: tick when done

- [ ] Read "Week 7 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 7 in the README, and put a stone in the jar.
- [ ] Made my list of weak topics for the midterm.

## Skill tip

**Underline the "given".** In any conditional probability question, find the word "given" (or "if", or "of those who"), and underline what comes after it. That's the B in P(A | B): the row or column you shrink to. Then read the question again, and make sure your answer has the B on the bottom of the fraction.

## Study tip

**Revise by teaching.** For the midterm, take each week's "one page" table and explain it, out loud, to someone at home (or to the wall). One week a day, Saturday to Thursday: seven weeks in seven days. You'll find the gaps fast, because you can't explain what you don't understand.

---

## Connections: how today links to everything else

- **Week 8:** the midterm, on Weeks 1 to 7.
- **Week 9:** Bayes' theorem: P(rain | late) from P(late | rain), and the vet's results.
- **Week 10:** random variables and the binomial distribution.
- **Everyday life:** every time someone says "most X are Y, so Y causes X", check which way round they mean.

## End of Statistics, Chapter 35

On Saturday, Zarak put the seventh stone in the Statistics jar, on top of the six stones and the two dice.

Baba was there. He'd come to watch every week since the probability started, though he still pretended he was just passing.

"Seven," said Baba. "Next week, the big test?"

"The midterm. Weeks one to seven."

Baba nodded. Then, after a moment, he said, quite casually, looking at the jar and not at Zarak: "And the vet's test. When does that come?"

"In about twelve days."

"Hmm." Baba picked up the jar, and looked at the stones, and put it down again. "Dr Nasreen said it was complicated."

"It is," said Zarak. "But I think I'm starting to understand it."

"Good." Baba turned to go, and stopped in the doorway. "When you understand it," he said, "explain it to me. Slowly. Like the frost." He hesitated. "I don't want to sell a good ewe because of a piece of paper."

"I won't let you," said Zarak.

Baba looked at him for a long moment, and nodded, once, and went out into the snow.

---

## A word for you

Seven weeks. You can describe data, and you can reason about chance: the addition rule, conditional probability, independence, tree diagrams, permutations and combinations. You've also met the most dangerous mistake in probability (confusing P(A | B) with P(B | A)), and you've started to see why it matters, for sheep and for people. Next week, the midterm: a chance to bring it all together. Then Bayes, and the vet's results.

---

## Notes (hard words explained)

- **Midterm:** a test in the middle of the course, on everything so far.
- **Hostel:** a building where students live while they study away from home.
