# Statistics Week 7, Day 3: Data Lab: Trees and Counting in the Flock

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** counting: the multiplication principle, factorials, permutations, combinations, Pascal's triangle, and probability by counting.
- **Today:** conditional probability and counting on the real flock. Baba's frost table, both ways round. A tree for two lambs, checked by counting. Twins in two ewes. Which lambs go to the bazaar. And a Python program with **functions** for factorials and combinations, plus a simulation of the gambler's puzzle.
- **Tomorrow:** 20 practice problems.

## Our story: Three rams for the bazaar (Statistics, Chapter 33)

On Thursday, Baba said he would take three lambs to the bazaar on Saturday.

Shahzeb went white.

"Which three?" he said.

"We could pick them at random," said Zarak, who had been thinking about Shahzeb's cup all week. "Three slips from twenty. 1140 possible groups. Every lamb has the same chance: 3 in 20."

Baba laughed, a short, surprised bark. "Random? I'm not selling **ewes**. The ewes stay. They're next year's lambs." He shook his head at the idea. "I sell rams. Always rams. Every shepherd knows that."

So it wasn't 3 from 20. It was 3 from the 9 rams.

Zarak did it in his head. "Nine choose three. 84 groups."

"And Spotty is a ram," said Laila quietly.

Shahzeb's eyes filled with tears.

Zarak worked it out, because he couldn't help it. If Spotty was in the group, the other two came from the 8 remaining rams: 8 choose 2, which was 28. So 28 of the 84 groups had Spotty in them.

"One in three," he said, before he could stop himself.

Shahzeb made a sound like a lamb.

Baba looked at Shahzeb for a long moment. Then at the yard, where Spotty was standing on the wall, the way he always did, looking down at them all with his brown-patched face.

"Hmph," said Baba. "That one's too small for the bazaar, anyway." (He wasn't. He was 4.1 kilos.) "Nobody will pay for him. Leave him."

So it was 3 from the **other 8** rams. 56 groups. And Spotty's chance of going to the bazaar was zero.

Shahzeb hugged Baba's leg so hard that Baba nearly fell over.

"Conditional probability," Laila whispered to Zarak. "Given that Baba loves Shahzeb."

> **Big question for you:** Zarak's "random" choice treated every lamb the same. Baba's choice used knowledge (sell rams, keep ewes) and love (not Spotty). Random choices are fair, and they're perfect for samples. But should **decisions** ever be random? When is it fairer to decide by chance (a toss, a draw), and when is it better to decide with knowledge and judgement?

---

## How to work today

1. For conditional probabilities, say "**of the** ..." and find the right row or column.
2. For trees, write a probability on **every** branch, and check each pair adds to 1.
3. Multiply **along** a path; add **different** paths.
4. For counting, decide: does **order** matter? Then use nPr or nCr.
5. Where you can, find the same answer **two ways** (tree and counting), and check they agree.
6. Finish every task with **sentences in words**.

---

## Task 1: Baba's frost, both ways round (15 minutes)

| | Early snow | No early snow | Total |
|---|---|---|---|
| **Early frost** | 9 | 6 | 15 |
| **No early frost** | 3 | 22 | 25 |
| **Total** | 12 | 28 | 40 |

(a) Find P(early snow | early frost) and P(early frost | early snow). Are they the same? Explain in words what each one means.

(b) Find P(early frost). Is "early frost" independent of "early snow"? Show how you know.

(c) Find P(no early snow | early frost). Check that P(early snow | early frost) + P(no early snow | early frost) = 1. Why must it?

(d) This year, there was an early frost. Write a sentence for Baba about the chance of early snow, using the right probability.

---

## Task 2: Two lambs, two ways (15 minutes)

Shahzeb picks **2** slips from his cup of 20 lambs, **without** replacement. 10 of the 20 lambs are heavy (4.0 kg or more).

(a) Draw a tree diagram: first pick (heavy or not), then second pick (heavy or not). Write the probability on every branch.

(b) Use the tree to find P(both heavy), P(exactly one heavy) and P(neither heavy). Check that they add to 1.

(c) Now find P(both heavy) **by counting**: the number of ways to choose 2 heavy lambs from 10, divided by the number of ways to choose 2 lambs from 20. Do you get the same answer as the tree?

(d) Find P(at least one heavy) using the complement.

---

## Task 3: Twins in two ewes (10 minutes)

This spring, P(a ewe has twins) ≈ 0.11. Two ewes give birth. Assume they're **independent**.

(a) Draw a tree diagram (twins or not, for each ewe).

(b) Find P(both have twins), P(exactly one has twins) and P(neither has twins).

(c) Bibi says, "If the first ewe had twins, the second one won't, because twins are rare." Is she right? What's the name for this mistake?

(d) Is it reasonable to assume two ewes are independent? Think of one reason they might **not** be (hint: same flock, same feed, same winter).

---

## Task 4: The bazaar, by counting (10 minutes)

(a) If Baba picked 3 of the 20 lambs **at random**, find:
- the number of possible groups;
- P(all 3 are heavy) (10 of the 20 lambs are heavy);
- P(Kala is one of the 3). (Hint: if Kala is in, the other 2 come from the other 19.)

(b) Check your last answer: every lamb has the same chance of being one of 3 chosen from 20. What should that chance be?

(c) Baba actually chose 3 from the 9 **rams**. How many groups? In how many of them is Spotty? Find P(Spotty is chosen).

(d) After leaving Spotty out, Baba chose 3 from the other 8 rams. How many groups now?

---

## Task 5: Let Python count (20 minutes)

From Programming Week 7, you know how to write your own **functions** with `def` and `return`. From Week 6, `for` loops and `random.randint()`.

Type this in Thonny, and save it as `counting.py`:

```python
# counting.py
# Functions for counting, and a simulation of "at least one six in four rolls".
import random


def factorial(n):
    result = 1
    for k in range(1, n + 1):
        result = result * k
    return result


def perm(n, r):
    return factorial(n) // factorial(n - r)


def comb(n, r):
    return factorial(n) // (factorial(r) * factorial(n - r))


def at_least_one_six(rolls):
    for i in range(rolls):
        if random.randint(1, 6) == 6:
            return True
    return False


print("5! =", factorial(5))
print("8P3 =", perm(8, 3))
print("20C3 =", comb(20, 3))
print("9C3 =", comb(9, 3))
print("P(all 3 rams) =", round(comb(9, 3) / comb(20, 3), 4))

trials = 10000
wins = 0
for t in range(trials):
    if at_least_one_six(4):
        wins = wins + 1
print("At least one six in four rolls:", round(wins / trials, 4))
print("Theory: 1 - (5/6)**4 =", round(1 - (5 / 6) ** 4, 4))
```

Run it. The first five lines are always the same; the simulation will be a little different each time. You should see something like:

```
5! = 120
8P3 = 336
20C3 = 1140
9C3 = 84
P(all 3 rams) = 0.0737
At least one six in four rolls: 0.5107
Theory: 1 - (5/6)**4 = 0.5177
```

(a) Add lines to print **10C2**, **8C3** and **15C11**. Do they match your answers from Tasks 2 and 4, and from Day 2?

(b) Use the functions to check your Task 4(a) answers: `comb(10, 3) / comb(20, 3)` and `comb(19, 2) / comb(20, 3)`.

(c) Look at `factorial(0)`. What does the loop do when n is 0? What does the function return? Is that right?

(d) In `at_least_one_six`, the `return True` is **inside** the loop. Explain why the function stops as soon as it rolls a 6. Why is that sensible?

(e) Why do `perm` and `comb` use `//` (whole-number division) and not `/`?

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: both conditional probabilities, independence check, sentence for Baba | 2 |
| Task 2: tree drawn and labelled; three probabilities; same answer by counting | 3 |
| Task 3: tree and three probabilities; the gambler's fallacy named; a sensible reason for (d) | 2 |
| Task 4: counts and probabilities right, including Spotty | 1 |
| Task 5: `counting.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found P(snow | frost) and P(frost | snow), and explained the difference.
- [ ] Drew a tree for two lambs, and checked P(both heavy) by counting.
- [ ] Drew a tree for twins in two ewes.
- [ ] Counted the bazaar groups, and found Spotty's chance.
- [ ] Typed and ran `counting.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Two ways, one answer.** Today you found P(both heavy) with a tree and with combinations, and got the same answer. Whenever you can solve a probability problem two different ways, do it. If the answers agree, you can be very confident. If they don't, one of them has a mistake, and finding it will teach you something.

## Study tip

**Write a function for every formula.** In Programming, you're learning that a function packages a method so you can use it again. Do the same in your notebook: for each formula this week (conditional probability, nPr, nCr, "at least one"), write a little box with its name, what goes in, what comes out, and one example. That's your own toolbox, like `counting.py`, but on paper.

---

## Connections: how today links to everything else

- **Days 1 and 2:** conditional probability, trees, independence and counting, on the flock.
- **Programming Week 7:** functions with `def` and `return`, used for real.
- **Week 8:** the midterm, next week, covers all of Weeks 1 to 7.
- **Week 9:** P(snow | frost) is not P(frost | snow): Bayes' theorem connects them.
- **Week 10:** the binomial distribution uses `comb(n, r)` for every probability.

## End of Statistics, Chapter 33

On Saturday, Baba took three rams to the bazaar: lambs 7, 12 and 16. All white. All good weights. He came back in the evening with money in his waistcoat and a bag of oranges for the children.

Spotty was on the wall when he got back, exactly where he'd been in the morning.

Shahzeb was sitting under the wall, with the cup in his lap, keeping guard. He'd been there, Bibi said, most of the day.

"You can stop now," said Baba gently. "He's not going anywhere."

"I know," said Shahzeb. "I just wanted to check." He held up the cup. "I took his slip out. Just in case."

Baba looked at the cup, and the nineteen slips inside it, and at the one slip in Shahzeb's other hand, folded very small, with **SPOTTY** written on it in crooked capitals.

"P(Spotty) equals zero," said Shahzeb, with great seriousness.

Baba laughed so hard he had to sit down on the wall beside Spotty, who looked at him with mild surprise and then went back to chewing.

---

## A word for you before you sleep

Today you used conditional probability, trees and counting on the real flock: Baba's frost, two lambs picked at random, twins in two ewes, and the bazaar. You checked a tree with combinations, and wrote Python functions that count for you. Next week is the midterm. Tomorrow, 20 problems: the last practice before it.

---

## Notes (hard words explained)

- **Bazaar:** a market, with many shops and stalls.
- **Breeding:** keeping animals so that they have young ones.
