# Statistics Week 9, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on Bayes: tables of counts, trees, Bayes tables, updating, spam, fire alarms, and the valley plan.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **random variables**, **expected value** and the **binomial distribution**: how many of twelve ewes, how many heads in ten tosses, how many seeds out of twenty.

## Our story: The second letter (Statistics, Chapter 45)

The second letter didn't come in the white pickup. It came on Monday, in Sir Javed's pocket.

He gave it to Zarak at the end of the lesson, an envelope with the Livestock Department stamp on it, and Dr Nasreen's handwriting on the front: *For Zarak's family, Daggar. By hand, please.*

"She telephoned the college," said Sir Javed. "She asked if I'd carry it. She said you'd know how to read it." He paused. "Read it at home. With your grandfather."

Zarak carried it all the way home on the bus without opening it, holding it flat against his notebook so it wouldn't bend. Imran, beside him, kept looking at it and then looking away.

Baba was at the wall. Zarak gave him the envelope, and Baba gave it back, because he couldn't read English, and Zarak opened it.

One line, in a table, among a lot of printed words.

*Sample 12: Torn Ear. Confirmatory test[N1]: NEGATIVE.*

Zarak didn't need his notebook. He'd done it a dozen times. A positive on the vet's test, then a negative on the Peshawar test: from 27% down to under 2%. Less than an ordinary sheep in Buner, before any test at all.

"Negative," he said. "She's healthy, Baba. Not for certain. But about **ninety-eight** in a hundred."

Baba didn't say anything. He reached into his waistcoat pocket and took out the stones he'd carried since Tuesday: the two pale ones, the chip, and the dark one. He looked at them for a moment. Then he walked to the corner of the yard and moved the hurdle aside.

Torn Ear walked out, without hurrying, and went straight to the others, as if she'd only been gone a minute.

"Ninety-eight," said Baba. "That's enough for an old shepherd." He held out the dark stone to Zarak. "For your jar. The ninth one."

"It's the sick stone," said Zarak.

"It's the stone that **wasn't** her," said Baba.

On Thursday, the Week 9 quiz came back: **24/24**. Part C was an eye test at Laila's school, and Zarak shrank to the right column without even thinking about it.

> **Big question for you:** Baba's second big question was: "When the vet's test says a sheep is sick, should I believe it?" The answer turned out to be: "Not yet. It depends how rare the disease is. Test again, with a different test." Many real decisions are made after one test, one rumour, one piece of evidence. What decision in your life, or in your community, would be better if people waited for a **second**, independent piece of evidence?

---

## Part 1: Revision (20 minutes)

### Week 9 in one page

| Day | The big ideas |
|---|---|
| 1 | **Bayes' theorem**: P(A \| B) = P(B \| A) × P(A) ÷ P(B): **the path you want, divided by all the paths that end where you are**. **Law of total probability**: P(B) = P(B \| A)P(A) + P(B \| not A)P(not A). **Prior** + evidence → **posterior**. **Sensitivity** P(pos \| sick), **specificity** P(neg \| healthy), **false positive**, **false negative**, **base rate**. **Base rate neglect.** The vet's test: P(sick \| positive) ≈ 0.27; P(sick \| negative) ≈ 0.002. Same test at 20%: 0.82. |
| 2 | **Bayes table**: prior, P(evidence \| cause), path, posterior = path ÷ total; posteriors add to 1. Evidence can reorder the causes. **Spam filter**: P(spam \| "prize") ≈ 0.91. **Updating**: posterior → next prior. Vet's test twice: 0.27 → 0.87 → 0.99. Positive then negative: 0.04. Second test should be **different** (independent mistakes). Different priors come together with more evidence. |
| 3 | Torn Ear: 0.269 (Buner prior), 0.154 (1%), 0.667 (10%). Peshawar test: positive → 0.972, negative → 0.018. Twelve healthy ewes: P(at least one false positive) ≈ 0.46. `bayes.py`: `update()`, parallel lists, 10 000 simulated sheep. |
| 4 | 20 problems. Fire alarm: P(fire \| alarm) ≈ 0.05, but leave anyway. "99% accurate" test, 1 in 1000: P ≈ 0.09. The valley plan: screen everyone, confirm the positives. |

### Quick self-test (out loud)

1. Write Bayes' theorem. What is the top? What is the bottom?
2. What is the law of total probability? Why do we need it?
3. What do "prior" and "posterior" mean?
4. What are sensitivity and specificity? What's a false positive?
5. Why can a good test give more false positives than true positives?
6. How do you make a Bayes table? What must the posteriors add up to?
7. What does "updating" mean? What becomes the new prior?
8. Why should a second test be a **different** kind of test?

### Your mistake diary

Read it from the first page. Eight weeks, eight "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and ruler. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. In Bayes' theorem, P(A), the probability before the evidence, is called the
   (a) posterior  (b) prior  (c) sensitivity  (d) evidence
2. P(A) = 0.5, P(B | A) = 0.6 and P(B) = 0.4. P(A | B) is
   (a) 0.75  (b) 0.3  (c) 0.48  (d) 0.6
3. The **sensitivity** of a test is
   (a) P(sick | positive)  (b) P(positive | sick)  (c) P(negative | healthy)  (d) P(healthy | negative)
4. A **false positive** is a result that is
   (a) negative, but the person is sick  (b) positive, and the person is sick  (c) positive, but the person is healthy  (d) negative, and the person is healthy
5. The same test is used on a rarer disease. A positive result is now
   (a) more likely to be right  (b) less likely to be right  (c) just as likely to be right  (d) always right
6. P(B) = P(B | A) × P(A) + P(B | not A) × P(not A) is called
   (a) the addition rule  (b) the complement rule  (c) the law of total probability  (d) the law of large numbers
7. P(A) = 0.2, P(B | A) = 0.5 and P(B | not A) = 0.25. P(B) is
   (a) 0.3  (b) 0.75  (c) 0.1  (d) 0.35
8. When you update after a second test, you use as your prior
   (a) the original base rate  (b) the sensitivity  (c) the posterior from the first test  (d) 0.5

### Part B: Short answers (10 marks, 2 each)

1. P(A) = 0.3, P(B | A) = 0.6 and P(B | not A) = 0.2. Find P(B) and P(A | B).
2. 500 people are tested. 10% have a condition. The test is positive for 80% of those with the condition, and for 10% of those without it. Make a table of counts, and find P(condition | positive).
3. A shop gets 60% of its torches from supplier M and 40% from supplier N. 2% of M's torches are broken, and 5% of N's. A torch is broken. Find the probability it came from N.
4. 30% of emails are spam. The word "winner" is in 40% of spam emails and in 1% of real emails. Find P(spam | "winner").
5. Explain, in two or three sentences, why a positive result on a good test for a **rare** disease is often wrong.

### Part C: The eye test (6 marks)

At Laila's school, 4% of children need glasses. A quick eye chart test says "needs glasses" for 95% of children who really need them, and for 10% of children who don't.

(a) Draw a tree diagram: first "needs glasses" or not, then the test result. Write the probability on every branch. (1 mark)
(b) Find P(the test says "needs glasses"). (1 mark)
(c) The test says a child needs glasses. Find the probability that the child really does. (2 marks)
(d) A child is tested twice (independently), and both times the test says "needs glasses". Find the probability that the child really needs glasses. (1 mark)
(e) Is the quick test useful? Explain in one sentence how the school should use it. (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. A tree without probabilities on every branch loses 1 mark. An answer without a sentence, where one is asked for, loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 9, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 10 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Day 1 with tables of counts, then the formula |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 9** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the ninth stone in the Statistics jar.
4. **Baba's second big question is answered.** On a fresh page, write it as a heading, and under it, in your own words, explain the answer in five sentences, using stones, sheep, or anything else you can count. No formulas.

---

## Checklist: tick when done

- [ ] Read "Week 9 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 9 in the README, and put a stone in the jar.
- [ ] Wrote the answer to Baba's second big question, in five sentences.

## Skill tip

**Ask "how common was it before?"** Every time you see a test result, a piece of evidence, or a surprising claim, ask one question first: how common was this **before** the evidence? A rare thing needs strong evidence. A common thing needs only a little. That single question is most of Bayes, without any formula.

## Study tip

**Teach Bayes with counting.** This weekend, explain the vet's test to someone at home with 50 stones, or 50 grains of rice, or 50 matchsticks: 1 different one for "sick", 49 for "healthy". If they understand why the test's "sick" pile is mostly healthy, you've taught them the most important idea of the week, and you'll never forget it yourself.

---

## Connections: how today links to everything else

- **Week 7:** conditional probability and trees: Bayes is built on them.
- **Week 10:** random variables and the binomial distribution: how many of twelve ewes test positive, done properly.
- **Week 14:** hypothesis tests: "how surprising is this evidence, if nothing is going on?" A cousin of Bayes.
- **Computer science:** spam filters, medical AI, recommendation systems and machine learning all use Bayes' theorem.
- **Everyday life:** before believing any single test, rumour or report, ask how common the thing was before.

## End of Statistics, Chapter 45

On Saturday, Zarak put the ninth stone in the Statistics jar. It was the dark one.

Shahzeb watched it go in, and then frowned. "That's Baba's stone. The sick one."

"Baba gave it to me. He says it's the stone that wasn't her."

Shahzeb thought about this for a long time, with his chin on the shelf, looking at the dark stone among the pale ones and the two dice and the scratched stone that said SAY WAT IT MEENS.

"So it's a not-sick stone," he said at last.

"It's a 'probably not' stone," said Zarak. "Ninety-eight in a hundred."

Shahzeb accepted this. Then he went out to the yard, where Torn Ear was standing by the trough[N2] with the others, and checked, very carefully, that she was still there. She was.

That evening, Baba counted the flock in. Forty-six stones from his left pocket to his right, one for each sheep through the gate, and no hurdle in the corner.

When he'd finished, he came and sat on the wall beside Zarak.

"The first question," he said. "Are my lambs bigger. When do I get the answer to that one?"

Zarak counted on his fingers. "Week fourteen. Five more weeks."

"Hmph," said Baba. "The vet's question took two weeks." He looked out at the flock, settling in the dusk. "But that one was only about one ewe." He was quiet for a moment. "Forty years of lambs is a bigger question."

"Much bigger," said Zarak.

"Then take your five weeks," said Baba, and stood up, and went in to his tea.

---

## A word for you

Nine weeks. You've learned the theorem that turns probabilities round, and with it, you answered a real question: should Baba believe the vet's test? Not after one positive, for a rare disease. Test again, with a different test. That answer may one day help you, or someone you love, in front of a doctor. Next week, a new kind of question: not "how likely is this one thing?", but "how many?": how many heads, how many sick ewes, how many seeds. Random variables, and the binomial distribution.

---

## Notes (hard words explained)

- **[N1] Confirmatory test:** a second, more careful test used to check (confirm) a first positive result.
- **[N2] Trough:** a long, open container that animals drink or eat from.
