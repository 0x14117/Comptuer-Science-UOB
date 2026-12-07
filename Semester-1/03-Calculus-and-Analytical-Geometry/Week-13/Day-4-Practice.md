# Calculus Week 13, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Calculus notebook, a pencil, graph paper, a scientific calculator (**radian mode**), Thonny, your method card

---

## Yesterday, today, tomorrow

- **Yesterday:** the problem class: Baba's field (3466.67 m²), the path's climb (30 m), the rain, the tank, the dahi, and the swing.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: Kaka Ghani's turn (Calculus, Chapter 64)

On Wednesday afternoon, Kaka Ghani was waiting at the wall when Zarak came home.

"Your Baba says you measured his field," he said. "Exactly."

"Yes."

"Then measure mine." He pointed across the river to a long strip of land against the hill, with the water curving along one side. "My brother says it's bigger than your Baba's. I say it's smaller. We've been arguing for thirty years."

Zarak laughed. Then he saw that Kaka Ghani was not joking at all.

So on Thursday morning, before college, he measured it with Baba's tape and Shahzeb holding the end: 60 metres along the straight edge, and every 10 metres, the width to the water. He did the sum on the bus.

It's problem D18 in today's practice. You can find out who was right.

> **Big question for you:** Kaka Ghani and his brother argued for thirty years about something that could be measured in one morning. Why do people sometimes prefer to argue than to find out? Is there an argument in your family or village that a measurement could settle **[N1]**? Would it be a good idea to settle it?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Calculator in radian mode.**
3. For Riemann sums: **draw the rectangles** first.
4. For definite integrals: [F(x)]ₐᵇ, then **( top ) − ( bottom )**, with brackets.
5. For substitution: **change the limits**.
6. Always give **units** when there are any.
7. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
8. When finished, mark your work with `Answers.md`.

---

## Section A: Sums and areas by geometry

**A1 🟢** Write out in full, and work out: (a) Σ (from i = 1 to 6) of i (b) Σ (from i = 1 to 4) of 3i²

**A2 🟢** Use geometry (draw the graph): (a) ∫₀⁵ 4 dx (b) ∫₀⁶ (x/2) dx (c) ∫₋₂² |x| dx

**A3 🟡** Estimate ∫₀² (x² + 1) dx with 4 strips: (a) the left sum (b) the right sum. (c) Which is too small, and why? (d) Find the exact value with the Fundamental Theorem.

**A4 🟡** Estimate ∫₁³ (1/x) dx with 4 strips, using the **midpoint** of each strip. Compare with the exact value, ln 3.

**A5 🔴** Without the Fundamental Theorem, find ∫₋₃³ (x³ + √(9 − x²)) dx. (Hint: split it into two integrals. Use symmetry for one and a circle for the other.)

---

## Section B: The Fundamental Theorem

**B6 🟢** Find: (a) ∫₀³ 2x dx (b) ∫₁² x³ dx (c) ∫₀¹ (x² + x) dx (d) ∫₁⁴ 6√x dx

**B7 🟡** Find exactly: (a) ∫₀^π cos x dx (b) ∫₀^(π/3) sin x dx (c) ∫₀^(ln 2) eˣ dx (d) ∫₁^(e²) (1/x) dx

**B8 🟡** Find ∫₋₁² (3x² − 4x + 1) dx. Write every bracket.

**B9 🟠** ∫₀² f(x) dx = 5, ∫₂⁶ f(x) dx = −3 and ∫₀⁶ g(x) dx = 4. Find: (a) ∫₀⁶ f(x) dx (b) ∫₆² f(x) dx (c) ∫₀⁶ (3f(x) − 2g(x)) dx

**B10 🔴** Find the positive number k such that ∫₀ᵏ (2x + 1) dx = 12.

---

## Section C: Substitution with limits

**C11 🟢** Find ∫₀¹ (2x + 1)³ dx.

**C12 🟡** Use u = x² + 1, and change the limits: ∫₀² x(x² + 1)² dx.

**C13 🟡** Find ∫₀¹ x e^(x²) dx, exactly and to 3 d.p.

**C14 🟠** Find ∫₀^(π/2) cos x sin³x dx.

**C15 🔴** Find ∫₀³ x/√(x² + 16) dx. (The answer is a whole number.)

---

## Section D: Rates, amounts and areas

**D16 🟢** Faheem's bicycle has velocity v(t) = 3 + 2t m/s. How far does he go from t = 0 to t = 4 s?

**D17 🟡** A bucket leaks at r(t) = 2e^(−0.5t) litres per minute. (a) How much leaks out in the first 4 minutes? (b) If it leaked for ever, how much would leak out altogether?

**D18 🟡** Kaka Ghani's field: the straight edge is 60 m, and the width at a distance x along it is w = 25 + x/2 − x²/120 metres. Find its area. Who was right: Kaka Ghani (smaller than Baba's 3467 m²) or his brother (bigger)?

**D19 🟠** In a shower, rain falls at r(t) = 4t − t² mm per hour, for 0 ≤ t ≤ 4. (a) How many mm fall? (b) How many litres land on Uncle's flat roof, which is 30 m²? (1 mm on 1 m² = 1 litre.)

**D20 🔴** A beetle crawls along a straight twig with velocity v(t) = t² − 4t + 3 cm/s, for 0 ≤ t ≤ 3. (a) Find its displacement (∫₀³ v dt). (b) When is it stopped? (c) Find the total **distance** it crawls.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½).

| Section | Problems | My mark |
|---|---|---|
| A: Sums and geometry | A1 to A5 | /5 |
| B: The Fundamental Theorem | B6 to B10 | /5 |
| C: Substitution with limits | C11 to C15 | /5 |
| D: Rates, amounts and areas | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for Week 14.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 and Day 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one again, writing every bracket.

Add each mistake to your **mistake diary**.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Drew the rectangles for every Riemann sum.
- [ ] Wrote ( top ) − ( bottom ) with brackets, every time.
- [ ] Changed the limits in every substitution.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Estimate first.** Before you work out a definite integral, guess roughly how big it should be from the graph: about how tall, times how wide. If your answer is far from your guess (or negative when the graph is all above the axis), check your brackets before moving on.

## Study tip

**Settle a question with a measurement.** Find a small question at home that people guess about: how many litres the water drum holds, how long the walk to the shop takes, how many steps up the hill. Measure it. Notice how good it feels to replace "about" with "exactly".

---

## Connections: how today links to everything else

- **Week 3:** circles (A5). **Week 4:** symmetry and odd functions (A5). **Week 5:** e and ln (B7, C13, D17).
- **Week 12:** antiderivatives and substitution. **Days 1–3:** everything here.
- **Programming Week 13:** your `field.py` could check D18 from measurements.
- **Week 14:** better sums (the trapezium rule), areas between curves, volumes.

## End of Calculus, Chapter 64

Zarak got 19 out of 20. He lost half a mark on A4, where he'd used the left edges instead of the middles, and half on D20, where he'd stopped at the displacement and forgotten the beetle went backwards.

On Friday, he took Kaka Ghani the answer for D18, written out on a clean page, the same way he had for Baba.

Kaka Ghani read the last line, and his face went through several expressions, one after another.

"Smaller," he said at last.

"Smaller. Eighteen hundred square metres. About half of Baba's."

Kaka Ghani was quiet for a moment. Then he folded the page into a small square and put it in his waistcoat **[N2]** pocket, and patted the pocket.

"I'll show my brother tonight," he said. "And then we'll have to find something else to argue about." He sighed, but he didn't look sad. "Thirty years. It was a good argument."

---

## A word for you before you sleep

Twenty problems on the definite integral: sums, areas, the Fundamental Theorem, substitution with limits, and rates turned into totals. You can now measure any curved shape whose edge you can describe, and turn any rate into an amount. Tomorrow, the quiz. Then Week 14: more areas, volumes, and what to do when there's no formula.

---

## Notes (hard words explained)

- **[N1] Settle (an argument):** end it, by finding out who is right.
- **[N2] Waistcoat:** a sleeveless jacket, worn over a shirt.
