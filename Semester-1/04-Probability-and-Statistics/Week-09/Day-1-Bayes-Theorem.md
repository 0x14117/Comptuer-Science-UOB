# Statistics Week 9, Day 1: Bayes' Theorem

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator

---

## Yesterday, today, tomorrow

- **Last week:** the midterm. Your eighth "one thing": say what it means.
- **Today:** **Bayes' theorem**[N1]: how to turn P(B | A) into P(A | B), the "which way round" problem, with one formula. The words doctors and vets use: **prior**, **posterior**, **sensitivity**, **specificity**, **false positive**. And why a rare disease makes a good test look bad.
- **Tomorrow:** more than two causes, and **updating**: what happens when the evidence keeps coming.

## Our story: The minister's notebook (Statistics, Chapter 41)

On Monday, Sir Javed wrote one line on the board, and then stood back and waited.

```
P(rain | late) = ?
```

"Zarak lost a mark on this in the quiz," he said. Zarak felt his ears go hot. "So did Imran. So did eleven of you. And it's not your fault. Nobody had given you a tool for it." He put the chalk down. "Today, you get the tool."

He told them about a man called Thomas Bayes. An English minister[N2], who lived nearly three hundred years ago, and preached in a small church on Sundays, and did mathematics in his notebook for the rest of the week. He worked out how to turn a probability **round**: how to go from "if it rains, how likely is the bus to be late?" to "the bus is late, so how likely is it that it rained?"

"He never published it," said Sir Javed. "He died, and a friend found it in his papers, two years later, and sent it to the Royal Society[N3] in London. That was 1763." He tapped the board. "And today, every spam filter on your phone, every medical test, every self-driving car, uses what that minister wrote in his notebook."

He drew the bus-and-rain tree, the same one from the quiz. Then underneath it, he wrote:

```
             P(late | rain) × P(rain)
P(rain | late) = ────────────────────────
                       P(late)
```

Imran stared at it for a long time. Then he said, slowly, "That's just... the tree. The top is the rain-and-late path. The bottom is all the late paths added up."

"Yes."

"So Bayes didn't discover anything new? It's just the tree, in one line?"

Sir Javed smiled, the first real smile Zarak had seen from him in weeks. "Imran, that's the best question anyone has asked in this room all year. Yes. Bayes didn't discover anything you don't already know. He just wrote it down so clearly that nobody would ever have to work it out again." He picked up the chalk. "That's what the best mathematics is. Not new magic. Old sense, written down clearly."

Imran looked enormously pleased, and wrote **OLD SENSE** at the top of his page, in capitals.

> **Big question for you:** Bayes' theorem is about **changing your mind** when new evidence arrives: you start with a belief (the prior), you see something (the evidence), and you end with a new belief (the posterior). In your own life, how do you change your mind? Do you change it too easily, after one piece of evidence? Or too slowly, even when the evidence keeps coming? What would a "fair" amount of changing your mind look like?

---

## Today's goals

By the end of today you can:

1. Reverse a conditional probability with **natural frequencies** (a table of counts).
2. Use **Bayes' theorem**, and the **law of total probability** for the bottom line.
3. Use the words **prior**, **posterior**, **sensitivity**, **specificity**, **false positive**, **false negative** and **base rate**.
4. Explain why a positive result for a **rare** disease is often wrong.

---

## Part 1: Turning it round with counts

You already know one way to turn a probability round: **imagine many cases, and count**. That's what you did for the vet's test in Week 7.

### Worked example 1: the bus and the rain, with 1000 mornings

P(rain) = 0.4. If it rains, P(late) = 0.5. If it's dry, P(late) = 0.2.

Imagine **1000 winter mornings**:

- Rainy: 0.4 × 1000 = **400**. Late on 0.5 × 400 = **200** of them.
- Dry: **600**. Late on 0.2 × 600 = **120** of them.

| | Late | On time | Total |
|---|---|---|---|
| **Rain** | 200 | 200 | 400 |
| **Dry** | 120 | 480 | 600 |
| **Total** | **320** | 680 | 1000 |

The bus is late. **Shrink** to the "late" column: 320 mornings. Of those, 200 were rainy.

```
P(rain | late) = 200 / 320 = 0.625
```

**In words:** when the bus is late, it rained on about 5 of every 8 such mornings.

This always works. Now we'll write it as a formula, so you don't need to imagine 1000 mornings every time.

---

## Part 2: Bayes' theorem

The multiplication rule (Week 7) says we can find P(A and B) **two ways**, depending on which happens "first":

```
P(A and B) = P(A) × P(B | A)
P(A and B) = P(B) × P(A | B)
```

Both are the same number. So:

```
P(B) × P(A | B) = P(A) × P(B | A)
```

Divide both sides by P(B):

> **Bayes' theorem**
> ```
>              P(B | A) × P(A)
> P(A | B) = ─────────────────
>                   P(B)
> ```

The **top** is one path of the tree: A, then B.
The **bottom** is **all** the paths that end in B.

### The bottom line: the law of total probability

Usually, you don't know P(B) directly. You find it by adding the tree paths that end in B. If A either happens or doesn't:

> **The law of total probability**[N4]
> ```
> P(B) = P(B | A) × P(A)  +  P(B | not A) × P(not A)
> ```

So the full version of Bayes, ready to use, is:

```
                     P(B | A) × P(A)
P(A | B) = ─────────────────────────────────────────
           P(B | A) × P(A)  +  P(B | not A) × P(not A)
```

It looks big. But it's only the tree: **the path you want, divided by all the paths that end where you are.**

### Worked example 2: the bus and the rain, with the formula

A = rain, B = late.

```
P(late) = P(late | rain) × P(rain) + P(late | dry) × P(dry)
        = 0.5 × 0.4 + 0.2 × 0.6
        = 0.20 + 0.12 = 0.32

P(rain | late) = (0.5 × 0.4) / 0.32 = 0.20 / 0.32 = 0.625
```

The same answer as the 1000 mornings. ✓ (The 1000 mornings are just these numbers × 1000.)

### Worked example 3: Baba's frost, turned round

From Week 7: P(early snow | early frost) = 0.6, P(early frost) = 15/40 = 0.375, and P(early snow) = 12/40 = 0.3. Find P(early frost | early snow).

```
                          P(snow | frost) × P(frost)     0.6 × 0.375     0.225
P(frost | snow) = ─────────────────────────── = ─────────── = ───── = 0.75
                              P(snow)                     0.3          0.3
```

That's the 9 out of 12 you found from the table in Week 7. ✓ **In words:** of the winters with early snow, 75% had an early frost first.

> 💭 **Pause and think:** P(snow | frost) = 0.6 but P(frost | snow) = 0.75. Bayes tells you exactly how they're connected: you multiply by P(frost) and divide by P(snow). So the two are equal only when P(A) = P(B). How often do you think that happens?

### Try it

**Try 1.** P(A) = 0.3, P(B | A) = 0.8 and P(B | not A) = 0.4. Find P(B), then P(A | B).

**Try 2.** Mamu buys maize seed: 60% of it comes from packet X, and 40% from packet Y. 10% of packet X seeds fail to grow; 30% of packet Y seeds fail. A seed fails. Find the probability that it came from packet Y.

*(Answers: Try 1: P(B) = 0.24 + 0.28 = 0.52; P(A | B) = 0.24 ÷ 0.52 ≈ 0.462. Try 2: P(fail) = 0.06 + 0.12 = 0.18; P(Y | fail) = 0.12 ÷ 0.18 ≈ 0.667.)*

---

## Part 3: The words

Bayes' theorem is used so much that its parts have names.

| Word | Means | In the bus example |
|---|---|---|
| **Prior**[N5] P(A) | What you believed **before** the evidence | P(rain) = 0.4 |
| **Evidence** B | What you saw | The bus is late |
| **Posterior**[N6] P(A \| B) | What you believe **after** the evidence | P(rain \| late) = 0.625 |

The evidence moved your belief from 0.4 to 0.625. That's Bayes: **prior + evidence → posterior.**

For **tests** (medical tests, the vet's test, a machine checking eggs), there are more words:

| Word | Means | The vet's test |
|---|---|---|
| **Base rate** (prevalence[N7]) | The fraction who really have it, P(sick) | 2% |
| **Sensitivity**[N8] | P(positive \| sick): how often it **catches** the sick | 90% |
| **Specificity**[N9] | P(negative \| healthy): how often it **clears** the healthy | 95% |
| **False positive** | Says positive, but really healthy | 5% of healthy sheep |
| **False negative** | Says negative, but really sick | 10% of sick sheep |

A good test has high sensitivity **and** high specificity. But, as you'll see, that's not enough.

---

## Part 4: The vet's test, with the formula

### Worked example 4: P(sick | positive)

A = sick, B = positive. Prior P(sick) = 0.02. Sensitivity P(positive | sick) = 0.9. P(positive | healthy) = 1 − 0.95 = 0.05.

```
P(positive) = P(pos | sick) × P(sick) + P(pos | healthy) × P(healthy)
            = 0.9 × 0.02  +  0.05 × 0.98
            = 0.018 + 0.049
            = 0.067

P(sick | positive) = 0.018 / 0.067 ≈ 0.269
```

The same as the 18 out of 67 sheep in Week 7. ✓

**In words:** if a sheep from Buner tests positive, the chance that it's really sick is only about **27%**. About **73%** of positive results are false alarms.

Look at the bottom line: **0.018** (real positives) + **0.049** (false positives). The false positives are bigger. Why? Because the healthy sheep (98%) outnumber the sick ones (2%) by **49 to 1**. A small mistake rate (5%) on a **huge** group makes more mistakes than a big catch rate (90%) on a **tiny** group.

### Worked example 5: the same test, a different base rate

Suppose a flock where **20%** of sheep are sick (an outbreak). Same test.

```
P(positive) = 0.9 × 0.2 + 0.05 × 0.8 = 0.18 + 0.04 = 0.22
P(sick | positive) = 0.18 / 0.22 ≈ 0.818
```

**The same test**, and now a positive result is right about **82%** of the time.

Here's the whole picture: the vet's test (sensitivity 90%, specificity 95%) at different base rates.

| Base rate P(sick) | 0.1% | 1% | 2% | 5% | 20% | 50% |
|---|---|---|---|---|---|---|
| **P(sick \| positive)** | 0.018 | 0.154 | 0.269 | 0.486 | 0.818 | 0.947 |

> **The big lesson of Bayes:** what a positive result **means** depends on how common the disease is **before** you test. The test doesn't change. The **prior** does.

Forgetting the prior is called **base rate neglect**[N10]. It's what Baba did when he heard "nine times out of ten" and thought "ninety percent sure". It's what doctors do, too, in study after study.

### Worked example 6: what about a negative result?

The sheep tests **negative**. How sure can we be that it's healthy?

```
P(negative) = P(neg | sick) × P(sick) + P(neg | healthy) × P(healthy)
            = 0.1 × 0.02  +  0.95 × 0.98
            = 0.002 + 0.931
            = 0.933

P(sick | negative) = 0.002 / 0.933 ≈ 0.0021
```

**In words:** if the test says "negative", the chance the sheep is sick anyway is only about 0.2%, about 1 in 470. For a rare disease, a **negative** result is very trustworthy; a **positive** result is the one to check again.

> 💭 **Pause and think:** For the vet's test, a negative is about 99.8% trustworthy, and a positive only about 27%. Same test. Why does it work so much better one way than the other? (Hint: think about who is in the "negative" column: nearly all healthy sheep.)

---

## Summary (read twice)

- **Turning a conditional round:** imagine 1000 cases, make a table of counts, shrink. Or use Bayes.
- **Bayes' theorem:** P(A | B) = P(B | A) × P(A) ÷ P(B). **The path you want, divided by all the paths that end where you are.**
- **Law of total probability:** P(B) = P(B | A) P(A) + P(B | not A) P(not A): add the tree paths that end in B.
- **Prior** (before) + **evidence** → **posterior** (after).
- **Sensitivity** = P(positive | sick). **Specificity** = P(negative | healthy). **False positive:** positive but healthy. **False negative:** negative but sick.
- **Base rate neglect:** forgetting how rare something is. For a rare disease, even a good test gives **more false positives than true ones**.
- The vet's test in Buner: P(sick | positive) ≈ **0.27**; P(sick | negative) ≈ **0.002**.

## Checklist: tick when done

- [ ] Turned the bus-and-rain round with 1000 mornings.
- [ ] Wrote Bayes' theorem from the multiplication rule, two ways.
- [ ] Used the law of total probability for the bottom line.
- [ ] Did Try 1 and Try 2.
- [ ] Can explain prior, posterior, sensitivity, specificity and false positive in my own words.
- [ ] Worked out the vet's test with the formula, at 2% and at 20%.
- [ ] Did the revision questions.

## Skill tip

**Draw the tree, then read Bayes off it.** You don't need to memorise the big formula. Draw the tree (cause first, then evidence). Circle every path that ends in what you **saw**. Add them: that's the bottom. The one circled path that starts with what you **want**: that's the top. Divide. Done. The formula is just a description of the tree.

## Study tip

**Use 1000 when you're stuck.** If the formula ever feels confusing, go back to natural frequencies: imagine 1000 (or 10 000) cases and fill in a table of counts. It's slower, but you can't get it the wrong way round, because you can **see** the column you're shrinking to. Studies show that doctors taught with counts make far fewer mistakes than doctors taught with formulas.

---

## Revision questions

1. P(A) = 0.25, P(B | A) = 0.8 and P(B | not A) = 0.2. Find P(B) and P(A | B).
2. Use Bayes to turn Baba's frost the other way: from P(frost | snow) = 0.75, P(snow) = 0.3 and P(frost) = 0.375, find P(snow | frost). Check it against Week 7.
3. The vet's test (sensitivity 90%, specificity 95%) is used on a flock where 5% of sheep are sick. Find P(sick | positive).
4. A better test has sensitivity 90% and specificity **99%**. In Buner (2% sick), find P(sick | positive). How much better is it than the old test's 0.27?
5. Imagine 1000 people. 1% have a disease. A test catches 80% of those who have it, and wrongly says "positive" for 10% of those who don't. Make a table of counts, and find P(disease | positive).
6. For the bus and the rain, find P(dry | on time).
7. "Most road accidents happen within 5 km of home. So the roads near home are the most dangerous." Explain the mistake, using the words "of the" and "base rate".

## Homework

**Explain it to someone.** Choose one person at home who has never heard of Bayes. Explain the vet's test to them with **50 stones**: 1 dark stone for a sick sheep, 49 light ones for healthy sheep. The test catches the dark one, but also about 1 in 20 of the light ones, so about 2 or 3 light stones. How many stones does the test call "sick"? How many of them are really sick? Write down what they said.

---

## Connections: how today links to everything else

- **Week 7:** conditional probability, trees and the vet's test (D20): today, the formula behind them.
- **Tomorrow:** three or more causes, and using Bayes **again and again** as evidence arrives.
- **Programming Week 9:** lists. On Day 3, a list of base rates goes into a Bayes function.
- **Computer science:** spam filters, medical AI, speech recognition and self-driving cars all use Bayes. A whole family of machine learning methods is called **Bayesian**.
- **Week 14:** hypothesis tests ask a cousin of today's question: how surprising is this evidence, if nothing is going on?

## End of Statistics, Chapter 41

On the bus home, Zarak did the bus-and-rain question again, with the formula, in the margin of his notebook. 0.20 over 0.32. 0.625. It took him thirty seconds.

Then he did the vet's test. 0.018 over 0.067. 0.27.

He looked at the two numbers on the bottom: 0.018, the real positives, and 0.049, the false alarms. The false alarms were nearly three times bigger.

He thought about Baba's question: *When you understand it, explain it to me. Slowly. Like the frost.*

He understood it now. He could write it in one line. But Baba couldn't read the line, and wouldn't trust it if he could. Baba trusted things he could count with his own hands.

*Things he could count with his own hands*, Zarak thought.

He looked out of the window, at the riverbed going past, white and grey with stones.

---

## A word for you before you sleep

Today you learned a theorem nearly three hundred years old, from a quiet man who never published it. It's the mathematics of **changing your mind**: start with what you believed, look at the evidence, end with a better belief. And it comes with a warning that most people, even experts, never learn: a good test for a rare thing can still be wrong most of the time when it says "yes". You know that now. Tomorrow, what happens when the evidence keeps coming.

---

## Notes (hard words explained)

- **[N1] Theorem:** a mathematical statement that has been proved to be true.
- **[N2] Minister:** here, a priest in a Christian church.
- **[N3] Royal Society:** a famous society of scientists in London, started in 1660.
- **[N4] Law of total probability:** the rule that finds P(B) by adding up every way B can happen.
- **[N5] Prior:** your probability **before** you see the new evidence.
- **[N6] Posterior:** your probability **after** you see the new evidence. (Posterior means "coming after".)
- **[N7] Prevalence:** how common a disease is: the fraction of a group who have it.
- **[N8] Sensitivity:** how good a test is at catching the ones who really have the disease.
- **[N9] Specificity:** how good a test is at clearing the ones who don't have it.
- **[N10] Base rate neglect:** the mistake of ignoring how common or rare something is before the evidence.
