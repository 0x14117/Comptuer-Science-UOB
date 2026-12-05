# Statistics Week 12, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](Normal-Table.md), a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on the normal distribution. And Laila's sweaters.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **samples**. Laila measured 30 children, not 300. How close is a sample's mean to the truth? The **central limit theorem**, and **confidence intervals**.

## Our story: The second number (Statistics, Chapter 60)

The quiz came back on Thursday: **22/24**.

Both lost marks were on one question, B4. *X ~ N(50, 16). Find P(X > 56).*

Zarak had written z = (56 − 50) ÷ 16 = 0.375. Then 1 − Φ(0.38) = 0.352.

But the 16 wasn't the SD. It was the **variance**. N(μ, σ²). The SD was √16 = 4, and z was 6 ÷ 4 = 1.5, and the answer was 0.0668: five times smaller.

He'd known it. He'd written it in his summary on Monday, in capital letters: THE SECOND NUMBER IS THE VARIANCE. Every question all week had been written N(3.9, 0.5²) or N(56, 5²), with the little ² sitting there to remind him. Then the quiz wrote it as 16, with no ², and his hand did the rest.

"They did it on purpose," said Imran, who had made the same mistake.

"Of course they did it on purpose," said Sana, who hadn't. "That's what a quiz is for."

That evening, Zarak wrote in his mistake diary:

*N(μ, σ²): the second number is the variance. Square root it first. Always write "σ = ..." before z.*

Twelve "one things".

> **Big question for you:** Zarak knew the rule. He'd even written it in capital letters. But when the question looked a little different (16 instead of 4²), he didn't use it. Why is it so hard to use something you know when it appears in a new form? How can you train yourself to notice?

---

## Part 1: Revision (20 minutes)

### Week 12 in one page

| Day | The big ideas |
|---|---|
| 1 | **Normal** X ~ N(μ, σ²): bell, symmetric, one peak, mean = median = mode = μ; **second number = variance**. **68–95–99.7** within 1, 2, 3 SDs. **Standardise:** z = (x − μ) ÷ σ, Z ~ N(0, 1). **Table:** Φ(z) = area to the left. P(Z > z) = 1 − Φ(z); Φ(−z) = 1 − Φ(z); between = Φ(b) − Φ(a). **Sketch, shade, standardise, table, sentence.** Lambs N(3.9, 0.5²): P(W < 4.5) = 0.8849. Sir Javed's board with nails. |
| 2 | **Backwards:** probability → z → **x = μ + zσ**. "Top 10%" → area to the left 0.90. **Middle 95%: μ ± 1.96σ.** Unknown μ or σ: solve x = μ + zσ. Haji Rahim's tin: σ = 15 → μ = 1035 g; σ = 5 → μ = 1012 g. Khan Coach σ = 3.65. |
| 3 | 100 eggs: mean 56.0, SD 5.0; 68, 97, 100 within 1, 2, 3 SDs. Small 10 (model 11.5), medium 68 (67.3), large 22 (21.2). Expected price Rs 30.70. Jumbo line 64.2 g. `normal.py`: `phi` with 1000 rectangles; the board with nails is B(12, ½). |
| 4 | 20 problems. Laila's sweaters: 93, 160, 48. Old lambs N(3.35, 0.42²): 10 of 20 over 4.0 kg has P ≈ 0.00000007. "Top means turn it round." |

### Quick self-test (out loud)

1. Describe the shape of a normal distribution in four facts.
2. In N(μ, σ²), what is the second number? What is the SD of N(10, 25)?
3. What does the 68–95–99.7 rule say?
4. How do you standardise? What does Φ(z) mean?
5. How do you find P(Z > z)? Φ(−z)? P(a < Z < b)?
6. How do you find the value that the top 10% are above?
7. Where does 1.96 come from?
8. When is a normal model a bad idea? Give two examples.

### Your mistake diary

Read it from the first page. Eleven weeks, eleven "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and the normal table. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. The peak of the N(μ, σ²) curve is at
   (a) 0  (b) σ  (c) μ  (d) μ + σ
2. X ~ N(10, 9). The SD of X is
   (a) 9  (b) 3  (c) 81  (d) 10
3. About what percentage of a normal distribution is within 2 SDs of the mean?
   (a) 68%  (b) 50%  (c) 95%  (d) 99.7%
4. Φ(0) is
   (a) 0  (b) 0.5  (c) 1  (d) it depends on μ
5. P(Z > 1.2) is
   (a) 0.8849  (b) 0.1151  (c) 1.2  (d) 0.3849
6. Φ(−1) is
   (a) −0.8413  (b) 0.8413  (c) 0.1587  (d) 0.3413
7. The middle 95% of Z is between
   (a) ±1.645  (b) ±1.96  (c) ±2.576  (d) ±1
8. Which is **least** likely to be normal?
   (a) the heights of adult women  (b) the weights of eggs  (c) the incomes of families in a town  (d) the errors of a scale

### Part B: Short answers (10 marks, 2 each)

1. X ~ N(50, 4²). Find P(X < 53) and P(46 < X < 53).
2. Lamb weights W ~ N(3.9, 0.5²). Find P(W > 4.8). How many of 20 lambs would you expect to weigh more than 4.8 kg?
3. Bibi's eggs are N(56, 5²) grams. Find the weight that only the lightest 20% are below, and the middle 95% of egg weights.
4. X ~ N(50, 16). Find P(X > 56).
5. The time to walk to Daggar bazaar is normal with mean 30 minutes. 10% of walks take longer than 36 minutes. Find the SD.

### Part C: Imran's bowling (6 marks)

Imran's bowling speeds are N(110, 6²) km/h.

(a) Give two reasons why a normal model might be sensible for bowling speeds. (1 mark)
(b) Find the probability that a ball is faster than 120 km/h. (1 mark)
(c) Find the probability that a ball is between 100 and 115 km/h. (1 mark)
(d) Find the speed that only Imran's fastest 5% of balls are above. (1 mark)
(e) An over has 6 balls, and their speeds are independent. Find the probability that **at least one** ball in an over is faster than 120 km/h. (2 marks)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer without a sentence, where one is asked for, loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 12, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 13 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, sketching each one |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 12** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the twelfth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 12 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 12 in the README, and put a stone in the jar.

## Skill tip

**Write σ = ... before you write z.** Every normal question starts with one line: "**μ = ..., σ = ...**". If the question gives N(50, 16), that line says σ = √16 = 4. If it gives N(50, 4²), the line says σ = 4. Writing the line forces you to look at the second number, and decide. It takes five seconds and would have saved Zarak two marks.

## Study tip

**Add a column to your distribution card.** Last week, you made a card with Binomial, Poisson and Uniform. Add **Normal**: when to use it (measured, symmetric, one peak, many small causes); the notation N(μ, σ²); the mean μ and variance σ²; how to find probabilities (standardise, table); and one example (the lambs, N(3.9, 0.5²)). Four distributions on one card.

---

## Connections: how today links to everything else

- **Week 4:** variance and SD: the SD is the square root of the variance. That's the whole of Zarak's mistake.
- **Week 5:** z-scores. **Week 11:** probability is area.
- **Week 13:** sample means are normal, even when the data isn't (the central limit theorem). Confidence intervals use 1.96.
- **Week 14:** hypothesis tests use the table backwards: is a result in the top 5%?
- **Calculus Week 13:** the definite integral: what Φ really is.

## End of Statistics, Chapter 60

On Saturday, it snowed properly, for the first time, and the Daggar road closed, and there was nothing to do.

So Shahzeb made a board with nails.

He used a plank from the storeroom, and a handful of Baba's nails, and a hammer, and a lot of Zarak's help, and it took all morning. The rows of nails weren't quite straight, and the slots at the bottom were made of bits of cardboard. There was no glass, so Laila held a school book across the front.

Shahzeb poured in a cup of maize.

Rattle, rattle. The grains bounced down. And a hill grew in the slots. But it wasn't in the middle. It leaned to the left: tall on the left side, with a long, thin tail stretching off to the right.

Shahzeb was furious. "It's broken. It's not a bell."

Zarak got down on his knees and looked along the rows. "Your nails lean," he said. "All of them. A little bit to the left. So every grain is more likely to go left than right." He sat back. "It's not broken. It's honest. It's showing you exactly what you built."

"So it's wrong?"

"It's **skewed**. Week 5." Zarak thought about it. "If you want a bell, every bounce has to be fifty-fifty."

Shahzeb spent the whole afternoon straightening nails with the side of the hammer, one by one, while the snow came down outside. At four o'clock, he poured in the maize again.

It wasn't perfect. But it was a hill, in the middle, curving down evenly on both sides.

Shahzeb sat and looked at it for a long time. Then he took one grain of maize out of the middle slot and gave it to Zarak.

"For the jar," he said. "It's an ordinary one. From the middle."

Zarak put it in the Statistics jar, the twelfth stone, a yellow one, small and smooth.

At dinner, Baba asked, as he did every few weeks now, "And the lambs?"

"Two more weeks," said Zarak. "But I did a sum." He told Baba about D20: if lambs were the same as forty years ago, ten big lambs out of twenty would happen about seven times in a hundred million.

Baba put his spoon down. "So they're bigger."

"Or," said Zarak, "the hook scale in the bazaar was wrong forty years ago. That's the other thing that could do it."

Baba looked at him for a long moment.

"Two more weeks," he said.

---

## A word for you before you sleep

Twelve weeks. You've now met the most important distribution in statistics: the normal, the bell. You can read its table forwards and backwards, find unknown means and SDs, and tell when it fits and when it doesn't. And you've seen why it's everywhere: lots of small random bounces, added together, always make a bell. Next week, that idea becomes one of the most powerful facts in all of statistics: the central limit theorem.
