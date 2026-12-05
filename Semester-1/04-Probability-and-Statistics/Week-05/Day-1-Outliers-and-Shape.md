# Statistics Week 5, Day 1: Outliers and Shape

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Statistics notebook, squared paper, a pencil, a ruler, a calculator

---

## Yesterday, today, tomorrow

- **Last week:** spread: the range, the quartiles, the IQR, box plots, and the standard deviation.
- **Today:** **outliers**. A proper rule for deciding when a value is "too far away" (the **1.5 × IQR rule**), box plots that show outliers, what to **do** with an outlier, and how to describe the **shape** of data in numbers and words.
- **Tomorrow:** **z-scores** and **percentiles**: how unusual is one value, compared with its group?

## Our story: The house with forty-one people (Statistics, Chapter 21)

On Monday, Sir Javed told them about his worst day as a census worker.

"Kohistan, 1998," he said. "A village high up a valley, two days' walk from the road. I went from house to house with my clipboard. Five people. Seven people. Six. Eight. Normal houses." He paused. "Then I knocked on a door, and the man said: 'Forty-one.'"

The class laughed.

"I laughed too," said Sir Javed. "I thought he was joking. Or that he didn't understand the question. Or that I'd heard wrong: perhaps he said 'four' and 'one' something. In my notebook, forty-one looked like a mistake. Every other house was between four and twelve. My supervisor would see 41 and think **I'd** made the mistake."

"So what did you do, Sir?" said Sana.

"What do you think I wanted to do?"

"Cross it out," said Imran. "Write seven."

"Exactly. I wanted to cross it out. It would have made my numbers look neat." Sir Javed put down his marker. "Instead, I asked to come in. And I counted. The old man, his four sons, their wives, their children, two widowed sisters, an uncle, three orphaned cousins. Forty-one people. One roof. Every one of them real."

The class was quiet.

"An unusual number is not a wrong number," said Sir Javed. "Sometimes it's a mistake. A smudge. A slip of the pen. Then you fix it. But sometimes it's the most important number in your notebook. If I'd crossed out 41, that village would have been planned for **thirty-four fewer people**. Fewer school places. Less flour in the winter." He picked up the marker again. "So today: how to **find** the unusual numbers. And then, much harder: what to **do** with them."

> **Big question for you:** Sir Javed wanted to cross out 41 because it didn't fit, and made his numbers look messy. Have you ever been tempted to ignore something because it didn't fit what you expected? A result, a person, a feeling? When is it right to say "that's a mistake" and when is it right to say "that's the most interesting thing here"?

---

## Today's goals

1. Use the **1.5 × IQR rule** to find the **fences**, and decide which values are **outliers**.
2. Draw a **box plot with outliers** shown as separate points.
3. Decide what to **do** with an outlier: check it, fix it, keep it, or report both ways.
4. Describe the **shape** of data in words, using the box plot, the mean and median, and the picture.
5. Write a full **description** of a data set: shape, centre, spread and outliers.

---

## Part 1: The 1.5 × IQR rule

Last week, we said a value is an outlier if it's "far away from the rest". But how far is far? We need a **rule**, so that two people looking at the same data agree.

The most common rule uses the IQR. We build two **fences** **[N1]**:

**lower fence = Q1 − 1.5 × IQR**
**upper fence = Q3 + 1.5 × IQR**

Any value **below** the lower fence or **above** the upper fence is an **outlier** **[N2]**.

Why 1.5? It's a choice, made by a statistician called John Tukey in the 1970s. It works well in practice: for ordinary data, it marks very few values as outliers, but it catches the ones that really stand apart. It's not a law of nature. It's a sensible agreement.

### Worked example 1: Sir Javed's village

The sizes of 15 households in the Kohistan village:

```
Sorted: 4 5 5 6 6 7 7 | 7 | 8 8 9 10 11 12 41      (n = 15, odd)
Q1 = 4th of the lower 7 = 6
Median = 8th = 7
Q3 = 4th of the upper 7 = 10
IQR = 10 − 6 = 4
1.5 × IQR = 6
Lower fence = 6 − 6 = 0
Upper fence = 10 + 6 = 16
```

Any household with fewer than 0 people (impossible) or **more than 16** people is an outlier. **41 is an outlier.** Everything else (4 to 12) is inside the fences.

**In words:** "Using the 1.5 × IQR rule, the household of 41 is an outlier: it's far above the upper fence of 16."

### Worked example 2: the tea stall, the kiln and the rain

| Data | Q1 | Q3 | IQR | Fences | Outliers |
|---|---|---|---|---|---|
| Tea stall + landlord | 30 | 40 | 10 | 15 and 55 | **900** |
| Brick kiln wages (Week 3, D17) | 20 | 25.5 | 5.5 | 11.75 and 33.75 | **165** |
| Entry-test marks | 29 | 42 | 13 | 9.5 and 61.5 | **none** (12 is inside) |
| Daggar's rain (by month) | 32.5 | 97.5 | 65 | −65 and 195 | **none** |

Look at the last two rows. The entry-test mark of 12 **looked** far away from the others, but it's inside the fence: it's just the bottom of a long tail. And Daggar's monsoon months (145 and 135 mm) are **not** outliers: they're part of the normal shape of the year. Every year has a monsoon. An outlier would be, say, 400 mm in one month: a flood year.

> 💭 **Pause and think:** Why is it good that the fences use the IQR, and not the SD? (Hint: what does the landlord do to the SD? If the fences used the SD, could a huge outlier hide itself, by making the fences very wide?)

---

## Part 2: Box plots with outliers

Last week's box plots had whiskers all the way to the min and max. When there's an outlier, that makes a very long whisker that hides the shape of the rest. So we draw a **modified box plot** **[N3]**:

1. Box from Q1 to Q3, with the median line, as before.
2. Whiskers go out only to the **most extreme values that are still inside the fences**.
3. Each **outlier** is drawn as a separate point: a dot, a star (\*) or a small cross.

### Worked example 3: the village, with the outlier shown

The most extreme values inside the fences are 4 (bottom) and 12 (top).

```
Household sizes in a Kohistan village (15 households)

    |-[|  ]-|                            *
+---+---+---+---+---+---+---+---+---+---+---+
0   4   8   12  16  20  24  28  32  36  40  44
               Number of people
```

(Whiskers to 4 and 12. The box from 6 to 10, median 7. The star at 41.)

Now you can see two things at once: the **shape** of the normal households (a small box, slightly skewed right), and the **one** house that stands apart. With an ordinary box plot, the right whisker would stretch all the way to 41, and you'd think there were houses of every size from 12 to 41.

From now on, when a data set has outliers, draw a modified box plot.

---

## Part 3: What to do with an outlier

Finding an outlier is the easy part. Deciding what to do is the hard part. Here's the order to think in.

### Step 1: Check it

Go back to the source. The notebook, the flock book, the form. Ask: **is it a mistake?**

- A typing slip (34 instead of 3.4).
- A smudge (8.4 instead of 3.4).
- The wrong units (grams instead of kilograms).
- An impossible value (a lamb of 34 kg, a person aged 250).

### Step 2: If it's a mistake, fix it (or remove it)

If you can find the right value, **fix** it. If you can't, **remove** it, and **say** that you did, and why. Never quietly delete a value.

### Step 3: If it's real, keep it

If the value is **real** (the house really has 41 people; the landlord really earns 900 thousand), then it's **part of the data**. Don't remove it just because it's inconvenient. Instead:

- Use **resistant** measures (median and IQR) so it doesn't distort your summary.
- **Mention** it separately: "Household sizes ranged from 4 to 12, except for one household of 41."
- Ask **why** it's different. Often the outlier is the most interesting thing in the data.

### Step 4: If you're not sure, report both ways

"The mean household size is 9.7, or 7.5 without the household of 41." Then the reader can decide.

### Worked example 4: the village, both ways

```
With 41:     n = 15, mean = 146 ÷ 15 ≈ 9.7, median = 7, SD ≈ 8.6
Without 41:  n = 14, mean = 105 ÷ 14 = 7.5, median = 7, SD ≈ 2.3
```

One household changed the mean by more than 2 people and nearly **quadrupled** the SD. The median didn't move.

**In words:** "Most households in the village have between 4 and 12 people (median 7). One household of 41, an extended family under one roof, is an outlier; it's real, and it matters for planning."

> 💭 **Pause and think:** A teacher marks 30 tests. One student scores 0 because they were ill and left after five minutes. Is that an outlier? Is it a mistake? Should it be included in the class average? There's no single right answer: what would **you** do, and how would you report it?

---

## Part 4: Describing shape

In Week 2, you met four shapes: **symmetric**, **skewed right**, **skewed left** and **two humps** (bimodal). Now you have three ways to see them.

| Shape | The picture (histogram, dot plot) | The box plot | Mean and median |
|---|---|---|---|
| **Symmetric** | the two sides are mirror images | median in the middle of the box; whiskers about equal | mean ≈ median |
| **Skewed right** | a long tail to the right | right whisker longer; median nearer the left of the box | mean > median |
| **Skewed left** | a long tail to the left | left whisker longer; median nearer the right of the box | mean < median |
| **Bimodal** | two humps | ⚠️ the box plot **can't show it** | anything |

⚠️ **The box plot's blind spot.** A box plot only shows five numbers. It can't show **two humps**. Last week's "two flocks in one" (ewes and rams) would look like one ordinary box. That's why you should always draw a **histogram or dot plot** too, at least once, before you trust a box plot.

### Worked example 5: three shapes

| Data | Mean | Median | Box plot | Shape |
|---|---|---|---|---|
| Entry-test marks | 34.7 | 35.5 | left whisker 17, right whisker 7 | **skewed left** |
| Daggar's rain | 66.25 | 55 | left 17.5, right 47.5 | **skewed right** |
| This spring's lambs | 3.91 | 3.95 | left 0.65, right 0.55 | roughly **symmetric** |

---

## Part 5: The full description: SOCS

When you're asked to **describe** a data set, a good answer has four parts. Remember them as **SOCS** **[N4]**:

- **S**hape: symmetric, skewed right or left, bimodal?
- **O**utliers: are there any? (Use the 1.5 × IQR rule.) Real or mistakes?
- **C**entre: the median (if skewed or outliers) or the mean (if symmetric).
- **S**pread: the IQR (with the median) or the SD (with the mean).

And always **in context**: with units, and about the real things (lambs, people, millimetres of rain).

### Worked example 6: SOCS for Daggar's rain

"The monthly rainfall in Daggar is **skewed right**, with two very wet monsoon months (July 145 mm, August 135 mm) and many dry months. By the 1.5 × IQR rule there are **no outliers**: the monsoon is part of the normal pattern. The **median** month has **55 mm** of rain, and the middle half of months have between 32.5 and 97.5 mm (**IQR 65 mm**)."

### Worked example 7: SOCS for this spring's lambs

"The birth weights of this spring's 20 lambs are **roughly symmetric**. There are **no outliers** (the fences are 2.5 and 5.3 kg, and all weights are between 2.9 and 4.8 kg). The **mean** weight is **3.91 kg**, with a **standard deviation of 0.48 kg**."

---

## Summary (read twice)

- **Fences:** lower = Q1 − 1.5 × IQR; upper = Q3 + 1.5 × IQR. Outside the fences = **outlier**.
- **Modified box plot:** whiskers to the most extreme values **inside** the fences; outliers drawn as separate points.
- **What to do:** **check** it; if it's a mistake, **fix** it (or remove it and say so); if it's real, **keep** it, use resistant measures, mention it, ask why; if unsure, report **both ways**.
- **Never** quietly delete a value because it's inconvenient.
- **Shape** from the picture, the box plot, and mean vs median. Box plots **can't show two humps**.
- **SOCS:** Shape, Outliers, Centre, Spread. In context, with units.

## Checklist: tick when done

- [ ] Found the fences and the outlier for Sir Javed's village.
- [ ] Checked the fences for the tea stall, kiln, entry test and rain, and saw that the monsoon isn't an outlier.
- [ ] Drew the modified box plot of the village on squared paper.
- [ ] Can say the four steps for what to do with an outlier.
- [ ] Wrote a SOCS description of one data set.
- [ ] Did the revision questions.

## Skill tip

**Write the fences down.** Every time you find quartiles, take ten more seconds and write the two fences under them: "fences: 0 and 16". Then scan the data for anything outside. It becomes a habit, and you'll never miss an outlier (or wrongly call a value an outlier just because it "looks" big).

## Study tip

**Collect outliers.** For a week, notice the outliers in your own life: the day the bus took two hours, the one shop with a strange price, the cousin who's two metres tall. For each one, ask: mistake, or real? If real, why? You'll find that outliers are usually the start of the best stories.

---

## Revision questions

1. Find the quartiles, the IQR and the fences for: 12, 15, 16, 18, 19, 20, 21, 23, 45. Are there any outliers?
2. The number of eggs collected each day for 10 days: 22, 24, 25, 25, 26, 27, 28, 28, 30, 3. Find the outliers using the 1.5 × IQR rule. Suggest two possible reasons for the outlier, one a mistake and one real.
3. Draw a modified box plot for question 1.
4. A data set has Q1 = 40 and Q3 = 60. Which of these values are outliers: 5, 15, 75, 95, 105?
5. For each, say whether you'd fix, remove, or keep the outlier, and why: (a) a lamb's weight recorded as 38 kg; (b) a student who scored 100% when the rest scored 40–70%; (c) a temperature of 85 °C recorded in Buner in June.
6. Why can't a box plot show that data has two humps? What should you draw instead?
7. Write a SOCS description of this spring's ewes (2.9, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.3: mean 3.60, SD 0.38, Q1 3.3, Q3 3.9).

## Homework

1. **Find an outlier.** In your own data from the last few weeks (heights, journey times, siblings), use the 1.5 × IQR rule to look for outliers. If there are none, add one, and see where the fences put it.
2. **SOCS.** Write a full SOCS description (four sentences) of the entry-test marks, using the numbers from this week and last.

---

## Connections: how today links to everything else

- **Week 4:** quartiles and the IQR: today they build the fences.
- **Week 3:** the median is resistant to outliers; now you can **find** the outliers it resists.
- **Tomorrow:** z-scores: another way to spot unusual values, using the mean and SD.
- **Week 15:** regression: one outlier can pull a whole line off course.
- **Data science (later):** "data cleaning", finding and checking outliers, is often most of the work in a real project.

## End of Statistics, Chapter 21

That evening, Zarak looked through the flock books for outliers.

The old book: fences at 2.075 and 4.675 kg. Every lamb inside. The new book: fences at 2.5 and 5.3. Every lamb inside, even Little One at 2.9, even Kala at 4.6.

"No outliers," he told Baba. "Not one lamb in either book is unusual enough to be an outlier."

Baba looked mildly offended. "Kala is not unusual?"

"Not by the rule. He's big, but he's inside the fences."

"Hmph." Baba was quiet for a moment. "Forty years ago," he said, "there was a black ram. Born in February. The biggest lamb I ever saw. Bigger than Kala." He jabbed a finger at the old book. "Find him."

Zarak found him: lamb 4. Black, male, born in February. **4.0 kg**.

"Baba," he said gently, "Kala is 4.6. Your black ram was 4.0."

Baba looked at the number for a long time. Then he shook his head slowly, stubbornly. "He was the biggest," he said. "I remember. Everyone came to see him."

Zarak opened his mouth to say "Bibi was right: you remember the big ones bigger", and then shut it again. Because something was nagging at him. 4.0 kg, forty years ago, when the **average** lamb was 3.35. And 4.6 kg now, when the average is 3.91.

Maybe the question wasn't "which lamb was heavier?" Maybe it was "which lamb was more unusual, **for its time**?"

He didn't know how to answer that yet.

Tomorrow, he would.

---

## A word for you before you sleep

Today you learnt a rule for outliers (the 1.5 × IQR fences), how to show them on a box plot, and, most importantly, what to do with them: check, fix if wrong, keep if real, and never quietly delete. You learnt to describe any data set with SOCS. And you left Baba and Zarak with a puzzle: two big lambs, forty years apart. Which was really the bigger surprise? Tomorrow, z-scores will tell you.

---

## Notes (hard words explained)

- **[N1] Fences:** the two cut-off values Q1 − 1.5 × IQR and Q3 + 1.5 × IQR. Values outside them are outliers.
- **[N2] Outlier:** a value that is very far from the rest of the data. By our rule: outside the fences.
- **[N3] Modified box plot:** a box plot whose whiskers stop at the last values inside the fences, with outliers drawn as separate points.
- **[N4] SOCS:** Shape, Outliers, Centre, Spread: the four things to describe about a data set.
- **Census:** an official count of all the people in a country, with facts about them.
- **Extended family:** a family with grandparents, aunts, uncles and cousins living together.
- **Supervisor:** the person in charge of checking your work.
