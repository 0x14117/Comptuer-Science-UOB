# Statistics Week 6, Day 3: Data Lab: Chance in the Flock

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, 20 small slips of paper and a cup (or 20 identical folded papers in a bag), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** two dice and 36 outcomes, Venn diagrams, "and" and "or", the addition rule, mutually exclusive events, and two-way tables.
- **Today:** probability with your hands and with a computer. Shahzeb's cup, by hand. A two-way table of the flock by sex and colour. Old book against new. And a Python program that rolls two dice thirty-six thousand times, to watch the law of large numbers at work.
- **Tomorrow:** 20 practice problems.

## Our story: Forty thousand winters (Statistics, Chapter 28)

On Thursday evening, the kitchen floor became a laboratory again.

Shahzeb had his cup: the real one, the old one, with the twenty slips from Week 1, a little soft now from being handled. Laila had a notebook. Zarak had the flock book.

"Nine rams in twenty," said Zarak. "So if you pick a slip, the chance it's a ram is 9 in 20. Point four five. Let's check."

Shahzeb picked a slip. Kala. A ram. He put it back and shook the cup. Bahar: a ewe. Back in, shake. Lamb 16: a ram.

Forty picks later, Laila added up. Twenty-one rams in forty picks: 0.525.

"That's not 0.45," said Shahzeb, offended on behalf of his cup.

"It's close," said Zarak. "With only forty picks, it wobbles. If we did four hundred, it would be closer."

Shahzeb looked at the cup, and at the clock, and at the four hundred picks in his future, and his face fell.

"We could ask Chacha's computer," said Laila.

So on Friday, after college, Zarak sat at the back of Chacha's shop and typed a short program into Thonny. Two dice, rolled by the computer, thirty-six thousand times. He pressed F5.

It took less than a second.

Shahzeb, who had come along to watch, stared at the screen. "It rolled thirty-six thousand dice? Just now?"

"Seventy-two thousand," said Zarak. "Two each time."

Chacha leaned over, reading the numbers. "Huh," he said. "Sevens: about one in six. Just like your table." He looked at Zarak with new respect. "Could it roll the snow? Forty thousand winters?"

Zarak thought about it. "If we knew the probability of snow each day, and how the days were connected... yes. That's how weather forecasts work. Not dice. But the same idea."

Chacha whistled. "Forty thousand winters in a second," he said. "Your Baba waited forty years for forty."

> **Big question for you:** A computer can "roll" thousands of dice, or "live" thousands of imaginary winters, in a second. This is called **simulation**. But a simulation is only as good as the rules you give it. If the rules are wrong, the computer gives thousands of wrong answers, very fast. When should we trust a simulation? When should we trust forty real winters in a book?

---

## How to work today

1. For every probability, write the **sample space size** and the **event count**: "9 out of 20".
2. Write probabilities as **fractions** and **decimals** (2 or 3 decimal places).
3. For experiments, record **every** result in a tally, then find the relative frequency.
4. Compare your experiment with the **theory**, and say how close they are.
5. Finish every task with **sentences in words**.

---

## Task 1: Shahzeb's cup, by hand (15 minutes)

Make your own cup: 20 slips of paper, numbered 1 to 20. Slips **1 to 9** are **rams**; slips **10 to 20** are **ewes**. Fold them all the same way, and put them in a cup.

(a) What is P(ram), by reasoning?

(b) Pick one slip without looking, write R or E, **put it back**, and shake. Do this **40 times**. Keep a tally.

(c) Find the relative frequency of rams after 10 picks, 20 picks and 40 picks. Copy and fill in:

| Picks | Rams so far | Relative frequency |
|---|---|---|
| 10 | | |
| 20 | | |
| 40 | | |

(d) How close did you get to the theory? Did it get closer as you went on? (It doesn't always! Write down what happened, honestly.)

(e) Why must you **put the slip back** each time? What would happen to P(ram) on the second pick if you didn't?

---

## Task 2: The flock by sex and colour (15 minutes)

This spring's 20 lambs, from the flock book:

| | White | Black | Brown | Spotted | Total |
|---|---|---|---|---|---|
| **Ram** | 6 | 1 | 0 | 2 | |
| **Ewe** | 3 | 3 | 4 | 1 | |
| **Total** | | | | | 20 |

(a) Fill in the totals. Check that they agree with the flock book (9 rams, 11 ewes; 9 white, 4 black, 4 brown, 3 spotted).

(b) One lamb is picked at random. Find:
- P(white)
- P(ram and white)
- P(ram or white), using the addition rule. Check it by counting.
- P(brown and ram)
- P(black or spotted)
- P(not white)

(c) Which pair of events in (b) is **mutually exclusive**? How can you tell from the table?

(d) Is there any colour that's **mostly rams**? Mostly ewes? Write one sentence. (Don't read too much into it: with only 20 lambs, a few lambs either way change the picture.)

---

## Task 3: Old book against new (10 minutes)

| | Old book | This spring |
|---|---|---|
| Lambs | 12 | 20 |
| Heavy lambs (≥ 4.0 kg) | 1 | 10 |
| Ewes giving birth | 11 | 18 |
| Sets of twins | 1 | 2 |

(a) For a lamb picked at random from each book, find P(heavy).

(b) For a ewe picked at random from each book, estimate P(twins).

(c) Baba says, "In the old days, a heavy lamb was a one-in-twelve lamb. Now it's one in two." Is he right? Write it as two probabilities.

(d) The twin probabilities are about 0.09 and 0.11. Can you say twins have become more common? Why should you be careful? (Think about how many ewes are in each book.)

---

## Task 4: Let Python roll the dice (20 minutes)

From Programming Week 6, you know `for` loops with `range()`, and `random.randint()`. That's all you need.

Type this in Thonny, and save it as `dice_sim.py`:

```python
# dice_sim.py
# Rolls two dice many times, and counts the sevens and twelves.
import random

print("Two-dice simulator")
n = int(input("How many rolls? "))
sevens = 0
twelves = 0
for i in range(n):
    d1 = random.randint(1, 6)
    d2 = random.randint(1, 6)
    total = d1 + d2
    if total == 7:
        sevens = sevens + 1
    if total == 12:
        twelves = twelves + 1
print("Sevens:", sevens, " relative frequency:", round(sevens / n, 4))
print("Twelves:", twelves, " relative frequency:", round(twelves / n, 4))
print("Theory:  7 -> 0.1667,  12 -> 0.0278")
```

Run it, and type 36000. Your numbers will be **different** from these (that's what random means!), but they should look something like this:

```
Two-dice simulator
How many rolls? 36000
Sevens: 6131  relative frequency: 0.1703
Twelves: 1022  relative frequency: 0.0284
Theory:  7 -> 0.1667,  12 -> 0.0278
```

(a) Run it with **36**, **360**, **3600** and **36 000** rolls. Copy and fill in:

| Rolls | Relative frequency of 7 | Relative frequency of 12 |
|---|---|---|
| 36 | | |
| 360 | | |
| 3 600 | | |
| 36 000 | | |
| **Theory** | **0.1667** | **0.0278** |

(b) Which row is closest to the theory? Is that what the law of large numbers says should happen?

(c) Run it with 36 rolls **three times**. Do you get the same answers each time? What does that tell you about small experiments?

(d) Change the program so it also counts **doubles** (both dice the same). Hint: add a counter `doubles = 0`, and inside the loop, `if d1 == d2:`. What's the theory? (Look at yesterday's table.) How close does the simulation get?

(e) Why does the program use `d1` and `d2` separately, and not `random.randint(2, 12)` for the sum? (Think about Shahzeb's mistake.)

---

## Task 5: What did you learn? (5 minutes)

Write **three sentences**:
1. One thing about probability that the cup (by hand) taught you.
2. One thing the computer simulation taught you.
3. One way in which a real thing (the snow, the twins) is **harder** than dice or slips.

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: 40 picks recorded, the three relative frequencies, (d) and (e) answered | 2 |
| Task 2: totals right, all six probabilities right, mutually exclusive pair found | 3 |
| Task 3: probabilities right, with the careful answer to (d) | 1 |
| Task 4: `dice_sim.py` runs; table filled; doubles added; (e) explained | 3 |
| Task 5: three thoughtful sentences | 1 |
| **Total** | **10** |

Check Tasks 2, 3 and 4(d), (e) with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Made a cup of 20 slips and did 40 picks with replacement.
- [ ] Filled in the two-way table of sex and colour, and found six probabilities.
- [ ] Compared P(heavy) and P(twins) in the old book and this spring.
- [ ] Typed and ran `dice_sim.py` for four different numbers of rolls.
- [ ] Added a counter for doubles.
- [ ] Wrote my three sentences.
- [ ] Marked my lab out of 10.

## Skill tip

**Put it back.** In probability, "with replacement" (put it back) and "without replacement" (keep it out) give **different** answers. With replacement, every pick has the same probabilities. Without, the probabilities change after every pick. Always check which one the question means. Next week, you'll learn to handle "without".

## Study tip

**Simulate a question you care about.** Change `dice_sim.py` to answer something you've wondered about: "How often do I get a 6 in Ludo on my first roll?" or "If I guess every answer on a 4-option multiple-choice quiz, how often do I get at least 2 out of 8 right?" Simulation lets you answer probability questions even before you know the formula.

---

## Connections: how today links to everything else

- **Days 1 and 2:** reasoning, relative frequency, the law of large numbers, and the addition rule, all tested.
- **Week 1:** random sampling with Shahzeb's cup (without replacement, there).
- **Week 7:** "without replacement", conditional probability and tree diagrams.
- **Week 10:** the binomial distribution: the exact probability of "at least 2 out of 8".
- **Programming Week 6:** `for` loops, `range()`, `random.randint()` and counters, used for real.

## End of Statistics, Chapter 28

That evening, Shahzeb insisted on doing four hundred picks.

He did them on the kitchen floor, after dinner, with the cup, while Laila kept the tally and Zarak checked. It took nearly an hour. He fell asleep twice and was woken up, and refused, both times, to stop.

At the end, Laila added it up. One hundred and eighty-four rams in four hundred picks.

"0.46," she said.

Shahzeb looked at the number. Then at the cup. Then at Zarak, with the face of a man who has been proved right after a long struggle.

"The cup is honest," he said.

"The cup is honest," agreed Zarak.

"Better than the computer," said Shahzeb, "because I did it **myself**." And he took the cup to bed with him, and slept with it on the shelf by his pillow, where Bibi found it in the morning, next to the Statistics jar.

---

## A word for you before you sleep

Today you did probability with your hands (the cup) and with a computer (36 000 dice). You saw small experiments wobble and big ones settle down: the law of large numbers, with your own eyes. You found probabilities from a two-way table of the real flock, and compared forty years of change as probabilities. Tomorrow, 20 problems to make it all solid.

---

## Notes (hard words explained)

- **Simulation:** using a computer (or slips, dice, coins) to imitate a chance process many times, to see what usually happens.
- **With replacement:** putting each item back before the next pick, so the probabilities stay the same.
- **Without replacement:** keeping each item out after it's picked, so the probabilities change.
- **Theory:** here, the probability you work out by reasoning, before doing the experiment.
