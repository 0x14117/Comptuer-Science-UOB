# Statistics Week 5, Day 3: Data Lab: How Unusual Is Each Lamb?

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** z-scores and percentiles: the black ram and Kala, Laila's report card, and percent versus percentile.
- **Today:** z-scores for the named lambs, compared with the whole flock **and** with their own sex. The smudge caught twice. Percentiles. A SOCS report. And a Python program with a `while` loop that finds z-scores until you tell it to stop.
- **Tomorrow:** 20 practice problems.

## Our story: Is Spotty small? (Statistics, Chapter 23)

Shahzeb's favourite lamb was Spotty. Everyone knew this. Spotty was the one with the brown patches like spilt tea, who followed Shahzeb round the yard, and who had once eaten half of Shahzeb's homework.

So when Shahzeb heard Zarak and Laila talking about z-scores at dinner, he wanted to know Spotty's.

"Spotty is 4.1 kilos," said Zarak, doing it in his head. "The flock's mean is 3.91, the SD is 0.48. So Spotty's z-score is... about plus 0.4. A bit above average."

Shahzeb looked pleased. "Spotty is big."

"Bit above average," said Zarak.

"But Spotty's a ram," said Laila, who had been thinking. "You should compare him with the **rams**. The rams' mean is 4.29. Their SD is 0.28."

Zarak worked it out. 4.1 minus 4.29 is minus 0.19. Divided by 0.28...

"Minus 0.68," he said. "Compared with the other rams, Spotty is **below** average."

Shahzeb's face fell. "Spotty is small?"

"No!" said Laila quickly. "He's big for a lamb. He's just a bit small for a ram."

"So which is he?"

Zarak and Laila looked at each other. It was a surprisingly hard question.

"Both," said Zarak. "It depends who you compare him with."

Shahzeb considered this for a long time, chewing his bread slowly. "Then I compare him with the lambs," he decided. "Because he's a lamb. And I like it better."

Bibi laughed so hard she had to put the pot down.

> **Big question for you:** Spotty is above average compared with all the lambs, and below average compared with the rams. Shahzeb chose the comparison he liked best. Do people do this? When you hear "the best in the district" or "below average for his age", ask: compared with whom? Who chose that group, and why? Can the choice of comparison group be used to mislead?

---

## How to work today

1. For every z-score, write the formula with the numbers in: z = (x − x̄) ÷ σ.
2. Always write the **sign** (+ or −) and say "above" or "below".
3. Say **which group** you're comparing with: the whole flock, or the ewes, or the rams.
4. Round z-scores to **2 decimal places**.
5. Finish every task with **sentences in words**.

---

## The numbers you need

| Group | Mean | SD (σ) |
|---|---|---|
| This spring, all 20 lambs | 3.91 kg | 0.48 kg |
| This spring, 11 ewes | 3.60 kg | 0.38 kg |
| This spring, 9 rams | 4.29 kg | 0.28 kg |
| Old book, all 12 lambs | 3.35 kg | 0.42 kg |

The five named lambs this spring:

| Lamb | Sex | Weight |
|---|---|---|
| Gul | ewe | 3.8 kg |
| Bahar | ewe | 3.5 kg |
| Kala | ram | 4.6 kg |
| Spotty | ram | 4.1 kg |
| Little One | ewe | 2.9 kg |

---

## Task 1: Two comparisons (20 minutes)

(a) Copy and fill in. For each lamb, find the z-score compared with **all 20 lambs**, and compared with **its own sex**.

| Lamb | z (all lambs) | z (own sex) | Unusual? (\|z\| > 2) |
|---|---|---|---|
| Gul | | | |
| Bahar | | | |
| Kala | | | |
| Spotty | | | |
| Little One | | | |

(b) Which lamb's z-score **changes sign** (from + to −) when you change the comparison group? Explain why.

(c) Little One is unusual compared with all the lambs. Is he unusual compared with the other ewes? Explain why the answer changes.

(d) Kala is the heaviest named lamb. Is he more remarkable as a **lamb** or as a **ram**? Why?

(e) Write **two sentences** about Spotty that are both true, one that would please Shahzeb and one that wouldn't.

---

## Task 2: Catching the smudge twice (15 minutes)

Remember Week 3: if lamb 5's weight in the old book (3.4 kg) were misread as **8.4 kg**, the 12 old weights would be:

```
2.6  2.8  3.0  3.1  3.2  3.3  3.5  3.6  3.8  3.9  4.0  8.4
```

(a) **Fences.** Find Q1, Q3 and the IQR, then the lower and upper fences. Is 8.4 an outlier?

(b) **z-score.** With the smudge, the mean is 3.77 kg and σ is 1.46 kg. Find the z-score of 8.4. Is it very unusual (|z| > 3)?

(c) Without the smudge, the old book's SD was 0.42 kg. With it, the SD is 1.46 kg. Explain in one sentence why the z-score of 8.4 is **smaller** than you might expect.

(d) If you were checking a new flock book for mistakes, which rule would you use first: the fences or the z-scores? Why?

---

## Task 3: Percentiles (10 minutes)

This spring's 20 weights, sorted:

```
2.9  3.2  3.3  3.4  3.5  3.6  3.7  3.8  3.9  3.9
4.0  4.0  4.1  4.1  4.2  4.3  4.4  4.5  4.6  4.8
```

(a) Find the percentile rank of **Gul** (3.8 kg) and **Spotty** (4.1 kg). (Count the lambs strictly **lighter**.)

(b) Shahzeb says, "Spotty is on the 60th percentile, so he's 60% big." What's wrong with what he said? Say what the 60th percentile really means.

(c) What weight is the 25th percentile? The 75th? (Hint: you found them last week, with another name.)

---

## Task 4: A SOCS report on the old book (10 minutes)

Write a full SOCS description of the **old book's** 12 lamb weights (without the smudge). You have everything you need from Weeks 3 to 5:

- sorted data: 2.6 2.8 3.0 3.1 3.2 3.3 3.4 3.5 3.6 3.8 3.9 4.0
- mean 3.35, median 3.35, SD 0.42, Q1 3.05, Q3 3.7, IQR 0.65
- fences 2.075 and 4.675

Four sentences: **S**hape, **O**utliers, **C**entre, **S**pread. In context, with units.

---

## Task 5: Let Python find the z-scores (15 minutes)

From Programming Week 5, you know `while` loops: the **sentinel** loop (keep going until the user types a special value) and the **validation** loop (keep asking until the input makes sense). Today's program uses both.

Type this in Thonny, and save it as `z_scores.py`:

```python
# z_scores.py
# Finds the z-score of each value, and counts the unusual ones.
print("Z-score finder")
mean = float(input("Mean of the group: "))
sd = float(input("Standard deviation of the group: "))
while sd <= 0:
    print("The SD must be more than 0. Try again.")
    sd = float(input("Standard deviation of the group: "))
count = 0
unusual = 0
x = float(input("Value (0 to stop): "))
while x != 0:
    z = (x - mean) / sd
    count = count + 1
    if z > 2 or z < -2:
        unusual = unusual + 1
        print("  z =", round(z, 2), "- unusual!")
    else:
        print("  z =", round(z, 2))
    x = float(input("Value (0 to stop): "))
print("Values checked:", count)
print("Unusual values:", unusual)
```

Run it. Type the mean 3.91, then try an SD of **0** (to test the validation loop), then 0.48. Then the weights 4.6, 2.9, 4.8, 3.9, and 0 to stop. You should see:

```
Z-score finder
Mean of the group: 3.91
Standard deviation of the group: 0
The SD must be more than 0. Try again.
Standard deviation of the group: 0.48
Value (0 to stop): 4.6
  z = 1.44
Value (0 to stop): 2.9
  z = -2.1 - unusual!
Value (0 to stop): 4.8
  z = 1.85
Value (0 to stop): 3.9
  z = -0.02
Value (0 to stop): 0
Values checked: 4
Unusual values: 1
```

(a) Use the program to check your Task 1 z-scores for the **ewes** (mean 3.60, SD 0.38): Gul, Bahar, Little One.
(b) Why does the validation loop refuse an SD of 0? What would go wrong in the line `z = (x - mean) / sd`?
(c) Find the two **accumulators** (variables that count up). What does each one count?
(d) The program uses 0 as the "stop" value. Why would that be a problem for **temperatures** in winter? Suggest a better stop value for temperatures.

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: all ten z-scores right, with signs; (b) to (e) answered | 3 |
| Task 2: fences, outlier, z-score right; sensible choice with a reason | 2 |
| Task 3: both percentile ranks right; percent vs percentile explained | 1 |
| Task 4: SOCS report with all four parts, in context | 2 |
| Task 5: `z_scores.py` runs; checks (a) to (d) done | 2 |
| **Total** | **10** |

Check Tasks 1, 2 and 3 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found ten z-scores: five lambs, two comparison groups each.
- [ ] Explained why Spotty's z-score changes sign.
- [ ] Caught the smudge with the fences and with a z-score.
- [ ] Found Gul's and Spotty's percentile ranks.
- [ ] Wrote a SOCS report on the old book.
- [ ] Typed and ran `z_scores.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Name the group.** A z-score with no group is meaningless. Always write it like this: "z = −0.68 **compared with the rams**". If you can't say which group the mean and SD came from, you can't say what the z-score means.

## Study tip

**Explain it to the youngest person you know.** Shahzeb understood z-scores (and argued with them) at seven years old, because Zarak explained them with a lamb he loved. Try explaining a z-score to a child, with something they care about: their height compared with their class, or their favourite cricketer's score. If they get it, you really get it.

---

## Connections: how today links to everything else

- **Days 1 and 2:** fences, outliers, z-scores and percentiles, all on the flock.
- **Week 4:** "two flocks in one": today you saw that the right comparison group can change a lamb's whole story.
- **Programming Week 5:** sentinel and validation loops, used for real.
- **Week 12:** the normal distribution turns z-scores into exact percentages.
- **Health (later):** child growth charts compare a child with children of the **same age and sex**: exactly Laila's point about Spotty.

## End of Statistics, Chapter 23

The next day, Shahzeb made a label.

He'd seen Laila's labels for the Statistics jar, and he'd decided Spotty needed one too. It was on the back of an old envelope, in thick pencil, and he tied it round Spotty's neck with a piece of red wool.

It said: **SPOTTY. Z = +0.4 (LAMBS)**.

Underneath, in smaller letters, squeezed in at the bottom, as if he'd added it after an argument with himself:

**(RAMS: DONT ASK)**

Zarak saw it that evening, and laughed until his sides hurt. Then he took a photo of it, and sent it to Sir Javed, who replied, an hour later, with a single line:

*Your brother has understood the most important thing about z-scores. Always say which group.*

---

## A word for you before you sleep

Today you found how unusual each lamb is, and learnt that the answer depends on who you compare it with. You caught a mistake with two different rules, found percentiles, wrote a full SOCS report, and wrote a Python program with two kinds of `while` loop. Tomorrow, 20 problems to make it all solid.

---

## Notes (hard words explained)

- **Accumulator:** a variable that builds up a total or a count, step by step, inside a loop.
- **Sentinel:** a special value (like 0) that tells a loop to stop.
- **Validation:** checking that an input makes sense before using it.
