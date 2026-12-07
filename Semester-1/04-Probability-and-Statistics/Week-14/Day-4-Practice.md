# Statistics Week 14, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md), Thonny (optional: `test.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: the hook scale on trial, the brass cards, ewes against ewes, and `test.py`. Baba's lambs are heavier, by about half a kilo.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: Sheep Strength (Statistics, Chapter 69)

On Thursday, a man came to the bazaar with a loudspeaker and a table full of plastic tubs.

**SHEEP STRENGTH**, said the tubs, in green and gold. *Mix one spoon in the ewe's water. Lambs one kilo heavier! Guaranteed!*

He had photographs, too, pinned to a board: three enormous lambs, each held up by a smiling farmer. "Five kilos!" he shouted into the loudspeaker. "Five and a half! Six!"

By lunchtime, half the farmers in Daggar were standing round his table, and Baba was one of them. Zarak found him there after college, holding a tub, reading the label.

"It's one thousand two hundred rupees," said Baba. "But if they're a kilo heavier..." He looked at Zarak. "You said you didn't know **why** our lambs are bigger. Maybe this is why. Maybe this is how to make them bigger still."

Zarak looked at the photographs. Three lambs. Out of how many? Week 2: the wheat headline. Week 9: the vet's letter. Who chose these three?

"Excuse me," he said to the man. "How many lambs did you test it on? And how many didn't have it?"

The man looked at him the way the wholesaler must have looked at Chacha. "Thousands," he said. "All over Pakistan."

"Were they picked at random? Which ewes got the powder and which didn't?"

"Young man," said the man, "do you want to buy, or not?"

Zarak took the tub gently out of Baba's hands and put it back on the table.

On the walk home, he explained. Three big lambs in photographs prove nothing: you could find three big lambs in any village, with or without powder. A real test needs two groups, chosen **at random**, one with the powder and one without, and then a comparison, like the old book and the new.

"Our neighbour Gulzar bought a tub last spring," said Baba. "From the same man. He gave it to all his ewes."

"How heavy were his lambs?"

Baba thought. "He'd know. He weighs them on Chacha's scale too."

That evening, Zarak did the twenty problems. He got 19½. He lost half a mark on C12, where he'd used the sample proportion p̂ in the standard error, instead of p₀ from H₀. *In a test, assume H₀,* he wrote in the margin. *So the SE uses p₀.*

Problem B7 is Gulzar's lambs. Problem D20 is the test that the man with the loudspeaker should have done.

> **Big question for you:** The man with the loudspeaker had photographs, a guarantee, and a loud voice. Zarak had two questions. Why are photographs of three lambs so convincing, even though they prove nothing? What questions should you ask whenever someone uses a few examples to sell you something?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Five steps** for every test: hypotheses, α, test statistic, p-value (or critical value), conclusion **in words**.
3. **One tail or two?** Decide from the question, before you calculate.
4. In a test for a proportion, the SE uses **p₀**.
5. Never write "H₀ is true" or "proved". Write "evidence" or "not enough evidence".
6. Stuck for 10 minutes? Open [Hints.md](Hints.md), read only that hint, try again.
7. When finished, mark your work with [Answers.md](Answers.md).

---

## Section A: The idea of a test

**A1 🟢** Write H₀ and H₁, in symbols and words, for each. Say if it's one-tailed or two-tailed.
(a) Gulzar wants to know if Sheep Strength makes lambs heavier than the usual mean of 3.9 kg.
(b) Haji Rahim wants to know if his rice bags' mean is different from 2000 g.
(c) A teacher wants to know if more than half her class can swim.
(d) Baba wants to know if wolf visits this winter are more frequent than λ = 1.2 a week.

**A2 🟢** For each p-value, say whether you reject H₀ at the 5% level, and at the 1% level: (a) 0.003; (b) 0.04; (c) 0.07; (d) 0.5.

**A3 🟡** Chacha's customers arrive as Po(3) per 10 minutes. After he put up the sign "WE TEST WHAT WE SELL", one 10-minute period had 7 customers. Test at 5% whether the rate has gone up. (For Po(3), P(X ≤ 6) = 0.9665.)

**A4 🟡** In Week 10, the chance of twins was 0.11 per ewe. Next spring, 18 ewes give birth, and 5 have twins. Test at 5% whether the chance of twins has gone up. (For B(18, 0.11), P(X ≤ 4) = 0.9595.)

**A5 🟠** For each test, describe a Type I error and a Type II error in words, and say which is worse:
(a) H₀: "Torn Ear is healthy" (the vet's test, Week 9).
(b) H₀: "the wolves are coming at the usual rate".
(c) H₀: "Sheep Strength does nothing".

---

## Section B: z-tests for a mean

**B6 🟢** H₀: μ = 50, H₁: μ > 50. σ = 10, n = 25, x̄ = 54. Test at 5%.

**B7 🟡** **Gulzar's lambs.** Lamb weights are normally N(3.9, 0.5²). Gulzar gave Sheep Strength to all his ewes, and his 10 lambs had a mean of 4.05 kg. Test at 5% whether the powder makes lambs heavier.

**B8 🟡** Haji Rahim's "2 kg" rice bags: 40 bags, x̄ = 2003.5 g, s = 9 g. Test at 5% whether the mean is **different** from 2000 g. Would your answer change at 1%?

**B9 🟠** The inspector tests H₀: μ = 1012 against H₁: μ < 1012 for Haji Rahim's sugar, at 5%, with σ = 5 and n = 10. Find the **critical value** for x̄: the mean below which he would reject H₀.

**B10 🟠** Bibi's eggs: μ₀ = 56, σ = 5. A new hen's eggs seem to average 57 g. How many of her eggs would you need to weigh, so that a mean of 57 would be significant in a one-tailed test at 5%?

---

## Section C: Tests for a proportion

**C11 🟢** A coin is tossed 100 times and gives 60 heads. Test at 5% whether the coin is fair (two-tailed).

**C12 🟡** Chacha's new survey (with Faheem's honest card and the box by the door) found that 128 of 200 customers were satisfied. An old sign in the window still says "80% of our customers are happy!". Test at 5% whether the true proportion is less than 80%.

**C13 🟡** Sana thinks more than half the students at Zarak's college walk to college. In a random sample of 50, 30 walk. Test at 5%.

**C14 🟡** In C13, suppose Sana had asked 200 students, and 120 walked (still 60%). Test again. Explain why the two answers are different, using the words **Type II error** and **sample size**.

**C15 🟠** In Week 9, the vet's test gave P(positive | healthy) = 0.05, but P(healthy | positive) was about 0.73. A student says: "A p-value of 0.03 means there's a 3% chance that H₀ is true." Explain, using the vet's test, why this is wrong.

---

## Section D: Two samples, and mixed

**D16 🟢** x̄₁ = 72, x̄₂ = 68, and the standard error of the difference is 1.6. Find z, and test H₀: μ₁ = μ₂ against H₁: μ₁ ≠ μ₂ at 5%.

**D17 🟡** All 100 of Bibi's eggs: x̄ = 56.0 g. 25 of her sister's eggs: x̄ = 54.2 g. Take σ = 5 for both. Test at 5% whether the two hen houses have different mean egg weights.

**D18 🟡** Before the Daggar road was repaired, 40 Wagon trips to Mingora had x̄ = 52 minutes, s = 7. After, 36 trips had x̄ = 47 minutes, s = 6. Test at 5% whether the trips are faster now.

**D19 🟠** Baba decides, at the start of a winter, that he'll call the wolves "bolder" if he sees **8 or more** visits in 3 weeks. Normally, visits in 3 weeks are Po(3.6).
(a) What is the probability of a Type I error? (P(X ≥ 8) for Po(3.6) = 0.031.)
(b) If there really is a hungry wolf, and visits are Po(7.5) in 3 weeks, what is the probability of a Type II error? (P(X ≤ 7) for Po(7.5) = 0.525.)
(c) Explain in words what (b) means. How could Baba make it smaller?

**D20 🔴** **The proper test.** Zarak designs the test the man with the loudspeaker should have done. Twenty ewes are split **at random** into two groups of 10. Group P gets Sheep Strength; group N doesn't. Everything else is the same.
(a) Why must the groups be chosen at random? What could go wrong if Gulzar chose which ewes got the powder?
(b) Write H₀ and H₁.
(c) The results: group P's lambs have mean 4.02 kg, group N's 3.95 kg. Take σ = 0.5 for both. Test at 5%.
(d) Write a sentence for Baba, and a sentence for the man with the loudspeaker.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: The idea of a test | A1 to A5 | /5 |
| B: z-tests for a mean | B6 to B10 | /5 |
| C: Tests for a proportion | C11 to C15 | /5 |
| D: Two samples, and mixed | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 Parts 3 to 5 and Day 2 Parts 3 and 4, then redo those problems.
- **0 to 5:** go back to the worked examples, and write all five steps every time.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every test: five steps, with H₀ and H₁ in symbols and words.
- [ ] Every proportion test: p₀ in the SE.
- [ ] Every conclusion: "evidence" or "not enough evidence", never "proved" or "H₀ is true".
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Ask the three questions of every claim.** When someone shows you evidence, ask: (1) **How many?** (Three lambs? Out of how many?) (2) **Compared with what?** (Lambs without the powder, chosen the same way?) (3) **Chosen how?** (At random, or the best ones?) A claim that can't answer all three isn't evidence; it's an advert.

## Study tip

**Teach someone the jirga.** Explain a hypothesis test to someone at home using the jirga: innocent until proven guilty (H₀), the evidence (the data), "would this evidence be very strange for an innocent man?" (the p-value), and the two mistakes (Type I: an innocent man found guilty; Type II: a guilty man let go). If you can explain it with no numbers at all, you understand it.

---

## Connections: how today links to everything else

- **Week 2:** misleading charts and cherry-picked data: the three photographs.
- **Week 9:** the vet's test: P(data | H₀) is not P(H₀ | data) (C15).
- **Weeks 10 and 11:** binomial and Poisson tests (A3, A4, D19).
- **Week 13:** sample sizes (B10, C14).
- **Week 15:** next week, two measurements on the **same** lamb (mother's weight and lamb's weight): correlation and regression.
- **Computer science:** D20 is a **randomised controlled trial**: the same design used to test medicines, and, in software, to test new features on random groups of users.

## End of Statistics, Chapter 69

On Saturday, Zarak went to see Gulzar.

Gulzar had ten lambs from last spring, and he'd written their weights on the wall of his storeroom in charcoal, the way Shahzeb wrote shooting stars. Zarak copied them down. The mean was **4.05 kg**.

"Heavier than average," said Gulzar proudly. "The powder works."

Zarak did problem B7 on the back of his notebook, there in the storeroom. z = 0.95. p = 0.17.

"It could be the powder," he said carefully. "Or it could be chance. Seventeen times in a hundred, ten ordinary lambs would be this heavy, with no powder at all." He showed Gulzar the bell, and shaded the tail. "It's not enough evidence. Not yet."

Gulzar looked at the shaded tail for a long time.

"So I wasted twelve hundred rupees?"

"Maybe. Maybe not. We don't know." Zarak thought of D20. "But if you want to know, next spring, give the powder to half your ewes. Pick them with a cup, like my brother does. Not the best ones. At random. Then we'll compare."

Gulzar laughed. "A cup."

"A cup," said Zarak. "It's the most honest thing in our house."

---

## A word for you before you sleep

Twenty problems on hypothesis tests: Poisson, binomial, means, proportions, two samples, critical values, Type I and Type II errors, and a proper randomised trial. You've learned to ask the three questions of every claim: how many, compared with what, chosen how? Tomorrow, the quiz.
