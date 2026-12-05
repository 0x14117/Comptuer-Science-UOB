# Statistics Week 13, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a scientific calculator, the [Normal Table](../Week-12/Normal-Table.md), a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on sample means and confidence intervals. And Chacha's power banks.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **hypothesis tests**. Is a result just chance, or has something really changed? And, at last, Baba's question: are the lambs bigger?

## Our story: One egg or a box? (Statistics, Chapter 65)

The quiz came back on Thursday: **23/24**.

He'd lost one mark on B1. *Bibi's eggs are N(56, 5²). Find the probability that the mean of 25 eggs is more than 57 g.*

He'd written z = (57 − 56) ÷ 5 = 0.2, and got 0.4207. That was the answer for **one** egg. For the mean of 25, the SD was 5 ÷ √25 = 1, and z was 1, and the answer was 0.1587.

Sir Javed had given him one mark out of two, for the method, and written in the margin in green: *One egg, or a box?*

It was exactly worked example 2 from Monday. The box of 12. He'd even written the warning himself: *Before every question, ask: one value, or the mean of n?* And then, in the quiz, he hadn't asked.

That evening, he wrote in his mistake diary:

*One egg, or a box? For the mean of n, use σ ÷ √n. Write "SD(X̄) = ..." first.*

Thirteen "one things".

Then he turned back to the first page, and read all thirteen, from "Underline the key word" in Week 1 to tonight. He noticed something he hadn't noticed before: almost none of them were about not knowing something. Nearly all of them were about **not stopping to ask** something he already knew. Which kind? Which way round? Counted or measured? One egg or a box?

He wrote one more line, under all of them:

*Most of my mistakes are questions I forgot to ask.*

> **Big question for you:** Zarak noticed that most of his mistakes weren't from not knowing, but from not stopping to ask. Is that true of your mistakes too? Look at your own diary. What questions do **you** most often forget to ask? Could you make them into a habit, like checking your mirrors before you drive?

---

## Part 1: Revision (20 minutes)

### Week 13 in one page

| Day | The big ideas |
|---|---|
| 1 | **Parameter** (μ, σ: population, unknown) vs **statistic** (x̄, s: sample, known). X̄ is a random variable. **E(X̄) = μ. SD(X̄) = σ ÷ √n** (the **standard error**). Four times n → half the SE. Population normal → X̄ ~ N(μ, σ²/n). **CLT:** n large (≥ 30) → X̄ ≈ N(μ, σ²/n) **whatever** the population. **One value or a mean?** Shahzeb's cup: 8 sample means from 3.64 to 4.18. |
| 2 | **95% CI: x̄ ± 1.96 × σ ÷ √n**; n large: use s. **90%: 1.645; 99%: 2.576.** More confidence → wider. **"95% confident" = the method catches μ 95 times in 100.** About the mean, not single values. **n = (1.96σ ÷ E)², round up.** **Proportion:** p̂ ± 1.96√(p̂(1 − p̂) ÷ n). Laila's walkers (0.245, 0.635); everyone: 121 of 300. Lambs now (3.70, 4.12), then (3.11, 3.59). |
| 3 | Five samples of 10 eggs: 4 intervals caught 56, sample 4 (59.2) missed. `samples.py`: about 950 of 1000 catch 56. Wolf means of 30 weeks: a bell; of 4 weeks: still skewed. "TAKE ANOTHER SAMPEL." |
| 4 | 20 problems. Power banks: (8 306, 8 894) mAh, so "10 000" was false. Round sample sizes **up**. |

### Quick self-test (out loud)

1. What's the difference between a parameter and a statistic? Give an example of each.
2. What are E(X̄) and SD(X̄)? What is the standard error?
3. What happens to the standard error if you make the sample four times bigger?
4. What does the central limit theorem say? When do you need it?
5. Write the formula for a 95% CI for a mean. What changes for 90% and 99%?
6. What does "95% confident" mean? What does it **not** mean?
7. How do you find the sample size for a given margin of error?
8. Write the formula for a 95% CI for a proportion.

### Your mistake diary

Read it from the first page. Twelve weeks, twelve "one things".

---

## Part 2: The quiz (30 minutes)

Close everything except your calculator and the normal table. Timer: **30 minutes**.

### Part A: Multiple choice (8 marks, 1 each)

1. E(X̄) is
   (a) μ  (b) σ  (c) μ ÷ n  (d) σ ÷ √n
2. σ = 12 and n = 36. SD(X̄) is
   (a) 12  (b) 2  (c) 1/3  (d) 6
3. To halve the standard error, multiply the sample size by
   (a) 2  (b) 4  (c) ½  (d) √2
4. The central limit theorem says that, for large n, X̄ is approximately
   (a) uniform  (b) Poisson  (c) normal  (d) the same shape as the population
5. The z for a 99% confidence interval is
   (a) 1.645  (b) 1.96  (c) 2.326  (d) 2.576
6. Compared with a 95% interval from the same sample, a 99% interval is
   (a) narrower  (b) wider  (c) the same  (d) it depends on x̄
7. A statistic is
   (a) a number about the population  (b) a number worked out from a sample  (c) always equal to μ  (d) the same as σ
8. A 95% confidence interval is (10, 14). The sample mean was
   (a) 10  (b) 12  (c) 14  (d) 2

### Part B: Short answers (10 marks, 2 each)

1. Bibi's eggs are N(56, 5²). Find the probability that the mean of 25 eggs is more than 57 g.
2. A random sample of 36 has x̄ = 45, and σ = 6. Find a 95% confidence interval for μ.
3. In a random sample of 200 households in Buner, 70 have a solar panel. Find a 95% CI for the proportion of all Buner households with a solar panel.
4. σ = 8. How big a sample is needed for a 95% CI with a margin of error of 2?
5. A 95% CI for the mean weight of Haji Rahim's rice bags is (2011.2, 2016.8) g. Explain to Haji Rahim, in two sentences, what "95% confident" means here.

### Part C: The Wagon to Mingora (6 marks)

Zarak times 40 trips of the Wagon from Daggar to Mingora: x̄ = 52 minutes, s = 7 minutes.

(a) Why can we use s in place of σ, and the normal distribution, here? (1 mark)
(b) Find a 95% confidence interval for the mean trip time. (1 mark)
(c) The Wagon company's poster says "Daggar to Mingora: 45 minutes". Comment on this. (1 mark)
(d) Find a 99% confidence interval for the mean trip time. (1 mark)
(e) How many trips would Zarak need to time to get a 95% margin of error of 1 minute? (2 marks)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. An answer without a sentence, where one is asked for, loses its mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Statistics, Week 13, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 14 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Redo the worked examples from Days 1 and 2, writing SD(X̄) every time |
| 0–10 | Not yet | Re-read Days 1 and 2 this weekend, redo every worked example, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 13** in the [Statistics README](../README.md) (section H).
2. Write this week's "one thing" in your mistake diary.
3. **Your stone:** the thirteenth stone in the Statistics jar.

---

## Checklist: tick when done

- [ ] Read "Week 13 in one page" and did the self-test out loud.
- [ ] Did the quiz in 30 minutes.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote my "one thing" in my mistake diary.
- [ ] Ticked Week 13 in the README, and put a stone in the jar.

## Skill tip

**Three questions before any calculation.** By now you have a lot of "one things". Most of them fit into three questions to ask **before** you calculate: (1) **What kind?** Counted or measured? One value or a mean? Which distribution? (2) **Which way?** More or less? Top or bottom? P(A | B) or P(B | A)? (3) **What does it mean?** Write the sentence. Copy these three onto the inside cover of your notebook.

## Study tip

**Add the sample mean to your distribution card.** Under the Normal column, add a line: "**Mean of n: X̄ ~ N(μ, σ²/n)**; SD = σ ÷ √n. CLT: any population, n ≥ 30." And under it: "**95% CI: x̄ ± 1.96 σ ÷ √n**." Next week, you'll add hypothesis tests. By then, that card will hold most of what an exam can ask.

---

## Connections: how today links to everything else

- **Week 1:** samples and populations: thirteen weeks later, you can say how far a random sample might be from the truth.
- **Week 10:** the binomial: the SD of a proportion. **Week 12:** the normal table.
- **Week 14:** hypothesis tests: "if nothing has changed, how unusual is this sample?" They use the same σ ÷ √n.
- **Computer science:** A/B testing (two versions of a website, which is better?), performance testing, and every opinion poll you see on the news.

## End of Statistics, Chapter 65

On Saturday, the snow stopped, and the sky went the hard, bright blue it only goes in winter, and Zarak walked up to the high field with Baba to check the hay store.

They stood at the top for a while, looking down at the valley. Baba took out his tobacco tin, but didn't open it.

"Sir Javed came to the shop," he said. "Chacha's shop. He told me about your power banks."

"Faheem's power banks. And Chacha's."

"He said you made Chacha honest." Baba turned the tin over in his fingers. "And he said, next week, my lambs."

"Next week."

"Will you know? For sure?"

Zarak thought about the intervals in his notebook, folded under the cover: the old lambs and the new, not touching. He thought about the hook scale in the bazaar, forty years ago. About sample four, which had missed.

"Not for sure," he said. "Nobody ever knows for sure. But I'll know how sure."

Baba nodded slowly, as if that were a sensible answer, as if he'd expected it.

"Your grandfather," he said, "used to say: a man who says he's sure is selling something."

He put the tin away, unopened, and they walked back down through the snow.

That evening, Shahzeb chose the thirteenth stone for the jar himself: a small grey one from the stream, smooth on one side and rough on the other.

"Why that one?" asked Laila.

"It's a sample," said Shahzeb. "Of the stream." He thought. "One sample. So it's a guess."

He put it in the jar.

---

## A word for you before you sleep

Thirteen weeks. This week, you learned the idea that makes statistics possible: a random sample, and its mean, and how much that mean wobbles: σ ÷ √n. The central limit theorem told you the wobble is a bell. And confidence intervals turned it into an honest answer: not "the mean is 125", but "we're 95% confident it's between 121 and 129". Next week, the last big idea: hypothesis tests. And Baba's question, at last.
