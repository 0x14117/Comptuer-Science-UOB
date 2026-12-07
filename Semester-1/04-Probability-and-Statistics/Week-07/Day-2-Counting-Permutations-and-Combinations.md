# Statistics Week 7, Day 2: Counting: Permutations and Combinations

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a calculator (with an **n!** key, and **nPr** and **nCr** if it has them)

---

## Yesterday, today, tomorrow

- **Yesterday:** conditional probability, independence, the multiplication rule, tree diagrams, and "at least one".
- **Today:** **counting**. When there are too many outcomes to list or draw, how do you count them? The **multiplication principle**, **factorials**, **permutations** (when order matters) and **combinations** (when it doesn't). Then: probabilities by counting.
- **Tomorrow:** the data lab: counting and trees in the flock, and a Python program with **functions** for factorials and combinations.

## Our story: The permutation lock (Statistics, Chapter 32)

On Tuesday afternoon, Chacha locked himself out of his own money.

Not the shop: the small steel box under the counter, where he kept the day's takings. It had a lock with three little wheels, each with the digits 0 to 9. He'd changed the code a week ago, to something "impossible to guess". And now he couldn't guess it either.

"It's my father's birthday," he said, holding his head. "Or my mother's. Or the year I opened the shop. One of those. Backwards, maybe."

Faheem, who was sixteen and had infinite patience for anything involving a puzzle, sat down on the floor with the box. "I'll try them all," he said.

"All of them?" said Chacha. "How many is all of them?"

Zarak, who had come in to print his assignment, did it in his head. "Ten choices for the first wheel. Ten for the second. Ten for the third. Ten times ten times ten. A thousand."

Faheem's face fell, just slightly. Then he squared his shoulders. "At about three seconds each," he said, "that's fifty minutes. Worst case."

"And on average?" said Chacha.

"On average, you'd find it about halfway," said Zarak. "Twenty-five minutes."

Faheem started at 000. Chacha paced. Zarak printed his assignment.

At 427, after twenty-one minutes, the box clicked open.

"Four, two, seven," said Chacha, staring. "That's not anybody's birthday!"

"It's on the back of your phone," said Faheem, pointing. Written very small, in pencil, on the phone case: **427**. "You wrote it down so you wouldn't forget."

The next day, Zarak told Sir Javed the story. Sir Javed laughed, and then said something strange.

"They call it a combination lock," he said. "But it should be called a **permutation** lock. 427 and 742 are different codes. The **order** matters. In mathematics, when order doesn't matter, it's a combination." He picked up the marker. "Today you'll learn the difference. It's worth more than a thousand tries."

> **Big question for you:** Chacha made a code "impossible to guess", forgot it, and wrote it on his phone, where anyone could find it. A thousand possible codes sounds like a lot, but a patient sixteen-year-old opened it in 21 minutes. How safe are the passwords and codes in your life? How many possibilities do they really have? And is the weakest part usually the mathematics, or the person?

---

## Today's goals

1. Use the **multiplication principle** to count outcomes of several steps.
2. Find **factorials**, n!, and use them to count **arrangements**.
3. Count **permutations**, nPr, when **order matters**.
4. Count **combinations**, nCr, when **order doesn't matter**.
5. Decide whether a problem needs a permutation or a combination.
6. Use counting to find **probabilities**.

---

## Part 1: The multiplication principle

If one choice can be made in **m** ways, and then a second choice in **n** ways, the two together can be made in **m × n** ways. For more steps, keep multiplying.

This is the **multiplication principle** **[N1]**. It's a tree diagram, counted without drawing it.

### Worked example 1: counting with multiplication

```
Chacha's lock: 3 wheels, 10 digits each       10 × 10 × 10 = 1000 codes
A 4-digit phone PIN                            10 × 10 × 10 × 10 = 10 000
Zarak's outfits: 3 shirts, 2 shalwars          3 × 2 = 6 outfits
Two dice                                       6 × 6 = 36 outcomes   (✓ Week 6)
A car number plate: 2 letters, then 4 digits  26 × 26 × 10 × 10 × 10 × 10 = 6 760 000
```

**In words:** "A 4-digit PIN has 10 000 possible codes: ten times as many as Chacha's lock."

---

## Part 2: Factorials and arrangements

How many ways can Zarak arrange his 5 subject notebooks on a shelf?

- The first place: any of **5** notebooks.
- The second place: any of the **4** left.
- Then **3**, then **2**, then **1**.

```
5 × 4 × 3 × 2 × 1 = 120 ways
```

This product has a name: **5 factorial**, written **5!** **[N2]**.

**n! = n × (n − 1) × (n − 2) × ... × 2 × 1**

```
1! = 1
2! = 2 × 1 = 2
3! = 3 × 2 × 1 = 6
4! = 24
5! = 120
10! = 3 628 800
```

And, by agreement, **0! = 1**. (There's exactly one way to arrange nothing: do nothing. It also makes the formulas below work.)

**n different things can be arranged in a row in n! ways.**

Factorials grow **enormously** fast. 10 books can be arranged in over 3.6 million ways. The 20 lambs in the flock book could be listed in 20! ≈ 2.4 × 10¹⁸ different orders: more than the number of seconds since the universe began.

---

## Part 3: Permutations (order matters)

Often you don't arrange **all** n things, only **r** of them, and the **order matters**. That's a **permutation** **[N3]**.

### Worked example 2: first, second and third

8 runners are in a race. How many ways can the gold, silver and bronze medals be given?

```
Gold: any of 8.  Silver: any of the 7 left.  Bronze: any of the 6 left.
8 × 7 × 6 = 336 ways
```

The formula: the number of permutations of **r** things chosen from **n** is

**nPr = n! ÷ (n − r)!**

```
8P3 = 8! ÷ 5! = (8 × 7 × 6 × 5 × 4 × 3 × 2 × 1) ÷ (5 × 4 × 3 × 2 × 1) = 8 × 7 × 6 = 336 ✓
```

(The 5! cancels the bottom of 8!, leaving just the first three numbers. In practice, just multiply down: 8 × 7 × 6.)

### Worked example 3: captain and vice-captain

Imran's team has 11 players. How many ways can he choose a captain and a vice-captain (different people)?

```
11P2 = 11 × 10 = 110 ways
```

Order matters: "Imran captain, Asad vice-captain" is different from "Asad captain, Imran vice-captain".

---

## Part 4: Combinations (order doesn't matter)

Baba wants to take **3** of this spring's 20 lambs to the bazaar. He doesn't care what **order** he picks them in: Kala, Spotty and Gul is the **same group** as Gul, Kala and Spotty. That's a **combination** **[N4]**.

### Worked example 4: from permutations to combinations

If order mattered, there would be 20P3 = 20 × 19 × 18 = **6840** ways.

But each group of 3 lambs can be arranged in 3! = 6 orders, and all 6 count as the **same** group. So the 6840 counts every group **6 times**.

```
Number of groups = 6840 ÷ 6 = 1140
```

The formula: the number of combinations of **r** things chosen from **n** is

**nCr = n! ÷ (r! × (n − r)!)**     (also written **(n r)** stacked, and read "n choose r")

```
20C3 = 20! ÷ (3! × 17!) = (20 × 19 × 18) ÷ (3 × 2 × 1) = 6840 ÷ 6 = 1140
```

**In words:** "Baba can choose 3 lambs from 20 in 1140 different ways."

### Worked example 5: a cricket squad

Imran has 15 players and must choose 11 for the match. Order doesn't matter (it's just who's in the team).

```
15C11 = 15! ÷ (11! × 4!) = (15 × 14 × 13 × 12) ÷ (4 × 3 × 2 × 1) = 32 760 ÷ 24 = 1365
```

(Notice: choosing 11 to play is the same as choosing 4 to leave out. 15C11 = 15C4. Always cancel the bigger factorial.)

### Permutation or combination?

Ask: **if I swap two of the chosen things, is it a different result?**

| Situation | Swap two: different? | Use |
|---|---|---|
| Lock code 4-2-7 | 4-2-7 ≠ 7-2-4: **yes** | permutation (or multiplication) |
| Gold, silver, bronze | swap gold and silver: **yes** | permutation |
| Captain and vice-captain | **yes** | permutation |
| 3 lambs for the bazaar | same 3 lambs: **no** | **combination** |
| 11 players for the team | same team: **no** | **combination** |
| 2 slips from Shahzeb's cup | same 2 lambs: **no** | **combination** |

### Pascal's triangle

Here's a beautiful pattern. Write the values of nCr in rows, for n = 0, 1, 2, 3, ...:

```
n = 0:              1
n = 1:            1   1
n = 2:          1   2   1
n = 3:        1   3   3   1
n = 4:      1   4   6   4   1
n = 5:    1   5  10  10   5   1
```

Each number is the **sum of the two above it** (for example, 6 = 3 + 3, and 10 = 4 + 6). It's called **Pascal's triangle**, after the same Blaise Pascal who answered the gambler's question. In Week 10, these numbers will give you the binomial distribution.

---

## Part 5: Probability by counting

When all the outcomes are equally likely:

**P(A) = (number of ways A can happen) ÷ (total number of ways)**

and counting gives both numbers.

### Worked example 6: Baba's three lambs

Baba picks 3 of the 20 lambs **at random** (with Shahzeb's cup). What's the probability that all 3 are rams?

```
Total ways to choose 3 lambs from 20:    20C3 = 1140
Ways to choose 3 rams from the 9 rams:    9C3 = (9 × 8 × 7) ÷ (3 × 2 × 1) = 84
P(all 3 are rams) = 84 ÷ 1140 ≈ 0.074
```

**In words:** "There's about a 7% chance that 3 lambs picked at random are all rams."

### Worked example 7: exactly 2 rams

```
Ways to choose 2 rams from 9 AND 1 ewe from 11:  9C2 × 11C1 = 36 × 11 = 396
P(exactly 2 rams) = 396 ÷ 1140 ≈ 0.347
```

(The multiplication principle again: choose the rams, **and then** choose the ewe.)

### Worked example 8: Chacha's lock

```
P(guessing the code in one try)       = 1/1000
P(guessing it in 20 tries or fewer)   = 20/1000 = 0.02
```

(Each try uses a different code, so the 20 tries cover 20 of the 1000 codes.)

---

## Summary (read twice)

- **Multiplication principle:** m ways, then n ways: m × n ways together.
- **n! = n × (n − 1) × ... × 1.** 0! = 1. n different things can be arranged in **n!** ways.
- **Permutations** (order matters): **nPr = n! ÷ (n − r)!** = multiply down r numbers from n.
- **Combinations** (order doesn't matter): **nCr = n! ÷ (r! (n − r)!)** = nPr ÷ r!.
- **Test:** swap two chosen things: if it's a different result, permutation; if the same, combination.
- **Pascal's triangle** holds the nCr numbers: each is the sum of the two above.
- **Probability by counting:** ways for A ÷ total ways (when all are equally likely).
- **Baba's bazaar:** 20C3 = 1140 groups; P(all 3 rams) = 84/1140 ≈ 0.074.

## Checklist: tick when done

- [ ] Counted the lock codes, PINs and number plates with the multiplication principle.
- [ ] Found 5! and 10!, and arranged 5 notebooks.
- [ ] Found 8P3 and 11P2, and know why order matters there.
- [ ] Found 20C3 and 15C11, and know why order doesn't matter there.
- [ ] Wrote out Pascal's triangle to n = 6.
- [ ] Found P(all 3 rams) and P(exactly 2 rams) by counting.
- [ ] Did the revision questions.

## Skill tip

**Cancel before you multiply.** Never work out 20! and 17! separately: they're enormous, and your calculator may give up. Write 20C3 = (20 × 19 × 18) ÷ (3 × 2 × 1), and **cancel** first: 18 ÷ 6 = 3, so 20 × 19 × 3 = 1140. Smaller numbers, fewer mistakes. (Or use your calculator's **nCr** key, after you've done a few by hand.)

## Study tip

**Act it out.** Take 4 coins (or pens) labelled A, B, C, D. Write down every way to choose 2 of them where order matters (AB, BA, AC, ...): you should find 12 = 4P2. Then every way where order doesn't matter (AB, AC, ...): 6 = 4C2. Seeing that each pair appears twice in the first list makes the "divide by r!" obvious.

---

## Revision questions

1. A restaurant offers 4 starters, 6 main dishes and 3 sweets. How many different three-course meals are there?
2. Find: (a) 6!; (b) 7! ÷ 5!; (c) 0!.
3. In how many ways can 7 people stand in a queue?
4. Find 10P3 and 10C3. Explain why one is 6 times the other.
5. A committee of 3 is chosen from 9 students. How many different committees are there? If instead they choose a president, secretary and treasurer, how many ways are there?
6. A bag has 6 red and 4 blue beads. 3 are taken at random (without replacement). Using combinations, find P(all 3 red) and P(exactly 2 red).
7. Write Pascal's triangle down to n = 6. Use it to read off 6C2 and 6C3. Check with the formula.

## Homework

1. **Your PIN.** How many 4-digit PINs are there? How many if no digit can be repeated? How many if the PIN can't start with 0? If a thief tries 3 PINs before the card is blocked, what's the chance they get yours (if it's random)?
2. **Handshakes.** At a family dinner, 8 people all shake hands with each other once. How many handshakes? (Hint: is a handshake between A and B the same as one between B and A?)

---

## Connections: how today links to everything else

- **Yesterday:** tree diagrams: the multiplication principle is a tree, counted without drawing.
- **Week 6:** probability by reasoning: today you can count much bigger sample spaces.
- **Tomorrow:** a Python **function** for nCr.
- **Week 10:** the binomial distribution: nCr counts the ways to get, say, 3 twins in 10 births.
- **Discrete Mathematics (Semester 2):** counting is a whole topic there, with many more tricks.
- **ICT and security:** password strength is counting: more characters and more symbols mean many more possibilities.

## End of Statistics, Chapter 32

On Friday, Chacha bought a new lock for the money box. It had **four** wheels.

"Ten thousand codes," he told Zarak, proudly. "Ten times harder. Faheem would need four hours."

"Eight hours, worst case," said Faheem, from behind the counter. "Four hours on average."

"Exactly." Chacha patted the box. "Safe."

Zarak glanced at Chacha's phone, lying on the counter, face down. On the back, in very small pencil, was a new number.

He caught Faheem's eye. Faheem had seen it too. Neither of them said a word.

Some things, Zarak thought, no amount of mathematics can fix.

---

## A word for you before you sleep

Today you learnt to count without listing: the multiplication principle, factorials, permutations and combinations, and Pascal's triangle. You learnt the one question that separates permutations from combinations ("does order matter?"), and you used counting to find probabilities that would take hundreds of branches to draw. Tomorrow, the lab: counting in the flock, and Python functions that count for you.

---

## Notes (hard words explained)

- **[N1] Multiplication principle:** if one choice has m options and a second has n, together there are m × n options.
- **[N2] Factorial (n!):** n × (n − 1) × ... × 2 × 1. The number of ways to arrange n different things in a row.
- **[N3] Permutation (nPr):** a choice of r things from n where the **order matters**.
- **[N4] Combination (nCr):** a choice of r things from n where the **order does not matter**.
- **Takings:** the money a shop receives from sales in a day.
- **Committee:** a small group of people chosen to make decisions for a bigger group.
