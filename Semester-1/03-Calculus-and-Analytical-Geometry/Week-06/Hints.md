# Calculus Week 6: Hints for the Practice Problems

Open this file only when you've been stuck on a problem for **10 minutes**. Read **only** the hint for that problem, then close this file and try again.

---

## Section A: Limits from tables and graphs

**A1.** Use the words "as x gets closer and closer to ..., f(x) gets closer and closer to ...". For (b), 0⁻ means "from the left": numbers just **below** 0. For (c), x → ∞ means "as x gets bigger and bigger".

**A2.** Work out x³ first (x × x × x), subtract 1, then divide by (x − 1). For x = 0.9: 0.729 − 1 = −0.271, and 0.9 − 1 = −0.1. Look at both ends of the table: where are they heading?

**A3.** Left limit: use the rule for x < 2, and put x = 2 into it. Right limit: use the rule for x > 2. The limit exists if they are equal. f(2) is the one special value, 5. Are the limit and f(2) the same?

**A4.** Left of 1: 2x. Right of 1: 4 − x. Put x = 1 into each. For (b), 3 is well inside the "x ≥ 1" part: just substitute into 4 − x.

**A5.** |2| = 2, so f(2) = 2/2. |−2| = 2, so f(−2) = 2/(−2). For any positive x, |x| = x. For any negative x, |x| = −x. Then the two sides near 0 are easy.

---

## Section B: Finding limits with algebra

**B6.** Just put the number in. For (c), e⁰ = 1 (anything to the power 0).

**B7.** Substitute first: you'll get 0/0 each time. (a): difference of two squares, x² − 16 = (x − 4)(x + 4). (b): find two numbers that multiply to −6 and add to 1. (c): use the factorisation given. Cancel, then substitute.

**B8.** (a): (2 + h)² = 4 + 4h + h². Subtract 4, divide by h. (b): subtract 1 from the expansion, then every term has an h: divide by h. Then put h = 0.

**B9.** (a): multiply top and bottom by (√x + 1). The top becomes x − 1. (b): multiply top and bottom by (√(x + 9) + 3). The top becomes (x + 9) − 9 = x.

**B10.** 1/x − 1 = 1/x − x/x = (1 − x)/x. And (1 − x) = −(x − 1). So the whole thing is −(x − 1)/(x(x − 1)). Cancel.

---

## Section C: Infinity and special limits

**C11.** (a): 7 divided by a huge number. (b): same highest power (x) on top and bottom: ratio of the front numbers. (c): the bottom has a higher power.

**C12.** Divide every term, top and bottom, by x² in (a) and by x³ in (b). Then every term with x on the bottom goes to 0.

**C13.** (a): (x − 3)² is positive on both sides, and tiny near 3. (b): without the square, 1/(x − 3) is positive when x > 3 and negative when x < 3. Try x = 3.01 and x = 2.99.

**C14.** (a): sin(5x)/x = 5 × sin(5x)/(5x). As x → 0, 5x → 0 too, so sin(5x)/(5x) → 1. (b): sin x/(2x) = (1/2) × sin x/x. (c): tan x / x = (sin x / x) × (1/cos x). What is cos 0?

**C15.** (a): sin of anything is between −1 and 1, so |x sin(1/x)| ≤ |x|. What does |x| go to as x → 0? (b): −1 ≤ sin x ≤ 1. Divide by x (positive, for large x). What do −1/x and 1/x go to?

---

## Section D: Models and the precise definition

**D16.** (a): (0.5)^(t/8) → 0 as t → ∞ (halving again and again). (b): put t = 0 (anything to the power 0 is 1). Then (0.8)ᵗ → 0.

**D17.** (a): s(3 + h) − s(3) = 5(3 + h)² − 45. Expand (3 + h)² = 9 + 6h + h². Divide by h. (c): h → 0.

**D18.** (a): chord gradient = ((−1 + h)² − (−1)²)/h. Expand (−1 + h)² = 1 − 2h + h². (b): (2(1 + h)² − 2)/h. Expand, simplify, then h → 0.

**D19.** (a): 3x − 1 − 5 = 3x − 6 = 3(x − 2). (b): you want 3|x − 2| < ε. Divide by 3. (c): δ = 0.3/3. Is 2.09 closer than δ to 2? Work out 3(2.09) − 1.

**D20.** (a): put t = 0. As t → ∞, (0.8)ᵗ → 0. (b): you want 60 × (0.8)ᵗ < 0.5, so (0.8)ᵗ < 1/120. Take logs. log 0.8 is negative: the < flips! Round **up** to a whole minute, then check that minute and the one before.
