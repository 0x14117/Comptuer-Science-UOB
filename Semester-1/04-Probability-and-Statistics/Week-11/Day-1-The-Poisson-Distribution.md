# Statistics Week 11, Day 1: The Poisson Distribution

**Type:** Lecture
**Time:** about 1 hour 30 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a scientific calculator (with an **eˣ** key)

---

## Yesterday, today, tomorrow

- **Last week:** random variables, expected value, and the binomial distribution B(n, p): successes in a **fixed** number of tries.
- **Today:** the **Poisson distribution**: the number of times something happens in a fixed **time** or **space**, when there's no fixed number of tries. Wolves in a week, customers in ten minutes, typing mistakes on a page. Its formula, its mean λ, and when to use it.
- **Tomorrow:** **continuous** random variables: when probability becomes **area**.

## Our story: The tally sticks (Statistics, Chapter 51)

On Sunday, after the wolf tracks, Baba went into the storeroom and came back with a bundle of sticks tied with string.

There were five of them, each about as long as his forearm, cut from the walnut tree and smoothed with a knife. Each one was covered in small notches, in groups, with a deeper cut between each group.

"Wolf sticks," said Baba, and put them on the table. "One for each winter. My father did it, and I do it. A deep cut for each week. A small notch for each time I see fresh wolf tracks near the fold."

Zarak picked one up. He counted the deep cuts: twelve. Twelve winter weeks, from the first snow to the thaw. Between them, the small notches: none, then two, then one, then none, then three...

"Why do you keep them?"

"To know if the wolves are getting bolder," said Baba. "If one winter has many more notches, I build the wall higher. I put the dogs out at night."

Zarak counted all five sticks. Sixty weeks. Seventy-two notches. **1.2 wolf visits a week**, on average.

He thought about last week's lesson. Was it binomial? No. There was no n. A wolf didn't have "eighteen tries" at the fold, like eighteen ewes. It just came, or it didn't, any night, any hour. You could have none in a week, or one, or five, and there was no top to it.

On Monday he showed the sticks to Sir Javed, and Sir Javed held them for a long time, turning them in the light from the window.

"In 1898," he said at last, "a Russian-born statistician called Bortkiewicz[N1] counted how many soldiers in the Prussian[N2] army had been killed by a kick from a horse. Ten groups of soldiers, for twenty years. Two hundred numbers. Most years, nobody. Some years, one. Very rarely, three or four." He put the sticks down gently. "And he found that his numbers fitted, almost exactly, a formula that a Frenchman called Poisson had written sixty years before. For things that happen **rarely**, **randomly**, at a **steady rate**." He smiled. "Horse kicks in Prussia. Wolves in Buner. The same formula."

> **Big question for you:** Baba's father kept a record with notches on a stick, and Baba kept doing it, for more than fifty years, without knowing any statistics. Why do people keep records like this? What records does your family keep, on paper or in memory, and what could they tell you if you counted them?

---

## Today's goals

By the end of today you can:

1. Say when a count follows a **Poisson distribution**, and when it doesn't.
2. Use the Poisson formula P(X = r) = e^(−λ) λʳ ÷ r!.
3. Use **E(X) = Var(X) = λ**.
4. **Scale** λ to a different length of time or space.
5. Use the Poisson as an **approximation** to the binomial when n is large and p is small.

---

## Part 1: When is it Poisson?

The binomial counts successes in **n tries**. But many counts have no tries at all:

- the number of wolf visits in a week;
- the number of customers who come into Chacha's shop in 10 minutes;
- the number of typing mistakes on a page;
- the number of cars on the Daggar road in a minute;
- the number of potholes in a kilometre of road.

There is a **time** (or a **space**), and things happen **in** it. We can count them, but we can't count the "failures": how many times did a wolf **not** come?

A count X follows a **Poisson distribution** when:

1. Events happen **at random**, one at a time.
2. They happen **independently**: one event doesn't make another more or less likely.
3. They happen at a **steady average rate**: the same rate across the whole time (or space).

Then we write **X ~ Po(λ)**, where **λ** (the Greek letter *lambda*[N3]) is the **average number** of events in the time or space we're looking at.

### When it's **not** Poisson

- **Not one at a time / not independent:** wolves that come in a **pack** of four arrive together. If we count **wolves**, one visit gives 4 at once. (Count **visits** instead.)
- **Not a steady rate:** customers at Chacha's shop in a whole day. The rate is much higher at 5 p.m. than at 2 a.m. (Use a short time when the rate is steady.)
- **A fixed number of tries:** the number of heads in 10 tosses. That's binomial.

---

## Part 2: The Poisson formula

> If X ~ Po(λ), then for r = 0, 1, 2, 3, ... (with no top):
> ```
>                 e^(−λ) × λʳ
> P(X = r)  =  ─────────────
>                     r!
> ```
> **e** ≈ 2.71828 is the number from Calculus Week 5. On your calculator, use the **eˣ** key.

You don't need to know where this comes from yet (it comes from the binomial, with n very large and p very small; see Part 4). You do need to use it carefully.

### Worked example 1: wolves in a week

Baba's sticks give λ = 1.2 visits a week. X ~ Po(1.2).

```
e^(−1.2) ≈ 0.3012

P(X = 0) = 0.3012 × 1.2⁰ / 0! = 0.3012 × 1 / 1      ≈ 0.301
P(X = 1) = 0.3012 × 1.2¹ / 1! = 0.3012 × 1.2 / 1    ≈ 0.361
P(X = 2) = 0.3012 × 1.2² / 2! = 0.3012 × 1.44 / 2   ≈ 0.217
P(X = 3) = 0.3012 × 1.2³ / 3! = 0.3012 × 1.728 / 6  ≈ 0.087
```

```
P(X ≥ 3) = 1 − P(0) − P(1) − P(2) = 1 − 0.301 − 0.361 − 0.217 ≈ 0.121
```

**In words:** in a typical winter week, there's about a 30% chance of no wolf visits at all, and about a 12% chance (1 week in 8) of three or more.

A useful trick: each probability is the one before, times λ, divided by r:

```
P(1) = P(0) × 1.2/1     P(2) = P(1) × 1.2/2     P(3) = P(2) × 1.2/3
```

### Worked example 2: Chacha's customers

On a weekday afternoon, an average of 3 customers come into Chacha's shop every 10 minutes. X ~ Po(3).

```
P(X = 0) = e^(−3)            ≈ 0.0498
P(X = 1) = e^(−3) × 3        ≈ 0.1494
P(X = 2) = e^(−3) × 9/2      ≈ 0.2240
P(X ≥ 2) = 1 − 0.0498 − 0.1494 ≈ 0.801
```

**In words:** Chacha can expect a quiet 10 minutes (no customers) only about 1 time in 20. If he goes out for 10 minutes, there's an 80% chance he misses 2 or more customers.

> 💭 **Pause and think:** In the binomial, X could be at most n. In the Poisson, X can be **any** whole number: 0, 1, 2, ..., 100, ... with no top. Could Chacha get 100 customers in 10 minutes? The formula says yes, but with a probability so small it's practically zero. Why is that a sensible answer?

---

## Part 3: Mean, variance, and scaling

> If X ~ Po(λ):
> ```
> E(X) = λ          Var(X) = λ          SD(X) = √λ
> ```
> The mean and the variance are **the same**.

That's a useful check on real data: if the mean and variance of your counts are close, a Poisson model might fit. If the variance is much **bigger** than the mean, events are probably **clumping** together (not independent).

### Worked example 3: the horse kicks

Bortkiewicz's 200 numbers (deaths per army group per year):

| Deaths | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Number of group-years | 109 | 65 | 22 | 3 | 1 |

Mean = (0 + 65 + 44 + 9 + 4) ÷ 200 = 122 ÷ 200 = **0.61**. Variance ≈ **0.61** too. A Poisson fit! With λ = 0.61, the expected counts are 200 × P(r):

| Deaths | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Observed | 109 | 65 | 22 | 3 | 1 |
| Poisson, λ = 0.61 | 108.7 | 66.3 | 20.2 | 4.1 | 0.6 |

Very close. Rare, random, independent, at a steady rate: horse kicks are a perfect Poisson.

### Scaling λ

If the rate is steady, λ is **proportional** to the length of time (or space):

- Wolves: 1.2 a week → 1.2 × 12 = **14.4** in a 12-week winter → 1.2 ÷ 7 ≈ **0.17** a night.
- Chacha: 3 per 10 minutes → **9** per half hour → **18** per hour.
- Typing mistakes: 0.5 per page → **2** per 4 pages.

### Worked example 4: Laila's typing

In ICT, Laila makes 0.5 typing mistakes per page on average. She types a 4-page essay. Find P(no mistakes in the essay).

For 4 pages, λ = 4 × 0.5 = 2.

```
P(X = 0) = e^(−2) ≈ 0.135
```

**In words:** only about 1 essay in 7 will have no mistakes at all. Laila should always check.

---

## Part 4: Poisson as an approximation to the binomial

If n is **large** and p is **small**, the binomial B(n, p) is very close to the Poisson with **λ = np**. (That's where the formula comes from.) The Poisson is much easier to work out: no huge nCr.

**Rule of thumb:** use it when n ≥ 50 and np ≤ 5.

### Worked example 5: a rare problem in lambs

In a large flock area, 1 lamb in 500 is born with a twisted leg (p = 0.002). The Daggar valley has 1000 lambs this spring. Find P(no lambs with a twisted leg) and P(exactly 3).

λ = np = 1000 × 0.002 = 2.

| | Binomial B(1000, 0.002) | Poisson Po(2) |
|---|---|---|
| P(X = 0) | 0.998¹⁰⁰⁰ ≈ 0.1351 | e^(−2) ≈ 0.1353 |
| P(X = 3) | 1000C3 × 0.002³ × 0.998⁹⁹⁷ ≈ 0.1806 | e^(−2) × 8/6 ≈ 0.1804 |

Almost exactly the same, and the Poisson needed no 1000C3.

---

## Summary (read twice)

- **Poisson** X ~ Po(λ): the number of events in a fixed time or space, when events are **random**, **independent**, **one at a time**, at a **steady rate**. No fixed number of tries; no top.
- **P(X = r) = e^(−λ) λʳ / r!**, for r = 0, 1, 2, ...
- Quick chain: P(r) = P(r − 1) × λ / r.
- **E(X) = Var(X) = λ.** SD = √λ. If data's variance ≈ mean, Poisson may fit.
- **Scale λ** with the length of time or space.
- **Approximation:** B(n, p) ≈ Po(np) when n is large and p is small.
- Wolves: λ = 1.2 a week; P(0) ≈ 0.301, P(3 or more) ≈ 0.121.

## Checklist: tick when done

- [ ] Can give three examples of Poisson counts, and one that breaks each condition.
- [ ] Found P(0), P(1), P(2), P(3) for the wolves, using the chain P(r) = P(r − 1) × λ / r.
- [ ] Found P(at least 2) for Chacha's customers.
- [ ] Checked the horse kick data: mean ≈ variance.
- [ ] Scaled λ for the wolves and for Laila's typing.
- [ ] Compared the binomial and Poisson for the twisted-leg lambs.
- [ ] Did the revision questions.

## Skill tip

**Write λ for the right length first.** Before any Poisson calculation, write one line: "**In [this time or space], λ = ...**". Most Poisson mistakes come from using the rate for one week when the question asks about a night, or a rate for one page when the question asks about four. Scale first, then use the formula.

## Study tip

**Find the e key.** Before tomorrow, find the **eˣ** key on your calculator (often SHIFT + ln). Check: e¹ should give 2.71828..., and e^(−1.2) should give 0.30119... If your calculator has no eˣ key, use 2.71828 with the power key: 2.71828^(−1.2). Practise until it's quick.

---

## Revision questions

1. X ~ Po(4). Find P(X = 2) and P(X ≤ 1).
2. Cars pass Baba's gate at an average of 6 an hour. Find P(no cars in 10 minutes) and P(at least 2 cars in 10 minutes).
3. Sana counts the number of goats that come to the stream each morning, for 30 mornings. The mean is 2.1 and the variance is 4.5. Is a Poisson model a good idea? Why or why not?
4. Which of these could be Poisson? For each one that can't, say why.
   (a) The number of phone calls Chacha gets in an hour.
   (b) The number of heads in 10 tosses of a coin.
   (c) The number of potholes in a kilometre of the Daggar road.
   (d) The number of students absent from a class of 30.
5. Laila makes 0.5 typing mistakes per page. She types 6 pages. Find P(no mistakes) and P(at most 2 mistakes).
6. 500 eggs; each is cracked with probability 0.004. Use a Poisson approximation to find P(exactly 3 cracked).
7. A shop gets an average of 2 customers every 5 minutes. Find the probability of no customers in 15 minutes.

## Homework

**Count something rare.** For 20 days (or 20 equal periods), count something that happens rarely and at random: the number of times a dog barks in 5 minutes at 9 p.m., the number of motorbikes that pass in 2 minutes, the number of the letter "z" on a page of a newspaper. Find the mean and variance. Are they close? If they are, compare your counts with Po(mean).

---

## Connections: how today links to everything else

- **Week 10:** the binomial. Poisson is its limit when n is large and p is small.
- **Calculus Week 5:** the number e, and e^(−λ).
- **Calculus Weeks 12 to 14:** integration: tomorrow's continuous random variables use **area under a curve**.
- **ICT:** typing mistakes per page; data entry errors per spreadsheet.
- **Computer science:** the number of requests to a website per second, the number of bugs per 1000 lines of code, and the number of messages arriving at a server are all modelled with the Poisson distribution.

## End of Statistics, Chapter 51

That evening, Zarak made a table from Baba's five sticks: how many weeks had 0 visits, how many had 1, and so on. Then, next to it, what the Poisson formula said, with λ = 1.2.

| Visits in a week | 0 | 1 | 2 | 3 | 4 or more |
|---|---|---|---|---|---|
| Baba's sticks (60 weeks) | 19 | 20 | 13 | 6 | 2 |
| Poisson, λ = 1.2 | 18.1 | 21.7 | 13.0 | 5.2 | 2.0 |

He showed Baba.

"Your sticks," he said, "and a Frenchman's formula from 1837. They nearly agree."

Baba ran his thumb along the notches on the oldest stick, his father's. "So the wolves come by a formula."

"Not exactly. They come at random. But random has a shape." Zarak pointed at the row. "If one winter had a lot more than this, then you'd know something had changed."

Baba nodded slowly. "That's what the sticks are for," he said. "That's what they were always for." He picked up a knife from the shelf, and a new stick, freshly cut from the walnut tree, and he made the first deep cut, for this week.

Then, after a moment, one small notch.

---

## A word for you before you sleep

Today you met the Poisson distribution: the shape of randomness for things that happen rarely, at random, at a steady rate. Wolves, customers, typing mistakes, horse kicks: the same formula fits them all. You also saw how to check whether it fits, by comparing the mean and variance, and how to use it as a shortcut for the binomial. Tomorrow, a new idea: when the random variable is **measured**, not counted.

---

## Notes (hard words explained)

- **[N1] Bortkiewicz:** Ladislaus Bortkiewicz (1868–1931), a statistician who showed that rare events like horse kick deaths follow the Poisson distribution.
- **[N2] Prussian:** from Prussia, a powerful German state in the 1800s.
- **[N3] Lambda (λ):** a Greek letter, used for the average number of events in a Poisson distribution.
