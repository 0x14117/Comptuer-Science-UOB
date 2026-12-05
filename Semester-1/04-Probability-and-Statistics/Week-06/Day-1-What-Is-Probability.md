# Statistics Week 6, Day 1: What Is Probability?

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a calculator, a coin, a dice (if you have one)

---

## Yesterday, today, tomorrow

- **Last week:** outliers, z-scores and percentiles. The end of **Part 1: describing data**.
- **Today:** **Part 2: probability** begins. What is a probability? **Experiments**, **outcomes**, **sample spaces** and **events**. Three ways to find a probability: by **reasoning**, by **counting what happened**, and by **judgement**. The probability scale from 0 to 1, and the **complement** rule.
- **Tomorrow:** the rules for combining events: **and**, **or**, tables of outcomes, Venn diagrams and the **addition rule**.

## Our story: Numbers for guesses (Statistics, Chapter 26)

On Monday, Sir Javed came into class with Shahzeb's cup.

Not the same cup, of course: a plastic one from the canteen. But inside it were twenty folded slips of paper, and when he shook it, everyone in the room who'd heard Zarak's Week 1 story smiled.

"Zarak's brother made one of these," said Sir Javed. "Twenty slips, one for each lamb in the new flock book. He calls it the small honest judge." He shook it again. "If I pick one slip without looking, what's the chance it's Kala?"

"One in twenty," said Sana.

"Why?"

"Because there are twenty slips, and Kala is one of them. And they're all the same."

"Good. That's the first kind of probability: **reasoning**. You know how the cup works, so you can work it out without picking anything." He put the cup down. "Now. What's the chance it will snow in Daggar before the fifteenth of December this year?"

Silence.

"You can't reason it out," said Sir Javed. "There's no cup with twenty slips. The weather doesn't come in equal pieces. So what can you do?"

Zarak thought of something.

"Baba's books," he said slowly. "He doesn't only write the lambs. He writes the weather. The first snow, every winter. For forty years."

That evening, he and Baba went through all eleven exercise books, page by page, looking for the first snow of each winter. It took two hours. Baba remembered most of them before Zarak found them. "That was the year of the big flood." "That was the winter your grandmother was ill." Forty winters. Each one a line in a book and a story in Baba's head.

In **12** of the 40 winters, the first snow came before the fifteenth of December.

"Twelve out of forty," said Zarak. "Three in ten. So the chance of early snow is about 0.3. Thirty percent."

Baba looked at the number. He'd been guessing the snow all his life: from the colour of the sky over the Ilum mountain, from the way the sheep crowded together, from the ache in his knee.

"I'd have said one in three," he said.

"That's very close," said Zarak. "0.33. You've been doing probability for forty years, Baba. You just didn't write it as a number."

> **Big question for you:** Baba guesses the snow from the sky, the sheep and his knee. Zarak counts forty winters in a book. Which is better? Can a lifetime of experience be as good as written records? Can it be better? What can a number do that a feeling can't, and what can a feeling do that a number can't?

---

## Today's goals

1. Use the words **experiment**, **outcome**, **sample space** and **event** correctly.
2. Find a probability by **reasoning** (equally likely outcomes): P(A) = favourable ÷ total.
3. Find a probability from **data** (relative frequency), and know why more trials give a better estimate.
4. Know that a probability is between **0 and 1**, and what 0, ½ and 1 mean.
5. Use the **complement** rule: P(not A) = 1 − P(A).
6. Recognise a **subjective** probability (a judgement), and when it's the only kind you can get.

---

## Part 1: The words

Probability has its own words. They're simple ideas with careful names.

| Word | Meaning | Example (one dice) |
|---|---|---|
| **Experiment** **[N1]** | something you do that has an uncertain result | rolling a dice |
| **Outcome** **[N2]** | one possible result | rolling a 4 |
| **Sample space** **[N3]** (S) | the list of **all** possible outcomes | S = {1, 2, 3, 4, 5, 6} |
| **Event** **[N4]** | a group of outcomes you're interested in (a part of S) | "an even number" = {2, 4, 6} |

An event can be a single outcome ("a 6") or many ("more than 2" = {3, 4, 5, 6}). We give events capital letters: A, B, E.

### Worked example 1: sample spaces

| Experiment | Sample space |
|---|---|
| Toss a coin | {Head, Tail} |
| Roll a dice | {1, 2, 3, 4, 5, 6} |
| Pick one slip from Shahzeb's cup | {Gul, Bahar, Kala, Spotty, Little One, lamb 6, ..., lamb 20}: 20 outcomes |
| A ewe gives birth | {one lamb, twins, triplets, ...} |
| Toss two coins | {HH, HT, TH, TT} |

Notice the last one: two coins give **four** outcomes, not three. HT (first coin heads, second tails) and TH (first tails, second heads) are different outcomes. We'll come back to this tomorrow.

---

## Part 2: Probability by reasoning

When all the outcomes are **equally likely** **[N5]** (a fair dice, a fair coin, well-mixed slips), the probability of an event A is:

**P(A) = (number of outcomes in A) ÷ (total number of outcomes)**

P(A) is read "the probability of A".

### Worked example 2: one dice

```
P(6)                = 1 ÷ 6 ≈ 0.167
P(even)             = 3 ÷ 6 = 0.5        (2, 4, 6)
P(more than 4)      = 2 ÷ 6 ≈ 0.333      (5, 6)
P(a 7)              = 0 ÷ 6 = 0          (impossible)
P(less than 7)      = 6 ÷ 6 = 1          (certain)
```

**In words:** "On a fair dice, you have a 1 in 6 chance of rolling a 6, and an even chance (one half) of rolling an even number."

### Worked example 3: Shahzeb's cup

The 20 slips are this spring's lambs. From the flock book: 9 rams, 11 ewes; 9 white, 4 black, 4 brown, 3 spotted; 10 lambs weighed 4.0 kg or more.

```
P(Kala)               = 1 ÷ 20 = 0.05
P(a ram)              = 9 ÷ 20 = 0.45
P(a white lamb)       = 9 ÷ 20 = 0.45
P(a spotted lamb)     = 3 ÷ 20 = 0.15
P(4.0 kg or more)     = 10 ÷ 20 = 0.5
```

**In words:** "If Shahzeb picks one slip at random, there's a 45% chance it's a ram, and an even chance that it's a lamb of 4 kg or more."

⚠️ **Equally likely is a big "if".** The formula only works when every outcome has the same chance. A ewe having one lamb or twins are **two** outcomes, but they are **not** equally likely: one lamb is much more common. You can't say P(twins) = 1 ÷ 2. For that, you need data.

---

## Part 3: The probability scale

Every probability is a number **from 0 to 1**.

```
  0           0.25          0.5          0.75           1
  |-------------|-------------|-------------|-------------|
impossible   unlikely     even chance     likely       certain
```

- **P = 0**: impossible. (Rolling a 7.)
- **P = 1**: certain. (Rolling less than 7.)
- **P = 0.5**: an even chance, "fifty-fifty". (A head on a fair coin.)
- A probability can **never** be negative, and never more than 1. If you get 1.3 or −0.2, you've made a mistake.

You can write a probability as a **fraction** (1/4), a **decimal** (0.25) or a **percentage** (25%). They all mean the same. In this course, decimals or fractions are best for calculating; percentages are good for sentences.

---

## Part 4: The complement

The **complement** **[N6]** of an event A is "A doesn't happen". We write it **A′** (A prime) or "not A".

Either A happens or it doesn't, so the two probabilities add up to 1:

**P(not A) = 1 − P(A)**

### Worked example 4: complements

```
P(not a 6)              = 1 − 1/6 = 5/6 ≈ 0.833
P(not a ram)            = 1 − 0.45 = 0.55        (= P(a ewe) = 11/20 ✓)
P(not white)            = 1 − 0.45 = 0.55
P(snow NOT early)       = 1 − 0.3 = 0.7
```

The complement rule is often the **easy way round**. "What's the chance that a slip is **not** spotted?" You could count the white, black and brown lambs (9 + 4 + 4 = 17, so 17/20). Or you could just do 1 − 3/20 = 17/20. Same answer, less work.

---

## Part 5: Probability from data

For the snow, there's no cup and no equal pieces. So we use what **happened** before. The probability is estimated by the **relative frequency** **[N7]** (Week 2!):

**P(A) ≈ (number of times A happened) ÷ (number of trials)**

### Worked example 5: from Baba's books

```
Early snow:  12 winters out of 40    P(early snow) ≈ 12 ÷ 40 = 0.3
Twins (this spring):  2 sets of twins in 18 births    P(twins) ≈ 2 ÷ 18 ≈ 0.11
Twins (old book):     1 set of twins in 11 births     P(twins) ≈ 1 ÷ 11 ≈ 0.09
```

(This spring, 20 lambs came from 18 ewes: 16 had one lamb, and 2 had twins (Gul and Bahar, and lambs 9 and 11).)

**In words:** "From Baba's records, the chance of the first snow coming before 15 December is about 30%. About 1 ewe in 9 or 10 has twins."

### More trials, better estimate

A probability from data is only an **estimate**. The more trials, the better it usually gets. Zarak tossed a coin and counted heads, writing down the running total:

| Tosses | Heads | Relative frequency |
|---|---|---|
| 10 | 7 | 0.70 |
| 50 | 28 | 0.56 |
| 200 | 104 | 0.52 |
| 1000 | 497 | 0.497 |

After 10 tosses, it looked like the coin favoured heads (0.7). After 1000, the relative frequency had settled close to **0.5**, the probability we'd reason out for a fair coin.

This is called the **law of large numbers** **[N8]**: as the number of trials grows, the relative frequency gets closer and closer to the true probability. It's why Baba's 40 winters are worth more than one person's memory of the last 3, and why the twins estimate from 18 births is still rough.

> 💭 **Pause and think:** After 10 tosses, Zarak's coin gave 7 heads. Is the coin unfair? How many tosses would you want before you were sure? (Week 14 will give you a way to answer this properly.)

---

## Part 6: Probability by judgement

Sometimes you can't reason it out and you have no data. "What's the chance the vet comes on Tuesday?" "What's the chance Imran's team wins next season?" Then a person makes a careful **judgement**: a **subjective probability** **[N9]**.

"I'd say 70%," says Bibi, about the vet. She's not reasoning from equal pieces, and she hasn't counted. She's using what she knows about the vet, the roads, and the weather.

Subjective probabilities are real, and useful: doctors, farmers, judges and weather forecasters use them every day. But two honest people can give different ones, so they're the weakest of the three kinds. Whenever you can, check a judgement against data.

### The three kinds, together

| Kind | How | Example | Strength |
|---|---|---|---|
| **Reasoning** (classical) | equally likely outcomes: favourable ÷ total | a fair dice, Shahzeb's cup | exact, if the outcomes really are equally likely |
| **Data** (relative frequency) | what happened ÷ number of trials | Baba's snow, twins | good with lots of data; only an estimate |
| **Judgement** (subjective) | a careful opinion | Bibi and the vet | sometimes the only kind possible; different people disagree |

---

## Summary (read twice)

- **Experiment:** an action with an uncertain result. **Outcome:** one result. **Sample space S:** all outcomes. **Event:** a group of outcomes.
- **Reasoning:** if outcomes are **equally likely**, P(A) = number in A ÷ total number.
- **0 ≤ P(A) ≤ 1.** 0 = impossible, 1 = certain, 0.5 = even chance.
- **Complement:** P(not A) = 1 − P(A). Often the easy way round.
- **Data:** P(A) ≈ relative frequency = times A happened ÷ trials. **More trials, better estimate** (law of large numbers).
- **Judgement:** a subjective probability, when there's no reasoning and no data.
- **Baba's books:** P(early snow) ≈ 12/40 = 0.3. P(twins) ≈ 2/18 ≈ 0.11 this spring.

## Checklist: tick when done

- [ ] Can explain experiment, outcome, sample space and event, with an example of each.
- [ ] Found the dice and Shahzeb's cup probabilities by reasoning.
- [ ] Know the probability scale, and that P is never below 0 or above 1.
- [ ] Used the complement rule four times.
- [ ] Found probabilities from Baba's records, and know why more trials help.
- [ ] Tossed a coin 20 times myself and found the relative frequency of heads.
- [ ] Did the revision questions.

## Skill tip

**Write the sample space first.** Before any probability, write S = {...} or "S has 20 outcomes". Then write the event: A = {...}. Then count. Most probability mistakes come from not knowing exactly what the possible outcomes are, and the two minutes it takes to write them down saves twenty minutes of confusion.

## Study tip

**Toss and count.** Toss a coin 20 times, and write down H or T each time. Find the relative frequency of heads after 5, 10 and 20 tosses. Then look at your list: what was the longest run of heads in a row? Most people are surprised by how long the runs are. Real randomness is lumpier than we expect.

---

## Revision questions

1. A bag has 3 red beads, 5 blue beads and 2 green beads. One bead is taken at random. Write the sample space (by colour), and find P(red), P(blue), P(not green) and P(yellow).
2. A dice is rolled. Find the probability of: (a) a 3; (b) an odd number; (c) a number less than 3; (d) a number that is not 5.
3. A spinner has 8 equal sections, numbered 1 to 8. Find the probability of spinning: (a) an 8; (b) a multiple of 3; (c) a number bigger than 8.
4. In the last 60 days, it rained on 15 days. Estimate the probability of rain tomorrow. What kind of probability is this?
5. P(a ewe has twins) ≈ 0.11. Find P(a ewe does **not** have twins).
6. Imran says, "The probability that our team wins the next match is 1.2, because we're so good." What's wrong?
7. For each, say which kind of probability (reasoning, data, or judgement) you would use: (a) the chance of a 6 on a fair dice; (b) the chance that a bus from Daggar is late; (c) the chance that a new shop in the bazaar does well.

## Homework

1. **Twenty tosses.** Toss a coin 20 times. Record H or T. Find the relative frequency of heads after 5, 10 and 20 tosses. Is it getting closer to 0.5?
2. **Your own records.** Think of something your family has noticed for years (when the mangoes ripen, when the first snow comes, how often the electricity goes off). Ask someone at home to estimate the probability, then ask them how they know. Is it reasoning, data, or judgement?

---

## Connections: how today links to everything else

- **Week 2:** relative frequency: today it becomes an estimate of probability.
- **Week 1:** Shahzeb's cup and random sampling: every lamb had the **same chance** (1/20) of being picked. That's what "random" means.
- **Tomorrow:** combining events with "and" and "or".
- **Week 9:** Bayes' theorem: how to change a probability when you get new evidence (the vet's test).
- **Programming Week 6:** `random.randint(1, 6)`: a computer dice. In the lab, you'll toss 10 000 coins in a second.

## End of Statistics, Chapter 26

That night, after the snow count, Baba sat for a long time with the eleventh exercise book on his knee.

"My father couldn't write," he said, eventually. "He knew the snow from the sky, like me. But when he died, everything he knew went with him." He turned the book over in his hands. "I started writing because I didn't want that to happen to me. I thought: if I write it down, someone will read it one day."

"I read it," said Zarak.

"You did more than read it." Baba tapped the page with the forty winters. "You made it into a number. Three in ten." He smiled, and it was a smile Zarak didn't see often: slow, and a little surprised. "My father's sky, and my books, and your number. Three men. One snow."

Outside, it was a clear, cold night, and the Ilum mountain was black against the stars. No snow yet. The chance was three in ten.

Baba put the book back in the tin trunk, very carefully, the way you'd put a sleeping lamb back with its mother.

---

## A word for you before you sleep

Today you started the second part of the course: probability, the mathematics of uncertainty. You learnt the words (experiment, outcome, sample space, event), the scale from 0 to 1, the complement rule, and three ways to find a probability: by reasoning, from data, and by judgement. Probability turns guesses into numbers, so that they can be checked, shared, and improved. Tomorrow, the rules for combining them.

---

## Notes (hard words explained)

- **[N1] Experiment (in probability):** any action whose result is uncertain: tossing a coin, picking a slip, a ewe giving birth.
- **[N2] Outcome:** one possible result of an experiment.
- **[N3] Sample space (S):** the list (set) of all possible outcomes.
- **[N4] Event:** a group of outcomes; a part of the sample space.
- **[N5] Equally likely:** every outcome has the same chance.
- **[N6] Complement (A′, "not A"):** the event that A does not happen.
- **[N7] Relative frequency:** the number of times something happened divided by the number of trials.
- **[N8] Law of large numbers:** as the number of trials grows, the relative frequency gets closer to the true probability.
- **[N9] Subjective probability:** a probability based on a person's careful judgement, not on counting or equal outcomes.
- **Trial:** one go at an experiment (one toss, one roll, one winter).
