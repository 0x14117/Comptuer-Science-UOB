# Statistics Week 1, Day 3: Data Lab: The Flock Book

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, coloured pencils, 20 small slips of paper and a cup, and, if you can, a real record kept by someone in your family (a shop khata, a milk book, a school register)

---

## Yesterday, today, tomorrow

- **Yesterday:** populations and samples, random sampling, bias, observation and experiment.
- **Today:** a real data lab. You'll copy two pages of Baba's flock book into proper data tables, classify the variables, count, make a **first fair comparison**, and choose a **random sample**. Then you'll test **memory bias** on your own family.
- **Tomorrow:** 20 practice problems.

## Our story: Two pages, forty years apart (Statistics, Chapter 3)

On Friday evening, the kitchen floor was covered in paper.

Zarak had the oldest flock book open on one side, and this spring's book on the other, and his Statistics notebook in the middle. Laila was in charge of the ruler. Shahzeb was in charge of the slips: twenty of them, numbered and folded, in a tin cup, which he had been told he was not to touch until he was asked. He held the cup in both hands and waited, quivering.

"Two tables," said Zarak. "One for forty years ago. One for this spring. Same columns: month, sex, colour, weight, twin."

Forty years ago: twelve lambs. This spring: twenty. Laila ruled the lines, very straight, and Zarak copied the numbers in, checking each one twice against Baba's handwriting.

Then he did something simple. In each table, he counted how many lambs weighed **4 kilograms or more**.

Forty years ago: **one**. One lamb out of twelve.

This spring: **ten**. Ten out of twenty.

He looked at the numbers for a long time. Then he took them to Baba, who was sitting on the charpai by the door, with his tea.

"One in twelve, then," said Zarak. "Ten in twenty, now."

Baba took the notebook and held it close to the lamp, and read it twice. Then he handed it back, and said nothing at all. But he looked across the room at Bibi, who was folding clothes, and Bibi looked back, and something passed between them that Zarak didn't understand.

"So I was right," said Baba, quietly.

"Maybe," said Zarak. "Sir Javed says one page from each year isn't enough. Maybe forty years ago was a bad year. Maybe this is a good one." He hesitated. "And Baba... what did you weigh them with, forty years ago?"

Baba thought. "The shopkeeper's scale. The old one, with the hook. In the bazaar." He frowned. "Now I use the new one Chacha gave me. With the numbers."

Zarak wrote that down at the bottom of the page: *Different scales. Could the scale be biased?*

Then he turned to Shahzeb, and gave him a cup full of folded slips of paper. "Now," he said. "Draw five."

> **Big question for you:** Zarak found a big difference (one in twelve, ten in twenty), and then immediately started looking for reasons it might **not** be real: a bad year, a different scale. Isn't that strange? Why would someone look for reasons to doubt their own exciting result? Is that a weakness, or a strength?

---

## How to work today

1. Use a **ruler** for every table. Neat tables prevent mistakes.
2. Copy numbers **carefully**, and check each one twice. One wrong number can change an answer.
3. When you compare two groups of **different sizes**, compare **fractions** or **percentages**, never raw counts.
4. End every task with **a sentence in words**: what did you find?

---

## The data

The data is also in the file [flock-book.csv](../data/flock-book.csv). We'll use it again in later weeks, in a spreadsheet and in Python.

### Table A: The oldest book, forty years ago (12 lambs)

| Lamb | Month | Sex | Colour | Weight (kg) | Twin? |
|---|---|---|---|---|---|
| 1 | Mar | F | white | 3.2 | no |
| 2 | Mar | M | white | 3.6 | no |
| 3 | Apr | F | brown | 2.8 | no |
| 4 | Feb | M | black | 4.0 | no |
| 5 | Mar | F | white | 3.4 | yes |
| 6 | Apr | F | white | 3.0 | no |
| 7 | Mar | M | brown | 3.8 | no |
| 8 | Apr | F | black | 2.6 | no |
| 9 | Feb | M | white | 3.5 | no |
| 10 | Mar | F | white | 3.1 | yes |
| 11 | Mar | M | spotted | 3.9 | no |
| 12 | Apr | F | brown | 3.3 | no |

### Table B: This spring (20 lambs)

| Lamb | Month | Sex | Colour | Weight (kg) | Twin? |
|---|---|---|---|---|---|
| Gul | Mar | F | white | 3.8 | yes |
| Bahar | Mar | F | white | 3.5 | yes |
| Kala | Apr | M | black | 4.6 | no |
| Spotty | Feb | M | spotted | 4.1 | no |
| Little One | Apr | F | brown | 2.9 | no |
| 6 | Mar | F | white | 4.3 | no |
| 7 | Feb | M | white | 3.9 | no |
| 8 | Mar | F | black | 4.0 | no |
| 9 | Mar | F | brown | 3.6 | yes |
| 10 | Feb | M | white | 4.4 | no |
| 11 | Mar | F | brown | 3.2 | yes |
| 12 | Mar | M | white | 4.2 | no |
| 13 | Apr | F | black | 3.7 | no |
| 14 | Feb | M | spotted | 4.8 | no |
| 15 | Apr | F | brown | 3.4 | no |
| 16 | Mar | M | white | 4.0 | no |
| 17 | Apr | F | spotted | 3.9 | no |
| 18 | Mar | M | white | 4.5 | no |
| 19 | Apr | F | black | 3.3 | no |
| 20 | Apr | M | white | 4.1 | no |

---

## Task 1: Copy and describe (10 minutes)

Copy **Table A** into your notebook with a ruler. (You don't need to copy Table B: use it from this page.)

Under the table, answer:

(a) What is one **case** in these tables?
(b) How many cases are in Table A? In Table B?
(c) How many **variables** are there (not counting the lamb's name or number)?

---

## Task 2: Classify the variables (5 minutes)

Make this table in your notebook, and fill in the last two columns.

| Variable | Categorical or numerical? | Nominal, ordinal, discrete or continuous? |
|---|---|---|
| Month | | |
| Sex | | |
| Colour | | |
| Weight (kg) | | |
| Twin? | | |

Then add one more row: "Number of lambs born in each month". What kind is that?

---

## Task 3: Count the categories with tally marks (15 minutes)

A **tally** is the oldest way to count: one stroke for each case, and every fifth stroke goes **across** the four before it, so you can count in fives. (Baba's stones, on paper.)

For **Table B** (this spring), make a tally for **colour**:

| Colour | Tally | Count |
|---|---|---|
| white | | |
| black | | |
| brown | | |
| spotted | | |
| **Total** | | **20** |

Check: does your total come to 20? If not, you've missed one or counted one twice. Find it.

Then do the same for **sex** (F, M) and **month** (Feb, Mar, Apr) in Table B.

Write one sentence for each: for example, "This spring, most lambs were born in March (... out of 20)."

---

## Task 4: A first fair comparison (15 minutes)

This is Zarak's comparison. Do it yourself.

(a) In Table A, count the lambs that weighed **4.0 kg or more**. In Table B, count them too.

(b) The tables have **different numbers** of lambs (12 and 20), so the counts can't be compared directly. Change each count into a **percentage**:

```
percentage = (count ÷ total) × 100
```

(c) Do the same for lambs **under 3.0 kg** (small lambs).

(d) Fill in:

| | Forty years ago | This spring |
|---|---|---|
| 4.0 kg or more | ___ of 12 = ___ % | ___ of 20 = ___ % |
| under 3.0 kg | ___ of 12 = ___ % | ___ of 20 = ___ % |

(e) Write two sentences: what do these numbers suggest? Then write **two reasons** why we should be careful before saying "the lambs are bigger now". (Hint: read the story again.)

---

## Task 5: A fair random sample (10 minutes)

Suppose Baba can only weigh **5** of this spring's lambs again next week, to check they're growing well.

(a) **Zarak's "easy" sample:** write down the 5 lambs that would be **easiest to catch**. (In a real flock: the tame ones, the slow ones, the ones near the gate.) Let's say they're the 5 **lightest** lambs, because the small ones are easiest to pick up. Find them in Table B, and write their weights.

(b) **A random sample:** number this spring's lambs 1 to 20 (Gul = 1, Bahar = 2, Kala = 3, Spotty = 4, Little One = 5, then 6 to 20). Choose 5 **at random**:

- Write 1 to 20 on 20 small slips of paper, fold them the same way, shake them well in a cup, and draw 5 **without looking**.
- (A die only goes up to 6, so for 20 lambs, slips are easier. Later in the course, a spreadsheet or Python will choose for you.)

Write down your 5 lambs and their weights. (Don't put the slips back: each lamb can only be chosen once.)

(c) Count how many of the 5 weigh 4.0 kg or more, in each sample. Which sample gives a better picture of the whole spring flock, where 10 out of 20 (50%) weigh 4.0 kg or more?

(d) Write one sentence about what this shows about convenience samples.

---

## Task 6: Test memory bias on your family (10 minutes)

This is a real experiment. Do it at dinner, or with anyone at home.

(a) Ask one older person: "Think about last Eid (or a wedding, or a big family day). Tell me the three things you remember best about it."
(b) Ask: "Can you remember what we had for dinner **three days ago**?"

Write down the answers. Then write two or three sentences: what kinds of things does memory keep? What does it throw away? How is this like Baba remembering the big lambs?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: Table A copied neatly with a ruler, and the three questions answered | 1 |
| Task 2: all six variables classified correctly | 2 |
| Task 3: three tallies for Table B, each adding to 20, with a sentence each | 2 |
| Task 4: the comparison table with percentages, and two reasons to be careful | 2 |
| Task 5: two samples, compared, with a sentence | 2 |
| Task 6: the memory experiment, with your sentences | 1 |
| **Total** | **10** |

Check Tasks 2, 3 and 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Copied Table A with a ruler, and described its cases and variables.
- [ ] Classified every variable.
- [ ] Made three tallies, each checked to add up to 20.
- [ ] Compared old and new with **percentages**, not counts.
- [ ] Wrote two reasons to be careful about the comparison.
- [ ] Chose a random sample with slips, and compared it with the "easy" sample.
- [ ] Did the memory experiment at home.
- [ ] Marked my lab out of 10.

## Skill tip

**Always check your total.** After any tally or count, add the counts up and check they equal the number of cases. It takes five seconds, and it catches the most common counting mistake there is: a case missed, or counted twice. Professional statisticians do this every single time. Sir Javed's census forms had a box at the bottom just for it.

## Study tip

**Find a real record.** Most families keep some kind of record: a shop khata, a milk book, a school register, a list of wedding gifts, receipts in a drawer. Ask if you can look at one. Is it a data table? What are the cases and the variables? Real data is messier than book data, and much more interesting.

---

## Connections: how today links to everything else

- **Days 1 and 2:** cases, variables, kinds of data, random samples and bias, all used today on real data.
- **ICT Weeks 9 and 10:** in a few weeks, you'll type these tables into a spreadsheet, and the computer will count for you (COUNTIF).
- **Programming Week 9 (lists):** the flock book as a Python list, and your own functions to count and compare.
- **Week 2:** tomorrow's charts, and next week's tables and pictures, will make the comparison between the two books visible at a glance.
- **Week 15:** the full answer to Baba's question uses all forty years of books, not just two pages.

## End of Statistics, Chapter 3

Shahzeb shook the cup of slips, and drew them out one by one, with tremendous ceremony, and the random sample came out as: lamb 10, lamb 14, Bahar, lamb 18, and Little One.

Three of the five weighed 4.0 kg or more. Sixty percent. Close to the fifty percent of the whole twenty.

Zarak's "easy" sample, the five lightest, had **none**.

"So if Baba only weighed the easy ones," said Laila slowly, "he'd think the lambs were **small**."

"Yes."

"And if he only remembers the big ones, he thinks they're **big**."

"Yes."

Laila thought about this for a while, with the ruler across her knees. "So you can make the same lambs look big or small," she said, "just by choosing which ones to look at."

"That's the whole problem," said Zarak. "That's why the slips."

Shahzeb, who had been listening with his mouth open, held up the cup of slips with great respect, as if it were a small, honest judge.

"Can I keep it?" he asked.

"It's yours," said Zarak. "Every family needs one."

---

## A word for you before you sleep

Today you did what real statisticians do: you took a messy, handwritten record, turned it into clean tables, counted carefully, compared fairly, and then, most importantly, asked what might be wrong with your own answer. You also saw, with your own hands, how the **same** flock can look big or small depending on which lambs you choose. Remember that the next time someone shows you a number that proves exactly what they wanted to prove.

---

## Notes (hard words explained)

- **Tally:** a way of counting with strokes, grouped in fives (four strokes and one across).
- **Percentage:** a number out of 100. 10 out of 20 is 10 ÷ 20 × 100 = 50%.
- **Spring balance (hook scale):** an old kind of weighing scale where the thing hangs from a hook, and a spring stretches to show the weight.
- **Ceremony:** a formal, serious way of doing something, as if it were very important.
