# Statistics Week 2, Day 2: Charts for Numbers

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, squared paper if you have it, a pencil, a ruler, coloured pencils, a calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** frequency tables, relative frequency, bar charts and pie charts for **categorical** data, and charts that lie.
- **Today:** pictures of **numerical** data. **Dot plots** and bar charts for **discrete** data; **grouped frequency tables** and **histograms** for **continuous** data; **stem-and-leaf** plots; and **line graphs** for data that changes over time. And how to read a **shape**.
- **Tomorrow:** the data lab: pictures of Baba's flock, old and new, side by side.

## Our story: Three, three (Statistics, Chapter 7)

On Wednesday, Sir Javed wrote thirty numbers on the board, in no order at all.

"These are the marks of this class in the college entry test, out of fifty," he said. "No names. Nobody will know whose is whose. But each of you knows your own."

Zarak knew his own. **33**. He'd been ashamed of it since the day the results came out. He'd sat at the back of the room on the first day of Calculus, and of Statistics, partly because of that 33. He was sure it was near the bottom.

"Thirty numbers," said Sir Javed. "Look at them. Tell me: is this a strong class or a weak one? Are most people near the top, or the bottom, or the middle?"

Nobody could tell. Thirty numbers, in a jumble. Your eye slides off them.

"Now watch." He drew a vertical line on the board, and down the left side wrote: 1, 2, 3, 4. "These are the **tens**. Now each mark: I write its **units** next to its tens." He went through the numbers one by one. 12: a 2 next to the 1. 38: an 8 next to the 3. In two minutes, the board looked like this:

```
1 | 2 8
2 | 1 3 5 6 8 9
3 | 0 1 2 3 3 4 5 6 6 7 8 9
4 | 0 1 2 2 4 5 6 7 8 9
```

"Now," said Sir Javed. "Is it a strong class or a weak one?"

You could **see** it. The long row in the thirties. The forties almost as long. Only two in the teens.

Zarak found his own mark. **3 | 3**. The fourth and fifth leaves on the long row: there were two 33s. He was not near the bottom at all. He was right in the middle of the biggest group in the class. Eleven people had scored less than him.

He'd carried that 33 around for months as if it were a stone in his shoe. And it had been an ordinary, middle, perfectly respectable mark the whole time. He'd just never seen it **next to** the others.

"A table of numbers is like a crowd seen from the ground," said Sir Javed. "You only see the people near you. A chart is the crowd seen from the top of the hill. Suddenly you see its shape."

> **Big question for you:** Zarak judged his own mark alone, and felt ashamed. When he saw it next to everyone else's, it looked completely different. How often do we judge ourselves without seeing the whole picture? Is it fair to compare yourself with others at all? When does it help, and when does it hurt?

---

## Today's goals

1. Draw a **dot plot** and a bar chart for **discrete** data.
2. Make a **grouped frequency table** with sensible **class intervals**.
3. Draw and read a **histogram**, and explain why its bars touch.
4. Draw and read a **stem-and-leaf plot** (and a back-to-back one).
5. Draw a **line graph** for data over time.
6. Describe a distribution's **shape**: symmetric, skewed, one hump or two.

---

## Part 1: Discrete data: dot plots and bar charts

When numerical data is **discrete** with only a few possible values (like the number of lambs a ewe has: 1, 2 or 3), you can make a frequency table of each **value**, just like categories.

### Worked example 1: children in 20 families

Laila asked 20 families on her street how many children they have:

```
3, 5, 2, 4, 4, 6, 3, 2, 5, 4, 1, 3, 4, 7, 3, 4, 2, 5, 3, 4
```

**Frequency table:**

| Children | Tally | Frequency |
|---|---|---|
| 1 | I | 1 |
| 2 | III | 3 |
| 3 | IIII (5) | 5 |
| 4 | IIII I (6) | 6 |
| 5 | III | 3 |
| 6 | I | 1 |
| 7 | I | 1 |
| **Total** | | **20** ✓ |

**Dot plot** **[N1]**: a number line, with one dot above each value for each case. It's the simplest chart there is, and it shows every single case.

```
                    •
              •     •
              •     •
        •     •     •     •
        •     •     •     •
  •     •     •     •     •     •     •
──┼─────┼─────┼─────┼─────┼─────┼─────┼──
  1     2     3     4     5     6     7
        Number of children (20 families)
```

**In words:** "Most families on Laila's street have 3 or 4 children. Very few have just 1, or more than 5."

For discrete data you can also draw a **bar chart**, with the values (1, 2, 3, ...) along the bottom in order, and **gaps** between the bars, because the values are separate: there's nothing between 3 children and 4.

---

## Part 2: Continuous data: grouped frequency tables

With **continuous** data (or discrete data with many different values, like marks out of 50), almost every value is different. A table of each value would be as long as the data. So we put the values into **groups**, called **classes** **[N2]**.

### Worked example 2: the entry test marks

The 30 marks from the story, sorted:

```
12 18 21 23 25 26 28 29 30 31 32 33 33 34 35
36 36 37 38 39 40 41 42 42 44 45 46 47 48 49
```

**Choose the classes:**

- The marks go from 12 to 49. Classes of width **10** give 4 or 5 classes: a good number. (Between 4 and 10 classes is usually best. Too few, and you lose detail. Too many, and it's as messy as the raw data.)
- Classes must **not overlap**, and must **cover everything**: 10–19, 20–29, 30–39, 40–49.

| Marks | Tally | Frequency |
|---|---|---|
| 10–19 | II | 2 |
| 20–29 | IIII I | 6 |
| 30–39 | IIII IIII II | 12 |
| 40–49 | IIII IIII | 10 |
| **Total** | | **30** ✓ |

### Class intervals for continuous data

Marks are whole numbers, so "10–19" and "20–29" don't overlap. But **weights** can be 2.95 kg. Is 3.0 kg in the class "2.5–3.0" or "3.0–3.5"? To avoid this, write continuous classes like this:

| Weight w (kg) | means |
|---|---|
| 2.5 ≤ w < 3.0 | from 2.5 **up to but not including** 3.0 |
| 3.0 ≤ w < 3.5 | 3.0 is **here** |

The sign **≤** means "less than or equal to", and **<** means "less than". Each value goes in exactly one class.

---

## Part 3: Histograms

A **histogram** **[N3]** is the chart for a grouped frequency table of **numerical** data. It looks like a bar chart, with three big differences:

1. The horizontal axis is a **number line** (marks, kg, minutes), not a list of names.
2. The bars **touch**, with **no gaps**, because the classes join up: where one class ends, the next begins.
3. Each bar's **width** is its class width, and its **area** shows the frequency. (When all the classes are the same width, which is all we'll use for now, the **height** shows the frequency too, just like a bar chart.)

### Worked example 3: the entry test histogram

```
Frequency
   12 |            ████████
   10 |            ████████████████
    8 |            ████████████████
    6 |      ██████████████████████
    4 |      ██████████████████████
    2 |██████████████████████████████
    0 +──────┼─────┼─────┼─────┼────
     10    20    30    40    50
                 Mark (out of 50)
     Entry test marks of 30 students
```

(On paper: four bars from 10 to 20, 20 to 30, 30 to 40 and 40 to 50, with heights 2, 6, 12 and 10, all touching.)

**In words:** "Most students scored in the 30s and 40s. Only 2 out of 30 scored below 20. The class is fairly strong, with the biggest group in the 30s."

> 💭 **Pause and think:** Why must a histogram's bars touch, when a bar chart's bars have gaps? Think about what's **between** the bars: between "white" and "black" there's nothing; between "20 to 30" and "30 to 40" there's... 30, exactly.

---

## Part 4: Stem-and-leaf plots

A **stem-and-leaf plot** **[N4]** is a histogram turned on its side, made **out of the numbers themselves**. It shows the shape **and** keeps every value, so you lose nothing.

- The **stem** is the first part of the number (often the tens).
- The **leaf** is the last digit (often the units).

### Worked example 4: the entry test as stem-and-leaf

```
1 | 2 8
2 | 1 3 5 6 8 9
3 | 0 1 2 3 3 4 5 6 6 7 8 9
4 | 0 1 2 2 4 5 6 7 8 9

Key: 3 | 3 means 33 marks
```

**Rules:**

1. Stems in order, top to bottom, with **no gaps** (if there were no marks in the 20s, you'd still write "2 |" with nothing after it).
2. Leaves in order, **smallest first**, evenly spaced (like the bars of a histogram, the rows' lengths show the shape).
3. **Always include a key**, so the reader knows "3 | 3" means 33, not 3.3 or 330.

For **decimals**, the stem can be the whole number, and the leaf the first decimal: lamb weights 3.8 → "3 | 8", with the key "3 | 8 means 3.8 kg".

### Back-to-back stem-and-leaf: comparing two groups

Put the stems in the **middle**, one group's leaves on the right (as normal), and the other group's on the left (reading **outwards**, smallest nearest the stem). You'll make one tomorrow, of the old and new flock books. It's one of the best pictures in statistics for comparing two groups.

---

## Part 5: Line graphs for data over time

When data is collected **over time** (every day, month or year), it's called a **time series** **[N5]**. Draw it as a **line graph**: time along the bottom, the value up the side, a point for each time, and the points joined with straight lines. The line shows **how things change**.

### Worked example 5: rainfall in a typical year at Daggar

Sir Javed's figures for a typical year (rounded, in millimetres):

| Month | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Rain (mm) | 55 | 85 | 110 | 70 | 40 | 35 | 145 | 135 | 55 | 20 | 15 | 30 |

```
Rain (mm)
 150 |                       •
     |                         •
 100 |        •
     |     •                         ...two humps
  50 |  •        •              •
     |              •  •           •  •
   0 +──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──┼──
       J  F  M  A  M  J  J  A  S  O  N  D
          Rainfall at Daggar, a typical year
```

**In words:** "There are two rainy seasons: the late winter and spring rains (February to April, highest in March), and the monsoon (July and August, the wettest months). October and November are the driest."

**Rules:** time always goes **left to right**, in order, with **equal spacing** for equal times. Title, labels, units. And beware **cherry-picking**: showing only part of the time series to tell the story you want.

---

## Part 6: Reading the shape

Once you've drawn a histogram, dot plot or stem-and-leaf, describe its **shape** **[N6]**. Four words do most of the work:

| Shape | What it looks like | Example |
|---|---|---|
| **Symmetric** | the left half is roughly a mirror of the right | heights of adult men; lamb birth weights |
| **Skewed right** (positive skew) | a long **tail** stretching to the **right** (towards big values) | incomes: most people earn a modest amount, a few earn a huge amount |
| **Skewed left** (negative skew) | a long tail to the **left** (towards small values) | marks on an easy test: most are high, a few are very low |
| **Two humps** (bimodal) | two peaks | Daggar's rainfall over the year (spring and monsoon) |

The entry test marks are **skewed left**: most are in the 30s and 40s, with a tail of a few low marks stretching down to 12.

Also look for **outliers** **[N7]**: values far away from all the others. (A mark of 2, when everyone else got 20 to 49. A lamb of 9 kg.) An outlier might be a mistake in the data, or something genuinely unusual. Either way, it needs a second look. (More in Week 5.)

---

## Summary (read twice)

- **Discrete data, few values:** frequency table of each value; **dot plot** or bar chart (with gaps).
- **Continuous data (or many values):** **grouped frequency table**: 4 to 10 classes, no overlaps, no gaps; for continuous data write classes like **3.0 ≤ w < 3.5**.
- **Histogram:** number line along the bottom; bars **touch**; area (and, with equal widths, height) shows frequency.
- **Stem-and-leaf:** stems (tens) down the side, leaves (units) in order; **always a key**. Shows the shape **and** every value. **Back-to-back** for comparing two groups.
- **Line graph:** for a **time series**; time left to right, equally spaced.
- **Shape:** symmetric, skewed right, skewed left, two humps; and look for **outliers**.

## Checklist: tick when done

- [ ] Drew the dot plot of Laila's families.
- [ ] Made the grouped frequency table of the 30 marks, and drew the histogram on squared paper.
- [ ] Can explain why histogram bars touch and bar chart bars don't.
- [ ] Drew the stem-and-leaf plot of the marks, with a key.
- [ ] Drew the rainfall line graph.
- [ ] Can describe a shape with the four words, and say what an outlier is.
- [ ] Did the revision questions.

## Skill tip

**Sort first.** Before drawing any chart of numerical data, write the numbers in order, smallest to largest. It takes a minute, and then everything else is easy: the tally, the stem-and-leaf, the smallest and largest, spotting outliers. And it catches copying mistakes, because you count them as you sort.

## Study tip

**Draw on squared paper.** Charts drawn on plain paper drift: bars get wider, steps get uneven. On squared paper, each square can be one unit, and your charts will be straight and honest without trying. If you don't have squared paper, draw a light grid with a ruler first, then draw the chart over it.

---

## Revision questions

1. The number of goals in 15 football matches: 2, 0, 1, 3, 1, 2, 2, 4, 0, 1, 2, 3, 1, 2, 5. Make a frequency table and draw a dot plot. Describe the shape.
2. The times (minutes) 16 students took to walk to college: 8, 25, 12, 34, 18, 22, 15, 41, 9, 27, 19, 13, 30, 21, 17, 11. (a) Make a grouped frequency table with classes 0 ≤ t < 10, 10 ≤ t < 20, and so on. (b) Draw a histogram. (c) Describe the shape.
3. Draw a stem-and-leaf plot of question 2's times, with a key.
4. Why should a histogram usually have between 4 and 10 classes?
5. Bar chart or histogram? (a) the favourite subjects of 50 students (b) the heights of 50 students (c) the number of brothers of 50 students
6. Describe each shape: (a) the ages of people at a primary school (mostly children, a few teachers) (b) the marks on a very hard test (c) the weights of 200 adult sheep of one breed.
7. Here are the monthly sales of Ghani Lala's shop (suits): Jan 60, Feb 55, Mar 90 (Eid), Apr 40, May 45, Jun 50. Draw a line graph. Which month stands out? Why might that be?

## Homework

1. **Your own stem-and-leaf.** Ask 15 people their age (family, neighbours, friends). Draw a stem-and-leaf plot with a key. What shape is it? Is there an outlier (Bibi? the baby?)
2. **A time series at home.** For one week, write down the temperature at the same time each day (from a phone weather app or the TV), or how many cups of tea are made each day. Draw a line graph. What do you notice?

---

## Connections: how today links to everything else

- **Yesterday:** bar charts for categories. Today, bar charts for discrete numbers, and histograms, where the bars touch.
- **Calculus Week 4:** graphs of functions: a line graph is a graph of a function of time.
- **Calculus Week 13 (later):** the area of a histogram's bars is the start of the **integral**, and in Week 11 of this course, of **probability**.
- **Week 3:** averages: the "centre" of the shapes you drew today.
- **ICT Week 10:** spreadsheets draw histograms and line graphs too.

## End of Statistics, Chapter 7

After the class, Zarak stayed behind.

"Sir," he said. "The entry test. I thought my mark was one of the worst."

Sir Javed looked at the stem-and-leaf plot, still on the board. "Which one was yours?"

Zarak pointed. "Three, three."

"Ah." Sir Javed looked at him. "And now?"

"Now I can see it's in the middle."

"It **was** always in the middle," said Sir Javed. "The data didn't change. Only your picture of it." He picked up the board duster. "That's what charts are for. Not to change the facts. To let you see them." He paused, with the duster in his hand, before rubbing the board clean. "And next year, when they give you a new number, draw the picture **before** you decide how to feel about it."

On the bus home, Zarak sat by the window, and for the first time in months, didn't think about the 33 at all.

---

## A word for you before you sleep

Today you learned to turn a crowd of numbers into a shape you can see in a second: dot plots, histograms, stem-and-leaf plots and line graphs. Statisticians say: **always draw the data first**, before you calculate anything. A picture shows you mistakes, outliers and surprises that no single number can. And sometimes, as Zarak found, it shows you something about yourself.

---

## Notes (hard words explained)

- **[N1] Dot plot:** a number line with a dot above each value for each case.
- **[N2] Class (class interval):** a group of values in a grouped frequency table, like 20–29 or 3.0 ≤ w < 3.5.
- **[N3] Histogram:** a chart of numerical data in classes, with touching bars along a number line.
- **[N4] Stem-and-leaf plot:** a chart that splits each number into a stem (first part) and a leaf (last digit), and lists the leaves in rows.
- **[N5] Time series:** data collected at regular times (each day, month or year).
- **[N6] Shape (of a distribution):** the overall pattern of the data: symmetric, skewed or with two humps.
- **[N7] Outlier:** a value far away from all the others.
- **Monsoon:** the summer rainy season in South Asia, usually July to September.
- **Skewed:** pulled out to one side, with a long tail.
