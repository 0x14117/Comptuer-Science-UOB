# Statistics Week 7, Day 1: Conditional Probability, Independence and Tree Diagrams

**Type:** Lecture 1
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator

---

## Yesterday, today, tomorrow

- **Last week:** probability: sample spaces, events, the complement, the addition rule, two-way tables.
- **Today:** what changes when you **know** something. **Conditional probability**, P(A | B): the chance of A, **given** B. **Independence**. The **multiplication rule** for "and". **Tree diagrams** for two things in a row, with and without replacement. And the trick for "**at least one**".
- **Tomorrow:** **counting**: how many ways can things be arranged or chosen? Factorials, permutations and combinations.

## Our story: The frost in November (Statistics, Chapter 31)

On the fifth of November, there was a hard frost.

Zarak woke to find the yard white, the water in the trough frozen at the edges, and Baba already outside, looking at the sky over the Ilum mountain with his hands in his armpits.

"Early snow this year," said Baba, when Zarak came out. "I can feel it."

"The chance of early snow is 0.3," said Zarak. "Twelve winters in forty. We counted."

Baba gave him a look. "That's the chance in **any** year. This isn't any year. This year, there was frost on the fifth of November." He jerked his chin at the white yard. "When the frost comes early, the snow comes early. My father knew it. I know it."

Zarak opened his mouth to argue, and then stopped. Baba wasn't saying the probability was wrong. He was saying it was the wrong **question**. Not "what's the chance of early snow?" but "what's the chance of early snow, **given** an early frost?"

That evening, they went back to the eleven books. Baba had written the first frost too, most years. Zarak made a table.

| | Early snow | No early snow | Total |
|---|---|---|---|
| **Early frost** (before 15 Nov) | 9 | 6 | 15 |
| **No early frost** | 3 | 22 | 25 |
| **Total** | 12 | 28 | 40 |

He looked at the first row. Fifteen winters with an early frost. In **nine** of them, early snow.

"Nine out of fifteen," he said slowly. "0.6. When there's an early frost, the chance of early snow **doubles**. From 0.3 to 0.6."

"Hmph," said Baba, which meant: *I told you so*.

"And when there's no early frost: 3 out of 25. Only 0.12."

Baba nodded, satisfied. "So the frost tells you something."

"The frost tells you a lot," said Zarak. He looked at the white yard through the window, and the ice on the trough. "This year, it's sixty percent."

> **Big question for you:** The chance of early snow is 0.3 in an ordinary year, but 0.6 after an early frost. Knowing something **changed** the probability. Doctors do this when they hear your symptoms; judges do it when they hear evidence; you do it when you see dark clouds. Is there such a thing as "the" probability of something? Or does every probability depend on what you already know?

---

## Today's goals

1. Find a **conditional probability** P(A | B) from a two-way table, and with the formula.
2. Know that P(A | B) and P(B | A) are **different**.
3. Decide whether two events are **independent**.
4. Use the **multiplication rule**: P(A and B) = P(A) × P(B | A).
5. Draw and use **tree diagrams** for two events in a row, **with** and **without** replacement.
6. Find P(**at least one**) using the complement.

---

## Part 1: Conditional probability

The **conditional probability** **[N1]** of A **given** B, written **P(A | B)**, is the probability that A happens **when you already know that B has happened**. The line | is read "given".

### From a two-way table: shrink to the row

When you know B has happened, you **only look at the B row** (or column). Everything else is ruled out.

### Worked example 1: the frost and the snow

From Baba's table:

```
P(early snow)                   = 12/40 = 0.3       (the whole table)
P(early snow | early frost)     = 9/15  = 0.6       (only the "early frost" row)
P(early snow | no early frost)  = 3/25  = 0.12      (only the "no early frost" row)
```

**In words:** "In any winter, the chance of early snow is 30%. But after an early frost, it's 60%; without one, only 12%."

### Worked example 2: rams and heavy lambs

This spring's lambs (Week 6):

| | Heavy (≥ 4.0 kg) | Not heavy | Total |
|---|---|---|---|
| **Ram** | 8 | 1 | 9 |
| **Ewe** | 2 | 9 | 11 |
| **Total** | 10 | 10 | 20 |

```
P(heavy)         = 10/20 = 0.5
P(heavy | ram)   = 8/9   ≈ 0.89      (only the ram row)
P(heavy | ewe)   = 2/11  ≈ 0.18      (only the ewe row)
P(ram | heavy)   = 8/10  = 0.8       (only the heavy column)
```

**In words:** "If you know a lamb is a ram, there's an 89% chance it's heavy. If you know a lamb is heavy, there's an 80% chance it's a ram."

### The formula

Shrinking to the row is the same as this formula:

**P(A | B) = P(A and B) ÷ P(B)**

Check: P(heavy | ram) = P(heavy and ram) ÷ P(ram) = (8/20) ÷ (9/20) = 8/9 ✓

### ⚠️ P(A | B) is not P(B | A)

P(heavy | ram) = 0.89, but P(ram | heavy) = 0.8. They're different questions:

- P(heavy | ram): "of the **rams**, what fraction are heavy?"
- P(ram | heavy): "of the **heavy** lambs, what fraction are rams?"

Here they're fairly close. But they can be **very** different. P(has four legs | is a sheep) = 1. P(is a sheep | has four legs) is small: dogs, goats, cows, donkeys... Mixing these two up is one of the most common, and most dangerous, mistakes in all of probability. It's the heart of Week 9, and of Baba's question about the vet's test.

---

## Part 2: Independence

Two events are **independent** **[N2]** if knowing that one happened **doesn't change** the probability of the other:

**A and B are independent if P(A | B) = P(A)**

### Worked example 3: independent or not?

| Events | Check | Independent? |
|---|---|---|
| Early snow; early frost | P(snow \| frost) = 0.6, P(snow) = 0.3 | **No**: the frost changes the chance |
| Heavy; ram | P(heavy \| ram) = 0.89, P(heavy) = 0.5 | **No** |
| First coin heads; second coin heads | the coins don't affect each other: P(H \| H) = 1/2 = P(H) | **Yes** |
| Red dice shows 6; blue dice shows 6 | P = 1/6 whatever the other shows | **Yes** |

⚠️ **Independent is not the same as mutually exclusive.** Mutually exclusive events **can't** both happen (if one happens, the other's chance drops to 0: very much **not** independent). Independent events **can** both happen, and one tells you nothing about the other.

> 💭 **Pause and think:** A coin has landed heads five times in a row. Shahzeb says, "It **must** be tails next. It's due." Is he right? (The coin has no memory. Each toss is independent. P(tails) is still 1/2. Believing otherwise is called the **gambler's fallacy**.)

---

## Part 3: The multiplication rule

Rearranging the formula for P(A | B) gives the **multiplication rule** **[N3]**:

**P(A and B) = P(A) × P(B | A)**

In words: the chance that A happens, **and then** B happens, is the chance of A times the chance of B **given** A.

**If A and B are independent**, P(B | A) = P(B), so it's simpler:

**P(A and B) = P(A) × P(B)**     (only for independent events)

### Worked example 4: independent events

```
Two coins, both heads:     P = 1/2 × 1/2 = 1/4
Two dice, both sixes:      P = 1/6 × 1/6 = 1/36    (✓ matches the table of 36)
Two ewes, both have twins: P ≈ 0.11 × 0.11 ≈ 0.012  (if ewes are independent)
```

The last one: about 1 chance in 80 that two particular ewes **both** have twins.

### Worked example 5: not independent

From Baba's table: P(early frost) = 15/40, and P(early snow | early frost) = 9/15.

```
P(early frost and early snow) = 15/40 × 9/15 = 9/40 ≈ 0.225
```

Check with the table: 9 winters out of 40 had both. 9/40 ✓

---

## Part 4: Tree diagrams

When things happen **one after another**, a **tree diagram** **[N4]** keeps everything organised.

- Each **branch** shows one outcome, with its probability written on it.
- Branches from the same point **add up to 1**.
- To find the probability of a **path** (this **and** then that), **multiply** along the branches.
- To combine several paths (this path **or** that path), **add** the path probabilities.

### Worked example 6: two picks from Shahzeb's cup, without replacement

Shahzeb picks **two** slips from his cup of 20 (9 rams, 11 ewes), **without** putting the first one back. (This is how real samples are taken: you don't weigh the same lamb twice.)

```
           1st pick              2nd pick                Path probability

                          8/19 ── Ram    R, R:  9/20 × 8/19  = 72/380
          9/20 ── Ram ──┤
         /                11/19 ── Ewe    R, E:  9/20 × 11/19 = 99/380
  Start ┤
         \                9/19 ── Ram    E, R:  11/20 × 9/19 = 99/380
          11/20 ── Ewe ─┤
                          10/19 ── Ewe   E, E:  11/20 × 10/19 = 110/380
                                                                ───────
                                                      Total:    380/380 ✓
```

Look at the second-pick branches. After a **ram** is taken, there are 19 slips left and only **8** rams: so 8/19. After a **ewe** is taken, there are still 9 rams in 19: so 9/19. The probabilities **change** because the first slip wasn't put back. Without replacement, the picks are **not independent**.

```
P(both rams)       = 72/380  ≈ 0.189
P(one of each)     = 99/380 + 99/380 = 198/380 ≈ 0.521     (two paths: add)
P(both ewes)       = 110/380 ≈ 0.289
Check: 0.189 + 0.521 + 0.289 ≈ 1 ✓
```

**In words:** "If Shahzeb picks two lambs, there's about a 19% chance both are rams, and about a 52% chance he gets one of each."

### With replacement

If Shahzeb **puts the first slip back**, the second pick is exactly like the first: 9/20 and 11/20 on every branch. Then:

```
P(both rams) = 9/20 × 9/20 = 81/400 ≈ 0.2025
```

Slightly more than without replacement (0.189), because the first ram goes back in and can be picked again.

---

## Part 5: "At least one"

"At least one" means one, or two, or three, or... That can be a lot of paths. The **complement** makes it easy:

**P(at least one) = 1 − P(none)**

### Worked example 7: at least one ram

From the tree: P(at least one ram in two picks) = 1 − P(both ewes) = 1 − 110/380 = 270/380 ≈ **0.711**.

(The long way: 72/380 + 99/380 + 99/380 = 270/380 ✓. Same answer, three times the work.)

### Worked example 8: at least one six in four rolls

Roll a dice four times. What's the chance of at least one 6?

```
P(no 6 on one roll)          = 5/6
P(no 6 in four rolls)        = 5/6 × 5/6 × 5/6 × 5/6 = (5/6)⁴ ≈ 0.482   (rolls are independent)
P(at least one 6)            = 1 − 0.482 ≈ 0.518
```

**In words:** "In four rolls, you have a slightly better than even chance (about 52%) of getting at least one six."

(This was a famous puzzle in France in the 1650s. A gambler noticed he won slightly more often than he lost betting on "at least one six in four rolls", and couldn't understand why. He asked the mathematician Blaise Pascal, and the answer started the mathematics of probability.)

---

## Summary (read twice)

- **Conditional probability** P(A | B): the chance of A **given** B. From a table: **shrink to the B row (or column)**. Formula: P(A | B) = P(A and B) ÷ P(B).
- **P(A | B) ≠ P(B | A).** "Of the rams, how many heavy?" is not "Of the heavy, how many rams?"
- **Independent:** P(A | B) = P(A). Knowing B tells you nothing about A. (Not the same as mutually exclusive!)
- **Multiplication rule:** P(A and B) = P(A) × P(B | A). If independent: P(A) × P(B).
- **Tree diagrams:** multiply **along** a path; add **different** paths. Branches from one point add to 1.
- **Without replacement:** the second probabilities change (not independent). **With replacement:** they stay the same.
- **At least one** = 1 − P(none).
- **Baba's frost:** P(early snow) = 0.3, but P(early snow | early frost) = 0.6.

## Checklist: tick when done

- [ ] Found three conditional probabilities from Baba's snow-and-frost table.
- [ ] Found P(heavy | ram) and P(ram | heavy), and can explain why they're different.
- [ ] Decided whether four pairs of events are independent.
- [ ] Used the multiplication rule for independent and non-independent events.
- [ ] Drew the tree diagram for two picks without replacement, and checked the paths add to 1.
- [ ] Found P(at least one six in four rolls) with the complement.
- [ ] Did the revision questions.

## Skill tip

**Say "of the".** To find P(A | B) without mistakes, say it out loud as "**of the** B's, what fraction are A?" P(heavy | ram): "of the rams, what fraction are heavy?" Then you know which row to look at, and which number goes on the bottom of the fraction.

## Study tip

**Draw the tree first.** For any problem with two or more steps ("first... then..."), draw the tree before you calculate anything, even if it seems obvious. Write the probability on every branch. Check that each pair of branches adds to 1. Then multiply along and add across. The tree does the thinking for you.

---

## Revision questions

1. A bag has 5 red and 3 blue beads. Two are taken **without** replacement. Draw a tree diagram, and find P(both red), P(both blue) and P(one of each).
2. Repeat question 1 **with** replacement. Which answers change, and why?
3. In a class of 40: 24 have a phone; of those, 18 use WhatsApp. Of the 16 without a phone, 0 use WhatsApp. Find P(WhatsApp | phone) and P(phone | WhatsApp).
4. A dice is rolled. A = "even", B = "a 4 or more". Find P(A | B). Are A and B independent?
5. P(rain on a day in March) = 0.3, and days are independent (a simplification). Find P(rain on Monday and Tuesday) and P(at least one of the two days is dry).
6. A coin is tossed three times. Find P(at least one head).
7. Explain the difference between "independent" and "mutually exclusive", with an example of each.

## Homework

1. **Your own conditional.** Think of a sign people use to predict something (dark clouds and rain; a red evening sky and a fine next day; a cough and a cold). Keep a record for two weeks, or ask an older person for their experience. Make a two-way table, and find P(event | sign) and P(event | no sign). Does the sign help?
2. **The gambler.** Roll a dice four times, and record whether you got at least one 6. Do this 20 times (80 rolls). What fraction of the 20 had at least one 6? Is it close to 0.518?

---

## Connections: how today links to everything else

- **Week 6:** two-way tables and the complement: today they give conditional probabilities and "at least one".
- **Week 4:** "two flocks in one": being a ram changes what weight to expect. That's a conditional idea.
- **Tomorrow:** counting: when there are too many branches to draw a tree.
- **Week 9:** Bayes' theorem: turning P(B | A) into P(A | B). The vet's test.
- **Week 10:** the binomial distribution: a tree with many independent steps.

## End of Statistics, Chapter 31

The snow came on the ninth of December.

Zarak woke to silence: the deep, wrapped-in-wool silence of snow on the hills. He went to the window. The yard was white, properly white this time, and still falling. The Ilum mountain had disappeared.

Baba was already outside, of course, in his old coat, with snow on his cap, looking up.

"Early," he said, when Zarak came out with two cups of tea. "Before the fifteenth."

"Sixty percent," said Zarak. "After the frost. We were right."

Baba took the tea, and held it in both hands for the warmth, and didn't drink it for a while.

"Sixty percent means it might not have come," he said at last.

"Yes. Four years in ten, after an early frost, it doesn't."

"But it came." Baba looked at the snow on the sheep-pen roof, and the sheep crowded together inside. "So, were we right? Or lucky?"

Zarak thought about it. It was a better question than it sounded.

"Both," he said. "We were right to expect it. And lucky that it did what we expected."

Baba drank his tea, finally, in one long swallow. "That," he said, "is what my father used to say about everything."

---

## A word for you before you sleep

Today you learnt the most important idea in probability: that probabilities **change** when you learn something. You found conditional probabilities from tables, saw that P(A | B) is not P(B | A), tested for independence, and drew tree diagrams for things that happen one after another. You saw Baba's frost double the chance of snow. Tomorrow: how to count when there are too many branches to draw.

---

## Notes (hard words explained)

- **[N1] Conditional probability, P(A | B):** the probability of A when you know B has happened. Read "the probability of A given B".
- **[N2] Independent:** two events where knowing one happened doesn't change the probability of the other.
- **[N3] Multiplication rule:** P(A and B) = P(A) × P(B | A).
- **[N4] Tree diagram:** a diagram with branches for each step, showing the outcomes and their probabilities.
- **Gambler's fallacy:** the false belief that past results of independent events (like coin tosses) change future ones ("tails is due").
- **Trough:** a long open container for animals to drink or eat from.
