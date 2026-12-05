# Statistics Week 3, Day 1: Mean, Median and Mode

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a calculator, a 30 cm ruler and about 10 coins of the same kind (for one experiment)

---

## Yesterday, today, tomorrow

- **Last week:** tables and charts: pictures of data, and how they can mislead.
- **Today:** **averages**: one number to stand for a whole group. The **mean**, the **median** and the **mode**: how to find each one, what each one means, and how one unusual value can fool the mean.
- **Tomorrow:** averages from **frequency tables** and **grouped data**, **weighted** means, and how to **choose** the right average.

## Our story: The landlord at the tea stall (Statistics, Chapter 11)

On Monday, Sir Javed told them a story about Ustad Gul's tea stall.

"Nine men are drinking tea at Ustad Gul's," he said. "Labourers, a driver, a shopkeeper, a teacher. Their monthly incomes, in thousands of rupees: 25, 28, 30, 30, 32, 35, 38, 40, 45." He wrote them on the board. "What's the average income at the tea stall?"

They added them up: 303 thousand. Divided by 9: about **33.7 thousand rupees** a month.

"Good. Sounds about right for a tea stall in Daggar." Sir Javed smiled. "Now a big car stops outside. A landlord from Swat gets out. He owns three hundred acres of orchards. He walks in and orders a cup of tea. His income is nine hundred thousand rupees a month." He added **900** to the list. "Now. What's the average income at the tea stall?"

They added it up again: 1203 thousand. Divided by 10: **120.3 thousand** a month.

The class laughed. Imran said, "So everyone at the tea stall just got four times richer, Sir?"

"According to the average, yes." Sir Javed put the marker down. "Not one of the nine men has a single rupee more in his pocket. But a newspaper could print: 'Average income at Daggar tea stall: 120 thousand rupees!' And every word would be true."

Zarak was writing it all down, and thinking about lambs.

Baba wanted to know if the lambs were **bigger**. Not one lamb: the whole flock. Last week, Zarak had drawn them as pictures, and the picture had moved to the right. But Baba would want a **number**. "How much bigger?" he'd say. "In kilos."

An average. One number for the old lambs, one for the new. Subtract.

But now, after the landlord, he wasn't sure which average to trust.

"There are three kinds of average," said Sir Javed, as if he'd heard him. "Each one tells the truth in a different way. Today you'll meet all three. And you'll learn which one the landlord can't fool."

> **Big question for you:** One rich man walked into the tea stall, and the "average" person became four times richer, without anyone's life changing. When you hear "the average Pakistani earns..." or "the average student scores...", who do you picture? Does that person really exist? Can an "average" describe a group in which nobody is average?

---

## Today's goals

1. Find the **mean** of a list, and explain it as **sharing out equally** and as a **balance point**.
2. Find the **median** of a list with an odd or even number of values.
3. Find the **mode** (or modes) of a list, and know when there's no mode.
4. Explain why the mean is pulled by **outliers**, and the median isn't.
5. Use **Σ** (sigma) notation for a sum, and write the mean as a formula.
6. Find all three averages of the old and new flock books, and say what they mean.

---

## Part 1: The mean

The **mean** **[N1]** is what most people call "the average". Add up all the values, and divide by how many there are.

**mean = (sum of the values) ÷ (number of values)**

### Worked example 1: the tea stall

```
Incomes (thousand Rs): 25, 28, 30, 30, 32, 35, 38, 40, 45
Sum: 25 + 28 + 30 + 30 + 32 + 35 + 38 + 40 + 45 = 303
Number of values: 9
Mean: 303 ÷ 9 = 33.666... ≈ 33.7
```

**In words:** "The mean monthly income of the nine men at the tea stall is about 33.7 thousand rupees."

### The mean as sharing out

If all nine men put their incomes in one pile, and shared it out **equally**, each would get 33.7 thousand. That's what the mean is: the **fair share**.

Laila's 20 families had 74 children (Week 2, B10). Shared out equally: 74 ÷ 20 = **3.7 children per family**. No family has 3.7 children. The mean doesn't have to be a value anyone actually has.

### The mean as a balance point

Here's an experiment. Take a 30 cm ruler, and put coins on it at 2 cm, 3 cm, 7 cm and 8 cm (one coin at each). Where can you balance the ruler on your finger?

The mean of 2, 3, 7, 8 is (2 + 3 + 7 + 8) ÷ 4 = 20 ÷ 4 = **5**. Put your finger under the 5 cm mark. It balances. (If your ruler is heavy, it's not perfect, but it's close.)

Now move the 8 cm coin to 28 cm. The mean is (2 + 3 + 7 + 28) ÷ 4 = 40 ÷ 4 = **10**. The balance point jumps to 10 cm, even though three of the coins didn't move. One far-away coin pulls the balance point a long way. That's the landlord at the tea stall.

### Sigma notation

Mathematicians write "add them all up" with the Greek capital letter **Σ** **[N2]** (sigma, the Greek S, for **S**um). If the values are called x:

- **Σx** means "the sum of all the x values".
- **n** means the number of values.
- The mean is written **x̄** **[N3]** (said "x bar").

**x̄ = Σx ÷ n**

For the tea stall: Σx = 303, n = 9, x̄ = 303 ÷ 9 ≈ 33.7.

---

## Part 2: The median

The **median** **[N4]** is the **middle** value, when the values are **in order**. Half the values are below it, half above.

### Odd number of values: one middle

**Step 1:** sort the values. **Step 2:** find the middle one. With n values, the middle is at position **(n + 1) ÷ 2**.

### Worked example 2: the tea stall's median

```
Sorted: 25, 28, 30, 30, 32, 35, 38, 40, 45
n = 9. Middle position: (9 + 1) ÷ 2 = 5th
The 5th value: 32
```

**Median = 32 thousand.** Four men earn less, four earn more.

### Even number of values: two middles

With an even number of values, there are **two** in the middle. The median is **halfway between them** (their mean).

### Worked example 3: the landlord arrives

```
Sorted: 25, 28, 30, 30, 32, 35, 38, 40, 45, 900
n = 10. Middle positions: (10 + 1) ÷ 2 = 5.5, so between the 5th and 6th
5th = 32, 6th = 35. Median = (32 + 35) ÷ 2 = 33.5
```

| | Mean | Median |
|---|---|---|
| Nine men | 33.7 | 32 |
| Nine men + landlord | **120.3** | **33.5** |

The landlord pushed the mean up by 87 thousand. He pushed the median up by **1.5** thousand. The median only cares about **position** (which value is in the middle), not about how far away the end values are. The landlord counts as "one more on the high side", no matter how rich he is.

We say the median is **resistant** **[N5]** to outliers, and the mean is **not**.

> 💭 **Pause and think:** Newspapers often report the **median** house price, or the **median** income, rather than the mean. After the landlord, can you see why? Which one better describes the "typical" person?

---

## Part 3: The mode

The **mode** **[N6]** is the value that appears **most often**.

### Worked example 4: modes

- Tea stall incomes: 25, 28, **30**, **30**, 32, 35, 38, 40, 45. The mode is **30** (it appears twice; everything else once).
- Shoe sizes sold in one day at a shop: 40, 41, 41, 42, 42, 42, 43, 44. The mode is **42**. (The shopkeeper cares about the mode: it's the size to order most of.)
- Favourite colours: red, blue, blue, green, blue, red. The mode is **blue**.

**Three special cases:**

1. **No mode:** if every value appears once (2, 5, 7, 9), there's no mode. (Some books say "every value is a mode", which comes to the same thing: the mode tells you nothing.)
2. **Two modes (bimodal):** 3, 4, 4, 6, 7, 7: both 4 and 7 appear twice. The modes are **4 and 7**.
3. **Categorical data:** the mode is the **only** average you can use for nominal data. (You can't find the mean colour or the median colour.)

---

## Part 4: Baba's question, in numbers

Now the flock books. (Sorted lists from Week 2.)

### The old book (12 lambs)

```
Sorted: 2.6 2.8 3.0 3.1 3.2 3.3 3.4 3.5 3.6 3.8 3.9 4.0

Mean:   Σx = 40.2,  n = 12,  x̄ = 40.2 ÷ 12 = 3.35 kg
Median: n = 12, between the 6th and 7th: (3.3 + 3.4) ÷ 2 = 3.35 kg
Mode:   every value appears once: no mode
```

### This spring (20 lambs)

```
Sorted: 2.9 3.2 3.3 3.4 3.5 3.6 3.7 3.8 3.9 3.9
        4.0 4.0 4.1 4.1 4.2 4.3 4.4 4.5 4.6 4.8

Mean:   Σx = 78.2,  n = 20,  x̄ = 78.2 ÷ 20 = 3.91 kg
Median: n = 20, between the 10th and 11th: (3.9 + 4.0) ÷ 2 = 3.95 kg
Mode:   3.9, 4.0 and 4.1 each appear twice: three modes (not very useful)
```

### The answer, so far

| | Old book | This spring | Difference |
|---|---|---|---|
| Mean | 3.35 kg | 3.91 kg | **+0.56 kg** |
| Median | 3.35 kg | 3.95 kg | **+0.60 kg** |

**In words:** "This spring's lambs weighed, on average, about **0.56 kg more** than the lambs in the old book: about 17% heavier. The median tells the same story (0.60 kg more), so the difference isn't caused by one or two unusual lambs."

That last sentence matters. When the mean and median **agree**, the data is fairly symmetric, with no big outliers pulling the mean. If the mean had said +0.56 and the median +0.05, you'd suspect one giant lamb.

(But remember Week 1: different scales, different feed, only one year each. The numbers describe these two pages. Whether they describe **forty years of change** is a question for later weeks.)

---

## Part 5: How mean and median show the shape

Compare the mean and the median, and you learn the **shape** without drawing it:

| Shape | Mean and median | Why |
|---|---|---|
| **Symmetric** | mean ≈ median | the two sides balance |
| **Skewed right** (tail to the right) | mean **>** median | the tail of big values pulls the mean up |
| **Skewed left** (tail to the left) | mean **<** median | the tail of small values pulls the mean down |

The landlord made the tea stall incomes very skewed right: mean 120.3, median 33.5.

---

## Summary (read twice)

- **Mean** x̄ = Σx ÷ n: add up, divide by how many. The **fair share**, and the **balance point**. Pulled by outliers.
- **Median:** sort, take the **middle** (position (n + 1) ÷ 2); for even n, halfway between the two middles. **Resistant** to outliers.
- **Mode:** the most common value. Can be none, one, or several. The only average for **nominal** data.
- **Σ** means "add them all up". **n** is the number of values. **x̄** is the mean.
- Mean ≈ median: symmetric. Mean > median: skewed right. Mean < median: skewed left.
- **The flock:** mean 3.35 → 3.91 kg (+0.56); median 3.35 → 3.95 (+0.60). They agree.

## Checklist: tick when done

- [ ] Found the mean, median and mode of the tea stall incomes, with and without the landlord.
- [ ] Did the ruler-and-coins balance experiment.
- [ ] Can write the mean with Σ, n and x̄.
- [ ] Can find the median for odd and even n.
- [ ] Can explain why the median is resistant and the mean isn't.
- [ ] Found all three averages of both flock books, and wrote the answer in words.
- [ ] Did the revision questions.

## Skill tip

**Check your mean is in the middle.** A mean must always be between the smallest and largest values. If your lambs weigh 2.6 to 4.0 kg and you get a mean of 33.5, you've slipped a decimal point. If you get 1.2, you've divided by the wrong number. Ten seconds of "does this make sense?" catches most arithmetic mistakes.

## Study tip

**Find averages in the news.** This week, every time you hear "average" (on TV, in the newspaper, in a WhatsApp forward), ask: is that the mean or the median? Usually, they don't say. Then ask: could one landlord be hiding in it?

---

## Revision questions

1. Find the mean, median and mode: (a) 4, 7, 2, 9, 7, 5, 8 (b) 12, 15, 11, 18, 14, 16 (c) 3, 3, 5, 6, 6, 9
2. The weights (kg) of 5 bags of flour: 10.1, 9.8, 10.0, 10.3, 9.8. Find the mean and median. Is the mill filling the bags fairly?
3. The mean of 6 numbers is 8. What is their sum? If one more number, 15, is added, what's the new mean?
4. Five students scored 12, 15, 14, 13 and 46 on a test. (a) Find the mean and the median. (b) Which one better describes a "typical" student? Why?
5. What is the mode of these favourite fruits: mango, apple, mango, banana, apple, mango, orange? Why can't you find the mean or median?
6. Write the mean of 3, 5, 8, 12 using Σ, n and x̄.
7. A data set has mean 45 and median 30. Is it symmetric, skewed right or skewed left? Give an example of data like this.

## Homework

1. **Ten heights.** Measure the height (cm) of ten people at home or in your street (or use ten ages if heights are hard). Find the mean, median and mode. Is the mean close to the median? What does that tell you about the shape?
2. **Be the landlord.** Add one very large value to your list from homework 1 (an imaginary giant: 250 cm, or a 120-year-old). Recalculate the mean and median. How much did each change?

---

## Connections: how today links to everything else

- **Week 2:** the shapes you drew: now the mean and median measure their centre.
- **Week 4:** spread: the average says where the centre is; spread says how far the values are from it.
- **Calculus Week 1:** order of operations: add first, **then** divide. (2 + 3 + 7 + 8 ÷ 4 is not the mean!)
- **Programming:** in Week 9 (lists), you'll write `sum(lst) / len(lst)` and a function for the median.
- **Physics (Semester 2):** the balance point of the coins is the **centre of mass**: the same idea.

## End of Statistics, Chapter 11

That evening, Zarak told Baba the number.

"Fifty-six grams in every hundred... no. Half a kilo. Point five six kilograms. On average, this spring's lambs are half a kilo heavier than the ones in your first book."

Baba was quiet for a moment, doing the arithmetic in his head. "Half a kilo," he said. "On a lamb of three and a half kilos." He nodded slowly. "That's a lot."

"About seventeen percent."

"Seventeen in a hundred." Baba turned the number over in his mind, the way he turned over a stone before putting it in his bag. "Is that the mean or the... other one?"

Zarak stared at him. "How do you know about the median?"

"Laila told me," said Baba, with dignity. "At lunch. About the landlord at the tea stall." He looked at Zarak sternly. "So. Is there a landlord among my lambs?"

Zarak laughed. "No, Baba. The median says the same thing. Point six. No landlord."

"Good," said Baba. "I don't want any landlords in my flock." And he went back to his tea, entirely satisfied.

---

## A word for you before you sleep

Three averages, and three ways of telling the truth about a group: the fair share (mean), the middle (median), and the most common (mode). You saw how one landlord can fool the mean but not the median, and you gave Baba his first real number: half a kilogram. Tomorrow, averages from tables, and how to choose the right average for the right job.

---

## Notes (hard words explained)

- **[N1] Mean:** the sum of the values divided by how many there are. The "fair share".
- **[N2] Σ (sigma):** the Greek capital letter S, meaning "add them all up".
- **[N3] x̄ (x bar):** the symbol for the mean of a sample of x values.
- **[N4] Median:** the middle value when the values are in order.
- **[N5] Resistant:** not much changed by a few extreme values (outliers).
- **[N6] Mode:** the value (or category) that appears most often.
- **Bimodal:** having two modes.
- **Acre:** a unit of land area, about 4047 square metres.
