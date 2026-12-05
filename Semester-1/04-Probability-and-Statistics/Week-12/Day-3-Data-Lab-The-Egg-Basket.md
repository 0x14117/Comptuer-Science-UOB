# Statistics Week 12, Day 3: Data Lab: The Egg Basket

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, squared paper, a calculator, the [Normal Table](Normal-Table.md), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** working backwards: from a probability to a value with x = μ + zσ; the middle 95% (μ ± 1.96σ); finding an unknown mean or SD.
- **Today:** a real data set: the weights of 100 of Bibi's eggs. Is it a bell? Does the 68–95–99.7 rule work? How many small, medium and large eggs does the normal model predict? And `normal.py`, which checks your work, works out the table by itself, and builds Sir Javed's board with nails out of random numbers.
- **Tomorrow:** 20 practice problems.

## Our story: Small, medium, large (Statistics, Chapter 58)

After the inspector, Haji Rahim started thinking in grams.

He thought in grams about sugar, and then about rice, and then, one morning, about eggs. Bibi had sold him her eggs for years, at thirty rupees each, big or small, the same price. Now he had a new idea, and a new sign, written by his grandson in careful letters:

**EGGS. SMALL (under 50 g): Rs 25. MEDIUM: Rs 30. LARGE (over 60 g): Rs 36.**

Bibi read the sign twice, standing in the bazaar with her basket, and came home cross.

"Twenty-five rupees," she said, "for a small egg. As if the hen did it on purpose."

"But thirty-six for a large one," said Zarak.

"And how many large ones do I have?" said Bibi. "Does anybody know? Does Haji Rahim know?" She put the basket down on the table, hard enough to make Zarak worry about the eggs. "He knows. That's why he made the sign."

Zarak didn't think Haji Rahim was that clever. But he didn't know the answer either.

So for eleven days, every egg Bibi's ten hens laid went onto Chacha's digital scale before it went into the basket. Zarak wrote down each weight, in grams, in a column in his notebook. Shahzeb held the eggs. Shahzeb dropped one egg (not counted). On the twelfth morning, there were a hundred numbers.

"Now," said Bibi. "Is it better for me, or worse?"

"Give me one evening," said Zarak.

> **Big question for you:** Bibi's hens don't choose how big their eggs are, but now the size changes the price. Is it fair to pay by size, when the seller can't control it? Think of other things that are paid for by size or weight, by quality, or by the piece. Which way seems fairest to you, and why?

---

## How to work today

1. **Draw the data first.** A histogram tells you if a normal model is sensible before you do any calculation.
2. For every normal probability: **sketch, shade, standardise, table, sentence**.
3. When you go backwards, write "**area to the left = ...**" first.
4. Compare the model with the data, and say whether it's close enough.
5. Finish every task with **sentences in words**.

---

## The data

Bibi's eggs, in grams, in the order they were laid (10 a row):

```
49, 58, 63, 52, 49, 53, 51, 55, 61, 62
53, 50, 57, 47, 50, 60, 64, 53, 53, 55
55, 54, 64, 53, 55, 53, 53, 54, 52, 53
44, 56, 63, 54, 62, 63, 54, 51, 59, 56
61, 58, 46, 55, 51, 62, 52, 56, 56, 57
53, 65, 49, 62, 54, 63, 60, 52, 56, 57
60, 56, 51, 66, 59, 60, 65, 63, 57, 45
60, 63, 56, 55, 58, 54, 63, 48, 56, 59
63, 56, 63, 59, 63, 55, 44, 56, 54, 55
52, 57, 58, 55, 53, 59, 57, 61, 48, 50
```

To save you time: **Σx = 5600** and **Σx² = 316 126**.

The same 100 weights, **in order** from lightest to heaviest:

```
44 44 45 46 47 48 48 49 49 49   50 50 50 51 51 51 51 52 52 52
52 52 53 53 53 53 53 53 53 53   53 53 54 54 54 54 54 54 54 55
55 55 55 55 55 55 55 55 56 56   56 56 56 56 56 56 56 56 57 57
57 57 57 57 58 58 58 58 59 59   59 59 59 60 60 60 60 60 61 61
61 62 62 62 62 63 63 63 63 63   63 63 63 63 63 64 64 65 65 66
```

---

## Task 1: Is it a bell? (15 minutes)

(a) Use the ordered list to make a frequency table with classes 40 ≤ w < 45, 45 ≤ w < 50, 50 ≤ w < 55, 55 ≤ w < 60, 60 ≤ w < 65, 65 ≤ w < 70.
(b) Draw the histogram on squared paper. (All classes are the same width, so you can use frequency for the height.)
(c) Find the median (the 50th and 51st values in the ordered list).
(d) Describe the shape in one or two sentences. Is it roughly a bell? Is the mean close to the median? Is a normal model sensible?

---

## Task 2: Mean, SD, and the 68–95–99.7 rule (15 minutes)

(a) Find the mean: Σx ÷ 100.
(b) Find the SD: σ = √(Σx² ÷ 100 − mean²). Round to 1 decimal place.
(c) Using mean 56 and SD 5: between which two weights should about 68% of the eggs be? 95%? 99.7%?
(d) Count from the ordered list: how many eggs are between 51 and 61 g (including both)? Between 46 and 66 g? Between 41 and 71 g?
(e) Write two sentences: does the 68–95–99.7 rule work for Bibi's eggs?

---

## Task 3: Small, medium, large (15 minutes)

Use the model **X ~ N(56, 5²)**.

(a) Find P(X < 50) (small) and P(X > 60) (large). Then P(medium) = 1 − P(small) − P(large).
(b) Multiply each by 100 to get the expected number of eggs. Count the real ones (small: under 50; large: over 60; medium: the rest). Make a table: grade, observed, expected.
(c) Under the new sign, find the **expected price of one egg**: Rs 25 × P(small) + Rs 30 × P(medium) + Rs 36 × P(large). (This is E(X) from Week 10.)
(d) Bibi's ten hens lay about 9 eggs a day. Is the new sign better or worse for Bibi than the old Rs 30 for every egg? By about how much a month (30 days)? Write a sentence for Bibi.

---

## Task 4: Going backwards (10 minutes)

(a) Haji Rahim thinks about adding a fourth grade: **jumbo**, for the heaviest 5% of eggs. Using N(56, 5²), what weight is the line? How many of Bibi's 100 eggs are above it? How many does the model say?
(b) Bibi wants to keep the lightest 10% at home for the family, rather than sell them for Rs 25. Below what weight should she keep them? How many of the 100 are below that weight?
(c) Between which two weights are the middle 95% of Bibi's eggs, according to the model? (μ ± 1.96σ.)

---

## Task 5: Let Python check (20 minutes)

There's no `math` module yet in Programming, so we write **e** and **π** ourselves. The program uses three things you know: a **function** (Programming Week 7), **lists** (Week 9), and a **dictionary** to count, with `.get(key, 0) + 1` (Week 12). It also works out the **normal table by itself**, by adding up the areas of 1000 thin rectangles under the bell, the way you found areas in Week 11.

Type this in Thonny, and save it as `normal.py`:

```python
# normal.py
# Bibi's eggs against the normal distribution, and a board with nails.
import random

E = 2.718281828459045
PI = 3.141592653589793


def bell(z):
    # the height of the standard normal curve at z
    return E ** (-z * z / 2) / (2 * PI) ** 0.5


def phi(z):
    # the area to the left of z: 1000 thin rectangles, from -5 up to z
    width = (z + 5) / 1000
    area = 0
    for i in range(1000):
        middle = -5 + (i + 0.5) * width
        area = area + bell(middle) * width
    return area


# Part 1: Bibi's 100 eggs (grams)
eggs = [49, 58, 63, 52, 49, 53, 51, 55, 61, 62,
        53, 50, 57, 47, 50, 60, 64, 53, 53, 55,
        55, 54, 64, 53, 55, 53, 53, 54, 52, 53,
        44, 56, 63, 54, 62, 63, 54, 51, 59, 56,
        61, 58, 46, 55, 51, 62, 52, 56, 56, 57,
        53, 65, 49, 62, 54, 63, 60, 52, 56, 57,
        60, 56, 51, 66, 59, 60, 65, 63, 57, 45,
        60, 63, 56, 55, 58, 54, 63, 48, 56, 59,
        63, 56, 63, 59, 63, 55, 44, 56, 54, 55,
        52, 57, 58, 55, 53, 59, 57, 61, 48, 50]

n = len(eggs)
mean = sum(eggs) / n
total = 0
for w in eggs:
    total = total + (w - mean) ** 2
sd = (total / n) ** 0.5
print("Eggs:", n, " Mean:", round(mean, 1), "g  SD:", round(sd, 2), "g")

# Part 2: count the grades with a dictionary
grades = {}
for w in eggs:
    if w < 50:
        grade = "small"
    elif w <= 60:
        grade = "medium"
    else:
        grade = "large"
    grades[grade] = grades.get(grade, 0) + 1

p_small = phi((50 - mean) / sd)
p_large = 1 - phi((60 - mean) / sd)
p_medium = 1 - p_small - p_large
model = {"small": p_small, "medium": p_medium, "large": p_large}

print()
print("Grade    Observed  Normal model")
for grade in ["small", "medium", "large"]:
    print(grade, "  ", grades[grade], "      ", round(n * model[grade], 1))

# Part 3: a board with nails (12 rows, 500 grains)
print()
slots = {}
for grain in range(500):
    slot = 0
    for row in range(12):
        slot = slot + random.randint(0, 1)    # 0 = left, 1 = right
    slots[slot] = slots.get(slot, 0) + 1

for slot in range(13):
    count = slots.get(slot, 0)
    print(slot, "  ", count, "  ", "*" * (count // 4))
```

Run it. Parts 1 and 2 are always the same; Part 3 changes a little each time. You should see something like:

```
Eggs: 100  Mean: 56.0 g  SD: 5.03 g

Grade    Observed  Normal model
small    10        11.6
medium    68        67.1
large    22        21.3

0    0
1    2
2    7    *
3    34    ********
4    58    **************
5    97    ************************
6    109    ***************************
7    102    *************************
8    56    **************
9    22    *****
10    13    ***
11    0
12    0
```

(The model numbers are a little different from your Task 3, because the program uses the SD 5.03, not 5.)

(a) Do Parts 1 and 2 match your Tasks 2 and 3?

(b) Add `print(round(phi(1.2), 4), round(phi(1.96), 4), round(phi(0), 4))` at the end. Compare with the table. Then change **both** 1000s in `phi` to **10**. What happens to the answers? Why? (Calculus Week 13 will tell you more.)

(c) In Part 3, which slot is usually the tallest? Why that one? (Hint: each grain makes 12 left-or-right bounces, like B(12, ½) from Week 10. What is its mean?)

(d) Change the board to **24 rows**: `range(24)` for the rows, and `range(25)` for the slots. Run it. Where is the peak now? Is the hill wider or narrower, compared with the number of slots?

(e) Change `range(500)` to `range(5000)`, and `count // 4` to `count // 40`. Run it a few times. Is the hill smoother? Why do more grains make a smoother bell?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: frequency table; histogram; median; shape described | 2 |
| Task 2: mean and SD; the three ranges; counts; sentences | 2 |
| Task 3: three probabilities; observed and expected; expected price; sentence for Bibi | 2 |
| Task 4: jumbo line; Bibi's 10% line; middle 95%; counts compared | 2 |
| Task 5: `normal.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Drew the histogram of 100 eggs, and found the median.
- [ ] Found the mean and SD, and checked the 68–95–99.7 rule by counting.
- [ ] Compared small, medium and large with the normal model, and found the expected price of an egg.
- [ ] Found the jumbo line and Bibi's 10% line, and counted.
- [ ] Typed and ran `normal.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Predict, then count.** Today you used a model to **predict** (11.5 small eggs, 21.2 large), and then **counted** the real data (10 and 22). That's how you trust a model: not because a book says so, but because it predicted something you could check, and it was close. When a model's predictions are close on the data you have, you can use it, carefully, on data you don't have yet: tomorrow's eggs.

## Study tip

**Weigh something at home.** Use any kitchen scale. Weigh 20 of the same thing: eggs, potatoes, onions, apples. Find the mean and SD on your calculator. Then use N(mean, SD²) to predict how many should be more than 1 SD above the mean (about 3), and count. You'll start to see bells everywhere.

---

## Connections: how today links to everything else

- **Days 1 and 2:** the normal distribution, forwards and backwards, tested on real data.
- **Week 2:** histograms. **Week 4:** the SD from Σx². **Week 10:** expected value (Task 3c) and B(12, ½) (Task 5c).
- **Week 11:** wolf sticks against the Poisson. Today, eggs against the normal. Same idea: predict, then count.
- **Programming Weeks 7, 9 and 12:** functions, lists, and counting with a dictionary.
- **Calculus Week 13:** the definite integral as the limit of thin rectangles: exactly what `phi` does.

## End of Statistics, Chapter 58

At dinner, Zarak put his notebook next to Bibi's plate.

"Under the old way," he said, "thirty rupees an egg. Under the new sign, if your eggs keep coming like these hundred, about thirty rupees and seventy paisa[N1]. A bit better."

Bibi looked at the numbers. "How much better?"

"About nine eggs a day. Six rupees a day, maybe. About two hundred rupees a month."

"Two hundred rupees," said Bibi, "for weighing every egg on Chacha's scale."

"Haji Rahim weighs them, not you. You just sell them."

Bibi thought about that. "So the sign is fair."

"For your hens, the sign is fair. Your hens lay big eggs." Zarak turned the page to his histogram. "Twenty-two large ones out of a hundred. Only ten small."

Bibi studied the histogram for a while, the way Baba studied his sticks. Then she looked out of the window, towards the hen house, where ten hens were asleep on a pole in the dark, not knowing that they had been weighed.

"It's the brown one," she said. "With the white neck. Hers are always the biggest. I knew that before your numbers."

"Then my numbers agree with you."

"Of course they do," said Bibi.

The next morning, Shahzeb made a sign for the hen house, in chalk, on a piece of slate: **LARGE EGGS HERE (BROWN ONE)**.

---

## A word for you before you sleep

Today you took 100 real measurements and checked them against the normal model: the histogram, the 68–95–99.7 rule, the grades, and going backwards. You used the model to answer a real question about money, and you built a board with nails out of random numbers, and saw the bell appear by itself. Tomorrow, 20 problems to practise everything.

---

## Notes (hard words explained)

- **[N1] Paisa:** a hundredth of a rupee. (Plural: paisa or paise.) Paisa coins aren't used any more, but people still say "seventy paisa" when they work out prices.
