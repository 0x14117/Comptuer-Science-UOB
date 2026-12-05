# Calculus Week 6, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a scientific calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** the problem class: the shadow at sunset, the tea, the bouncing ball, the falling stone, and the steepness of y = x² at one point.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: The mill and the river (Calculus, Chapter 29)

On Thursday afternoon, Zarak carried a sack of Baba's wheat down to the gharat, Chacha Rehmat's water mill by the stream, and sat on the wall to do his practice problems while the flour was ground.

Inside the little stone hut, the millstone turned and turned, pushed round by the water racing underneath. Fine white flour crept out from the edge of the stone and fell, a little at a time, into the wooden box.

Chacha Rehmat came out, white from his eyebrows to his sandals, and looked over Zarak's shoulder at problem C15.

"What's that sign? The eight on its side?"

"Infinity. It means... going on for ever. Never ending."

Chacha Rehmat nodded towards the stream. "Like the water."

"Yes. Sort of."

"The water never ends," said the miller. "It has been running past this hut for three hundred years, since my grandfather's grandfather built it. But your sack is full in an hour." He scratched his white beard. "Something that never ends, filling something that does. Is that in your book?"

Zarak looked at his page. At problem C15. At yesterday's bouncing ball, and the tea, and Zeno. "It's the whole book," he said.

> **Big question for you:** The stream has run past the mill for three hundred years and will run for hundreds more. But each sack fills in an hour. Is your own life more like the stream or like the sack? Is there something you do every day that adds up, slowly, to something finished?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. **Substitute first**, every time. The result tells you what to do next.
3. For a limit at a point, think about **both sides**.
4. When you can, **check** an algebra answer with a quick table (x = a ± 0.01).
5. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
6. When finished, mark your work with `Answers.md`.

---

## Section A: Limits from tables and graphs

**A1 🟢** Write each statement in words:
(a) lim x→4 f(x) = 10 (b) lim x→0⁻ g(x) = 2 (c) lim x→∞ h(x) = 0

**A2 🟢** Copy and complete the table (to 6 decimal places where needed), then estimate lim x→1 (x³ − 1)/(x − 1).

| x | 0.9 | 0.99 | 0.999 | 1.001 | 1.01 | 1.1 |
|---|---|---|---|---|---|---|
| (x³ − 1)/(x − 1) | | | | | | |

**A3 🟡** f(x) = x + 1 when x < 2; f(2) = 5; f(x) = x² − 1 when x > 2.
(a) Find lim x→2⁻ f(x) and lim x→2⁺ f(x). (b) Does lim x→2 f(x) exist? If so, what is it? (c) Is it equal to f(2)? (d) Sketch the graph, with an open circle and a filled dot.

**A4 🟡** g(x) = 2x when x < 1, and g(x) = 4 − x when x ≥ 1.
(a) Find the left and right limits at x = 1. Does lim x→1 g(x) exist? (b) Find lim x→3 g(x). (c) Sketch the graph.

**A5 🔴** Let f(x) = |x| / x (for x ≠ 0).
(a) Work out f(2), f(0.5), f(−2) and f(−0.5). (b) What is f(x) for every positive x? For every negative x? (c) Find lim x→0⁺ f(x) and lim x→0⁻ f(x). Does lim x→0 f(x) exist? (d) Sketch the graph.

---

## Section B: Finding limits with algebra

**B6 🟢** Find by substitution: (a) lim x→3 (2x² − x + 4) (b) lim x→−2 (x + 5)/(x − 1) (c) lim x→0 (eˣ + 3)

**B7 🟡** Find (each gives 0/0 first, so factorise):
(a) lim x→4 (x² − 16)/(x − 4) (b) lim x→−3 (x² + x − 6)/(x + 3)
(c) lim x→2 (x³ − 8)/(x − 2) (use x³ − 8 = (x − 2)(x² + 2x + 4))

**B8 🟡** Expand, simplify, then find the limit:
(a) lim h→0 ((2 + h)² − 4)/h (b) lim h→0 ((1 + h)³ − 1)/h (use (1 + h)³ = 1 + 3h + 3h² + h³)

**B9 🟠** Rationalise, then find the limit:
(a) lim x→1 (√x − 1)/(x − 1) (b) lim x→0 (√(x + 9) − 3)/x

**B10 🔴** Find lim x→1 (1/x − 1)/(x − 1). (Write 1/x − 1 as a single fraction first.) Check with a table.

---

## Section C: Infinity and special limits

**C11 🟢** Find: (a) lim x→∞ 7/x (b) lim x→∞ (2x + 3)/(x − 1) (c) lim x→∞ (x + 4)/(x² + 1)

**C12 🟡** Find, showing the "divide by the highest power" working:
(a) lim x→∞ (6x² − x)/(3x² + 5) (b) lim x→∞ (5 − 2x³)/(x³ + x)

**C13 🟡** (a) Find lim x→3 1/(x − 3)², with a table from both sides. (b) Now find lim x→3⁺ 1/(x − 3) and lim x→3⁻ 1/(x − 3). (c) What's different between (a) and (b)? What is the vertical asymptote of each?

**C14 🟠** Use lim x→0 sin x / x = 1 (radians) to find:
(a) lim x→0 sin(5x)/x (b) lim x→0 sin x/(2x) (c) lim x→0 tan x / x (use tan x = sin x / cos x)

**C15 🔴** Use the squeeze theorem:
(a) Show that −|x| ≤ x sin(1/x) ≤ |x|, and find lim x→0 x sin(1/x).
(b) Find lim x→∞ (sin x)/x. (Squeeze it between −1/x and 1/x.)

---

## Section D: Models and the precise definition

**D16 🟢** Find each long-run limit, and say what it means:
(a) The ewe's medicine from Week 5: M(t) = 300 × (0.5)^(t/8). Find lim t→∞ M(t).
(b) A phone charging: C(t) = 100 − 80 × (0.8)ᵗ percent, t in hours. Find C(0) and lim t→∞ C(t).

**D17 🟡** A stone falls s(t) = 5t² metres in t seconds.
(a) Show that the average speed from t = 3 to t = 3 + h is 30 + 5h.
(b) Make a table for h = 1, 0.1, 0.01, 0.001.
(c) Find the speed at exactly t = 3 seconds.

**D18 🟡** Using chords and a limit (like worked problem 5 yesterday), find the steepness of:
(a) y = x² at x = −1 (b) y = 2x² at x = 1

**D19 🟠** lim x→2 (3x − 1) = 5.
(a) Show that |(3x − 1) − 5| = 3|x − 2|. (b) What δ works for any ε? (c) Find δ for ε = 0.3, and check with x = 2.09.

**D20 🔴** Bibi boils milk for dahi and lets it cool. Its temperature after t minutes is T(t) = 30 + 60 × (0.8)ᵗ °C.
(a) What is the starting temperature? What does T(t) head towards as t → ∞? What does that number mean?
(b) After how many whole minutes is the milk within 0.5 °C of its limit? Use logs, then check with T(t).

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½).

| Section | Problems | My mark |
|---|---|---|
| A: Tables and graphs | A1 to A5 | /5 |
| B: Algebra | B6 to B10 | /5 |
| C: Infinity and special limits | C11 to C15 | /5 |
| D: Models and the definition | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for Week 7: the derivative.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Day 1 and Day 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and do each one again, with a table every time.

Add each mistake to your **mistake diary**.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Substituted first in every limit problem.
- [ ] Checked both sides in every limit at a point.
- [ ] Hints used only after 10 minutes stuck.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Write "lim" on every line until the last.** A common slip: people write "lim x→2" on the first line, then forget it and write "= x + 2 = 4" as if x + 2 were always 4. Keep "lim x→2" in front of every line until you substitute. It reminds you (and the examiner) that you're talking about a limit, not a value.

## Study tip

**Practise little and often.** Twenty problems in one go is good practice, but limits stick better with five a day than with twenty once a week. Like the stream at the mill: a little water, all the time, grinds a lot of flour. Next week, before each lecture, do two of today's problems again from memory.

---

## Connections: how today links to everything else

- **Days 1 to 3:** every method this week.
- **Week 1:** surds and conjugates (B9); |x| (A5). **Week 2:** factorising (B7), absolute value and inequalities (D19). **Week 4:** piecewise functions (A3, A4). **Week 5:** exponential decay (D16, D20), radians (C14).
- **Programming Week 6:** check any table with a `for` loop, like `chords.py`.
- **Week 7:** D17 and D18 are derivatives. B8 is too.

## End of Calculus, Chapter 29

The flour was ready before Zarak was. He did the last problem on the wall, with the full sack beside him, and the stream shouting under the hut.

He marked it on the bus home. 18 out of 20.

The two he'd lost were both the same mistake. In A5, he'd said the limit of |x|/x at 0 was 1, because he'd only tried positive numbers. And in C13, he'd said 1/(x − 3) went to infinity at 3, but from the left it goes to **minus** infinity. He'd only looked at one side, twice.

He opened his mistake diary. Week 1: signs. Week 2: finishing. Week 3: circle signs are opposite. Week 4: look for the other answer. Week 5: check it's allowed.

And now, Week 6, already, before the quiz: *Check both sides.*

"It's the same as Week 4," he said, out loud, to nobody. The woman next to him on the bus, holding a basket of eggs, looked at him. "Sorry," said Zarak. "Mathematics."

---

## A word for you before you sleep

Twenty problems on the newest idea you've met. Limits are strange at first: you're asked about a place you're not allowed to stand on, and about infinity, which isn't a number. But you've now found limits with tables, graphs, algebra, special tricks and a precise definition. Tomorrow's quiz checks them all. Then next week, limits stop being the goal and become the tool: the tool that measures every speed and every steepness in the world.

---

## Notes (hard words explained)

- **Gharat:** a small water mill, common in the mountains of Pakistan, where a stream turns a millstone to grind grain.
- **Millstone:** a heavy, round, flat stone that turns on top of another to grind grain into flour.
- **Long-run limit:** the limit as time t → ∞: what happens "in the end".
