# Statistics Week 13, Day 1: Sample Means and the Central Limit Theorem

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md), 20 small slips of paper and a cup (or Shahzeb's)

---

## Yesterday, today, tomorrow

- **Last week:** the normal distribution N(μ, σ²): the bell, the table, forwards and backwards.
- **Today:** what happens when you take a **sample** and work out its **mean**. Every sample gives a different mean, so the sample mean is a random variable. It has its own mean, its own SD (the **standard error**, σ ÷ √n), and its own shape: almost always a bell, thanks to the **central limit theorem**.
- **Tomorrow:** **confidence intervals**: using one sample to say where the true mean probably is.

## Our story: Shahzeb's cup again (Statistics, Chapter 61)

On Monday, Zarak took Laila's question to Sir Javed. *She measured 30 children, not 300. How sure can she be?*

Sir Javed listened, and nodded, and then asked something strange. "Do you still have your brother's cup? With the slips?"

Zarak did. It lived on the shelf above the stove: Shahzeb's "small honest judge" from Week 1, with twenty slips of paper, one for each of this spring's lambs. Shahzeb had never let anyone throw it away.

"Write each lamb's **weight** on its slip," said Sir Javed. "Then, tonight, pick five slips. Write down the five weights, and their mean. Put the slips back, shake, and do it again. Eight times."

That evening, Shahzeb held the cup and Zarak picked. Five slips, the mean, back in the cup, shake. Five slips, the mean, back, shake.

| Sample | The five weights (kg) | Mean |
|---|---|---|
| 1 | 4.6, 4.2, 4.8, 4.1, 3.2 | 4.18 |
| 2 | 4.5, 3.9, 3.5, 3.5, 3.6 | 3.80 |
| 3 | 2.9, 3.4, 3.5, 4.5, 3.9 | 3.64 |
| 4 | 4.0, 4.1, 4.4, 3.3, 4.2 | 4.00 |
| 5 | 3.7, 3.8, 4.0, 2.9, 4.1 | 3.70 |
| 6 | 4.8, 3.7, 3.2, 4.2, 3.6 | 3.90 |
| 7 | 3.7, 4.1, 4.1, 3.5, 4.8 | 4.04 |
| 8 | 4.5, 4.1, 3.9, 4.6, 3.3 | 4.08 |

Eight samples. Eight different means. Not one of them was exactly 3.91, the mean of all twenty.

"So the samples are all wrong," said Shahzeb.

"All a bit wrong," said Zarak slowly. He was looking at the column of means. "But look how close they are." The lambs themselves went from 2.9 to 4.8 kg, nearly two kilos apart. The **means** of the samples only went from 3.64 to 4.18. Half a kilo. And they were bunched around 3.9.

He took the table to Sir Javed the next morning.

Sir Javed ran his finger down the column of means. "One lamb can be anything," he said. "Little One, or lamb 14. But five lambs together? To get a very small mean, you'd need five small lambs at once. That's rare." He tapped the column. "Means don't wander far. And the more lambs in each sample, the less they wander. That's the answer to Laila's question. And it has a formula."

> **Big question for you:** One lamb can be very big or very small, but the average of five is almost always near the middle. Where else does "the average of many" behave better than "one"? Think about one day's weather and a whole month's, one exam and a whole year's marks, one customer and a whole day's sales. Why does averaging make things steadier?

---

## Today's goals

By the end of today you can:

1. Explain the difference between a **parameter** (μ, σ: the population) and a **statistic** (x̄, s: the sample).
2. Explain why the **sample mean X̄** is a random variable.
3. Use **E(X̄) = μ** and **SD(X̄) = σ ÷ √n** (the **standard error**).
4. Use the fact that X̄ is **normal** when the population is normal.
5. Use the **central limit theorem**: when n is large, X̄ is approximately normal, whatever the population's shape.

---

## Part 1: Parameters and statistics

Remember Week 1: the **population** is everyone (or everything) we want to know about; a **sample** is the part we actually measure.

- A **parameter** is a number about the **population**: its mean **μ**, its SD **σ**. Usually we **don't** know it. (That's why we take a sample.)
- A **statistic** is a number worked out from a **sample**: its mean **x̄** ("x bar"), its SD **s**. We **do** know it.

We use the statistic to **estimate** the parameter. Laila's 30 children had x̄ = 125 cm. The mean height of **all** 300 children, μ, is unknown. Laila's 125 is her estimate of μ.

The problem: a **different** 30 children would give a **different** x̄. So before we take the sample, X̄ is a **random variable**, just like the number on a dice. It has a distribution, called the **sampling distribution of the mean**.

> 💭 **Pause and think:** Why is μ **not** a random variable, but X̄ **is**? (Hint: if you measured all 300 children twice, would you get the same μ? If you picked two different samples of 30, would you get the same x̄?)

---

## Part 2: The mean and SD of X̄

Take samples of size n from a population with mean μ and SD σ. Then:

> **E(X̄) = μ**
>
> ```
>                    σ
> SD(X̄)  =  ─────          (the standard error)
>                   √n
> ```
>
> Var(X̄) = σ² ÷ n.

In words:

- **E(X̄) = μ.** On average, sample means are **right**. They don't lean high or low. (This is why a **random** sample is so important, Week 1: a biased sample would lean.)
- **SD(X̄) = σ ÷ √n.** Sample means **wobble less** than single values, and the bigger the sample, the less they wobble. This SD has its own name: the **standard error**[N1] (SE).

### Worked example 1: Shahzeb's cup

The 20 lambs have μ = 3.91 kg and σ = 0.48 kg. Samples of n = 5:

```
E(X̄) = 3.91 kg
SD(X̄) = 0.48 ÷ √5 = 0.48 ÷ 2.236 = 0.215 kg
```

Check with the cup: the eight sample means had a mean of 3.92 (very close to 3.91) and an SD of about 0.18 (close to 0.215, for only eight samples).

**In words:** one lamb is typically about 0.48 kg from the mean, but the mean of five lambs is typically only about 0.2 kg from it.

### √n, not n

To make the standard error **half** as big, you need **four times** as many in the sample (√4 = 2). To make it a **tenth**, you need **a hundred times** as many.

| n | 1 | 4 | 9 | 16 | 25 | 100 |
|---|---|---|---|---|---|---|
| SD(X̄) for σ = 0.48 | 0.48 | 0.24 | 0.16 | 0.12 | 0.096 | 0.048 |

Big samples help, but they get expensive quickly for each extra bit of accuracy.

> 💭 **Pause and think:** If n = 1, the "sample mean" is just one lamb. Does the formula σ ÷ √n give the right answer for n = 1?

---

## Part 3: The shape of X̄

> **If the population is normal**, then X̄ is **exactly normal**, for any n:
> ```
> X̄ ~ N(μ, σ²/n)
> ```

### Worked example 2: a box of Bibi's eggs

Bibi's eggs are N(56, 5²) grams. Haji Rahim sells them in boxes of 12. Find the probability that the mean weight of a box is under 55 g. Compare with one egg.

```
X̄ ~ N(56, 5²/12)
SD(X̄) = 5 ÷ √12 = 5 ÷ 3.464 = 1.443 g

z = (55 − 56) ÷ 1.443 = −0.69
P(X̄ < 55) = Φ(−0.69) = 1 − 0.7549 = 0.2451
```

For **one** egg: z = (55 − 56) ÷ 5 = −0.2, so P(X < 55) = 1 − 0.5793 = **0.4207**.

**In words:** a single egg is under 55 g about 42% of the time, but a whole box **averages** under 55 g only about 25% of the time. The light eggs and the heavy eggs in a box balance each other out.

**The one big mistake:** for a **mean**, use σ ÷ √n, not σ. Before every question, ask: **one** value, or the **mean of n**?

### Worked example 3: the inspector comes back

Haji Rahim's sugar bags are now N(1012, 5²) grams (Week 12). The inspector weighs 10 bags and finds their mean. What's the probability the mean is under 1010 g?

```
SD(X̄) = 5 ÷ √10 = 1.581
z = (1010 − 1012) ÷ 1.581 = −1.26
P(X̄ < 1010) = Φ(−1.26) = 1 − 0.8962 = 0.1038
```

**In words:** about 1 time in 10, the inspector's 10 bags will average under 1010 g, even though the scoop is set to 1012. Samples wobble.

---

## Part 4: The central limit theorem

What if the population is **not** normal? Bus waits are **uniform** (flat). Wolf visits are **Poisson** (skewed). Incomes are skewed.

This is the most surprising fact in this course:

> **The central limit theorem (CLT)[N2].** Take samples of size n from **any** population with mean μ and SD σ. If n is **large** (a common rule: **n ≥ 30**), then
> ```
> X̄ ≈ N(μ, σ²/n)
> ```
> **whatever the shape of the population.**

It's Sir Javed's board with nails again. Each grain was the **sum** of 12 random bounces, and the sums made a bell. A sample mean is a sum (divided by n) of n random values. Add up enough random things, and the bell appears, whatever the things were.

```
  Population: flat (bus waits)        Means of 36 waits: a bell
  ┌─────────────────────┐                     _
  │                     │                   _/ \_
  │                     │                 _/     \_
  │                     │              __/         \__
  └─────────────────────┘          ___/               \___
  0                    20                     10
```

### Worked example 4: a month of bus waits

Zarak's wait for the Flying Coach is U(0, 20): mean 10, SD 20 ÷ √12 = 5.77 minutes. Over 36 mornings, find the probability that his **mean** wait is more than 12 minutes.

The population is flat, not normal. But n = 36 is large, so by the CLT:

```
X̄ ≈ N(10, 5.77²/36)
SD(X̄) = 5.77 ÷ √36 = 5.77 ÷ 6 = 0.962

z = (12 − 10) ÷ 0.962 = 2.08
P(X̄ > 12) = 1 − Φ(2.08) = 1 − 0.9812 = 0.0188
```

**In words:** one wait over 12 minutes is common (40% of mornings). But a **mean** over 12 minutes, across 36 mornings, would happen less than 2 times in 100.

### Worked example 5: Laila's 30 children

The children at Laila's school have heights with SD about 10 cm. She measured n = 30. The standard error is:

```
SD(X̄) = 10 ÷ √30 = 10 ÷ 5.477 = 1.83 cm
```

By the CLT, X̄ is about normal, so 95% of samples of 30 have a mean within 1.96 × 1.83 = **3.58 cm** of the true mean μ.

**In words:** Laila's 125 cm is probably within about 3½ cm of the true mean height of all 300 children. That's the answer to her question. Tomorrow, we'll turn it into a **confidence interval**.

> 💭 **Pause and think:** Wolf visits in a week are Po(1.2): very skewed (lots of 0s and 1s, a few 4s). Would the mean of **3** weeks be close to normal? The mean of **30** weeks? Why does a more skewed population need a bigger n?

---

## Summary (read twice)

- **Parameter** (μ, σ): about the population, usually unknown. **Statistic** (x̄, s): from a sample, known.
- **X̄** is a random variable: different samples give different means.
- **E(X̄) = μ**. **SD(X̄) = σ ÷ √n**: the **standard error**. Var(X̄) = σ²/n.
- Four times the sample, half the standard error.
- Population normal → **X̄ ~ N(μ, σ²/n)** exactly.
- **Central limit theorem:** n large (≥ 30) → X̄ ≈ N(μ, σ²/n), **whatever** the population's shape.
- **One value or the mean of n?** Ask first. For a mean, use σ ÷ √n.
- Eggs: one egg under 55 g: 0.42; a box of 12 averaging under 55 g: 0.25.

## Checklist: tick when done

- [ ] Can explain parameter and statistic, with an example of each.
- [ ] Did the cup experiment (or read Zarak's table), and compared the spread of the means with σ ÷ √5.
- [ ] Filled in the √n table, and can say what happens when n is four times bigger.
- [ ] Did worked examples 2 and 3 (normal population) and 4 (CLT).
- [ ] Found Laila's standard error.
- [ ] Did the revision questions.

## Skill tip

**Write the distribution of X̄ in full.** Before any sample-mean question, write one line: "**X̄ ~ N(μ, σ²/n) = N(..., ...)**, so **SD(X̄) = σ ÷ √n = ...**". Then standardise with **that** SD. Most mistakes with sample means come from using σ instead of σ ÷ √n, and this line stops them.

## Study tip

**Do the cup experiment yourself.** Write 20 numbers on slips (the lamb weights, or the ages of 20 people you know). Draw samples of 5, with replacement, ten times, and work out each mean. Then draw samples of 10, ten times. Which set of means is more bunched? You'll remember √n much better once you've seen it with your own hands.

---

## Revision questions

1. Which are parameters and which are statistics? (a) The mean height of all 300 children at Laila's school. (b) The mean of Laila's 30 children. (c) The SD of the 8 sample means in Zarak's table. (d) The proportion of all lambs in Buner born as twins.
2. A population has μ = 50 and σ = 12. For samples of size n = 16, find E(X̄) and SD(X̄). What happens to SD(X̄) if n = 64?
3. Bibi's eggs are N(56, 5²). Find the probability that (a) one egg weighs more than 58 g; (b) the mean of 25 eggs is more than 58 g.
4. Lamb weights are N(3.9, 0.5²). Next spring, Baba will have about 16 lambs. Find the probability that their mean weight is between 3.8 and 4.0 kg.
5. Wolf visits are Po(1.2) a week, so μ = 1.2 and σ = √1.2 = 1.095. Over a 36-week period, use the CLT to find the probability that the mean number of visits a week is more than 1.5.
6. Explain to Imran, in two or three sentences, why the CLT lets us use the normal table for bus waits, even though bus waits are flat, not bell-shaped.
7. How big must a sample be so that SD(X̄) is a quarter of σ? A tenth of σ?

## Homework

**Means of dice.** Roll one dice 30 times and draw a bar chart of the results: it should be roughly flat. Then roll **four** dice 30 times, and each time write down the **mean** of the four. Draw a bar chart of the 30 means. Which chart looks more like a bell? Where is its peak? (E(one dice) = 3.5, σ = 1.71.)

---

## Connections: how today links to everything else

- **Week 1:** populations, samples, random sampling, bias. Today: **how far** an unbiased sample can be from the truth.
- **Week 4:** the SD. **Week 10:** a random variable has a mean and an SD. X̄ is one more random variable.
- **Week 11:** the uniform and Poisson distributions, now as populations for the CLT.
- **Week 12:** the normal table and the board with nails: the CLT is why the bell is everywhere.
- **Tomorrow:** confidence intervals. **Week 14:** hypothesis tests. Both stand on today's formula σ ÷ √n.
- **Computer science:** when a program's speed is tested, it's run many times and the **mean** time is reported, because one run wobbles but the mean of many doesn't. Website A/B tests and election polls work the same way.

## End of Statistics, Chapter 61

That evening, Zarak told Laila.

"Your 125," he said. "It's probably within about three and a half centimetres of the truth. For all three hundred children."

"Probably," said Laila. "How probably?"

"Ninety-five times in a hundred."

Laila thought about that. "And the other five?"

"Further away. Unlucky samples. Too many tall children by chance, or too many small ones."

"I measured them at break," said Laila slowly. "By the water tap. Class 4 and 5 go there first. Then the little ones come after."

Zarak stopped. "How many little ones did you measure?"

Laila counted on her fingers. "Not many. Break was nearly over."

They looked at each other.

"The formula only works," said Zarak, "if the sample is **random**. If it's the children who get to the tap first..." He didn't finish. Week 1. Shahzeb's cup. The spoon of daal from a pot nobody had stirred.

Laila was quiet for a moment. Then she said, "The sweaters still fitted. Only two left over."

"Then you were lucky," said Zarak, "or the big ones and the little ones balanced out somehow." He smiled. "Next time, use the cup."

On the shelf above the stove, Shahzeb's cup sat with its twenty slips, small and honest, waiting.

---

## A word for you before you sleep

Today you saw that a sample mean is a random variable with its own distribution: centred on μ, with a standard error of σ ÷ √n, and shaped like a bell, either because the population is normal or because of the central limit theorem. That's the key that unlocks the rest of the course. And you saw again that no formula can rescue a sample that wasn't random. Tomorrow: confidence intervals.

---

## Notes (hard words explained)

- **[N1] Standard error:** the standard deviation of a statistic, such as the sample mean. It tells you how much the statistic usually wobbles from sample to sample.
- **[N2] Central limit theorem:** "central" because it's at the centre of statistics, and "limit" because it's about what happens as n gets larger and larger. A **theorem** is a fact that has been proved.
