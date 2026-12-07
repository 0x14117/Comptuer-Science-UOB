# Calculus Week 8, Day 2: Midterm Revision, Part 2 (Weeks 5 to 7)

**Type:** Revision
**Time:** about 1 hour 30 minutes
**You need:** your Calculus notebook, your mistake diary, yesterday's weak spots list, a calculator, Thonny, one sheet of A4 paper (or a large card)

---

## Yesterday, today, tomorrow

- **Yesterday:** revised Weeks 1–4, and made a weak spots list.
- **Today:** revise Weeks 5–7: trigonometry, exponentials and logs, limits, continuity and the derivative. Then make your **method card** **[N1]**: one page that says which method to use for which kind of question.
- **Tomorrow:** a full practice midterm, under exam conditions **[N2]**.

## Our story: Three rules from S. Bibi (Calculus, Chapter 37)

On Tuesday morning, Sana came into class with a folded piece of paper, and put it on Zarak's desk.

"From my mother. She says you can copy it."

It was written in the same tiny, careful letters as the name scratched on the back of the old grey calculator. At the top: **Three rules for any maths exam.**

*1. Read the question twice. Answer the question they asked, not the one you hoped for.*

*2. If a question takes more than twice its marks in minutes, leave it, and come back at the end.*

*3. When you finish, check the answers you were **sure** of. The ones you were unsure about, you already checked.*

Zarak read it three times. The third rule surprised him most. "Why the ones I'm sure of?"

"She says when you're unsure, you're careful," said Sana. "When you're sure, you're fast. And fast is where the mistakes are." She took the paper back, and then, after a moment, gave it to him again. "Keep it. She wrote me another one."

At break, Zarak copied the three rules onto the top of his method card, in his own handwriting, and gave the paper back to Sana anyway, folded the same way.

"Tell her thank you," he said. "From the calculator."

> **Big question for you:** Sana's mother says mistakes happen most when we're **sure**, not when we're unsure. Have you ever made a mistake because you were too confident? Is being sure a good feeling or a dangerous one?

---

## How to revise (the same method as yesterday)

For each week: read the summary aloud, cover it, answer the quick-fire questions from memory, check with [Answers.md](Answers.md) (section **Day 2**), add anything wrong to your weak spots list, then do the warm-up problems.

---

## Week 5 summary: Trigonometry, exponentials and logarithms

- **Radians:** 180° = π. Degrees → radians: × π/180. Arc length s = rθ (θ in radians).
- **SOH CAH TOA** in right-angled triangles. **Angle of elevation:** up from the horizontal. Inverse ratios (sin⁻¹ ...) find angles.
- **Special angles:** sin 30° = 1/2, cos 30° = √3/2, tan 30° = 1/√3; sin 45° = cos 45° = √2/2, tan 45° = 1; sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3.
- **Unit circle:** P = (cos θ, sin θ). Signs by quadrant (from the signs of x and y). Reference angles. **sin²θ + cos²θ = 1.**
- **Graphs:** sin and cos: period 2π (360°), range [−1, 1]. y = a sin(bx) + c: amplitude a, period 2π/b, middle c. tan: period π, asymptotes.
- **Solving sin x = k:** calculator gives one answer; the unit circle gives the **other** one.
- **Exponential:** y = a·bˣ; growth if b > 1, decay if 0 < b < 1; passes (0, a); asymptote y = 0. e ≈ 2.718.
- **Logarithm:** log_b y = x means bˣ = y. Only for y > 0. **Laws:** log(xy) = log x + log y; log(x/y) = log x − log y; log(xⁿ) = n log x.
- **Solve bˣ = c:** x = log c / log b. **Check** log answers are allowed.

### Quick-fire

1. Change 240° to radians, and 5π/6 to degrees.
2. Give the exact values of sin 60°, cos 45° and tan 30°.
3. In which quadrant is cos negative and sin positive?
4. What is the period of y = 3 sin 2x? Its amplitude?
5. Write log₅ 125 = 3 as a power. What is log 1 (in any base)?
6. Simplify log 4 + log 25 (base 10).

### Warm-up problems

**W1.** (a) Give the exact values of sin 150°, cos 300° and tan 225°. (b) Solve 2 sin x = √3 for 0° ≤ x ≤ 360°.

**W2.** (a) An 8 m ladder leans against a wall at 65° to the ground. How high does it reach (1 d.p.)? (b) Solve 5 × 2ˣ = 80. (c) Solve 3ˣ = 20 (3 d.p.). (d) Solve log₂(x + 1) + log₂(x − 1) = 3.

---

## Week 6 summary: Limits

- **lim x→a f(x) = L:** as x gets close to a (but not equal to a), f(x) gets close to L. What happens **at** a doesn't matter.
- **Both sides:** the limit exists only if the left (a⁻) and right (a⁺) limits are equal.
- **No limit:** a jump, a blow-up (→ ∞), or a wild wobble.
- **Substitute first:** a number → done; (non-zero)/0 → blows up; **0/0 → do algebra**: factorise and cancel, or multiply by the conjugate.
- **At infinity:** divide by the highest power on the bottom; 1/x → 0. Same power top and bottom → ratio of the front numbers.
- **Famous limits:** sin x / x → 1 as x → 0 (radians); (1 + 1/n)ⁿ → e.
- **Squeeze:** trapped between two functions with the same limit.
- **ε–δ:** for every ε, there's a δ. For y = mx + c, δ = ε/m.

### Quick-fire

1. What does lim x→3 f(x) = 8 mean, in words?
2. Substituting gives 0/0. What does that tell you? What do you try?
3. Left limit 4, right limit 4, f(a) = 7. Does the limit exist? What is it?
4. What is lim x→∞ (5x − 1)/(2x + 3)?
5. What is lim x→0 sin(3x)/x?
6. What's the conjugate of √x − 5?

### Warm-up problems

**W3.** Find: (a) lim x→3 (x² − x − 6)/(x − 3) (b) lim x→∞ (2x² + 1)/(5x² − x) (c) lim x→0 sin(2x)/x

**W4.** Find lim x→25 (√x − 5)/(x − 25).

---

## Week 7 summary: Continuity and the derivative

- **Continuous at a:** lim x→a f(x) = f(a) (f(a) defined; limit exists; they're equal). No lifting the pencil.
- **Breaks:** removable (hole; fix by redefining), jump, infinite.
- **Piecewise:** make the pieces meet (left limit = right limit = f(a)), and solve for k.
- **IVT:** a continuous function that changes sign on [a, b] has a root in between. **Bisection:** halve and keep the sign change.
- **f'(x) = lim h→0 (f(x + h) − f(x))/h.** Four steps: f(x + h); subtract f(x) (**minus every term**); divide by h; h → 0.
- **Results:** c → 0; mx + c → m; x² → 2x; x³ → 3x²; 1/x → −1/x²; √x → 1/(2√x). Pattern: xⁿ → nxⁿ⁻¹.
- **Tangent:** y − f(a) = f'(a)(x − a).
- **Rate of change:** units of y **per** unit of x. At the top of a smooth curve, the derivative is **0**.
- **Corner** (like |x| at 0): continuous but not differentiable.

### Quick-fire

1. What are the three conditions for continuity at x = a?
2. What kind of discontinuity does (x² − 16)/(x − 4) have at x = 4?
3. f(1) = −2 and f(2) = 5, and f is continuous. What does the IVT say?
4. Write the definition of f'(x).
5. What is the derivative of x²? Of 5x + 2? Of 9?
6. The height of a stone is y(t) metres at t seconds. What does y'(t) = 0 mean?

### Warm-up problems

**W5.** Find k so that f is continuous at x = 1: f(x) = x² + k when x < 1, and f(x) = 3x when x ≥ 1.

**W6.** (a) Find f'(x) from first principles for f(x) = x² − 2x. (b) Find the equation of the tangent at x = 3.

---

## Your method card (30 minutes)

On one sheet of paper, make a card that answers: **"When I see this kind of question, what do I do first?"** This is not a list of facts. It's a list of **first moves**. Here's a start. Copy it, then add your own lines, in your own words.

| When I see... | First move |
|---|---|
| A fraction of algebra to simplify | Factorise top and bottom, then cancel |
| A quadratic equation | Make one side 0. Try to factorise. If not, the formula |
| An inequality | Solve like an equation; flip if × or ÷ by a negative |
| A line through two points | Gradient first, then y − y₁ = m(x − x₁) |
| A circle in expanded form | Complete the square for x and for y |
| f(g(x)) | Inside first |
| An inverse | y = f(x), solve for x, swap |
| A right-angled triangle | Label opp, adj, hyp from the angle. SOH CAH TOA |
| sin x = k, 0° to 360° | Calculator for one answer, the unit circle for the other |
| bˣ = c | Take logs: x = log c / log b |
| A limit | **Substitute first.** Then: 0/0 → factorise or conjugate; x → ∞ → divide by the highest power |
| Continuity at a join | Left limit, right limit, f(a): three lines |
| "Show there's a root" | Continuous? Then f(a) and f(b) have different signs → IVT |
| "From first principles" | The four steps. Check the f(x) terms cancel |
| A tangent | Point, gradient, y − y₁ = m(x − x₁) |
| "When is it highest?" | Derivative = 0 |

At the top, copy **Sana's mother's three rules**. At the bottom, copy your **seven "one things"** from your mistake diary.

You **can't** take the card into the exam. Making it is the revision. Read it every morning this week, and once more before the exam.

> 💭 **Pause and think:** Seven weeks of mathematics, on one page. Is that surprising? A good method card shows that maths is not thousands of separate facts, but a few ideas used again and again. Which "first move" on your card did you use most often in seven weeks?

---

## Checklist: tick when done

- [ ] Read each week's summary aloud.
- [ ] Answered all 18 quick-fire questions from memory, then checked them.
- [ ] Did the 6 warm-up problems with full working, and checked them.
- [ ] Added today's mistakes to my weak spots list.
- [ ] Redid every item on yesterday's weak spots list.
- [ ] Made my method card, with Sana's mother's rules and my seven "one things".

## Skill tip

**Learn the special angles as two triangles, not as a table.** Draw the half-square (sides 1, 1, √2) and the half-equilateral triangle (sides 1, √3, 2). Every special value comes from them with SOH CAH TOA. A table is easy to mix up under pressure; a triangle you can draw in ten seconds is not.

## Study tip

**Sleep is part of revision.** Your brain sorts and stores what you learned during the day **while you sleep**. Staying up until 2 a.m. the night before the exam throws away more than it adds. This week, stop studying an hour before bed, and get a full night's sleep, especially on Wednesday.

---

## Connections: how today links to everything else

- **Weeks 1–4:** every warm-up today used algebra from them: factorising, surds, quadratics.
- **Week 6 → Week 7:** limits made continuity and the derivative possible.
- **Programming Week 8:** your code card there is the same idea as your method card here.
- **Week 9:** derivative **rules**: the four steps become one line.

## End of Calculus, Chapter 37

That evening, Zarak finished his method card at the kitchen table, while Bibi made rotis on the tawa **[N3]**.

It was full. Every line, both sides, small writing. At the top, S. Bibi's three rules. At the bottom, his seven one things: signs, finishing, circle signs are opposite, look for the other answer, check it's allowed, check both sides, minus before a bracket.

Bibi looked over his shoulder, flour on her hands.

"What's this one?" She pointed at a line in the middle. *A limit → substitute first.*

"It means, before you do anything clever, try the simple thing."

Bibi nodded slowly, and went back to the tawa. "That's a good rule," she said. "For bread, too. And for people."

Zarak didn't ask what she meant by people. But he wrote it at the very bottom of the card, in tiny letters, where there was just enough space: *Try the simple thing first. (Bibi)*

---

## A word for you

Seven weeks are now revised. You've got a weak spots list, a method card, and three good rules from a woman who has been marking maths papers for twenty years. Tomorrow you'll sit a full practice paper, in exam conditions, with a timer. Treat it like the real thing: it's a rehearsal, and a rehearsal is where you're allowed to make mistakes. Then you'll make fewer on Thursday.

---

## Notes (hard words explained)

- **[N1] Method card:** a one-page summary of which method to use for each kind of question. Making it is a way of revising.
- **[N2] Exam conditions:** working alone, with a timer, without notes or help, exactly like a real exam.
- **[N3] Tawa:** a flat, round iron pan for cooking rotis.
