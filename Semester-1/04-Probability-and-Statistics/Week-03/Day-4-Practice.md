# Statistics Week 3, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny (optional: `combine_means.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: ewes and rams, Chacha's theory, the smudge, and `combine_means.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: The milkman's order (Statistics, Chapter 14)

On Friday, Ustad Gul called Zarak over to the tea stall with a problem.

"The milkman wants a fixed order," he said. "Same amount every day. He's tired of me shouting at his boy in the morning: more today, less tomorrow." He pulled a greasy notebook from under the counter. "I've written down how many cups I sold, every day, for two weeks. Tell me the average, and I'll order that much milk."

Zarak looked at the fourteen numbers. 118, 124, 115, 130, **210**, 122, 119, 121, 127, 116, 128, **205**, 125, 120.

Two of them stood out like the landlord at the tea stall.

"What happened on these two days?" he asked.

Ustad Gul looked at him as if he were simple. "Friday," he said. "Jumma. Everyone comes after the prayer. Every Friday is like that."

Zarak worked out the mean: 1880 cups in 14 days, about **134** a day. The median: **123**.

"So which do I order?" said Ustad Gul. "134 or 123?"

Zarak thought about it. If Ustad Gul ordered 134 cups' worth every day, he'd have about a dozen cups' worth of milk left over on every normal day, and on Fridays, he'd run out before half the crowd had been served. If he ordered 123, he'd be about right on normal days, and run out even sooner on Fridays.

"Neither," Zarak said. "You don't have one kind of day. You have two."

It's problem D20 in today's practice.

> **Big question for you:** Ustad Gul asked for "the average", one number. But his days aren't all the same kind. Sometimes the most useful answer to a question is "your question needs to be two questions". Can you think of a time when someone gave you a single average that hid two very different groups? (Think of "the average temperature of the year" in Buner, or "the average mark" of a class with two very different sections.)

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Sort** the data before finding a median.
3. For a frequency table, make the **fx** column. Divide by **Σf**, not by the number of rows.
4. Grouped data: use **midpoints**, and say **estimated**.
5. Combining groups: add the **totals**, not the means.
6. **Check** every mean is between the smallest and largest value.
7. Finish with a sentence in words, and say **which** average you used.
8. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
9. When finished, mark your work with `Answers.md`.

---

## Section A: Mean, median and mode of a list

**A1 🟢** Find the mean, median and mode of: 6, 9, 3, 9, 4, 8, 10.

**A2 🟢** The heights (cm) of 8 maize plants in Baba's field: 12, 15, 11, 18, 14, 15, 20, 17. Find the mean, median and mode. Write one sentence about a typical plant.

**A3 🟡** The mean of five numbers is 12. Four of them are 10, 14, 9 and 15. What is the fifth?

**A4 🟡** Laila's first five maths tests: 14, 17, 15, 18, 16 (out of 20).
(a) Find her mean.
(b) What must she score on her sixth test to bring her mean up to 16.5?

**A5 🟠** The rainfall (mm) in Daggar on each day of one week in July: 0, 0, 0, 12, 0, 45, 3.
(a) Find the mean, median and mode.
(b) A newspaper says, "Daggar had an average of 8.6 mm of rain a day this week." Is that true? Does it describe a typical day? Which average does, and why?

---

## Section B: Frequency tables and grouped data

**B6 🟢** The number of goats owned by 20 families in Zarak's mohalla:

| Goats | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Families | 2 | 5 | 8 | 4 | 1 |

Find the mean, median and mode.

**B7 🟢** Last week (B8), 25 ewes had: 1 lamb: 15 ewes, 2 lambs (twins): 8 ewes, 3 lambs: 2 ewes. Find the mean number of lambs per ewe, the median and the mode.

**B8 🟡** The ages of 40 patients at the Daggar clinic one morning:

| Age (years) | 0 ≤ a < 20 | 20 ≤ a < 40 | 40 ≤ a < 60 | 60 ≤ a < 80 |
|---|---|---|---|---|
| Patients | 10 | 14 | 11 | 5 |

(a) Estimate the mean age. (b) Find the modal class and the median class. (c) Why is your answer to (a) only an estimate?

**B9 🟡** Last week's quiz (B4) gave the waiting times (minutes) of 15 customers at Ustad Gul's stall: 4, 12, 7, 18, 23, 9, 14, 11, 6, 27, 16, 13, 8, 19, 21. The grouped table was 0 ≤ t < 10: 5, 10 ≤ t < 20: 7, 20 ≤ t < 30: 3.
(a) Estimate the mean from the grouped table.
(b) Find the real mean from the 15 values.
(c) How far out was the estimate?

**B10 🟠** A frequency table has one missing frequency, k:

| x | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| f | 4 | k | 6 | 5 |

The mean is 2.6. Find k. (Hint: write Σf and Σfx using k.)

---

## Section C: Weighted and combined means

**C11 🟢** Our course marks plan weights the parts: quizzes 20, practice and labs 20, midterm 25, final 35. A student scores 85% on quizzes, 90% on practice, 70% on the midterm and 64% on the final. Find the weighted mean (the course mark out of 100).

**C12 🟡** A student's Semester 1 grade points: ICT 3.3 (3 credits), Programming 4.0 (4 credits), Calculus 3.7 (3 credits), Statistics 3.0 (3 credits), English 2.7 (3 credits). Find the GPA, to 2 decimal places.

**C13 🟡** In a college, the boys' section (25 students) has a mean height of 152 cm, and the girls' section (15 students) has a mean height of 148 cm. Find the mean height of all 40 students.

**C14 🟠** Mamu Sher Khan bought bricks for a wall: 2000 bricks at Rs 18 each from one kiln, and then 3000 at Rs 16 each from another.
(a) What was the mean price per brick?
(b) Why isn't it Rs 17?

**C15 🔴** Zarak cycles 12 km from home to Daggar at 12 km/h (mostly downhill). He comes back the same 12 km, uphill, at 6 km/h.
(a) How long does each journey take?
(b) What is his average speed for the whole trip? (Average speed = total distance ÷ total time.)
(c) Why isn't the answer 9 km/h?

---

## Section D: Choosing an average, and outliers

**D16 🟢** Which average would you use, and why?
(a) The blood groups of 50 donors.
(b) The monthly salaries at a company where the owner pays himself 20 times more than anyone else.
(c) The weights of 50 bags of rice filled by the same machine.

**D17 🟡** The monthly wages (thousand Rs) of 8 people at a brick kiln: 18, 20, 20, 22, 24, 25, 26, 165. (The 165 is the manager.)
(a) Find the mean, median and mode.
(b) The kiln puts up an advert: "Join us! Average wage: Rs 40,000 a month!" Is that true? Is it fair? What would you tell a worker thinking of joining?

**D18 🟡** (a) A data set has mean 50 and median 42. What shape is it likely to be? Give an example of real data like this.
(b) Another has mean 30 and median 35. What shape? Give an example.

**D19 🟠** Ten lamb weights (kg) were typed into a computer: 3.1, 3.6, 3.8, 34, 3.5, 4.0, 3.2, 3.9, 3.7, 3.3.
(a) Find the mean and median as typed.
(b) One weight is clearly a typing mistake. Which, and what should it be?
(c) Correct it, and find the mean and median again.
(d) Which average was fooled by the mistake, and which wasn't?

**D20 🔴** Ustad Gul's cups of tea sold each day for two weeks: 118, 124, 115, 130, 210, 122, 119, 121, 127, 116, 128, 205, 125, 120. (The 210 and 205 were Fridays.)
(a) Find the mean and the median of all 14 days.
(b) Each cup uses 0.1 litres of milk. If Ustad Gul orders the **mean** amount of milk every day, roughly how much is left over on a normal day, and how much short is he on a Friday?
(c) Find the mean cups on the 12 normal days, and on the 2 Fridays, separately.
(d) Write Ustad Gul a plan for his milk order, in litres, in two sentences. Check that your plan uses about the same milk per week as the "mean every day" plan.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Mean, median and mode of a list | A1 to A5 | /5 |
| B: Frequency tables and grouped data | B6 to B10 | /5 |
| C: Weighted and combined means | C11 to C15 | /5 |
| D: Choosing an average, and outliers | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Days 1 and 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one again, slowly, with the fx column.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every median found from a **sorted** list.
- [ ] Every frequency-table mean divided by Σf.
- [ ] Every grouped mean called an **estimate**.
- [ ] Every answer has a sentence in words, saying which average.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Does it make sense?** After every average, spend five seconds asking: is it between the smallest and largest value? Is it near where most of the data is? A mean of 10.6 children for families with 1 to 7 children is impossible. A mean price of Rs 25 for bricks that cost Rs 16 and Rs 18 is impossible. Catch it before you write the sentence.

## Study tip

**Explain one problem out loud.** Pick the hardest problem you got right today. Explain it out loud, from start to finish, as if to Laila: what you did, and **why** at each step. If you stumble on a "why", that's the bit you don't fully understand yet. Go back and look at it.

---

## Connections: how today links to everything else

- **Days 1 to 3:** every method this week.
- **Week 4:** spread: two groups can have the same mean and be completely different. Ustad Gul's normal days are close together; his Fridays are far away.
- **Week 10:** expected value: the weighted mean again, with probabilities as weights.
- **Physics (Semester 2):** C15 is the classic average-speed problem. Average speed is total distance ÷ total time, never the average of the speeds.

## End of Statistics, Chapter 14

Zarak got 18½ out of 20.

He lost a whole mark on C15. He'd written "average speed = (12 + 6) ÷ 2 = 9 km/h", quickly and confidently, and moved on. When he marked it, he saw: the uphill journey took **twice as long**, so the slow speed counted for twice as much time. 24 km in 3 hours: **8** km/h. It was a weighted mean, with **time** as the weight. He'd been weighting things all week, and walked straight past this one.

The other half mark was B9(c): he'd written "the estimate was close" without saying **how** close. Two tenths of a minute. He wrote it in.

That evening, he took Ustad Gul the plan, on a sheet torn from his notebook.

*Saturday to Thursday: order 12.2 litres (about 122 cups).*
*Friday: order 21 litres (about 208 cups).*

Ustad Gul read it twice. "Two numbers," he said. "I asked for one."

"You have two kinds of day," said Zarak.

Ustad Gul considered this. Then he folded the paper, tucked it into his waistcoat pocket, and poured Zarak a cup of tea, on the house. "Two kinds of day," he said. "Yes. And the milkman will have two kinds of complaint."

---

## A word for you before you sleep

Twenty problems on averages: lists, tables, groups, weights, combinations and choices. The arithmetic is not hard. The thinking is: **which** average, **why**, and what it hides. You saw Ustad Gul's one question become two, and that's a real statistician's move: before you average, ask whether the things you're averaging really belong together. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **Mohalla:** a neighbourhood, a group of streets in a village or town.
- **Kiln:** a big oven for baking bricks.
- **Jumma:** Friday, and the Friday prayer.
- **Waistcoat:** a jacket with no sleeves, worn over a shirt.
