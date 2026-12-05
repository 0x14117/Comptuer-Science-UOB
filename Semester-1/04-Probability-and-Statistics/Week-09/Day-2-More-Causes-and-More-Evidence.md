# Statistics Week 9, Day 2: More Causes, and More Evidence

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator

---

## Yesterday, today, tomorrow

- **Yesterday:** Bayes' theorem: the path you want, divided by all the paths that end where you are. Prior, posterior, sensitivity, specificity. Why a positive result for a rare disease is often wrong.
- **Today:** Bayes with **three or more causes** (the **Bayes table**[N1]); a **spam filter**; and **updating**: using Bayes again and again, as new evidence arrives. Where does the prior come from?
- **Tomorrow:** the data lab. The vet's letter.

## Our story: Fifty stones (Statistics, Chapter 42)

On Tuesday evening, Zarak went out to the sheepfold with a bag.

Baba was there, as he always was at that time, counting the flock in. He counted with stones: as each sheep came through the gate, he moved a stone from his left pocket to his right. He'd done it every evening for fifty years. He said numbers on paper could lie, but stones couldn't.

When the last sheep was in, Zarak said, "Baba. You asked me to explain the vet's test. Slowly. Like the frost."

Baba looked at the bag. "With stones?"

"With stones."

Zarak sat down on the wall, and tipped the bag out onto the flat top: forty-nine pale stones from the riverbed, and one dark one.

"Fifty sheep from Buner," he said. "The dark one is sick. That's about what Dr Nasreen said: two in every hundred, one in fifty." Baba nodded. "Now, the test. If a sheep is sick, the test finds it nine times out of ten. So the dark stone: the test almost always catches it." He moved the dark stone to one side.

"Good," said Baba.

"But if a sheep is healthy, the test is wrong five times in a hundred. One in twenty. There are forty-nine healthy sheep. One in twenty of forty-nine is..." He counted out the pale stones, and moved them across. "Two. Nearly three. Let's say two and a half."

Baba looked at the little pile. One dark stone. Two pale stones, and a half that Zarak had shown with a small chip of stone.

"So," said Zarak. "The test says 'sick' for all of these." He pointed at the pile. "Three and a half sheep. And only **one** of them is really sick."

Baba was quiet for a long time. Then he reached out and touched the pale stones, one by one.

"These ones are healthy," he said. "But the paper says they're sick."

"Yes."

"Because there are so many healthy ones. The test makes small mistakes, but on so many sheep." He sat back. "Like a good shepherd who loses one lamb in a hundred. If he has a thousand lambs, he still loses ten."

"Exactly," said Zarak.

Baba picked up the dark stone, and turned it over in his fingers. "So if the paper says one of my ewes is sick," he said slowly, "she's probably **not**."

"Probably not. About one chance in four that she is."

"And how do we find out which?"

Zarak had been waiting for that question. "We test her again. A different test. And the second test starts where the first one stopped."

> **Big question for you:** Baba trusts stones more than paper, because he can see and count them himself. Zarak didn't argue with that: he used it. When you need to explain something to someone who doesn't trust your way of thinking, what works better: insisting on your way, or finding theirs?

---

## Today's goals

By the end of today you can:

1. Use a **Bayes table** when there are three or more possible causes.
2. Explain how a **spam filter** uses Bayes.
3. **Update** a probability twice or more, as new evidence arrives: the posterior becomes the next **prior**.
4. Explain where a prior comes from, and what happens when two people start with different priors.

---

## Part 1: Three or more causes: the Bayes table

Yesterday, there were two possible causes (rain or dry; sick or healthy). Often there are more. Bayes still works: **each cause's path, divided by all the paths**.

The neatest way is a **Bayes table**, with one row for each cause:

| Cause | Prior P(cause) | P(evidence \| cause) | Prior × P(evidence \| cause) | Posterior |
|---|---|---|---|---|
| ... | | | (the path) | path ÷ total |
| **Total** | **1** | | **P(evidence)** | **1** |

### Worked example 1: why was the bus late?

Winter mornings in Daggar are **dry** (50%), **rainy** (30%) or **snowy** (20%). The Flying Coach is late on 10% of dry mornings, 50% of rainy mornings and 80% of snowy mornings. This morning, the bus was late. What was the weather probably like?

| Weather | Prior | P(late \| weather) | Prior × P(late \| ...) | Posterior |
|---|---|---|---|---|
| Dry | 0.5 | 0.1 | 0.05 | 0.05 ÷ 0.36 ≈ **0.139** |
| Rain | 0.3 | 0.5 | 0.15 | 0.15 ÷ 0.36 ≈ **0.417** |
| Snow | 0.2 | 0.8 | 0.16 | 0.16 ÷ 0.36 ≈ **0.444** |
| **Total** | 1 | | **0.36** | **1.000** ✓ |

**In words:** before we knew anything, snow was the **least** likely weather (20%). After learning the bus was late, snow is the **most** likely (about 44%). The evidence turned the order upside down, because snow makes lateness so much more likely.

The 0.36 at the bottom is P(late): the law of total probability, with three paths instead of two.

### Worked example 2: Chacha's cracked eggs

Chacha buys eggs from three farms. 50% come from farm A, 30% from farm B, 20% from farm C. The fraction cracked is 2% from A, 3% from B and 6% from C. A customer brings back a cracked egg. Which farm did it probably come from?

| Farm | Prior | P(cracked \| farm) | Path | Posterior |
|---|---|---|---|---|
| A | 0.5 | 0.02 | 0.010 | 0.010 ÷ 0.031 ≈ **0.323** |
| B | 0.3 | 0.03 | 0.009 | 0.009 ÷ 0.031 ≈ **0.290** |
| C | 0.2 | 0.06 | 0.012 | 0.012 ÷ 0.031 ≈ **0.387** |
| **Total** | 1 | | **0.031** | **1.000** ✓ |

**In words:** a cracked egg most likely came from farm C (about 39%), even though C sends the **fewest** eggs, because its eggs crack three times as often as A's.

> 💭 **Pause and think:** In both examples, look at the "path" column. The posterior is just each path as a **share** of the total. If you had 1000 eggs, the paths would be 10, 9 and 12 cracked eggs. Of the 31 cracked eggs, 12 come from C. Can you see that the Bayes table and the "1000 cases" method are the same thing?

---

## Part 2: A spam filter

Your email has a **spam filter**[N2]: a program that decides whether each email is junk. One of the oldest and simplest ones is pure Bayes.

### Worked example 3: the word "prize"

Suppose 40% of all emails are spam. The word "prize" appears in 30% of spam emails, but in only 2% of real emails. An email arrives with "prize" in it.

```
P(prize) = P(prize | spam) × P(spam) + P(prize | real) × P(real)
         = 0.30 × 0.4  +  0.02 × 0.6
         = 0.12 + 0.012 = 0.132

P(spam | prize) = 0.12 / 0.132 ≈ 0.909
```

**In words:** an email with "prize" in it is about 91% likely to be spam. The filter would move it to the spam folder.

A real filter does this for **every word** in the email, one after another, updating each time. "Prize" pushes the probability up; "Daggar" or "Ammi" might push it down. That's the next idea: updating.

---

## Part 3: Updating: when the evidence keeps coming

Here's the key idea of today:

> **Updating:** after one piece of evidence, your **posterior** becomes your new **prior** for the next piece of evidence.

Like a shepherd walking up a hill in fog: each step, you see a little more, and you correct your idea of where the path is. You don't start again from the bottom each time.

### Worked example 4: the vet's test, twice

A sheep from Buner tests positive. From yesterday: P(sick | positive) ≈ 0.269. Suppose the sheep is tested **again** (independently), and it's positive **again**.

Now the prior is **0.269**, not 0.02:

```
P(second positive) = 0.9 × 0.269  +  0.05 × 0.731
                   = 0.2418 + 0.0366 = 0.2784

P(sick | two positives) = 0.2418 / 0.2784 ≈ 0.869
```

One positive: about 27%. Two positives: about **87%**. Three positives (do it yourself, from 0.869): about **99%**.

**Check, in one step.** If the two tests are independent, then for a sick sheep, P(two positives) = 0.9 × 0.9 = 0.81, and for a healthy sheep, 0.05 × 0.05 = 0.0025. From the start:

```
P(sick | two positives) = (0.81 × 0.02) / (0.81 × 0.02 + 0.0025 × 0.98)
                        = 0.0162 / (0.0162 + 0.00245)
                        = 0.0162 / 0.01865 ≈ 0.869 ✓
```

Updating step by step gives the same answer as doing it all at once. That's one of the beautiful things about Bayes.

### Worked example 5: positive, then negative

The sheep tests positive (0.269), then negative on the second test:

```
P(negative) = 0.1 × 0.269  +  0.95 × 0.731
            = 0.0269 + 0.6945 = 0.7214

P(sick | positive, then negative) = 0.0269 / 0.7214 ≈ 0.037
```

**In words:** one positive and one negative leave about a 4% chance that the sheep is sick. The negative result **mostly cancels** the positive one. (Not completely: 4% is still more than the 2% we started with.)

### ⚠️ A warning about "independent"

Updating like this assumes the two tests are **independent**: the second test's mistake has nothing to do with the first test's mistake. That's not always true. If a sheep gave a false positive because of something in its blood, the **same** test on the **same** blood might make the **same** mistake again.

That's why doctors and vets usually use a **different** kind of test the second time: a more careful (and more expensive) laboratory test, which makes **different** mistakes.

---

## Part 4: Where does the prior come from?

Every Bayes calculation needs a prior. Where does it come from? From the same three places as any probability (Week 6):

- **Data:** the base rate. "2% of sheep in Buner tested positive last year."
- **Reasoning:** "There are three farms, and I know nothing about which one; so 1/3 each."
- **Judgement:** "This ewe had two healthy lambs this spring, and she's never lost one. I think she's **less** likely than the average Buner sheep to be sick."

Different people can start with different priors. Bayes doesn't hide that: it makes you **write your prior down**, so others can see it and argue with it.

### Worked example 6: two priors, the same evidence

Baba believes his ewe's chance of being sick is only **1%** (she's always been healthy). Dr Nasreen uses the Buner rate, **5%** this year in some villages. The ewe tests positive **twice** on the vet's test.

| | Start (prior) | After 1 positive | After 2 positives |
|---|---|---|---|
| **Baba** | 0.01 | 0.154 | 0.766 |
| **Dr Nasreen** | 0.05 | 0.486 | 0.945 |

They started five times apart (1% and 5%). After two positives, they're much closer (77% and 95%). **The more evidence, the less the prior matters.** With enough evidence, people with different priors end up agreeing.

> 💭 **Pause and think:** This is how science is supposed to work. Two scientists can start with different guesses, but if they both look honestly at the same, growing pile of evidence, their beliefs should come together. What happens if one of them refuses to look at the evidence at all? Is that still Bayes?

---

## Summary (read twice)

- **Bayes table:** one row per cause. Columns: prior, P(evidence | cause), the **path** (prior × P(evidence | cause)), posterior = path ÷ total. The total of the paths is P(evidence).
- Evidence can **reorder** the causes: the least likely cause before can become the most likely after.
- **Spam filter:** P(spam | word) by Bayes, one word after another.
- **Updating:** the posterior becomes the next prior. Step by step gives the same answer as all at once.
- Repeated tests are only **independent** if their mistakes are unconnected. A **different** second test is better.
- **Priors** come from data, reasoning or judgement. Write them down. With more evidence, different priors **come together**.
- The vet's test: one positive ≈ 0.27, two positives ≈ 0.87, three ≈ 0.99; positive then negative ≈ 0.04.

## Checklist: tick when done

- [ ] Made a Bayes table for the late bus (three kinds of weather).
- [ ] Made a Bayes table for Chacha's cracked eggs, and checked it with 1000 eggs.
- [ ] Worked out the spam filter for "prize".
- [ ] Updated the vet's test twice, and checked it in one step.
- [ ] Worked out positive-then-negative.
- [ ] Can explain why a second test should be a **different** test.
- [ ] Did the revision questions.

## Skill tip

**Check that the posteriors add to 1.** In a Bayes table, the posterior column must add to exactly 1 (or 0.999 or 1.001 after rounding). If it doesn't, you've divided by the wrong total, or missed a row. It's a ten-second check that catches most mistakes.

## Study tip

**Keep a "prior" column in your head.** For the next week, whenever you hear a surprising claim ("this medicine works", "this shop is cheaper", "that team always wins"), ask yourself: what did I believe **before**? How strong is this evidence? What should I believe **now**? You'll start to notice how often people change their minds too much, or not at all.

---

## Revision questions

1. Chacha buys cement from three suppliers: 50% from X, 30% from Y and 20% from Z. 1% of X's bags arrive damaged, 2% of Y's and 4% of Z's. A bag arrives damaged. Make a Bayes table and find the probability it came from each supplier.
2. 25% of emails are spam. The word "lottery" appears in 20% of spam emails and 0.5% of real ones. Find P(spam | "lottery").
3. In a village where 5% of sheep are sick, a sheep tests positive **twice** on the vet's test (independently). Find P(sick) after one positive, and after two.
4. A sheep from Buner (2% sick) tests positive on the vet's test, then negative on a second, independent vet's test. Find P(sick) now.
5. Laila has two bags. Bag 1 has 3 red beads and 1 blue; bag 2 has 1 red and 3 blue. She tosses a coin to choose a bag, then takes a bead, looks at it, puts it back, and takes another. Both beads are red. Find P(bag 1 | red, red).
6. Check the table in Worked example 6: start from 0.01 and update twice, then start from 0.05 and update twice.
7. Why might testing the same blood sample twice with the same test **not** be independent? What should a vet do instead?

## Homework

**Be a spam filter.** Look at the messages on a phone (yours, or someone's at home, with permission). Count how many are real and how many are junk (adverts, "you have won", unknown numbers). Pick one word that appears often in the junk. In how many junk messages does it appear? In how many real ones? Use Bayes to find P(junk | that word).

---

## Connections: how today links to everything else

- **Yesterday:** Bayes with two causes. Today: three or more, and more than one piece of evidence.
- **Week 7:** trees with three branches; independence.
- **Tomorrow:** the data lab: the vet's letter, a second test, and a Python program that updates.
- **Computer science:** the **naive Bayes classifier**[N3] used in spam filters, and many machine learning methods, are exactly today's updating, done for thousands of words.
- **Week 13 onwards:** collecting more data makes estimates more certain: the same idea as "more evidence, less dependence on the prior".

## End of Statistics, Chapter 42

When Zarak had finished explaining about the second test, Baba sat on the wall for a while, holding the dark stone.

"The second test," he said. "Does it start from the beginning? From one in fifty?"

"No. It starts from where the first test stopped. If the first test said 'sick', the second one starts from one in four, not one in fifty."

"And if the second one says 'sick' too?"

"Then it's probably true. If both tests say 'sick', I'd believe it."

"And if the second one says 'healthy'?"

"Then she's probably healthy. Very probably."

Baba nodded. He looked down at the stones on the wall, and then he did something Zarak didn't expect. He picked up the dark stone, and the two and a half pale ones, and put them in his waistcoat pocket, separately from his counting stones.

"For Thursday," he said. "When the letter comes."

Then he went in to his tea, and Zarak sat on the wall in the dark, with forty-seven pale stones, listening to the sheep settle for the night.

---

## A word for you before you sleep

Today you learned to weigh more than two causes at once, to see how a spam filter thinks, and to update: to let each new piece of evidence move your belief a little, starting from where the last one left it. That's the heart of Bayesian thinking, and some people say it's the heart of all good thinking. Tomorrow, the letter from Peshawar comes, and you'll use all of it for real.

---

## Notes (hard words explained)

- **[N1] Bayes table:** a table with one row for each possible cause, used to work out Bayes' theorem neatly.
- **[N2] Spam filter:** a program that decides which emails or messages are junk (spam) and moves them out of the way.
- **[N3] Naive Bayes classifier:** a simple machine learning method that uses Bayes' theorem on each word (or feature) separately, as if they were independent.
