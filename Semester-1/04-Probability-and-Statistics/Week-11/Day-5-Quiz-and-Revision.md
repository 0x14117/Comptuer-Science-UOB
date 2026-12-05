# Statistics Week 11, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a ruler, a scientific calculator, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on the Poisson and continuous random variables. And the old wolf.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** the **normal distribution**: the bell-shaped curve of lamb weights, heights and exam marks, and the most important distribution in statistics.

## Our story: Counted or measured? (Statistics, Chapter 55)

The quiz came back on Thursday: **23/24**.

Part C was Shahzeb's shooting stars[N1]. Sir Javed had heard about them from Laila: on clear December nights, Shahzeb had started lying on the roof in three blankets, counting shooting stars, and writing the numbers on the wall of the storeroom in chalk.

Zarak lost one mark, on C(c). *Find the probability that Shahzeb sees **fewer than 2** shooting stars in 30 minutes.*

He'd written P(X ≤ 2) = P(0) + P(1) + P(2) = 0.423.

But "fewer than 2" meant 0 or 1. Not 2. The answer was 0.199.

He knew why he'd done it. All week, on Tuesday's continuous variables, he'd been saying "< and ≤ are the same". For bus waits and snow depths and lamb weights, they were. A single value had no width; it didn't matter whether you included it.

But shooting stars weren't measured. They were **counted**. And for counts, P(X = 2) wasn't zero. It was 0.224: nearly a quarter. Including it or not made all the difference.

"Counted or measured," he said to Sana, at break. "I should have asked first."

"Week 1," said Sana. "Discrete or continuous. Day 1, page 1." She grinned. "Everything comes back."

That evening, he wrote in his mistake diary:

*Counted or measured? For counts, < and ≤ are different. For measurements, they're the same. Ask first.*

Eleven "one things".

> **Big question for you:** Zarak learned a rule ("< and ≤ are the same") that was true for one kind of thing, and used it on another kind where it was false. Rules that work in one place and fail in another are everywhere: in cooking, in driving, in manners in different families. How can you tell when a rule you've learned applies, and when it doesn't?

---

## Part 1: Revision (20 minutes)

### Week 11 in one page

| Day | The big ideas |
|---|---|
| 1 | **Poisson** X ~ Po(λ): events in a fixed time or space; **random, independent, one at a time, steady rate**; no top. **P(X = r) = e^(−λ) λʳ / r!**; chain P(r) = P(r − 1) × λ/r. **E(X) = Var(X) = λ.** **Scale λ** to the time. **B(n, p) ≈ Po(np)** when n is large and p small. Wolves λ = 1.2/week: P(0) ≈ 0.301. Horse kicks: mean 0.61, variance 0.61. |
| 2 | **Continuous**: measured. **Density curve**: f(x) ≥ 0, total area 1; **P(a < X < b) = area**. **P(X = a) = 0**, so < and ≤ are the same (for continuous only!). **Relative frequency density** = rel. freq. ÷ width. **Uniform U(a, b)**: f = 1/(b − a); mean (a + b)/2; SD (b − a)/√12. **Triangles**: ½ × base × height. **Median**: half the area to the left. Bus U(0, 20): mean 10, SD 5.77. |
| 3 | Wolf sticks: 60 weeks, mean 1.2, variance 1.19: Poisson fits. Whole winter λ = 14.4, SD 3.8. This winter: 7 in 3 weeks: P ≈ 0.07; 8: P ≈ 0.03. Bus waits: mean 10.0, SD 5.36: uniform fits. `poisson.py`. |
| 4 | 20 problems. The old wolf: statistics says "probably changed"; going out with a torch says **why**. Poisson + Bayes: P(hungry wolf \| 9 visits) ≈ 0.80. |

### Quick self-test (out loud)

1. What are the conditions for a Poisson distribution?
2. Write the Poisson formula. What's the quick chain for the next probability?
3. What are the mean and variance of a Poisson?
4. How do you change λ for a different length of time?
5. When can you use a Poisson instead of a binomial?
6. Why is P(X = 4) = 0 for a lamb's weight, but not for the number of wolf visits?
7. What are f(x), the mean and the SD of U(a, b)?
8. How do you find the median of a continuous distribution?

### Your mistake diary

Read it from the first page. Ten weeks, ten "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and ruler. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. A Poisson distribution is used for
   (a) the number of successes in n tries  (b) the number of events in a fixed time or space  (c) a measured quantity like weight  (d) the waiting time for a bus
2. X ~ Po(3). E(X) is
   (a) 3  (b) 9  (c) √3  (d) 1/3
3. X ~ Po(3). Var(X) is
   (a) √3  (b) 9  (c) 3  (d) 1.5
4. Calls arrive at an average of 2 an hour. For 3 hours, λ is
   (a) 2  (b) 5  (c) 2/3  (d) 6
5. X is a continuous random variable. P(X = 2) is
   (a) 0  (b) f(2)  (c) 0.5  (d) 1
6. X ~ U(0, 10). P(X < 3) is
   (a) 0.1  (b) 0.3  (c) 3  (d) 0.7
7. X ~ U(0, 10). E(X) is
   (a) 10  (b) 0  (c) 5  (d) 2.89
8. The total area under a density curve is
   (a) 0  (b) 1  (c) 100  (d) it depends on the curve

### Part B: Short answers (10 marks, 2 each)

1. X ~ Po(2.5). Find P(X = 0) and P(X = 2).
2. Chacha's phone rings an average of 3 times an hour. Find P(no calls in 20 minutes) and P(at least 2 calls in an hour).
3. 400 eggs are packed; each is cracked with probability 0.005, independently. Use a Poisson approximation to find P(at most 1 cracked egg).
4. W ~ U(0, 12). Find f(w), P(3 < W < 7) and SD(W).
5. X has a symmetric triangle density from 0 to 10, with its peak at 5. Find the height of the peak, and P(X < 4).

### Part C: Shahzeb's shooting stars (6 marks)

On clear December nights, Shahzeb sees an average of 6 shooting stars an hour from the roof.

(a) Give two reasons why the number of shooting stars in a time period could follow a Poisson distribution. (1 mark)
(b) Find λ for 30 minutes, and P(exactly 3 shooting stars in 30 minutes). (1 mark)
(c) Find P(**fewer than 2** shooting stars in 30 minutes). (2 marks)
(d) Find the mean and SD of the number in 30 minutes. (1 mark)
(e) Bibi lets Shahzeb stay on the roof for only 10 minutes. Find P(he sees at least one). (1 mark)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer without a sentence, where one is asked for, loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 11, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 12 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, sketching each one |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 11** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the eleventh stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 11 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 11 in the README, and put a stone in the jar.

## Skill tip

**Three distributions, three questions.** Before any probability question about "how many" or "how much", ask: (1) **Counted in n tries?** Binomial B(n, p). (2) **Counted in a time or space, no n?** Poisson Po(λ). (3) **Measured?** A continuous distribution: uniform, triangle, or (next week) normal. Write the name of the distribution at the top of your answer before you start.

## Study tip

**Make a distribution card.** On one card, make three columns: Binomial, Poisson, Uniform. In each, write: when to use it, the formula, the mean, the variance, and one example from the flock. Next week, add a fourth column: Normal. By Week 16, this card will hold half the course.

---

## Connections: how today links to everything else

- **Week 1:** discrete (counted) and continuous (measured): the difference that cost Zarak a mark.
- **Week 10:** the binomial. The Poisson is its partner for counts with no n.
- **Week 12:** the normal distribution: the bell curve.
- **Calculus Weeks 12 and 13:** integration: areas under any density curve.
- **Week 14:** "is this many wolf visits surprising?" becomes a proper hypothesis test.

## End of Statistics, Chapter 55

On Saturday, Zarak put the eleventh stone in the Statistics jar.

That evening, it was clear and very cold, and Shahzeb went up on the roof in his three blankets with a piece of chalk, and Zarak went with him.

They lay on their backs and looked up. The sky over Daggar in December was so full of stars that it looked dusty.

"There," said Shahzeb, and made a chalk mark on the roof beside him. Then, a minute later, "There!" And another mark.

They counted for an hour. Seven shooting stars. Shahzeb drew seven lines.

"Is seven a lot?" he asked.

"You'd expect six," said Zarak. "Seven is ordinary. Very ordinary."

Shahzeb seemed disappointed. Then he said, "What's the most I could see?"

"There's no top. That's the thing about Poisson. You could see twenty. It's just very, very unlikely."

Shahzeb thought about this for a while, looking up at the sky.

"I'm going to stay up till I see twenty," he announced.

"Bibi says ten minutes."

"Bibi," said Shahzeb, with dignity, "doesn't understand Poisson."

But when Bibi called, five minutes later, he went down anyway, with his blankets trailing behind him and his chalk in his fist, and the seven lines on the roof stayed there until it snowed.

---

## A word for you

Eleven weeks. You've now met four probability distributions: the binomial for counts in n tries, the Poisson for counts in time or space, and the uniform and triangle shapes for measurements, where probability is area. Next week, the most famous one of all: the normal distribution, the bell curve. You've seen its shape already, in every histogram of lamb weights since Week 2. Next week, you'll learn its rules.

---

## Notes (hard words explained)

- **[N1] Shooting star:** a small piece of rock or dust from space that burns up in the air and makes a short streak of light in the night sky.
