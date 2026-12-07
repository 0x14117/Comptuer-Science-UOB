# Statistics Week 13, Day 2: Confidence Intervals

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md)

---

## Yesterday, today, tomorrow

- **Yesterday:** the sample mean X̄ is a random variable: E(X̄) = μ, SD(X̄) = σ ÷ √n (the standard error), and by the central limit theorem it's about normal when n is large.
- **Today:** turning that round. From **one** sample, build a **confidence interval**: a range that probably contains the true mean μ. What "95% confident" really means. How big a sample you need. And a confidence interval for a **proportion**.
- **Tomorrow:** the data lab: a thousand samples, and how many intervals catch the truth.

## Our story: Hands up (Statistics, Chapter 62)

In Week 1, Laila had done a survey at her school. Five children from each class, picked from Shahzeb's cup: twenty-five children. **Eleven** of them walked more than thirty minutes to school. 44%. Miss Saima had taken it to a meeting about a school van, and nothing had happened for three months.

Now something had. The district council had money for **one** van, for one school, and three schools wanted it. Each school had to say how many children walked more than half an hour. By Friday.

"Forty-four percent," said Miss Saima, "of three hundred. That's a hundred and thirty-two children." She looked at Laila. "Can I say that?"

Laila asked Zarak. Zarak asked Sir Javed. Sir Javed asked Zarak a question back: "Twenty-five children. How sure is forty-four percent?"

That evening, Zarak did the sum. Not 44%, exactly. A **range**:

```
0.44 ± 1.96 × √(0.44 × 0.56 ÷ 25) = 0.44 ± 0.19
```

Somewhere between **25% and 64%**. Between 74 children and 190.

"That's useless," said Laila. "That's like saying 'some'."

"It's honest," said Zarak. "Twenty-five children can't tell you more than that." He did another sum. "To get it to within five percent, you'd need to ask about three hundred and eighty children."

"There are only three hundred in the school."

They looked at each other.

The next morning, at assembly, Miss Saima stood on the step in front of all three hundred children, in their new sweaters, and said: "Hands up if it takes you more than half an hour to walk to school."

Laila counted. Then Miss Saima counted. Then Laila counted again, to be sure.

One hundred and twenty-one.

> **Big question for you:** When the sample would need to be bigger than the whole population, Miss Saima simply asked everyone. When is it better to ask a sample, and when is it better to ask everyone? Think about the cost, the time, and how sure you need to be. (Sir Javed spent 22 years counting **everyone**, in the census. Why do countries do a census at all, if samples work?)

---

## Today's goals

By the end of today you can:

1. Find a **95% confidence interval** for a mean: **x̄ ± 1.96 × σ ÷ √n**.
2. Say what "**95% confident**" means, and what it doesn't mean.
3. Find **90%** and **99%** intervals, and explain why higher confidence makes a **wider** interval.
4. Use **s** in place of σ when n is large.
5. Find the **sample size** you need for a given accuracy.
6. Find a confidence interval for a **proportion**.

---

## Part 1: From a sample to an interval

Yesterday, from the CLT: 95% of sample means are within **1.96 standard errors** of μ.

```
                 ___
             _--     --_
           _/           \_
    2.5% _/      95%      \_ 2.5%
     ░░_/                   \_░░
  ──────┼──────────┼──────────┼──────
   μ − 1.96 SE     μ     μ + 1.96 SE
```

Turn it round: if x̄ is within 1.96 SE of μ, then **μ is within 1.96 SE of x̄**. So:

> **95% confidence interval for μ:**
> ```
>                     σ
>   x̄  ±  1.96  ×  ─────
>                    √n
> ```
> The part after ± is called the **margin of error**[N1].

### Worked example 1: Laila's 30 children

x̄ = 125 cm, σ = 10 cm, n = 30.

```
SE = 10 ÷ √30 = 1.826
Margin of error = 1.96 × 1.826 = 3.58

125 − 3.58 = 121.4      125 + 3.58 = 128.6

95% CI: (121.4 cm, 128.6 cm)
```

**In words:** "We are 95% confident that the mean height of all the children at Laila's school is between 121.4 and 128.6 cm." (If her sample was random. See Chapter 61.)

### Worked example 2: a new hen house

Bibi's sister in the next village also keeps hens. Zarak weighs a random sample of 25 of her eggs: mean **54.2 g**. Assume σ = 5 g, like Bibi's.

```
SE = 5 ÷ √25 = 1
Margin = 1.96 × 1 = 1.96

95% CI: 54.2 ± 1.96 = (52.2 g, 56.2 g)
```

**In words:** "We are 95% confident that the mean weight of Bibi's sister's eggs is between 52.2 and 56.2 grams." Bibi's mean, 56, is just inside, so we can't say her sister's eggs are really lighter. Maybe they are, maybe it's chance.

---

## Part 2: What "95% confident" means

This is the hardest idea today. Read it slowly.

μ is **fixed**. It isn't random. It's the true mean height of all 300 children: one number, we just don't know it. It's the **interval** that's random: a different sample would give a different x̄, and a different interval.

Imagine 20 different students, each taking their own random sample of 30 children, and each making a 95% interval:

```
                                │ μ (unknown, fixed)
   Sample 1      ├──────────────┼───┤
   Sample 2           ├─────────┼────────┤
   Sample 3   ├─────────────┤   │                 ← misses!
   Sample 4         ├───────────┼──────┤
   Sample 5            ├────────┼───────┤
   ...                          │
   Sample 20      ├─────────────┼──┤
```

About **19 of the 20** intervals (95%) would **catch** μ. About **1** would miss.

> **"95% confident"** means: the **method** catches the true mean 95 times in 100. We don't know if **our** interval is one of the 95 or the unlucky 5.

It does **not** mean "95% of the children are between 121.4 and 128.6 cm". The interval is about the **mean**, not about single children. (Single children go from about 105 to 145 cm: μ ± 1.96σ, Week 12.)

> 💭 **Pause and think:** Tomorrow, in the lab, you'll make lots of intervals from samples of Bibi's eggs, where you **know** μ = 56. If you make 100 intervals, about how many should miss 56? If 30 of them miss, what would you think was wrong?

---

## Part 3: 90%, 95%, 99%

Different confidence levels use different z's (from the backwards table, Week 12):

| Confidence | 90% | 95% | 99% |
|---|---|---|---|
| **z** | 1.645 | 1.96 | 2.576 |

### Worked example 3: Laila, three ways

SE = 1.826.

```
90%: 125 ± 1.645 × 1.826 = 125 ± 3.00 = (122.0, 128.0)
95%: 125 ± 1.96  × 1.826 = 125 ± 3.58 = (121.4, 128.6)
99%: 125 ± 2.576 × 1.826 = 125 ± 4.70 = (120.3, 129.7)
```

**More confident means wider.** To be more sure of catching μ, you need a bigger net. A 100% interval would be useless: "somewhere between 0 and 300 cm".

The only way to get an interval that is **narrow and confident** is a **bigger sample**.

---

## Part 4: When you don't know σ

Usually you don't know σ either: it's a parameter too. If the sample is **large** (n ≥ 30), use the sample's SD **s** in its place:

> ```
>   x̄  ±  1.96  ×  s ÷ √n          (n large)
> ```

### Worked example 4: Haji Rahim's rice

Zarak weighs 40 of Haji Rahim's "2 kg" rice bags: x̄ = 2014 g, s = 9 g.

```
SE = 9 ÷ √40 = 1.423
Margin = 1.96 × 1.423 = 2.79

95% CI: 2014 ± 2.79 = (2011.2 g, 2016.8 g)
```

**In words:** "We're 95% confident that the mean weight of Haji Rahim's rice bags is between 2011 and 2017 grams. The whole interval is above 2000 g: on average, his bags are not light."

**Small samples:** when n is small and σ is unknown, statisticians use a slightly **wider** interval, from the **t-distribution**[N2]. You'll meet it in Year 2. Our 1.96 interval is a good first answer, but a little too narrow for small samples.

---

## Part 5: How big a sample?

The margin of error is E = 1.96 × σ ÷ √n. Solve for n:

> ```
>          ⎛ 1.96 × σ ⎞²
>   n  =   ⎜──────────⎟
>          ⎝    E     ⎠
> ```
> Always **round up**: a smaller n would give a margin bigger than E.

### Worked example 5: Laila wants ±2 cm

σ = 10, E = 2:

```
n = (1.96 × 10 ÷ 2)² = 9.8² = 96.04   →   n = 97 children
```

**In words:** to get within 2 cm, Laila would need to measure 97 children, about three times as many as she did. And to get within **1 cm**: n = (1.96 × 10 ÷ 1)² = 384.2, so 385: more than the whole school! (Half the margin needs four times the sample.)

---

## Part 6: A confidence interval for a proportion

For a **yes/no** question, the sample gives a **proportion**: p̂ ("p hat") = number of yeses ÷ n.

> **95% confidence interval for a proportion p:**
> ```
>                     ┌────────────┐
>   p̂  ±  1.96  ×  √ │ p̂ (1 − p̂)  │
>                     │ ────────── │
>                     │     n      │
> ```
> Use it when there are at least 5 yeses **and** at least 5 nos.

(This comes from the binomial: the SD of a proportion is √(p(1 − p) ÷ n). The CLT makes it normal.)

### Worked example 6: Laila's walkers

11 of 25 children walk more than 30 minutes. p̂ = 11 ÷ 25 = 0.44. (11 yeses and 14 nos: both at least 5 ✓.)

```
SE = √(0.44 × 0.56 ÷ 25) = √0.009856 = 0.0993
Margin = 1.96 × 0.0993 = 0.195

95% CI: 0.44 ± 0.195 = (0.245, 0.635)
```

**In words:** "We're 95% confident that between about 25% and 64% of the children walk more than 30 minutes." Very wide, because 25 children is a small sample.

**How many for ±5%?**

```
n = 1.96² × p̂(1 − p̂) ÷ E² = 3.8416 × 0.44 × 0.56 ÷ 0.0025 = 378.6  →  379
```

More than the whole school. So Miss Saima asked everyone: **121 of 300 = 40.3%**. And 40.3% is inside Laila's interval, 25% to 64%. Her interval was wide, but it was right.

---

## Summary (read twice)

- **95% CI for a mean:** x̄ ± 1.96 × σ ÷ √n. (n large and σ unknown: use s.)
- The part after ± is the **margin of error**.
- **"95% confident"**: the method catches μ in 95 samples out of 100. μ is fixed; the interval is random.
- A CI is about the **mean**, not single values.
- **90%: 1.645. 95%: 1.96. 99%: 2.576.** More confidence → wider.
- **Narrower and confident** needs a **bigger n**. n = (1.96σ ÷ E)², rounded **up**.
- **Proportion:** p̂ ± 1.96 × √(p̂(1 − p̂) ÷ n), with at least 5 yeses and 5 nos.
- Laila's children: (121.4, 128.6) cm. Laila's walkers: (0.245, 0.635).

## Checklist: tick when done

- [ ] Found Laila's 95% CI, and wrote the sentence.
- [ ] Can explain "95% confident" with the picture of 20 intervals.
- [ ] Found Laila's 90% and 99% intervals, and said why they're different widths.
- [ ] Found the CI for the rice, using s.
- [ ] Found the sample size for ±2 cm, rounding up.
- [ ] Found the CI for Laila's walkers, and the sample size for ±5%.
- [ ] Did the revision questions.

## Skill tip

**Four lines for every interval.** (1) **SE** = σ ÷ √n (or √(p̂(1 − p̂) ÷ n)). (2) **Margin** = z × SE. (3) **Interval** = (estimate − margin, estimate + margin). (4) **Sentence**: "We are 95% confident that the mean [of what, in what units] is between ... and ...". The sentence must say **what** the mean is of: "the mean height of all the children at the school", not just "the mean".

## Study tip

**Draw the 20 intervals.** On squared paper, draw a vertical line for μ. Then draw 20 short horizontal lines (intervals), 19 crossing μ and 1 missing it. Label it "95% confident". When you're unsure what a confidence interval means in an exam, picture this drawing: it's always the method that's 95%, not one interval.

---

## Revision questions

1. A sample of 36 lambs from a farm in Swat has mean weight 4.1 kg. Assume σ = 0.5 kg. Find a 95% confidence interval for the mean weight of all the farm's lambs.
2. For the same sample, find the 90% and 99% intervals. Which is widest? Why?
3. Sana times her walk to college on 49 days: x̄ = 26 minutes, s = 4.2 minutes. Find a 95% CI for her mean walking time.
4. Imran says: "The 95% CI for the children's mean height is (121.4, 128.6), so 95% of the children are between 121.4 and 128.6 cm." Explain what's wrong.
5. How many eggs must Zarak weigh to estimate the mean weight of Bibi's sister's eggs to within ±1 g, with 95% confidence? (σ = 5 g.)
6. In a random sample of 80 households in Daggar, 52 have a mobile phone with internet. Find a 95% CI for the proportion of all households in Daggar with one.
7. A 95% CI for a mean is (48, 56). What was x̄? What was the margin of error? If σ = 10, what was n?

## Homework

**Make an interval from your own data.** Use the 30 measurements from Week 12's homework. Find x̄ and s. Make a 95% confidence interval for the mean of the whole population they came from (all the leaves on that tree, all the potatoes in the sack...). Write the sentence. Then ask yourself honestly: was your sample random? What might make it biased?

---

## Connections: how today links to everything else

- **Week 1:** random samples. A confidence interval is only honest if the sample was random.
- **Week 10:** the binomial: the SD of a proportion is √(p(1 − p) ÷ n).
- **Week 12:** 1.96, 1.645, 2.576 come from the backwards table.
- **Yesterday:** the standard error σ ÷ √n.
- **Week 14:** hypothesis tests. A test and a confidence interval are two sides of one coin: if a value is **outside** the 95% CI, a test will call it "significant".
- **Computer science:** election polls on the news say "±3%": that's a margin of error. Software teams use confidence intervals to decide if a new version of an app is really faster, or just lucky.

## End of Statistics, Chapter 62

On Friday, Miss Saima sent the number to the district council: **121 children**, counted, not estimated.

The next week, the council's letter came. The van would go to Laila's school. The other two schools had sent guesses: "about 100" and "many". Miss Saima's letter had a number, and a list of names, and the villages they walked from.

"Counting everyone won," said Laila.

"This time," said Zarak. "Because there were only three hundred, and they were all in one yard." He thought of Sir Javed, walking up mountains for twenty-two years with a clipboard and a pencil on a string. "When there are two hundred million, you can't put up everybody's hand."

That night, at the kitchen table, he did one more sum, for himself. Not for Laila. For Baba.

**This spring's lambs:** 3.91 ± 1.96 × 0.48 ÷ √20 = 3.91 ± 0.21. **From 3.70 to 4.12 kg.**

**The old book's lambs:** 3.35 ± 1.96 × 0.42 ÷ √12 = 3.35 ± 0.24. **From 3.11 to 3.59 kg.**

He drew them on a line, one above the other.

```
  Old:  ├────────┤
  New:                 ├───────┤
       3.1  3.3  3.5  3.7  3.9  4.1
```

They didn't touch. Not even nearly.

He looked at it for a long time. Then he folded the paper and put it in his Statistics notebook, under the cover, for next week.

---

## A word for you before you sleep

Today you learned to say how sure a sample can make you: a confidence interval, x̄ ± 1.96 × σ ÷ √n, or p̂ ± 1.96 × √(p̂(1 − p̂) ÷ n) for a proportion. You learned that "95%" is about the method, that more confidence needs a wider interval, and that the only way to be both narrow and confident is a bigger sample. And sometimes, when the population is small, the best sample is everyone. Tomorrow, you'll make a thousand intervals in Python and count how many catch the truth.

---

## Notes (hard words explained)

- **[N1] Margin of error:** how far the estimate might be from the truth, at a given confidence level. "44% ± 19%" has a margin of error of 19%.
- **[N2] t-distribution:** a distribution like the normal, but with fatter tails, used for confidence intervals and tests with small samples when σ is unknown. It was found in 1908 by William Gosset, who worked for a beer company in Ireland and wrote under the name "Student".
