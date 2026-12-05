# Statistics Week 13, Day 3: Data Lab: A Thousand Samples

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a calculator, the [Normal Table](../Week-12/Normal-Table.md), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** confidence intervals: x̄ ± 1.96 × σ ÷ √n; what "95% confident" means; 90% and 99%; sample sizes; intervals for a proportion.
- **Today:** a population where we **know** the truth: Bibi's 100 eggs, with μ = 56 g. Take samples, make intervals, and count how many catch 56. Then `samples.py` does it a thousand times, saves the means in a file, and shows the central limit theorem turning Baba's skewed wolf sticks into a bell.
- **Tomorrow:** 20 practice problems.

## Our story: The one that missed (Statistics, Chapter 63)

Shahzeb's cup was full now. Zarak had cut a hundred slips, numbered 1 to 100, one for each egg in his notebook from Week 12. Egg 1 was 49 grams. Egg 100 was 50 grams. The whole hundred had a mean of **56 grams**, exactly.

"So we already know the answer," said Shahzeb, shaking the cup.

"That's the point," said Zarak. "When you know the answer, you can check if the method works."

Shahzeb picked ten slips. Zarak looked up each egg, wrote the ten weights, found the mean, and put the slips back. Then he made a 95% interval: the mean, plus or minus 3.1 grams.

Sample 1: 53.6, so 50.5 to 56.7. "It's got 56 in it," said Shahzeb.

Sample 2: 55.7. 52.6 to 58.8. Yes.

Sample 3: 54.3. 51.2 to 57.4. Yes.

Sample 4: 59.2. Shahzeb had picked egg 35 and egg 33 and egg 56, all big ones. 56.1 to 62.3.

Shahzeb looked at it. "It hasn't got 56."

"No."

"So it's **wrong**." He seemed shocked. "We did everything right. The cup is honest. And it's wrong."

"It's one of the five," said Zarak. "Five in a hundred miss. That's what 95% means." He pointed at the interval. "If this was the only one we had, we'd never know it had missed. That's the hard part."

Shahzeb was quiet. Then he did sample 5 (55.6, 52.5 to 58.7: yes) very carefully, as if the cup might be watching.

The next afternoon, at Chacha's shop, Zarak typed `samples.py` into the shop computer, while Faheem watched over his shoulder. A thousand samples, a thousand intervals, in less than a second.

**Intervals that caught 56: 952 out of 1000.**

"Forty-eight missed," said Faheem. "Is that bad?"

"It's perfect," said Zarak. "It's supposed to be about fifty."

> **Big question for you:** A 95% confidence interval is wrong 1 time in 20, and when it's wrong, nothing tells you. Is that good enough? For deciding how many sweaters to buy? For deciding whether a medicine is safe? For deciding whether someone is guilty in court? How sure is "sure enough", and who should decide?

---

## How to work today

1. Write **σ ÷ √n** before every calculation with a sample mean.
2. For every interval: **SE, margin, interval, sentence**.
3. Remember: here, we **know** μ = 56. In real life, you never do.
4. Draw the data or the means before you decide whether they're a bell.
5. Finish every task with **sentences in words**.

---

## The data

**The population:** Bibi's 100 eggs from Week 12 ([Day 3](../Week-12/Day-3-Data-Lab-The-Egg-Basket.md)): μ = **56.0 g**, σ = **5.03 g** (use **5** for hand calculations).

**Shahzeb's five samples** (each 10 eggs, picked from the cup with replacement):

| Sample | Egg numbers | Weights (g) |
|---|---|---|
| 1 | 27, 34, 50, 4, 25, 29, 51, 94, 73, 1 | 53, 54, 57, 52, 55, 52, 53, 55, 56, 49 |
| 2 | 83, 33, 87, 46, 91, 23, 4, 38, 87, 10 | 63, 63, 44, 62, 52, 64, 52, 51, 44, 62 |
| 3 | 47, 2, 14, 55, 45, 55, 97, 13, 51, 66 | 52, 58, 47, 54, 51, 54, 57, 57, 53, 60 |
| 4 | 75, 39, 35, 92, 9, 59, 56, 33, 74, 42 | 58, 59, 62, 57, 61, 56, 63, 63, 55, 58 |
| 5 | 73, 1, 93, 91, 6, 84, 25, 80, 80, 62 | 56, 49, 58, 52, 53, 59, 55, 59, 59, 56 |

(Egg 87 came up twice in sample 2, and egg 80 twice in sample 5. With replacement, that can happen.)

**Baba's wolf sticks** (Week 11): 60 weeks, μ = **1.2** visits a week, σ = √1.193 = **1.09**. Very skewed: 19 weeks with 0, 20 with 1, 13 with 2, 6 with 3, 2 with 4.

---

## Task 1: Five sample means (10 minutes)

(a) Find the mean of each of Shahzeb's five samples.
(b) The 100 single eggs went from 44 to 66 g. What range do the five **means** cover?
(c) Find SD(X̄) for samples of 10: σ ÷ √10. Then, using 56 ± 2 × SD(X̄), between which values should about 95% of sample means be? Are all five inside?

---

## Task 2: Five intervals (15 minutes)

(a) Find the margin of error for a 95% interval with n = 10 and σ = 5.
(b) Make the 95% interval for each sample. Draw all five on one number line from 48 to 64 g, one above the other, like the picture in Day 2. Draw a vertical line at 56.
(c) How many of the five catch 56? Which one misses? Why did it miss? (Look at its eggs.)
(d) Shahzeb says: "One out of five missed. That's 20%, not 5%. The method is broken." Write two sentences to answer him.

---

## Task 3: Using the distribution of X̄ (10 minutes)

(a) Write the distribution of the mean of 10 eggs: X̄ ~ N(56, ...).
(b) Find P(X̄ > 58). In five samples, how many would you expect above 58? How many were there?
(c) Find P(one egg > 58). Why is it so much bigger than (b)?

---

## Task 4: The skewed wolf sticks (10 minutes)

(a) Draw a quick bar chart of the 60 weeks (0 to 4 visits). Describe its shape.
(b) Find SD(X̄) for the mean of **4** weeks, and for the mean of **30** weeks.
(c) For means of 30 weeks, use the CLT: between which values should 95% of the means be?
(d) This winter, Baba counted 9 visits in 4 weeks: a mean of 2.25 a week. Using SD(X̄) for 4 weeks, find the z-score of 2.25. Why should you be **careful** using the normal table for this one? (Hint: is n large? Is the population normal?)

---

## Task 5: Let Python check (20 minutes)

The program uses `random.choice` (Programming Week 9) to pick from a list, a **function** with two inputs (Week 7), a **dictionary** to count (Week 12), and it **writes a file** (Week 13).

Type this in Thonny, and save it as `samples.py`:

```python
# samples.py
# A thousand samples: sample means, confidence intervals, and the central limit theorem.
import random

eggs = [49, 58, 63, 52, 49, 53, 51, 55, 61, 62,
        53, 50, 57, 47, 50, 60, 64, 53, 53, 55,
        55, 54, 64, 53, 55, 53, 53, 54, 52, 53,
        44, 56, 63, 54, 62, 63, 54, 51, 59, 56,
        61, 58, 46, 55, 51, 62, 52, 56, 56, 57,
        53, 65, 49, 62, 54, 63, 60, 52, 56, 57,
        60, 56, 51, 66, 59, 60, 65, 63, 57, 45,
        60, 63, 56, 55, 58, 54, 63, 48, 56, 59,
        63, 56, 63, 59, 63, 55, 44, 56, 54, 55,
        52, 57, 58, 55, 53, 59, 57, 61, 48, 50]

sticks = [0, 2, 0, 2, 2, 3, 1, 0, 0, 1, 1, 0,
          0, 1, 4, 2, 1, 2, 1, 2, 0, 1, 1, 2,
          2, 4, 3, 2, 0, 0, 1, 1, 3, 1, 0, 0,
          2, 2, 1, 2, 0, 3, 1, 1, 0, 0, 0, 1,
          3, 1, 1, 0, 1, 3, 0, 0, 2, 1, 0, 1]


def sample_mean(population, n):
    # pick n values at random, with replacement, and return their mean
    total = 0
    for i in range(n):
        total = total + random.choice(population)
    return total / n


def chart(means, places):
    # count the means, rounded to "places" decimal places, and draw a star for every 5
    counts = {}
    for m in means:
        key = round(m, places)
        counts[key] = counts.get(key, 0) + 1
    for key in sorted(counts):
        print(key, "  ", "*" * (counts[key] // 5))


# Part 1: 1000 samples of 10 eggs, and a 95% interval from each
mu = 56.0
sigma = 5.03
n = 10
margin = 1.96 * sigma / n ** 0.5

caught = 0
means = []
for s in range(1000):
    m = sample_mean(eggs, n)
    means.append(m)
    if m - margin < mu < m + margin:
        caught = caught + 1

print("Margin of error:", round(margin, 2))
print("Intervals that caught 56:", caught, "out of 1000")

# save the 1000 means in a file
with open("means.txt", "w") as f:
    for m in means:
        f.write(str(m) + "\n")

# Part 2: the shape of the egg means (rounded to whole grams)
print()
chart(means, 0)

# Part 3: the wolf sticks are skewed. What do means of 30 weeks look like?
print()
week_means = []
for s in range(1000):
    week_means.append(sample_mean(sticks, 30))
chart(week_means, 1)
```

Run it. Everything changes a little each time. You should see something like:

```
Margin of error: 3.12
Intervals that caught 56: 952 out of 1000

51.0
52.0    *
53.0    ***********
54.0    *******************************
55.0    *******************************
56.0    **************************************************
57.0    ***************************************
58.0    ***********************
59.0    *******
60.0    **

0.6
0.7    *
0.8    *****
0.9    ***********
1.0    *************************
1.1    **********************************
1.2    *****************************************
1.3    ************************************
1.4    *********************
1.5    **********
1.6    ********
1.7    *
1.8    *
1.9
```

(a) Run it three times. Write down how many intervals caught 56 each time. Are they close to 950?

(b) Change `n = 10` to `n = 40`. What happens to the margin of error? To the number caught? Explain both.

(c) Change `1.96` to `1.645`. About how many intervals catch 56 now? Why?

(d) Put `n = 10` and `1.96` back. In Part 3, change `30` to `4`. Run it. Is the chart of the means of 4 weeks still a bell? Describe its shape. What does this tell you about the CLT?

(e) Open `means.txt` in Notepad. How many lines does it have? Then write a **new** short program, `read_means.py`, that reads `means.txt` (Programming Week 13: `with open(...)`, a `for` loop, `float(line.strip())`), and prints the mean and SD of the 1000 means. What should they be close to?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: five means; their range; SD(X̄) and the 95% range | 2 |
| Task 2: margin; five intervals drawn; which missed; answer to Shahzeb | 2 |
| Task 3: distribution of X̄; P(X̄ > 58); compared with one egg | 2 |
| Task 4: bar chart; SD(X̄) for 4 and 30 weeks; the 95% range; the careful z | 2 |
| Task 5: `samples.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found the means of Shahzeb's five samples, and compared their spread with σ ÷ √10.
- [ ] Made and drew five 95% intervals, and found the one that missed.
- [ ] Used X̄ ~ N(56, 5²/10) for a probability, and compared with one egg.
- [ ] Worked out the standard errors for the wolf sticks, and thought about when the CLT is safe.
- [ ] Typed and ran `samples.py`, did the checks, and wrote `read_means.py`.
- [ ] Marked my lab out of 10.

## Skill tip

**Test a method where you know the answer.** Today you used a population whose mean you **knew** (56 g) to check that the confidence-interval method works: about 95% of intervals caught it. Scientists and programmers do this all the time: before you trust a method on unknown data, try it on data where you already know the answer. In programming, it's called **testing**, and it's how you trust your own code.

## Study tip

**Keep `samples.py`.** Next week, for hypothesis tests, you can change it to ask a new question: "if μ really is 56, how often would a sample of 10 have a mean as high as 59.2?" Programs you write are tools. Keep a folder of them, with a one-line comment at the top of each saying what it does.

---

## Connections: how today links to everything else

- **Days 1 and 2:** the standard error, the CLT and confidence intervals, tested on a population where we know the truth.
- **Week 1:** Shahzeb's cup: random sampling with replacement.
- **Week 11:** the wolf sticks: a skewed Poisson population.
- **Week 12:** the egg basket, and the bell from the board with nails.
- **Programming Weeks 7, 9, 12 and 13:** functions, `random.choice`, dictionaries, and writing and reading files.
- **Week 14:** "sample 4 had mean 59.2: is that chance, or are these eggs heavier?" is a hypothesis test.

## End of Statistics, Chapter 63

That night, Shahzeb couldn't sleep. He came into the room where Zarak was finishing Task 4.

"Sample four," he said.

"What about it?"

"If we hadn't known it was 56. If we only had sample four. We'd think Bibi's eggs were bigger than they are."

"Yes."

"And we'd tell Haji Rahim. And he'd pay more. And it would be **wrong**."

Zarak put down his pencil. "It would be wrong, but it wouldn't be **unfair**. We'd have done it honestly, with a random sample, and said '95% confident', and been unlucky. Everybody who uses statistics is unlucky one time in twenty." He thought of Sir Javed. "That's why Sir Javed says: one sample is a guess. Two samples that agree is a reason. If it matters, take another sample."

Shahzeb thought about this. Then he went back to bed.

In the morning, the cup was on the kitchen table, and next to it, on a scrap of paper, in Shahzeb's careful capital letters:

**TAKE ANOTHER SAMPEL.**

---

## A word for you before you sleep

Today you tested confidence intervals on a population where you knew the truth, and saw that about 95% of them catch it, and about 5% don't, with nothing to warn you which. You saw sample means bunch together far more tightly than single values, and you saw the central limit theorem turn a skewed population into a bell when n was large enough, but not when it was small. Tomorrow, 20 problems.
