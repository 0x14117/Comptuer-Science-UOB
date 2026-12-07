# Thinking Room, Week 9, Day 4: The Test That Was Wrong

**Kind of day:** 🔍 Clear thinking
**Time:** 10 minutes
**You need:** your thinking notebook, a pen and a calculator

**Yesterday:** the logic grid. **Today:** a test that's "90% accurate" can still be wrong most of the time. Really. **Tomorrow:** can a number be unfair?

---

## Story: Imran is accused (Thinking Room, Chapter 44)

Madam Gulnaz, the English teacher, ran all the students' essays through an online "AI detector": a program that says if an essay was written by AI.

It flagged Imran's essay. "Written by AI," it said.

Imran was furious. "I wrote it myself! Every word! After the midterm thing, I promised myself I'd do my own work."

"The detector is 90% accurate," said a classmate. "So there's a 90% chance you cheated."

Zarak had just learned Bayes' theorem in Statistics. He took out his notebook. "Wait," he said. "That's not how it works. Let me count."

---

## The idea

Sheryaz, this is one of the most surprising ideas in all of thinking. Let's count, using **1,000 essays**.

Suppose:

- Only **2%** of students really used AI. That's **20** essays. The other **980** are honest.
- The detector catches **90%** of AI essays: it flags **18** of the 20.
- It also wrongly flags **10%** of honest essays: that's **98** of the 980. (This is called a **false positive**[N1].)

So how many essays get flagged? 18 + 98 = **116**.

How many of the flagged essays are really AI? Only **18** out of 116. That's about **16%**.

So if your essay is flagged, there's only about a **16%** chance you really cheated, and an **84%** chance you're innocent! "90% accurate" did **not** mean "90% chance you're guilty".

Why? Because honest students are **so many more** than cheaters. Even a small mistake rate on a big group (10% of 980) makes more wrong flags than right ones. This is the base rate (Week 7) again, and it's exactly what **Bayes' theorem**[N2] calculates.

The same thing happens with medical tests for rare diseases, security cameras that "detect criminals", and spam filters. When the thing you're looking for is **rare**, most alarms are false alarms.

> 💭 **Pause and think:** If **50%** of students used AI (not 2%), would a flag mean more or less? Why?

## Try it (3 minutes)

A rare disease affects **1 in 100** people. A test finds it **90%** of the time when someone has it, and wrongly says "yes" for **10%** of healthy people. Use **1,000** people:

1. How many have the disease? How many test positive among them?
2. How many are healthy? How many of them test positive (false positives)?
3. Of everyone who tests positive, what fraction really has the disease?

(Answers at the bottom.)

## Take this question with you

> **When a machine says someone is guilty, sick or dangerous, what questions should we ask before we believe it?**

## Checklist

- [ ] I followed the 1,000 essays calculation.
- [ ] I know what a false positive is.
- [ ] I did the disease calculation.
- [ ] I copied today's question.

**Skill tip:** When you meet a probability problem with tests, imagine **1,000 people** and **count**. It's much easier than formulas, and it's what doctors are now taught to do.
**Study tip:** This is **Statistics Week 9** (Bayes' theorem). Today you learned it as a story. Now the formula in Statistics will make sense.

**Connections:** **Statistics Week 9**: Bayes' theorem. **Thinking Room Week 7**: base rates. **Week 8**: Imran and the Ring of Gyges. He kept his promise, and a machine still accused him. That's why understanding this maths **protects people**.

🔎 **Go deeper (optional):** search for *false positive paradox* or *Bayes theorem explained with 1000 people*.

## Notes (hard words explained)

- **[N1] False positive:** when a test says "yes" but the true answer is "no". (A **false negative** is when it says "no" but the truth is "yes".)
- **[N2] Bayes' theorem** (say *BAYZ*): a rule for updating a probability when you get new evidence. Named after Thomas Bayes, an English minister, about 260 years ago.

## Answers

<details>
<summary>Click to see</summary>

Pause question: with 50%, 500 cheaters → 450 flagged; 500 honest → 50 flagged. 450 of 500 flags are real: **90%**. When the thing is common, a flag means much more.

1. **10** people have it. **9** test positive.
2. **990** are healthy. 10% of 990 = **99** test positive.
3. 9 ÷ (9 + 99) = 9 ÷ 108 ≈ **8%**. Only about 1 in 12 positives really has the disease. (That's why doctors do a **second** test.)
</details>
