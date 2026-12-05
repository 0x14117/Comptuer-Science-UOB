# Programming Week 14: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. Does `int("7")` work? Then the whole `try` block runs, and the `except` is skipped. The last line always runs.
2. The error happens on the **first** line of the `try`. Is `"A"` printed?
3. Which exception does `[1, 2, 3][3]` raise? Python uses the `except` that **matches**, and skips the other.
4. `else` runs only when **no** error happened.
5. `check(20)` is fine. `check(-1)` raises, and the error travels out of the function to the `except`. What is `e`?
6. `assert` does nothing when the condition is `True`. And when it's `False`?

## Section B: Catching errors

7. Like `ask_int` from Day 1, with `float(text)` instead of `int(text)`.
8. `try: return int(text)` / `except ValueError: return default`.
9. Inside the loop: `try: total += MENU[item]` / `except KeyError: print("Not on the menu:", item)`.
10. Put the whole `with open(...)` and the loop inside `try`, and `except FileNotFoundError:` print the message and `return []`.
11. A `line_number` counter, `strip`, skip empty lines, then `try: total += int(line)` / `except ValueError: problems.append(f"line {line_number}: {line}")`.

## Section C: Raising errors

12. `if mark < 0 or mark > 100: raise ValueError(f"...")`. Then `return mark`. To test the raising: `try:` call it, `assert False`, `except ValueError: pass`.
13. Two checks, two `raise`s, **then** `return balance - amount`.
14. `.strip()` both names first. `"".isalpha()` is `False`, so one check covers both "empty" and "not letters".
15. `parts = text.split(":")`; `if len(parts) != 2: raise ...`. Then `int()` both parts: if they're not numbers, `int` raises `ValueError` **by itself**, so you don't need to check that. Then check the ranges.

## Section D: Testing

16. `assert is_palindrome("level") == True`, and so on. What should the empty string give? (Is it the same backwards?)
17. Use a short list like `[3, 8, 12, 19, 25]`. Missing **between**: 10. Missing bigger: 99. One item: `[7]`.
18. Add `if len(nums) == 0: raise ValueError(...)` at the start. To test that the list isn't changed: `nums = [7, 1, 3]`, call `median(nums)`, then `assert nums == [7, 1, 3]`.
19. The rule in order: divides by 400 → `True`; else divides by 100 → `False`; else divides by 4 → `True`; else `False`. Check the biggest rule **first** (remember Sir Rahim's grades).
20. Write the `assert`s, run them, see `NameError: name 'discount' is not defined`. That's a failing test! Now write `discount`: check the percent first, then `return price - price * percent // 100`.

## Section E: Debug and clean

21. What is `c`? (It counts.) What is `l`? (Quantities.) What is `3`? (The "low" limit: make it a constant.) Good names: `count_low`, `quantities`, `LOW_STOCK`, `stock`.
22. Take away the `except`, run it with `5`, and read the real error. It's not a `ValueError`! Fix the real bug (a spelling mistake), and change `except:` to `except ValueError:`.
23. When `int("x")` raises, Python jumps **out of the `try`**, and the `try` is wrapped around the whole loop. Where should the `try` be, so that only **one** number is skipped?

## Section F: Challenges

24. The lab's `load_stock`, with two values per line instead of three. For the range: `if mark < 0 or mark > 100: raise ValueError("...")` **inside** the `try`, so it's caught by the same `except` and recorded as a bad line.
25. `check` compares `got == expected`, prints, and returns `True` or `False`. `results = []`, then `results.append(check(...))` for each test. At the end: `results.count(True)` and `results.count(False)`.
