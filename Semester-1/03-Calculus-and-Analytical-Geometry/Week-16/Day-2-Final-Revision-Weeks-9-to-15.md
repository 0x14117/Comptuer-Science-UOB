# Calculus Week 16, Day 2: Final Revision, Part 2 (Weeks 9 to 15)

**Type:** Revision
**Time:** about 2 hours
**You need:** your Calculus notebook, your mistake diary and one-things card, your method card from Week 8, a calculator, squared paper

---

## Yesterday, today, tomorrow

- **Yesterday:** Weeks 1 to 7: algebra, equations, lines and circles, functions, trig, logs, limits, continuity, first principles.
- **Today:** Weeks 9 to 15: the heart of the course. Differentiation and its uses, integration and its uses, and the first look ahead. Then you **finish your method card**.
- **Tomorrow:** a full practice final.

## Our story: Madam Shazia's last lesson (Calculus, Chapter 77)

On Monday, the last class of the semester, Madam Shazia didn't teach anything new.

She sat on the edge of her desk, which she had never done before, and told them a story.

"My second year at Tarbela," she said, "I was given a calculation. How much water would come over one of the spillways **[N1]** in a big flood. An integral, of the flow, across the width, like Zarak's stream. I worked on it for a week. Forty pages. I was very proud of it."

She paused.

"I gave it to the senior engineer **[N2]**, an old man called Mr Qureshi, who had been there since the dam was built. He read the first page and the last page. Then he turned to page seventeen, and put his finger on one line, and said, 'Minus.'"

The class was very quiet.

"One minus sign. Lost in a bracket, on page seventeen. The answer was wrong by a factor of three **[N3]**. If we'd built to my number..." She didn't finish the sentence.

"How did he know where to look?" asked Sana.

"I asked him that. He said: 'Because that's where I made the same mistake, thirty years ago.'" Madam Shazia smiled. "He had a card, you see. In his head. Every mistake he'd ever made. And he'd learned to look **there** first, in everybody's work, including his own."

She looked round at them. "You all have cards now. Some of you" (she looked at Imran, who sat up straight) "made them yourselves. Keep them. Add to them. You will make mistakes your whole life, in every job you ever do. The only question is whether you make each one once, or many times."

Then she stood up. "That's the last thing I can teach you this semester. On Thursday, show me everything else."

> **Big question for you:** Mr Qureshi found Madam Shazia's mistake because he'd made it himself, thirty years before. Is that what experience really is: knowing where mistakes hide, because you've been there? If so, is making mistakes when you're young actually useful? How can you learn from other people's mistakes, not just your own?

---

## How to revise today

The same as yesterday: read the summary aloud, cover it, answer the quick-fire questions from memory, check with [Answers.md](Answers.md) (**Day 2**), add misses to your weak spots list, then do the warm-ups.

Today's weeks are **two-thirds of the final**. Take your time.

---

## Week 9: The rules of differentiation

- **Power rule:** d/dx xⁿ = nxⁿ⁻¹ (any n: write √x as x^(1/2), 1/x² as x⁻²). Constants → 0. Sums: term by term.
- **Product:** (uv)' = u'v + uv'. **Quotient:** (u/v)' = (u'v − uv')/v².

### Quick-fire

1. Differentiate 4x³ − 2/x + √x.
2. Differentiate (x² + 1)(x³ − 2) with the product rule. Then expand first and check.
3. Differentiate x/(x + 1).

## Week 10: The chain rule, and special functions

- **Chain rule:** d/dx f(g(x)) = f'(g(x)) × g'(x): outside, then times the inside's derivative. **Count the layers.**
- **sin → cos, cos → −sin, eˣ → eˣ, ln x → 1/x.** e^(kx) → ke^(kx).
- **Implicit:** differentiate both sides, y → y' every time you differentiate a y, then solve for y'.

### Quick-fire

4. Differentiate (3x + 1)⁵.
5. Differentiate e^(x²) and ln(5x).
6. Find dy/dx if x² + y² = 25.

## Week 11: Using the derivative

- **Stationary points:** f'(x) = 0. **Second derivative test:** f'' > 0 minimum (smile), f'' < 0 maximum (frown). Check the **ends** too.
- **Optimisation:** write the thing to maximise in **one** variable (use the constraint), differentiate, set to 0, check it's a max.
- **Curve sketching:** intercepts, stationary points, inflection (f'' = 0 and changes sign), ends.
- **Newton's method:** xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ).

### Quick-fire

7. Find and classify the stationary points of f(x) = x³ − 3x.
8. Write Newton's formula. Do one step for x² − 3 = 0, from x₀ = 2.
9. What does f''(x) > 0 tell you about the graph?

## Week 12: Antiderivatives and substitution

- **∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C** (n ≠ −1). **∫ 1/x dx = ln|x| + C.** ∫ eˣ = eˣ + C. ∫ cos = sin + C. ∫ sin = −cos + C. **+ C!**
- **Substitution:** look for a function **and its derivative**. Let u = the inside; du = u' dx; everything in u; integrate; put x back.
- **Rate → amount:** integrate a rate to get the total change.

### Quick-fire

10. Find ∫ (6x² − 4x + 5) dx.
11. Find ∫ 2x(x² + 1)⁴ dx.
12. Find ∫ e^(3x) dx.

## Week 13: The definite integral

- **Riemann sums:** strips, width × height, added. More strips → closer. The limit is **∫ₐᵇ f(x) dx**.
- **FTC:** if F' = f, then ∫ₐᵇ f(x) dx = **F(b) − F(a)**. Area below the axis counts **negative**.
- Baba's field: 3466.67 m².

### Quick-fire

13. Find ∫₀² (3x² + 1) dx.
14. Say the Fundamental Theorem in words.
15. Find ∫₀^π sin x dx.

## Week 14: Applications of integration

- **Between curves:** ∫(top − bottom) dx; find where they meet; test a point. **Total area:** split at crossings, add sizes.
- **Average value:** (1/(b − a))∫ₐᵇ f dx. **Volume (discs):** **∫ π[f(x)]² dx**. Square first!
- **Trapezium:** (h/2)[y₀ + 2(middles) + yₙ]. **Simpson:** (h/3)[1, 4, 2, ..., 4, 1], even number of strips.

### Quick-fire

16. Find the area between y = x and y = x².
17. Write the volume formula for spinning y = f(x) round the x-axis.
18. Say the trapezium rule in words.

## Week 15: Series, vectors, two variables

- **Arithmetic:** Sₙ = (n/2)(first + last). **Geometric:** Sₙ = a(1 − rⁿ)/(1 − r); **S∞ = a/(1 − r)** if −1 < r < 1. Harmonic: diverges.
- **Vectors:** ⟨a, b⟩, length √(a² + b²), add by components. **a · b = a₁b₁ + a₂b₂ = |a||b| cos θ**; 0 means perpendicular.
- **h(x, y):** contours h = c; **∂h/∂x** (freeze y), **∂h/∂y** (freeze x); **∇h** points steepest uphill.

### Quick-fire

19. Find the sum to infinity of 10 + 5 + 2.5 + ...
20. Find |⟨6, 8⟩| and ⟨1, 2⟩ · ⟨3, −1⟩.
21. Find ∂f/∂x and ∂f/∂y for f(x, y) = x²y³.

---

## Warm-up problems

**W5 (Week 11).** Kaka Ghani has 60 m of fence for three sides of a rectangular pen against a wall. Find the largest area.

**W6 (Weeks 12–13).** Find ∫₁⁴ (√x + 2) dx.

**W7 (Week 12, substitution).** Find ∫₀¹ x e^(x²) dx, exactly and to 3 d.p.

**W8 (Week 14).** The curve y = √x, from x = 0 to x = 4, is spun round the x-axis. Find the volume.

**W9 (Week 15).** Find the angle between ⟨3, 4⟩ and ⟨5, −12⟩. Is it more or less than 90°? How can you tell from the dot product alone?

---

## Finish your method card (30 minutes)

In Week 8 you made a method card for Weeks 1 to 7: which first move for which kind of question. Now add the second half. Turn the card over (or start a second one), and fill in this table, **in your own words**:

| When the question says... | My first move |
|---|---|
| "Differentiate" a product / quotient / function of a function | |
| "Stationary points", "maximum", "minimum", "largest", "least" | |
| "Sketch the curve" | |
| "Solve approximately", "to 4 d.p." (no formula) | |
| "Integrate" with a function and its derivative | |
| "Area under", "area between", "total area" | |
| "Average value" | |
| "Volume", "spun", "rotated" | |
| "Estimate", "measurements", "table of values" | |
| "Sum", "for ever", "to infinity" | |
| "Vector", "direction", "angle between", "perpendicular" | |
| "Contour", "steepest", "level" | |

Then copy your **one-things card** (all fifteen) onto the bottom. On Thursday, the method card stays at home. Your head carries it in.

> 💭 **Pause and think:** Fifteen weeks of mathematics, on two sides of one card. What does that tell you about what you've learned? Is calculus a lot of facts, or a few ideas, used again and again?

---

## Checklist: tick when done

- [ ] Read each summary aloud.
- [ ] Answered all 21 quick-fire questions from memory, then checked them.
- [ ] Did the 5 warm-ups with full working, and checked them.
- [ ] Redid my weak spots from yesterday.
- [ ] Finished my method card, both sides, with my fifteen one things.

## Skill tip

**Check by going backwards.** Every derivative can be checked by thinking about the graph (is it going up where the derivative is positive?). Every integral can be checked by **differentiating** your answer: you should get back what you started with. Every sum to infinity can be checked by adding the first five terms. In the final, if you have five minutes left, check one integral this way. It's the most reliable check in calculus.

## Study tip

**Teach it to someone.** Tonight, explain one big idea from each half of the semester to someone at home, in plain words, with no symbols: "A derivative is...", "An integral is...". If you can't explain it without the symbols, you know the symbols but not the idea. If you can, you're ready.

---

## Connections: how today links to everything else

- **Weeks 9–11** answered the first big question: how steep is the path? **Weeks 12–14** answered the second: how big is Baba's field? **Week 15** opened the doors to what comes next.
- **The Fundamental Theorem (Week 13)** joins the two halves: differentiation and integration undo each other.
- **Programming Week 16:** your final project uses functions, lists, files and tests. Calculus programs used the same tools all semester.
- **Semester 2:** Calculus II (more integration, series properly, differential equations) and, later, Linear Algebra (vectors and matrices).

## End of Calculus, Chapter 77

After the class, the students went out one by one. Zarak waited until last.

"Madam," he said. "Thank you. For the path to the spring."

Madam Shazia looked at him. In Week 1, he'd sat at the back, with his hands under the desk, and not said a word for three days.

"You did the path, Zarak," she said. "I only asked the question." She picked up her bag. "And next semester, I'm afraid, I'm going to ask you some much harder ones."

On the bus home, he did the 21 quick-fire questions in his head, looking out of the window at the hills going past, with their terraces curving round them, level, line after line.

He got all 21. He checked number 10 twice: + C. It was there.

---

## A word for you

Weeks 9 to 15, in one evening: the derivative and everything it does, the integral and everything it measures, and a first look beyond. Seven weeks ago, the derivative was four careful steps. Now it's one line, and you use it to find the best fence, the depth of a well and the steepest way up a hill. That's how far you've come. Tomorrow, a rehearsal. Then the real thing.

---

## Notes (hard words explained)

- **[N1] Spillway:** a channel that lets extra water flow safely over or around a dam when the reservoir is full.
- **[N2] Senior engineer:** an engineer with many years of experience, who checks the work of younger engineers.
- **[N3] Factor of three:** three times too big (or too small).
- **Reservoir:** the large lake of water held back by a dam.
