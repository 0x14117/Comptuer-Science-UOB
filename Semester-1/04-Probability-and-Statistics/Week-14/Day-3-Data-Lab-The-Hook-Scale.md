# Statistics Week 14, Day 3: Data Lab: The Hook Scale

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a calculator, the [Normal Table](../Week-12/Normal-Table.md), Thonny, the file [flock-book.csv](../data/flock-book.csv)

---

## Yesterday, today, tomorrow

- **Yesterday:** critical values, Type I and Type II errors, tests for a proportion and for two means. The lambs on trial: z = 3.46, p < 0.001. And Bibi's question: on which scale?
- **Today:** put the **hook scale** on trial. Then decide, as honestly as you can, Baba's big question. And `test.py`, which reads the flock book from a file and does the whole test a new way: by **shuffling**.
- **Tomorrow:** 20 practice problems.

## Our story: The brass cards (Statistics, Chapter 68)

On Tuesday afternoon, Zarak and Baba walked down to the bazaar together, which they almost never did, and stood in front of Haji Rahim's shop, looking up at the hook scale.

It hung from a beam above the door, where it had always hung: a round brass face, as big as a plate, with numbers to 20 kg and a black needle, and under it an iron hook on a thick spring. Haji Rahim came out, wiping his hands.

"You want to put my scale on trial," he said. He'd heard. Everybody had heard.

"Only the scale, Haji Sahib," said Baba. "Not you."

Haji Rahim laughed, and fetched a ladder.

Zarak had brought three bags of rice from home, which he'd weighed that morning on Chacha's digital scale, adding and taking out rice with a spoon until each was exactly right: **3.00 kg**, **3.50 kg** and **4.00 kg**. Lamb weights. He hung each bag on the hook eight times, taking it off and putting it back each time, and Baba read the needle (to the nearest 0.1 kg, as he always had), and Zarak wrote it down. Twenty-four readings.

Some were high. Some were low. Most were close.

While they worked, Haji Rahim went into the back of the shop and came out with a small wooden box.

"You'll want these," he said.

Inside were cards. Small, stiff, yellowed cards, each with a government stamp, a date, and a signature. **WEIGHTS AND MEASURES: INSPECTED. SPRING BALANCE, 20 KG. CORRECT.** One for every year, back to the oldest, which was so brown it was hard to read.

Zarak held it up to the light. **1986.**

"The inspector came every year until 2005," said Haji Rahim. "With his brass weights in a wooden case. He hung them on the hook and checked. If it was wrong, I had to fix it or stop using it." He tapped the oldest card. "It was never wrong."

Baba took the 1986 card from Zarak and looked at it for a long time. 1986. The year of the oldest book in the tin trunk.

"So it was a good scale then," he said quietly.

"It was checked then," said Zarak. "And we're checking it now."

> **Big question for you:** The inspector's cards were evidence from forty years ago, that nobody had thought to look for until today. Who keeps records like this in your family or your town? What records might be useful one day, for a question nobody has asked yet? Why is it worth keeping careful records, even when you don't know what they're for?

---

## How to work today

1. Write **H₀ and H₁** in symbols **and** words, before you calculate.
2. Use the **five steps** for every test.
3. Ask: **how was the data collected?** Same scale? Random?
4. A test says whether a difference is **real**. Say carefully what it does **not** say.
5. Finish every task with **sentences in words**.

---

## The data

**The hook scale test.** Each bag was weighed 8 times on the hook scale (kg):

| Bag (true weight) | Hook readings |
|---|---|
| A (3.00 kg) | 3.1, 3.0, 2.9, 2.6, 3.4, 2.6, 3.0, 3.1 |
| B (3.50 kg) | 3.2, 3.4, 3.6, 3.8, 3.4, 3.7, 3.3, 3.3 |
| C (4.00 kg) | 3.7, 4.1, 3.8, 3.9, 4.1, 3.9, 3.9, 4.0 |

**The flock book** (from Week 1, and in the file [flock-book.csv](../data/flock-book.csv)):

| Group | n | Mean (kg) | SD (kg) |
|---|---|---|---|
| This spring, all lambs | 20 | 3.91 | 0.48 |
| Old book, all lambs | 12 | 3.35 | 0.42 |
| This spring, ewe lambs | 11 | 3.60 | 0.38 |
| Old book, ewe lambs | 7 | 3.06 | 0.26 |

**From yesterday:** for all lambs, the standard error of the difference is **0.162 kg**.

---

## Task 1: How wrong is the hook? (15 minutes)

(a) For each of the 24 readings, find the **error** d = hook reading − true weight. (For example, bag A's first reading: 3.1 − 3.00 = +0.1.)
(b) Check: Σd = −1.2 and Σd² = 1.02. Find the mean error d̄ and the SD of the errors (σ = √(Σd² ÷ 24 − d̄²)).
(c) Which bag's readings were the most spread out? Does the hook seem better at some weights than others?

---

## Task 2: Is the hook biased? (10 minutes)

If the hook is **unbiased**, its errors have mean 0. Test this, at the 5% level.

(a) Write H₀ and H₁. One tail or two? Why? (Think: did we have a reason, before weighing, to expect it to read high, or low?)
(b) Find the standard error and z. (Use σ = 0.2 and n = 24.)
(c) Find the p-value, and write your conclusion in words.
(d) Haji Rahim's brass cards say the hook was checked every year from 1986 to 2005. How does that help answer Bibi's question about forty years ago?

---

## Task 3: The worst case (15 minutes)

A test that doesn't reject H₀ doesn't prove the hook is perfect. So let's be careful, and find the **worst** it could be.

(a) Find a 95% confidence interval for the hook's mean error.
(b) The worst case for Baba is that the hook reads **low** by as much as your interval allows. If the old lambs were all really heavier by that much, what would the difference between the old and new means be?
(c) Redo yesterday's two-sample test with that smaller difference (SE = 0.162). Is it still significant at 5%? At 1%?
(d) Write two or three sentences: is the difference between the old lambs and the new ones explained by the scale?

---

## Task 4: Ewes against ewes (10 minutes)

In Week 3, Chacha had a theory: "There are more rams now, and rams are heavier. That's all it is." (The new book has 9 rams in 20; the old book had 5 in 12.) To be fair, compare **ewe lambs** with **ewe lambs**.

(a) Write H₀ and H₁ for the ewe lambs (Baba's claim: heavier now).
(b) Find the SE of the difference: √(0.38²/11 + 0.26²/7). Then z and the p-value.
(c) Does Chacha's theory explain the difference? Write a sentence.

---

## Task 5: Let Python check, by shuffling (20 minutes)

Here's a different way to do a test, without any formula. **If nothing had changed**, then the labels "old" and "new" don't matter: they're just names stuck on 32 lamb weights. So: mix all 32 weights together, deal them out at random into a "new" pile of 20 and an "old" pile of 12, and see how big the difference is. Do it 10 000 times. **How often** is the fake difference as big as the real one? That's the p-value.

First, **copy** the file `flock-book.csv` into the same folder as your program (Programming Week 13: Python looks for files in the program's own folder). Then type this in Thonny, and save it as `test.py`:

```python
# test.py
# Are the new lambs heavier? A test by shuffling.
import random

old = []
new = []
with open("flock-book.csv") as f:
    f.readline()                      # skip the header line
    for line in f:
        parts = line.strip().split(",")
        book = parts[0]
        weight = float(parts[5])
        if book == "old":
            old.append(weight)
        else:
            new.append(weight)

difference = sum(new) / len(new) - sum(old) / len(old)
print("Old lambs:", len(old), " New lambs:", len(new))
print("Real difference in means:", round(difference, 2), "kg")

# If nothing had changed, "old" and "new" would just be labels.
# So mix all the weights together, and deal them out again at random.
everyone = old + new
shuffles = 10000
as_big = 0
for s in range(shuffles):
    random.shuffle(everyone)
    fake_new = everyone[:len(new)]
    fake_old = everyone[len(new):]
    fake_difference = sum(fake_new) / len(fake_new) - sum(fake_old) / len(fake_old)
    if fake_difference >= difference:
        as_big = as_big + 1

print("Shuffles with a difference as big as the real one:", as_big, "out of", shuffles)
print("p-value about", as_big / shuffles)
```

(`everyone[:len(new)]` is a **slice**, Programming Week 9: the first 20 items. `everyone[len(new):]` is the rest.)

Run it. The shuffles change each time. You should see something like:

```
Old lambs: 12  New lambs: 20
Real difference in means: 0.56 kg
Shuffles with a difference as big as the real one: 15 out of 10000
p-value about 0.0015
```

(a) Run it three times. Write down the p-values. How do they compare with yesterday's z-test (p < 0.001)? Is the conclusion the same?

(b) In your own words, explain why shuffling the labels shows "what would happen if nothing had changed".

(c) **Ewes only.** Just after `weight = float(parts[5])`, add these two lines (with the same indent):
```python
        if parts[3] != "F":
            continue
```
(`continue` skips to the next line of the file.) Run it. What's the p-value now? Does it agree with Task 4?

(d) **The worst case.** Take out the two lines from (c). Then change `old.append(weight)` to `old.append(weight + 0.13)`, as if the hook had read every old lamb 0.13 kg too low. Run it. Is the result still significant at 5%? Does it agree with Task 3(c)?

(e) Change `shuffles = 10000` to `shuffles = 100000`. Does the p-value change much from run to run now? Why?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: 24 errors; mean and SD; which bag was most spread out | 2 |
| Task 2: H₀ and H₁; z; p-value; conclusion; the brass cards | 2 |
| Task 3: CI for the error; worst-case difference; new test; sentences | 2 |
| Task 4: ewes test; z and p; Chacha's theory | 2 |
| Task 5: `test.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found the hook scale's 24 errors, their mean and SD.
- [ ] Tested the hook for bias, and wrote the conclusion.
- [ ] Found the worst case, and redid the lamb test with it.
- [ ] Compared ewe lambs with ewe lambs.
- [ ] Copied `flock-book.csv`, typed and ran `test.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Attack your own result.** A good statistician doesn't stop at "p < 0.001". She asks: what else could explain this? Then she tests **that** (the hook scale; more rams). If the result survives every attack you can think of, you can trust it. If it doesn't, you've saved yourself from a mistake. Today, the lamb result survived two attacks.

## Study tip

**Two ways to the same answer.** Today you found the p-value two ways: with a formula (z and the table) and by shuffling (Python). They agreed. When you're unsure of an answer in statistics, find a second way to get it: a formula and a simulation, a test and a confidence interval, a calculation and a sketch. If they agree, you can be confident. If they don't, find out why.

---

## Connections: how today links to everything else

- **Week 1:** measurement bias: the bazaar hook scale and Chacha's digital scale. Fourteen weeks later, tested.
- **Week 3:** Chacha's "more rams" theory, and the ewe/ram split.
- **Week 4:** the hook scale: "imprecise, but not biased", now with 24 readings.
- **Week 13:** confidence intervals (Task 3).
- **Programming Weeks 9 and 13:** `random.shuffle`, slices, and reading a CSV file.
- **Computer science:** shuffling tests (called **permutation tests**) are used everywhere computers are cheap and formulas are hard: comparing two versions of an app, two machine learning models, or two groups of patients.

## End of Statistics, Chapter 68

That night, Zarak wrote the answer on one page, as clearly as he could, and read it out at the kitchen table.

"The hook scale isn't biased. Not that we can find. Its mean error is −0.05 kg, and that could easily be chance. Even in the worst case, it would only explain about an eighth of a kilo. And the inspector checked it every year, from 1986." He looked up. "Ewes against ewes, the new ones are heavier too. So it's not more rams."

He took a breath.

"So the answer is yes. Baba's lambs are heavier than his father's. By about half a kilo, on average. Maybe a bit less, maybe a bit more, but not zero. Not even close to zero."

Nobody said anything.

Then Bibi got up, and went to the stove, and came back with the teapot, and poured Baba a cup of tea, which she never did, because he always poured his own.

"I said you only remember the big ones," she said. "I didn't say you were wrong."

Baba looked at the tea. Then at Bibi. Then at Zarak.

"Fourteen weeks," he said, "to find out I was right."

"Fourteen weeks," said Zarak, "to **know** you were right. You were right all along."

Baba drank his tea. After a while, he said: "Why?"

"Why what?"

"Why are they bigger?" He put the cup down. "The test says they're bigger. You said, a test doesn't say why."

Zarak opened his mouth, and closed it again.

From the floor, Shahzeb said, "Because they eat more." He'd said it in Week 2, and nobody had listened.

"Maybe," said Zarak. "Or the ewes are bigger. Or the new ram. Or the vet's injections." He looked at the flock book, at the columns he hadn't used yet: the mothers, the months. "Next week," he said, "is about **why** two things go together."

---

## A word for you before you sleep

Today you put the hook scale on trial, found it innocent, and found the worst it could be. You compared ewes with ewes, to rule out another explanation. And you did a hypothesis test without any formula at all, by shuffling. Baba's big question, from Week 1, has an answer: yes, the lambs are heavier, by about half a kilo. Next week asks the next question: why?
