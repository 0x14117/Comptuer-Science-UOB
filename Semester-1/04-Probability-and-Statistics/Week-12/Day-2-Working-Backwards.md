# Statistics Week 12, Day 2: Working Backwards

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](Normal-Table.md)

---

## Yesterday, today, tomorrow

- **Yesterday:** the normal distribution N(μ, σ²), the 68–95–99.7 rule, standardising with z = (x − μ) ÷ σ, and reading probabilities from the table.
- **Today:** running the table **backwards**. From a probability to a value ("how heavy are the heaviest 10%?"), the middle 95%, and finding an unknown **mean** or **SD**.
- **Tomorrow:** the data lab: a basket of Bibi's eggs, and a Python board with nails.

## Our story: The inspector's scale (Statistics, Chapter 57)

On Wednesday, a man from the district food department came to the Daggar bazaar with a black bag and a very good scale.

He went from shop to shop. At each one, he picked up packets of sugar, flour and tea, weighed them, and wrote in a book. At the shop at the end of the row, two of the ten "1 kg" bags of sugar weighed 960 grams, and the shopkeeper got a fine and a lot of shouting, and everybody in the bazaar heard about it by lunchtime.

At Haji Rahim's grain shop, one of the ten bags was 994 grams. The inspector looked at it for a long time, then wrote something in his book and said, "Next time, Haji Sahib."

Haji Rahim was still upset on Saturday, when Zarak came to buy rice for Bibi.

"Forty years," he said. "Forty years, and never a fine." He showed Zarak how he did it: a tin, cut from an old ghee[N1] tin, that held about a kilo of sugar when it was level-full. Scoop from the 50 kg sack, level the top with your hand, pour into the bag, tie it. Fifteen seconds a bag. "Weighing every bag would take all day."

"Can I weigh some?" said Zarak.

He borrowed the digital scale from Chacha's computer shop, two doors down, and weighed thirty bags. The lightest was 979 grams. The heaviest was 1041. Mean: **1008 grams**. SD: **15 grams**.

That evening he drew the bell. N(1008, 15²). He shaded everything below 1000.

```
z = (1000 − 1008) ÷ 15 = −0.53
P(X < 1000) = Φ(−0.53) = 1 − 0.7019 = 0.298
```

Nearly **3 bags in every 10** were under a kilo. The inspector had been kind.

On Monday, Zarak asked Sir Javed a question. "If Haji Rahim wants only 1 bag in 100 to be light, how full should the tin be, on average?"

Sir Javed smiled. "Now you're asking the table to go backwards."

> **Big question for you:** Haji Rahim was honest. He wasn't trying to cheat anybody, but nearly a third of his bags were light, because his scoop was not precise. Can a person be honest and still be unfair? Whose job is it to check: the seller's, the buyer's, or an inspector's?

---

## Today's goals

By the end of today you can:

1. Use the table **backwards**: from a probability, find z.
2. Find a **value** x from a probability, using **x = μ + zσ**.
3. Find the interval that holds the **middle 95%**: μ ± 1.96σ.
4. Find an unknown **mean** μ when σ is known.
5. Find an unknown **SD** σ when μ is known.

---

## Part 1: From a probability to z

Yesterday: **value → z → probability**. Today: **probability → z → value**.

The [Normal Table](Normal-Table.md) has a small second table for this, **Table 2**. It gives the z with P(Z < z) = p:

| p | 0.50 | 0.60 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.975 | 0.99 | 0.995 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **z** | 0 | 0.2533 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 |

Three things to remember:

1. Table 2 works with the area to the **left**. "The top 10%" means 90% are to the left: use **p = 0.90**.
2. For an area to the left that's **less than 0.5**, the z is **negative**. "The bottom 10%": the z for 0.90 is 1.2816, so the z for 0.10 is **−1.2816**.
3. If p isn't in Table 2, look for it **inside** Table 1, and read the z from the row and column. Pick the closest.

### Worked example 1: reading z

```
P(Z < z) = 0.95         →  z = 1.6449
P(Z > z) = 0.05         →  left area 0.95  →  z = 1.6449
P(Z < z) = 0.25         →  the z for 0.75 is 0.6745  →  z = −0.6745
P(Z < z) = 0.88         →  not in Table 2. In Table 1: Φ(1.17) = 0.8790, Φ(1.18) = 0.8810
                           0.88 is halfway  →  z ≈ 1.175
```

---

## Part 2: From a probability to a value

Once you have z, turn it back into x. From z = (x − μ) ÷ σ:

> ```
> x  =  μ  +  z × σ
> ```
> "Start at the mean. Walk z steps of σ." (z negative: walk left.)

### Worked example 2: the heaviest 10% of lambs

W ~ N(3.9, 0.5²). How heavy must a lamb be to be in the heaviest 10%?

```
       ___
   _--     --_
 _/           \_
/               |░\_
─────────┼──────┼────
        3.9     x ?
              top 10%
```

```
Top 10% → left area 0.90 → z = 1.2816
x = 3.9 + 1.2816 × 0.5 = 3.9 + 0.641 = 4.54 kg
```

**In words:** a lamb heavier than about 4.54 kg is in the heaviest 10%. This spring, that's Kala (4.6) and lamb 14 (4.8): 2 of 20, exactly 10%.

### Worked example 3: the lightest 5%

```
Bottom 5% → left area 0.05 → z = −1.6449
x = 3.9 + (−1.6449) × 0.5 = 3.9 − 0.822 = 3.08 kg
```

**In words:** a lamb lighter than about 3.08 kg is among the lightest 5%. Baba says those are the ones to watch in the first week, and keep near the fire.

### Worked example 4: Bibi's large eggs

Bibi's eggs are N(56, 5²) grams. Haji Rahim decides to call the heaviest 12% of eggs **large**. Where is the line?

```
Top 12% → left area 0.88 → z ≈ 1.175 (from Table 1, worked example 1)
x = 56 + 1.175 × 5 = 56 + 5.9 = 61.9 g
```

**In words:** eggs over about 62 grams are "large".

> 💭 **Pause and think:** In worked example 3, z was negative, and x came out **below** the mean. In worked example 2, z was positive, and x came out above. Before you calculate, can you always tell which side of μ the answer must be? How? (Draw the bell.)

---

## Part 3: The middle 95%

Which values hold the **middle 95%**? That leaves 5% outside, split equally: 2.5% in each tail. So the right edge has 97.5% to its left: **z = 1.96**. The left edge: **z = −1.96**.

```
               ___
           _--     --_
     2.5% /    95%    \ 2.5%
     ░░_/               \_░░
  ─────┼────────┼────────┼─────
   μ − 1.96σ    μ     μ + 1.96σ
```

> **Middle 95%:** μ − 1.96σ to μ + 1.96σ.

That's why the 68–95–99.7 rule says "about 2 SDs": exactly, it's 1.96.

### Worked example 5: the middle 95% of lambs

```
3.9 − 1.96 × 0.5 = 3.9 − 0.98 = 2.92 kg
3.9 + 1.96 × 0.5 = 3.9 + 0.98 = 4.88 kg
```

**In words:** 95% of lambs weigh between 2.92 and 4.88 kg. A lamb outside that range is unusual, one of the 5% at the edges. (Little One, at 2.9, is just outside. So is nothing on the heavy side: lamb 14 was 4.8.)

Remember **1.96**. Next week, it becomes the most-used number in the course: **confidence intervals** are built from it.

---

## Part 4: Finding an unknown mean

Sometimes you know σ and a probability, and you need **μ**. Use the same formula, x = μ + zσ, and solve for μ.

### Worked example 6: Haji Rahim's tin

The tin gives sugar bags with SD **15 g**. Haji Rahim can change the average (by filling the tin a little more, with a heaped top). He wants only **1%** of bags under 1000 g. What should the mean be?

```
              ___
          _--     --_
 1%     _/           \_
 ░|_ __/                 \__
 ──┼──────────┼───────────────
  1000        μ ?
```

```
Bottom 1% → left area 0.01 → z = −2.3263

x = μ + zσ
1000 = μ + (−2.3263) × 15
1000 = μ − 34.9
μ = 1000 + 34.9 = 1034.9 g
```

**In words:** to make only 1 bag in 100 light, the tin must give **1035 grams on average**. That's 35 grams of free sugar in every bag.

### Worked example 7: a better scoop

Zarak had an idea: scoop with the tin as usual, then put the bag on the digital scale and add or take out a pinch with a spoon. Haji Rahim tried it for a day. It added five seconds a bag, and the SD fell to **5 g**.

```
1000 = μ − 2.3263 × 5 = μ − 11.6
μ = 1011.6 g
```

**In words:** with the spoon, Haji Rahim only needs to aim for 1012 grams, not 1035. He gives away 12 grams a bag instead of 35: two-thirds less. Reducing the **spread** let him reduce the **mean**.

---

## Part 5: Finding an unknown SD

Sometimes you know μ and a probability, and you need **σ**.

### Worked example 8: the Khan Coach

The Khan Coach takes 180 minutes to Peshawar on average, and its times are normal. The driver says only 5% of trips take longer than 186 minutes. Find σ.

```
Top 5% → left area 0.95 → z = 1.6449

186 = 180 + 1.6449 × σ
6 = 1.6449 σ
σ = 6 ÷ 1.6449 = 3.65 minutes
```

**In words:** the Khan Coach's times have an SD of about 3.6 minutes. Week 4 found 2.7 minutes from only seven trips. Not far off.

> 💭 **Pause and think:** If the driver had said "10% take longer than 186 minutes", would σ be bigger or smaller than 3.65? Think about it before you calculate: if more trips are slow, is the bell wider or narrower?

---

## Summary (read twice)

- **Backwards:** probability → z → value.
- Table 2 (and Table 1, read from the inside) uses the area to the **left**. "Top 10%" → p = 0.90. Bottom areas below 0.5 → **negative** z.
- **x = μ + zσ.** Start at the mean, walk z steps of σ.
- **Middle 95%:** μ ± **1.96**σ. (Middle 90%: ±1.645. Middle 99%: ±2.576.)
- **Unknown μ:** put x, z and σ into x = μ + zσ; solve for μ.
- **Unknown σ:** put x, z and μ into x = μ + zσ; solve for σ.
- A smaller SD lets you move the mean closer to the limit: precision saves money.
- Lambs: top 10% above 4.54 kg; middle 95% from 2.92 to 4.88 kg.

## Checklist: tick when done

- [ ] Read z from Table 2 for 0.95, 0.05, 0.25, and from Table 1 for 0.88.
- [ ] Found the heaviest 10% and lightest 5% of lambs.
- [ ] Found the middle 95% of lambs, and know where 1.96 comes from.
- [ ] Found μ for Haji Rahim's tin with σ = 15 and with σ = 5.
- [ ] Found σ for the Khan Coach.
- [ ] Did the revision questions, with a sketch for each.

## Skill tip

**"Top" means "turn it round".** Before you go to the table, write one line: "**Area to the left = ...**". The top 10% means area to the left = 0.90. The bottom 10% means area to the left = 0.10, so z is negative. Then check your answer with the sketch: a "top" answer must be **above** the mean, and a "bottom" answer **below** it.

## Study tip

**Check backwards with forwards.** After you find x, put it back in the forwards direction. For example: is P(W > 4.54) really about 0.10? z = (4.54 − 3.9) ÷ 0.5 = 1.28; 1 − Φ(1.28) = 1 − 0.8997 = 0.1003 ✓. It takes thirty seconds, and it catches sign mistakes every time.

---

## Revision questions

1. Find z: (a) P(Z < z) = 0.90. (b) P(Z > z) = 0.05. (c) P(Z < z) = 0.25. (d) P(−z < Z < z) = 0.99.
2. Lamb weights W ~ N(3.9, 0.5²). Find the weight that 75% of lambs are lighter than.
3. The boys at Zarak's college have heights N(170, 6²) cm. (a) For the class photo, the shortest 10% sit in the front row. Below what height do you sit at the front? (b) Above what height are the tallest 2.5%?
4. Bibi's eggs are N(56, 5²) grams. Haji Rahim wants to call the heaviest 20% **large**. Where should the line be?
5. A machine fills milk bottles with SD 8 ml. Only 2.5% of bottles may hold less than 500 ml. What should the machine's mean be?
6. Sana's walk to college takes 25 minutes on average, and the times are normal. On 10% of days, it takes more than 30 minutes. Find the SD.
7. Explain to Haji Rahim, in two or three sentences, why a more precise scoop (smaller SD) saves him money, even though he still sells the same "1 kg" bags.

## Homework

**Run your data backwards.** Use the 30 measurements from yesterday's homework. Using N(your mean, your SD²), find the value that only the top 10% should be above. Then count: how many of your 30 values are above it? The model says 3. Is it close?

---

## Connections: how today links to everything else

- **Day 1:** today is Day 1 run in reverse.
- **Week 4:** precise and imprecise scales (the digital scale and the hook scale). Today, precision becomes money.
- **Week 5:** percentiles. "The heaviest 10%" is the 90th percentile.
- **Week 13:** confidence intervals: mean ± 1.96 × (something). Today's middle 95% is the first step.
- **Week 14:** hypothesis tests ask: is this value in the top 5% (or bottom 5%)? That's today's backwards table.
- **Computer science:** a web company promises that 99% of pages load in under 2 seconds. Finding how fast the **average** must be, when you know the spread, is worked example 6 again.

## End of Statistics, Chapter 57

On Saturday, Zarak went back to Haji Rahim's shop with Chacha's scale.

Haji Rahim had been using the spoon for a week. There was a little pile of sugar beside the scale, where the pinches went, and a small tin spoon in it.

Zarak weighed thirty bags again. Lightest: 1003. Heaviest: 1021. Mean: 1012. SD: 5.

"Not one under a kilo," said Zarak.

Haji Rahim looked at the numbers for a long time. Then he took a pencil from behind his ear and did a sum on the back of an old bill.

"Thirty-five grams a bag, before," he said. "If I'd done it the old way, safe, with the heaped tin. Twelve now. Twenty-three grams saved, every bag. Three hundred bags a month." He did more sums. "Nearly seven kilos of sugar a month. Over a thousand rupees."

"And no fines," said Zarak.

"And no fines." Haji Rahim put the pencil back behind his ear. He picked up a 1 kg bag, one of the new ones, and held it out. "For Bibi," he said. "From the spoon."

Zarak took it home. Bibi weighed it on Baba's scale, out of habit, because she weighed everything.

1009 grams.

"Honest man," she said.

---

## A word for you before you sleep

Today you ran the normal table backwards: from a probability to z, and from z to a value with x = μ + zσ. You found the middle 95% (μ ± 1.96σ), and you found an unknown mean and an unknown SD. And you saw that a smaller spread can save real money. Tomorrow, the data lab: a hundred of Bibi's eggs, and a board with nails, in Python.

---

## Notes (hard words explained)

- **[N1] Ghee:** butter that has been heated and cleared, used for cooking. In Pakistan, it's often sold in large metal tins.
