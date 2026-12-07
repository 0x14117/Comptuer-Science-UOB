# Statistics Week 14, Day 1: Hypothesis Tests

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md)

---

## Yesterday, today, tomorrow

- **Last week:** sample means (σ ÷ √n), the central limit theorem, and confidence intervals.
- **Today:** the **hypothesis test**: a careful way to answer "is this just chance, or has something really changed?" The **null hypothesis**, the **p-value**, the **significance level**, one tail or two, and the five steps of every test.
- **Tomorrow:** critical values, two kinds of mistake, tests for a proportion, and **comparing two means**: the old lambs and the new.

## Our story: Innocent until proven guilty (Statistics, Chapter 66)

On Sunday, Sir Javed came to the house.

He had never come before. He came up the path in his old shoes, with his clipboard under his arm and the pencil on its string, and Bibi saw him from the window and was so surprised that she put the kettle on twice.

He had come for the tin trunk.

Baba brought it out from under the bed: green, dented, tied with string. He opened it, and took out the eleven exercise books, one by one, and put them on the table in a row, the oldest on the left. The first one was his father's, in someone else's handwriting, because his father couldn't write. The last one was this spring's.

Sir Javed turned the pages of the oldest book very slowly, the way Baba had turned the wolf sticks.

"Fourteen weeks ago," he said to Baba, "you asked a question, and Zarak brought it to my classroom. Are your lambs bigger than they used to be?"

"And my wife said I only remember the big ones."

"She was right to say it." Sir Javed smiled at Bibi, who was pretending not to listen from the stove. "Memory is a biased sample. So we don't use memory. We use these." He tapped the books. "But even with the books, there's a problem. Lambs are different every year. Some springs are good, some are bad. So even if **nothing** had changed, this spring would be a bit different from forty years ago, just by chance. The question is: is it **more** different than chance could make it?"

Baba frowned. "How do you decide that?"

"The way a good jirga[N1] decides." Sir Javed put the book down. "When a man is accused, the jirga doesn't start by believing he's guilty. It starts by assuming he's **innocent**. Then it looks at the evidence. If the evidence would be very, very strange for an innocent man, the jirga says: guilty. If the evidence could easily happen to an innocent man, the jirga says: not proven. Not 'innocent'. Just: not enough evidence."

He turned to Zarak. "In statistics, the innocent man is called the **null hypothesis**. 'Nothing has changed. The lambs are the same.' This week, Zarak will put it on trial."

Baba looked at Zarak, then at the eleven books, then at Sir Javed.

"And if it's guilty?"

"Then your lambs are bigger," said Sir Javed. "And your wife owes you an apology."

From the stove, Bibi said, without turning round, "We'll see."

> **Big question for you:** A good jirga, or a court, assumes a person is innocent until the evidence is strong. Why is that a good rule? What would go wrong if they assumed guilty until proven innocent? Can you think of a time when you assumed something about a person before you had evidence, and turned out to be wrong?

---

## Today's goals

By the end of today you can:

1. Write a **null hypothesis H₀** and an **alternative hypothesis H₁**.
2. Explain what a **p-value** is.
3. Use a **significance level** (usually 5%) to decide.
4. Choose a **one-tailed** or **two-tailed** test.
5. Do a **z-test for a mean**, in five steps, and write the conclusion in words.

---

## Part 1: The idea

A **hypothesis test** asks: **if nothing has changed, how surprising is what we saw?**

> - The **null hypothesis H₀**[N2] ("H nought") says **nothing has changed**, or there's **no effect**. It's the "innocent" starting point.
> - The **alternative hypothesis H₁** says **something has changed**: what we suspect, or want to show.
> - The **p-value** is the probability of getting a result **at least as extreme** as ours, **if H₀ is true**.

A **small** p-value means: "if nothing had changed, this would be very strange". So we **reject H₀**: we have evidence that something has changed.

A **large** p-value means: "this could easily happen by chance". So we **do not reject H₀**: not enough evidence. (Not "H₀ is true"! Just "not proven".)

How small is small? We decide **before** we look, and call it the **significance level α**[N3]. The usual choice is **5% (α = 0.05)**.

> **p-value ≤ α:** reject H₀. The result is **significant** at the 5% level.
> **p-value > α:** do not reject H₀. The result is **not significant**.

---

## Part 2: You've done one already

Remember Week 11, Day 3: seven wolf visits in the first three weeks of winter. Normally, λ = 1.2 a week, so 3.6 for three weeks.

**Step 1: hypotheses.** Let X = visits in 3 weeks.
```
H₀: λ = 3.6   (the wolves are the same as usual)
H₁: λ > 3.6   (the wolves are coming more often)
```

**Step 2: significance level.** α = 0.05.

**Step 3: assume H₀.** Then X ~ Po(3.6).

**Step 4: p-value.** We saw 7. "At least as extreme" means 7 **or more** (more is further from what H₀ expects):
```
p = P(X ≥ 7) = 0.073
```

**Step 5: decide, and say it in words.** 0.073 > 0.05. **Not significant.**
"At the 5% level, there isn't enough evidence that the wolves are coming more often. Seven visits in three weeks could happen by chance about 7 times in 100."

Then Baba saw an **eighth** notch. p = P(X ≥ 8) = 0.031 < 0.05. **Significant.**
"At the 5% level, there is evidence that the wolves are coming more often than usual."

And they were: the old, hungry wolf.

> 💭 **Pause and think:** Baba built the wall higher after **seven** notches, before the result was significant. Was he wrong to? (Hint: what did it cost to build the wall, and what would it cost to lose a lamb? A test tells you about evidence. It doesn't tell you what to do.)

---

## Part 3: The five steps

Every test in this course has the same five steps:

> 1. **Hypotheses:** H₀ (nothing changed: a number for the parameter) and H₁ (>, <, or ≠).
> 2. **Significance level:** α (usually 0.05).
> 3. **Test statistic:** assume H₀, and work out how far the data is from what H₀ expects.
> 4. **p-value:** the probability of a result at least as extreme as yours, if H₀ is true.
> 5. **Conclusion:** compare p with α, then **say what it means**, in context, in words.

The conclusion always has two parts: the decision ("reject H₀" or "do not reject H₀"), and a sentence about the real thing ("there is evidence that Haji Rahim's bags are lighter than 1012 g on average").

---

## Part 4: The z-test for a mean

To test a mean, use last week's fact: if H₀ is true, X̄ ~ N(μ₀, σ²/n). So:

> ```
>          x̄ − μ₀
>   z  =  ─────────
>          σ ÷ √n
> ```
> μ₀ is the mean that H₀ claims. If σ isn't known and n is large, use s.

### Worked example 1: the inspector's ten bags

Haji Rahim says his sugar bags have mean **1012 g** now (with the spoon), σ = 5 g. The inspector weighs 10 bags: x̄ = **1009 g**. Is there evidence that the bags are lighter than Haji Rahim says?

**Step 1.**
```
H₀: μ = 1012   (Haji Rahim is right)
H₁: μ < 1012   (the bags are lighter)
```
**Step 2.** α = 0.05.

**Step 3.**
```
SD(X̄) = 5 ÷ √10 = 1.581
z = (1009 − 1012) ÷ 1.581 = −1.90
```
**Step 4.** H₁ says "less than", so the extreme results are the **low** ones:
```
p = P(Z ≤ −1.90) = 1 − Φ(1.90) = 1 − 0.9713 = 0.0287
```
**Step 5.** 0.0287 < 0.05: **reject H₀**. "At the 5% level, there is evidence that Haji Rahim's sugar bags weigh less than 1012 g on average. Maybe the spoon is being used less carefully on busy days."

### Worked example 2: the Wagon poster

The poster says the Wagon to Mingora takes **45 minutes**. Zarak timed 40 trips: x̄ = 52, s = 7.

```
H₀: μ = 45      H₁: μ > 45      α = 0.05

SE = 7 ÷ √40 = 1.107
z = (52 − 45) ÷ 1.107 = 6.32
p = P(Z ≥ 6.32) ≈ 0   (far off the end of the table)
```

**Reject H₀.** "There is very strong evidence that the mean trip takes longer than 45 minutes."

> 💭 **Pause and think:** In worked example 1, H₁ was "<". In worked example 2, it was ">". Who decides which way H₁ points, and **when**? Why would it be cheating to look at the data first, and then choose?

---

## Part 5: One tail or two?

- **One-tailed:** H₁ says the change goes **one way** (μ > μ₀, or μ < μ₀). The p-value is the area in **one** tail.
- **Two-tailed:** H₁ says there's a change, but we don't know which way: **μ ≠ μ₀**. Extreme results in **either** direction count. The p-value is the area in **both** tails: **double** the one-tail area.

```
  One-tailed (H₁: μ > μ₀)           Two-tailed (H₁: μ ≠ μ₀)
          ___                               ___
      _--     --_                       _--     --_
    _/           \_                   _/           \_
 __/              |░\__            __/░|            |░\__
 ─────────────────┼────            ────┼────────────┼────
                  z                   −z            z
     p = one tail                p = both tails = 2 × one tail
```

Choose **before** you look at the data. Use one tail only if you have a reason, before the data, to expect a change in one direction.

### Worked example 3: Bibi's sister's eggs

Are Bibi's sister's eggs **different** from Bibi's (μ = 56, σ = 5)? No reason to expect heavier or lighter, so two-tailed. Sample: n = 25, x̄ = 54.2.

```
H₀: μ = 56      H₁: μ ≠ 56      α = 0.05

SE = 5 ÷ √25 = 1
z = (54.2 − 56) ÷ 1 = −1.80
One tail: P(Z ≤ −1.80) = 1 − 0.9641 = 0.0359
p = 2 × 0.0359 = 0.0718
```

0.0718 > 0.05: **do not reject H₀**. "At the 5% level, there isn't enough evidence that Bibi's sister's eggs have a different mean weight."

Notice: last week, the 95% CI for her sister's eggs was (52.24, 56.16). It **contains** 56. That's not a coincidence:

> A **two-tailed test at 5%** rejects H₀ exactly when μ₀ is **outside** the **95% confidence interval**.

Tests and intervals are two ways of looking at the same thing.

---

## Summary (read twice)

- **H₀:** nothing has changed (a number). **H₁:** something has (>, <, or ≠).
- **p-value:** P(a result at least as extreme as ours | H₀ true).
- **p ≤ α (0.05): reject H₀, significant.** p > α: do not reject H₀ ("not enough evidence", **not** "H₀ is true").
- **Five steps:** hypotheses, α, test statistic, p-value, conclusion **in words**.
- **z-test for a mean:** z = (x̄ − μ₀) ÷ (σ ÷ √n).
- **One-tailed** (> or <): one tail. **Two-tailed** (≠): double it. Decide **before** looking.
- Two-tailed 5% test ↔ 95% CI: reject exactly when μ₀ is outside the interval.
- Wolves: 7 in 3 weeks: p = 0.073, not significant. 8: p = 0.031, significant.

## Checklist: tick when done

- [ ] Can explain H₀, H₁ and the p-value, using the jirga.
- [ ] Redid the wolf test in five steps, for 7 and for 8 notches.
- [ ] Did the z-test for Haji Rahim's sugar, and wrote the conclusion in words.
- [ ] Did the Wagon test.
- [ ] Did the two-tailed test for the sister's eggs, and checked it against last week's CI.
- [ ] Did the revision questions.

## Skill tip

**Write H₀ and H₁ with a symbol and a sentence.** "H₀: μ = 1012 (Haji Rahim's bags average 1012 g)". "H₁: μ < 1012 (they average less)". The symbol is for the maths; the sentence is to make sure you know what you're testing. And when you write the conclusion, use the H₁ sentence: "there is evidence that ..." or "there is not enough evidence that ...".

## Study tip

**Never write "H₀ is true" or "proved".** A test can only say "evidence against H₀" or "not enough evidence". It never proves anything. Look through today's examples, and check that every conclusion uses words like "evidence", "suggests", or "not enough evidence". Make it a habit now, and examiners will love you.

---

## Revision questions

1. Write H₀ and H₁ (in symbols and words) for each: (a) Chacha wants to know if his power banks hold less than 10 000 mAh on average. (b) Sana wants to know if her walk to college takes more than 25 minutes on average. (c) Laila wants to know if the mean height of the children at her school is different from 125 cm.
2. A test gives p = 0.03. What do you decide at the 5% level? At the 1% level? Explain in words what p = 0.03 means.
3. X ~ Po(2) normally. One week, X = 6. Test at 5% whether the rate has gone up. (P(X ≥ 6) for Po(2) is 0.0166.)
4. A machine fills bags with mean 500 g and σ = 8 g. A sample of 16 bags has x̄ = 496 g. Test at 5% whether the mean has gone **down**.
5. Bibi's eggs: μ = 56, σ = 5. A sample of 36 eggs from a new hen has x̄ = 57.5 g. Test at 5% whether the new hen's eggs have a **different** mean (two-tailed).
6. Imran says: "The p-value was 0.4, so H₀ is true." What's wrong with this?
7. A 95% CI for a mean is (48.2, 53.6). Without calculating, would a two-tailed 5% test reject H₀: μ = 50? H₀: μ = 55? Why?

## Homework

**Put something on trial.** Think of a claim you've heard: "this shop's bread is always under weight", "the 9 o'clock bus is always late", "it always rains on Fridays". Write H₀ and H₁ for it. Then decide what data you'd collect, how much, and how you'd collect it randomly. (You don't have to collect it, unless you want to.)

---

## Connections: how today links to everything else

- **Week 1:** Bibi's "you only remember the big ones": memory is a biased sample. Tests use data instead.
- **Week 5:** "more than 2 SDs from the mean is unusual". A z-test is the careful version of that rule.
- **Week 9:** Bayes and the vet's test. A hypothesis test asks P(data | H₀); Bayes asks P(H₀ | data). Which way round, again!
- **Week 11:** the wolf sticks: your first hypothesis test, without the name.
- **Week 13:** σ ÷ √n and confidence intervals.
- **Computer science:** every time a company tries a new version of an app on some users, they use a hypothesis test to decide if it's really better, or just lucky. It's called **A/B testing**.

## End of Statistics, Chapter 66

Sir Javed stayed for tea, and then for dinner, because Bibi wouldn't let him leave without it. After dinner, he and Baba sat by the stove with the oldest exercise book between them, and Baba told him about each lamb in it, the ones he could remember: the black ram, the twins, the one that was born in a snowstorm and lived in the kitchen for a week.

Zarak listened from the table, where he was doing the revision questions.

When Sir Javed finally stood up to leave, it was dark, and Zarak walked him down the path with the torch.

At the gate, Sir Javed stopped.

"Your grandfather loves those books," he said.

"His father started them."

"I know." Sir Javed looked back at the house, at the yellow window. "Be careful with this test, Zarak. Whatever it says, say it honestly. And say it kindly." He put his clipboard under his arm. "A man's memory of his father's lambs is not a hypothesis. It's a memory. The test is about the lambs. Not about him."

Zarak nodded.

He watched the torchlight go down the road until it turned the corner. Then he went back inside, where Baba was putting the eleven books back in the tin trunk, very carefully, the oldest one on the bottom.

---

## A word for you before you sleep

Today you learned the logic of a hypothesis test: assume nothing has changed (H₀), ask how surprising the data would be (the p-value), and reject H₀ only if it would be very surprising (p ≤ 0.05). You did z-tests for a mean, one-tailed and two-tailed, and saw that tests and confidence intervals agree. And you met the hardest part of statistics: saying what you found, honestly and kindly. Tomorrow: the old lambs against the new.

---

## Notes (hard words explained)

- **[N1] Jirga:** a gathering of elders in Pashtun communities, which meets to settle disputes and make decisions.
- **[N2] Null:** "nothing" or "zero". The null hypothesis says there's no change, no difference, no effect.
- **[N3] Alpha (α):** the first letter of the Greek alphabet. In tests, α is the significance level: how small the p-value must be before we reject H₀.
