# Calculus Week 9, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a scientific calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the problem class: the lambs' pen, the bus, Uncle's best price, the ewe's medicine, Mamu's tray.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: Half-price tea (Calculus, Chapter 44)

On Thursday, Zarak did his practice problems at Ustad Gul's again, and Ustad Gul, who had decided that calculus was good for business, brought him a free cup of tea.

"Your friend Imran says you can tell me something about my prices," he said, sitting down opposite. "With your derivatives."

Zarak showed him Tuesday's working. Average cost per cup: (300 + 25x)/x. Its derivative: −300/x². "It's always negative. The more cups you sell, the cheaper each cup is for you. Because the gas costs the same, however many cups you make."

Ustad Gul studied the page for a long time. "So every extra customer makes **all** my tea cheaper."

"A little bit. Yes."

"Then I was right." He looked very pleased. "Twenty years ago, I started giving the bus drivers their tea at half price. My brother said I was mad. But the drivers stop here, and the passengers get off, and they all buy tea. More cups." He tapped the −300/x². "And every cup cheaper. I knew it was true. Now I know **why**."

He went off to tell his brother, who was not there, and Zarak went back to problem B9, smiling.

> **Big question for you:** Ustad Gul made a good decision twenty years ago without knowing the mathematics. He just knew it worked. Is it better to know **that** something works, or **why** it works? When does the "why" matter?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Rewrite on its own line** before differentiating roots, fractions or brackets.
3. For products and quotients, fill in the **u-v box** (u, u', v, v') first.
4. **Minus before a bracket** in the quotient rule!
5. After setting a derivative to zero, **check each answer is allowed**.
6. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
7. When finished, mark your work with `Answers.md`. Check one or two with `rules.py`.

---

## Section A: The power, sum and constant rules

**A1 🟢** Differentiate: (a) x⁶ (b) 5x³ (c) −4x (d) 12 (e) x⁻¹

**A2 🟢** Find dy/dx for y = 4x³ − 6x² + 2x − 7.

**A3 🟡** Rewrite as powers of x, then differentiate:
(a) y = 3/x (b) y = 8√x (c) y = 2/x³ (d) y = x²√x

**A4 🟡** Expand or divide first, then differentiate:
(a) y = (x + 5)(x − 2) (b) y = (3x − 1)² (c) y = (x⁴ − 2x²)/x²

**A5 🔴** Differentiate:
(a) y = (√x + 1)² (b) y = (x² + 1)/√x

---

## Section B: The product and quotient rules

**B6 🟢** Use the product rule: y = (x + 3)(x² + 1). Check by expanding.

**B7 🟡** Use the product rule:
(a) y = x²(4x − 3) (b) y = √x (x − 1), and write your answer as one fraction.

**B8 🟡** Use the quotient rule:
(a) y = (x + 2)/(x − 1) (b) y = 2x/(x + 5)

**B9 🟠** Use the quotient rule: y = (x² − 1)/(x² + 1). Simplify the top fully. Where is the gradient zero?

**B10 🔴** (a) Use the product rule twice to show that for y = u·v·w,
dy/dx = u'vw + uv'w + uvw'.
(b) Use it to find the gradient of y = (x + 1)(x + 2)(x + 3) at x = 0.
(c) Check by expanding y first.

---

## Section C: Tangents, normals and flat points

**C11 🟢** Find the gradient of y = x³ − 5x at x = 2.

**C12 🟡** Find the equations of the tangent and the normal to y = 2x² − 3x at x = 1.

**C13 🟡** Find the points on y = x³ − 12x + 1 where the tangent is horizontal.

**C14 🟠** Find the point on y = x² − 6x + 5 where the tangent is parallel to y = 2x + 7. Find the equation of that tangent.

**C15 🔴** (a) Show that the tangent to y = 1/x at the point where x = a is y = −x/a² + 2/a.
(b) Find where this tangent crosses the x-axis and the y-axis.
(c) Show that the triangle made by the tangent and the two axes has area **2**, whatever a is (a > 0).

---

## Section D: Rates of change and second derivatives

**D16 🟢** A cart moves s(t) = 2t³ − 3t² metres in t seconds. Find v(t) and a(t), and their values at t = 2. Give units.

**D17 🟡** Imran throws a stone straight up: y(t) = 25t − 5t² metres.
(a) Find v(t) and a(t). (b) When is it at the top? How high? (c) What does a(t) tell you?

**D18 🟡** Bibi sells eggs at the Saturday bazaar **[N1]**. After t months, the price is p = 50 + 2t rupees a dozen **[N2]**, and she sells n = 400 − 8t dozen eggs a month (fewer, as the price rises).
(a) Write R = p × n and find dR/dt with the product rule.
(b) Find dR/dt at t = 0 and t = 10. (c) When does dR/dt become 0? What happens after that?

**D19 🟠** Mamu makes bricks. Each brick costs Rs 40 to make, and the kiln **[N3]** costs Rs 2000 to fire, however many bricks are inside. For x bricks, the average cost per brick is A(x) = (2000 + 40x)/x.
(a) Find A'(x) (in two ways: divide first, and the quotient rule). (b) Find A'(100), and explain what it means. (c) What does A(x) get close to as x → ∞? Why?

**D20 🔴** A square sheet of tin is 30 cm by 30 cm. Squares of side x are cut from each corner, and the sides folded up to make an open box.
(a) Show that V(x) = 4x³ − 120x² + 900x.
(b) Find the value of x that gives the biggest volume, and check that the other answer is not allowed.
(c) What is the biggest volume? Does Mamu's "a sixth of the side" rule work?

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½).

| Section | Problems | My mark |
|---|---|---|
| A: Power, sum and constant rules | A1 to A5 | /5 |
| B: Product and quotient rules | B6 to B10 | /5 |
| C: Tangents, normals and flat points | C11 to C15 | /5 |
| D: Rates and second derivatives | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for Week 10.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 and Day 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one again, with the u-v box every time.

Add each mistake to your **mistake diary**.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Rewrote every root and fraction as a power, on its own line.
- [ ] Used the u-v box for every product and quotient.
- [ ] Checked every answer to "derivative = 0" in the story.
- [ ] Checked at least two answers with `rules.py`.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Simplify at the end, not in the middle.** With the quotient rule, write the whole top first, exactly as the rule gives it, with brackets. Only then expand and collect. People who try to simplify while they're still putting the rule together usually drop a minus or a term.

## Study tip

**Time yourself on the easy ones.** Section A should become fast: under a minute each. Once a week, do five power-rule problems with a timer. Speed on the easy questions gives you time for the hard ones in an exam, and it means your mind is free to think about the method, not the arithmetic.

---

## Connections: how today links to everything else

- **Days 1–3:** every rule and idea this week.
- **Week 1:** indices (A3, A5). **Week 2:** quadratics (C13, D20). **Week 3:** tangent and normal lines (C12), parallel lines (C14). **Week 4:** the area of a triangle with the axes (C15).
- **Programming Week 9:** check answers with a list of x values.
- **Week 10:** the chain rule, for things like (3x − 1)² **without** expanding.
- **Week 11:** D18, D20 are optimisation.

## End of Calculus, Chapter 44

Zarak got 19 out of 20.

He'd lost half a mark on A5(b): he'd rewritten (x² + 1)/√x as x² + x^(−1/2), forgetting to divide the x² by √x too. And half a mark on C15(c), where he'd found the area as 2 for a = 1 and a = 2, but hadn't **shown** it was 2 for **every** a. "Showing it for two numbers isn't showing it for all of them," Madam Shazia had written, when she'd marked his Week 3 homework. He'd forgotten.

But in B9, the quotient rule with x² − 1 on top, he'd written the minus before the bracket, slowly and carefully: −(x² − 1)·2x. Both signs. And at the top of the page, before he'd even started, he'd written in small letters: *the last line: sign, units, rounding.*

Ustad Gul came back from telling his brother, who still wasn't there, and looked at the 19.

"Half price," he said, "for nineteen." And he took only ten rupees for the second cup.

---

## A word for you before you sleep

Twenty problems on the rules that make calculus fast. A month ago, x³ took a page. Today, (x + 1)(x + 2)(x + 3) took four lines, and you found the best tray from a sheet of tin. If some of today felt like algebra more than calculus, that's because it **is**: the rules are quick, and the work is in the algebra around them. That's why Weeks 1 and 2 mattered so much. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **[N1] Bazaar:** a market, with many small shops or stalls.
- **[N2] Dozen:** twelve.
- **[N3] Kiln:** a very hot oven for baking bricks or pots.
