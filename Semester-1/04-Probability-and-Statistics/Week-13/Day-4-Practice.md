# Statistics Week 13, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md), Thonny (optional: `samples.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: Shahzeb's five samples of eggs and the one interval that missed; `samples.py`, a thousand intervals, and the CLT on the wolf sticks.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: Ten thousand (Statistics, Chapter 64)

In December, everybody in Daggar wanted a power bank[N1].

The electricity went off for hours every evening in winter, and phones died, and people couldn't call their sons in Karachi or their daughters in Dubai. So Chacha bought fifty power banks from a wholesaler in Peshawar, black plastic, with **10 000 mAh**[N2] printed on each one in silver letters, and sold them for Rs 2 500.

Within a week, three customers came back.

"It charges my phone twice," said the first. "My cousin's charges his three times. His is the same size."

Chacha was worried. He didn't want to be the shop at the end of the row with the shouting.

Faheem had a little USB meter, a gadget the size of a matchbox that you put between the power bank and the phone, and it counted how much electricity went through. Testing one power bank took a whole night: charge it full, then empty it through the meter.

"Thirty-six nights," said Zarak. "That's too long."

"Twelve meters," said Faheem, who had already ordered them. "Three nights."

They tested 36 power banks. The mean was **8 600 mAh**. The SD was **900**.

Zarak made the interval at the counter, on the back of a receipt:

```
8600 ± 1.96 × 900 ÷ √36 = 8600 ± 294
```

From **8 306 to 8 894 mAh**. Not even close to ten thousand.

Chacha phoned the wholesaler that afternoon. There was a lot of shouting, but this time it was Chacha doing it, and the next week a box of new power banks came, with a letter of apology and a different label: **8 000 mAh**. Chacha gave back the difference to everyone who'd bought one.

"Honest label," he said. "Smaller number. Fewer sales." He shrugged. "Better sleep."

That evening, Zarak did the twenty problems. He got 19. He lost half a mark on B9, where he'd found n = 138.3 and rounded it down to 138, when the margin needs n to be **at least** 138.3, so 139. And half a mark on C13, where he'd agreed with a statement that "there's a 95% chance that μ is in this interval". *The method is 95%,* he wrote. *Not this one interval.*

> **Big question for you:** The wholesaler printed "10 000 mAh", and most customers had no way to check. Chacha's 36 tests showed it wasn't true. Who should check the numbers on the things we buy: the seller, the buyer, the government, or someone else? What numbers do you trust without checking, every day?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **One value or a mean?** For a mean of n, write **SD(X̄) = σ ÷ √n** first.
3. **Intervals:** SE, margin, interval, sentence. Say **what** the mean is of.
4. **Sample sizes:** always round **up**.
5. **Proportions:** check there are at least 5 yeses and 5 nos.
6. Finish every answer with a sentence in words.
7. Stuck for 10 minutes? Open [Hints.md](Hints.md), read only that hint, try again.
8. When finished, mark your work with [Answers.md](Answers.md).

---

## Section A: Sample means

**A1 🟢** A population has μ = 80 and σ = 15. Find E(X̄) and SD(X̄) for samples of 25. What is SD(X̄) for samples of 100?

**A2 🟢** Parameter or statistic? (a) The mean weight of every egg Bibi's hens will ever lay. (b) The mean of Shahzeb's sample 4. (c) The proportion of all Daggar households with a power bank. (d) The 8 600 mAh from Chacha's 36 power banks.

**A3 🟡** Bibi's eggs are N(56, 5²). Find the probability that (a) one egg weighs less than 52 g; (b) the mean of 16 eggs is less than 52 g.

**A4 🟡** Lamb weights are N(3.9, 0.5²). Find the probability that the mean weight of 9 lambs is between 3.7 and 4.1 kg.

**A5 🟠** Chacha's customers arrive as Po(3) every 10 minutes, so μ = 3 and σ = √3. On one day, the shop is open for 48 ten-minute periods. Use the CLT to find the probability that the **mean** number of customers per 10 minutes, that day, is more than 3.5.

---

## Section B: Confidence intervals

**B6 🟢** A random sample of 25 has x̄ = 72. σ = 10. Find a 95% confidence interval for μ.

**B7 🟡** For the same sample, find the 90% and 99% intervals. Put all three on one number line.

**B8 🟡** Zarak weighs 64 of Haji Rahim's "10 kg" flour bags: x̄ = 9.85 kg, s = 0.4 kg. Find a 95% CI for the mean weight of all his flour bags. What does it suggest?

**B9 🟠** σ = 12. How big a sample do you need for a 95% CI with a margin of error of (a) 2; (b) 1?

**B10 🟠** In a survey of 120 lambs from farms across Buner, 18 were twins. Find a 95% CI for the proportion of twins among all Buner lambs.

---

## Section C: Understanding intervals

**C11 🟢** Which interval is **wider**, and why? (a) A 90% or a 99% interval from the same sample. (b) A 95% interval from n = 50 or from n = 200 (same σ).

**C12 🟢** A 95% CI for μ is (48, 56), with σ = 10. Find x̄, the margin of error, and n.

**C13 🟡** Laila's 95% CI for the mean height of the children at her school is (121.4, 128.6) cm. Which of these statements are right, and which are wrong? Explain each.
(a) "95% of the children are between 121.4 and 128.6 cm."
(b) "There's a 95% chance that μ is between 121.4 and 128.6."
(c) "If many people took random samples of 30 and made intervals this way, about 95% of their intervals would contain μ."
(d) "If Laila measured 120 children instead of 30, the interval would be about half as wide."

**C14 🟡** **Chacha's power banks.** n = 36, x̄ = 8 600 mAh, s = 900 mAh. Find a 95% CI for the mean capacity. Is the label "10 000 mAh" believable? Write a sentence for Chacha.

**C15 🟠** All 100 of Bibi's eggs: x̄ = 56.0 g. 25 of her sister's eggs: x̄ = 54.2 g. Use σ = 5 for both. Find a 95% CI for each mean. Do they overlap? Can you say her sister's hens lay lighter eggs?

---

## Section D: Mixed

**D16 🟢** A newspaper poll asks 400 people a yes/no question, and half say yes. Find the margin of error for a 95% interval. Write it as a percentage.

**D17 🟡** Haji Rahim's sugar bags are N(1012, 5²). The inspector weighs 4 bags. Find (a) P(the mean of the 4 is under 1005 g); (b) P(at least one of the 4 bags is under 1000 g).

**D18 🟡** Zarak's bus waits are U(0, 20): μ = 10, σ = 5.77. Over 50 mornings, find the probability that his mean wait is less than 9 minutes. Between which two values should 95% of such 50-morning means be?

**D19 🟠** How many lambs would Baba need to weigh to get a **99%** confidence interval for the mean weight with a margin of error of 0.1 kg? (σ = 0.5 kg.)

**D20 🔴** **The two books.** This spring's 20 lambs: x̄ = 3.91 kg, σ = 0.48 kg. The old book's 12 lambs: x̄ = 3.35 kg, σ = 0.42 kg.
(a) Find a 95% CI for the mean weight of lambs **now**, and for lambs **forty years ago**.
(b) Draw both on one number line. Do they overlap?
(c) What do they suggest about Baba's big question?
(d) Give **two** reasons to be careful before saying "the lambs are definitely bigger". (Hints: Day 2 Part 4; Week 1.)

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Sample means | A1 to A5 | /5 |
| B: Confidence intervals | B6 to B10 | /5 |
| C: Understanding intervals | C11 to C15 | /5 |
| D: Mixed | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 Parts 2 to 4 and Day 2 Parts 1 to 3, then redo those problems.
- **0 to 5:** go back to the worked examples, and write "SD(X̄) = σ ÷ √n = ..." every time.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every sample-mean question: SD(X̄) = σ ÷ √n written first.
- [ ] Every interval: SE, margin, interval, sentence.
- [ ] Every sample size: rounded up.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Check the interval with a picture.** After you make an interval, draw it on a number line with x̄ in the middle. Mark anything the question cares about: a label ("10 000 mAh"), a target ("10 kg"), another interval. Is it inside or outside? Most interval questions end with "what does this suggest?", and the picture gives you the answer before you write it.

## Study tip

**Explain it to someone who wasn't there.** Tonight, explain to someone at home what "95% confident" means, using Shahzeb's five samples and the one that missed. If they look confused, try again with a different example. If you can explain it in under a minute, you understand it. If you can't, re-read Day 2 Part 2.

---

## Connections: how today links to everything else

- **Days 1 to 3:** sample means, the CLT, confidence intervals, and the thousand samples.
- **Week 11:** the Poisson and uniform as populations for the CLT (A5, D18).
- **Week 12:** the normal table and Haji Rahim's sugar (D17).
- **Week 1:** random samples and measurement bias (D20).
- **Week 14:** C14 and D20 are nearly hypothesis tests already. Next week gives them their proper names: **null hypothesis**, **p-value**, **significance**.

## End of Statistics, Chapter 64

On Saturday, Chacha put a new sign in his shop window, next to the honest power banks. Faheem had made it on the shop computer, with a border of little lightning bolts:

**WE TEST WHAT WE SELL.**

Under it, smaller: *36 power banks tested. Mean 8 000 mAh or more. Ask to see the numbers.*

"Is that true?" Zarak asked. "Did you test the new ones?"

"Thirty-six of them," said Faheem. "Three nights. Mean 8 240. SD 310." He grinned. "I made the interval myself. 8 139 to 8 341. The whole thing's above eight thousand."

Zarak checked it in his head. 1.96 × 310 ÷ 6 = 101. 8 240 ± 101. Right.

"Who taught you that?"

Faheem looked at the counter, where Zarak's receipt with the first interval was still stuck with tape beside the till.

"The receipt," he said.

---

## A word for you before you sleep

Twenty problems on sample means and confidence intervals: eggs, lambs, sugar, flour, buses, power banks, and the two flock books side by side. You've used σ ÷ √n, the CLT, intervals for means and proportions, and sample sizes, and you've put a number on "how sure". Tomorrow, the quiz. Next week, Baba's question.

---

## Notes (hard words explained)

- **[N1] Power bank:** a small battery you charge from the electricity, and then use to charge your phone when there's no electricity.
- **[N2] mAh (milliamp-hour):** a measure of how much electricity a battery can hold. A bigger number means it can charge your phone more times.
