# Programming Week 5: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Trace it

1. `i` goes 1, 3, 5... When is `i < 10` false?
2. `n` doubles: 1, 2, 4, 8... The loop stops the first time `n` is **not** less than 50.
3. 5 + 4 + 3 + 2 + 1.
4. 10, 6, 2, ... The loop checks `x > 0` **before** subtracting again. What's the first value that isn't above 0?
5. 100 → 50 → 25 → ... count the arrows until you reach 1.
6. Which of the three parts of a loop is missing?

## Section B: Counting loops

7. `print(n, end=" ")`. Start 1, stop after 20, add 1.
8. Start 10, condition `n >= 1` (or `n > 0`), update `n -= 1`. The `Lift off!` goes **after** the loop.
9. Start at 3, add 3 each time, stop after 30.
10. Like the 7 times table from Day 1, but with the user's number instead of 7.
11. Start at 1, add **2** each time (1, 3, 5...), and add each one to a total.
12. Like an accumulator, but **multiply**: start `result = 1` (not 0! why?), then `result *= i` for i from 1 to n.

## Section C: Loops that don't know how many times

13. Count how many times you can do `number //= 10` before it becomes 0. Careful with 0 itself (should it say 1 digit?).
14. Start `reversed_number = 0`. Each time: take the last digit (`% 10`), then `reversed_number = reversed_number * 10 + digit`, then remove the digit (`//= 10`). 1200 → the zeros end up at the **front**, and a number can't start with zeros.
15. Start with an empty string: `bits = ""`. Each time: `bits = str(n % 2) + bits` (put the new remainder at the **front**), then `n //= 2`. Stop when `n` is 0.
16. `square = 1`, `grains = 1`. While `grains < 1000000`: next square, double the grains.
17. `people = 2000`, `years = 0`. While `people < 3000`: `people += people * 3 // 100`, `years += 1`.

## Section D: Loops with input

18. Priming read: read before the loop, add and count inside, read again at the end.
19. A validation loop: `while n < 1 or n > 10:`.
20. Start `guess` with a value that's surely wrong (like 0), or use a priming read. Inside the loop: count the guess, then `if guess > SECRET` / `elif guess < SECRET`. The loop condition: `guess != SECRET`.
21. Like the password program from Day 2: `tries`, a flag `ok`, `while tries < 3 and not ok:`.
22. Read the **first** number before the loop, and start `smallest` with **that** number. Then, for each new number, `if number < smallest: smallest = number`. Text sentinel: compare with `"done"` before `int()` (or `float()`).

## Section E: Find and fix

23. Trace it with 10, 20, 0. What's `total`? What's `count`? Was the 0 counted? The order inside the loop is wrong: it **uses** the value before checking if it's the sentinel.

## Section F: Challenges

24. `steps = 0`. While `n != 1`: if `n % 2 == 0`, `n //= 2`; else `n = 3 * n + 1`; then `steps += 1` and print `n`. Print the starting number before the loop.
25. Start `d = 2` and a flag `is_prime = True`. While `d * d <= n` **and** `is_prime`: if `n % d == 0`, set the flag to `False`; `d += 1`. Numbers below 2 are never prime: check that first. Why `d * d <= n`? If n = a × b, one of a or b must be at most the square root of n.
