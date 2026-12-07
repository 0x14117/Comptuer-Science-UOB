# Calculus Week 7: Hints for the Practice Problems

Open this file only when you've been stuck on a problem for **10 minutes**. Read **only** the hint for that problem, then close this file and try again.

---

## Section A: Continuity

**A1.** (1) f(a) is defined; (2) lim x→a f(x) exists; (3) they are equal. For 3x − 2: work out f(1); find the limit by substitution (it's a polynomial); compare.

**A2.** Substitute the problem point. (a): 0/0, and the factor (x − 3) cancels: is there a limit? (b): a number over 0. (c): look at the left and right values.

**A3.** Left limit: put x = 1 into 2x + k. Right limit and f(1): put x = 1 into x² + 4. Make them equal, and solve for k.

**A4.** x² − 3x + 2 = (x − 1)(x − 2). At x = 1, the top is also 0: cancel (x − 1), and find the limit of what's left. At x = 2, the top is 1, not 0.

**A5.** (a): work out f(2) and f(3). Look for a sign change, and say why f is continuous. (b): the first middle is 2.5. f(2.5) = 15.625 − 5 − 5 = 5.625 (positive). So the root is in [2, 2.5]. Keep going. (c): change the `return` line, `a = 2`, `b = 3`, and maybe `range(1, 31)`.

---

## Section B: Derivatives from first principles

**B6.** (a): f(x + h) = 4(x + h) − 7 = 4x + 4h − 7. Subtract 4x − 7. (b): f(x + h) = 9 too. What is 9 − 9?

**B7.** f(x + h) = (x + h)² − 5(x + h) = x² + 2xh + h² − 5x − 5h. Subtract x² − 5x. Every term left should have an h. Gradient zero: set f'(x) = 0 and solve.

**B8.** f(x + h) = 3(x + h)² + 2 = 3x² + 6xh + 3h² + 2. Subtract 3x² + 2.

**B9.** f(x + h) = (x + h)³ − (x + h). Expand with the given formula. Subtract x³ − x. Divide by h. Then h → 0.

**B10.** 1/(x + h + 1) − 1/(x + 1). Common bottom: (x + h + 1)(x + 1). The top becomes (x + 1) − (x + h + 1) = −h. Divide by h, then let h → 0. To check: (f(1.0001) − f(1))/0.0001 with f(x) = 1/(x + 1).

---

## Section C: Tangents and the pattern

**C11.** The power comes down in front, and goes down by 1. (c): n = −2, so n − 1 = −3. (d): n = 3/2, so n − 1 = 1/2.

**C12.** Point: f(−1) = (−1)² = 1. Gradient: f'(x) = 2x, so f'(−1) = −2. Then y − 1 = −2(x − (−1)).

**C13.** Point: (1, 1). Gradient: −1/1² = −1. Tangent: y − 1 = −1(x − 1). x-axis: put y = 0. y-axis: put x = 0.

**C14.** Parallel lines have the same gradient. (a): 2x = 4. (b): horizontal means gradient 0: 2x = 0.

**C15.** (a): the point is (a, a²) and the gradient is 2a. y − a² = 2a(x − a). Expand. (b): put x = 1 and y = −3 into y = 2ax − a²: −3 = 2a − a². Rearrange to a² − 2a − 3 = 0 and factorise. **Two** values of a: two tangents.

---

## Section D: Rates of change and differentiability

**D16.** (a): 10 × 1.5. (c): 10t = 35.

**D17.** (a): like worked problem 2 of Day 3, with 30 instead of 20. (b): the top is where v = 0. (c): put that t into y(t). (d): put t = 4 into v(t). Negative means...?

**D18.** (a): like f(x) = x². (b): 2 × 10. Units: area per length, m² per m. (c): 121 − 100. The derivative is the slope of the tangent **at** x = 10; the curve keeps getting steeper after 10.

**D19.** (a): a V shape with its point at (2, 0). (b): f(2) = 0; left and right limits are both 0. (c): |2 + h − 2| = |h|. So the chord gradient is |h|/h. What is that when h > 0? When h < 0?

**D20.** (a): M'(0) ≈ (M(0.01) − M(0))/0.01. Keep all the calculator digits. Units: mg per hour. (b): M(0) = 300, M(8) = 150, M(16) = 75. Divide each rate by M. (c): the more medicine there is, the faster it ...?
