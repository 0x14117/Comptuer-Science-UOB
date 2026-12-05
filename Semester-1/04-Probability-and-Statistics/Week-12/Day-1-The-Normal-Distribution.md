# Statistics Week 12, Day 1: The Normal Distribution

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a scientific calculator, the [Normal Table](Normal-Table.md) (print it, or copy it into the back of your notebook)

---

## Yesterday, today, tomorrow

- **Last week:** the Poisson distribution for counts in a time or space, and **continuous** random variables, where probability is **area** under a density curve.
- **Today:** the **normal distribution**: the bell-shaped curve. Its shape, the **68–95–99.7 rule**, turning any normal into the **standard normal** with z, and using the **normal table** to find probabilities.
- **Tomorrow:** working **backwards**: from a probability to a value, and finding an unknown mean or SD.

## Our story: The board with nails (Statistics, Chapter 56)

On Monday, Sir Javed came into the classroom carrying something under a cloth, the way Bibi carried bread from the tandoor[N1].

He put it on his table and pulled the cloth off. It was a wooden board, about as tall as his arm, standing up on a little foot. Near the top was a small funnel. Below the funnel, rows and rows of short nails, each row a little wider than the one above, like a triangle of nails. At the bottom, a row of narrow slots, side by side, with a sheet of glass across the front.

"I made this in 1997," he said, "at the census office in Swat. For teaching village councils what an average is. They never believed my charts. They believed this."

He took a cloth bag from his pocket. Maize grains. He poured them into the funnel, slowly.

Every grain fell onto the first nail and bounced, left or right. Then onto a nail in the next row: left or right again. Then the next. Twelve rows, twelve bounces, each one a coin toss. The grains rattled down like rain on a tin roof and dropped into the slots at the bottom.

A few grains went to the far left slot. A few to the far right. But most of them ended up near the middle, and the pile in the middle slot grew tallest, and the piles beside it a little less tall, and the ones beyond those less again, until the glass showed a smooth hill of yellow grains: low at both edges, high in the middle, curving down evenly on both sides.

"Nobody told one single grain where to go," said Sir Javed. "Each one went its own way, by chance. Run it again, and every grain will go somewhere different." He tipped the board, let the grains run out into the bag, and poured them in again. Rattle, rattle. And the same hill grew behind the glass. Not exactly the same. Almost exactly.

Zarak had seen that hill before. He'd drawn it. Week 2: the histogram of this spring's lamb weights. The stem-and-leaf plot of the thirty entry test marks. Low at the edges, high in the middle.

"It's the lambs," he said.

"It's the lambs," said Sir Javed. "And the heights of everyone in this room. And the marks in every exam I ever set. And the errors of every scale in Pakistan." He tapped the glass. "This shape has a name. It's called the **normal distribution**. A German called Gauss[N2] worked out its formula, more than two hundred years ago, and Germany thought it was so important that they printed it on a banknote, with his face beside it."

Imran said, "Does it come on the board every time?"

"Every time." Sir Javed smiled. "That's the strange thing. Lots of small random bounces, added together, always make this shape. Randomness, added up, becomes order."

> **Big question for you:** Each grain bounced left or right by pure chance, and no grain knew where the others went. But together, they made the same smooth hill every time. How can a lot of randomness add up to something so regular and predictable? Can you think of another place where many small, random things add up to something you can predict?

---

## Today's goals

By the end of today you can:

1. Describe the **normal distribution** X ~ N(μ, σ²): its shape, its mean μ and its SD σ.
2. Use the **68–95–99.7 rule** to estimate quickly.
3. **Standardise**: turn X into Z with **z = (x − μ) ÷ σ**.
4. Use the **normal table** to find P(X < a), P(X > a) and P(a < X < b).
5. Say when a normal model makes sense, and when it doesn't.

---

## Part 1: The bell curve

A **normal distribution** is a continuous distribution whose density curve is the **bell** you saw on Sir Javed's board:

```
                        ___
                    _--     --_
                  _/           \_
                _/               \_
             __/                   \__
         ___/                         \___
  ______/                                 \______
  ──────┼──────┼──────┼──────┼──────┼──────┼──────
      μ − 3σ μ − 2σ μ − σ    μ   μ + σ  μ + 2σ μ + 3σ
```

Its features:

- It's **symmetric**: the left half is a mirror of the right half.
- It has **one peak**, in the middle. The **mean, median and mode** are all the same: **μ**.
- Its spread is the **standard deviation σ**. (The curve changes from bending down to bending up exactly at μ − σ and μ + σ. Calculus Week 11 calls these **points of inflection**[N3].)
- It goes on for ever in both directions, getting closer and closer to zero, but never touching it.
- The total area under it is **1** (like every density curve, Week 11).

We write **X ~ N(μ, σ²)**. Careful: the second number is the **variance** σ², not the SD. So N(3.9, 0.5²) = N(3.9, 0.25) has SD **0.5**.

**Two numbers decide everything.** Change μ, and the bell **slides** left or right. Change σ, and the bell **stretches**: a bigger σ makes it wider and lower (the area must still be 1); a smaller σ makes it narrower and taller.

```
   small σ: tall and narrow          big σ: low and wide
           _                                ____
          / \                          ___--    --___
         /   \                     ___-              -___
  ______/     \______        _____-                      -_____
  ─────────┼─────────        ─────────────┼──────────────
           μ                              μ
```

### The lambs as a normal

This spring's 20 lambs had mean 3.91 kg and SD 0.48 kg (Week 5). Sir Javed rounds them: **mean 3.9 kg, SD 0.5 kg**. So our model is

```
W ~ N(3.9, 0.5²)      (W = a lamb's birth weight, in kg)
```

> 💭 **Pause and think:** The normal curve goes on for ever, so the model gives a tiny probability to a lamb weighing −2 kg, or 20 kg. That's impossible. Is the model wrong? Or is it "wrong in a way that doesn't matter"? (Hint: how far from μ = 3.9 is −2, in SDs? Look at the table: how big is that area?)

---

## Part 2: The 68–95–99.7 rule

For **every** normal distribution, whatever μ and σ are:

> - About **68%** of the values are within **1 SD** of the mean: between μ − σ and μ + σ.
> - About **95%** are within **2 SDs**: between μ − 2σ and μ + 2σ.
> - About **99.7%** are within **3 SDs**: between μ − 3σ and μ + 3σ.

```
                        ___
                    _--  |  --_
                  _/     |     \_
                _/   |   |   |   \_
             __/     |   |   |     \__
         ___/    |   |   |   |   |    \___
  ______/        |   |   |   |   |        \______
  ───────────────┼───┼───┼───┼───┼───────────────
                −2σ −1σ  μ  +1σ +2σ
                     |←68%→|
                 |←── 95% ──→|
```

### Worked example 1: the lambs

W ~ N(3.9, 0.5²).

```
68%: 3.9 − 0.5 = 3.4   to   3.9 + 0.5 = 4.4 kg
95%: 3.9 − 1.0 = 2.9   to   3.9 + 1.0 = 4.9 kg
99.7%: 3.9 − 1.5 = 2.4 to   3.9 + 1.5 = 5.4 kg
```

**Check with the real lambs.** Of this spring's 20 lambs, how many are between 3.4 and 4.4 kg? Count them: 3.8, 3.5, 4.1, 4.3, 3.9, 4.0, 3.6, 4.4, 4.2, 3.7, 3.4, 4.0, 3.9, 4.1. That's **14 of 20 = 70%**. The rule says 68%. And between 2.9 and 4.9: **all 20**. The rule says 95%, so 19.

**In words:** "About two lambs in three weigh between 3.4 and 4.4 kg, and almost every lamb weighs between 2.9 and 4.9 kg." That's what Baba said in Week 4: "About four kilos, give or take half."

The 68–95–99.7 rule also explains Week 5's rule that **a z-score beyond ±2 is unusual**: only about 5% of values are that far from the mean.

> 💭 **Pause and think:** If 95% are within 2 SDs, what percentage are **more** than 2 SDs **above** the mean? (Hint: the 5% outside is split between two tails, equally.)

---

## Part 3: Standardising, and the table

The 68–95–99.7 rule only works for 1, 2 or 3 SDs. What about P(W < 4.5)? 4.5 is 1.2 SDs above the mean: not a whole number of SDs.

The trick: **every** normal is the same bell, just slid and stretched. If we measure every value in **SDs from the mean**, they all become one distribution: the **standard normal**, **Z ~ N(0, 1)**, with mean 0 and SD 1.

> **Standardise:**
> ```
>          x − μ
>   z  =  ───────
>            σ
> ```
> This is the **z-score** from Week 5. Then **P(X < x) = P(Z < z)**.

For Z, someone has already worked out all the areas and put them in a **table**. The [Normal Table](Normal-Table.md) gives **Φ(z) = P(Z < z)**: the area to the **left** of z.

**To read it:** for z = 1.23, go down to row **1.2**, then across to column **.03**. You get **0.8907**.

**Three rules** for everything else:

```
More than:   P(Z > z)      = 1 − Φ(z)
Negative z:  Φ(−z)         = 1 − Φ(z)
Between:     P(a < Z < b)  = Φ(b) − Φ(a)
```

**Always draw the bell and shade the area first.** Then ask: is the shaded area the table's area (to the left of z)? If not, use a rule.

### Worked example 2: a lamb under 4.5 kg

W ~ N(3.9, 0.5²). Find P(W < 4.5).

```
z = (4.5 − 3.9) ÷ 0.5 = 0.6 ÷ 0.5 = 1.2

P(W < 4.5) = P(Z < 1.2) = Φ(1.2) = 0.8849
```

```
              ___
          _--░░░ --_
        _/░░░░░░░░░ \_
      _/░░░░░░░░░░░░░ |\_
   __/░░░░░░░░░░░░░░░░|  \__
  ─────────────┼──────┼──────
              3.9    4.5
               0     1.2   (z)
```

**In words:** about 88% of lambs weigh less than 4.5 kg.

### Worked example 3: a lamb over 4.5 kg

```
P(W > 4.5) = P(Z > 1.2) = 1 − Φ(1.2) = 1 − 0.8849 = 0.1151
```

**In words:** about 12% of lambs (1 in 9) weigh more than 4.5 kg. Out of 20 lambs, we'd expect 20 × 0.1151 ≈ **2.3**. This spring: Kala (4.6) and lamb 14 (4.8). **Two.** Very close.

### Worked example 4: a small lamb

Find P(W < 3.0).

```
z = (3.0 − 3.9) ÷ 0.5 = −0.9 ÷ 0.5 = −1.8

P(W < 3.0) = Φ(−1.8) = 1 − Φ(1.8) = 1 − 0.9641 = 0.0359
```

**In words:** fewer than 4 lambs in 100 weigh less than 3 kg. This spring, out of 20, we'd expect 0.7: less than one. There was one: Little One, at 2.9 kg.

### Worked example 5: between two weights

Find P(3.5 < W < 4.2).

```
z for 3.5:  (3.5 − 3.9) ÷ 0.5 = −0.8
z for 4.2:  (4.2 − 3.9) ÷ 0.5 = 0.6

P(3.5 < W < 4.2) = Φ(0.6) − Φ(−0.8)
                 = 0.7257 − (1 − 0.7881)
                 = 0.7257 − 0.2119
                 = 0.5138
```

**In words:** about half the lambs (51%) weigh between 3.5 and 4.2 kg.

And remember Week 11: the normal is **continuous**, so P(W = 4.2) = 0, and P(W < 4.2) is the same as P(W ≤ 4.2). Measured, not counted.

> 💭 **Pause and think:** In worked example 5, why didn't we just do Φ(0.6) − Φ(0.8)? Draw the bell, mark −0.8 and 0.6, and shade. Where is −0.8?

---

## Part 4: When is a normal model a good idea?

A normal model is a good idea when the data:

1. has **one peak**, in the middle;
2. is roughly **symmetric**: mean ≈ median;
3. comes from **many small causes added together** (like the twelve bounces of each grain: a lamb's weight depends on its mother, her food, the weather, its twin, a hundred small things).

A normal model is a **bad** idea when:

- the data is **skewed**: incomes in Daggar (the landlord, Week 3), Ustad Gul's milk (Fridays, Week 3), waiting times;
- the values are **small counts**: wolf visits in a week (0, 1, 2, ...): use Poisson;
- there's a **hard wall** near the mean: the number of days absent from school can't be below 0, and most children have 0, 1 or 2.

**A quick check:** μ − 3σ and μ + 3σ should both be possible values. For the lambs: 2.4 kg and 5.4 kg. Both possible. But passing the check isn't enough: Ustad Gul's milk (Week 3) had a long tail to the right on Fridays, so it was skewed, and still not normal. Look at the histogram too.

### Worked example 6: Bibi's eggs

Bibi's hens lay eggs whose weights are about N(56, 5²) grams. Haji Rahim, who buys eggs for his shop in the bazaar, calls an egg **large** if it weighs over 60 g. What proportion of Bibi's eggs are large?

```
z = (60 − 56) ÷ 5 = 0.8

P(X > 60) = 1 − Φ(0.8) = 1 − 0.7881 = 0.2119
```

**In words:** about 21% of Bibi's eggs, roughly 1 in 5, are large. In a basket of 30 eggs, she can expect about 6.

---

## Summary (read twice)

- **Normal** X ~ N(μ, σ²): bell-shaped, symmetric, one peak; mean = median = mode = μ; SD σ. **The second number is the variance.**
- **68–95–99.7:** within 1, 2, 3 SDs of the mean.
- **Standardise:** z = (x − μ) ÷ σ. Then Z ~ N(0, 1).
- **Table:** Φ(z) = P(Z < z) = area to the **left**.
- P(Z > z) = 1 − Φ(z). Φ(−z) = 1 − Φ(z). P(a < Z < b) = Φ(b) − Φ(a).
- **Draw the bell and shade** before every calculation.
- Use a normal for symmetric, one-peaked, measured data made of many small causes. Not for skewed data or small counts.
- Lambs N(3.9, 0.5²): P(W < 4.5) = 0.8849; P(W < 3.0) = 0.0359.

## Checklist: tick when done

- [ ] Drew a bell curve with μ, μ ± σ, μ ± 2σ, μ ± 3σ marked.
- [ ] Used the 68–95–99.7 rule for the lambs, and checked it against the 20 real weights.
- [ ] Read Φ(1.23) = 0.8907 from the table, and Φ(−1.23) using a rule.
- [ ] Did worked examples 2 to 6, with a shaded sketch for each.
- [ ] Gave one example where a normal model is a good idea, and two where it isn't.
- [ ] Did the revision questions.

## Skill tip

**Sketch, shade, standardise, table, sentence.** Five steps for every normal question. (1) **Sketch** the bell with μ in the middle. (2) **Shade** the area the question asks for. (3) **Standardise** each value to z. (4) Use the **table**, and the rules for "more than", negative z, or "between". (5) Finish with a **sentence**. The sketch takes ten seconds and catches most mistakes: if you shaded more than half the bell, your answer must be more than 0.5.

## Study tip

**Learn the table's shape, not its numbers.** You don't need to remember Φ(1.2). You do need to know: Φ(0) = 0.5 (half the bell); Φ(1) ≈ 0.84; Φ(2) ≈ 0.977; Φ(3) ≈ 0.9987. If your answer for a z of 1.5 is 0.4, something has gone wrong, because it must be between 0.84 and 0.977. Practise reading 10 values from the table until it's quick.

---

## Revision questions

1. Use the table. Find Φ(0.85), P(Z > 1.5), P(Z < −0.4) and P(−1 < Z < 2).
2. X ~ N(50, 4²). Find P(X < 56) and P(X > 45).
3. Lamb weights W ~ N(3.9, 0.5²). Find P(3.0 < W < 4.0).
4. The Khan Coach's journey to Peshawar takes T ~ N(180, 3²) minutes. Find the probability that a journey takes more than 185 minutes.
5. The heights of the boys at Zarak's college are about N(170, 6²) cm. Use the 68–95–99.7 rule: (a) between which two heights are the middle 95%? (b) About what percentage are taller than 182 cm?
6. Which of these could be modelled by a normal distribution? For each one that can't, say why.
   (a) The heights of 200 adult men. (b) The monthly incomes of families in Daggar. (c) The number of wolf visits in a week. (d) The weights of "1 kg" sugar bags filled by a machine.
7. Little One weighed 2.9 kg. Using W ~ N(3.9, 0.5²), find the proportion of lambs that weigh less than 2.9 kg. Is Little One unusual? Compare with what you found in Week 5.

## Homework

**Find a bell.** Measure 30 of something: the lengths of 30 leaves from the same tree, the heights of 30 people, the weights of 30 potatoes, or the time 30 people take to say the alphabet. Find the mean and SD (with your calculator's statistics mode). Draw a histogram. Is it a bell? Count how many values are within 1 SD of the mean. Is it close to 68%?

---

## Connections: how today links to everything else

- **Week 2:** histograms. The lamb weights were a rough bell all along.
- **Week 4:** the standard deviation. Now it has a picture: the distance from the middle to where the bell changes its bend.
- **Week 5:** z-scores. Today, they turn every normal into one table.
- **Week 11:** continuous random variables: probability is area. The normal is the most important one.
- **Calculus Week 11:** points of inflection, at μ ± σ.
- **Calculus Week 13:** the definite integral. The numbers in the normal table are areas, worked out with integration (the bell's formula is f(x) = e^(−x²/2) ÷ √(2π), for Z).
- **Weeks 13 and 14:** confidence intervals and hypothesis tests are built on the normal table.
- **Computer science:** measurement errors, the times programs take to run, and noise in images and sound are often modelled as normal. Machine learning uses it everywhere.

## End of Statistics, Chapter 56

After class, Zarak stayed behind and asked if he could pour the grains himself.

Sir Javed handed him the bag. "Slowly," he said.

Zarak poured. Rattle, rattle, rattle. The hill grew behind the glass. Then he did it again, and watched one grain, a darker one, as it went down: left, right, right, left, right, left, left, right, right, left, right, left. Six lefts, six rights. Middle slot.

"That one was ordinary," he said.

"Most are," said Sir Javed. "That's why the middle is tallest. There are lots of ways to get six lefts and six rights, and only one way to get twelve lefts." He waited. "How many ways to get six of each, out of twelve?"

Zarak thought. Week 7. Week 10. "Twelve C six." He worked it out on the board. "924. And twelve lefts is just one."

"So the board is the binomial," said Sir Javed. "B(12, ½). And when you make n big enough, the binomial becomes the bell." He covered the board with its cloth. "Everything comes back."

Zarak walked home in the cold. At the bend in the road, where you could see the whole valley, he stopped. Below him, Daggar's roofs, white with frost, and the smoke going straight up from a hundred chimneys, each one a different height. Some tall, some short, most in the middle.

He wondered if you could make a histogram of chimney smoke.

---

## A word for you before you sleep

Today you met the most famous shape in statistics: the normal distribution, the bell. You can describe it with just two numbers, μ and σ, estimate with the 68–95–99.7 rule, and use the table for any probability, by turning every value into a z-score first. Weeks 2, 4, 5 and 11 all came together today. Tomorrow, you'll run the table backwards: from a probability to a value.

---

## Notes (hard words explained)

- **[N1] Tandoor:** a clay oven, set in the ground or in a wall, for baking bread.
- **[N2] Gauss:** Carl Friedrich Gauss (1777–1855), a German mathematician. Germany's old 10-mark banknote showed his face and the normal curve. The normal distribution is sometimes called the **Gaussian distribution**.
- **[N3] Point of inflection:** a point where a curve changes from bending one way to bending the other way (Calculus Week 11).
