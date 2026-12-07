# Statistics Week 11: Hints for the Practice Problems

Open this file only when you've been stuck on a problem for **10 minutes**. Read **only** the hint for that problem, then close this file and try again.

---

## Section A: The Poisson distribution

**A1.** P(0) = e^(−2). Then P(1) = P(0) × 2/1, and P(2) = P(1) × 2/2.

**A2.** Ask for each: a count in a fixed time or space? Random, independent, one at a time, steady rate? Or a fixed number of tries (binomial)? In (c), is the rate steady all day?

**A3.** 4 an hour → λ = 2 for 30 minutes, λ = 1 for 15 minutes.

**A4.** 500 m is 5 lots of 100 m: λ = 5 × 0.8 = 4. P(0) + P(1) + P(2).

**A5.** Mean = Σxf ÷ 50. Variance = Σx²f ÷ 50 − mean². Expected pages = 50 × P(r).

---

## Section B: Using the Poisson

**B6.** For a Poisson, mean = variance = λ.

**B7.** λ = np = 2000 × 0.001. P(at least 3) = 1 − P(0) − P(1) − P(2).

**B8.** Two weeks: λ = 2.4. P(0) = e^(−2.4).

**B9.** For a Poisson, the variance should be close to the mean. Do customers always come one at a time?

**B10.** e^(−λ) = 0.2, so −λ = ln 0.2. Use **ln**, not log.

---

## Section C: Continuous random variables

**C11.** f(w) = 1/15. P(W < 6) = 6 × 1/15.

**C12.** Counted or measured?

**C13.** (a) Halfway. (b) The shorter piece is less than 0.5 m if the cut is within 0.5 m of **either** end: 0 to 0.5, or 1.5 to 2.

**C14.** Density = (frequency ÷ 40) ÷ class width. The last two classes are 20 minutes wide.

**C15.** ½ × 6 × h = 1. At x = 2, the height is 2/3 of the way up the left side.

---

## Section D: Mixed

**D16.** The area of the rectangle is 4 × k = 1.

**D17.** (a) ½ × 6 × (6/18). (b) A triangle with base 3 and height 3/18. (c) ½ × m × m/18 = 0.5.

**D18.** P(one wait under 5) = 0.25; the mornings are independent, so multiply. For "at least one over 15", use 1 − P(neither over 15).

**D19.** b/√12 = 5, so b = 5√12.

**D20.** (a) 4 × 1.2 and 4 × 2.5. (c) P(X = 9) = e^(−λ) λ⁹ / 9! for each λ. Then Bayes: (0.5 × P(9 | hungry)) ÷ (0.5 × P(9 | hungry) + 0.5 × P(9 | normal)).
