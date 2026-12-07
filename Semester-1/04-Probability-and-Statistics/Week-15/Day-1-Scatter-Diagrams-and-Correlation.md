# Statistics Week 15, Day 1: Scatter Diagrams and Correlation

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a scientific calculator (with a statistics mode, if it has one)

---

## Yesterday, today, tomorrow

- **Last week:** hypothesis tests. Baba's lambs are heavier than forty years ago, by about half a kilo. But a test can't say **why**.
- **Today:** two measurements on the **same** thing: hours of study and marks; feed and lamb weight. How to draw them (a **scatter diagram**), how to measure how closely they go together (the **correlation coefficient r**), and the most important warning in statistics: **correlation is not causation**.
- **Tomorrow:** the **regression line**: using one measurement to predict the other.

## Our story: Two things together (Statistics, Chapter 71)

On Monday, Zarak told Sir Javed about Baba's question. *Why are the lambs bigger?*

Sir Javed was pleased. "That's the right question. The test was the 'what'. Now the 'why'." He wrote on the board:

**Two things that go together.**

"Shahzeb said 'they eat more'," said Zarak. "In Week 2. Nobody listened."

"Then this week, we listen to Shahzeb." Sir Javed smiled. "If Shahzeb is right, then in years when the ewes ate more, the lambs should be heavier. Two measurements, for the same year: how much feed, and how heavy the lambs. Do they go up and down together?"

"Baba's books have the feed," said Zarak slowly. "At the back of each book. His winter accounts. How many sacks he bought, and what he paid."

"Then you have your data." Sir Javed turned back to the board. "But first, something smaller. Something everyone in this room has." He looked round the class. "How many hours did you study in the week before the midterm? Be honest."

There was some laughing. Imran said, "Two," and looked at the floor. Sana said, "Eight." Zarak said, "Six." Asad, Bilal and Nadia said four, three and seven.

Sir Javed wrote each one on the board, next to the person's midterm mark from Week 8: Imran 38, Sana 49, Zarak 45, Asad 40, Bilal 36, Nadia 44.

Then he drew two lines at right angles, like a cross with only two arms, and marked one "hours" and the other "marks", and put a dot for each person.

The six dots went up from left to right, like a flight of stairs. Not perfectly. Bilal's dot was a little low; Nadia's a little low too. But up.

"More hours, more marks," said Sana.

"More hours, more marks, **on average**," said Sir Javed. "Now: how strongly? And does studying **cause** the marks?" He looked at Imran. "Or do people who are already good at statistics enjoy studying more?"

Imran looked up from the floor. "That's me," he said. "The second one. Backwards."

> **Big question for you:** "Students who study more get higher marks." Does studying **cause** higher marks? Or could something else cause both: being interested, having a quiet place to work, a parent who helps? How could you find out which? Think of two other things that go together in your life, and ask the same question about them.

---

## Today's goals

By the end of today you can:

1. Draw a **scatter diagram**, with the **explanatory variable** x across and the **response variable** y up.
2. Describe a scatter diagram: **direction**, **strength**, **form**, and **outliers**.
3. Calculate the **correlation coefficient r**, and say what it means.
4. Explain why **correlation is not causation**, with a **lurking variable**.
5. Know when r can mislead: curves and outliers.

---

## Part 1: Scatter diagrams

So far, every data set has had **one** measurement on each thing: a lamb's weight, an egg's weight, a bus wait. Today, **two** measurements on each thing: **pairs**.

| Student | Hours studied (x) | Midterm mark (y) |
|---|---|---|
| Imran | 2 | 38 |
| Bilal | 3 | 36 |
| Asad | 4 | 40 |
| Zarak | 6 | 45 |
| Nadia | 7 | 44 |
| Sana | 8 | 49 |

- The **explanatory variable**[N1] x is the one we think might **explain** or **predict** the other. It goes **across**.
- The **response variable** y is the one we think **responds**. It goes **up**.

A **scatter diagram** has one dot for each pair:

```
  mark
   50 ┤                                ● Sana
      │
   45 ┤                    ● Zarak
      │                          ● Nadia
   40 ┤            ● Asad
      │  ● Imran
   35 ┤      ● Bilal
      └──┬───┬───┬───┬───┬───┬───┬───
         2   3   4   5   6   7   8   hours
```

(Draw it on squared paper, with both axes labelled and a title. Week 2: the frame!)

### Describing a scatter diagram

Use four words, like SOCS in Week 5:

- **Direction:** **positive** (up from left to right: as x goes up, y tends to go up), **negative** (down: as x goes up, y tends to go down), or **none**.
- **Strength:** **strong** (the dots are close to a line), **weak** (a loose cloud), or **none**.
- **Form:** **linear** (a straight-line pattern) or **curved**.
- **Outliers:** any dot far from the pattern.

The study data: **positive, strong, linear, no outliers.**

```
  Strong positive     Weak negative       No correlation      Curved
      .  ●               ●                  ●    ●   ●             ● ●
     ●●                ●   ●  ●            ●  ●    ●           ●       ●
   ●●                    ●   ●   ●           ●  ●   ●        ●           ●
  ●                        ●   ●  ●         ●   ●    ●      ●             ●
```

> 💭 **Pause and think:** For each pair, would you expect positive, negative or no correlation? (a) A ewe's age and how many teeth she has left. (b) The temperature in Daggar and the number of cups of tea Ustad Gul sells. (c) A lamb's birth month and its weight. (d) Your height and your marks in Statistics.

---

## Part 2: The correlation coefficient r

"Strong" and "weak" are words. The **correlation coefficient r**[N2] is a number. It measures how close the dots are to a **straight line**.

> - r is always between **−1 and +1**.
> - **r = +1:** all the dots exactly on a line going **up**.
> - **r = −1:** all the dots exactly on a line going **down**.
> - **r = 0:** no straight-line pattern at all.
> - Rough guide: |r| above 0.8 is **strong**, 0.5 to 0.8 is **moderate**, below 0.5 is **weak**.

```
  r = +1        r ≈ +0.9      r ≈ 0          r ≈ −0.6       r = −1
       ●            ●  ●      ●   ●  ●      ●              ●
      ●          ● ●           ●  ●          ●  ●            ●
     ●         ●●            ●   ● ●        ●   ●  ●           ●
    ●         ●               ●  ●   ●          ●   ●            ●
```

r has **no units**. It doesn't change if you measure in grams instead of kilograms, or swap x and y.

---

## Part 3: Calculating r

First, three sums, called S-values ("S" for **sum of squares**):

> ```
> Sxx = Σx² − (Σx)² ÷ n
> Syy = Σy² − (Σy)² ÷ n
> Sxy = Σxy − (Σx)(Σy) ÷ n
> ```
> Then:
> ```
>              Sxy
>   r  =  ──────────────
>          √(Sxx × Syy)
> ```

(Sxx is the same sum you used for the variance in Week 4: the variance is Sxx ÷ n.)

### Worked example 1: hours and marks

Make a table with columns x, y, x², y², xy:

| | x | y | x² | y² | xy |
|---|---|---|---|---|---|
| Imran | 2 | 38 | 4 | 1444 | 76 |
| Bilal | 3 | 36 | 9 | 1296 | 108 |
| Asad | 4 | 40 | 16 | 1600 | 160 |
| Zarak | 6 | 45 | 36 | 2025 | 270 |
| Nadia | 7 | 44 | 49 | 1936 | 308 |
| Sana | 8 | 49 | 64 | 2401 | 392 |
| **Σ** | **30** | **252** | **178** | **10702** | **1314** |

```
Sxx = 178 − 30² ÷ 6 = 178 − 150 = 28
Syy = 10702 − 252² ÷ 6 = 10702 − 10584 = 118
Sxy = 1314 − 30 × 252 ÷ 6 = 1314 − 1260 = 54

r = 54 ÷ √(28 × 118) = 54 ÷ √3304 = 54 ÷ 57.48 = 0.939
```

**In words:** "There is a **strong positive** correlation (r = 0.94) between hours studied and midterm marks: students who studied more tended to get higher marks."

**On the calculator.** Most scientific calculators have a statistics mode (often MODE → STAT → A+BX). You type in the x's and y's, and it gives r. Use it to **check** your working, but learn the table first: in an exam, the working gets the marks.

> 💭 **Pause and think:** If Sir Javed added his own dot (he studied statistics for 30 years, and would get 50 out of 50), would r go up or down? Would it still make sense to include him?

---

## Part 4: Correlation is not causation

This is the most important sentence today:

> **A strong correlation does not prove that x causes y.**

There are three other possibilities:

1. **y causes x** (backwards). Imran's idea: students who are good at statistics enjoy it, so they study more. The marks (ability) cause the hours.
2. **A lurking variable**[N3] causes both. Something else, not in the data, makes x and y go up together.
3. **Chance.** With few points, a pattern can appear by luck.

### Worked example 2: tea and coughs

Over a year, Ustad Gul writes down the number of cups of tea he sells each week, and Dr Nasreen writes down the number of people who come to her with coughs. The correlation is **r = 0.85**.

Does tea cause coughs? No. In **winter**, people drink more tea, **and** more people catch colds. The **cold weather** is a lurking variable: it causes both.

```
               cold weather
              ↙            ↘
     more tea               more coughs
          ↖ - - - - - - - ↗
           (correlated, but neither causes the other)
```

### How do you show causation?

With an **experiment**: change x **on purpose**, for a group chosen **at random**, and keep everything else the same. Like Zarak's plan for Sheep Strength (Week 14): random groups of ewes, one with the powder, one without. Random groups make lurking variables equal in both groups, so the only difference is x.

With data that was just **observed** (not an experiment), you can say "x and y are associated", but be careful with "x causes y".

---

## Part 5: When r misleads

r only measures **straight-line** patterns, and it's easily pulled by **outliers**. Always draw the scatter diagram first.

- **Curves.** A ewe's milk rises for the first weeks after lambing, then falls. Plot milk against weeks: a hill. r might be close to 0, but there's a very strong pattern. It's just not a line.
- **Outliers.** One unusual point can make a weak correlation look strong, or a strong one look weak. (Like the landlord's income in Week 3, pulling the mean.)

```
  A strong curve, r ≈ 0              One outlier makes r look strong
          ● ● ●                                                ●
       ●         ●
     ●             ●                 ●  ●
    ●               ●                ● ●  ●
                                      ●  ●
```

---

## Summary (read twice)

- **Scatter diagram:** pairs (x, y); x (explanatory) across, y (response) up.
- Describe: **direction** (positive / negative), **strength** (strong / weak), **form** (linear / curved), **outliers**.
- **Sxx = Σx² − (Σx)²/n; Syy = Σy² − (Σy)²/n; Sxy = Σxy − ΣxΣy/n.**
- **r = Sxy ÷ √(Sxx Syy)**, between −1 and +1; no units.
- |r| > 0.8 strong; 0.5 to 0.8 moderate; < 0.5 weak.
- **Correlation is not causation:** backwards, a **lurking variable**, or chance. Causation needs a **randomised experiment**.
- r only measures **straight lines**, and outliers pull it. **Draw first.**
- Hours and marks: r = 0.94, strong positive.

## Checklist: tick when done

- [ ] Drew the scatter diagram of hours and marks, with a title, labels and units.
- [ ] Described it with direction, strength, form and outliers.
- [ ] Calculated Sxx, Syy, Sxy and r = 0.939 with a table.
- [ ] Checked r with my calculator's statistics mode (if it has one).
- [ ] Can explain correlation is not causation, with tea and coughs.
- [ ] Did the revision questions.

## Skill tip

**Table first, formula second.** For r (and tomorrow's regression line), always make the five-column table: x, y, x², y², xy, with a Σ row at the bottom. Then write the three S-values, each on its own line. Most mistakes in correlation come from adding up a column wrongly, and the table makes it easy to check: add each column twice, once from the top and once from the bottom.

## Study tip

**Look for lurking variables everywhere.** For a week, every time you hear "people who do X are more likely to Y" (on the news, from a relative, in an advert), ask: what else could cause both? "People who eat breakfast do better at school": maybe families with time for breakfast also have time to help with homework. Write three examples in your notebook. It's the most useful habit statistics can give you.

---

## Revision questions

1. Draw a scatter diagram for these 5 ewes: age (years) x = 2, 3, 5, 6, 8; milk (litres a day) y = 1.8, 1.6, 1.4, 1.1, 0.9. Describe it in four words.
2. For question 1, calculate Sxx, Syy, Sxy and r. (Σx = 24, Σy = 6.8, Σx² = 138, Σy² = 9.78, Σxy = 29.2.)
3. Match each r with a description: r = 0.95, r = −0.3, r = 0.02, r = −0.9. (a) Strong negative. (b) No linear correlation. (c) Weak negative. (d) Strong positive.
4. In a study of Daggar families, the number of books in the house and the children's exam marks have r = 0.7. A newspaper says: "Buy more books to make your children cleverer!" What's wrong? Suggest a lurking variable.
5. Explain why r could be close to 0 for a ewe's milk against weeks since lambing, even though milk depends strongly on weeks.
6. For 8 villages, the number of mosques and the number of shops have r = 0.92. Does building a mosque bring shops? What's a likely lurking variable?
7. Sxx = 40, Syy = 90, Sxy = −54. Find r, and describe the correlation.

## Homework

**Pairs at home.** Collect 8 to 10 pairs of measurements about people you know: height and shoe size, age and bedtime, or hours of sleep and how tired they feel (1 to 10). Draw a scatter diagram. Describe it in four words. Calculate r (use your calculator's statistics mode to check). Is there a lurking variable?

---

## Connections: how today links to everything else

- **Week 2:** charts and the frame. A scatter diagram is a new chart.
- **Week 4:** Sxx is the sum you used for the SD.
- **Week 5:** describing shape (SOCS). Today: direction, strength, form, outliers.
- **Week 8:** the midterm marks, now paired with hours.
- **Week 14:** a randomised experiment (Sheep Strength) is how you show causation.
- **Tomorrow:** the regression line.
- **Computer science:** recommendation systems ("people who bought this also bought...") are built on correlations. And machine learning models often find correlations that aren't causes, which is a real danger when they're used to make decisions about people.

## End of Statistics, Chapter 71

That night, Zarak and Baba took the eleven books out of the tin trunk once more.

At the back of each book, Baba's winter accounts: a page for each winter, with drawings for the things he'd bought, because for most of his life he'd written numbers better than words. A sack, with a number beside it. A bottle (the vet's medicine). A sheep's head with horns (a ram).

"You didn't buy any feed at the start," said Zarak, looking at the oldest book. No sacks.

"My father never bought feed," said Baba. "Hay from the high field, and whatever the snow left. That was all." He turned the pages of the next book. "Here. The first sack." He tapped a drawing. "Your Bibi's idea. The year Laila was born... no." He counted on his fingers. "Before. Long before. Before any of you."

They went through all eleven books. From the first spring in each book, Zarak wrote two numbers: the kilos of winter feed per ewe (the sacks, times 50, divided by the number of ewes), and the mean weight of that spring's lambs.

Eleven pairs. Eleven dots.

He drew them on squared paper by the light of the stove, while Baba watched.

The dots went up from left to right. Not perfectly. One dot, from 1998, sat a little low. "The dry year," said Baba, looking at it. "No rain in spring. The grass was brown by May."

But up. Clearly up.

"Shahzeb was right," said Zarak.

"Shahzeb is usually right," said Baba, "about eating."

But Zarak was looking at the other drawings in the accounts. The sheep's head with horns, in 2009. The vet's bottle, every year from 2005. Those years went up, too, along with everything else.

He remembered the tea and the coughs.

"It goes together," he said slowly. "But I don't know yet if it's the feed. Or the ram. Or the medicine. Or all of them."

"Tomorrow," said Baba, and put the books away.

---

## A word for you before you sleep

Today you learned to look at two measurements together: the scatter diagram, the four words to describe it, and the correlation coefficient r. And you learned the warning that every statistician carries: correlation is not causation. A lurking variable can make two things go together without either causing the other. Tomorrow, the regression line: a way to predict one thing from the other.

---

## Notes (hard words explained)

- **[N1] Explanatory variable:** the variable that might explain or predict changes in the other. Also called the **independent** variable. The **response** variable is also called the **dependent** variable.
- **[N2] Correlation coefficient:** "co-relation": how two things are related. Its full name is the **Pearson product-moment correlation coefficient**, after Karl Pearson (1857–1936), an English statistician.
- **[N3] Lurking variable:** a hidden variable, not in your data, that affects both x and y. "Lurking" means waiting, hidden, out of sight. Also called a **confounding** variable.
