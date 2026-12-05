# Statistics Week 15, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a scientific calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on correlation and regression. And a phone worth minus twenty-five thousand rupees.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** the **final test**. Two days of revision of the whole course, a practice paper, the test itself, and then a look back at sixteen weeks.

## Our story: What the line has seen (Statistics, Chapter 75)

The quiz came back on Thursday: **23/24**.

The lost mark was in Part C, on Haji Rahim's coal. Zarak had found r, and the line, and the slope in words, all correct. Then part (d): *Predict the sacks of coal sold in a week with a mean temperature of 6 °C, and of −5 °C.*

He'd written: *6 °C: 23.3 sacks. −5 °C: 43.2 sacks.* And gone on to (e).

Sir Javed had given him the first mark, and not the second, and written in green beside −5 °C: *What has the line seen?*

The temperatures in the data went from 2 °C to 14 °C. Minus five was outside. It was extrapolation, and he hadn't said so. He hadn't even noticed. He'd laughed at Imran's seventy-one out of fifty, and at Chacha's minus twenty-five thousand, and then, in the quiz, in a hurry, he'd done the same thing, only more quietly.

"It's a sensible answer, though," he said to Sir Javed after class. "When it's colder, they'd buy more coal."

"Maybe," said Sir Javed. "Or maybe, at minus five, the road to Haji Rahim's shop is closed by snow, and he sells none at all. Or everyone bought coal last week, when the forecast came. The line doesn't know. It's never seen minus five." He tapped the page. "Your number might be right. But you have to **say** you're guessing."

That evening, Zarak wrote in his mistake diary:

*Every prediction: inside or outside the data? A line only knows what it has seen. If it's outside, write "extrapolation: unreliable".*

Fifteen "one things".

> **Big question for you:** Zarak knew the rule perfectly. He'd laughed at two other people for breaking it. And he still broke it himself, without noticing. Why is it so much easier to see a mistake when someone else makes it? How can you learn to see your own mistakes as clearly as you see other people's?

---

## Part 1: Revision (20 minutes)

### Week 15 in one page

| Day | The big ideas |
|---|---|
| 1 | Two measurements on the **same** thing: pairs (x, y). **Scatter diagram:** x (explanatory) across, y (response) up. Four words: **direction, strength, form, outliers**. **Sxx = Σx² − (Σx)²/n**, Syy, **Sxy = Σxy − ΣxΣy/n**. **r = Sxy ÷ √(Sxx Syy)**, from −1 to +1, no units. Hours and marks: r = 0.939. **Correlation is not causation:** tea and coughs (the lurking variable: the cold). r only sees **straight lines**, and one outlier can pull it. |
| 2 | **Least squares line ŷ = a + bx: b = Sxy ÷ Sxx, a = ȳ − b x̄.** Passes through (x̄, ȳ). Slope = "y-units per one x-unit": a sentence **with units**. **Interpolation** (inside the data) fairly safe; **extrapolation** (outside) dangerous: Imran's 71 out of 50. Predict y from x, not x from y. **Residual = y − ŷ**; they add up to 0; a pattern in them means "not a line". **r²** = the share of the variation in y explained by the line. |
| 3 | Eleven books: feed per ewe and lamb weight: **r = 0.975, ŷ = 3.365 + 0.0582x** (about 58 g of lamb per kg of feed). 1998, the dry year, below the line. But the **year** is a lurking variable (feed, ram, vet all grew together). Before and after the ram: the same slope. Only an **experiment** with random allocation (the cup) can show cause. `regression.py`: a function that returns (a, b, r). |
| 4 | 20 problems. Chacha's phones: ŷ = 45.02 − 5.885x (thousands of rupees!), and a 12-year-old phone worth minus 25.6 thousand. "FOR PHONES 1 TO 6 YEARS OLD ONLY." |

### Quick self-test (out loud)

1. Which variable goes across, and which goes up? How do you decide?
2. What four words describe a scatter diagram?
3. Write the formulas for Sxx, Sxy and r. What values can r take?
4. Why is correlation not causation? Give an example with a lurking variable.
5. Write the formulas for b and a. What point does the line always pass through?
6. How do you write what the slope means? What must every such sentence have?
7. What is the difference between interpolation and extrapolation? Which is dangerous?
8. What is a residual? What does r² tell you?

### Your mistake diary

Read it from the first page. Fourteen weeks, fourteen "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. r = −0.95 means
   (a) a strong negative correlation  (b) a weak negative correlation  (c) no correlation  (d) a strong positive correlation
2. r always lies between
   (a) 0 and 1  (b) −1 and 1  (c) −10 and 10  (d) 0 and 100
3. In the regression line ŷ = a + bx, b is
   (a) Sxy ÷ Syy  (b) Sxy ÷ Sxx  (c) Sxx ÷ Sxy  (d) ȳ − a x̄
4. The regression line always passes through
   (a) (0, 0)  (b) (x̄, ȳ)  (c) the first point  (d) the point with the biggest residual
5. Using a regression line to predict outside the range of the data is called
   (a) interpolation  (b) extrapolation  (c) correlation  (d) a residual
6. r = 0.6. Then r² is
   (a) 0.36  (b) 0.6  (c) 0.77  (d) 1.2
7. A residual is
   (a) ŷ − y  (b) y − ŷ  (c) x − x̄  (d) y − ȳ
8. A strong correlation between x and y shows that
   (a) x causes y  (b) y causes x  (c) x and y tend to go together  (d) there are no lurking variables

### Part B: Short answers (10 marks, 2 each)

1. Sxx = 20, Syy = 45 and Sxy = 27. Find r, and describe the correlation in words.
2. n = 5, Σx = 20, Σy = 60, Sxx = 10, Sxy = 25. Find the regression line of y on x.
3. For lambs from 0 to 30 days old, the line of weight y (kg) on age x (days) is ŷ = 3.8 + 0.25x. Explain what the slope and the intercept mean, in context.
4. Using the line in B3, a 10-day-old lamb weighs 6.0 kg. Find its residual, and say what it means.
5. In the villages around Daggar, households with solar panels tend to have children with higher marks: r = 0.6. Give a likely lurking variable, and explain in two sentences why solar panels probably don't **cause** higher marks.

### Part C: Haji Rahim's coal (6 marks)

In winter, Haji Rahim sells coal by the sack. For 8 weeks, he writes down the mean temperature x (°C) and the number of sacks sold y:

| Temperature x (°C) | 2 | 4 | 5 | 7 | 8 | 10 | 12 | 14 |
|---|---|---|---|---|---|---|---|---|
| Sacks sold y | 30 | 27 | 26 | 21 | 20 | 16 | 12 | 9 |

Σx = 62, Σy = 161, Σx² = 598, Σy² = 3627, Σxy = 1035.

(a) Find Sxx, Syy, Sxy and r. (1 mark)
(b) Find the regression line of sacks on temperature. (1 mark)
(c) Explain what the slope means, with units. (1 mark)
(d) Predict the sacks sold in a week with a mean temperature of 6 °C, and in a week of −5 °C. Comment on each prediction. (2 marks)
(e) Haji Rahim says: "Cold weather makes people buy coal." Is it reasonable to say "cause" here, when for Baba's feed it wasn't? Explain. (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer without a sentence, where one is asked for, loses its mark. A prediction outside the data without the word "extrapolation" loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 15, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 16 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, writing Sxx, Syy and Sxy every time |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 15** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the fifteenth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 15 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 15 in the README, and put a stone in the jar.

## Skill tip

**Three sentences, ready to copy.** Learn these by heart, and fill in the gaps:
- **Slope:** "For each extra [one x-unit], [y] goes up (or down) by about [b] [y-units], on average."
- **r²:** "About [r² as a %] of the variation in [y] is explained by the straight-line relationship with [x]."
- **Prediction:** "[ŷ] [units]. This is interpolation, so it's fairly reliable." Or: "This is extrapolation (outside the data), so it's unreliable."

## Study tip

**Add correlation and regression to your card.** On the back of your distribution card, under the tests, add: "**r = Sxy ÷ √(Sxx Syy)**. **b = Sxy ÷ Sxx, a = ȳ − b x̄.** Correlation ≠ causation. Inside the data only." Next week is the final test. That card now holds most of the course: bring it to every revision session.

---

## Connections: how today links to everything else

- **Week 1:** Baba's flock book. Now with forty years of feed beside it.
- **Week 4:** squared differences, for the SD; least squares uses the same idea.
- **Week 14:** a test shows a difference is real; an experiment shows **why**.
- **Week 16:** the final test, on everything.
- **Calculus:** the slope of a line, and (in Year 2) finding the least squares line by setting a derivative to zero.
- **Computer science:** linear regression is the first model in machine learning, and "don't trust it outside its data" is the first warning.

## End of Statistics, Chapter 75

On Saturday morning, the whole family went out to the sheep pen, even Bibi, wrapped in her shawl, with a cup of tea.

Zarak had made eighteen slips of paper, one for each ewe, with her name on it. Some had real names (Torn Ear, Black Foot, the Old Lady); the others had numbers. Laila folded them all, the same way, and put them in the cup, and Shahzeb shook it, very hard, for a long time, until Baba told him to stop.

"Nine," said Zarak. "Laila, you draw."

Laila drew nine slips, one at a time, and read out the names, and Baba caught each ewe and put a blue mark on her back with the dye from the tin, the blue he used for the lambs at market. Torn Ear was blue. The Old Lady wasn't. Baba's favourite, Black Foot, wasn't either, and Zarak saw his face, and saw him decide not to say anything.

"The blue ones get extra," said Zarak. "Every day, all winter. Half as much again. The others get what they always get. And in the spring, we weigh every lamb, and we see."

Baba stood looking at the nine blue backs among the white ones.

"Forty years," he said, "I fed them all the same. My father fed them all the same." He shook his head. "And now my grandson and a tea cup decide who gets fed."

"Not who gets **fed**," said Bibi. "Who gets **more**." She drank her tea. "And not your grandson. The cup."

Zarak wrote it all on the second page of the green book: the date, the nine blue names, the nine white ones, how much each group would get.

That evening, it was Baba who brought the fifteenth stone for the jar. Nobody had asked him. He took it out of his pocket at dinner and put it on the table: a small blue-grey stone, from the wall of the sheep pen, from the corner where the blue ewes slept.

"For the experiment," he said.

Shahzeb put it in the jar.

---

## A word for you before you sleep

Fifteen weeks. This week, you learned to look at two things together: the scatter diagram, the correlation coefficient r, and the regression line that predicts one from the other. You learned the two warnings that go with them: correlation is not causation, and a line only knows what it has seen. And you saw the answer to "is it the cause?": an experiment, with random allocation. Next week, the final test. You're ready for it. Fifteen weeks ago, you didn't know what a mean was.
