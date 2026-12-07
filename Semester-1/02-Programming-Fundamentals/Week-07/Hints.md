# Programming Week 7: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. `f(4)` is replaced by its return value. Then multiply.
2. `hello` prints. It's called twice, with a different argument each time.
3. Order matters: the first argument goes into `a`. And 3 − 10 is negative.
4. The `x` inside `change` is a **parameter**: a local box of its own. Changing it doesn't touch the `x` outside.
5. `range(3)` gives 0, 1, 2. Is 0 even?
6. `show` **prints**, but what does it **return**?

## Section B: Simple functions

7. `return n * n * n`.
8. `return c * 9 / 5 + 32`.
9. Start with `small = a`. If `b` is smaller, `small = b`. Same for `c`. Return `small`.
10. Make **both** `text` and `letter` lower case with `.lower()`, then count in a `for` loop.
11. `average3` returns `(a + b + c) / 3`. `is_pass` returns `marks >= 50`. In the main program: `avg = average3(m1, m2, m3)`, then `if is_pass(avg):`.

## Section C: Functions with loops

12. `def draw_line(length, char="-"):` and `print(char * length)`.
13. `for row in range(1, size + 1):` and `print(" " * (size - row) + "*" * row)`.
14. A total starting at 0; `for i in range(start, stop + 1):`. Why `+ 1`?
15. `result = 1`; `for i in range(exponent): result *= base`. With exponent 0, the loop doesn't run, so the result stays 1.
16. `count = 0`; `while n > 0:` `n = n // 10` and `count += 1`. Each `// 10` removes the last digit.
17. Hours = `minutes // 60`, minutes left = `minutes % 60`. `return f"{h:02d}:{m:02d}"`.

## Section D: Tools that ask and decide

18. Like `ask_number`, but the loop condition is `while number <= 0:`, and use `float(input(...))`.
19. `while True:` `show_menu()`; `choice = ask_number("Choice: ", 1, 3)`; `if choice == 3: break`; ask two numbers; `if choice == 1: print(add(a, b))`...
20. `return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0`. Brackets make the order clear.
21. `passed = 0` before the loop. `for student in range(1, 6):` ask, `g = grade(marks)`, print, `if g != "F": passed += 1`.

## Section E: Debug it

22. Step **into** `area` with F7. What does it **return**? What is `None + None`?
23. Step through `has_vowel("Buner")` with F7. How many letters does it look at before it returns? (Also: is `"B"` in `"aeiou"`? Is `"u"`?)

## Section F: Challenges

24. `for n in range(2, 98):` then `if is_prime(n) and is_prime(n + 2):` print the pair and count it.
25. Inside `goldbach`: `for p in range(2, n):` `if is_prime(p) and is_prime(n - p): return p`. In the main program: `for n in range(4, 51, 2):` `p = goldbach(n)` and print `f"{n} = {p} + {n - p}"`.
