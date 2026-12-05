# Statistics Week 14, Day 2: Errors, Proportions and Two Samples

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md)

---

## Yesterday, today, tomorrow

- **Yesterday:** the logic of a test: H₀, H₁, the p-value, α = 0.05, one or two tails, five steps, and the z-test for a mean.
- **Today:** **critical values**; the two kinds of **mistake** a test can make; a test for a **proportion**; and a test to **compare two means**. Then the old lambs and the new, on trial.
- **Tomorrow:** the data lab: is it the lambs, or the hook scale?

## Our story: The trial (Statistics, Chapter 67)

On Monday evening, after dinner, Zarak put the trial on the kitchen table.

Two columns of numbers. On the left, the old book: twelve lambs, forty years ago. On the right, this spring: twenty. Baba sat on one side of the table, and Bibi, after she'd finished the dishes, sat on the other, and Laila and Shahzeb sat on the floor because the jirga was full.

"The null hypothesis," said Zarak, "is that nothing has changed. The lambs today are the same as the lambs then. Any difference is just chance: good springs and bad springs."

"Innocent," said Shahzeb, who had been listening on Sunday.

"Innocent. The alternative is Baba's: the lambs are bigger now."

He did the calculation slowly, out loud, writing every line. The difference between the two means: 3.91 − 3.35 = **0.56 kg**. How much would two means like this wobble, by chance? He worked out the standard error: **0.162 kg**. So the difference was 0.56 ÷ 0.162 = **3.46** standard errors.

He looked it up in the table. The table stopped at 3.09.

"Off the end," he said. "The p-value is less than one in a thousand."

There was a silence.

"So," said Baba, slowly. "Guilty."

"If the null hypothesis were true, if the lambs were the same, then getting a difference this big by chance would happen less than once in a thousand springs." Zarak put his pencil down. "So we reject it. The lambs **are** heavier. On the scale."

Baba sat back in his chair. He looked at Bibi.

Bibi had been very quiet. Now she said, "On **which** scale?"

Zarak had been waiting for that. "That's the question," he said. "The old lambs were weighed on Haji Rahim's hook scale. The new ones on Chacha's digital scale. If the hook scale read low, forty years ago..."

"Then the test is about the scales," said Bibi. "Not the lambs."

"Then we test the scale," said Zarak. "Tomorrow."

Baba looked from one of them to the other. Then, for the first time Zarak could remember, he laughed out loud at the kitchen table, a real laugh, with his head back.

"Forty-five years," he said to Bibi, "and you still won't let me win."

> **Big question for you:** The test said "guilty" with a p-value under 0.001, and Bibi still asked "on which scale?" A tiny p-value can't fix a problem with how the data was **collected**. Can you think of other times when the numbers were careful, but the way they were collected was wrong? Why is it so easy to trust a number more than you should?

---

## Today's goals

By the end of today you can:

1. Use **critical values** and the **critical region** to decide a test.
2. Explain a **Type I error** and a **Type II error**, with examples.
3. Do a z-test for a **proportion**.
4. Do a z-test to **compare two means**.
5. Explain why a significant result doesn't prove the **reason** for a difference.

---

## Part 1: Critical values

Instead of finding the p-value, you can compare z with a **critical value**: the z where the p-value would be exactly α. If z is beyond it, it's in the **critical region**[N1], and you reject H₀.

| | α = 0.05 | α = 0.01 |
|---|---|---|
| **One-tailed** (H₁: >) | z > 1.645 | z > 2.326 |
| **One-tailed** (H₁: <) | z < −1.645 | z < −2.326 |
| **Two-tailed** (H₁: ≠) | z < −1.96 or z > 1.96 | z < −2.576 or z > 2.576 |

```
  One-tailed, 5%                        Two-tailed, 5%
          ___                                   ___
      _--     --_                           _--     --_
    _/           \_                       _/           \_
 __/            |░░\__                 __/░░|         |░░\__
 ───────────────┼──────                ─────┼─────────┼─────
              1.645                       −1.96      1.96
         reject if z is here         reject if z is in either tail
```

Yesterday's sugar test: z = −1.90, one-tailed (<). Critical value −1.645. Is −1.90 beyond it? Yes: **reject H₀**. Same answer as the p-value (0.0287 < 0.05). Both methods always agree.

---

## Part 2: Two kinds of mistake

A test can go wrong in two ways:

| | H₀ is really true | H₀ is really false |
|---|---|---|
| **We reject H₀** | **Type I error**[N2]: a false alarm | Correct |
| **We don't reject H₀** | Correct | **Type II error**: a missed change |

- **Type I error:** we say "something has changed" when it hasn't. The jirga finds an innocent man guilty. If H₀ is true, this happens with probability **α**: 5 times in 100. (Like sample 4 in the egg lab: an unlucky sample.)
- **Type II error:** we say "not enough evidence" when something really has changed. The jirga lets a guilty man go.

You've met these before, in Week 9: the vet's test. Torn Ear's first test said **positive** when she was healthy: a false positive, like a Type I error. A test that says "negative" for a sick sheep is a false negative, like a Type II error.

**The trade-off.** Make α smaller (1% instead of 5%), and you get fewer false alarms but more missed changes. The only way to make **both** mistakes rarer is a **bigger sample**.

> 💭 **Pause and think:** For each, which error would be worse? (a) Testing whether a new medicine is better than the old one. (b) Testing whether the wolves are coming more often. (c) Testing whether a man is guilty. Does the answer change what α you'd choose?

---

## Part 3: A test for a proportion

To test a proportion p, use the sample proportion p̂ and the SE **from H₀**:

> ```
>              p̂ − p₀
>   z  =  ─────────────────
>          √(p₀(1 − p₀) ÷ n)
> ```
> Use it when n p₀ and n(1 − p₀) are both at least 5.

(We use p₀, not p̂, in the SE, because we're assuming H₀ is true.)

### Worked example 1: is Shahzeb's cup honest?

Week 6: Shahzeb's cup had 20 slips, 9 of them rams. So if the cup is fair, P(ram) = 9/20 = 0.45. In 400 picks, he got 184 rams: p̂ = 0.46. Is there evidence that the cup isn't fair?

```
H₀: p = 0.45   (the cup is fair)
H₁: p ≠ 0.45   (it isn't)        α = 0.05, two-tailed

SE = √(0.45 × 0.55 ÷ 400) = √0.000619 = 0.0249
z = (0.46 − 0.45) ÷ 0.0249 = 0.40
p = 2 × (1 − Φ(0.40)) = 2 × (1 − 0.6554) = 0.689
```

0.689 > 0.05: **do not reject H₀**. "There is no evidence that Shahzeb's cup is unfair." In Week 6, he said "the cup is honest". The test agrees, more carefully: "no evidence that it isn't".

### Worked example 2: a third, or more?

The district council said: "Only about a third of Buner's children walk more than 30 minutes to school." A survey of 300 children, chosen at random from schools across Buner, found **121** who did. Test at 5% whether the proportion is more than a third.

```
H₀: p = 1/3      H₁: p > 1/3      α = 0.05

p̂ = 121 ÷ 300 = 0.403
SE = √((1/3) × (2/3) ÷ 300) = √0.000741 = 0.0272
z = (0.403 − 0.333) ÷ 0.0272 = 2.57
p = 1 − Φ(2.57) = 1 − 0.9949 = 0.0051
```

0.0051 < 0.05: **reject H₀**. "There is strong evidence that more than a third of Buner's children walk more than 30 minutes to school."

Compare: Laila's 25 children gave p̂ = 0.44, an even **bigger** difference from a third. But with n = 25, z = 1.13 and p = 0.13: **not significant**. Small samples can miss real changes: a **Type II error**, perhaps. That's why the bigger survey matters.

---

## Part 4: Comparing two means

Often, there's no μ₀ to compare with. Instead, there are **two** samples, and the question is: are their means **different**?

> **H₀: μ₁ = μ₂** (no difference). The test statistic:
> ```
>              x̄₁ − x̄₂
>   z  =  ─────────────────────
>          √(σ₁²/n₁ + σ₂²/n₂)
> ```
> The bottom is the standard error of the **difference**: you **add the variances**, then take the square root. (With large samples, use s₁ and s₂.)

### Worked example 3: the old lambs and the new

This spring: n₁ = 20, x̄₁ = 3.91, σ₁ = 0.48. The old book: n₂ = 12, x̄₂ = 3.35, σ₂ = 0.42. Baba said **before** we saw the data that the lambs were **bigger**, so one-tailed.

**Step 1.**
```
H₀: μ₁ = μ₂   (lambs now are the same as forty years ago)
H₁: μ₁ > μ₂   (lambs now are heavier)
```
**Step 2.** α = 0.05.

**Step 3.**
```
SE = √(0.48²/20 + 0.42²/12)
   = √(0.2304/20 + 0.1764/12)
   = √(0.01152 + 0.01470)
   = √0.02622
   = 0.162

z = (3.91 − 3.35) ÷ 0.162 = 0.56 ÷ 0.162 = 3.46
```
**Step 4.** p = 1 − Φ(3.46). The table stops at 3.09, where Φ = 0.9990. So **p < 0.001**.

**Step 5.** p < 0.05 (and even < 0.001): **reject H₀**. "There is very strong evidence that the mean **recorded** weight of Baba's lambs is higher now than forty years ago, by about 0.56 kg."

Notice the word **recorded**. The test says the **numbers in the books** are different, far more than chance could explain. It does **not** say **why**. Maybe the lambs are bigger. Maybe the old scale read low. Maybe both. A test can show that a difference is real; it can't show its cause. For that, you need to go and look (Week 11: the old wolf; Week 5: ask why).

**Two cautions about small samples:** with n = 20 and 12, statisticians would use the **t-test** (Year 2). It gives a slightly bigger p-value, but here still far below 0.001. So the conclusion doesn't change.

> 💭 **Pause and think:** Why do we **add** the two variances, even though we're **subtracting** the two means? (Hint: if both means wobble, does their difference wobble more, or less, than each one?)

---

## Summary (read twice)

- **Critical values:** one-tailed 5%: ±1.645; two-tailed 5%: ±1.96; one-tailed 1%: ±2.326; two-tailed 1%: ±2.576. Same decision as the p-value.
- **Type I error:** reject a true H₀ (false alarm), probability α. **Type II error:** miss a real change. Bigger n makes both rarer.
- **Proportion:** z = (p̂ − p₀) ÷ √(p₀(1 − p₀) ÷ n). Use p₀ in the SE.
- **Two means:** z = (x̄₁ − x̄₂) ÷ √(σ₁²/n₁ + σ₂²/n₂). **Add** the variances.
- A significant result shows a difference is **real** (not chance). It doesn't show **why**.
- Shahzeb's cup: p = 0.69, no evidence it's unfair. Buner walkers: p = 0.005. Lambs: z = 3.46, p < 0.001, but "on which scale?"

## Checklist: tick when done

- [ ] Redid yesterday's sugar test with a critical value.
- [ ] Can explain Type I and Type II errors, with the jirga and with the vet's test.
- [ ] Tested Shahzeb's cup, and the Buner walkers.
- [ ] Compared Laila's 25 children with the survey of 300, and can explain why one is significant and one isn't.
- [ ] Did the two-sample test for the lambs, and can explain why the word "recorded" matters.
- [ ] Did the revision questions.

## Skill tip

**Before the test, ask: how was the data collected?** A test assumes the data is a fair, random sample, measured the same way. Before you calculate, write one line about this: "Random? Same method? Same scale?" If the answer is no, say so in your conclusion, however small the p-value. Bibi's "on which scale?" is worth more than any z.

## Study tip

**Make a test card.** On one card, write the three tests from this week: mean (z = (x̄ − μ₀) ÷ (σ/√n)), proportion (z = (p̂ − p₀) ÷ √(p₀(1 − p₀)/n)), two means (z = (x̄₁ − x̄₂) ÷ √(σ₁²/n₁ + σ₂²/n₂)). Under them, the five steps, and the critical values table. Keep it with your distribution card.

---

## Revision questions

1. A one-tailed test (H₁: μ > μ₀) at 5% gives z = 1.80. Do you reject H₀? What if it were two-tailed?
2. A two-tailed test at 1% gives z = −2.40. Do you reject H₀? What about at 5%?
3. Explain a Type I error and a Type II error for this test: H₀: "the bridge is safe"; H₁: "the bridge is not safe". Which is worse?
4. A dice is rolled 300 times, and gives 65 sixes. Test at 5% whether the dice gives too many sixes. (p₀ = 1/6.)
5. Imran's bowling speeds: this season, 50 balls, x̄ = 112 km/h, s = 6. Last season, 40 balls, x̄ = 109 km/h, s = 7. Test at 5% whether his mean speed has gone **up**.
6. Two classes take the same test. Class A: n = 36, x̄ = 62, s = 10. Class B: n = 40, x̄ = 58, s = 12. Test at 5% whether the means are **different**.
7. In worked example 3, give two reasons, other than "the lambs really are bigger", for the difference of 0.56 kg.

## Homework

**Find a claim with numbers.** Look at a newspaper, an advert, or a packet: "30% more", "9 out of 10 dentists", "lasts 2 years". Write H₀ and H₁ to test the claim. What sample would you need? How would you make sure it was random, and measured the same way? What would a Type I error mean here, and a Type II error?

---

## Connections: how today links to everything else

- **Week 1:** measurement bias: the hook scale and the digital scale.
- **Week 6:** Shahzeb's cup, 400 picks.
- **Week 9:** false positives and negatives: Type I and Type II errors by other names.
- **Week 13:** standard errors, and Laila's walkers.
- **Yesterday:** the five steps.
- **Tomorrow:** the hook scale on trial.
- **Computer science:** spam filters make both errors: marking a real email as spam (Type I) and letting spam through (Type II). Engineers choose which to make rarer.

## End of Statistics, Chapter 67

That night, Zarak couldn't sleep.

He lay on his mattress and thought about the hook scale. It had hung outside Haji Rahim's shop for as long as anyone could remember, an iron hook on a spring, with a round brass face and a needle. In Week 4, he'd weighed a 5 kg bag of flour on it five times: 5.2, 4.8, 5.0, 5.3, 4.7. Mean 5.0. "Imprecise," Sir Javed had said, "but not biased."

But that was at five kilos. Lambs were three and four. And that was **now**. Was it the same scale forty years ago? Had the spring changed?

He heard the door creak. Baba was standing in the doorway, in the dark.

"Are you awake?"

"Yes."

Baba came and sat on the edge of the mattress, which he'd never done, not since Zarak was small.

"If it's the scale," he said, "that's all right. I'd rather know." He was quiet for a moment. "My father's lambs were good lambs. Small, maybe. But good. He walked them to Mingora market when there was no road." Another pause. "Whatever the scale says, they were good lambs."

"I know, Baba."

Baba put his hand on Zarak's head, briefly, the way he used to. Then he went back to bed.

---

## A word for you before you sleep

Today you learned critical values, the two kinds of mistake a test can make, a test for a proportion, and a test to compare two means. And you put Baba's lambs on trial: z = 3.46, p < 0.001. But you also learned the limit of every test: it can tell you a difference is real, not why. Tomorrow, the hook scale.

---

## Notes (hard words explained)

- **[N1] Critical region:** the values of the test statistic that make you reject H₀. Also called the **rejection region**.
- **[N2] Type I error, Type II error:** the names come from a 1928 paper by two statisticians, Jerzy Neyman and Egon Pearson. They just numbered the two mistakes, and the numbers stuck.
