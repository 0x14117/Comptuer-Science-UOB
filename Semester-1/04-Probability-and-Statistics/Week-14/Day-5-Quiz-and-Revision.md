# Statistics Week 14, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md), a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on hypothesis tests. And Sheep Strength.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **correlation and regression**: when two things go together (a ewe's weight and her lamb's), how strongly, and can one predict the other? And Baba's second question: **why** are the lambs bigger?

## Our story: Not proven (Statistics, Chapter 70)

The quiz came back on Thursday: **23/24**.

The lost mark was on B1. He'd done everything right: H₀ and H₁, z = 1.75, the two tails, p = 0.080. Then, at the end, in a hurry, he'd written:

*0.080 > 0.05, so do not reject H₀. So the mean is 80.*

Sir Javed had crossed out the last sentence in green, and written: *Not proven ≠ innocent.*

Zarak knew it. He'd written it in Monday's study tip: never write "H₀ is true". A p-value of 0.08 didn't mean the mean **was** 80. It meant the data wasn't strong enough to say it wasn't. The jirga hadn't found the man innocent. It had found **not enough evidence**.

"Gulzar's lambs," said Sana, at break. "If you'd told him 'the powder does nothing', that would have been the same mistake."

"I told him 'not enough evidence'."

"Then you already know it," said Sana. "You just forgot to know it in the quiz."

That evening, he wrote in his mistake diary:

*Not significant means "not enough evidence". Never "H₀ is true". The jirga says "not proven", not "innocent".*

Fourteen "one things".

> **Big question for you:** "There's no evidence that it's dangerous" and "it's safe" sound almost the same, but they're very different. Can you think of a time when someone said "there's no evidence" and people heard "it's proved"? Why do people so often confuse "we haven't shown it" with "it isn't true"?

---

## Part 1: Revision (20 minutes)

### Week 14 in one page

| Day | The big ideas |
|---|---|
| 1 | **H₀**: nothing changed (=). **H₁**: >, < or ≠. **p-value** = P(a result at least as extreme \| H₀). **p ≤ α (0.05): reject H₀, significant.** p > α: not enough evidence (never "H₀ is true"). **Five steps:** hypotheses, α, test statistic, p-value, conclusion in words. **z = (x̄ − μ₀) ÷ (σ/√n).** One tail or two (double it). Decide **before** looking. Two-tailed 5% test ↔ 95% CI. The jirga. Wolves: 7 notches p = 0.073; 8 notches p = 0.031. |
| 2 | **Critical values:** 1.645, 1.96, 2.326, 2.576. **Type I** = reject a true H₀ (P = α); **Type II** = miss a real change. Bigger n reduces both. **Proportion:** z = (p̂ − p₀) ÷ √(p₀(1 − p₀)/n). **Two means:** z = (x̄₁ − x̄₂) ÷ √(σ₁²/n₁ + σ₂²/n₂). Lambs: z = 3.46, p < 0.001. A test shows a difference is real, not **why**. "On which scale?" |
| 3 | Hook scale: mean error −0.05 kg, z = −1.22, p = 0.22: no evidence of bias; 95% CI (−0.13, 0.03). Worst case: difference 0.43, z = 2.65, p = 0.004. Ewes only: z = 3.58. Brass cards back to 1986. **The lambs are heavier, by about half a kilo.** `test.py`: shuffling gives p ≈ 0.0015. |
| 4 | 20 problems. Sheep Strength: three photographs prove nothing. Gulzar's lambs: p = 0.17. A proper test: two groups **chosen at random**. How many? Compared with what? Chosen how? |

### Quick self-test (out loud)

1. What do H₀ and H₁ say? Which one has the "="?
2. What is a p-value, in words?
3. What do you decide if p = 0.03 at the 5% level? If p = 0.3?
4. Why must you never write "H₀ is true"?
5. When is a test one-tailed, and when two-tailed? When do you decide?
6. What are the critical values for 5%, one-tailed and two-tailed?
7. What are Type I and Type II errors? Which one has probability α?
8. Write the test statistics for a mean, a proportion, and two means.

### Your mistake diary

Read it from the first page. Thirteen weeks, thirteen "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and the normal table. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. The null hypothesis usually says
   (a) something has changed  (b) nothing has changed  (c) the sample mean equals μ  (d) p = 0.05
2. A p-value is
   (a) the probability that H₀ is true  (b) the probability of a result at least as extreme as yours, if H₀ is true  (c) the significance level  (d) the probability that H₁ is true
3. In a test at the 5% level, p = 0.02. You should
   (a) reject H₀  (b) not reject H₀  (c) say H₀ is true  (d) say H₁ is proved
4. The critical values for a two-tailed z-test at 5% are
   (a) ±1.645  (b) ±1.96  (c) ±2.326  (d) ±2.576
5. A Type I error is
   (a) rejecting H₀ when it's true  (b) not rejecting H₀ when it's false  (c) a calculation mistake  (d) using the wrong table
6. The probability of a Type I error is
   (a) α  (b) 1 − α  (c) the p-value  (d) 0
7. In a two-tailed test, the area in one tail is 0.03. The p-value is
   (a) 0.03  (b) 0.015  (c) 0.06  (d) 0.97
8. The standard error for comparing two means is
   (a) σ₁/√n₁ + σ₂/√n₂  (b) √(σ₁²/n₁ + σ₂²/n₂)  (c) √(σ₁²/n₁ − σ₂²/n₂)  (d) (σ₁ + σ₂)/√(n₁ + n₂)

### Part B: Short answers (10 marks, 2 each)

1. H₀: μ = 80, H₁: μ ≠ 80. σ = 12, n = 36, x̄ = 83.5. Test at the 5% level.
2. Chacha's phone normally rings as Po(2) an hour. One hour, it rings 6 times. Test at 5% whether the rate has gone up. (For Po(2), P(X ≥ 6) = 0.0166.)
3. A dice is rolled 120 times and gives 30 sixes. Test at 5% whether it gives too many sixes.
4. Group 1: n = 50, x̄ = 24, s = 5. Group 2: n = 50, x̄ = 22, s = 6. Test at 5% whether group 1's mean is bigger.
5. A new medicine is tested. H₀: "the new medicine is no better than the old one". Describe a Type I error and a Type II error in words.

### Part C: Haji Rahim's flour (6 marks)

Haji Rahim sells "10 kg" bags of flour. Zarak weighs a random sample of 64: x̄ = 9.85 kg, s = 0.4 kg.

(a) Write H₀ and H₁, to test whether the bags are light on average. (1 mark)
(b) Find the test statistic z. (1 mark)
(c) Find the p-value, and write a conclusion in words. (1 mark)
(d) Haji Rahim starts filling the bags with the digital scale and a spoon. A new random sample of 64 has x̄ = 9.97 kg, s = 0.4 kg. Do the test again, and write a conclusion. (1 mark)
(e) In (d), could Zarak be making a Type II error? Explain what that would mean, and how he could make it less likely. (2 marks)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer without a sentence, where one is asked for, loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 14, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 15 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, with all five steps |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 14** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the fourteenth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 14 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 14 in the README, and put a stone in the jar.

## Skill tip

**Two conclusion sentences, ready to copy.** Learn these two by heart, and fill in the gaps:
- **Reject:** "At the 5% level, there **is** evidence that [H₁ in words]."
- **Don't reject:** "At the 5% level, there is **not enough** evidence that [H₁ in words]."
Notice that both talk about **H₁**, and both say "evidence". Neither says "proved" or "true".

## Study tip

**Add tests to your distribution card.** Under each distribution, add its test: Binomial (P(X ≥ x) from B(n, p₀)), Poisson (P(X ≥ x) from Po(λ₀)), Normal (z for a mean, a proportion, or two means). On the back, write the five steps and the two conclusion sentences. That card is now most of the course.

---

## Connections: how today links to everything else

- **Week 1:** Baba's big question, and Bibi's "you only remember the big ones". Answered.
- **Week 9:** P(data | H₀) is not P(H₀ | data).
- **Weeks 10 to 13:** every distribution you've learned now has a test.
- **Week 15:** correlation and regression: why the lambs might be heavier.
- **Week 16:** the final test.
- **Computer science:** "not enough evidence" is how software teams decide **not** to ship a new feature: if the test can't show it's better, they keep the old one.

## End of Statistics, Chapter 70

On Saturday, Baba took the eleven exercise books out of the tin trunk again, and laid them on the table in a row, the oldest on the left.

He'd asked Zarak for something, and Zarak had done it, carefully, in his best handwriting, on a clean page from the back of his Statistics notebook. Baba took a pot of glue from the shelf, and glued the page inside the front cover of this spring's book.

It said:

*Are the lambs bigger than forty years ago?*
*Yes. By about half a kilo.*
*Tested on the hook scale (checked by the government every year from 1986 to 2005, and by Zarak in 2026).*
*Ewes against ewes: also yes.*
*p-value: less than 1 in 1000.*
*Why? Not known yet.*

Under it, in Baba's own slow capital letters, the first thing Zarak had ever seen him write in the books himself:

**MY FATHER'S LAMBS WERE GOOD LAMBS.**

He closed the book and put it in the trunk, on top of the others.

That evening, Shahzeb chose the fourteenth stone for the jar. He'd been looking for days, down by the stream. He held it up: a stone with a thin white line all the way round it, like a ring.

"Why that one?" asked Laila.

"It's from the place where Dada[N1] used to wash the sheep," said Shahzeb. "Baba showed me." He put it in the jar, very carefully, next to the dark stone from the vet's letter. "It's an old stone. For the old lambs."

---

## A word for you before you sleep

Fourteen weeks. This week, you learned the hypothesis test: the jirga of statistics. Assume nothing has changed, ask how surprising the data is, and only say "something has changed" when it would be very surprising. You learned the two mistakes, tests for means, proportions and two samples, and the most important sentence in statistics: "not enough evidence" is not the same as "no". And you answered the question Baba asked in Week 1. Next week, the question he asked this week: why?

---

## Notes (hard words explained)

- **[N1] Dada:** grandfather (your father's father), in Urdu.
