# Statistics Week 3, Day 3: Data Lab: Averages of the Flock

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny, the flock-book data (below, or `data/flock-book.csv`)

---

## Yesterday, today, tomorrow

- **Yesterday:** averages from frequency tables and grouped data, weighted means, combining groups, and choosing an average.
- **Today:** a real question about the flock, answered with averages. Chacha says the lambs are heavier only because there are **more rams** this year. Is he right? Then a smudge in Baba's book, and a small Python program that combines two means.
- **Tomorrow:** 20 practice problems.

## Our story: Chacha's theory (Statistics, Chapter 13)

On Wednesday, Chacha came for dinner, and Baba told him the news.

"Half a kilo," Baba said, proudly. "Zarak worked it out. My lambs are half a kilo heavier than forty years ago."

Chacha wiped his hands and leaned back. He liked a good argument almost as much as he liked Bibi's bread.

"Half a kilo," he said. "And how many rams are there this year?"

"Nine," said Zarak. "And eleven ewes."

"And forty years ago?"

Zarak checked the old book. "Five rams. Seven ewes."

"There you are." Chacha spread his hands. "Rams are bigger than ewes. Everyone knows that. You have more rams now, so of course the average goes up. Nothing has changed except the mix. Your half kilo is just rams."

Baba looked at Zarak. Zarak looked at his notebook. He hadn't thought of that at all.

It was a good argument. That was the annoying thing about Chacha: his arguments were often good.

"I'll check," said Zarak.

"Check what?" said Chacha. "The answer's obvious."

"Then the numbers will say so," said Zarak, and Bibi, who was pouring the tea, gave him a small, approving look over the pot.

> **Big question for you:** Chacha's theory is that the change is caused by the **mix** of lambs (more rams), not by the lambs themselves getting bigger. How would you test that? When a whole group changes, how can you tell whether each kind of member changed, or just the mix of kinds changed? Can you think of an example from school results, or prices, where the same trap could catch you?

---

## How to work today

1. **Sort** each group before finding a median.
2. Show the **Σx**, the **n**, and the division for every mean.
3. Round means to **2 decimal places** at the **end**, not in the middle.
4. Finish every task with **sentences in words**.

---

## The data, split by sex

From the flock books (F = ewe, female; M = ram, male). Already sorted for you.

**Old book (12 lambs):**

```
Ewes (7): 2.6  2.8  3.0  3.1  3.2  3.3  3.4
Rams (5): 3.5  3.6  3.8  3.9  4.0
```

**This spring (20 lambs):**

```
Ewes (11): 2.9  3.2  3.3  3.4  3.5  3.6  3.7  3.8  3.9  4.0  4.3
Rams (9):  3.9  4.0  4.1  4.1  4.2  4.4  4.5  4.6  4.8
```

(You can check these against `data/flock-book.csv`: look at the **sex** column.)

---

## Task 1: Ewes and rams, separately (20 minutes)

(a) For each of the four groups, find **Σx**, **n**, the **mean** and the **median**. Copy and fill in:

| Group | n | Σx | Mean | Median |
|---|---|---|---|---|
| Old ewes | 7 | | | |
| Old rams | 5 | | | |
| New ewes | 11 | | | |
| New rams | 9 | | | |

(b) Is Chacha right that rams are heavier than ewes? By how much, on average, in each book?

(c) Now the real test. Fill in:

| | Old mean | New mean | Change |
|---|---|---|---|
| Ewes | | | |
| Rams | | | |

(d) Write **three sentences**: (1) whether rams are heavier than ewes; (2) whether the **ewes** got heavier, and by how much; (3) whether the **rams** got heavier, and by how much. Then a fourth: is Chacha's theory right?

---

## Task 2: Putting the groups back together (10 minutes)

(a) Use your **totals** (Σx) from Task 1 to find the mean of all 12 old lambs: (old ewes' Σx + old rams' Σx) ÷ 12. Do you get 3.35 kg, the mean you found on Monday?

(b) Do the same for the 20 new lambs. Do you get 3.91 kg?

(c) Now do it the **wrong** way: (old ewes' mean + old rams' mean) ÷ 2. What do you get? Why is it different from 3.35?

(d) In one sentence: why can't you just average two averages?

---

## Task 3: The smudge (15 minutes)

On page 7 of Baba's old book, there's an ink smudge on lamb 5's weight. It was 3.4, but a quick reader could easily see it as **8.4**.

(a) Pretend the weight really was typed as 8.4. Find the new **mean** of the 12 old lambs. (Hint: Σx goes up by 8.4 − 3.4 = 5.)

(b) Find the new **median**. (Write the new sorted list first. Where does 8.4 go?)

(c) Fill in:

| | Mean | Median |
|---|---|---|
| Correct book (3.4) | 3.35 | 3.35 |
| Smudged (8.4) | | |
| Change | | |

(d) A 3.4 kg lamb that's really an 8.4 kg lamb would be one of the biggest newborn lambs ever weighed in Buner. Write two sentences: which average was fooled by the smudge, and which wasn't? How would looking at a **dot plot** or a **stem-and-leaf plot** first have helped you catch it?

---

## Task 4: Let Python combine the means (15 minutes)

From Programming Weeks 2 and 3, you know `input()`, `int()`, `float()`, arithmetic and `round()`. That's enough.

Type this in Thonny, and save it as `combine_means.py`:

```python
# combine_means.py
# Works out the mean of two groups put together.
print("Combine two means")
n1 = int(input("Size of group 1: "))
mean1 = float(input("Mean of group 1: "))
n2 = int(input("Size of group 2: "))
mean2 = float(input("Mean of group 2: "))
total1 = n1 * mean1
total2 = n2 * mean2
combined = (total1 + total2) / (n1 + n2)
wrong = (mean1 + mean2) / 2
print("Total of group 1:", round(total1, 2))
print("Total of group 2:", round(total2, 2))
print("Combined mean:", round(combined, 2))
print("(Just averaging the two means would give", round(wrong, 2), "- wrong unless n1 = n2)")
```

Run it, and type the two classes from yesterday: 30, 34.5, 20, 29. You should see:

```
Combine two means
Size of group 1: 30
Mean of group 1: 34.5
Size of group 2: 20
Mean of group 2: 29
Total of group 1: 1035.0
Total of group 2: 580.0
Combined mean: 32.3
(Just averaging the two means would give 31.75 - wrong unless n1 = n2)
```

(a) Check yesterday's Worked example 7: the old book (12 lambs, mean 3.35) with the new book (20 lambs, mean 3.91). Do you get 3.7?

(b) Check Task 2(a): old ewes (7, your mean) with old rams (5, your mean). What do you get? (If you typed your ewes' mean rounded to 3.06, the total will come out as 21.42, not 21.4. That's the cost of rounding in the middle. The combined mean still rounds to 3.35.)

(c) Type two groups of the **same** size, for example 10, 4 and 10, 6. Does the "wrong" line give the same answer as the combined mean? Why?

(d) What happens if you type 0 for both sizes? Write down the error. (You met this last week. You'll learn to stop it in Programming Week 14.)

---

## Task 5: A report for Baba (10 minutes)

Write a short report, **four or five sentences**, that Baba could understand if Laila read it to him. It should say:

1. Which average you used to compare the books, and **why** (mean or median? think about Task 3).
2. How much heavier this spring's lambs are, on average.
3. What you found about Chacha's theory.
4. One thing your numbers **can't** tell Baba yet. (Think back to Week 1: two different scales, one year each.)

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: all four means and medians right, both change tables, four sentences | 3 |
| Task 2: both combined means right, the "wrong way" done and explained | 2 |
| Task 3: smudged mean and median right, with the two sentences | 2 |
| Task 4: `combine_means.py` runs, checks (a) to (d) done | 1 |
| Task 5: report with all four points, in plain words | 2 |
| **Total** | **10** |

Check Tasks 1, 2 and 3 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found the mean and median of ewes and rams in each book.
- [ ] Tested Chacha's theory, and wrote my answer in sentences.
- [ ] Put the groups back together using totals, and saw why averaging averages goes wrong.
- [ ] Did the smudge test, and saw which average was fooled.
- [ ] Typed and ran `combine_means.py`, and did the checks.
- [ ] Wrote the report for Baba.
- [ ] Marked my lab out of 10.

## Skill tip

**Keep the totals.** When you find a mean, write down Σx and n as well as the answer, not just the mean. Totals can be added; means can't. With the totals in your notebook, you can combine groups later in one line. With only rounded means, you have to multiply back, and the rounding creeps in.

## Study tip

**Argue with yourself.** Before you tell anyone a result, ask: "What would Chacha say?" Imagine the cleverest person who disagrees with you, and their best argument. Then check it with the data. If your result survives, it's stronger. If it doesn't, you've saved yourself from being wrong in public.

---

## Connections: how today links to everything else

- **Day 2:** combining groups with totals, and weighted means.
- **Week 2:** the dot plot and stem-and-leaf plot: draw the picture first, and smudges like 8.4 jump out.
- **Week 5:** outliers: a proper rule for deciding when a value like 8.4 is "too far away".
- **Week 14:** hypothesis tests: whether a difference of half a kilo could have happened by chance.
- **Programming Week 9:** with lists, you'll compute `sum(weights) / len(weights)` for a whole group in one line.

## End of Statistics, Chapter 13

The next time Chacha came, Zarak had the tables ready.

"Rams are heavier," he said, first, because it was true and Chacha deserved to hear it. "About seven tenths of a kilo heavier than ewes, in both books."

"Ha," said Chacha.

"But the **ewes** got heavier too. Old ewes: 3.06. New ewes: 3.60. Up 0.54. And the rams: 3.76 to 4.29. Up 0.53." Zarak turned the notebook round. "Both kinds went up by about half a kilo. Separately. It isn't the mix. If there were exactly the same number of rams as forty years ago, the lambs would still be about half a kilo heavier."

Chacha read the table for a long time. He pushed his glasses up his nose, which Zarak had learned meant he was actually thinking, rather than preparing a reply.

"Huh," he said, eventually. "So the ewes grew and the rams grew." He handed the notebook back. "Then it's not the rams. It's something else."

"Something else," said Baba, from his corner, with great satisfaction.

"The feed," said Bibi, who had said this in Week 2 and saw no reason to stop.

"The scale," said Zarak, who had said **that** in Week 1. "Chacha's digital scale is new. The bazaar hook scale was old."

Chacha looked offended. "My scale is perfectly accurate."

"Then we'll need to check that too," said Zarak.

And Chacha, to everyone's surprise, laughed, and slapped the table. "Good," he said. "Good! Check everything. Even me." He reached for another piece of bread. "Especially me."

---

## A word for you before you sleep

Today you did something real statisticians do every day: you took a result (half a kilo), listened to a good argument against it (more rams), and **tested** the argument by splitting the data. The argument failed, and the result got stronger. You also saw a single smudge fool the mean but not the median, and you taught Python to combine two groups. Tomorrow: 20 problems to make it all solid.

---

## Notes (hard words explained)

- **Ewe:** a female sheep.
- **Ram:** a male sheep.
- **Theory:** an idea that tries to explain something, which can be tested.
- **Smudge:** a dirty mark where ink or pencil has been rubbed, making the writing hard to read.
