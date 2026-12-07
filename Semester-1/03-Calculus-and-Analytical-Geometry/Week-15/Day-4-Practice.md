# Calculus Week 15, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Calculus notebook, a pencil, graph paper, a ruler, a scientific calculator (**degree mode** for angles), Thonny, your method card

---

## Yesterday, today, tomorrow

- **Yesterday:** the problem class: the map of the hill, contours, partial derivatives, the steepest way up, the terraces, and the volume of the hill.
- **Today:** 20 problems on your own, from easy to hard: series, infinite series, vectors, and functions of two variables.
- **Tomorrow:** the quiz, and revision. Then the final, in Week 16.

## Our story: Laila's bicycle (Calculus, Chapter 74)

On Thursday evening, Laila came to Zarak with a plan, written very neatly in her school notebook.

"I'm going to save for a bicycle," she said. "It costs three thousand rupees. Mamu said he'll help, but only if I save it myself first."

"How?"

"Ten rupees this week. Then every week, five more than the week before. Fifteen, twenty, twenty-five." She looked at him seriously. "When will I have three thousand?"

Zarak opened his mouth to say "that's an arithmetic series", and then shut it, because Laila was ten, and didn't want a lecture. She wanted a date.

"Give me five minutes," he said.

He wrote it out. First term 10, difference 5. The sum after n weeks, by Gauss: (n/2)(first + last). Set it equal to 3000. A quadratic. The formula from Week 2. Round **up**, because she couldn't buy the bicycle a week too early.

"Thirty-four weeks," he said. "You'll have three thousand one hundred and forty-five rupees. A hundred and forty-five left over, for a bell."

Laila wrote "34 weeks" in her notebook, and drew a bicycle next to it, with a bell. Then she looked at the long column of numbers on Zarak's page.

"In week thirty-four, I have to save a hundred and seventy-five rupees," she said slowly. "In **one** week."

"Yes. It gets bigger every week. That's how an arithmetic series works."

Laila was quiet. "Maybe I'll start at twenty," she said.

It's problem A5 in today's practice. Try Laila's way first, then try starting at 20.

> **Big question for you:** Laila's plan starts easy and gets harder every week. Some plans start hard and get easier. Which kind do people usually stick to? Which kind is the semester you've just had? And which kind is better for learning something new?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Calculator in degree mode** for angles today.
3. For a sequence: **subtract** to test for arithmetic (d), **divide** to test for geometric (r).
4. For an infinite series: check **−1 < r < 1** before using a/(1 − r).
5. For vectors: **draw** the arrows first, and write down which way x and y point.
6. For a function of two variables: to find ∂h/∂x, **freeze y**; to find ∂h/∂y, **freeze x**.
7. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
8. When finished, mark your work with `Answers.md`.

---

## Section A: Sequences and series

**A1 🟢** For each sequence, say whether it is arithmetic, geometric or neither. Give d or r, and the next two terms.
(a) 7, 11, 15, 19, ... (b) 3, 6, 12, 24, ... (c) 64, 16, 4, 1, ... (d) 1, 4, 9, 16, ...

**A2 🟢** Find: (a) 1 + 2 + 3 + ... + 200 (b) 1 + 3 + 5 + ... + 99 (the odd numbers up to 99). What do you notice about (b)?

**A3 🟡** Find the sum of the first 10 terms of 5 + 10 + 20 + 40 + ...

**A4 🟡** An arithmetic sequence has a₃ = 14 and a₁₀ = 42. Find the first term a, the difference d, and the sum of the first 20 terms.

**A5 🔴** Laila saves Rs 10 in week 1, and Rs 5 more each week than the week before. (a) Find the total after n weeks. (b) After how many weeks does she first have at least Rs 3000? (c) If she starts at Rs 20 instead (still 5 more each week), how many weeks does it take?

---

## Section B: Adding up for ever

**B6 🟢** Find the sum to infinity, if it exists:
(a) 12 + 6 + 3 + 1.5 + ... (b) 1 − ⅓ + ⅑ − 1/27 + ... (c) 2 + 3 + 4.5 + 6.75 + ...

**B7 🟢** Write as fractions, using a geometric series: (a) 0.444... (b) 0.121212...

**B8 🟡** A ball is dropped from 5 m. Each bounce is 3/5 as high as the one before. Find the total distance it travels.

**B9 🟠** A patient takes 150 mg of a medicine every 8 hours. In 8 hours, 60% of the medicine in the body leaves it. Find the steady-state **[N1]** amount (a) just after a dose (b) just before a dose.

**B10 🔴** (a) For which values of x does 1 + x + x² + x³ + ... add up to a finite number? Find x if the sum is 4.
(b) Does ½ + ¼ + ⅙ + ⅛ + 1/10 + ... (one over each even number) add up to a finite number? Explain.

---

## Section C: Vectors

**C11 🟢** Let **a** = ⟨3, −4⟩ and **b** = ⟨1, 2⟩. Find (a) **a** + **b** (b) 2**a** − 3**b** (c) |**a**| (d) **a** · **b**.

**C12 🟢** Find the length and direction (angle from the positive x-axis) of ⟨−6, 8⟩. Draw it first: which quarter does it point into?

**C13 🟡** (a) Find the angle between ⟨2, 3⟩ and ⟨4, −1⟩.
(b) Find k so that ⟨k, 6⟩ is perpendicular to ⟨3, −2⟩.

**C14 🟠** Shahzeb's pigeon flies north at 12 m/s through still air. Then a wind blows from the west at 5 m/s. Find the pigeon's real speed and direction, and how far it travels in one minute.

**C15 🔴** A river is 50 m wide, with a current of 1.5 m/s. A boy can swim at 2.5 m/s.
(a) If he swims straight across, how long does he take, and how far downstream does he land?
(b) Which way should he point to land exactly opposite? How long does that take?

---

## Section D: Functions of two variables

**D16 🟢** Let f(x, y) = x² + 3xy − y². Find f(1, 2), f(−2, 1) and f(0, 0).

**D17 🟢** Let f(x, y) = x³ + 4xy + y². Find ∂f/∂x and ∂f/∂y, and their values at (1, −1).

**D18 🟡** Let h(x, y) = 50 − x² − y². Find and describe the contours h = 50, 41, 34 and 25. Draw them. Where is the hill steepest?

**D19 🟠** Let h(x, y) = 100 − x²/50 − y²/200. At the point (10, 30):
(a) find the height (b) find ∂h/∂x and ∂h/∂y (c) find the gradient vector ∇h, and the steepest slope (as a number and an angle) (d) find a direction in which the ground is level.

**D20 🔴** Yesterday's hill: h(x, y) = 100 − (x² + 2y²)/400. At the house (120, 80), ∇h = ⟨−0.6, −0.8⟩.
(a) Find the unit vector **u** pointing from the house straight towards the top (0, 0).
(b) Find the slope in that direction, ∇h · **u**, and its angle.
(c) Compare with the steepest slope (1, at 45°). Is aiming at the top the steepest way up? Explain why not, using the contours.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½).

| Section | Problems | My mark |
|---|---|---|
| A: Sequences and series | A1 to A5 | /5 |
| B: Adding up for ever | B6 to B10 | /5 |
| C: Vectors | C11 to C15 | /5 |
| D: Functions of two variables | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz, and the final.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Days 1 to 3 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one again, with a drawing every time.

Add each mistake to your **mistake diary**.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Tested every sequence by subtracting and dividing.
- [ ] Checked −1 < r < 1 before every sum to infinity.
- [ ] Drew the arrows for every vector problem.
- [ ] Froze one variable for every partial derivative.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Check the size of your answer.** A sum to infinity must be bigger than the first term (if all terms are positive). A vector sum can't be longer than the two lengths added together. A slope of 5 on a hill is 79°: a cliff, not a path. Before you write the final line, ask: "Is this a sensible size?" It catches more mistakes than any formula.

## Study tip

**Mix it up.** Today's sections are on four different topics. In the final, they'll be mixed with everything else from the semester, in no order. When you redo mistakes this weekend, do them in a random order (shuffle little papers with the problem numbers), so you practise **choosing the method**, not just using it.

---

## Connections: how today links to everything else

- **Week 2:** quadratics (A5, B10). **Week 3:** circles and ellipses (D18). **Week 5:** tan⁻¹ and angles (C12, D19).
- **Week 6:** limits at infinity: the sum to infinity is a limit. **Week 9:** differentiation, now partial.
- **Days 1 to 3:** everything here.
- **Programming Week 15:** recursion (sequences) and decomposition (the vector toolkit). Your `vectors.py` can check C11 to C15.

## End of Calculus, Chapter 74

Zarak got 19½ out of 20. He lost half a mark in C12: he found tan⁻¹(8/−6) = −53.13°, and wrote it down, and only at the very end, reading the question again (one thing number 11), saw that the arrow pointed up and to the left, and the answer had to be 126.87°. He fixed it, but the half mark was gone.

He wrote in his diary: *Draw it first. The calculator doesn't know which quarter.* He didn't number it. He wasn't sure it was a new one thing, or just number 1 again, signs, in a new coat.

Laila, in the meantime, had decided to start at Rs 20. She had worked it out herself, with Zarak's formula and a lot of rubbing out: thirty-two weeks. Two weeks sooner. But when she worked out the last week, it was Rs 175 again, exactly the same as before, and she had to check it three times before she believed it.

She'd written it on a paper and stuck it on the wall above her bed, next to her bicycle drawing. Under it, in small letters: *Week 32: Rs 175. Don't panic **[N2]**.*

---

## A word for you before you sleep

Twenty problems on four new ideas: series, infinite series, vectors, and functions of two variables. None of them is finished: each one opens a door to next semester, and the years after. But you've walked through each door far enough to see the room. Tomorrow, the last weekly quiz of the semester.

---

## Notes (hard words explained)

- **[N1] Steady state:** the level something settles at after a long time, when what comes in each time balances what goes out.
- **[N2] Panic:** sudden, strong fear that stops you thinking clearly.
