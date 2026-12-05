# Statistics Week 11, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a scientific calculator, Thonny (optional: `poisson.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: Baba's wolf sticks against the Poisson; Zarak's bus waits against the uniform; seven (then eight) notches in three weeks; `poisson.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: The old wolf (Statistics, Chapter 54)

On Friday night, the dogs started barking a little after midnight.

Baba was up before Zarak was awake, and by the time Zarak got his boots on and found the torch, Baba was standing at the new wall, very still, looking up the hill.

"There," he said quietly.

At first Zarak saw nothing: snow, rocks, the black line of the walnut tree. Then something moved, high up, at the edge of the torchlight. A wolf. Just one. It stood on a rock, looking down at them, and then turned and went slowly up the hill, and Zarak saw that it was limping, badly, on its back left leg, and that it was thin, so thin you could see its ribs move as it breathed.

They watched until it was gone.

"An old one," said Baba. "Alone. Hurt." He let out a long breath, white in the cold. "He can't hunt with the pack any more. So he comes down to the villages, where there are sheep behind walls, and hopes."

"So that's why there are more notches."

"That's why." Baba turned back towards the house. "Not bolder wolves. One hungry one. Coming every night or two, because he has nowhere else."

Zarak thought about Week 5. *Ask why.* The extra notches weren't just a number that was too high. They had a reason, and the reason was standing on a rock in the snow.

"What will you do?"

"Keep the dogs out. Keep the wall high." Baba was quiet for a moment. "In spring, when the snow goes, there'll be hares and marmots[N1] on the high pastures, and he'll go back up." He shrugged. "Or he won't. He's old."

The next afternoon, Zarak did the twenty problems. He got 19½. He lost half a mark on B10, where he needed λ from P(X = 0) = 0.2, and pressed **log** instead of **ln** on his calculator. 0.699 instead of 1.609. *e goes with ln*, he wrote in the margin. *Calculus Week 5.*

On the new stick that night, there was a ninth notch.

> **Big question for you:** The extra notches had a cause that no formula could have found: one old, hurt wolf. Statistics told Zarak that something had **probably** changed. It took Baba, on a cold night, with a torch, to find out **what**. What is the right job for statistics, and what is the right job for going out and looking?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Poisson:** write "In [this time], λ = ..." first. Scale λ before using the formula.
3. Use the chain P(r) = P(r − 1) × λ / r to save work.
4. "At least" and "at most": list the r's, or use the complement.
5. **Continuous:** sketch the density, shade the area, then calculate.
6. Finish every answer with a sentence in words.
7. Stuck for 10 minutes? Open [Hints.md](Hints.md), read only that hint, try again.
8. When finished, mark your work with [Answers.md](Answers.md).

---

## Section A: The Poisson distribution

**A1 🟢** X ~ Po(2). Find P(X = 0), P(X = 1) and P(X = 2).

**A2 🟢** Which of these could be modelled by a Poisson distribution? For each one that can't, say why.
(a) The number of shooting stars Shahzeb sees in 10 minutes on a clear night.
(b) The number of girls in a family with 4 children.
(c) The number of customers in Chacha's shop in one whole day.
(d) The number of spelling mistakes on a page of Laila's essay.

**A3 🟡** Chacha's phone rings an average of 4 times an hour. Find P(exactly 2 calls in 30 minutes) and P(no calls in 15 minutes).

**A4 🟡** On the Daggar road, there's an average of 0.8 potholes per 100 m. Find the probability of at most 2 potholes in a 500 m stretch.

**A5 🟠** Laila counts the typing mistakes on each of 50 pages:

| Mistakes | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Pages | 20 | 18 | 9 | 3 |

(a) Find the mean and variance. (b) Do they suggest a Poisson model? (c) Find the expected number of pages with 0, 1, 2 and 3 mistakes, using Po(mean). Compare.

---

## Section B: Using the Poisson

**B6 🟢** X ~ Po(9). Find E(X), Var(X) and SD(X).

**B7 🟡** 1 person in 1000 is allergic to a new medicine. It is given to 2000 people. Use a Poisson approximation to find P(at least 3 allergic people).

**B8 🟡** Wolves visit Baba's fold at an average rate of 1.2 a week. Find P(no visits in 2 weeks).

**B9 🟠** Sana counts customers arriving at her father's shop in each 10-minute period. The mean is 3 and the variance is 7. Is a Poisson model a good idea? Suggest a reason the variance is so big. (Think about how customers arrive.)

**B10 🟠** For X ~ Po(λ), P(X = 0) = 0.2. Find λ. (Hint: P(X = 0) = e^(−λ). Use logs: Calculus Week 5.)

---

## Section C: Continuous random variables

**C11 🟢** A Wagon leaves every 15 minutes, and you arrive at random. W ~ U(0, 15). Find f(w), P(W < 6) and E(W).

**C12 🟢** Discrete or continuous? (a) A lamb's height. (b) The number of wolf visits. (c) The time it takes to milk a ewe. (d) The number of chapattis Shahzeb eats. (e) The rainfall in March.

**C13 🟡** Shahzeb cuts a 2 m rope at a random point. Let X = the distance of the cut from the left end, X ~ U(0, 2).
(a) Find E(X).
(b) Find the probability that the **shorter** piece is less than 0.5 m long. (Hint: where must the cut be?)

**C14 🟡** The times (minutes) 40 students take to walk to college:

| Time t | 0 ≤ t < 10 | 10 ≤ t < 20 | 20 ≤ t < 40 | 40 ≤ t < 60 |
|---|---|---|---|---|
| Students | 8 | 12 | 16 | 4 |

Find the relative frequency density for each class, and draw the histogram. Check that the areas add to 1.

**C15 🟠** X has a symmetric triangle density from 0 to 6, with its peak at 3. Find the height of the peak, P(X < 2) and P(2 < X < 4).

---

## Section D: Mixed

**D16 🟢** X has density f(x) = k for 0 ≤ x ≤ 4 (and 0 elsewhere). Find k. Find P(1 < X < 2.5).

**D17 🟡** X has density f(x) = x/18 for 0 ≤ x ≤ 6. (a) Check that the total area is 1. (b) Find P(X < 3). (c) Find the median of X.

**D18 🟡** Zarak's wait for the Flying Coach is U(0, 20), independently on different mornings. Find P(both of two waits are under 5 minutes), and P(at least one of two waits is over 15 minutes).

**D19 🟠** A wait is U(0, b), and its SD is 5 minutes. Find b. (SD = b/√12.)

**D20 🔴** Is it the old wolf? Before Friday night, Baba had two ideas. **Normal:** visits follow Po(1.2) a week. **Hungry wolf:** visits follow Po(2.5) a week. He thought each was equally likely (a prior of 0.5 each). Over the next 4 weeks, he counts the visits X.
(a) Find λ for 4 weeks under each idea.
(b) Under "normal", P(X ≥ 9) ≈ 0.056. Under "hungry wolf", P(X ≥ 9) ≈ 0.667. Explain in words what these two numbers mean.
(c) Baba sees **exactly 9** visits in the 4 weeks. Find P(X = 9) under each idea. Then use **Bayes' theorem** (Week 9) to find P(hungry wolf | X = 9).
(d) Write a sentence for Baba.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: The Poisson distribution | A1 to A5 | /5 |
| B: Using the Poisson | B6 to B10 | /5 |
| C: Continuous random variables | C11 to C15 | /5 |
| D: Mixed | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 Parts 2 and 3 and Day 2 Parts 2 and 3, then redo those problems.
- **0 to 5:** go back to the worked examples, and write "In [this time], λ = ..." or sketch the shape every time.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every Poisson: λ scaled to the right time or space first.
- [ ] Every continuous probability: sketched and shaded.
- [ ] Every "at least" / "at most": the r's listed.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**ln, not log.** On most calculators, **ln** is the natural log (base e) and **log** is base 10. Poisson problems that go "backwards" (find λ from a probability) need **ln**, because P(X = 0) = e^(−λ) means λ = −ln P(X = 0). Check your answer by putting it back: e^(−1.609) should give 0.2.

## Study tip

**Mix your methods.** D20 uses the Poisson (this week) **and** Bayes (Week 9) together. The final test will mix weeks too. When you revise, try to find problems that join two topics: a binomial with a "given", a Poisson with a "which way round", a uniform with "at least one". Real problems don't come labelled with the week they belong to.

---

## Connections: how today links to everything else

- **Days 1 to 3:** the Poisson, continuous random variables, wolves and waiting.
- **Week 9:** Bayes' theorem (D20).
- **Calculus Week 5:** e and ln (B10).
- **Week 12:** the normal distribution: the most important continuous distribution.
- **Week 14:** D20(b) is the heart of a hypothesis test: how likely is this result if nothing has changed?

## End of Statistics, Chapter 54

On Sunday, the fourth week of winter ended. Baba cut the fourth deep line on the new stick, and Zarak counted the small notches: nine. Exactly D20. He did it again with Baba's real numbers.

He showed Baba the answer: if both ideas had been equally likely at the start, then after nine visits in four weeks, the "hungry wolf" idea had about an 80% chance.

Baba looked at it for a long time.

"Eighty," he said. "But I **saw** him."

"Yes."

"So it's a hundred."

Zarak laughed. "Seeing him is more evidence. A lot more. Bayes would say: update again." He thought about it. "Your eyes are a very good test, Baba."

"Better than the vet's?"

"Much better than the vet's."

Baba looked pleased with that, more pleased than he'd looked about anything in weeks.

---

## A word for you before you sleep

Twenty problems on the Poisson and continuous random variables: wolves, phone calls, potholes, ropes, bus waits, and an old, hungry wolf. You've also joined two weeks together (Poisson and Bayes) to answer a real question, which is what statistics is for. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **[N1] Marmot:** a large ground squirrel that lives in burrows on mountain pastures.
