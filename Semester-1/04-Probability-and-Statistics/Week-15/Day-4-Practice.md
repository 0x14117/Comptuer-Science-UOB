# Statistics Week 15, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md) (for D20), Thonny (optional: `regression.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: eleven books, r = 0.975, three theories, the ram held still, and a twelfth book with a green cover.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: Minus twenty-five thousand (Statistics, Chapter 74)

On Thursday after college, Zarak went to Chacha's shop, and found Faheem and Chacha bent over the computer together, very pleased with themselves.

"Look," said Chacha. "Faheem's made me a price list. For second-hand phones."

Faheem had typed in the last eight phones Chacha had bought from customers: how old each one was, and what Chacha had paid. The computer had drawn the dots, and a line straight through them, and written the line at the top:

**y = −5.885x + 45.016    R² = 0.9906**

"Ninety-nine percent," said Chacha. "The computer says. A new phone, forty-five thousand. Every year, nearly six thousand less. No more arguing with customers. I just type the age."

Just then, an old man came in from Pir Baba road, and put a phone on the counter. It was small and grey, with real buttons and a tiny screen, and it had been dropped many times.

"How much?" he said.

"How old?" said Chacha.

The old man thought. "My son bought it for me when he went to Dubai. Twelve years."

Chacha typed 12 into Faheem's line, and pressed the button, and looked at the answer, and his face changed.

"**Minus** twenty-five thousand six hundred," he read out.

There was a silence.

"So," said the old man slowly, "you want me to pay **you** twenty-five thousand rupees? To take my phone?"

Faheem started laughing first, and then Zarak, and then Chacha, and at last the old man too, holding on to the counter.

"The line only knows phones from one to six years old," said Zarak, when he could speak. "That's all you've ever bought. It's never seen a twelve-year-old phone. So it just keeps going down, past zero, like Imran's seventy-one out of fifty. A real phone can't be worth less than nothing."

"Then what's it worth?" said the old man.

Chacha picked it up and turned it over. "To me, two thousand," he said. "For the parts." He handed it back. "But I wouldn't sell it, if I were you. It still works, and the battery lasts a week. The new ones don't."

The old man put it back in his pocket, very pleased, and went off without selling anything.

That evening, Zarak did the twenty problems. He got 19½. He lost half a mark on B8, where he'd found the slope for Chacha's phones perfectly, b = −5.885, and then written: "the price goes down by about 5.9 **rupees** a year." The prices were in **thousands** of rupees. *Units in every sentence,* he wrote in the margin. *And read what the units are.*

Problems B8, B9, C11 and C15 are Chacha's phones.

> **Big question for you:** Faheem's computer drew the line in less than a second, and gave it to four decimal places, and said "99%". It still gave a silly answer. Computers make calculations very cheap. What part of the job do they **not** do for you? Why will a person who understands the line always be needed, even when computers do all the arithmetic?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Draw** a scatter diagram whenever you have the data. Look before you calculate.
3. Show **Sxx, Syy and Sxy** before r, b and a.
4. Every slope and intercept: a **sentence with units**.
5. Every prediction: **inside** or **outside** the data?
6. Every correlation: correlation is **not** causation. Is there a lurking variable?
7. Stuck for 10 minutes? Open [Hints.md](Hints.md), read only that hint, try again.
8. When finished, mark your work with [Answers.md](Answers.md).

---

## Section A: Scatter diagrams and r

**A1 🟢** Without calculating, guess whether r is **strongly positive**, **strongly negative**, **weak**, or **close to 0** for each:
(a) The age of a second-hand phone, and its price.
(b) The height of a child at Laila's school (Classes 1 to 5), and their shoe size.
(c) The roll number of a student, and their Statistics mark.
(d) The hours of TV a student watches a week, and their Statistics mark.

**A2 🟢** For each pair, which is the **explanatory** variable (x) and which is the **response** (y)? Explain in a few words.
(a) Winter feed per ewe, and lamb weight.
(b) Rainfall in spring, and the wheat harvest.
(c) The number of stops a Wagon makes, and the trip time.
(d) A ewe's age, and the milk she gives.

**A3 🟡** Find r, and describe the correlation in words.
(a) Sxx = 50, Syy = 200, Sxy = 80.
(b) Sxx = 12, Syy = 3, Sxy = −5.4.

**A4 🟡** **Mothers and lambs.** Six ewes from this spring's book: the ewe's weight x (kg) and her lamb's weight y (kg).

| Ewe | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| x: ewe (kg) | 38 | 42 | 45 | 47 | 50 | 54 |
| y: lamb (kg) | 3.2 | 3.5 | 3.6 | 3.9 | 4.0 | 4.3 |

(a) Draw a scatter diagram, and describe it in four words.
(b) Check: Σx = 276, Σy = 22.5, Σx² = 12 858, Σy² = 85.15, Σxy = 1046.1. Find Sxx, Syy and Sxy.
(c) Find r.

**A5 🟠** Laila measures all 300 children at her school (Classes 1 to 5). She finds that **shoe size** and **reading score** have r = 0.8.
(a) Laila's friend says: "Big feet make you read better." What's wrong with this?
(b) What is the lurking variable?
(c) If Laila worked out r for the 60 children in **Class 3 only**, would you expect it to be bigger or smaller than 0.8? Why?

---

## Section B: The regression line

**B6 🟢** x̄ = 4, ȳ = 20, Sxx = 40, Sxy = 100. Find the regression line of y on x.

**B7 🟡** Use your answers to A4 (x̄ = 46, ȳ = 3.75).
(a) Find the regression line of lamb weight on ewe weight.
(b) Write a sentence about what the slope means, with units. Then say it in **grams of lamb per kg of ewe**.
(c) Predict the lamb of a 48 kg ewe. Is this interpolation or extrapolation?

**B8 🟡** **Chacha's phones.** Eight second-hand phones Chacha bought: age x (years) and the price he paid, y (**thousands** of rupees).

| Age x (years) | 1 | 1 | 2 | 3 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|---|
| Price y (thousand Rs) | 38 | 41 | 33 | 26 | 28 | 21 | 16 | 10 |

Σx = 25, Σy = 213, Σx² = 101, Σy² = 6471, Σxy = 531.
(a) Find Sxx, Syy, Sxy, and r.
(b) Find the regression line. Check it agrees with Faheem's computer.
(c) Write a sentence about what the slope means, with the right units.

**B9 🟡** Use the line from B8, ŷ = 45.02 − 5.885x.
(a) Find the residual for the 1-year-old phone that Chacha paid 41 thousand for, and for the 3-year-old phone he paid 26 thousand for.
(b) For which of the two did the customer get a **better** price than the line? Explain using the sign of the residual.

**B10 🟠** The regression line always passes through (x̄, ȳ).
(a) A line is ŷ = 12 + 3x, and ȳ = 27. Find x̄.
(b) Another line has slope b = −1.5 and passes through (x̄, ȳ) = (8, 30). Find a, and write the line.

---

## Section C: Predictions, residuals and r²

**C11 🟢** Chacha's phones were from 1 to 6 years old. For each age, say **interpolation** or **extrapolation**, and how much you'd trust the line: (a) 2.5 years; (b) 7 years; (c) 12 years; (d) 3 months (0.25 years).

**C12 🟡** (a) r = 0.7. Find r², and write a sentence about it.
(b) r² = 0.81, and the slope is negative. Find r.
(c) For Chacha's phones, r = −0.995. Find r², and say it as a percentage, in words.

**C13 🟡** Imran wants to get 45 in the final test. He takes the line ŷ = 32.4 + 1.93x (marks on hours), puts ŷ = 45, and solves: 45 = 32.4 + 1.93x, so x = 6.5 hours. What's wrong with his method? (Day 2, Part 3.) Is his answer likely to be far wrong here? Why, or why not?

**C14 🟡** Bibi measures one ewe's milk (litres a day) every 2 weeks after lambing, and Zarak fits a straight line. The residuals, in order of weeks, are:

−0.3, +0.1, +0.3, +0.2, −0.1, −0.2

(a) Check that they add up to 0 (they always do).
(b) Describe the pattern. What does it tell you about the line?
(c) Sketch what the scatter diagram probably looks like.

**C15 🟠** Chacha's line is ŷ = 45.02 − 5.885x.
(a) Predict the price of a 12-year-old phone. What has gone wrong?
(b) What does the intercept 45.02 mean? Is x = 0 inside the data?
(c) A friend says: "r² is 0.99, so the line is almost perfect, so the 12-year-old prediction must be right." Write two sentences to answer them.

---

## Section D: Causation, outliers, and mixed

**D16 🟢** In 10 districts of Khyber Pakhtunkhwa, the number of hospitals and the number of deaths each year have r = 0.9. A newspaper says: "Hospitals are dangerous!" What's the lurking variable? Explain in two sentences.

**D17 🟡** **One point.** Five students' scores: x = 1, 2, 3, 4, 5 and y = 3, 5, 2, 4, 3.
(a) Find r. (Σx = 15, Σy = 17, Σx² = 55, Σy² = 63, Σxy = 50.)
(b) A sixth student has x = 12, y = 12. Add them, and find r again. (New sums: Σx = 27, Σy = 29, Σx² = 199, Σy² = 207, Σxy = 194.)
(c) Draw both scatter diagrams. What has one point done? What should you **always** do before you trust r?

**D18 🟡** **The Wagon's stops.** Zarak times 7 trips from Daggar to Mingora, and counts the stops: x = number of stops, y = trip time (minutes).

| Stops x | 2 | 4 | 5 | 6 | 8 | 9 | 11 |
|---|---|---|---|---|---|---|---|
| Time y (min) | 44 | 47 | 50 | 51 | 55 | 56 | 60 |

Σx = 45, Σy = 363, Σx² = 347, Σy² = 19 007, Σxy = 2436.
(a) Find r, and the regression line.
(b) What does the slope mean? What does the intercept mean? (Both with units.)
(c) Predict the time for 7 stops, and for 25 stops. Which do you trust? Why?

**D19 🟠** **Change the units.** In the lab, the line was ŷ = 3.365 + 0.0582x, with x = feed per ewe (kg) and y = mean lamb weight (kg), and r = 0.975.
(a) If the lamb weights were written in **grams** instead (3350 g, not 3.35 kg), what would r be? What would the slope be?
(b) Write the new line.
(c) Explain why r doesn't change, but b does.

**D20 🔴** **Baba's experiment.** Suppose that next spring, the 9 ewes the cup chose for extra feed have lambs with mean **4.10 kg**, and the 9 with the usual feed have lambs with mean **3.88 kg**. Take σ = 0.4 kg for both groups.
(a) Write H₀ and H₁ (Baba thinks extra feed makes lambs **heavier**).
(b) Find the standard error of the difference, √(0.4²/9 + 0.4²/9), then z and the p-value. Test at 5%.
(c) Write your conclusion in words for Baba. Be careful: what does "not significant" mean? (Week 14!)
(d) If the true difference really is 0.22 kg, how many ewes would Baba need **in each group** for a difference of 0.22 to be significant at 5%? (Hint: you need z ≥ 1.645.)
(e) Baba only has 18 ewes. Suggest two ways he could get a bigger experiment.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words, with units where there are units, to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Scatter diagrams and r | A1 to A5 | /5 |
| B: The regression line | B6 to B10 | /5 |
| C: Predictions, residuals and r² | C11 to C15 | /5 |
| D: Causation, outliers, and mixed | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 Parts 3 to 5 and Day 2 Parts 1 to 4, then redo those problems.
- **0 to 5:** go back to the worked examples (hours and marks; ewes and milk), and write Sxx, Syy and Sxy every time.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every r and line: Sxx, Syy and Sxy shown first.
- [ ] Every slope and intercept: a sentence with the right units.
- [ ] Every prediction: "interpolation" or "extrapolation" written beside it.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Read the units at the top of the column.** Before you write a sentence about a slope, look at the column headings: kg or g? Rupees or thousands of rupees? Minutes or hours? A slope of −5.9 means something very different in rupees and in thousands of rupees. The units are part of the answer, and an examiner will take a mark for the wrong ones, as Zarak found out.

## Study tip

**Check the computer's answer by hand, once.** Faheem's computer and your `regression.py` find lines in a second. But do one by hand (like B8), and check that the computer agrees. Then you know what the computer is doing, and you'll notice when its answer is silly, like minus twenty-five thousand rupees.

---

## Connections: how today links to everything else

- **Week 4:** the SD is in the data's own units; a slope is too (D19).
- **Weeks 3 and 5:** one outlier can change everything (D17), like the landlord's income pulling the mean.
- **Week 13 and Week 14:** sample sizes, and the two-sample test (D20).
- **Programming:** `regression.py` from yesterday can check B8, D17 and D18: just change the lists.
- **Computer science:** a spreadsheet's "trendline" is the same least squares line. So is the simplest kind of **machine learning**. And the most common mistake in machine learning is Chacha's: asking a model about something it has never seen.

## End of Statistics, Chapter 74

On Friday morning, Chacha's price list was on the wall above the counter, printed out by Faheem. But it wasn't just the line. Under it, in Chacha's big writing, in marker pen:

**FOR PHONES 1 TO 6 YEARS OLD ONLY.**
**OLDER: ASK CHACHA.**

"Faheem wanted to make the line curve at the end," said Chacha, "so it stops at two thousand, and never goes below. He says the computer can do it."

"It can," said Zarak. "But only if you have old phones to show it what happens."

"That's what I told him." Chacha tapped the sign. "Until then, ask Chacha. Chacha has been buying phones for twenty years. Chacha is the data that isn't in the computer."

Faheem rolled his eyes. But he left the sign up.

---

## A word for you before you sleep

Twenty problems on correlation and regression: guessing r, calculating it, finding lines, reading slopes with the right units, residuals, r², interpolation and extrapolation, lurking variables, one outlier that changed everything, and an experiment that needs more ewes. And one phone worth minus twenty-five thousand rupees. Tomorrow, the quiz.
