# Programming Week 6: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. `range(3)` starts at 0 and stops **before** 3.
2. Start 2, jump 3, stop before 12.
3. 1×1 + 2×2 + 3×3 + 4×4.
4. 3 outer rounds × 2 inner rounds. The inner loop finishes **completely** each time.
5. When `n` is 4, `break` happens **before** the print.
6. Every `a` is skipped. What's left of "banana"?

## Section B: `for` basics

7. `range(10, 101, 10)`. Why 101 and not 100?
8. `range(5, 101, 5)` with an accumulator.
9. `result = 1`, then `for i in range(1, n + 1): result *= i`.
10. Start `backwards = ""`. For each letter: `backwards = letter + backwards` (put it at the **front**).
11. Make both lower case with `.lower()`. Loop over the sentence; if the letter matches, count it.

## Section C: Nested loops and patterns

12. Outer loop for rows (height), inner loop for columns (width). `print()` after each row.
13. Row `r` prints the number `r`, `r` times. Inner loop: `print(r, end="")`.
14. `for r in range(1, 6):` and `for c in range(1, 6):` with `print(f"{r * c:4}", end="")`.
15. `for a in range(1, 7):` and `for b in range(1, 7):`, then `if a + b == 7:` count and print.
16. `if row % 2 == 1:` print stars, else dashes. Use `range(1, 7)` for the rows, so the first row is 1 (odd).
17. `for h in range(9, 12):` and `for m in range(0, 60, 15):`, print `f"{h:02d}:{m:02d}"` with `end=" "`.

## Section D: `break` and `continue`

18. `for n in range(1001, 2000):` then `if n % 7 == 0 and n % 11 == 0:` print and `break`.
19. `if n % 3 == 0: continue`, then add.
20. `while True:` ask; `if entry == "done": break`; otherwise add and count. After the loop, check `count > 0`.
21. Keep a `position` counter, starting at 0, and add 1 for each letter. Use a flag `found = False`. When the letter matches: set the flag, `break`. After the loop: if found, print the position; else `Not found`.

## Section E: Debug it

22. Watch `row` in the debugger. What's the last value? What does `range(1, 5)` give?
23. Watch `total` in the debugger. What happens to it at the start of **every** round?

## Section F: Challenges

24. For each `n` from 2 to 100: start `is_prime = True`; for each `d` from 2 to `n - 1`: if `d * d > n`, `break` (no need to go further); if `n % d == 0`, set `is_prime = False` and `break`. After the inner loop, if `is_prime`, print `n` and count it.
25. For each `n` from 2 to 1000: `total = 0`; for each `d` from 1 to `n - 1`: if `n % d == 0`, add `d`. After the inner loop, if `total == n`, it's perfect.
