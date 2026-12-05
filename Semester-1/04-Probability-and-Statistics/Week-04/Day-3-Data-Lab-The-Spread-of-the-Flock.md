# Statistics Week 4, Day 3: Data Lab: The Spread of the Flock

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a scientific calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** variance and standard deviation: deviations, squares, the shortcut formula, frequency tables, and n − 1 for samples.
- **Today:** the spread of the flock. Box plots of ewes and rams, standard deviations by hand, a surprise about mixing groups, Daggar's rainfall, and a Python program that finds an SD for you.
- **Tomorrow:** 20 practice problems.

## Our story: Two flocks in one (Statistics, Chapter 18)

On Thursday evening, Bibi asked a question nobody expected.

"These new lambs," she said, stirring the pot. "Are they all the same size now? Like the chickens from the shop in Daggar?" She made a face. "Every one of those chickens is exactly the same. Like they came out of a machine."

Zarak looked up from his notebook. That was a question about **spread**. Not "are they bigger?" (the centre) but "are they more alike?"

"I found the SDs yesterday," he said. "Old book: 0.42 kg. This spring: 0.48. The new lambs are a tiny bit **more** spread out, if anything. Not like the chickens."

"Good," said Bibi, satisfied. "A flock should have big ones and small ones. Like a family."

Laila, who had been reading over his shoulder (she did that now; she said she was "checking his working"), pointed at a page from last week: the ewes and the rams, split.

"What about these?" she said. "If you do the ewes on their own, and the rams on their own, are **they** spread out?"

Zarak hadn't thought of that.

They did it together, on the kitchen floor, with Laila reading out the numbers and Zarak squaring them. And the answer was strange. The old ewes, on their own, had an SD of about 0.26 kg. The old rams: about 0.19 kg. Both much **smaller** than 0.42, the SD of all twelve together.

"How can that be?" said Laila. "The ewes are 0.26 and the rams are 0.19. How can the whole flock be 0.42? That's bigger than both!"

Zarak looked at the numbers for a long time.

"Because the ewes are all around 3 kilos," he said slowly, "and the rams are all around 3.8. If you put them together, you get two lumps, far apart. The distance **between** the lumps adds to the spread."

"Two flocks in one," said Laila.

"Two flocks in one," said Zarak. "Like Ustad Gul's two kinds of day."

> **Big question for you:** When you mix two groups that are each fairly alike, the whole can look very spread out. Think of a class with two very different sections, or a city with rich and poor neighbourhoods. If someone tells you "the incomes in this city vary enormously", what question should you ask next? When is it more honest to describe two groups separately than to describe them together?

---

## How to work today

1. **Sort** before finding quartiles. Draw the **|** where the median goes.
2. For SDs by hand, draw the **table** (x, x − x̄, (x − x̄)²), and check the middle column adds to 0.
3. Keep **all the digits** in the shortcut formula until the end.
4. Box plots: **same scale**, title, labelled axis with units.
5. Round SDs to **2 decimal places** at the end.
6. Finish every task with **sentences in words**.

---

## The data

All from `data/flock-book.csv`, sorted for you.

```
Old ewes (7):   2.6  2.8  3.0  3.1  3.2  3.3  3.4
Old rams (5):   3.5  3.6  3.8  3.9  4.0
New ewes (11):  2.9  3.2  3.3  3.4  3.5  3.6  3.7  3.8  3.9  4.0  4.3
New rams (9):   3.9  4.0  4.1  4.1  4.2  4.4  4.5  4.6  4.8
```

Daggar's rainfall (mm), January to December (Week 2):

```
55  85  110  70  40  35  145  135  55  20  15  30
```

---

## Task 1: Box plots of this spring's ewes and rams (15 minutes)

(a) Find the five-number summary of the **new ewes** and the **new rams**. Copy and fill in:

| | Min | Q1 | Median | Q3 | Max | Range | IQR |
|---|---|---|---|---|---|---|---|
| New ewes | | | | | | | |
| New rams | | | | | | | |

(Remember: with n odd, leave the median out of both halves.)

(b) Draw both box plots on squared paper, one above the other, on the **same** scale from 2.5 to 5.0 kg. Title, axis label with units, and a label for each box.

(c) Write **two sentences**: one comparing the **centres**, one comparing the **spreads**.

---

## Task 2: Standard deviations by hand (20 minutes)

(a) **Old rams** (5 lambs, mean 3.76 kg). Use the **table method**:

| x | x − x̄ | (x − x̄)² |
|---|---|---|
| 3.5 | | |
| 3.6 | | |
| 3.8 | | |
| 3.9 | | |
| 4.0 | | |
| **Total** | | |

Find σ² and σ (divide by n).

(b) **New rams** (9 lambs). Use the **shortcut formula**. You'll need Σx = 38.6 and Σx² = 166.28. Find x̄ (keep all the digits), then σ² = Σx² ÷ n − x̄², then σ.

(c) Check both with your calculator's STAT mode (σx).

(d) The SDs of the other two groups are: old ewes **0.26 kg**, new ewes **0.38 kg**. Copy and complete:

| | Old book SD | This spring SD |
|---|---|---|
| Ewes | 0.26 | 0.38 |
| Rams | | |
| All lambs together | 0.42 | 0.48 |

(e) Write **one sentence** answering Bibi: are this spring's lambs more alike than the old ones?

---

## Task 3: Two flocks in one (10 minutes)

(a) Look at the old book row in Task 2(d). The ewes' SD is 0.26 and the rams' SD is about 0.19. But the SD of all 12 together is 0.42. Explain, in your own words, how the whole can be **more** spread out than either part. (Hint: where is the centre of each part? Draw a quick dot plot of the old book, with the ewes as dots and the rams as crosses.)

(b) Would this happen if the ewes and rams had the **same** mean? Try to explain why not.

(c) Write one sentence about why it might be more useful to describe the ewes and rams **separately**.

---

## Task 4: Daggar's rain: which measure of spread? (10 minutes)

(a) Find the **range**, the **five-number summary** and the **IQR** of the 12 monthly rainfall totals. (Sort first!)

(b) Find the **mean** and **σ**. Use the shortcut formula: Σx = 795, Σx² = 73 875.

(c) The rainfall is **skewed right** (two big monsoon months, July and August). Which pair would you use to describe it: **median and IQR**, or **mean and SD**? Why?

(d) Write a sentence describing a "typical" month's rainfall in Daggar, and how much it varies, using your chosen pair.

---

## Task 5: Let Python find the SD (15 minutes)

From Programming Weeks 2 to 4, you know `input()`, `float()`, arithmetic (including `**` for powers), `round()`, and `if` / `elif` / `else`. That's enough.

One new trick: the **square root** of a number is the same as raising it to the power **0.5**. So `9 ** 0.5` gives `3.0`. Try it in the Shell first.

Type this in Thonny, and save it as `sd_five.py`:

```python
# sd_five.py
# Mean and standard deviation of five readings.
print("Standard deviation of five readings")
a = float(input("Reading 1: "))
b = float(input("Reading 2: "))
c = float(input("Reading 3: "))
d = float(input("Reading 4: "))
e = float(input("Reading 5: "))
n = 5
mean = (a + b + c + d + e) / n
ss = (a - mean) ** 2 + (b - mean) ** 2 + (c - mean) ** 2 + (d - mean) ** 2 + (e - mean) ** 2
sigma = (ss / n) ** 0.5
s = (ss / (n - 1)) ** 0.5
print("Mean:", round(mean, 3))
print("SD, dividing by n:", round(sigma, 3))
print("SD, dividing by n - 1:", round(s, 3))
if sigma == 0:
    print("All five readings are the same: no spread at all.")
elif sigma < 0.05:
    print("Very precise: the readings hardly wobble.")
else:
    print("Wobbly: the readings vary quite a lot.")
```

Run it, and type the hook-scale readings from yesterday: 5.2, 4.8, 5.0, 5.3, 4.7. You should see:

```
Standard deviation of five readings
Reading 1: 5.2
Reading 2: 4.8
Reading 3: 5.0
Reading 4: 5.3
Reading 5: 4.7
Mean: 5.0
SD, dividing by n: 0.228
SD, dividing by n - 1: 0.255
Wobbly: the readings vary quite a lot.
```

(a) Run it with the digital-scale readings: 5.01, 4.99, 5.00, 5.01, 4.99. What does it say?
(b) Run it with the old rams (3.5, 3.6, 3.8, 3.9, 4.0). Does it agree with your Task 2(a)?
(c) Run it with 2, 2, 2, 2, 2. Which message do you get?
(d) The messages were written for **scale readings in kilograms**. Why would "Wobbly" be a silly message for the old rams' weights? (Hint: is it a problem that five different lambs have different weights?)
(e) Find the line that calculates `ss`. Explain in words what it does. Which part of yesterday's table does it match?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: both five-number summaries right, box plots on one scale with labels, two sentences | 2 |
| Task 2: old rams by table, new rams by shortcut, both right; table completed; sentence for Bibi | 3 |
| Task 3: a clear explanation of "two flocks in one" | 1 |
| Task 4: range, IQR, mean and σ right; a sensible choice with a reason; the sentence | 2 |
| Task 5: `sd_five.py` runs, checks (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1, 2 and 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found the five-number summaries of the new ewes and rams, and drew both box plots on one scale.
- [ ] Found the SD of the old rams by table and the new rams by shortcut.
- [ ] Answered Bibi's question in a sentence.
- [ ] Explained "two flocks in one".
- [ ] Described Daggar's rainfall with the right measures of centre and spread.
- [ ] Typed and ran `sd_five.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Pairs go together.** Always report centre and spread as a **matching pair**: **mean with SD**, or **median with IQR**. Don't mix them ("median 55, SD 42"). For symmetric data with no outliers, use mean and SD. For skewed data or data with outliers, use median and IQR.

## Study tip

**Look for hidden groups.** Whenever a data set seems very spread out, ask: "Is this really one group, or two (or more) mixed together?" Lambs: ewes and rams. Days: Fridays and other days. Students: two sections. Splitting the data is one of the most powerful things a statistician can do, and it needs no formula, just the question.

---

## Connections: how today links to everything else

- **Days 1 and 2:** box plots, quartiles and the SD, all on real data.
- **Week 3:** the ewe-and-ram split (Chacha's theory) and Ustad Gul's two kinds of day: the same idea of hidden groups.
- **Week 2:** the "two humps" (bimodal) shape: two groups mixed together often look like that.
- **Week 5:** z-scores: is Kala (4.6 kg) unusually heavy **for a ram**, or **for a lamb**? The answer depends on which group you compare him with.
- **Programming Week 6:** with `for` loops, you'll be able to find the SD of **any** number of readings, not just five.

## End of Statistics, Chapter 18

Laila took the box plots to school the next day, to show Miss Saima.

She came back with a message. "Miss Saima says we've discovered something called **between-group variation**," she said, pronouncing it very carefully. "She says it's very important, and most grown-ups never notice it."

"What else did she say?"

"She said I should be a statistician." Laila considered. "I said I'm going to be a doctor. She said doctors need statistics more than anyone." She frowned. "Is that true?"

Zarak thought about the eye hospital, and the four-month wait, and the doctor who'd looked at Bibi's eyes and said, with complete confidence, "Just glasses." How did she know? Because she'd seen a thousand eyes, and knew what normal looked like, and how far from normal was too far.

"Yes," he said. "I think it's true."

Laila nodded seriously, and wrote it on the inside cover of her notebook, under "Doctor", in very small letters: *and statistics*.

---

## A word for you before you sleep

Today you used every measure of spread you've learnt, on real data: box plots, IQRs, standard deviations by table and by shortcut, and a Python program. You answered Bibi's question (no, the lambs aren't more alike), and you found something deep: a mixed group can be more spread out than any of its parts. Tomorrow, 20 problems to make it all solid.

---

## Notes (hard words explained)

- **Between-group variation:** the part of the spread that comes from groups having different means (like ewes and rams).
- **Monsoon:** the rainy season in South Asia, mostly July to September.
