# Statistics Week 4, Day 2: Variance and Standard Deviation

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a scientific calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** the range, the quartiles, the IQR, and box plots. Two buses with the same mean and very different spread.
- **Today:** the **standard deviation**: how far, typically, the values are from the mean. The most used measure of spread in all of statistics. And why you sometimes divide by **n − 1**.
- **Tomorrow:** the data lab: the spread of the flock, and a test of the two scales.

## Our story: Two scales, one bag (Statistics, Chapter 17)

Ever since Week 1, one question had been sitting at the back of Zarak's mind like a stone in a shoe.

Forty years ago, Baba weighed his lambs on the old hook scale at the bazaar: a spring, a hook and a pointer, hanging from a beam outside the grain shop. This spring, he weighed them on Chacha's shiny digital scale. If the old scale was wrong, then the half kilo might not be real at all.

The hook scale was still there, outside the grain shop. Rusty, but working.

So on Tuesday, Zarak took a sealed bag of flour, clearly marked **5 kg**, and weighed it on both scales. Five times each, taking it off and putting it back on every time.

```
Chacha's digital scale: 5.01, 4.99, 5.00, 5.01, 4.99
Old hook scale:         5.2,  4.8,  5.0,  5.3,  4.7
```

He found the means. Digital: 25.00 ÷ 5 = **5.00 kg**. Hook: 25.0 ÷ 5 = **5.0 kg**.

Both exactly right, on average. So the hook scale wasn't **biased**: it didn't read too high or too low. That was good news for Baba's half kilo.

But it was **wobbly**. Each time, the pointer settled somewhere different: up to three tenths of a kilo out. The digital scale never wandered more than one hundredth.

The grain-shop owner, watching, shrugged. "It's a spring. It bounces. You read it when it stops." He grinned. "Mostly it stops."

"How do I measure the wobble?" Zarak asked Sir Javed the next day. "The range? The IQR? With five readings, the quartiles are a bit silly."

"Use all five readings," said Sir Javed. "Ask each one how far it is from the mean. Then find the typical distance." He picked up a marker. "That's called the **standard deviation**. It's the most important number you'll learn this year after the mean. Sit down. This takes a whole lesson."

> **Big question for you:** The hook scale was right **on average** but wrong every single time. The digital scale was nearly right every time. Which would you rather have weighing your medicine? Your gold? Your lambs? Can something be "right on average" and still be useless? Can a person?

---

## Today's goals

1. Find the **deviations** from the mean, and see why they always add up to zero.
2. Find the **variance** and the **standard deviation** (SD) of a list, step by step, with a table.
3. Explain what the SD **means**: the typical distance from the mean.
4. Use the **shortcut formula** σ² = Σx² ÷ n − x̄², and find the SD from a **frequency table**.
5. Know when to divide by **n − 1** (a sample), and use your calculator's **σx** and **sx**.

---

## Part 1: Deviations from the mean

A **deviation** **[N1]** is how far a value is from the mean: **x − x̄**. Positive if the value is above the mean, negative if below.

### Worked example 1: the hook scale

x̄ = 5.0.

| x | x − x̄ |
|---|---|
| 5.2 | +0.2 |
| 4.8 | −0.2 |
| 5.0 | 0 |
| 5.3 | +0.3 |
| 4.7 | −0.3 |
| **Total** | **0** |

The natural idea: "the typical deviation is the mean of the deviations." But they add up to **zero**. The pluses and minuses cancel exactly.

They **always** do. That's what the mean is: the balance point. The deviations above it exactly balance the deviations below it. (Remember the ruler and coins.)

So the mean deviation is always 0, and tells us nothing. We need to get rid of the minus signs.

### Square them

Squaring makes every deviation positive: (−0.2)² = 0.04, the same as (+0.2)² = 0.04.

| x | x − x̄ | (x − x̄)² |
|---|---|---|
| 5.2 | +0.2 | 0.04 |
| 4.8 | −0.2 | 0.04 |
| 5.0 | 0 | 0 |
| 5.3 | +0.3 | 0.09 |
| 4.7 | −0.3 | 0.09 |
| **Total** | **0** | **0.26** |

The total of the squared deviations, **Σ(x − x̄)²**, is 0.26.

---

## Part 2: Variance and standard deviation

The **variance** **[N2]** is the **mean of the squared deviations**:

**variance σ² = Σ(x − x̄)² ÷ n**

For the hook scale: σ² = 0.26 ÷ 5 = **0.052**.

But the units are wrong. We squared kilograms, so the variance is in **square kilograms**: kg². Nobody knows what a square kilogram is. So we undo the square with a **square root**:

**standard deviation σ = √variance = √(Σ(x − x̄)² ÷ n)**

σ = √0.052 ≈ **0.23 kg**.

**In words:** "The hook scale's readings are typically about 0.23 kg away from the true weight."

The symbol **σ** **[N3]** is the small Greek letter **sigma**. (The big one, Σ, means "add up". The small one, σ, means standard deviation. Same letter, two jobs.)

### The steps, every time

1. Find the mean x̄.
2. For each value, find the deviation x − x̄.
3. Square each deviation.
4. Add the squares: Σ(x − x̄)².
5. Divide by n: that's the variance σ².
6. Square root: that's the SD σ.

### Worked example 2: the digital scale

x̄ = 5.00.

| x | x − x̄ | (x − x̄)² |
|---|---|---|
| 5.01 | +0.01 | 0.0001 |
| 4.99 | −0.01 | 0.0001 |
| 5.00 | 0 | 0 |
| 5.01 | +0.01 | 0.0001 |
| 4.99 | −0.01 | 0.0001 |
| **Total** | **0** | **0.0004** |

```
σ² = 0.0004 ÷ 5 = 0.00008
σ  = √0.00008 ≈ 0.009 kg
```

**In words:** "The digital scale's readings are typically less than one hundredth of a kilogram (9 grams) from the true weight. The hook scale's SD (0.23 kg) is about 25 times bigger."

### Worked example 3: the two buses

```
Khan Coach (x̄ = 180):
  x:          175  178  180  180  181  182  184
  x − x̄:      −5   −2    0    0   +1   +2   +4
  (x − x̄)²:   25    4    0    0    1    4   16     Σ = 50
  σ² = 50 ÷ 7 ≈ 7.14     σ = √7.14 ≈ 2.7 minutes

Flying Coach (x̄ = 180):
  x:          130  150  165  180  195  210  230
  x − x̄:     −50  −30  −15    0  +15  +30  +50
  (x − x̄)²: 2500  900  225    0  225  900 2500     Σ = 7250
  σ² = 7250 ÷ 7 ≈ 1035.7     σ = √1035.7 ≈ 32.2 minutes
```

**In words:** "A Khan Coach trip is typically within about 3 minutes of 3 hours. A Flying Coach trip is typically about half an hour away from 3 hours, early or late."

---

## Part 3: What the SD means

The SD is the **typical distance from the mean**. (It's not exactly the average distance, because of the squaring and square-rooting, but it's close, and that's the right way to think of it.)

Three things to remember:

1. **SD = 0** means every value is the same. No spread at all.
2. **Bigger SD, more spread.** The SD is in the **same units** as the data (kg, minutes, marks).
3. **Most values are within 2 SDs of the mean.** For most data sets you'll meet, almost all the values lie between **x̄ − 2σ** and **x̄ + 2σ**. (In Week 12, the normal distribution will make this exact: about 95%.)

Check with the Flying Coach: x̄ ± 2σ = 180 ± 64 = **116 to 244** minutes. All 7 trips (130 to 230) are inside. ✓

> 💭 **Pause and think:** The SD uses **every** value, like the mean. So which team is it on: the mean and range (pulled by extremes) or the median and IQR (resistant)? What would the landlord (900) do to the SD of the tea stall incomes? (Answer: it goes from about 6 thousand to about 260 thousand. The SD is on the mean's team.)

---

## Part 4: The shortcut formula

The table method is clear, but when the mean isn't a round number, every deviation is a messy decimal. There's a shortcut that gives exactly the same answer:

**σ² = (Σx² ÷ n) − x̄²**

In words: **the mean of the squares, minus the square of the mean.**

### Worked example 4: Khan Coach, the shortcut way

```
Σx² = 175² + 178² + 180² + 180² + 181² + 182² + 184²
    = 30625 + 31684 + 32400 + 32400 + 32761 + 33124 + 33856
    = 226850
Σx² ÷ n = 226850 ÷ 7 = 32407.14...
x̄² = 180² = 32400
σ² = 32407.14 − 32400 = 7.14     σ ≈ 2.7 ✓ (the same as before)
```

⚠️ **Don't round the mean** before squaring it, and don't round Σx² ÷ n. The shortcut subtracts two big, nearly equal numbers, so a tiny rounding error becomes a big error in the answer. Keep all the digits until the very end.

### Worked example 5: the flock books

```
Old book:    Σx = 40.2,  Σx² = 136.76,  n = 12,  x̄ = 3.35
  σ² = 136.76 ÷ 12 − 3.35² = 11.39667 − 11.2225 = 0.17417
  σ  ≈ 0.42 kg

This spring: Σx = 78.2,  Σx² = 310.42,  n = 20,  x̄ = 3.91
  σ² = 310.42 ÷ 20 − 3.91² = 15.521 − 15.2881 = 0.2329
  σ  ≈ 0.48 kg
```

**In words:** "This spring's lambs are a little more spread out (SD 0.48 kg) than the old book's (SD 0.42 kg), but not by much. The big change is in the centre (+0.56 kg), not the spread." (That agrees with yesterday's box plots.)

---

## Part 5: SD from a frequency table

With frequencies, every Σ gets an f, just like the mean last week:

**x̄ = Σfx ÷ Σf    σ² = (Σfx² ÷ Σf) − x̄²**

### Worked example 6: Laila's families

Add one more column: **fx²** (that's f × x × x, not (fx)²).

| x | f | fx | fx² |
|---|---|---|---|
| 1 | 1 | 1 | 1 |
| 2 | 3 | 6 | 12 |
| 3 | 5 | 15 | 45 |
| 4 | 6 | 24 | 96 |
| 5 | 3 | 15 | 75 |
| 6 | 1 | 6 | 36 |
| 7 | 1 | 7 | 49 |
| **Total** | **20** | **74** | **314** |

```
x̄ = 74 ÷ 20 = 3.7
σ² = 314 ÷ 20 − 3.7² = 15.7 − 13.69 = 2.01
σ  = √2.01 ≈ 1.42 children
```

**In words:** "Laila's families have a mean of 3.7 children, with a standard deviation of about 1.4: most families have between about 1 and 6 children (3.7 ± 2 × 1.4)."

⚠️ **fx² trap:** for the row x = 4, f = 6: fx² = 6 × 4² = 6 × 16 = **96**. Not (6 × 4)² = 576.

---

## Part 6: Dividing by n − 1 (samples)

There's one more twist, and every calculator shows it, so you need to know it.

So far, we've divided by **n**. That's right when the data **is** the whole group you care about: the 12 lambs in the old book, the 20 families Laila asked, **as themselves**.

But often your data is a **sample**, and you want to know the spread of the whole **population**. For example: the 7 Khan Coach trips are a sample of **all** Khan Coach trips. You want to know how reliable the bus is **in general**.

A sample's values are always a little closer to **their own** mean than to the true population mean (because the sample mean is calculated from those very values). So dividing by n gives an SD that is, on average, a little **too small**. The fix is to divide by a slightly smaller number: **n − 1**.

**Sample standard deviation: s = √(Σ(x − x̄)² ÷ (n − 1))**

### Worked example 7: Khan Coach as a sample

```
Σ(x − x̄)² = 50, n = 7
σ (divide by n):      √(50 ÷ 7) ≈ 2.67 minutes
s (divide by n − 1):  √(50 ÷ 6) ≈ 2.89 minutes
```

The difference matters for small samples. For large n, n and n − 1 are almost the same.

### Which one, when?

| Your data is... | Use | Divide by | Calculator key |
|---|---|---|---|
| the **whole group** you care about | **σ** (population SD) | n | **σx** (or σn) |
| a **sample**, used to learn about a bigger population | **s** (sample SD) | n − 1 | **sx** (or sn−1) |

From Week 13 on (samples and estimates), you'll use **s** almost all the time. Until then, the questions will tell you which, and if they don't, use σ and say so.

### Using your calculator

Most scientific calculators have a **STAT** (statistics) mode. The keys are different on different makes, so look in your calculator's booklet, but the steps are always:

1. Switch to STAT mode, "1-VAR" (one variable).
2. Type each value and press = (or DATA, or M+).
3. Ask for **x̄**, **σx** and **sx**.

Try it with the hook scale (5.2, 4.8, 5.0, 5.3, 4.7). You should get x̄ = 5, σx ≈ 0.228, sx ≈ 0.255. **Always** do one example by hand first, so you know what the calculator is doing. Then let it do the work.

---

## Summary (read twice)

- **Deviation** = x − x̄. Deviations always add up to **0**, so we square them.
- **Variance** σ² = Σ(x − x̄)² ÷ n: the mean squared deviation (in squared units).
- **Standard deviation** σ = √variance: the **typical distance from the mean**, in the data's own units.
- SD = 0: no spread. Most values are within **2 SDs** of the mean.
- **Shortcut:** σ² = Σx² ÷ n − x̄². Don't round in the middle.
- **Frequency table:** σ² = Σfx² ÷ Σf − x̄². fx² = f × x², not (fx)².
- **Sample:** divide by **n − 1** to get **s**. Calculator: **σx** (÷ n) and **sx** (÷ n − 1).
- The SD is on the **mean's team**: pulled by outliers. The IQR is on the median's team.
- **The scales:** both right on average (5.00 kg); hook SD ≈ 0.23 kg, digital SD ≈ 0.009 kg.

## Checklist: tick when done

- [ ] Saw that deviations add up to zero, for the hook scale.
- [ ] Found the SD of the hook scale and the digital scale with a table.
- [ ] Found the SD of both buses, and said what each means in words.
- [ ] Used the shortcut formula for the Khan Coach and the flock books.
- [ ] Found the SD of Laila's families from the frequency table.
- [ ] Found σ and s for the Khan Coach, and know which is which on my calculator.
- [ ] Did the revision questions.

## Skill tip

**Always do the table.** For your first ten standard deviations, draw the full table: x, x − x̄, (x − x̄)². Check that the middle column adds up to 0 (or very nearly, if you rounded the mean). If it doesn't, you've made a mistake in the mean or a deviation, and you've caught it before it spoils the answer.

## Study tip

**Guess first.** Before you calculate any SD, look at the data and **guess**: "the values are mostly within about 5 of the mean, so the SD is about 3 or 4." Then calculate. If your answer is 0.3 or 30, something's wrong. After a few weeks of guessing, you'll be surprisingly good at it, and you'll catch most mistakes before your teacher does.

---

## Revision questions

1. Find the mean, the deviations, the variance and the SD (σ) of: 4, 6, 8, 10, 12. Check that the deviations add up to 0.
2. Find the SD (σ) of: 2, 2, 2, 2, 2. Explain your answer without calculating.
3. Use the shortcut formula to find σ for: 3, 5, 6, 8, 13.
4. The number of goats in 20 families (last week, B6): 0 goats: 2, 1: 5, 2: 8, 3: 4, 4: 1. The mean was 1.85. Find σ.
5. Two machines fill 1 kg bags of sugar. Machine A: mean 1.00 kg, SD 0.05 kg. Machine B: mean 1.00 kg, SD 0.01 kg. Which machine is better? Why? Between what weights do almost all of Machine A's bags lie?
6. Five students' heights (cm), a sample from a college: 160, 165, 170, 175, 180. Find σ and s. Which should you use to describe the spread of heights in the whole college?
7. A data set has mean 50 and SD 0. What can you say about the data?

## Homework

1. **Your own scale.** If you have a kitchen scale or bathroom scale at home, weigh the same object (a bag of flour, a book, a water bottle) 5 times, taking it off each time. Find the mean and the SD. How precise is your scale?
2. **Calculator practice.** Use your calculator's STAT mode to find x̄, σx and sx for the 30 entry-test marks (Week 2). You should get x̄ ≈ 34.67, σx ≈ 9.09, sx ≈ 9.25.

---

## Connections: how today links to everything else

- **Yesterday:** the range and IQR: today's SD is the third measure of spread, and the most powerful.
- **Week 3:** the mean, the balance point: deviations from it always add up to zero.
- **Week 5:** **z-scores**: how many SDs a value is from the mean. A lamb 2 SDs above the mean is unusually big.
- **Week 12:** the normal distribution: the SD becomes the "step size" of the bell curve.
- **Calculus:** the square root, and the squares in Σ(x − x̄)², from Calculus Weeks 1 and 2.
- **Physics (Semester 2):** measurement **precision** (how wobbly) and **accuracy** (whether it's biased): exactly what Zarak tested today.

## End of Statistics, Chapter 17

That evening, Zarak explained the two scales to Baba.

"Both right on average," he said. "The hook scale isn't too heavy or too light. It just wobbles. About a quarter of a kilo each time."

Baba frowned. "Then my old weights are wrong?"

"Each one might be a little wrong. Up a bit, or down a bit. But the wobbles go both ways, so when you take the mean of twelve lambs, they mostly cancel out." Zarak paused. "The mean is still about right. So the half kilo is probably real. **If** the hook scale forty years ago wobbled the same way as it does now, and wasn't biased."

"It was the same scale," said Baba. "It's hung outside Haji Rahim's shop since before you were born. Before your father was born."

"Then the half kilo is real," said Zarak. "Probably."

Baba considered the word "probably", the way he considered the sky before a long walk. "You say 'probably' a lot now," he said.

"Sir Javed says it's the most honest word in statistics."

"Hmph," said Baba. But he didn't sound displeased. He sounded like a man who had been right for forty years and was glad, at last, to have a number that agreed with him. Probably.

---

## A word for you before you sleep

Today you learnt the standard deviation, step by step: deviations, squares, the mean of the squares, and a square root. You learnt what it means (the typical distance from the mean), two ways to calculate it, how to do it from a table, and why samples divide by n − 1. It's a lot for one day. Go back over Worked example 3 tomorrow morning, slowly. The SD will be with you in every week from now until the end of the course.

---

## Notes (hard words explained)

- **[N1] Deviation:** the distance of a value from the mean, x − x̄. Can be positive or negative.
- **[N2] Variance:** the mean of the squared deviations, σ² = Σ(x − x̄)² ÷ n.
- **[N3] σ (small sigma):** the symbol for the (population) standard deviation. s is used for the sample SD.
- **Biased (for a measuring tool):** reading too high, or too low, on average.
- **Precise:** giving nearly the same reading every time. (The digital scale is precise; the hook scale isn't.)
- **Accurate:** correct on average, not biased. (Both scales were accurate in Zarak's test.)
- **Square root (√):** the number that, multiplied by itself, gives the original number. √9 = 3.
