# Statistics Week 15, Day 2: The Regression Line

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a scientific calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** scatter diagrams, the correlation coefficient r, and the warning: correlation is not causation.
- **Today:** the **regression line** ŷ = a + bx: the best straight line through the dots. How to find it, what its **slope** and **intercept** mean, how to **predict**, and when not to (**extrapolation**). **Residuals**, and **r²**.
- **Tomorrow:** the data lab: eleven books, feed and lambs, and Baba's "why?".

## Our story: Seventy-one out of fifty (Statistics, Chapter 72)

On Tuesday, Imran came into class early, which had never happened before, with a page of working.

"I've done it," he said. "The line. Hours and marks." He put the page on Zarak's desk. "Sir Javed showed us how yesterday, at the end, and I did it last night. Mark equals thirty-two point four, plus one point nine three times hours."

Zarak checked it. It was right.

"So," said Imran, "the final test is in two weeks. If I study **twenty** hours..." He pointed at the line. "Thirty-two point four plus one point nine three times twenty. Seventy-one." He sat back, delighted. "I'll get seventy-one."

"Out of fifty," said Sana, from behind him.

Imran looked at his page again. "Ah."

When Sir Javed came in, Imran showed him, and Sir Javed laughed so much that he had to sit down.

"Imran," he said, wiping his eyes, "you've just made the most famous mistake in all of regression. Your line knows about students who studied from two to eight hours. That's all it's seen. Ask it about two to eight hours, and it gives sensible answers. Ask it about twenty, and it just keeps going up, for ever, past fifty, past a hundred, because a straight line doesn't know there's a top." He stood up. "It's called **extrapolation**. Going outside your data. The line only knows what it's seen."

"So twenty hours is no good?"

"Twenty hours is very good," said Sir Javed. "But not seventy-one out of fifty good." He picked up the chalk. "Let's do it properly. And then, Imran, you can tell me how many hours **you** will study, inside the data."

> **Big question for you:** A line that's right inside the data can be badly wrong outside it. Think of something that grew steadily for a while, then stopped: a child's height, a plant, a town, the price of something. If you had only measured the early part, what would you have predicted? Why is it so tempting to believe a trend will go on for ever?

---

## Today's goals

By the end of today you can:

1. Find the **regression line of y on x**, ŷ = a + bx, using b = Sxy ÷ Sxx and a = ȳ − b x̄.
2. Explain what the **slope b** and the **intercept a** mean, in context.
3. **Predict** y from x, and know the difference between **interpolation** (safe-ish) and **extrapolation** (dangerous).
4. Find and explain **residuals**.
5. Use **r²** to say how much of the variation in y the line explains.

---

## Part 1: The best line

Through any scatter diagram, you could draw many straight lines by eye. Which is **best**?

For each dot, the **residual**[N1] is how far the dot is **above or below** the line (up and down, not sideways):

```
  residual = actual y − predicted y = y − ŷ

     y │          ● ← actual
       │          ┆  residual (+)
       │       ───●─── line (ŷ)
       │  ●───    
       │  ┆ residual (−)
       └──────────────── x
```

The **least squares regression line**[N2] is the line that makes the **sum of the squared residuals** as small as possible. (Squared, so that positives and negatives don't cancel. The same idea as the SD in Week 4.)

You don't need to find it by trying lines. There's a formula:

> **Regression line of y on x:** ŷ = a + bx, where
> ```
>         Sxy
>   b  =  ────          a  =  ȳ  −  b x̄
>         Sxx
> ```
> ŷ ("y hat") means the **predicted** y.

The line always passes through the point (x̄, ȳ): the middle of the data.

---

## Part 2: Hours and marks

From yesterday: n = 6, Σx = 30, Σy = 252, Sxx = 28, Sxy = 54.

```
x̄ = 30 ÷ 6 = 5          ȳ = 252 ÷ 6 = 42

b = Sxy ÷ Sxx = 54 ÷ 28 = 1.929
a = ȳ − b x̄ = 42 − 1.929 × 5 = 42 − 9.643 = 32.36

ŷ = 32.4 + 1.93x
```

**To draw it:** pick two x values inside the data, say x = 2 and x = 8. ŷ = 32.4 + 1.93 × 2 = 36.2, and ŷ = 32.4 + 1.93 × 8 = 47.8. Plot (2, 36.2) and (8, 47.8), and join them with a ruler. Check that it passes through (5, 42).

### What do a and b mean?

- **Slope b = 1.93:** "For each **extra hour** of study, the mark goes up by about **1.9 marks**, on average." The slope is always "y-units per one x-unit".
- **Intercept a = 32.4:** "A student who studied **0 hours** would be predicted to get about 32 marks." But careful: nobody in the data studied 0 hours (the smallest was 2), so this is a small extrapolation. Often the intercept has no sensible meaning on its own: it's just where the line starts.

> 💭 **Pause and think:** The slope 1.93 is positive, and r was positive (0.94). Can the slope ever be negative when r is positive? (Hint: b = Sxy ÷ Sxx and r = Sxy ÷ √(Sxx Syy). Which parts are always positive?)

---

## Part 3: Predicting, and its limits

To **predict**, put x into the line.

### Worked example 1: five hours

```
ŷ = 32.36 + 1.929 × 5 = 42.0
```
"A student who studies 5 hours would be predicted to get about 42 marks."

5 is **inside** the data (from 2 to 8). That's **interpolation**[N3]: fairly safe, if r is strong.

### Worked example 2: Imran's twenty hours

```
ŷ = 32.36 + 1.929 × 20 = 70.9      ← out of 50!
```

20 is far **outside** the data. That's **extrapolation**: dangerous. The pattern might not continue (and here it **can't**: the test has a top of 50). Marks probably level off as they get close to 50, like a curve, not a line.

> **Interpolation:** predicting inside the range of the x data. Usually reasonable, if the correlation is strong.
> **Extrapolation:** predicting outside it. Unreliable. Say so, every time.

### Predict y from x, not x from y

The regression line of **y on x** is for predicting **y** when you know **x**. Don't turn it round to predict hours from marks: that needs a different line (the regression of x on y), which you'll meet in Year 2. Unless r = ±1, the two lines are different.

---

## Part 4: Residuals

Each dot has a residual: **actual − predicted**.

| Student | x | y | ŷ = 32.36 + 1.929x | Residual y − ŷ |
|---|---|---|---|---|
| Imran | 2 | 38 | 36.21 | +1.79 |
| Bilal | 3 | 36 | 38.14 | −2.14 |
| Asad | 4 | 40 | 40.07 | −0.07 |
| Zarak | 6 | 45 | 43.93 | +1.07 |
| Nadia | 7 | 44 | 45.86 | −1.86 |
| Sana | 8 | 49 | 47.79 | +1.21 |

- A **positive** residual: the student did **better** than the line predicted for their hours. Imran (+1.79) did better than expected for only 2 hours!
- A **negative** residual: **worse** than predicted. Bilal (−2.14).
- The residuals always **add up to 0** (check: 1.79 − 2.14 − 0.07 + 1.07 − 1.86 + 1.21 = 0).

Residuals help you spot **unusual** points (a very big residual), and **patterns**: if the residuals curve (positive at both ends, negative in the middle), the relationship isn't really a straight line.

---

## Part 5: r², how much the line explains

The marks vary: from 36 to 49. **How much** of that variation is explained by hours?

> **r²** (r squared) is the proportion of the variation in y that is explained by the straight-line relationship with x.

```
r = 0.939, so r² = 0.882
```

"About **88%** of the variation in midterm marks is explained by the hours studied. The other 12% comes from other things: ability, sleep, luck, the questions."

(It doesn't say hours **cause** 88% of the marks. Correlation, not causation, still.)

### Worked example 3: ewes and milk

From yesterday's revision question 1: ewe's age x (years) and milk y (litres a day), n = 5. Sxx = 22.8, Sxy = −3.44, x̄ = 4.8, ȳ = 1.36, r = −0.988.

```
b = −3.44 ÷ 22.8 = −0.151
a = 1.36 − (−0.151) × 4.8 = 1.36 + 0.724 = 2.08

ŷ = 2.08 − 0.151x
```

- **Slope:** "Each extra year of age, a ewe gives about 0.15 litres **less** milk a day, on average."
- **Predict** a 4-year-old ewe: ŷ = 2.08 − 0.151 × 4 = **1.48 litres** (interpolation: 4 is between 2 and 8).
- **r² = 0.976:** 98% of the variation in milk is explained by age. (In these five ewes. Five is a very small sample.)
- **Don't** predict a 15-year-old: ŷ = 2.08 − 2.27 = −0.18 litres. Negative milk! Extrapolation.

---

## Summary (read twice)

- **Residual** = y − ŷ (actual − predicted). **Least squares** makes Σ(residual²) smallest.
- **ŷ = a + bx: b = Sxy ÷ Sxx; a = ȳ − b x̄.** The line goes through (x̄, ȳ).
- **Slope b:** the change in y for each extra 1 of x, in y-units. **Intercept a:** ŷ when x = 0 (often outside the data).
- **Interpolation** (inside the x range): fairly safe. **Extrapolation** (outside): unreliable. Say so.
- Use the line of y on x to predict **y** from x only.
- Residuals add to 0. Big residuals: unusual points. A pattern in residuals: maybe not a straight line.
- **r²:** the proportion of variation in y explained by the line.
- Hours and marks: ŷ = 32.4 + 1.93x, r² = 0.88. Imran's 20 hours: 71 out of 50.

## Checklist: tick when done

- [ ] Found b and a for hours and marks, and wrote the line.
- [ ] Drew the line on my scatter diagram, through (x̄, ȳ).
- [ ] Wrote what the slope and intercept mean, in words.
- [ ] Predicted for 5 hours, and explained why 20 hours is extrapolation.
- [ ] Found all six residuals, and checked they add to 0.
- [ ] Found r², and wrote what it means.
- [ ] Did the line for the ewes and milk.
- [ ] Did the revision questions.

## Skill tip

**Units in every sentence.** The slope always has units: "y-units per x-unit". Marks **per hour**. Litres a day **per year of age**. Kilograms of lamb **per kilogram of feed**. When you write what b means, start with "For each extra [one x-unit], [y] goes up (or down) by about [b] [y-units], on average." If you can't fill in the units, you don't yet understand the line.

## Study tip

**Check with the calculator, but draw by hand.** Your calculator's statistics mode (A+BX) gives a, b and r. Use it to check your table. But always draw the scatter diagram and the line yourself: the picture shows you curves, outliers and extrapolation, and the calculator never will.

---

## Revision questions

1. For 5 lambs, x = age (days) and y = weight (kg): Σx = 50, Σy = 30, Sxx = 250, Sxy = 45. Find the regression line of y on x.
2. For question 1, explain what the slope and the intercept mean, in context.
3. The line for the price of a used motorbike is ŷ = 180 − 15x, where y is the price in thousands of rupees and x is its age in years (for bikes from 1 to 8 years old). (a) Predict the price of a 4-year-old bike. (b) What does −15 mean? (c) Why shouldn't you use it for a 15-year-old bike?
4. Using ŷ = 32.4 + 1.93x for hours and marks, a student who studied 5 hours got 46. Find the residual. Did they do better or worse than predicted?
5. r = −0.6 for two variables. What is r²? Explain what it means in words.
6. Imran says: "r² is 0.88, so studying causes 88% of your marks." What's wrong with this?
7. A line is ŷ = 4 + 2x, and x̄ = 10. Find ȳ.

## Homework

**Your own line.** Use the pairs you collected for yesterday's homework. Find the regression line (by table, then check with the calculator). Draw it on your scatter diagram. Make one prediction **inside** your data and one **outside**, and explain which you trust more and why. Find the biggest residual: is there a reason that person or thing is unusual?

---

## Connections: how today links to everything else

- **Week 4:** squares of differences (for the SD). Least squares uses the same idea.
- **Week 5:** "an outlier is a question: ask why". A big residual is the same question.
- **Yesterday:** Sxx, Syy, Sxy, and r.
- **Calculus Weeks 9 to 11:** the slope of a straight line; and least squares itself is found by setting a **derivative** to zero (you'll do this in Year 2).
- **Computer science:** "linear regression" is the first model in every machine learning course. A computer finds the same a and b, often with millions of points and many x's at once.

## End of Statistics, Chapter 72

At the end of the lesson, Sir Javed asked Imran: "So. How many hours, inside the data?"

Imran looked at his line for a long time.

"Eight," he said at last. "Like Sana. That's the top of the data. Forty-seven point eight."

"Eight hours," said Sir Javed. "In two weeks. That's a promise?"

"That's a prediction," said Imran. "With a residual."

The class laughed. But Zarak noticed that, at break, Imran went to the library instead of the cricket ground, and sat at the corner table, with his Statistics notebook open at Week 1.

That evening, at home, Bibi asked Zarak a question while he was drawing the line through Baba's eleven dots.

"If Baba buys **four** sacks this winter, instead of three," she said, "how much heavier will the lambs be?"

Zarak looked at his line. Four sacks for eighteen ewes was about 11 kilos each. The biggest feed in the books was about 8.

"That's outside the data," he said. "Extrapolation."

"So you don't know."

"I can guess. But the line doesn't know what happens when they eat more than they've ever eaten." He thought about Imran's seventy-one out of fifty. "Maybe they keep getting heavier. Maybe it stops. Maybe the lambs get too big, and the birth is hard for the ewe."

Bibi nodded slowly, as if that was the answer she'd expected.

"Then three sacks," she said. "Inside the data."

---

## A word for you before you sleep

Today you found the least squares regression line, ŷ = a + bx, and learned to read its slope and intercept in words, with units. You predicted, and learned to tell interpolation (fairly safe) from extrapolation (dangerous). You found residuals and r². And you saw Imran get 71 out of 50, which nobody in the class will ever forget. Tomorrow, the data lab: the eleven books.

---

## Notes (hard words explained)

- **[N1] Residual:** what's left over. Here, the part of y that the line doesn't explain.
- **[N2] Regression:** the word was first used by Francis Galton (the man who built the first board with nails, Week 12) in the 1880s. He found that very tall parents tend to have children who are tall, but a little less tall: their heights "regress", or go back, towards the average.
- **[N3] Interpolation:** "inter" means between. Predicting between the values you have. **Extrapolation:** "extra" means outside. Predicting beyond them.
