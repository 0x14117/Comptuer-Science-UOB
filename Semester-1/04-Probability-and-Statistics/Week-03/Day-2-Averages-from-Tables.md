# Statistics Week 3, Day 2: Averages from Tables, Weighted Means and Choosing an Average

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** the mean, the median and the mode of a list. The landlord at the tea stall, and why the median is **resistant**.
- **Today:** averages when the data comes in a **frequency table** or in **groups**; the **weighted mean** (how your GPA is worked out); combining two groups; and how to **choose** the right average.
- **Tomorrow:** the data lab: averages of the flock, by hand and with a small Python program.

## Our story: The four-credit subject (Statistics, Chapter 12)

On Tuesday, Imran arrived at class with a grievance.

"My brother Kamran's result came from Peshawar," he said. "He's in his second year at university. He got an A, two Bs, a C and a D. Grade points 4.0, 3.0, 3.0, 2.0 and 1.0." He'd written them on his hand. "Add them: 13. Divide by 5: 2.6. But his transcript says his GPA is 2.4. The office cheated him."

Sir Javed held out his hand for Imran's hand, and looked at it seriously. "Which subject was the D in?"

"Something with a lab. Data Structures. Kamran hates it."

"How many credit hours is Data Structures?"

Imran didn't know. Sana did, because her cousin had done the same degree. "Four. Three for the lectures and one for the lab. Like our Programming."

"And the A?"

"Islamic Studies," said Imran. "Two credits."

Sir Javed nodded, as if a case had been solved. "So Kamran spent four hours a week on the subject where he got a D, and two hours a week on the subject where he got an A. Should they count the same?"

Imran opened his mouth, and shut it.

"The office didn't cheat," said Sir Javed. "The office used a **weighted** mean. Some numbers count more than others. Today you'll learn how." He looked at Imran's hand again. "And Kamran should be very nice to his Data Structures teacher next year."

Zarak looked at his own timetable, glued inside his notebook. Programming: 4 credit hours. Everything else: 3. He'd never thought about what that meant. It meant Programming counted more. Not more than he liked it. More than the others, in the number that would follow him for four years.

> **Big question for you:** In a weighted mean, some numbers count more than others. Is that fair? Kamran's D counted double his A, because he spent double the time on that subject. Can you think of a time when treating everything "the same" would actually be unfair? And a time when giving some things more weight would be unfair?

---

## Today's goals

1. Find the mean, median and mode from a **frequency table**, using **Σfx ÷ Σf**.
2. **Estimate** the mean from **grouped data**, using **midpoints**, and find the **modal class** and the **median class**.
3. Find a **weighted mean**, and use it to work out a **GPA**.
4. Find the mean of **two groups combined** (and see why you can't just average the two means).
5. **Choose** the best average for a data set, and give a reason.

---

## Part 1: Averages from a frequency table

Laila's 20 families (Week 2) came as a frequency table, not a list:

| Children in family (x) | Number of families (f) |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 5 |
| 4 | 6 |
| 5 | 3 |
| 6 | 1 |
| 7 | 1 |
| **Total** | **20** |

You **could** write out the full list (1, 2, 2, 2, 3, 3, 3, 3, 3, 4, ...) and add it up. But there's a faster way.

### The mean: multiply, then add

The row "4 children: 6 families" means six families with 4 children each: that's **4 × 6 = 24** children. Do this for every row. Make a new column, **f × x** (often written **fx**).

### Worked example 1: Laila's families

| x | f | fx |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 3 | 6 |
| 3 | 5 | 15 |
| 4 | 6 | 24 |
| 5 | 3 | 15 |
| 6 | 1 | 6 |
| 7 | 1 | 7 |
| **Total** | **Σf = 20** | **Σfx = 74** |

```
Mean = Σfx ÷ Σf = 74 ÷ 20 = 3.7
```

**In words:** "The 20 families have a mean of 3.7 children each."

**The formula:** **x̄ = Σfx ÷ Σf**. Σfx is the total of **all** the values (all 74 children). Σf is the **number** of values (20 families). It's exactly yesterday's formula, x̄ = Σx ÷ n, done in a quicker way.

⚠️ **The most common mistake:** dividing by 7 (the number of **rows**) instead of 20 (the number of **families**). Divide by **Σf**, the total frequency. Always.

### The mode: the biggest f

The mode is the x with the **highest frequency**. The biggest f is 6, for x = 4. **Mode = 4 children.**

(Not 6! The 6 is how many families; the mode is the **value**, 4.)

### The median: count down the frequencies

n = 20, so the median is halfway between the **10th** and **11th** values. Add a **cumulative frequency** **[N1]** column: a running total of f.

| x | f | Cumulative frequency | Which values |
|---|---|---|---|
| 1 | 1 | 1 | 1st |
| 2 | 3 | 4 | 2nd to 4th |
| 3 | 5 | 9 | 5th to 9th |
| 4 | 6 | 15 | **10th to 15th** |
| 5 | 3 | 18 | 16th to 18th |
| 6 | 1 | 19 | 19th |
| 7 | 1 | 20 | 20th |

The 10th and 11th values are both in the "4" row. **Median = 4 children.**

**In words:** "Half of the 20 families have 4 children or fewer, and half have 4 or more."

> 💭 **Pause and think:** The mean is 3.7, the median is 4 and the mode is 4. The three averages are close together. What does that tell you about the shape of Laila's data? (When the mean and median differ by less than half a child, we call the shape "roughly symmetric". A small difference like this is not enough to call it skewed.)

---

## Part 2: Grouped data: estimating the mean

Sometimes all you have is a **grouped** table. The entry-test marks of Zarak's class (Week 2), in groups:

| Marks | Frequency |
|---|---|
| 10–19 | 2 |
| 20–29 | 6 |
| 30–39 | 12 |
| 40–49 | 10 |
| **Total** | **30** |

Now we have a problem. "6 students scored 20–29." But **what** did they score? 20? 29? We don't know. The individual values are **lost** when you group.

### The midpoint trick

We **pretend** every value in a group is at the **middle** of the group. Some are really lower, some higher, and we hope they roughly cancel out.

**Midpoint** **[N2]** of a class = (lowest + highest) ÷ 2. For 20–29: (20 + 29) ÷ 2 = **24.5**.

### Worked example 2: estimated mean of the entry test

| Marks | Midpoint (x) | f | fx |
|---|---|---|---|
| 10–19 | 14.5 | 2 | 29 |
| 20–29 | 24.5 | 6 | 147 |
| 30–39 | 34.5 | 12 | 414 |
| 40–49 | 44.5 | 10 | 445 |
| **Total** | | **30** | **1035** |

```
Estimated mean = Σfx ÷ Σf = 1035 ÷ 30 = 34.5 marks
```

**In words:** "The estimated mean entry-test mark is about 34.5 out of 50."

The **real** mean, from all 30 actual marks, is 1040 ÷ 30 ≈ **34.7**. The estimate is very close. Always say **estimated** for a mean from grouped data: you used midpoints, not the real values.

### Modal class and median class

From grouped data you can't find the exact mode or median, but you can say which **class** they're in.

- **Modal class** **[N3]**: the class with the highest frequency. Here: **30–39** (12 students).
- **Median class:** the class that holds the middle value. n = 30, so the middle is between the 15th and 16th. Cumulative frequencies: 2, 8, **20**, 30. The 15th and 16th are both in the third class: **30–39**.

(The real median, from the stem-and-leaf plot, was 35.5. It's in 30–39. ✓)

### Worked example 3: the flock, grouped

Last week, in the lab, you grouped the lambs into classes of 0.5 kg. Here are the estimated means.

| Weight (kg) | Midpoint | Old book f | New book f |
|---|---|---|---|
| 2.5 ≤ w < 3.0 | 2.75 | 2 | 1 |
| 3.0 ≤ w < 3.5 | 3.25 | 5 | 3 |
| 3.5 ≤ w < 4.0 | 3.75 | 4 | 6 |
| 4.0 ≤ w < 4.5 | 4.25 | 1 | 7 |
| 4.5 ≤ w < 5.0 | 4.75 | 0 | 3 |
| **Total** | | **12** | **20** |

```
Old: Σfx = 2(2.75) + 5(3.25) + 4(3.75) + 1(4.25) + 0(4.75)
        = 5.5 + 16.25 + 15 + 4.25 + 0 = 41
     Estimated mean = 41 ÷ 12 ≈ 3.42 kg   (real mean: 3.35)

New: Σfx = 1(2.75) + 3(3.25) + 6(3.75) + 7(4.25) + 3(4.75)
        = 2.75 + 9.75 + 22.5 + 29.75 + 14.25 = 79
     Estimated mean = 79 ÷ 20 = 3.95 kg   (real mean: 3.91)
```

Modal classes: old book **3.0 ≤ w < 3.5**; new book **4.0 ≤ w < 4.5**. The most common weight class moved up by **two** classes (1 kg). That's another way of seeing Baba's answer.

**In words:** "From the grouped tables, the estimated means are 3.42 kg (old) and 3.95 kg (new), close to the real means of 3.35 kg and 3.91 kg."

> 💭 **Pause and think:** Both estimates came out a little **too high**. Look at where the real weights sit inside each class. In the old book's 3.0 to 3.5 class, the weights are 3.0, 3.1, 3.2, 3.3, 3.4: their mean is 3.2, not the midpoint 3.25. When values sit at the bottom of their classes, the midpoint guess is too high.

---

## Part 3: The weighted mean

In an ordinary mean, every value counts **once**. In a **weighted mean** **[N4]**, each value has a **weight** **[N5]** that says how much it counts.

**Weighted mean = Σ(weight × value) ÷ Σ(weight)**

Look familiar? It's **Σfx ÷ Σf** again. A frequency **is** a weight: "4 children, 6 families" means the value 4 counts 6 times. Weighted means and frequency tables are the same idea.

### Worked example 4: Kamran's GPA

**GPA** **[N6]** (grade point average): each subject's grade points are **weighted** by its **credit hours**.

| Subject | Grade | Grade points (x) | Credit hours (w) | w × x |
|---|---|---|---|---|
| Islamic Studies | A | 4.0 | 2 | 8 |
| Data Structures | D | 1.0 | 4 | 4 |
| Discrete Maths | B | 3.0 | 3 | 9 |
| Digital Logic | B | 3.0 | 3 | 9 |
| English II | C | 2.0 | 3 | 6 |
| **Total** | | | **Σw = 15** | **Σwx = 36** |

GPA = 36 ÷ 15 = **2.4**, exactly what the transcript said. The office was right. The simple mean was 13 ÷ 5 = 2.6. The D in the four-credit subject pulled the GPA **down** more than an ordinary mean would.

**In words:** "Kamran's semester GPA is 2.4, because his lowest grade was in his biggest subject."

### Worked example 5: a Semester 1 GPA

Here's an imaginary student in **your** first semester (credit hours from the Semester 1 README):

| Subject | Credit hours (w) | Grade points (x) | w × x |
|---|---|---|---|
| ICT | 3 | 3.7 | 11.1 |
| Programming Fundamentals | **4** | 2.3 | 9.2 |
| Calculus | 3 | 4.0 | 12.0 |
| Probability and Statistics | 3 | 3.0 | 9.0 |
| Functional English | 3 | 3.3 | 9.9 |
| **Total** | **16** | | **51.2** |

```
GPA = 51.2 ÷ 16 = 3.2
Simple mean (not the GPA): (3.7 + 2.3 + 4.0 + 3.0 + 3.3) ÷ 5 = 16.3 ÷ 5 = 3.26
```

**In words:** "This student's GPA is 3.20. Their weakest subject, Programming, is the one that counts most."

(The grade-point table, which mark gives which grade, is different at different universities. Ask your department for yours. The **method** is always the same: weight by credit hours.)

> 💭 **Pause and think:** If you want to raise your GPA, which subject gives you the most for each extra grade point? Why?

---

## Part 4: Combining two groups

Sir Javed's other class (Class B, 20 students) took the same entry test. Their mean was **29**. Zarak's class (Class A, 30 students) had a mean of **34.5** (Part 2). What's the mean of all 50 students?

**Wrong:** (34.5 + 29) ÷ 2 = 31.75. This treats the two classes as if they were the same size. They're not.

**Right:** go back to the **totals**. The mean × the number = the total.

### Worked example 6: two classes

```
Class A total: 30 × 34.5 = 1035 marks
Class B total: 20 × 29   = 580 marks
All 50:        1035 + 580 = 1615 marks
Combined mean: 1615 ÷ 50 = 32.3
```

**In words:** "The mean mark of all 50 students is 32.3. It's closer to Class A's mean, because Class A is bigger."

It's a weighted mean, with the class **sizes** as the weights.

### Worked example 7: all 32 lambs

Old book: 12 lambs, mean 3.35 kg. New book: 20 lambs, mean 3.91 kg.

```
Totals: 12 × 3.35 = 40.2 kg,  20 × 3.91 = 78.2 kg
All 32: (40.2 + 78.2) ÷ 32 = 118.4 ÷ 32 = 3.7 kg
(Not (3.35 + 3.91) ÷ 2 = 3.63.)
```

**The rule:** never average two averages unless the groups are the **same size**. Go back to the totals.

---

## Part 5: Choosing an average

Three averages. Which one should you use? Ask three questions.

| Question | If yes, use |
|---|---|
| Is the data **categories** (colours, names, yes/no)? | the **mode** (the only one that works) |
| Are there **outliers**, or is it very **skewed**? | the **median** (resistant) |
| Is it numbers, roughly **symmetric**, no big outliers? | the **mean** (uses every value) |

And one more: **what is the number for?**

- **The shopkeeper ordering shoes** wants the **mode**: the size most people buy. A mean shoe size of 41.6 is no use; nobody's foot is 41.6.
- **The government reporting "typical" income** should use the **median**: the landlords don't pull it up.
- **Ustad Gul working out how much milk to buy** wants the **mean** number of cups a day, because mean × days = the **total** milk he'll need. The total is something only the mean gives you.

### Worked example 8: choose and explain

| Data | Best average | Why |
|---|---|---|
| Favourite subjects of 30 students | Mode | Categories: can't add or sort them. |
| House prices in a town with a few huge mansions | Median | Skewed right; the mansions would pull the mean up. |
| Lamb weights (roughly symmetric) | Mean | Symmetric, no outliers; the mean uses every lamb. |
| Waiting times at a clinic (most 10 to 20 min, a few 3 hours) | Median | Skewed right with outliers. |
| Number of cups of tea sold each day, to plan the month's sugar | Mean | You need the total, and mean × days = total. |

**The golden rule, again:** say **which** average you used, and **why**. "The average is 33.7" is half an answer. "The **mean** is 33.7, but the **median** of 32 better describes a typical man, because..." is a whole one.

---

## Summary (read twice)

- **Frequency table:** mean **x̄ = Σfx ÷ Σf**. Divide by Σf (total frequency), not by the number of rows.
- **Mode** from a table: the x with the biggest f. **Median:** use **cumulative frequency** to find the middle position.
- **Grouped data:** use **midpoints**: the mean is only an **estimate**. Give the **modal class** and the **median class**.
- **Weighted mean** = Σ(weight × value) ÷ Σ(weight). Frequencies are weights. **GPA** weights grade points by credit hours.
- **Combining groups:** add the **totals** (mean × size), divide by the total size. Never just average the means.
- **Choosing:** categories → mode; outliers or skew → median; symmetric numbers, or you need a total → mean. Always say which and why.

## Checklist: tick when done

- [ ] Found the mean, median and mode of Laila's families from the table.
- [ ] Estimated the mean of the entry-test marks from the grouped table, and found the modal and median classes.
- [ ] Worked out Kamran's GPA and the Semester 1 GPA as weighted means.
- [ ] Combined two classes' means correctly.
- [ ] Filled in the "choose an average" table with a reason for each.
- [ ] Did the revision questions.

## Skill tip

**Make the fx column every time.** Draw the table with three columns (x, f, fx) before you start, and total **both** the f column and the fx column. The f total checks you've got everyone; the fx total is the top of your fraction. Most mistakes in frequency-table means come from skipping the column and trying to do it all in the calculator at once.

## Study tip

**Work out your own weights.** Find your timetable and write down the credit hours of each of your Semester 1 subjects. Which subject counts most? Now look at how you spend your study time each week. Do your hours match the weights? If one subject counts 4 and you give it 2 hours, that's worth knowing now, not after the results.

---

## Revision questions

1. The number of eggs laid by a farmer's hens one morning: 0 eggs: 3 hens, 1 egg: 10 hens, 2 eggs: 7 hens. Find the mean, median and mode.
2. The shoe sizes sold at a shop in one day: size 39: 4, size 40: 7, size 41: 12, size 42: 9, size 43: 3. Find (a) the mode, (b) the median, (c) the mean (to 1 decimal place). Which is most useful to the shopkeeper?
3. The times (minutes) 40 customers waited at a bank: 0–9: 8, 10–19: 15, 20–29: 11, 30–39: 6. (a) Estimate the mean. (b) Find the modal class and the median class.
4. A student's marks: quizzes 80% (weight 20), midterm 60% (weight 30), final 70% (weight 50). Find the weighted mean.
5. One semester: English 3 credits, grade points 3.0; Physics 4 credits, 2.0; Maths 3 credits, 4.0. Find the GPA, to 2 decimal places.
6. In one village, 40 families have a mean of 5 goats. In the next village, 10 families have a mean of 10 goats. Find the mean for all 50 families. Why isn't it 7.5?
7. Which average would you use, and why? (a) The most popular mobile phone brand in a class. (b) The incomes of people in a street with one very rich man. (c) The heights of 30 students.

## Homework

1. **Your family's table.** Ask 15 to 20 classmates or neighbours how many brothers and sisters they have. Make a frequency table, and find the mean, median and mode. Which one would you report, and why?
2. **Your GPA.** Using the Semester 1 credit hours, and grade points you **hope** to get (be honest!), work out your hoped-for GPA. Then change one subject by one grade point. Which subject change moves the GPA most?

---

## Connections: how today links to everything else

- **Week 2:** frequency tables and grouped tables: today you got averages out of them.
- **Week 4:** spread from a frequency table uses the same f and fx columns, and one more.
- **Week 10:** the **expected value** of a random variable is a weighted mean, with **probabilities** as weights. You'll meet Σ(x × p) and remember today.
- **Physics (Semester 2):** the centre of mass of objects with different masses is a weighted mean, with masses as weights.
- **ICT Week 9:** in a spreadsheet, `SUMPRODUCT` does the Σwx column in one go.

## End of Statistics, Chapter 12

That evening, Bibi came back from the bazaar with two bags of flour and a complaint.

"Hameed's shop: 10 kilos at 120 rupees a kilo. Then I ran out of money, and Rafiq's shop round the corner: 5 kilos at 150. So the flour cost me, what, 135 a kilo?" She put the bags down. "That's what I'll tell your Baba. 135."

Zarak, who had been weighted all day, couldn't help himself. "Not 135, Bibi. You bought more of the cheap one."

He wrote it on the back of his hand, like Imran: 10 × 120 = 1200. 5 × 150 = 750. Total 1950 rupees for 15 kilos. 1950 ÷ 15 = **130**.

"130 a kilo," he said. "The cheap flour counts double, because there's twice as much of it."

Bibi looked at him for a long moment. "So I spent less than I thought."

"Yes."

"Then I'll tell your Baba 135," said Bibi, "and keep the difference for the next trip." And she went to make the bread, leaving Zarak to wonder, not for the first time, whether statistics was a science or a weapon.

---

## A word for you before you sleep

Today you learnt to find an average when the data doesn't come as a simple list: from frequency tables, from groups, and with weights. You saw that a GPA is a weighted mean, and that two averages can't just be averaged. Most of all, you learnt to **choose**: the right average for the right data, and the right job. Tomorrow, the lab: you'll find the averages of the flock yourself, and teach a computer to help.

---

## Notes (hard words explained)

- **[N1] Cumulative frequency:** a running total of the frequencies, row by row. It tells you how many values are at or below each row.
- **[N2] Midpoint:** the middle of a class: (lowest value + highest value) ÷ 2.
- **[N3] Modal class:** the class (group) with the highest frequency.
- **[N4] Weighted mean:** a mean in which some values count more than others: Σ(weight × value) ÷ Σ(weight).
- **[N5] Weight:** a number that says how much a value counts in a weighted mean.
- **[N6] GPA (grade point average):** the mean of your grade points, weighted by the credit hours of each subject.
- **Grievance:** a complaint about something you think is unfair.
- **Transcript:** the official list of a student's subjects and grades.
