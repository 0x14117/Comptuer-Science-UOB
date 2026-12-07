# Statistics Week 2, Day 3: Data Lab: Pictures of the Flock

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, squared paper (or a grid ruled lightly in pencil), a pencil, a ruler, two coloured pencils, a protractor, compasses, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** dot plots, grouped frequency tables, histograms, stem-and-leaf plots, line graphs, and shapes.
- **Today:** the old and new flock books, as **pictures**. A **back-to-back stem-and-leaf**, two **histograms of percentages**, and a pie chart. Then a tiny Python program that works out pie angles for you.
- **Tomorrow:** 20 practice problems.

## Our story: Side by side (Statistics, Chapter 8)

On Thursday evening, Zarak drew a single vertical line down the middle of a page.

On the right of the line, he wrote this spring's lambs, the way Sir Javed had shown them: stems 2, 3, 4, and the leaves in order, the decimals of each weight. On the left, the old book's lambs, with their leaves reading outwards, away from the line.

When he'd finished, he turned the notebook round and showed Baba.

Baba didn't know what a stem-and-leaf plot was. He didn't need to. He looked at it for a few seconds, and put his finger on the left side, where the old lambs bunched up on the "3" row. Then on the right side, where the new lambs spread out along the "4" row.

"The new ones are further along," he said.

"Yes."

"The old ones are... crowded in the middle. And there are two small ones, here." He touched the "2" row on the left. "And only one now."

Zarak hadn't said a word. Baba had read the chart by himself, in a few seconds, without knowing what it was called.

"That's what charts are for," said Zarak, and he heard Sir Javed's voice in his own. "To let you see it."

Baba sat back. "Show Bibi," he said, with great satisfaction.

Zarak showed Bibi. Bibi looked at it for a long time too. Then she said: "Ask your Baba what he fed the ewes forty years ago. And what he feeds them now."

Zarak wrote that at the bottom of the page, under *Different scales*: *Different feed?*

The list of reasons was getting longer. But so was the picture.

> **Big question for you:** Baba couldn't read the words "stem-and-leaf", but he could read the picture in seconds. Why do you think pictures can speak to people who can't read the numbers, or even the words? Is that a good thing, or a dangerous one (remember the newspaper's chart)?

---

## How to work today

1. **Sort** the data before drawing anything.
2. Draw every chart with a **ruler**, on squared paper or a light grid.
3. Every chart needs a **title**, **labelled axes** (or a **key**), and **units**.
4. When the two books have **different sizes** (12 and 20 lambs), compare **percentages**.
5. Finish every task with **sentences in words**.

---

## The data, sorted

The weights (kg), from [flock-book.csv](../data/flock-book.csv), sorted smallest to largest:

**Old book, forty years ago (12 lambs):**

```
2.6  2.8  3.0  3.1  3.2  3.3  3.4  3.5  3.6  3.8  3.9  4.0
```

**This spring (20 lambs):**

```
2.9  3.2  3.3  3.4  3.5  3.6  3.7  3.8  3.9  3.9
4.0  4.0  4.1  4.1  4.2  4.3  4.4  4.5  4.6  4.8
```

Check: count them. 12 and 20? Good.

---

## Task 1: A back-to-back stem-and-leaf plot (15 minutes)

The **stem** is the whole kilograms (2, 3, 4). The **leaf** is the first decimal (3.8 → stem 3, leaf 8).

1. Draw three stems, **2, 3, 4**, down the middle of the page, with a line on each side.
2. **Right side:** this spring's leaves, smallest **next to the stem**, reading outwards to the right.
3. **Left side:** the old book's leaves, smallest **next to the stem**, reading outwards to the **left**. (So the left side looks backwards: that's correct.)
4. Write a **key** for each side, and a title.

It should start like this:

```
        Old book (12)       New (20)
               ... 8 6 | 2 | 9
                       | 3 | 2 3 4 ...
                       | 4 | ...

Key: (left) 6 | 2 means 2.6 kg     (right) 2 | 9 means 2.9 kg
```

Finish it. Then write **three sentences** comparing the two books: where most of the lambs are, the smallest and largest, and the overall picture.

---

## Task 2: Grouped tables with percentages (15 minutes)

Use the classes 2.5 ≤ w < 3.0, 3.0 ≤ w < 3.5, 3.5 ≤ w < 4.0, 4.0 ≤ w < 4.5, 4.5 ≤ w < 5.0.

Fill in the table. (Careful: 3.0 goes in the **second** class; 4.0 goes in the **fourth**.)

| Weight w (kg) | Old: frequency | Old: % | New: frequency | New: % |
|---|---|---|---|---|
| 2.5 ≤ w < 3.0 | | | | |
| 3.0 ≤ w < 3.5 | | | | |
| 3.5 ≤ w < 4.0 | | | | |
| 4.0 ≤ w < 4.5 | | | | |
| 4.5 ≤ w < 5.0 | | | | |
| **Total** | **12** | **100%** | **20** | **100%** |

Percentages: frequency ÷ total × 100. Round to one decimal place. Check each column adds to 100% (or 99.9% or 100.1%, from rounding).

---

## Task 3: Two histograms of percentages (15 minutes)

Draw **two** histograms, one **above** the other, with the **same** horizontal scale (2.5 to 5.0 kg) and the **same** vertical scale (0% to 50%):

- Top: the old book (one colour).
- Bottom: this spring (another colour).

Bars touch. Title, axis labels ("Birth weight (kg)", "Percentage of lambs"), and units on both.

Lining them up, one above the other, is what makes the comparison easy: your eye can move straight down from one to the other.

Then write **two sentences**: how has the shape **moved**? Has it changed shape, or just moved?

---

## Task 4: A pie chart of colours this spring (10 minutes)

This spring: white 9, black 4, brown 4, spotted 3 (out of 20).

(a) Work out the four angles. Check they add to 360°.
(b) Draw the pie chart with compasses and a protractor. Label each slice with the colour and its percentage. Give it a title.
(c) In one sentence: would a bar chart be better or worse for this data? Why?

---

## Task 5: Let Python do the arithmetic (10 minutes)

From Programming Week 2, you know `input()`, `int()`, arithmetic and `round()`. That's enough for a small helper.

Type this in Thonny, and save it as `pie_angle.py`:

```python
# pie_angle.py
# Works out the pie chart angle and percentage for one category.
print("Pie chart angle calculator")
total = int(input("Total number of cases: "))
count = int(input("Frequency of this category: "))
angle = count / total * 360
percent = count / total * 100
print("Angle:", round(angle, 1), "degrees")
print("Percentage:", round(percent, 1), "%")
```

Run it, and type 20 and then 9. You should see:

```
Pie chart angle calculator
Total number of cases: 20
Frequency of this category: 9
Angle: 162.0 degrees
Percentage: 45.0 %
```

(a) Use it to check your four angles from Task 4.
(b) Use it to check your percentages from Task 2 (it gives the percentage too: try total 12, frequency 5).
(c) What happens if you type 0 for the total? Write down the error message. (In Programming Week 14 you'll learn to stop this crash. For now, just notice it: you can't divide by zero, even in Python.)

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: back-to-back stem-and-leaf, correct, with keys and three sentences | 3 |
| Task 2: grouped table, all frequencies and percentages right | 2 |
| Task 3: two lined-up histograms, same scales, labelled, with two sentences | 2 |
| Task 4: pie chart angles, chart drawn and labelled, with the sentence | 2 |
| Task 5: `pie_angle.py` runs, checks done, divide-by-zero noticed | 1 |
| **Total** | **10** |

Check Tasks 1, 2 and 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Drew the back-to-back stem-and-leaf plot, with keys.
- [ ] Made the grouped table with percentages, and checked each column adds to 100%.
- [ ] Drew the two histograms one above the other, on the same scales.
- [ ] Drew the pie chart of colours.
- [ ] Ran `pie_angle.py`, and used it to check my working.
- [ ] Wrote sentences in words for every task.
- [ ] Marked my lab out of 10.

## Skill tip

**Same scale, or no comparison.** Whenever you put two charts side by side (or one above the other) to compare, use **exactly the same scales** on both. If the old book's histogram goes up to 50% and the new one only to 40%, the bars can't be compared by eye, and you've made a misleading chart without meaning to. It's one of the commonest mistakes, even by professionals.

## Study tip

**Show someone who can't read the numbers.** Like Baba, show your back-to-back plot to someone in your family who isn't studying statistics. Don't explain it. Just ask: "What do you see?" If they can read it, your chart is clear. If they're confused, ask what confused them, and draw it again better.

---

## Connections: how today links to everything else

- **Days 1 and 2:** every chart from this week, on real data.
- **Week 1:** the flock books, and comparing groups of different sizes with percentages.
- **Programming Week 2:** `input()`, `int()`, `round()`: your first statistics program.
- **Week 3:** averages: the **centre** of each histogram, as a single number.
- **Week 15:** forty years of books, not two pages, will show whether the shape kept moving year after year.

## End of Statistics, Chapter 8

When the histograms were finished, one above the other, Zarak pinned the page to the wall above his charpai, with a thorn from the bush by the gate.

The old book's histogram had its tallest bar in the 3.0 to 3.5 class. The new one's had its tallest bar in the 4.0 to 4.5 class. Two classes along. As if the whole shape had picked itself up and walked half a kilogram to the right.

Shahzeb came and looked at it, and asked what it was.

"Lambs," said Zarak. "From forty years ago, on top. And now, underneath."

Shahzeb studied it gravely. "The bottom lambs are fatter," he decided.

"Probably. Maybe. We don't know why yet."

"Because they eat more," said Shahzeb, as if this were obvious, and went to look for something to eat himself.

Zarak looked at the chart. *Different scales. Different feed.* And now, from a seven-year-old, *they eat more*. Which might be exactly the same as Bibi's question, in different words.

---

## A word for you before you sleep

Today you made the most useful picture in this whole week: two groups, side by side, on the same scale, so that the difference jumps out. Scientists use exactly these pictures to compare medicines, crops and classrooms. And you saw that a good chart doesn't end the questions. It starts better ones.

---

## Notes (hard words explained)

- **Back-to-back stem-and-leaf plot:** two stem-and-leaf plots sharing the same stems in the middle, one group on each side.
- **Gravely:** very seriously.
