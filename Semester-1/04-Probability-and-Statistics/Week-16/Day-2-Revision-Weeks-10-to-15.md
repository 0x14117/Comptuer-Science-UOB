# Statistics Week 16, Day 2: Final Revision, Part 2 (Weeks 10 to 15)

**Type:** Revision
**Time:** about 1 hour 45 minutes
**You need:** your Statistics notebook, your distribution card, your mistake diary, your "Weak spots: final" list from yesterday, a calculator, the [Normal Table](../Week-12/Normal-Table.md), one clean card (for your final card)

---

## Yesterday, today, tomorrow

- **Yesterday:** revised Weeks 1 to 9: describing data, and chance.
- **Today:** revise Weeks 10 to 15: **distributions** and **inference**. Then make your **final card**.
- **Tomorrow:** a full practice final.

## Our story: Baba's lesson (Statistics, Chapter 77)

On Tuesday evening, Baba did something he had never done before. He sat down at the kitchen table, across from Zarak's books, and said: "Teach me."

Zarak looked up. "Teach you what?"

"What you've learned. Fifteen weeks. You've been teaching my sheep, and my scale, and Chacha's power banks, and Haji Rahim's sugar." He folded his hands on the table. "Now teach me. In words I understand. No letters."

Zarak thought about it. Then he took a clean page, and drew three columns.

"Twins," he said, and wrote it at the top of the first column. "Eighteen ewes give birth. Each one might have twins, or might not, and each ewe is separate. How many sets of twins will there be this spring?"

"Two," said Baba at once. "Usually two. Sometimes one, sometimes three. Four, once, the year after the big snow."

"That's the **binomial**," said Zarak. "A fixed number of tries, eighteen ewes, and each one is yes or no. It says: most likely two, sometimes one or three, almost never more than five."

He wrote at the top of the second column: **Wolves.**

"How many times will the wolf come this week?"

Baba snorted. "Who knows? None, mostly. Once. Twice in a bad week. There's no counting the tries. It just comes."

"That's the **Poisson**. Things that happen in a time, at a steady rate, with no fixed number of tries. Usually none or one, sometimes more, no top."

At the top of the third column: **Lamb weights.**

"Weigh a hundred lambs. What do you get?"

Baba closed his eyes. "Most about four kilos. A few small ones, a few big ones. Not many very small, not many very big. The same on both sides."

"That's the **normal**. The bell." Zarak drew one, a hill under the word. "Most in the middle. Fewer and fewer as you go out, the same on both sides."

Baba opened his eyes and looked at the three columns for a long time.

"I knew all this," he said at last, slowly. "Every word. I just didn't have the names."

"You knew the shapes," said Zarak. "The names are just handles, so you can carry them."

From the stove, Bibi said, without turning round: "Forty years he's known it. He just didn't know he knew."

> **Big question for you:** Baba knew the shapes of chance from forty years of watching his flock, but he didn't have the words. Zarak had the words from fifteen weeks of study, but not forty years of watching. Which kind of knowing is more useful? What happens when you put them together? Is there something you know from experience that someone else knows from books?

---

## How to revise

The same as yesterday: **read** the summary aloud, **cover** it, answer the quick-fire questions **from memory**, **check** with [Answers.md](Answers.md) (section **Day 2**), add mistakes to your **weak spots** list, then do the warm-ups with full working and a sentence.

---

## Block 3: Distributions (Weeks 10 to 12)

- **Random variable** X: a number decided by chance. Its distribution: every value and its probability (adding to 1).
- **E(X) = Σ x P(x)** (the long-run average). **Var(X) = Σ x² P(x) − μ²**; SD = √Var. E(aX + b) = aE(X) + b; SD(aX + b) = |a| SD(X).
- **Binomial B(n, p):** successes in **n tries** (BINS: binary, independent, n fixed, same p). **P(X = r) = nCr pʳ (1 − p)ⁿ⁻ʳ.** E = np, Var = np(1 − p). "At least one" = 1 − P(0).
- **Poisson Po(λ):** events in a **time or space**, no fixed n. **P(X = r) = e^(−λ) λʳ ÷ r!**. E = Var = λ. **Scale λ** to the time (1.2 a week → 3.6 in 3 weeks).
- **Continuous:** probability = **area**; P(X = a) = 0. **Uniform U(a, b):** f = 1 ÷ (b − a), mean (a + b) ÷ 2.
- **Normal N(μ, σ²):** the bell; **the second number is the variance**. 68–95–99.7. **z = (x − μ) ÷ σ**, then Φ(z) from the table. P(Z > z) = 1 − Φ(z); Φ(−z) = 1 − Φ(z). **Backwards:** x = μ + zσ. "Top 10%" → area to the left 0.90.

### Quick-fire

16. Which distribution? (a) The number of ewes, out of 18, that have twins. (b) The number of wolf visits in a week. (c) The weight of an egg.
17. X ~ B(10, 0.3). Find E(X) and Var(X).
18. For a Poisson distribution, what's special about the mean and the variance?
19. Wolves come at 1.2 a week. What's λ for 5 weeks?
20. For a continuous random variable, why is P(X = 4) = 0?
21. X ~ N(50, 16). What is σ?
22. Find Φ(1.5), P(Z > 1.5) and P(Z < −1.5).
23. The heaviest 5% of lambs: which z do you use?

### Warm-up problems

**W7.** The number of eggs one of Bibi's hens lays in a day, X:

| x | 0 | 1 | 2 |
|---|---|---|---|
| P(X = x) | 0.3 | 0.6 | 0.1 |

Find E(X), Var(X) and the SD. Write a sentence about E(X).

**W8.** The chance of twins is 0.11 for each ewe. Baba has 18 ewes.
(a) Find P(exactly 2 sets of twins).
(b) Find P(at least one set of twins).
(c) Find the mean and SD of the number of sets of twins.

**W9.** Wolves visit at a rate of 1.2 a week (Poisson).
(a) Find P(no visits in a week).
(b) Find P(at most one visit in 3 weeks).

**W10.** Lamb weights are N(3.9, 0.5²).
(a) Find P(a lamb weighs more than 4.6 kg).
(b) Above what weight are the heaviest 5% of lambs?

---

## Block 4: Inference (Weeks 13 to 15)

- **Sampling:** E(X̄) = μ; **SD(X̄) = σ ÷ √n** (the **standard error**). Population normal: X̄ ~ N(μ, σ²/n). **CLT:** n ≥ 30 → X̄ approximately normal, whatever the population. **One value or a mean?**
- **Confidence interval** for μ: **x̄ ± z × σ ÷ √n** (n large: use s). z = 1.645 (90%), **1.96 (95%)**, 2.576 (99%). For a proportion: **p̂ ± 1.96 √(p̂(1 − p̂) ÷ n)**. "95% confident" = the **method** catches μ 95 times in 100. Sample size: n = (1.96σ ÷ E)², **round up**.
- **Hypothesis test, five steps:** H₀ (=) and H₁ (>, < or ≠); α; test statistic; p-value; conclusion **in words**. **z = (x̄ − μ₀) ÷ (σ/√n)**. Proportion: SE uses **p₀**. Two means: SE = √(σ₁²/n₁ + σ₂²/n₂). **p ≤ α: reject H₀.** p > α: **not enough evidence** (never "H₀ is true"). Type I (false alarm), Type II (a miss).
- **Correlation:** **r = Sxy ÷ √(Sxx Syy)**, −1 to 1, no units; straight lines only; **not causation** (lurking variables).
- **Regression:** **ŷ = a + bx, b = Sxy ÷ Sxx, a = ȳ − b x̄**; slope in words with units; **residual = y − ŷ**; r² = share of variation explained. **Interpolation** fairly safe, **extrapolation** dangerous.
- **Experiments** (random allocation, the cup) show cause. Observational data can only show "goes together".

### Quick-fire

24. σ = 10, n = 25. Find the standard error of the mean.
25. What does the central limit theorem say?
26. What z do you use for a 99% confidence interval?
27. What does "95% confident" mean? What does it **not** mean?
28. p = 0.08 at the 5% level. What do you conclude? What must you never write?
29. Write the formulas for r and for b.
30. What's the difference between interpolation and extrapolation?

### Warm-up problems

**W11.** (a) Bibi's eggs are N(56, 5²). Find the probability that the mean of 16 eggs is more than 57 g.
(b) 50 of Gulzar's hen's eggs have x̄ = 55.4 g and s = 4.8 g. Find a 95% confidence interval for the mean, and write a sentence about it.

**W12.** Haji Rahim's "1 kg" sugar bags: σ = 12 g. 36 bags have x̄ = 996 g. Test at 5% whether the mean is **less** than 1000 g. Would the answer change at 1%?

**W13.** A seed packet says "85% grow". Zarak plants 120 and 96 grow. Test at 5% whether the true proportion is less than 85%.

**W14.** Six children at Laila's school: age x (years) and height y (cm).

| Age x | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|
| Height y (cm) | 115 | 121 | 126 | 131 | 137 | 142 |

Σx = 51, Σy = 772, Σx² = 451, Σy² = 99 836, Σxy = 6656.
(a) Find Sxx, Syy, Sxy, and r.
(b) Find the regression line, and say what the slope means.
(c) Predict the height of a child aged 7.5, and of a man aged 30. Comment on each.

---

## Your final card (30 minutes)

You've built a **distribution card** since Week 11, and added to it every week. Today, make one last card: the **final card**. On one side, the **map**: which method for which question. On the other, the **formulas**, the **habits**, and your **one things**.

### Side 1: Which method?

Copy this map, in your own handwriting, and add an example from the flock beside each line.

```
WHAT IS THE QUESTION ABOUT?

Describing data I have?
   → chart, mean/median/mode, SD/IQR, outliers, z-score

The chance of an event?
   → rules (and, or, not), table, tree, nCr
   → a "given"? which way round? → shrink, or Bayes (1000 cases)

How many? How much? (a model)
   → counted in n tries ............... Binomial B(n, p)
   → counted in a time or space ....... Poisson Po(λ)
   → measured ......................... Normal N(μ, σ²) (or uniform)

The MEAN of n values?
   → X̄ ~ N(μ, σ²/n): SE = σ ÷ √n

Estimate a number about everyone?
   → confidence interval: x̄ ± z σ/√n,  p̂ ± z √(p̂(1 − p̂)/n)

Has something changed? Is it real?
   → test: H₀, H₁, α, z, p-value, conclusion in words

Two measurements on the same thing?
   → scatter diagram, r, ŷ = a + bx (not cause! inside the data!)
```

### Side 2: Formulas, habits, one things

- The ten or twelve formulas you most often forget (your choice: you know which ones).
- **Sir Javed's habits:** which box? · sort first · which kind? · which way round? · one value or a mean? · σ = ... first · H₀ never "true" · inside the data? · **say what it means**.
- Your **fifteen one things**, from the mistake diary, in the smallest handwriting you can read.

You can't take the card into the final. That doesn't matter: the making of it is the revising.

---

## Checklist: tick when done

- [ ] Read both summaries aloud.
- [ ] Answered all 15 quick-fire questions from memory, then checked them.
- [ ] Did the 8 warm-up problems with full working and a sentence, and checked them.
- [ ] Added Weeks 10 to 15 to my "Weak spots: final" list.
- [ ] Made my final card, both sides.

## Skill tip

**Name the distribution before you calculate.** At the top of every probability answer in Block 3, write one line: "X ~ B(18, 0.11)" or "X ~ Po(3.6)" or "W ~ N(3.9, 0.5²)" or "X̄ ~ N(56, 5²/16)". That one line forces you to decide what kind of question it is, and it's often worth a mark on its own.

## Study tip

**Teach it, in words, with no letters.** Do what Zarak did for Baba: explain the binomial, the Poisson and the normal to someone at home, using only things they know (twins, wolves, weights). Then explain a confidence interval ("a net that catches the truth 95 times in 100") and a test ("the jirga"). If you can explain them with no formulas at all, you understand them, and the formulas will follow.

---

## Connections: how today links to everything else

- **Yesterday:** Weeks 1 to 9: today stands on them (the SD, z-scores, nCr, conditional probability).
- **Week 8:** your method card. Today's final card is its grown-up version.
- **Tomorrow:** the practice final. Bring your weak spots list; leave the card at home.
- **Calculus:** probability as area (Weeks 12 and 13); the slope of a line (Weeks 9 to 11).
- **Programming:** every lab program from `pie_angle` to `regression.py`. Look through them once: each one is a week in a few lines.

## End of Statistics, Chapter 77

Zarak made his final card after dinner, at the kitchen table, in his smallest handwriting. The map on one side. The formulas and the habits on the other, and the fifteen one things, in a column down the edge.

Baba watched him the whole time, from the other side of the table, without saying anything. When Zarak had finished, and was reading it back, Baba reached over and turned the card round so he could see it. He looked at it for a long time: the arrows, the tiny formulas, the Greek letters he couldn't read.

"There's space," he said, and put his finger on the bottom corner of the card. "There."

"For what?"

"Write one line for me."

Zarak waited.

"What my father used to say," said Baba. "You know it."

Zarak did. He'd heard it on the high field, in the snow, in Week 13. He wrote it in the bottom corner, very small:

*A man who says he's sure is selling something.*

Baba nodded, and turned the card back round, and went out to check the sheep.

---

## A word for you

Fifteen weeks of statistics, now in two days of revision and one card. Look at how much is on it: four probability distributions, the standard error, confidence intervals, hypothesis tests, correlation and regression, and the habits that hold them together. Fifteen weeks ago, none of it was there. Tomorrow, a full practice paper. Sleep well tonight.
