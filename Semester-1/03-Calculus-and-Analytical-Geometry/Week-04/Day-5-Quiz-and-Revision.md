# Calculus Week 4, Day 5: Quiz and Revision

**Type:** Revision + quiz (24 marks)
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a pen of a different colour, a timer

---

## Yesterday, today, tomorrow

- **Yesterday:** 20 practice problems on functions.
- **Today:** revise the week in 20 minutes, a 30-minute quiz, then mark it.
- **Next week:** **trigonometry, exponentials and logarithms**: the last new kinds of function you need before calculus begins.

## Our story: The shadow of the rock (Calculus, Chapter 20)

The quiz came back on Tuesday: **22/24**. Not one circle sign wrong; not one sign wrong at all. One mark lost on a domain: he'd found that x² − 16 is zero when x = 4, and forgotten that it's also zero when x = −4. And one mark in Part C, where he'd worked out both costs and then forgotten to say whether Sana's idea was sensible.

He wrote it in his mistake diary before Madam Shazia even reached his desk: *Week 4. Look for the other answer.* Then he looked back up the page: *Signs. Finishing. Circle signs are opposite.* Four weeks, four things. And three of them, he realised, he hadn't got wrong for a while.

Madam Shazia stopped at his desk anyway. She looked at the diary, not the quiz.

"Your mistakes are getting smaller," she said. "That's what progress looks like. Not no mistakes. Smaller ones."

Then she went to the front of the class, and held up a stick, about a metre long.

"Next week," she said, "we need three new kinds of function. Here's the first one." She went to the window, where the sun was coming in, and stood the stick upright on the sill. It made a shadow on the floor. "This stick is one metre tall. Its shadow is..." She measured it with a tape. "Seventy centimetres. Now. The big rock above Zarak's grandfather's spring." She looked at Zarak. "How tall is it?"

"Very tall," said Zarak. "Taller than a house. Nobody can climb it."

"So you can't measure it with a tape. But you **can** measure its **shadow**, lying on the ground." She smiled. "At the same moment, the sun makes the same angle with the stick and with the rock. If the stick's shadow is 0.7 of its height, then the rock's shadow is 0.7 of the rock's height. Measure the shadow, and you have the rock."

"That's like the gharat working backwards," said Imran. "Shadow to height."

"It's an inverse function," said Madam Shazia. "And the function that connects the angle of the sun to the shadow is called **tangent**. Next week: trigonometry." She put the stick down. "Your homework, if the sun shines this weekend, is to measure something that's too tall to measure."

> **Big question for you:** Zarak's mistakes didn't disappear; they got **smaller**. Madam Shazia says that's what progress looks like. Do you agree? Can you see your own mistakes getting smaller in any part of your life: your typing, your programming, your English?

---

## Part 1: Revision (20 minutes)

### Week 4 in one page

| Day | The big ideas |
|---|---|
| 1 | **Function:** each input gives **exactly one** output. **f(x):** replace every x with the input, **in brackets**. **Domain:** allowed inputs (no ÷ 0, no √ of a negative, and the story's limits). **Range:** possible outputs (draw the graph). **Vertical line test.** **Piecewise:** different rules for different x's; in Python, `if`/`elif`/`else`. |
| 2 | **Composite** f(g(x)): inside first. Order matters. Break functions into **inside** and **outside**. **Inverse** f⁻¹: y = f(x), solve for x, swap. Only **one-to-one** functions have inverses (horizontal line test). Graph of f⁻¹ = mirror of f in y = x. **Transformations:** f(x) + k up; f(x − h) **right** ("later means right"); −f(x) flip; af(x) stretch. **Even:** f(−x) = f(x). **Odd:** f(−x) = −f(x). |
| 3 | Wool: M(W(s)) = 875s, and its inverse. The biggest pen: A(x) = 25 − (x − 5)², biggest at the top, where the graph is **flat**. Bus fares: piecewise. The flood: D(t) = h(t − 3) − 0.5. |
| 4 | 20 problems. A4: [f(x + h) − f(x)]/h for x² gets close to 2x as h gets tiny. **Remember this.** |

### Quick self-test (out loud)

1. What's the one rule that makes something a function?
2. f(x) = x² − x. What's f(−2)?
3. What two things are never allowed in a domain (with real numbers)?
4. Is a circle the graph of a function? Why not?
5. f(g(x)): which one do you do first?
6. How do you find an inverse, in three steps?
7. Which way does y = (x + 5)² move the graph of y = x²?
8. What is special about the graph of an even function?

### Your mistake diary

Look at last week's "one thing". Is it fixed? Write this week's underneath.

---

## Part 2: The quiz (30 minutes)

Close everything. Timer: **30 minutes**. No calculator, no Thonny, no Desmos. Write every step.

### Part A: Multiple choice (8 marks, 1 each)

1. f(x) = 3x − 5. f(−2) =
   (a) −11  (b) 1  (c) −1  (d) 11
2. The domain of f(x) = 1/(x + 6) is
   (a) x ≠ 6  (b) x ≠ −6  (c) x > −6  (d) all real numbers
3. The range of f(x) = x² − 2 is
   (a) all real numbers  (b) y ≥ 0  (c) y ≥ −2  (d) y ≤ −2
4. Which of these is **not** the graph of a function?
   (a) y = x²  (b) y = 2x + 1  (c) x² + y² = 1  (d) y = |x|
5. f(x) = x + 1 and g(x) = 2x. f(g(4)) =
   (a) 10  (b) 9  (c) 8  (d) 5
6. The inverse of f(x) = x/2 + 3 is
   (a) 2x − 6  (b) 2(x + 3)  (c) x/2 − 3  (d) 2x − 3
7. The graph of y = (x + 3)² is the graph of y = x² moved
   (a) up 3  (b) down 3  (c) right 3  (d) left 3
8. Which function is **odd**?
   (a) x²  (b) x³  (c) x² + 1  (d) |x|

### Part B: Short answers (10 marks, 2 each)

1. g(x) = x² − 4x. Find g(−3), and g(x + 2) simplified.
2. Find the domain of (a) f(x) = √(2x − 8) (b) h(x) = 4/(x² − 16).
3. f(x) = 2x − 1 and g(x) = x² + 3. Find f(g(x)) and g(f(x)), simplified.
4. Find the inverse of f(x) = (3x + 2)/5. Check it with x = 6.
5. Write y = x² + 8x + 10 in the form (x + a)² + b. Give the lowest point of the graph and the range.

### Part C: Ustad Gul's offer (6 marks)

Ustad Gul sells tea at Rs 60 a cup. But if you buy **5 or more** cups at once, every cup is Rs 50.

(a) Write the cost T(n) of n cups as a piecewise function. Find T(3) and T(5). (2 marks)
(b) Imran needs 4 cups for his group. Sana says he should buy 5 instead. Compare the cost of 4 cups and 5 cups. Is Sana's idea sensible? (2 marks)
(c) Imran has Rs 400. What is the greatest number of cups he can buy? Show your working. (2 marks)

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark in a different colour. One small slip with correct working = 1 mark out of 2.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Calculus, Week 4, with your Day 4 practice mark.
5. Add every mistake to your mistake diary.

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 5 with confidence |
| 16–20 | Good | Redo the problems you got wrong, and the matching Day 4 section |
| 11–15 | Getting there | Find your "one thing". Redo the Day 1 and Day 2 worked examples |
| 0–10 | Not yet | Make a table and a graph for every worked example this weekend, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 4** in the [Calculus README](../README.md) (section H).
2. Keep your notebook pages safe.
3. **Your stone:** the fourth stone goes in the Calculus jar.
4. **Weekend task (if it's sunny):** measure the height of something too tall to measure: a tree, a pole, a building. Stand a stick of known height upright, and measure its shadow. At the same time, measure the tall thing's shadow. Then: height of tall thing = its shadow × (stick height ÷ stick shadow). Bring your answer to Week 5.

---

## Checklist: tick when done

- [ ] Read "Week 4 in one page" and did the self-test out loud.
- [ ] Checked last week's "one thing" in my mistake diary.
- [ ] Did the quiz in 30 minutes, with brackets every time I put something into a function.
- [ ] Marked it, and wrote my mark out of 20 in PROGRESS.md.
- [ ] Wrote this week's "one thing" in my mistake diary.
- [ ] Ticked Week 4 in the README, and put a stone in the jar.
- [ ] Measured something tall with shadows (if the sun shone).

## Skill tip

**Look for the other answer.** Square roots have two answers (±). Quadratics usually have two. x² − 16 = 0 has two. Absolute value equations have two. Whenever a square or an absolute value is involved, stop and ask: is there another answer I've missed? Zarak lost a mark this week by forgetting −4.

## Study tip

**Count your progress in "one things".** Look at your mistake diary from the start. How many of the old "one things" do you still get wrong? If the answer is "fewer than before", you're making real progress, even if your marks don't show it yet. Mistakes that get smaller are the best sign of all.

---

## Connections: how today links to everything else

- **Weeks 1 to 3:** functions use everything: algebra, equations, graphs.
- **Programming Week 4:** `if`/`elif` for piecewise functions. **Programming Week 7 (coming):** `def` makes Python functions: machines with inputs and outputs, just like these.
- **Week 5:** trigonometric, exponential and logarithmic functions. Logarithms are inverses of exponentials.
- **Week 6:** **limits**: what does f(x) get close to, as x gets close to a number?
- **Week 7:** the derivative, from the expression you met in A4 on Day 4.

## End of Calculus, Chapter 20

On Saturday the sun shone. At four in the afternoon, Zarak, Sana, Imran and Shahzeb climbed up to the big rock above the spring, carrying Baba's shepherd stick and the measuring tape.

Baba's stick was exactly 1.5 metres long; Zarak measured it twice. He stood it upright on a flat stone. Its shadow was 1.2 metres.

The rock's shadow lay across the grass behind it, long and dark, reaching almost to Torn Ear's spring. They measured it with the tape, from the bottom of the rock to the tip of the shadow, in three goes because the tape was too short: 9.6 metres.

Sana did it in her head, of course. "Stick: shadow over height is 1.2 over 1.5. That's 0.8. So the rock's shadow is 0.8 of the rock's height. 9.6 divided by 0.8..."

"Twelve," said Zarak, a second behind her.

They all looked up at the rock. Twelve metres. Four times as tall as the gharat. Taller than any house in Daggar.

"Nobody's ever measured it," said Imran, "and we just did. Without touching it."

Shahzeb, who'd been very quiet, held up his hand flat against the sky, closed one eye, and squinted at the top of the rock. "Twelve," he agreed solemnly, as if he'd checked it.

Zarak put the fourth stone in his pocket for the jar: a chip of grey stone from the foot of the rock. *Twelve metres*, he thought. *A number nobody had, and now we have it.*

---

## A word for you

Four weeks done. A quarter of the course. You've rebuilt numbers and algebra, learned to solve equations, put everything on a grid, and now met the idea at the heart of calculus: the function. Next week brings the last new kinds of function: the ones that describe angles and waves, and the ones that describe growth (like the rumour from Week 1). After that, in Week 6, calculus itself begins. You're ready.

---

## Notes (hard words explained)

- **Shadow:** the dark shape on the ground where an object blocks the sunlight.
- **Trigonometry:** the maths of triangles and angles. It's how you can find a height from a shadow. (Week 5.)
- **Progress:** getting better compared with before.
