# Statistics Week 15, Day 3: Data Lab: Eleven Books

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a scientific calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the regression line ŷ = a + bx, slope and intercept in words, residuals, r², and Imran's 71 out of 50.
- **Today:** Baba's eleven books, one year from each, forty years of feed and lambs. Find r and the line, read the residuals, and then face the hard question: is it **really** the feed? And `regression.py`, a function that finds the line for you.
- **Tomorrow:** 20 practice problems.

## Our story: Three theories (Statistics, Chapter 73)

On Wednesday evening, Gulzar came for tea.

Gulzar was the neighbour with the ten lambs and the tin of Sheep Strength powder, the one that hadn't worked. He sat by the stove, and Bibi gave him tea, and he saw the eleven flock books on the table, and Zarak's squared paper with the eleven dots and the line.

"Feed," said Zarak, and showed him. "In the years Baba bought more feed, the lambs were heavier. r is nearly one."

Gulzar looked at the paper for a while. Then he shook his head.

"It's the ram," he said. "That ram your Baba bought from Swat. Everybody in the valley knows. Big shoulders. Big lambs. I'd have bought him myself, if I'd had the money."

"It's not the ram," said Bibi, from the stove. "It's the vet. Before the vet started coming, we lost two or three lambs every spring. The weak ones. Since 2005, we hardly lose any."

"That would make the mean **lower**, Bibi," said Zarak. "If the weak ones live."

Bibi thought about this. "Then the vet makes the strong ones stronger," she said, and didn't change her mind.

From the floor, Shahzeb said: "They eat more." He'd said it so often that he didn't even look up from his drawing.

"It's my good care," said Baba, and everybody laughed, including Baba.

Zarak wrote them all in his notebook, in a list:

*Feed (Shahzeb). The ram, 2009 (Gulzar). The vet, from 2005 (Bibi). Baba's care (Baba).*

Then he looked at the list for a long time, because he could see the problem. Every one of them got **bigger as the years went on**. More feed in the later years. The ram in the later years. The vet in the later years. Baba had had forty years to get better at looking after sheep. If you drew any of them against the lambs, the dots would go up.

It was the tea and the coughs again. Everything that grows with time goes together.

"So which is it?" asked Gulzar.

"I don't know," said Zarak. "Yet."

> **Big question for you:** Four people, four explanations, and each one fits the data. When several things change at the same time, how can anybody know which one made the difference? Think of a time in your own life when something got better (or worse), and several things had changed at once. Do you really know which one did it?

---

## How to work today

1. **Draw the scatter diagram first.** Describe it in four words before you calculate.
2. Find r and the line from the **sums**, showing Sxx, Syy and Sxy.
3. Every slope and intercept gets a **sentence with units**.
4. Every prediction: **inside** the data, or **outside**?
5. Every correlation: what **else** could explain it?

---

## The data

One year from each of Baba's eleven books (the first spring in each). "Feed per ewe" is the winter feed Baba bought (in kg) divided by the number of ewes, to 1 decimal place. A sack is 50 kg.

| Year | Ewes | Feed bought (kg) | x: feed per ewe (kg) | y: mean lamb weight (kg) |
|---|---|---|---|---|
| 1986 | 11 | 0 | 0.0 | 3.35 |
| 1990 | 12 | 0 | 0.0 | 3.42 |
| 1994 | 12 | 25 | 2.1 | 3.48 |
| 1998 | 13 | 0 | 0.0 | 3.31 |
| 2002 | 13 | 50 | 3.8 | 3.55 |
| 2006 | 14 | 50 | 3.6 | 3.62 |
| 2010 | 15 | 25 | 1.7 | 3.50 |
| 2014 | 16 | 100 | 6.3 | 3.73 |
| 2018 | 16 | 100 | 6.3 | 3.68 |
| 2022 | 18 | 150 | 8.3 | 3.82 |
| 2026 | 18 | 150 | 8.3 | 3.91 |

**Other things in Baba's accounts:** the vet's medicine (a drawing of a bottle) every year from **2005**. The new ram (a sheep's head with horns) in **2009**. And Baba remembers **1998** as the dry year: no rain in spring.

---

## Task 1: The scatter diagram (15 minutes)

(a) Check three of the "feed per ewe" numbers yourself: 1994 (25 ÷ 12), 2006 (50 ÷ 14) and 2022 (150 ÷ 18). Round to 1 decimal place.
(b) Draw a scatter diagram on squared paper: x (feed per ewe, kg) across, from 0 to 10; y (mean lamb weight, kg) up, from 3.2 to 4.0. Give it a title, and label both axes with units.
(c) Write the year beside each dot, very small.
(d) Describe the diagram in four words: direction, strength, form, outliers.
(e) Find the 1998 dot. Is it above or below where you'd expect? Why might that be?

---

## Task 2: r and the line (15 minutes)

Here are the sums. (Check Σx and Σy yourself by adding the columns.)

Σx = 40.4, Σy = 39.37, Σx² = 251.86, Σy² = 141.2781, Σxy = 150.622, n = 11

(a) Find Sxx, Syy and Sxy. (Keep at least 4 decimal places in Syy: it's small!)
(b) Find r. Describe the correlation in words.
(c) Find b and a, and write the regression line of lamb weight on feed. (Round b to 4 decimal places and a to 3.)
(d) Write a sentence about what **b** means, with units. Change it into **grams** too: how many grams heavier, for each extra kg of feed per ewe?
(e) Write a sentence about what **a** means. Does it make sense here? (Look: are there years with x = 0 in the data?)
(f) Find r², and write a sentence about it.
(g) Draw the line on your scatter diagram. Use x = 0 and x = 8, and check it passes through (x̄, ȳ).

---

## Task 3: Residuals and predictions (10 minutes)

(a) Find the predicted value ŷ and the residual for **1998** and for **2026**.
(b) Which of the two is further from the line? Which is **below** the line? Does Baba's "dry year" explain one of them?
(c) This winter, Baba is thinking of buying **two** sacks (100 kg) for his 18 ewes. Find the feed per ewe, and predict the mean lamb weight. Is this interpolation or extrapolation?
(d) Bibi's question from yesterday: **four** sacks (200 kg) for 18 ewes. Find the feed per ewe and the prediction. Is it interpolation or extrapolation? Write two sentences to Bibi about how much to trust it.

---

## Task 4: Is it really the feed? (15 minutes)

Here are two more correlations, worked out from the same eleven years (Task 5 will check them):

| x | y | r |
|---|---|---|
| Years since 1986 | Mean lamb weight | 0.908 |
| Years since 1986 | Feed per ewe | 0.917 |

(a) Explain in two or three sentences why the **year** is a lurking variable here. What else changed with the years? (Use the "other things" under the data table, and the four theories in the story.)
(b) Gulzar says: "r is 0.975 for feed, but the ram came in 2009, so it's the ram." Can the eleven years **prove** him wrong? Can they prove him right? Explain.
(c) **Design an experiment.** This winter, Baba has 18 ewes. Describe, in four or five numbered steps, an experiment that could show whether extra feed **causes** heavier lambs. Your plan must say:
  - how the ewes are split into two groups, and why you use **the cup** (18 slips, Week 14) instead of letting Baba choose;
  - how much each group is fed;
  - what must be the **same** for both groups (and why);
  - what you'll measure in the spring, and which test from Week 14 you'll use.
(d) Why is an experiment better than forty years of records for this question? Write two sentences.

---

## Task 5: Let Python find the line (20 minutes)

Type this in Thonny, and save it as `regression.py`. It uses three **parallel lists** (Programming Week 9): item 0 of each list is about 1986, item 1 about 1990, and so on. And the function `line` returns **three** answers at once, as a **tuple** (Programming Week 12).

```python
# regression.py
# Feed and lambs: the regression line from Baba's eleven books.

years = [1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026]
feed  = [0.0, 0.0, 2.1, 0.0, 3.8, 3.6, 1.7, 6.3, 6.3, 8.3, 8.3]   # kg per ewe
lambs = [3.35, 3.42, 3.48, 3.31, 3.55, 3.62, 3.50, 3.73, 3.68, 3.82, 3.91]   # mean kg


def line(x, y):
    """Find the regression line y = a + b x, and r. Returns (a, b, r)."""
    n = len(x)
    sum_x = 0
    sum_y = 0
    sum_xx = 0
    sum_yy = 0
    sum_xy = 0
    for i in range(n):
        sum_x = sum_x + x[i]
        sum_y = sum_y + y[i]
        sum_xx = sum_xx + x[i] * x[i]
        sum_yy = sum_yy + y[i] * y[i]
        sum_xy = sum_xy + x[i] * y[i]
    sxx = sum_xx - sum_x * sum_x / n
    syy = sum_yy - sum_y * sum_y / n
    sxy = sum_xy - sum_x * sum_y / n
    r = sxy / (sxx * syy) ** 0.5
    b = sxy / sxx
    a = sum_y / n - b * sum_x / n
    return (a, b, r)


a, b, r = line(feed, lambs)
print("Lamb weight = " + str(round(a, 3)) + " + " + str(round(b, 4)) + " x feed")
print("r =", round(r, 3), "  r squared =", round(r * r, 3))
print()

print("Year   Feed   Lambs   Line    Residual")
worst_year = 0
worst = 0
for i in range(len(years)):
    predicted = a + b * feed[i]
    residual = lambs[i] - predicted
    print(years[i], " ", feed[i], " ", lambs[i], " ", round(predicted, 3), " ", round(residual, 3))
    if abs(residual) > abs(worst):
        worst = residual
        worst_year = years[i]
print()
print("The line was most wrong in", worst_year, "by", round(worst, 3), "kg")
print()


def predict(x):
    """Predict lamb weight for x kg of feed per ewe, with a warning outside the data."""
    y = a + b * x
    if x < min(feed) or x > max(feed):
        print(x, "kg of feed:", round(y, 2), "kg  (WARNING: outside the data!)")
    else:
        print(x, "kg of feed:", round(y, 2), "kg")


predict(5)
predict(11.1)
```

Three small new things:
- `a, b, r = line(feed, lambs)` **unpacks** the tuple: the first answer goes into `a`, the second into `b`, the third into `r`.
- `abs(residual)` is the size of the residual, without its sign: `abs(-0.055)` is `0.055`. We want the residual furthest from the line, above **or** below.
- `min(feed)` and `max(feed)` are the smallest and biggest items in the list: the edges of the data.

Run it. You should see:

```
Lamb weight = 3.365 + 0.0582 x feed
r = 0.975   r squared = 0.95

Year   Feed   Lambs   Line    Residual
1986   0.0   3.35   3.365   -0.015
1990   0.0   3.42   3.365   0.055
1994   2.1   3.48   3.487   -0.007
1998   0.0   3.31   3.365   -0.055
2002   3.8   3.55   3.587   -0.037
2006   3.6   3.62   3.575   0.045
2010   1.7   3.5   3.464   0.036
2014   6.3   3.73   3.732   -0.002
2018   6.3   3.68   3.732   -0.052
2022   8.3   3.82   3.849   -0.029
2026   8.3   3.91   3.849   0.061

The line was most wrong in 2026 by 0.061 kg

5 kg of feed: 3.66 kg
11.1 kg of feed: 4.01 kg  (WARNING: outside the data!)
```

(a) Do a, b and r agree with your Task 2? Do the residuals for 1998 and 2026 agree with your Task 3?

(b) **Years against lambs.** At the end of the program, add these lines:
```python
since = []
for year in years:
    since.append(year - 1986)
a2, b2, r2 = line(since, lambs)
print("Years since 1986 and lambs: r =", round(r2, 3), " b =", round(b2, 4))
```
Run it. Does r agree with Task 4? Write a sentence about what b2 means (units: kg per year).

(c) **Years against feed.** Add one more line that uses `line(since, feed)` and prints its r. Does it agree with Task 4? Why does this number worry us?

(d) **Before and after the ram.** The first six years (1986 to 2006) are before the new ram; the last five (2010 to 2026) are after. Use **slices** (Programming Week 9) to find a line for each:
```python
a3, b3, r3 = line(feed[:6], lambs[:6])
a4, b4, r4 = line(feed[6:], lambs[6:])
print("Before the ram: b =", round(b3, 4), " a =", round(a3, 3))
print("After the ram:  b =", round(b4, 4), " a =", round(a4, 3))
```
Compare the two slopes. **Inside** each group, the ram is the same for every year. Does more feed still go with heavier lambs? Compare the two intercepts too: at the same feed, which group's lambs are a little heavier? What might that tell Gulzar?

(e) Add `predict(10)` and `predict(0)` to the end. Which gets a warning? Why?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: three feed numbers; scatter diagram with title and labels; four words; 1998 | 2 |
| Task 2: Sxx, Syy, Sxy; r; the line; b and a in sentences with units; r² | 2 |
| Task 3: two residuals; two predictions; interpolation or extrapolation; sentences to Bibi | 2 |
| Task 4: the year as a lurking variable; Gulzar; an experiment with the cup; why it's better | 2 |
| Task 5: `regression.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Checked three feed numbers, and drew the scatter diagram with years beside the dots.
- [ ] Found r and the regression line from the sums, and wrote b and a in sentences.
- [ ] Found the residuals for 1998 and 2026, and made two predictions.
- [ ] Explained the lurking variable, and designed an experiment with the cup.
- [ ] Typed and ran `regression.py`, and did (a) to (e).
- [ ] Marked my lab out of 10.

## Skill tip

**Split the data to hold one thing still.** In Task 5(d), you split the years into "before the ram" and "after the ram". Inside each group, the ram can't explain anything, because it doesn't change. If the pattern is still there inside both groups, the ram isn't the whole story. You did the same in Week 14, comparing ewe lambs with ewe lambs. It's a simple, powerful idea. But be honest about its limits: it holds only **one** thing still, and the others (the vet, the years, Baba's care) can still move.

## Study tip

**Write the four theories down.** When a result has more than one possible explanation, list them all, with a name beside each, like Zarak's list. Then, for each one, ask: "what would I expect to see if **this** were the reason?" That turns an argument into a plan.

---

## Connections: how today links to everything else

- **Week 1:** the flock book, and Baba's big question. Week 14 answered "are they heavier?" Today begins "why?".
- **Week 14:** comparing ewe lambs with ewe lambs to rule out "more rams". Today, before-and-after the ram. And the cup: random allocation[N1], from the Sheep Strength problem.
- **Week 2:** the scatter diagram, with its frame: title, labels, units.
- **Programming Weeks 7, 9 and 12:** functions, parallel lists and slices, and returning a tuple.
- **Computer science:** in data science, records like Baba's books are called **observational data**[N2]. Companies have huge amounts of it. But when they really need to know whether a change **causes** something, they run an experiment (an A/B test), with the computer as the cup.

## End of Statistics, Chapter 73

On Friday night, Zarak showed them the last part of the lab: before the ram, and after.

"Before the ram, more feed went with heavier lambs," he said. "And after the ram, more feed **still** went with heavier lambs. Almost the same slope. About 55 or 60 grams of lamb for every kilo of feed." He looked at Gulzar's side of the page. "And after the ram, the lambs were a tiny bit heavier, at the same feed. Thirty grams, maybe. So maybe the ram helped a little, Gulzar Sahib. But it's not the whole story."

"And the vet?" said Bibi.

"I can't tell. The vet and the ram came almost together. And Baba's care got better every year." He closed the notebook. "Forty years of books, and I still can't be sure it's the feed. Everything moved at once."

Baba was quiet for a while. Then he said: "Then how do you ever know?"

Zarak took the cup off the shelf. The cup with the lamb slips and the egg slips, from Week 13.

"You do what we told Gulzar," he said. "With the powder. You stop letting things change all together. This winter, you have eighteen ewes. Eighteen slips. Nine come out of the cup, and those nine get extra feed. The other nine get what they always get. Same field. Same ram. Same vet. Same Baba. The only difference is the feed, and the cup chose it, not you."

"Not me?"

"You'd choose the ewes you like best," said Zarak. "Everybody would. The cup doesn't like anybody."

Baba looked at the cup. Then at the eleven books on the table.

"My father," he said slowly, "would have said I'd gone mad. Feeding sheep by lottery."

"Your father," said Bibi, "would have wanted to know."

Baba didn't answer that. But the next morning, he walked down to the bazaar on his own, and came back with a new book, a twelfth one, with a green cover. He gave it to Zarak, without a word, and went out to the sheep.

On the first page, in his best handwriting, Zarak wrote: **Winter 2026. The feed experiment. 18 ewes. The cup.**

---

## A word for you before you sleep

Today you used everything from this week on real data: forty years of feed and lambs. r = 0.975, and a line that fits almost perfectly. And then you did the most important thing a statistician can do: you asked what else could explain it, and found that the years themselves were a lurking variable. You held the ram still by splitting the data. And you saw the only real answer to "is it the cause?": an experiment, with the cup. Tomorrow: 20 practice problems.

---

## Notes (hard words explained)

- **[N1] Random allocation:** using chance (the cup, a coin, `random.shuffle`) to decide which things get which treatment. It makes the two groups alike in everything else, on average, even the things you didn't think of.
- **[N2] Observational data:** data you collect by **watching** what happens, without changing anything, like Baba's books. It can show that things go together, but it can't easily show what causes what. An **experiment** changes one thing on purpose, and watches what happens.
