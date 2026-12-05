# Programming Week 15: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. The `print` comes **after** the recursive call. So nothing is printed on the way down. Which call prints first on the way back up?
2. `f(4)` is `4 + f(3)`. What is `f(3)`? Keep going down to `f(1)`.
3. Each call adds 1 and takes one letter off. How many letters can it take off before the text is empty?
4. "down" is printed before the call (on the way down); "up" is printed after it (on the way back up). Draw the calls.
5. The first item is put at the **end**, after everything else. What does that do to the order?
6. `h(4)`: 4, 2, 0. Fine. `h(5)`: 5, 3, 1, then... does it ever hit 0 exactly?

## Section B: Write it recursively

7. Base case: `if n == 0: return 0`. Recursive case: `n` plus the stepped wall one smaller.
8. Base case: `n == 0` gives `""`. Otherwise: `text` + the same text written `n - 1` times.
9. Like `count_char` from the homework. If the first number is even (`% 2 == 0`), it's `1 +` the count of the rest; if not, it's just the count of the rest.
10. Like `total`, but multiply. The empty list must give the number that doesn't change anything when you multiply by it.
11. Two base-case ideas: a list of 0 or 1 numbers is always sorted; and if the first two are the wrong way round, the answer is `False` at once. Otherwise, check the rest (`nums[1:]`).
12. Two base cases: `if n <= 1: return n` covers both `fib(0)` and `fib(1)`. For the tree: `fib(4)` calls `fib(3)` and `fib(2)`; `fib(3)` calls `fib(2)` and `fib(1)`... Count the `fib(2)`s.

## Section C: Trace and fix

13. Down: `sum_to(3) = 3 + sum_to(2)`, ... to `sum_to(0) = 0`. Then back up, filling in each answer.
14. There's no base case, so the list keeps getting shorter. What happens when it's `[]` and the code asks for `nums[0]`? Add `if nums == []: return 0`.
15. `n + 1` goes **away** from 0. Change it to `n - 1`. For negative numbers: what if the base case was `n <= 0`?
16. The recursive case works out the answer and then throws it away. A function with no `return` gives back `None`. Then what's `2 * None`?

## Section D: Plan it

17. Must have: what does he need for **every** job? Nice to have: what did he say "would be nice" or "not important"? Don't forget the prices that change, and "not too much typing".
18. Top: the menu. Under it, four jobs: add a book, lend, take back, late books. Under those: load and save for each file, `ask_number`, a function to find a book, a function to work out days.
19. Two files: one for the books (what never changes much), one for the loans (a history, only added to, like `evenings.csv`). Dates as `2026-12-15`.
20. Copy Day 2's `times-test.py` shape. Each stub: `def`, docstring, then `return 0`, `return []`, or a `print("... coming soon")`. The `walls` list starts as `[]`; "new job" sets it to `[]` again.
21. `give_test`: a `for` loop `QUESTIONS` times; `if ask_answer(table, random.randint(1, 10)): score += 1`. `load_scores`: copy Week 14's `read_sales` pattern. `class_report`: a `best` dictionary, with `best.get(name, -1)`.

## Section E: Think like a builder

22. Look at the last word in each check, very carefully. A lamb typed in the menu is saved to the file as `lamb`. Then, next time the file is loaded...
23. A loop for `sum_to`: `total = 0`, `for i in range(1, n + 1)`. For `reverse`: start with `""` and put each letter at the **front**. Recursion has a limit of about 1,000 calls waiting.

## Section F: Challenges

24. `mid = (low + high) // 2`. If `items[mid] < target`, the target can only be on the right: `return search(items, target, mid + 1, high)`. Otherwise, the left: `low, mid - 1`. Don't forget the `return`s!
25. Base case: `if n == 0: return 0`. Otherwise, three steps: `moves = hanoi(n - 1, start, spare, end)`; print the move of stone `n` from `start` to `end`; then `moves += 1 + hanoi(n - 1, spare, end, start)`. Return `moves`. The pattern: 1, 3, 7, 15, 31... add 1: 2, 4, 8, 16, 32.
