# Statistics Week 4, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a scientific calculator, Thonny (optional: `sd_five.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: box plots of ewes and rams, SDs by hand, "two flocks in one", Daggar's rain, and `sd_five.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: The last over (Statistics, Chapter 19)

Imran was captain of the college cricket team, and on Saturday they were playing the college from Swabi. The last match of the season.

"I have a problem," he told Zarak and Sana on Friday, in the library. "If it comes down to the last over, I need a bowler. Asad or Bilal."

He pulled out the scorebook. Runs given away in each of their last six overs:

```
Asad:   6, 7, 8, 7, 6, 8
Bilal:  1, 2, 15, 3, 14, 7
```

"Same average," said Zarak, who had seen this before. "Both seven runs an over."

"I know. I worked it out." Imran looked pleased with himself. "So it doesn't matter."

"It matters a lot," said Sana. "Asad is a Khan Coach. Bilal is a Flying Coach."

Imran looked blank. Zarak explained about the two buses.

"So which one do I choose?" said Imran.

"That depends," said Sana, "on how many runs Swabi need."

Imran stared at her. "What?"

"If Swabi need **ten** runs off the last over, you want the bowler who **never** gives away ten. Asad's worst over is 8. Bilal gave away 15 and 14. But if Swabi need only **three**..." She tapped Bilal's line. "Asad has never bowled an over for less than 6. He'd lose it every time. Bilal has given away 1, 2 and 3. He's your only chance."

Imran looked from one line to the other, his mouth slightly open.

"So the SD tells you who to pick," he said slowly, "and the score tells you which way."

"Exactly," said Sana.

It's problem D20 in today's practice.

> **Big question for you:** Sana says you want the reliable bowler when you're winning, and the risky one when you're losing. Is that true in life? When you're far behind (in an exam, in a game, in money), does it make sense to take bigger risks? When you're ahead, should you play safe? What are the dangers of each?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Sort** before finding quartiles. Mark the median with a **|**.
3. For SDs: draw the table, or use the shortcut, but **don't round** in the middle.
4. Say whether you're using **σ** (divide by n) or **s** (divide by n − 1). If the problem doesn't say, use σ.
5. Box plots: labelled scale with units, and a title.
6. Report **matching pairs**: mean with SD, median with IQR.
7. Finish with a sentence in words.
8. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
9. When finished, mark your work with `Answers.md`.

---

## Section A: Range, quartiles, IQR and box plots

**A1 🟢** Find the range, the quartiles and the IQR of: 4, 9, 2, 7, 5, 11, 8, 6, 3.

**A2 🟢** The ages of Zarak's 12 cousins: 3, 5, 6, 8, 9, 10, 12, 13, 15, 17, 20, 24. Find the five-number summary and the IQR.

**A3 🟡** Draw a box plot of the cousins' ages (A2) on a labelled scale. Describe the shape, and explain how you can tell from the box plot.

**A4 🟡** The five-number summaries of two classes' marks (out of 40):

| | Min | Q1 | Median | Q3 | Max |
|---|---|---|---|---|---|
| Class A | 8 | 20 | 26 | 31 | 40 |
| Class B | 15 | 22 | 25 | 27 | 35 |

(a) Draw both box plots on the same scale. (b) Compare the two classes: centre and spread. (c) About what percentage of Class A scored more than 20? More than 26? (d) Which class is more consistent?

**A5 🟠** Write down **seven** whole numbers that have a median of 10, an IQR of 6 and a range of 12. Show that your numbers work.

---

## Section B: Standard deviation by hand

**B6 🟢** Use the table method to find the variance and SD (σ) of: 2, 4, 6, 8, 10.

**B7 🟢** (a) Find σ for 10, 10, 10, 10. (b) Find σ for 9, 10, 10, 11. (c) Explain the difference in one sentence.

**B8 🟡** Use the shortcut formula σ² = Σx² ÷ n − x̄² to find σ for: 3, 7, 7, 8, 10.

**B9 🟡** Start with B6's numbers (2, 4, 6, 8, 10).
(a) **Add 10** to every value: 12, 14, 16, 18, 20. Find the new mean and σ.
(b) **Multiply** every value by 3: 6, 12, 18, 24, 30. Find the new mean and σ.
(c) What happens to the mean and the SD when you add a number to every value? When you multiply every value by a number? Why?

**B10 🟠** A factory checks a **sample** of 4 packets of biscuits, labelled 500 g: 498, 502, 501, 499 g.
(a) Find the mean, σ and s.
(b) The factory wants to know the spread of **all** the packets it makes. Which SD should it use? Why?

---

## Section C: SD from tables, and what it means

**C11 🟢** 25 ewes had: 1 lamb: 15 ewes, 2 lambs: 8, 3 lambs: 2. The mean was 1.48. Find σ, using Σfx².

**C12 🟡** Eggs laid by 20 hens one morning: 0 eggs: 3 hens, 1 egg: 10, 2 eggs: 7. Find the mean and σ.

**C13 🟡** The shoe sizes sold in one day (Week 3): size 39: 4, size 40: 7, size 41: 12, size 42: 9, size 43: 3. The mean was 41.0. Find σ.

**C14 🟠** A test's marks have mean 70 and SD 5.
(a) Between which two marks do almost all the students lie? (Use the 2-SD rule.)
(b) Sana scored 82. Is that unusually high? Explain.
(c) Imran scored 66. Is that unusually low? Explain.

**C15 🔴** The entry-test marks in groups (Week 3): 10–19: 2, 20–29: 6, 30–39: 12, 40–49: 10.
(a) Use the midpoints (14.5, 24.5, 34.5, 44.5) to **estimate** the SD. (Σfx = 1035, so x̄ = 34.5. You need Σfx².)
(b) The real SD of the 30 marks is about 9.09. How close is your estimate?

---

## Section D: Choosing and comparing

**D16 🟢** Which pair (mean and SD, or median and IQR) would you use to describe:
(a) the incomes at the tea stall, with the landlord;
(b) the heights of 50 adult men;
(c) the waiting times at a clinic, where most people wait 10 to 20 minutes and a few wait 3 hours?
Give a reason for each.

**D17 🟡** The tea stall incomes (thousand Rs): 25, 28, 30, 30, 32, 35, 38, 40, 45. The SD is about 6.0. When the landlord (900) is added, the SD becomes about 260.
(a) Find the IQR without the landlord, and with him.
(b) Which measure of spread was fooled by the landlord? Which wasn't?

**D18 🟡** The price (Rs) of 1 kg of sugar at two shops, over 6 weeks:

```
Shop A: 150, 152, 148, 150, 151, 149
Shop B: 140, 160, 145, 155, 135, 165
```

(a) Find the mean and σ for each shop. (b) Bibi plans the month's budget ahead. Which shop would she prefer, and why?

**D19 🟠** Class A has 10 students who **all** scored 60. Class B has 10 students who **all** scored 80.
(a) What is the SD of each class on its own?
(b) Put the 20 students together. Find the mean and the SD.
(c) Explain, using yesterday's "two flocks in one", how two groups with no spread at all can make a group with an SD of 10.

**D20 🔴** Imran's two bowlers (runs given away per over, last 6 overs):

```
Asad:   6, 7, 8, 7, 6, 8
Bilal:  1, 2, 15, 3, 14, 7
```

(a) Find the mean and σ for each.
(b) Swabi need **10 runs** off the last over to win. In how many of the 6 overs would each bowler have stopped them? Who should Imran choose?
(c) Swabi need only **4 runs** to win. In how many of the 6 overs would each bowler have stopped them (given away 3 or fewer)? Who should Imran choose now?
(d) Explain, in two sentences, how the SD helps a captain decide.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Range, quartiles, IQR and box plots | A1 to A5 | /5 |
| B: Standard deviation by hand | B6 to B10 | /5 |
| C: SD from tables, and what it means | C11 to C15 | /5 |
| D: Choosing and comparing | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Days 1 and 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do the SD tables again, slowly, line by line.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every quartile found from a sorted list, with the median marked.
- [ ] Every SD table's deviation column checked to add up to 0.
- [ ] Every SD says whether it's σ or s.
- [ ] Every answer has a sentence in words.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Shift and stretch.** Adding the same number to every value **shifts** the data: the mean moves, but the spread doesn't change at all. Multiplying every value by a number **stretches** it: the mean and the SD are both multiplied. Remember this, and you can check many answers in your head. (It's the same as moving and stretching a graph in Calculus Week 4.)

## Study tip

**Make a one-page sheet.** Tonight, write all of this week's formulas on one page: range, quartiles, IQR, variance, SD, the shortcut, the frequency-table versions, σ and s. Write them **from memory** first, then check against Days 1 and 2. The ones you got wrong are the ones to look at before the quiz.

---

## Connections: how today links to everything else

- **Days 1 to 3:** every measure of spread this week.
- **Calculus Week 4:** shifting and stretching graphs: B9 is the same idea for data.
- **Week 5:** z-scores: C14's "is 82 unusual?" becomes a number: (82 − 70) ÷ 5 = 2.4 SDs above the mean.
- **Week 10:** the binomial distribution has its own mean and SD, with formulas.
- **Finance (later):** in investing, the SD of returns is called **risk**. D20 is exactly how investors think: reliable or risky, depending on what they need.

## End of Statistics, Chapter 19

Zarak got 19 out of 20.

He lost a mark on B9(b). He'd added 10 to every value and seen the SD stay the same, and then, too quickly, decided that multiplying by 3 would **also** leave the SD the same. It didn't. Multiplying stretched everything: the values were three times further apart, so the SD was three times bigger. He wrote in his mistake diary: *Shift: same spread. Stretch: more spread.*

On Saturday, the match came down to the last over. Swabi needed nine runs.

Imran looked at Asad, and at Bilal. Then he looked at the boundary, where Zarak and Sana were sitting on the grass. Sana held up nine fingers, then pointed at Asad.

Imran threw the ball to Asad.

Six balls. One, one, two, a dot, one, two. Seven runs. Asad's most ordinary over of the season.

Imran's team won by one run.

That evening, Imran came round to Zarak's house, still in his whites, grass stains on both knees.

"I picked him because of the standard deviation," he said. He seemed to find this both wonderful and slightly unbelievable. "I picked a bowler. With **statistics**."

"You picked a Khan Coach," said Zarak.

"I picked a Khan Coach," said Imran, and laughed so loudly that Baba looked up from his tea.

---

## A word for you before you sleep

Twenty problems on spread: ranges, quartiles, box plots, standard deviations by table and by shortcut, from frequency tables, for samples, and for decisions. You saw that the same average can hide very different risks, and that knowing the spread can win a cricket match. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **Over (in cricket):** a set of six balls bowled by one bowler.
- **Whites:** the white clothes cricketers wear.
- **Boundary (in cricket):** the edge of the playing field.
- **Risk:** the chance that things turn out differently (often worse) than expected.
