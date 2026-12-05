# Programming Week 4: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. Is a number ever equal to a string? Is 3 the same number as 3.0?
2. `not` first, then `or`. `not (5 > 2)` is `not True`.
3. Two **separate** `if`s: Python checks **both**, one after the other.
4. One chain: once a road is taken, the rest are skipped.
5. Which road does 7 take? Is the last line inside or outside the `if`?
6. Is 5 > 10? Is 5 == 10? Then which road is left?

## Section B: Simple decisions

7. Three roads: `if n > 0`, `elif n < 0`, `else`.
8. Three roads: first bigger, second bigger, equal.
9. Compare the string with `==`. Two roads.
10. `n % 5 == 0` means divisible by 5.
11. One `if` with no `else` is enough: `if bill >= 2000: bill = bill * 0.9`. Then print with `:.2f`.
12. Check the invalid case **first** (`level < 0 or level > 100`). Then, inside `else`, a nested chain, or just more `elif`s in the same chain.

## Section C: `elif` chains

13. Start from the bottom (`if t < 0`) and go up: `elif t < 15`, `elif t < 25`, `elif t < 35`, `else`. Or start from the top with `>=`. Either works, if you're consistent.
14. Set a variable `percent` in each road (15, 10, 5, 0), **then** after the chain, calculate `final = bill - bill * percent / 100` **once**.
15. Seven `elif`s, plus an `else` for invalid numbers.
16. Winter is 12, 1 **or** 2: `if month == 12 or month == 1 or month == 2:`. Check that the month is from 1 to 12 first, or use `else` for invalid.
17. Start from the smallest: `if speed <= 120`, `elif speed <= 140`, `elif speed <= 160`, `else`.

## Section D: `and`, `or`, `not`

18. `raining = input(...).strip().lower()`. Condition: `raining == "n" and temp >= 10`. (Or `not (raining == "y") and temp >= 10`.)
19. `if attendance >= 75 and fees == "yes":` → allowed. In the `else`, two **separate** `if`s (not `elif`), so both reasons can print.
20. `0 <= hour <= 23 and 0 <= minute <= 59`.
21. `day = input(...).strip().lower()`, then `day == "tuesday" or day == "friday"`.

## Section E: Find and fix

22. With 95: is 95 >= 50? Then which road is taken? Does Python ever check the `elif`? Which condition is stricter?
23. Python reads it as `(answer == "yes") or ("y")`. Is the string `"y"` true or false by itself? Write the comparison in full on both sides of `or`.

## Section F: Challenges

24. First, the triangle check, with `and`: `a + b > c and a + c > b and b + c > a`. If that's false: not a triangle. If true, a chain: all equal (`a == b and b == c`) → equilateral; any two equal (`a == b or b == c or a == c`) → isosceles; otherwise scalene. Order matters: why must equilateral come before isosceles?
25. Three roads:
    - `units <= 100`: bill = units × 10.
    - `units <= 200`: the first 100 cost 1,000; the rest (`units - 100`) cost 15 each.
    - above 200: the first 100 cost 1,000; the next 100 cost 1,500; the rest (`units - 200`) cost 20 each.
