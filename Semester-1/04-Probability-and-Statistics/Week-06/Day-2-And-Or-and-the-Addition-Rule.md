# Statistics Week 6, Day 2: "And", "Or" and the Addition Rule

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, two dice (if you have them)

---

## Yesterday, today, tomorrow

- **Yesterday:** what probability is: experiments, sample spaces, events, the 0-to-1 scale, the complement, and three ways to find a probability.
- **Today:** **combining** events. Sample spaces for **two** coins or two dice, drawn as a table. **Venn diagrams**. "A **and** B", "A **or** B", the **addition rule**, and **mutually exclusive** events. **Two-way tables** of the flock.
- **Tomorrow:** the data lab: chance in the flock, and a Python program that rolls ten thousand dice.

## Our story: Laila's game (Statistics, Chapter 27)

Laila had invented a board game.

It was drawn on the back of an old calendar: a winding path of 40 squares from Daggar to the top of the Ilum mountain, with snow on some squares (go back 3) and springs of water on others (go forward 2). You rolled **two** dice, added them up, and moved that many squares.

The best square was 7 from the start: a picture of a lamb, which let you have another go. The worst was square 12: a wolf, which sent you all the way back.

Shahzeb lost four games in a row. He kept landing on the wolf.

"It's not fair," he said. "You put the wolf on 12 because you know I always get 12."

"You don't always get 12," said Laila. "Nobody always gets 12. You only get 12 if both dice are 6."

"Then why do I keep getting it?"

Zarak, who had been watching, counted Shahzeb's rolls in his notebook. Eight rolls. Sums: 6, 8, 7, 12, 5, 12, 9, 12.

"Three twelves in eight rolls," he said. "That's a lot. But I think it's just bad luck. Twelve is the **hardest** number to get with two dice."

"No it isn't," said Shahzeb. "All the numbers are the same. Two to twelve. Eleven numbers. One in eleven each."

Laila opened her mouth, and closed it. She'd thought the same thing when she made the game. She'd put the lamb on 7 and the wolf on 12 because she liked those numbers, not because of any probability.

Zarak took a clean page and drew a grid: six rows for the first dice, six columns for the second. Thirty-six little squares.

"Let's see," he said, "if all the numbers really are the same."

> **Big question for you:** Shahzeb thought all eleven sums were equally likely, because there are eleven of them. Laila made her game without thinking about chances at all. Many games (and many real decisions) are built on wrong ideas about probability, and nobody notices for years. Can you think of a belief about luck or chance that people around you hold? How could you test it?

---

## Today's goals

1. List the outcomes of **two** coins or **two** dice, using a **table**.
2. Draw and read a **Venn diagram** of two events.
3. Understand "A **and** B" (both happen) and "A **or** B" (at least one happens).
4. Use the **addition rule**: P(A or B) = P(A) + P(B) − P(A and B).
5. Recognise **mutually exclusive** events, and use the simpler rule for them.
6. Find probabilities from a **two-way table**.

---

## Part 1: Two dice, thirty-six outcomes

With two dice, there are 6 × 6 = **36** outcomes. They're all equally likely, **if** we keep the two dice separate: first dice 1 and second dice 6 is a different outcome from first dice 6 and second dice 1. (Imagine one dice is red and the other blue.)

### Worked example 1: the table of sums

| + | **1** | **2** | **3** | **4** | **5** | **6** |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | 7 |
| **2** | 3 | 4 | 5 | 6 | 7 | 8 |
| **3** | 4 | 5 | 6 | 7 | 8 | 9 |
| **4** | 5 | 6 | 7 | 8 | 9 | 10 |
| **5** | 6 | 7 | 8 | 9 | 10 | 11 |
| **6** | 7 | 8 | 9 | 10 | 11 | 12 |

(Rows: the first dice. Columns: the second dice.)

Now count how many of the 36 squares give each sum:

| Sum | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ways | 1 | 2 | 3 | 4 | 5 | **6** | 5 | 4 | 3 | 2 | **1** |
| Probability | 1/36 | 2/36 | 3/36 | 4/36 | 5/36 | **6/36** | 5/36 | 4/36 | 3/36 | 2/36 | **1/36** |

(Check: 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36 ✓)

```
P(sum = 12) = 1/36 ≈ 0.028       (only 6 and 6)
P(sum = 7)  = 6/36 = 1/6 ≈ 0.167  (1+6, 2+5, 3+4, 4+3, 5+2, 6+1)
```

**In words:** "A 7 is six times as likely as a 12. Shahzeb wasn't being picked on: three twelves in eight rolls was just very bad luck."

And the shape of that table? It's symmetric, with a peak in the middle. You've seen that shape before, in the histograms of Week 2. Remember it: in Week 12, it will grow into the famous **bell curve**.

> 💭 **Pause and think:** Shahzeb thought there were 11 equally likely outcomes (the sums 2 to 12). Why is that wrong? Which list of outcomes really is equally likely?

### Two coins

The same idea: S = {HH, HT, TH, TT}, four equally likely outcomes.

```
P(two heads)          = 1/4
P(exactly one head)   = 2/4 = 1/2      (HT and TH)
P(at least one head)  = 3/4            (or: 1 − P(no heads) = 1 − 1/4)
```

---

## Part 2: Venn diagrams

A **Venn diagram** **[N1]** shows events as circles inside a rectangle. The rectangle is the whole sample space S.

### Worked example 2: one dice, two events

A = "an even number" = {2, 4, 6}. B = "more than 3" = {4, 5, 6}.

```
 S ┌─────────────────────────────────────┐
   │      A                 B            │
   │   ┌──────────┬──────────┐           │
   │   │          │          │           │
   │   │    2     │  4   6   │    5      │
   │   │          │          │           │
   │   └──────────┴──────────┘           │
   │                              1   3  │
   └─────────────────────────────────────┘
```

(Draw it with two **overlapping circles**: A on the left, B on the right. 4 and 6 go in the overlap, because they're in both. 2 is only in A. 5 is only in B. 1 and 3 are in neither: outside both circles, but inside S.)

---

## Part 3: "And" and "or"

- **A and B** **[N2]**: **both** happen. On the Venn diagram: the **overlap**. Here: {4, 6}.
- **A or B** **[N3]**: **at least one** happens (A, or B, or both). On the Venn diagram: **everything inside either circle**. Here: {2, 4, 5, 6}.

```
P(A)          = 3/6
P(B)          = 3/6
P(A and B)    = 2/6     (4 and 6)
P(A or B)     = 4/6     (2, 4, 5, 6)
```

⚠️ In probability, "or" always means "**one or the other or both**". It's not the "or" of "tea or coffee?" (one, not both).

(Some books write "A and B" as **A ∩ B**, and "A or B" as **A ∪ B**. ∩ looks like a bridge joining both; ∪ looks like a cup holding everything.)

---

## Part 4: The addition rule

Look at those numbers. P(A) + P(B) = 3/6 + 3/6 = 6/6. But P(A or B) is only 4/6. Why?

Because 4 and 6 are in **both** A and B. When you add P(A) and P(B), you count them **twice**. So subtract them once:

**P(A or B) = P(A) + P(B) − P(A and B)**

```
P(A or B) = 3/6 + 3/6 − 2/6 = 4/6 ✓
```

This is the **addition rule** **[N4]**. The "− P(A and B)" stops the overlap being counted twice.

### Worked example 3: Shahzeb's cup

Of the 20 lambs: 9 are rams, 9 are white, and 6 are **white rams**. One slip is picked. Find P(ram or white).

```
P(ram or white) = P(ram) + P(white) − P(ram and white)
                = 9/20 + 9/20 − 6/20
                = 12/20 = 0.6
```

**In words:** "There's a 60% chance the slip is a ram, or a white lamb, or both." (Without the subtraction, you'd get 18/20, counting the 6 white rams twice.)

---

## Part 5: Mutually exclusive events

Two events are **mutually exclusive** **[N5]** if they **can't both happen**. They have no overlap: P(A and B) = 0. On a Venn diagram, the circles don't touch.

Then the addition rule is simpler:

**If A and B are mutually exclusive: P(A or B) = P(A) + P(B)**

### Worked example 4: mutually exclusive or not?

| A | B | Mutually exclusive? |
|---|---|---|
| rolling a 2 | rolling a 5 | **yes**: one dice can't show both |
| a lamb is a ram | a lamb is a ewe | **yes** |
| a lamb is a ram | a lamb is white | **no**: there are white rams |
| sum of two dice is 7 | a double (both dice the same) | **yes**: a double always gives an even sum |
| it rains | it's cold | **no** |

```
P(rolling a 2 or a 5)       = 1/6 + 1/6 = 2/6
P(sum 7 or a double)        = 6/36 + 6/36 = 12/36 = 1/3
```

⚠️ **Only add without subtracting** when you're **sure** the events can't both happen. If in doubt, use the full rule: if they really are mutually exclusive, P(A and B) = 0 and you've lost nothing.

### All the outcomes add up to 1

The outcomes of an experiment are mutually exclusive (only one can happen), and together they make up the whole of S. So **their probabilities always add up to 1**.

Check with the dice sums: 1/36 + 2/36 + ... + 1/36 = 36/36 = 1 ✓. It's a quick way to check any table of probabilities.

---

## Part 6: Two-way tables

When you have two ways of sorting the same things, a **two-way table** **[N6]** is clearer than a Venn diagram.

### Worked example 5: this spring's lambs

From the flock book, sorted by sex and by weight (heavy = 4.0 kg or more):

| | Heavy (≥ 4.0 kg) | Not heavy | Total |
|---|---|---|---|
| **Ram** | 8 | 1 | 9 |
| **Ewe** | 2 | 9 | 11 |
| **Total** | 10 | 10 | 20 |

One lamb is picked at random (one slip from Shahzeb's cup).

```
P(ram)              = 9/20 = 0.45      (row total)
P(heavy)            = 10/20 = 0.5      (column total)
P(ram and heavy)    = 8/20 = 0.4       (one cell: rams that are heavy)
P(ram or heavy)     = 9/20 + 10/20 − 8/20 = 11/20 = 0.55
```

Check the last one by counting: rams (9) plus heavy ewes (2) = 11 lambs. 11/20 ✓.

**In words:** "40% of this spring's lambs are heavy rams. 55% are rams, or heavy, or both."

> 💭 **Pause and think:** Look at the table again. Of the **9 rams**, 8 are heavy. Of the **11 ewes**, only 2 are. So if you **know** a lamb is a ram, the chance it's heavy is much higher than 0.5. That's a new kind of probability, "the chance of A **given** B", and it's next week's big idea: **conditional probability**.

---

## Summary (read twice)

- **Two dice:** 36 equally likely outcomes (keep the dice separate). P(sum 7) = 6/36, P(sum 12) = 1/36.
- **Venn diagram:** circles for events inside a rectangle for S.
- **A and B:** both happen (the overlap). **A or B:** at least one happens (anywhere in either circle).
- **Addition rule:** P(A or B) = P(A) + P(B) − P(A and B).
- **Mutually exclusive:** can't both happen; P(A and B) = 0; then P(A or B) = P(A) + P(B).
- The probabilities of **all** the outcomes add up to **1**.
- **Two-way tables:** row and column totals give single events; a cell gives "and".

## Checklist: tick when done

- [ ] Drew the 6 × 6 table of dice sums, and found the probability of every sum.
- [ ] Drew a Venn diagram for "even" and "more than 3".
- [ ] Can explain "and" and "or", and why "or" includes both.
- [ ] Used the addition rule for Shahzeb's cup (ram or white).
- [ ] Sorted five pairs of events into mutually exclusive or not.
- [ ] Found four probabilities from the two-way table of the flock.
- [ ] Did the revision questions.

## Skill tip

**Check by counting.** Whenever you use the addition rule on a table or a small sample space, **also** count the outcomes directly ("rams plus heavy ewes = 11"). If the two answers agree, you're right. If they don't, look for the overlap you've counted twice, or forgotten to subtract.

## Study tip

**Roll and record.** If you have two dice, roll them 36 times and make a tally chart of the sums. Is 7 the most common? Did you get any 2s or 12s? Compare your tally with the table of "ways". Small numbers of rolls are lumpy: you might not get a 7 the most. That's the law of large numbers again.

---

## Revision questions

1. Two coins are tossed. List the sample space. Find P(two tails), P(one head and one tail), P(at least one tail).
2. Two dice are rolled. Use the table of sums to find: (a) P(sum = 8); (b) P(sum less than 5); (c) P(a double); (d) P(sum = 1).
3. A dice is rolled. A = "odd" = {1, 3, 5}; B = "less than 4" = {1, 2, 3}. (a) Draw a Venn diagram. (b) Find P(A and B) and P(A or B). (c) Check P(A or B) with the addition rule.
4. Which pairs are mutually exclusive? (a) A student is a boy; the student is a girl. (b) A student plays cricket; the student plays football. (c) A dice shows 6; the dice shows an odd number.
5. In a class of 30, 18 have a brother, 12 have a sister, and 7 have both. A student is picked at random. Find P(brother or sister).
6. In the new flock book: 9 white, 4 black, 4 brown, 3 spotted. Find P(black or brown). Why can you just add?
7. The old book's lambs, by sex and weight: rams: 1 heavy, 4 not; ewes: 0 heavy, 7 not. Make a two-way table, and find P(ram), P(heavy) and P(ram or heavy).

## Homework

1. **Fix Laila's game.** Laila wants the lamb square (another go) to be landed on about as often as the wolf square (go back to the start). Using the table of sums, suggest two squares (sums) she could choose, and explain your choice.
2. **A family Venn diagram.** Ask 10 to 15 people: do you drink tea? Do you drink milk? Draw a Venn diagram with the numbers, and find P(tea or milk) for one person chosen at random.

---

## Connections: how today links to everything else

- **Yesterday:** sample spaces and events: today, two at a time.
- **Week 2:** the two-dice table's shape is a symmetric histogram with one peak.
- **Week 7:** conditional probability, independence and tree diagrams: what the two-way table started to show.
- **Week 10:** a table of all outcomes and their probabilities (like the dice sums) is a **probability distribution**.
- **Discrete Mathematics (Semester 2):** sets, Venn diagrams, ∩ and ∪ in full.

## End of Statistics, Chapter 27

When Zarak showed Laila the table, she went very quiet, and then she went and got her eraser.

She rubbed out the wolf from square 12, and drew it again on square 7.

"Now it'll catch people six times as often," she said. "That's more exciting."

"And the lamb?"

Laila thought about it. "The lamb should be on 12," she said. "It's a special lamb. A one in thirty-six lamb." She drew it carefully, with spots. "Like Kala. No. Like the black ram."

Shahzeb, who had been listening, looked at the new board with deep suspicion.

"So now I'll keep landing on the lamb?" he said.

"You'll land on it about once every thirty-six rolls," said Zarak.

Shahzeb rolled. Six and six. Twelve. The lamb.

He looked up at them both with an expression of perfect, unbearable triumph, and Laila threw a cushion at him.

---

## A word for you before you sleep

Today you learnt to combine events: two dice in a table of 36, Venn diagrams, "and" and "or", the addition rule, mutually exclusive events, and two-way tables. You found out why 7 is the commonest sum and 12 the rarest, and you saw that the two-way table of the flock hides a question we'll answer next week: if you know a lamb is a ram, how does that change the chance it's heavy? Tomorrow, the lab.

---

## Notes (hard words explained)

- **[N1] Venn diagram:** a picture of events as circles inside a rectangle (the sample space).
- **[N2] A and B (A ∩ B):** the event that both A and B happen.
- **[N3] A or B (A ∪ B):** the event that A happens, or B happens, or both.
- **[N4] Addition rule:** P(A or B) = P(A) + P(B) − P(A and B).
- **[N5] Mutually exclusive:** two events that cannot both happen at the same time.
- **[N6] Two-way table:** a table that sorts the same things in two ways at once (rows and columns).
- **Double (with dice):** both dice show the same number.
