# Statistics Week 9, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny (optional: `bayes.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: Torn Ear's positive result, three priors, the Peshawar test, twelve ewes, and `bayes.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision. And maybe a letter.

## Our story: Boiled milk (Statistics, Chapter 44)

On Friday morning, Bibi didn't make the yogurt at all.

She sat at the kitchen table with her hands round a cup of tea, not drinking it, and when Zarak came in, she said, without looking up, "Dr Nasreen said it spreads to people. Through the milk."

Zarak understood at once. For weeks, maybe months, Bibi had been making yogurt from all the ewes' milk together, Torn Ear's too. And Laila and Shahzeb ate it every morning.

He sat down opposite her. He wanted to say "she's probably not sick", and he knew it was true, about three chances in four. But one in four didn't sound small, at a kitchen table, about your grandchildren.

"Bibi," he said. "Dr Nasreen said **raw** milk. Unboiled. How do you make the yogurt?"

Bibi looked at him as if he'd asked how she made water wet. "I boil the milk. Of course I boil the milk. My mother boiled the milk. Then I let it cool until I can hold my finger in it for a count of ten, and then I add the old yogurt." She stopped. "Why?"

"Because boiling kills it," said Zarak. "Dr Nasreen said so. Ask her. If Torn Ear is sick, which she probably isn't, and if the bacteria[N1] were in her milk, which they might not be, they'd still be dead before the milk ever got to the yogurt."

Bibi was quiet for a moment. Then she said, "So that's three 'ifs'."

"Three 'ifs'. Each one small. All three together..." He thought about Week 7: multiply along the path. "Very, very small."

Bibi put her cup down, and drank half of it at once, and Zarak saw her shoulders come down from where they'd been since Thursday.

"Your mother," she said, "boiled milk too. And her mother." She got up and took the yogurt pot down from the shelf. "Three 'ifs'," she repeated, to herself, as if she was storing the words somewhere safe.

That afternoon, Zarak did the twenty problems. He got 19 out of 20. He lost half a mark on C14(b), the three coins: he'd found the probability that the coin was the two-headed one, two-thirds, and then, for the next toss, used one-half, as if he'd forgotten everything he'd just learned. *The posterior is the new prior*, he wrote in the margin. And half a mark on B10, where he'd left P(sick | negative) as 0.000 instead of writing enough decimals to show it wasn't zero.

The letter didn't come on Friday.

> **Big question for you:** Bibi was frightened by one probability (a 1 in 4 chance Torn Ear was sick) until Zarak showed her the whole **chain** of "ifs". Why do we often fear the first link of a chain, without asking how likely the whole chain is? Can you think of a worry of your own that looks smaller when you write down every "if"?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. Write what you want in symbols first: P(sick | positive), P(B | A)... and check **which way round**.
3. Draw a **tree**, or make a **table of counts** (1000 cases), before using the formula.
4. Bayes: **the path you want, divided by all the paths that end where you are.**
5. Three or more causes: a **Bayes table**. Check the posteriors add to 1.
6. Updating: the **posterior** becomes the next **prior**.
7. Finish every answer with a sentence in words.
8. Stuck for 10 minutes? Open [Hints.md](Hints.md), read only that hint, try again.
9. When finished, mark your work with [Answers.md](Answers.md).

---

## Section A: Bayes' theorem

**A1 🟢** P(A) = 0.4, P(B | A) = 0.5 and P(B) = 0.25. Find P(A | B).

**A2 🟢** From Baba's frost table (Week 7, Day 1): P(no early snow | no early frost) = 22/25, P(no early frost) = 25/40 and P(no early snow) = 28/40. Use Bayes' theorem to find P(no early frost | no early snow). Check it with the table.

**A3 🟡** P(A) = 0.1, P(B | A) = 0.7 and P(B | not A) = 0.2. Find P(B), then P(A | B).

**A4 🟡** A factory has two machines. Machine 1 makes 70% of the bolts, and 3% of its bolts are faulty. Machine 2 makes 30%, and 6% of its bolts are faulty. A bolt is faulty. Find the probability it came from machine 2.

**A5 🟠** For each statement, write the probability it gives and the probability the speaker **thinks** it gives, in symbols (P(... | ...)). Then explain the mistake in one sentence.
(a) "Most people who get a cold had been out in the rain. So rain gives you colds."
(b) "90% of the students who got an A studied every day. So if you study every day, you'll get an A, 90% sure."

---

## Section B: Tables of counts and trees

**B6 🟢** In a group of 200 people, 25% have a cold. 80% of people with a cold have a cough; 10% of people without a cold have a cough. Make a table of counts, and find P(cold | cough).

**B7 🟡** Laila tosses a coin to choose a bag. Bag 1 has 3 red beads and 1 blue; bag 2 has 1 red and 3 blue. She takes one bead from the chosen bag: it's red. Draw a tree, and find P(bag 1 | red).

**B8 🟡** In Daggar in March, P(rain) = 0.2. The radio forecast says "rain" on 90% of the days it does rain, and on 15% of the days it stays dry. Today, the forecast says "rain". Find P(rain | forecast says rain).

**B9 🟠** A screening test for TB[N2]: 1 person in 200 has TB. The test is positive for 95% of people with TB, and negative for 98% of people without it. Imagine 20 000 people. Make a table of counts, and find P(TB | positive).

**B10 🟠** For the same test as B9, find P(TB | negative). Compare it with B9. Which result can a doctor trust more? Explain.

---

## Section C: Updating, and more causes

**C11 🟢** A disease has a base rate of 10%. A test has sensitivity 80% and specificity 90%. A person tests positive. Find P(disease). They are tested again (independently), and it's positive again. Find P(disease) now.

**C12 🟡** Zarak goes to college by Flying Coach (50% of days), by Wagon (30%) or on foot (20%). He's late on 20% of Flying Coach days, 10% of Wagon days and 40% of walking days. Today he was late. Make a Bayes table, and find the probability he came by each way.

**C13 🟡** 20% of the messages on Imran's phone are spam. The word "free" appears in 50% of spam messages and in 5% of real messages. A message contains "free". Find P(spam | "free").

**C14 🟠** A bag holds three coins: one fair coin, one with **two heads**, and one with **two tails**. Shahzeb picks a coin at random and tosses it. It shows a head.
(a) Find the probability that he picked the two-headed coin.
(b) He tosses the **same** coin again. Find the probability of another head.

**C15 🔴** A sheep from Buner (2% sick) is tested with the vet's test (sensitivity 90%, specificity 95%) again and again, independently. Every test is positive. How many positive tests in a row are needed before P(sick) is more than **0.99**? Show the probability after each test.

---

## Section D: Bayes in the world

**D16 🟢** On any day, the chance of a fire in the college is 0.001. The fire alarm rings for 99% of fires, and on 2% of days without a fire (smoke from cooking, dust, a fault). The alarm rings. Find P(fire | alarm). Should everyone still leave the building? Explain.

**D17 🟡** The same test (sensitivity 90%, specificity 90%) is used in two towns. In town A, 1% of people have the disease; in town B, 30%. Find P(disease | positive) in each town. Explain the difference in one sentence.

**D18 🟡** An advert says: "Our test is 99% accurate!" (sensitivity 99%, specificity 99%). The disease affects 1 person in 1000. Find P(disease | positive). Write one sentence that the advert **should** say.

**D19 🟠** Laila rolls a dice. If it shows 1 to 4, she uses bag A (4 red, 6 blue beads); if 5 or 6, bag B (7 red, 3 blue). She takes **two** beads from the bag, **without** replacement. Both are red. Find P(bag B | both red).

**D20 🔴** The valley plan. Dr Nasreen wants to test all **2000** sheep in the Daggar valley, where about **1%** are sick. Her plan: test every sheep with the vet's test (sensitivity 90%, specificity 95%); then send **only the positives** to Peshawar for the careful test (sensitivity 95%, specificity 99%).
(a) How many of the 2000 sheep are sick? Healthy?
(b) How many test positive on the vet's test? How many of those are really sick? Find P(sick | vet positive).
(c) The positives go to Peshawar. Of the sick ones, how many test positive again? Of the healthy ones? Find P(sick | positive on **both** tests).
(d) How many sick sheep are **missed** by the plan altogether (negative on either test)?
(e) Why doesn't Dr Nasreen send **all** 2000 sheep to Peshawar? Give one reason for her plan, and one weakness.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Bayes' theorem | A1 to A5 | /5 |
| B: Tables of counts and trees | B6 to B10 | /5 |
| C: Updating, and more causes | C11 to C15 | /5 |
| D: Bayes in the world | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 Parts 2 and 4, and Day 2 Part 3, then redo those problems.
- **0 to 5:** go back to tables of counts: do every problem with 1000 cases first.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every conditional written in symbols first, and checked for "which way round".
- [ ] A tree or table of counts for every Bayes problem.
- [ ] Every Bayes table checked: posteriors add to 1.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Keep enough decimals.** Probabilities like P(TB | negative) can be very small: 0.000256. If you round to 3 decimal places, you get 0.000, which says "impossible", and that's wrong. For very small probabilities, give **3 significant figures** (0.000256), or write it as "about 1 in 3900". The size of a small risk matters.

## Study tip

**Use your program.** `bayes.py` has an `update` function that does one step of Bayes. Use it to **check** your answers to C11, C15, D16, D17 and D18, after you've done them by hand. If the program and your hand working disagree, find out why. The program won't make arithmetic slips; you might. But you might also have typed the wrong numbers into the program.

---

## Connections: how today links to everything else

- **Days 1 to 3:** Bayes' theorem, Bayes tables, updating, the vet's letter.
- **Week 7:** trees and tables of counts.
- **Week 10:** random variables and the binomial distribution: the twelve ewes from yesterday's Task 4, done properly.
- **Medicine and computing:** D20 is how real screening programmes work: a cheap test for everyone, then a careful test for the positives.

## End of Statistics, Chapter 44

On Friday evening, Dr Nasreen's pickup didn't come, and nobody came from the college.

Baba counted the flock in, forty-five sheep through the gate, and then went to the corner of the yard and counted one more: Torn Ear, behind her hurdle, chewing.

"Forty-six," he said.

Zarak, on the wall, did C15 again in his head. Two positives: 87%. Three: 99%. And for a negative on the Peshawar test: under 2%. He knew all the numbers now. Knowing them didn't make the waiting any shorter.

Shahzeb came out with a bowl of yogurt, and sat beside Zarak on the wall, and ate it, very slowly, looking at Torn Ear.

"Bibi says it's boiled," he said. "Three ifs."

"Three ifs," said Zarak.

Shahzeb nodded, satisfied, and finished the bowl, and licked the spoon.

---

## A word for you before you sleep

Twenty problems on Bayes: reversing conditionals, tables of counts, trees, Bayes tables, updating, spam filters, fire alarms and screening plans. You now understand something that many doctors, journalists and politicians get wrong: what a test result really tells you. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **[N1] Bacteria:** very tiny living things, too small to see. Some cause diseases; boiling kills most of them.
- **[N2] TB (tuberculosis):** a serious disease, usually of the lungs, caused by bacteria. It can be cured with medicine if it's found.
