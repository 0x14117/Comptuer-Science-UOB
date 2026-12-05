# Calculus Week 7, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a scientific calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the problem class: the steepest step (45°), Imran's stone, the cooling tea, the fastest-changing days, and the old man's bulk price.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision. **Next week:** the midterm exam.

## Our story: Imran's h (Calculus, Chapter 34)

On Thursday afternoon, Imran and Zarak did their practice problems at Ustad Gul's, at the back table, with two cups of tea cooling between them at exactly the rate in problem 3.

Imran was stuck on B7. He had written:

```
f(x + h) − f(x) = (x + h)² − 5(x + h) − x² + 5x
```

and then, without expanding, he'd put h = 0 and got 0/0.

"It's always 0/0," he said. "Every time. I'm doing it wrong every time."

"You're putting h = 0 too soon," said Zarak. "You have to get rid of the h on the bottom first. Expand the top. Everything without an h cancels. Then every term left has an h in it, and you can divide by h. **Then** h goes to zero."

Imran expanded it, slowly, with his tongue between his teeth. x² + 2xh + h² − 5x − 5h − x² + 5x. He crossed out the x² and the −x², and the −5x and the 5x. "2xh + h² − 5h."

"Every term has an h. Now divide."

"2x + h − 5." He stared at it. "And **now** h goes to zero. 2x − 5." He looked up, and his whole face changed. "That's it? That's all it is?"

"That's all it is."

Ustad Gul came over with the kettle and looked at the page. "In my day," he said, "we didn't have h."

"What did you have?" said Imran.

"Tea," said Ustad Gul, and filled their cups, and went away laughing.

> **Big question for you:** Imran had been making the same mistake for days, and one sentence from a friend fixed it. Sometimes we struggle alone for a long time with something another person could explain in a minute. Why do people often not ask for help? What makes it easier to ask?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Continuity:** write the three conditions, every time.
3. **First principles:** write the four steps. Don't let h → 0 until the h on the bottom has gone.
4. **Tangents:** point first, then gradient, then y − y₁ = m(x − x₁).
5. **Rates:** write the units.
6. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
7. When finished, mark your work with `Answers.md`.

---

## Section A: Continuity

**A1 🟢** Write the three conditions for f to be continuous at x = a. Then use them to show that f(x) = 3x − 2 is continuous at x = 1.

**A2 🟢** Each function has one problem point. Say what **kind** of discontinuity it is (removable, jump or infinite), and why.
(a) (x² − 9)/(x − 3) at x = 3 (b) 1/(x + 1) at x = −1 (c) f(x) = 1 when x < 0, and f(x) = 2 when x ≥ 0, at x = 0

**A3 🟡** Find k so that f is continuous at x = 1:
f(x) = 2x + k when x < 1, and f(x) = x² + 4 when x ≥ 1.

**A4 🟡** g(x) = (x − 1)/(x² − 3x + 2).
(a) Factorise the bottom. Where is g not continuous? (b) Which break is removable? What value should g have there to fix it? (c) Which break is infinite?

**A5 🔴** (a) Show that x³ − 2x − 5 = 0 has a root between 2 and 3. (b) Do four steps of bisection, in a table like Day 1's, and give the interval the root is in. (c) Change `bisection.py` to find the root to 4 d.p.

---

## Section B: Derivatives from first principles

For every problem in this section, show **all four steps**.

**B6 🟢** Find f'(x) for: (a) f(x) = 4x − 7 (b) f(x) = 9. Explain each answer using the graph.

**B7 🟡** Find f'(x) for f(x) = x² − 5x. Where is the gradient zero?

**B8 🟡** Find f'(x) for f(x) = 3x² + 2. Find the gradient at x = −2.

**B9 🟠** Find f'(x) for f(x) = x³ − x. (Use (x + h)³ = x³ + 3x²h + 3xh² + h³.) Find the gradient at x = 0 and at x = 1.

**B10 🔴** Find f'(x) for f(x) = 1/(x + 1). (Use a common bottom, like worked example 5 of Day 2.) Check your answer at x = 1 with a small h on the calculator.

---

## Section C: Tangents and the pattern

**C11 🟢** Use the pattern xⁿ → n·xⁿ⁻¹ to write down the derivatives of: (a) x⁴ (b) x⁵ (c) x⁻² = 1/x² (d) x^(3/2)

**C12 🟡** Find the equation of the tangent to y = x² at x = −1.

**C13 🟡** Find the equation of the tangent to y = 1/x at x = 1. (Use f'(x) = −1/x².) Where does the tangent cross the x-axis and the y-axis? Sketch the curve and the tangent.

**C14 🟠** (a) At what point on y = x² is the tangent **parallel** to the line y = 4x + 1? (b) At what point is the tangent horizontal?

**C15 🔴** (a) Show that the tangent to y = x² at x = a has the equation y = 2ax − a².
(b) The point (1, −3) is **below** the curve. Find **all** the tangents to y = x² that pass through (1, −3). (Put x = 1, y = −3 into the equation from (a). How many answers do you get?)

---

## Section D: Rates of change and differentiability

**D16 🟢** A stone falls s(t) = 5t² metres; its speed is s'(t) = 10t. (a) How fast is it falling at t = 1.5 s? (b) Give the units. (c) When is it falling at 35 m/s?

**D17 🟡** Imran throws a stone up faster: y(t) = 30t − 5t² metres.
(a) Find the velocity v(t) from first principles. (b) When does it reach the top? (c) How high does it go? (d) What is its velocity at t = 4 s? What does the sign mean?

**D18 🟡** Baba wants to make a square vegetable plot of side x metres. Its area is A(x) = x².
(a) Find dA/dx. (b) What is dA/dx when x = 10? Give the units. (c) Work out A(11) − A(10). How close is it to your answer to (b)? Why are they a bit different?

**D19 🟠** f(x) = |x − 2|.
(a) Sketch the graph. (b) Is f continuous at x = 2? Use the three conditions. (c) Find the gradient of the chord from x = 2 to x = 2 + h, when h > 0 and when h < 0. (d) Is f differentiable at x = 2? Why not?

**D20 🔴** The ewe's medicine from Week 5: M(t) = 300 × (0.5)^(t/8) mg, t in hours.
(a) Estimate M'(0), M'(8) and M'(16) with h = 0.01. Give the units.
(b) Compare each rate with M(t) at that time. What do you notice? (Hint: work out M'(t)/M(t) each time.)
(c) Explain in words why the medicine leaves the body more slowly as time goes on.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½).

| Section | Problems | My mark |
|---|---|---|
| A: Continuity | A1 to A5 | /5 |
| B: First principles | B6 to B10 | /5 |
| C: Tangents and the pattern | C11 to C15 | /5 |
| D: Rates and differentiability | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz, and the midterm.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 and Day 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one again, slowly, with the four steps written out.

Add each mistake to your **mistake diary**.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Wrote the three conditions for every continuity problem.
- [ ] Wrote all four steps for every first-principles problem.
- [ ] Wrote units for every rate.
- [ ] Hints used only after 10 minutes stuck.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Check that the f(x) terms cancel.** In step 2 of first principles, every term **without** an h must cancel. If something is left over without an h, stop: there's a mistake in your expansion. This one check catches nearly every first-principles error, before it ruins the rest of the page.

## Study tip

**Teach someone what you just learned.** Zarak understood first principles better after explaining it to Imran than before. When you teach, you have to put the steps in order and say **why** each one is there. If you can't find someone, explain it out loud to an empty chair. It feels silly. It works.

---

## Connections: how today links to everything else

- **Days 1 to 3:** every method this week.
- **Week 2:** factorising (A4), quadratics with two answers (C15). **Week 3:** equations of lines, parallel lines (C14). **Week 5:** the medicine (D20).
- **Week 6:** limits, one-sided limits (D19).
- **Programming Week 7:** `bisection.py` (A5); `slope.py` to check B10.
- **Week 8:** the midterm covers Weeks 1 to 7. Today's problems are good practice.

## End of Calculus, Chapter 34

They marked their work at Ustad Gul's, swapping notebooks.

Imran got 15 out of 20: his best practice mark yet. Every first-principles problem was right. He'd lost marks on C15 and D20, the challenge ones, and half a mark on A4, where he'd forgotten to say what value would fix the hole.

Zarak got 19. He'd found **both** tangents in C15: he'd got a quadratic, and written "look for the other answer" in the margin, and found a = 3 **and** a = −1. He'd lost one mark on D18(c). He'd worked out A(11) − A(10) = 21, and said the derivative was wrong, because it gave 20. He hadn't seen that the derivative is the slope **at** x = 10, and the curve gets steeper between 10 and 11, so the real change is a bit more.

"The derivative is a tangent," he said, reading Imran's red-pen comment on his own page. "It's not the change over a whole metre. It's the change right **at** that point."

"I know," said Imran, very pleased with himself. "That's why I marked it wrong."

---

## A word for you before you sleep

Twenty problems on two of the biggest ideas in mathematics: continuity and the derivative. A month ago, "the slope of a curve at a point" was a question with no answer. Today, you found it for parabolas, cubics, hyperbolas and stones, and drew its tangent line. Tomorrow's quiz checks this week. Next week is the midterm. You're ready for both: you just need to look back over your notebook, and believe it.

---

## Notes (hard words explained)

- **Parallel:** two lines that go in the same direction and never meet. Parallel lines have the **same gradient**.
- **Horizontal:** flat, like the horizon. A horizontal line has gradient 0.
