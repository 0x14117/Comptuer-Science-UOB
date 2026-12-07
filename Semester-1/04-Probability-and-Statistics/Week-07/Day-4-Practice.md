# Statistics Week 7, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny (optional: `counting.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: Baba's frost both ways round, two lambs by tree and by counting, twins, the bazaar, and `counting.py`.
- **Today:** 20 problems on your own, from easy to hard. The last practice before the midterm.
- **Tomorrow:** the quiz, and revision.

## Our story: The vet's test (Statistics, Chapter 34)

On Friday, the vet came.

Dr Nasreen, from the Livestock Department office in Daggar, came up the valley once every winter in a white pickup, to vaccinate the sheep. She was small and brisk, with a stethoscope round her neck and mud on her boots up to the ankles, and she had known Baba for twenty years.

This year, she had something new.

"A blood test," she said, holding up a little plastic kit. "For brucellosis. It's a disease that makes ewes lose their lambs. It can spread to people, too: through milk." She looked at Bibi, who made the yogurt. "The government's testing flocks in Buner this year. It's free."

"Is it a good test?" said Baba, suspicious of anything free.

"Very good. If a sheep has the disease, the test finds it nine times out of ten. And if a sheep is healthy, the test says 'healthy' ninety-five times out of a hundred."

Baba nodded slowly. "So if the test says my sheep is sick, it's ninety percent sure."

Dr Nasreen opened her mouth to answer, then paused, and looked at Baba with a strange expression. "Not exactly," she said. "It's... more complicated than that."

"How complicated?"

"Complicated enough that most people get it wrong. Including some doctors." She glanced at Zarak, who was holding the sheep's head. "Your grandson studies statistics, doesn't he? Ask him. It's a good question for a statistician."

She took blood from twelve of Baba's ewes, labelled the tubes, and drove away down the valley. The results would come in two weeks.

That evening, Zarak sat with his notebook and the vet's numbers. *Nine times out of ten. Ninety-five times out of a hundred.* And Baba's question: if the test says "sick", how sure can we be?

He had a feeling it was something to do with P(A | B) and P(B | A). The two things Sir Javed kept saying were **not the same**.

It's problem D20 in today's practice. And it's the question that will take the whole of Week 9 to answer properly.

> **Big question for you:** Baba heard "the test is right 90% of the time" and thought "if the test says sick, the sheep is 90% likely to be sick". The vet said it's more complicated. Before you do D20, make a guess: if the test says a sheep is sick, what do you think the chance really is? Write your guess down. After D20, see how close you were. Most people are very surprised.

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. Conditional probability: "**of the** B's, what fraction are A?" Find the right row or column.
3. Trees: a probability on **every** branch; multiply **along**, add **across**.
4. Without replacement: the second branch probabilities **change**.
5. "At least one" = 1 − P(none).
6. Counting: does **order** matter? Permutation or combination?
7. Finish with a sentence in words.
8. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
9. When finished, mark your work with `Answers.md`.

---

## Section A: Conditional probability and independence

**A1 🟢** The 50 students and glasses (Week 6):

| | Glasses | No glasses | Total |
|---|---|---|---|
| **Male** | 8 | 22 | 30 |
| **Female** | 6 | 14 | 20 |
| **Total** | 14 | 36 | 50 |

Find P(glasses | female) and P(female | glasses). Explain in words why they're different.

**A2 🟢** From Baba's frost table (Day 1): find P(no early snow | no early frost). Write it as a sentence.

**A3 🟡** P(A) = 0.5 and P(A and B) = 0.2. Find P(B | A).

**A4 🟡** (a) P(A) = 0.4, P(B) = 0.5, P(A and B) = 0.2. Are A and B independent?
(b) P(C) = 0.4, P(D) = 0.5, P(C and D) = 0.1. Are C and D independent?

**A5 🟠** 200 adults in Daggar were asked if they smoke, and if they've had a cough for more than a month:

| | Long cough | No long cough | Total |
|---|---|---|---|
| **Smoker** | 36 | 24 | 60 |
| **Non-smoker** | 28 | 112 | 140 |
| **Total** | 64 | 136 | 200 |

(a) Find P(long cough | smoker) and P(long cough | non-smoker).
(b) Find P(smoker | long cough).
(c) Are smoking and a long cough independent? What does the table suggest?

---

## Section B: Tree diagrams

**B6 🟢** A coin is tossed and then a dice is rolled. Draw a tree (or just think it through) and find P(a head and a 6).

**B7 🟢** A bag has 4 red and 6 blue beads. Two are taken **with** replacement. Find P(both red) and P(one of each colour).

**B8 🟡** The same bag, but **without** replacement. Draw the tree, and find P(both red), P(one of each) and P(both blue). Check they add to 1.

**B9 🟡** The Flying Coach is late with probability 0.3. If it's late, Zarak misses the first lecture with probability 0.8. If it's on time, he misses it with probability 0.1 (he oversleeps). Draw a tree, and find P(Zarak misses the first lecture).

**B10 🟠** The probability of passing the driving test at the first try is 0.7. Anyone who fails takes it again, and passes the second time with probability 0.6. Find the probability of passing within two tries.

---

## Section C: "At least one", and independence

**C11 🟢** Three coins are tossed. Find P(at least one head) using the complement.

**C12 🟡** In March, the probability of rain on any one day is 0.2, and (to keep it simple) days are independent. Find the probability of at least one rainy day in a 5-day college week.

**C13 🟡** Two ewes give birth. P(twins) ≈ 0.11 for each, independently. Find P(at least one ewe has twins).

**C14 🟠** In Ludo, you need a 6 to bring a piece out.
(a) Find the probability of getting a 6 within your first 3 rolls.
(b) What's the smallest number of rolls that gives you a better than even chance (more than 0.5)?

**C15 🔴** Three students are chosen at random. Each was born on one of the 7 days of the week, equally likely and independently.
(a) Find P(all three were born on **different** days). (Hint: the first can be any day; the second must be different from the first; the third different from both.)
(b) Find P(at least two were born on the same day).

---

## Section D: Counting

**D16 🟢** How many 4-digit PINs have **no repeated digit**?

**D17 🟢** A committee of 5 is chosen from 12 people. How many different committees are possible?

**D18 🟡** (a) How many ways can the letters of LAMB be arranged? (b) How many **different** arrangements of the letters of SHEEP are there? (Careful: the two E's look the same.)

**D19 🟠** A group of 4 is chosen at random from 6 boys and 5 girls.
(a) How many possible groups are there?
(b) How many groups have exactly 2 girls?
(c) Find P(exactly 2 girls).

**D20 🔴** The vet's test. Imagine **1000** sheep in Buner. Suppose **2%** of them really have brucellosis.
- The test finds the disease in **90%** of sick sheep (it says "positive").
- The test says "negative" for **95%** of healthy sheep (so 5% of healthy sheep wrongly get "positive").

(a) How many of the 1000 sheep are sick? How many are healthy?
(b) Of the sick sheep, how many test positive? Of the healthy sheep, how many test positive?
(c) Copy and complete:

| | Test positive | Test negative | Total |
|---|---|---|---|
| **Sick** | | | |
| **Healthy** | | | |
| **Total** | | | 1000 |

(d) A sheep tests **positive**. Find P(sick | positive). (Shrink to the "positive" column!)
(e) Baba thought it would be 0.9. Explain, in two or three sentences, why it's so much lower.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Conditional probability and independence | A1 to A5 | /5 |
| B: Tree diagrams | B6 to B10 | /5 |
| C: "At least one", and independence | C11 to C15 | /5 |
| D: Counting | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz, and the midterm.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Days 1 and 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and draw every tree in full.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every conditional probability said as "of the ...".
- [ ] Every tree has a probability on every branch, and each pair adds to 1.
- [ ] Every "at least one" done with the complement.
- [ ] Every counting problem: decided whether order matters.
- [ ] Wrote down my guess for D20 **before** working it out.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Natural frequencies.** D20 is much easier with **numbers of sheep** (1000 sheep, 20 sick, 18 positive...) than with percentages and probabilities. Whenever a conditional probability problem confuses you, imagine 1000 (or 100) real cases, and fill in a two-way table with **counts**. Then shrink to the row or column. Doctors who are taught this way make far fewer mistakes.

## Study tip

**Midterm next week.** Week 8 covers Weeks 1 to 7. Tonight, look at your mistake diary and your "one things". Choose the three topics you feel least sure of. Those are where your revision time goes first, before the topics you already enjoy.

---

## Connections: how today links to everything else

- **Days 1 to 3:** conditional probability, trees, independence and counting.
- **Week 8:** the midterm: Weeks 1 to 7.
- **Week 9:** Bayes' theorem: D20, done with a formula, and Baba's real test results.
- **Week 10:** the binomial distribution: C12 and C13 are its simplest cases.
- **Medicine:** every screening test (for TB, diabetes, cancer) has exactly D20's problem. Understanding it can save people from needless fear, or from false comfort.

## End of Statistics, Chapter 34

Zarak got 19 out of 20.

He lost a mark on D18(b). He'd written 5! = 120 arrangements of SHEEP, and forgotten that the two E's are the same: swapping them gives the same word. Every arrangement was counted twice. 120 ÷ 2 = **60**. He wrote in his mistake diary: *Identical things: divide by the ways to arrange them.*

But it was D20 he stared at, long after he'd marked it.

His guess, written at the top before he started, was *about 0.8*. The answer was **0.27**.

A test that was right 90% of the time for sick sheep and 95% of the time for healthy sheep. And if it said "sick", the sheep was sick only about **a quarter** of the time.

He read it through again. The numbers were right. Twenty sick sheep, eighteen caught. Nine hundred and eighty healthy sheep, and five percent of them, forty-nine, wrongly called sick. Sixty-seven positives. Only eighteen of them real.

Because the disease was **rare**. The healthy sheep outnumbered the sick ones fifty to one, so even a small mistake rate among the healthy ones made more false alarms than there were real cases.

He thought about Baba's twelve ewes, and their twelve little tubes of blood, on their way to a laboratory in Peshawar.

In two weeks, the results would come. And if one of them said "positive", Baba would think his ewe was ninety percent sick. He might even sell her, or worse.

Zarak closed the notebook. He needed to understand this properly. Not just the numbers: how to **explain** it, to a man who had trusted his own eyes for sixty years.

---

## A word for you before you sleep

Twenty problems on conditional probability, trees, "at least one", and counting: the end of the practice for the first half of the course. And at the end, a surprise: a good test, a rare disease, and a positive result that's wrong most of the time. Hold on to that surprise. Next week is the midterm; the week after, you'll learn the theorem that explains it.

---

## Notes (hard words explained)

- **Vet (veterinarian):** a doctor for animals.
- **Brucellosis:** a disease of sheep, goats and cows that can make them lose their young, and can spread to people through raw milk.
- **Vaccinate:** to give a medicine that protects against a disease.
- **Screening test:** a test given to many people (or animals) to find the few who have a disease.
- **False positive:** a test result that says "positive" (sick) when the truth is negative (healthy).
- **Natural frequencies:** counts of real cases ("18 out of 67") instead of probabilities or percentages.
