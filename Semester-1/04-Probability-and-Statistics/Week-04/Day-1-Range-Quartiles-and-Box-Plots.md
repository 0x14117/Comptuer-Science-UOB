# Statistics Week 4, Day 1: Range, Quartiles and Box Plots

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a calculator

---

## Yesterday, today, tomorrow

- **Last week:** averages: the mean, the median and the mode. One number for the **centre** of a group.
- **Today:** **spread**: how far apart the values are. The **range**, the **quartiles**, the **interquartile range**, the **five-number summary**, and a new picture: the **box plot**.
- **Tomorrow:** the most important measure of spread in all of statistics: the **standard deviation**.

## Our story: Two buses to Peshawar (Statistics, Chapter 16)

Bibi had an appointment at the eye hospital in Peshawar. Ten o'clock on Thursday morning. It had taken four months to get.

"We'll take the bus," said Baba. "There are two from Daggar. Which one is quicker?"

Nobody knew. So that week, Zarak asked around at the bus stand, and Faheem, whose cousin drove for one of the companies, brought him a list: the journey times, in minutes, for the last seven trips of each.

```
Khan Coach:    175, 178, 180, 180, 181, 182, 184
Flying Coach:  130, 150, 165, 180, 195, 210, 230
```

Zarak found the means. Khan Coach: 1260 minutes in 7 trips, **180** minutes. Flying Coach: 1260 in 7, **180** minutes.

Exactly the same. Three hours, both of them.

"So it doesn't matter," said Baba. "Take either."

Zarak looked at the two lists again. It mattered a great deal. The Khan Coach was **always** about three hours: never less than 2 hours 55, never more than 3 hours 4. The Flying Coach was sometimes wonderful (2 hours 10!) and sometimes terrible (3 hours 50). The driver, said Faheem, liked to stop for tea. And to race. Sometimes both.

"If we leave at seven," said Zarak slowly, "the Khan Coach gets us there between 9:55 and 10:04. That's... nearly on time. We should leave a bit earlier. But the Flying Coach could get us there at 9:10, or at 10:50. And if it's 10:50, Bibi misses the appointment, and waits another four months."

Baba thought about it. "The same average," he said. "But one of them you can trust."

"Yes," said Zarak. "The average is the same. The **spread** is different."

On Monday, Sir Javed wrote one word on the board, the way he'd written "average" the week before. **SPREAD.**

"An average without a spread," he said, "is half a story. Today, the other half."

> **Big question for you:** The two buses had exactly the same average time, but one you could trust and one you couldn't. Think about people. Is a friend who is always "fairly good" better than one who is sometimes brilliant and sometimes terrible? Is it the same for a doctor? A bus driver? A cricket player? When is being **reliable** more important than being **good on average**?

---

## Today's goals

1. Find the **range** of a data set, and say why it's easily fooled.
2. Find the **quartiles** Q1, Q2 and Q3, for odd and even numbers of values.
3. Find the **interquartile range** (IQR), and say why it's resistant.
4. Write the **five-number summary**, and draw a **box plot**.
5. **Compare** two groups with box plots on the same scale, and describe centre **and** spread.

---

## Part 1: The range

The simplest measure of spread is the **range** **[N1]**:

**range = largest value − smallest value**

### Worked example 1: the two buses

```
Khan Coach:   184 − 175 = 9 minutes
Flying Coach: 230 − 130 = 100 minutes
```

**In words:** "The Khan Coach's journey times vary by only 9 minutes; the Flying Coach's by 100 minutes. Same mean, very different spread."

### The range is easily fooled

The range uses only **two** values: the two most extreme ones. That's its weakness. Back to the tea stall:

```
Nine men:            45 − 25 = 20 thousand
Nine men + landlord: 900 − 25 = 875 thousand
```

One landlord, and the range jumps from 20 to 875. It's exactly as fooled as the mean was. We need a measure of spread that, like the median, ignores the extremes.

---

## Part 2: Quartiles

The median cuts the sorted data into two halves. The **quartiles** **[N2]** cut it into **four quarters**.

- **Q1** (the **lower quartile**): a quarter of the values are below it.
- **Q2** = the **median**: half are below it.
- **Q3** (the **upper quartile**): three quarters are below it.

### How to find them (our method)

1. **Sort** the data, and find the median (Q2).
2. Take the **lower half** of the values (below the median). Its median is **Q1**.
3. Take the **upper half** (above the median). Its median is **Q3**.
4. If n is **odd**, the median itself is in neither half: leave it out.

### Worked example 2: the buses (n = 7, odd)

```
Khan Coach:  175 178 180 | 180 | 181 182 184
             lower half    Q2    upper half
Q1 = median of 175, 178, 180 = 178
Q2 = 180
Q3 = median of 181, 182, 184 = 182

Flying Coach: 130 150 165 | 180 | 195 210 230
Q1 = 150,   Q2 = 180,   Q3 = 210
```

### Worked example 3: the tea stall (n = 9, odd)

```
Sorted: 25 28 30 30 | 32 | 35 38 40 45
Q1 = median of 25, 28, 30, 30 = (28 + 30) ÷ 2 = 29
Q2 = 32
Q3 = median of 35, 38, 40, 45 = (38 + 40) ÷ 2 = 39
```

### Worked example 4: the entry test (n = 30, even)

The 30 marks, sorted (from the stem-and-leaf plot in Week 2):

```
12 18 21 23 25 26 28 29 30 31 32 33 33 34 35 | 36 36 37 38 39 40 41 42 42 44 45 46 47 48 49
           lower 15 values                    |            upper 15 values
```

With n even, the median is between the 15th and 16th: Q2 = (35 + 36) ÷ 2 = **35.5**. The lower half is the first 15 values, the upper half the last 15.

```
Q1 = median of the lower 15 = the 8th of them = 29
Q3 = median of the upper 15 = the 8th of them = 42
```

**In words:** "A quarter of the class scored below 29; half scored below 35.5; three quarters scored below 42."

⚠️ **A note on methods.** There are several slightly different ways to find quartiles. Your calculator, a spreadsheet, or another book might give 28.75 instead of 29, for example. They're all reasonable. In this course, we always use the method above, and in an exam you'll be fine as long as you show your method.

---

## Part 3: The interquartile range

The **interquartile range** **[N3]** (IQR) is the spread of the **middle half** of the data:

**IQR = Q3 − Q1**

### Worked example 5: IQRs

```
Khan Coach:   182 − 178 = 4 minutes
Flying Coach: 210 − 150 = 60 minutes
Entry test:   42 − 29 = 13 marks
Tea stall:    39 − 29 = 10 thousand
```

**In words:** "The middle half of the Khan Coach's trips are within 4 minutes of each other. For the Flying Coach, the middle half spread across a whole hour."

### The landlord again

Add the landlord (900) to the tea stall. Now n = 10 (even):

```
Sorted: 25 28 30 30 32 | 35 38 40 45 900
Q1 = median of 25, 28, 30, 30, 32 = 30
Q3 = median of 35, 38, 40, 45, 900 = 40
IQR = 40 − 30 = 10
```

| | Range | IQR |
|---|---|---|
| Nine men | 20 | 10 |
| Nine men + landlord | **875** | **10** |

The IQR didn't change at all. It throws away the top quarter and the bottom quarter, so the landlord, sitting at the very top, can't touch it. The IQR is **resistant**, like the median.

> 💭 **Pause and think:** The median and the IQR go together (both resistant). The mean and the range go together (both pulled by extremes). Tomorrow, the standard deviation will join the mean's team. Can you guess why?

---

## Part 4: The five-number summary and the box plot

Five numbers give a quick picture of any data set. The **five-number summary** **[N4]**:

**minimum, Q1, median, Q3, maximum**

| | Min | Q1 | Median | Q3 | Max |
|---|---|---|---|---|---|
| Khan Coach | 175 | 178 | 180 | 182 | 184 |
| Flying Coach | 130 | 150 | 180 | 210 | 230 |
| Entry test | 12 | 29 | 35.5 | 42 | 49 |

A **box plot** **[N5]** (also called a **box-and-whisker plot**) draws these five numbers.

### How to draw a box plot

1. Draw a **number line** (scale) that covers the min to the max. Label it with units.
2. Draw a **box** from **Q1** to **Q3**.
3. Draw a line across the box at the **median**.
4. Draw a **whisker** **[N6]** (a line) from the box out to the **minimum**, and another to the **maximum**.
5. Title.

### Worked example 6: the entry test

```
Entry-test marks of 30 students (out of 50)

  |----------------[      |     ]------|
+----+----+----+----+----+----+----+----+
10   15   20   25   30   35   40   45   50
                     Marks

  min 12, Q1 29, median 35.5, Q3 42, max 49
```

(On squared paper, it's much neater: 1 square = 1 mark, say, with the box about 1 cm tall.)

### What a box plot tells you

- The **box** holds the **middle half** of the values. Its width is the IQR.
- Each **whisker** holds a quarter of the values.
- The **median line** shows the centre.
- **Shape:** if the left whisker (and left part of the box) is longer, there's a tail to the left: **skewed left**. Longer on the right: **skewed right**. Equal: **symmetric**.

The entry test's left whisker (12 to 29: 17 marks) is much longer than the right (42 to 49: 7 marks). **Skewed left**: most students did well, with a tail of a few low scores. (That matches the stem-and-leaf plot from Week 2.)

---

## Part 5: Comparing with box plots

Box plots are best when you put two or more **on the same scale**, one above the other.

### Worked example 7: Baba's two books

```
Old book (12):  2.6, 2.8, 3.0, 3.1, 3.2, 3.3 | 3.4, 3.5, 3.6, 3.8, 3.9, 4.0
  Q1 = (3.0 + 3.1) ÷ 2 = 3.05   Median = 3.35   Q3 = (3.6 + 3.8) ÷ 2 = 3.7

This spring (20): 2.9 3.2 3.3 3.4 3.5 3.6 3.7 3.8 3.9 3.9 | 4.0 4.0 4.1 4.1 4.2 4.3 4.4 4.5 4.6 4.8
  Q1 = (3.5 + 3.6) ÷ 2 = 3.55   Median = 3.95   Q3 = (4.2 + 4.3) ÷ 2 = 4.25
```

| | Min | Q1 | Median | Q3 | Max | Range | IQR |
|---|---|---|---|---|---|---|---|
| Old book | 2.6 | 3.05 | 3.35 | 3.7 | 4.0 | 1.4 | 0.65 |
| This spring | 2.9 | 3.55 | 3.95 | 4.25 | 4.8 | 1.9 | 0.70 |

```
Lamb birth weights (kg)

Old book:
  |--------[     |      ]-----|
This spring:
        |------------[       |     ]----------|
+---------+---------+---------+---------+---------+
2.5       3.0       3.5       4.0       4.5       5.0
                     Weight (kg)
```

**In words:** "The whole box has moved to the right by about 0.5 to 0.6 kg: this spring's median is 0.6 kg higher, and so are both quartiles. But the boxes are about the **same width** (IQR 0.65 and 0.70 kg): the lambs aren't much more spread out than they used to be. The flock has moved; it hasn't spread."

That's the right way to compare two groups: always talk about **centre** and **spread**, both.

---

## Summary (read twice)

- **Spread** tells you how far apart the values are. An average without a spread is half a story.
- **Range** = max − min. Easy, but uses only two values: fooled by outliers.
- **Quartiles:** sort; Q2 is the median; Q1 is the median of the lower half; Q3 the median of the upper half (leave the median out when n is odd).
- **IQR** = Q3 − Q1: the spread of the middle half. **Resistant**, like the median.
- **Five-number summary:** min, Q1, median, Q3, max.
- **Box plot:** a box from Q1 to Q3, a line at the median, whiskers to the min and max, on a labelled scale.
- **Compare** groups with box plots on the **same scale**: describe the **centre** and the **spread**.

## Checklist: tick when done

- [ ] Found the ranges of the two buses, and saw how the landlord fools the range.
- [ ] Found Q1, Q2 and Q3 for odd n (the buses, the tea stall) and even n (the entry test).
- [ ] Found the IQR, and saw the landlord can't change it.
- [ ] Drew the box plot of the entry test on squared paper.
- [ ] Drew the two flock box plots on the same scale, and wrote about centre and spread.
- [ ] Did the revision questions.

## Skill tip

**Mark the halves.** When finding quartiles, write the sorted data on one line, and draw a clear vertical bar **|** where the median is (or the two middle values meet). Then you can see the lower half and the upper half at a glance, and you won't accidentally include the median in a half when n is odd.

## Study tip

**Collect two lists with the same average.** This week, look for two things that are "the same on average" but very different in how reliable they are: two shops' prices, two routes to college, two players' scores. Write them in your notebook. Reliability is everywhere once you start looking.

---

## Revision questions

1. Find the range and the IQR of: 3, 7, 8, 5, 12, 14, 21, 13, 18.
2. The heights (cm) of 10 plants: 22, 25, 25, 27, 29, 30, 31, 34, 35, 40. Find the five-number summary.
3. Draw a box plot for question 2, on a labelled scale.
4. Two cricketers' scores in 6 innings: Ali 30, 32, 35, 35, 38, 40; Babar 0, 5, 20, 50, 65, 70. Find the mean, the range and the IQR of each. Which is more consistent? Which would you choose for a match where your team needs exactly 30 runs to win?
5. Why is the IQR better than the range when the data has an outlier?
6. A box plot has a very long right whisker and a short left whisker. What's the shape? Give an example of data like this.
7. A box plot of class A's marks has median 30 and IQR 10. Class B's has median 30 and IQR 25. Describe the difference between the two classes in one sentence.

## Homework

1. **Your journeys.** Time a journey you make often (to college, to the bazaar, to a friend's house) on 5 to 7 different days. Find the median and the IQR. How reliable is your journey?
2. **Box plot your heights.** Take the 10 heights from last week's homework (or 10 ages). Find the five-number summary and draw a box plot.

---

## Connections: how today links to everything else

- **Week 3:** the median: today's quartiles are medians of halves.
- **Week 2:** the stem-and-leaf plot: perfect for finding quartiles, because the data is already sorted.
- **Tomorrow:** the standard deviation, the "mean's team" measure of spread.
- **Week 5:** the **1.5 × IQR rule** for deciding which values are outliers, and box plots that show them as dots.
- **Business and engineering:** factories measure the spread of every product (bags of flour, bolts, bottles of medicine). Low spread means quality.

## End of Statistics, Chapter 16

On Thursday, they took the Khan Coach, and they left at half past six.

"Half an hour early," Zarak explained, on the way to the bus stand. "The longest trip was 184 minutes. If we leave at 6:30 and it takes 184 minutes, we arrive at 9:34. Then twenty minutes to walk to the hospital."

Bibi, who had never in her life arrived anywhere half an hour early, sniffed, but she didn't argue.

The bus took 179 minutes. They were in the waiting room at 9:52.

On the way home, as the bus rattled past the Swabi turn, they saw the Flying Coach by the roadside, its bonnet up, the driver drinking tea at a little stall, completely unbothered.

Baba looked at it for a long time as they passed. "Same average," he said.

"Same average," said Zarak.

Baba nodded slowly. "I'll remember that," he said, "next time someone tells me an average." He put his hand on Bibi's, and she let him. Her eyes would be fine, the doctor had said. Just glasses. They'd been on time for that.

---

## A word for you before you sleep

Today you learnt to measure spread: the range (quick, but easily fooled), the quartiles and the IQR (resistant), and the box plot, a picture of five numbers. You saw two buses with the same average and very different reliability, and you learnt that a fair comparison always talks about **centre and spread**. Tomorrow, the standard deviation: the measure of spread that statisticians use most of all.

---

## Notes (hard words explained)

- **[N1] Range:** the largest value minus the smallest value.
- **[N2] Quartiles:** the three values (Q1, Q2, Q3) that cut sorted data into four equal parts.
- **[N3] Interquartile range (IQR):** Q3 − Q1, the spread of the middle half of the data.
- **[N4] Five-number summary:** minimum, Q1, median, Q3, maximum.
- **[N5] Box plot:** a chart of the five-number summary: a box from Q1 to Q3 with a line at the median, and whiskers to the minimum and maximum.
- **[N6] Whisker:** one of the two lines going out from the box in a box plot.
- **Reliable:** you can trust it to be the same, or nearly the same, every time.
- **Consistent:** always about the same.
- **Bonnet:** the cover over the engine at the front of a vehicle.
