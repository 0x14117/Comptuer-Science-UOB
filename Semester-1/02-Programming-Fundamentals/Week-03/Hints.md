# Programming Week 3: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Work it out

1. 23 ÷ 5 = 4 remainder 3.
2. `**` first, then `*`, then `+`.
3. Brackets first, then `**`, then `*`.
4. `/` and `*` have the same level: go left to right. `/` always gives a float.
5. `//`, `*` and `%` are the same level: left to right. Then `+`. Think about what `q * b + r` means for any division.
6. When the first number is **smaller** than the second, how many whole groups fit? What's left over?
7. `%` and `*` are the same level, left to right, before `-`. So first `25 % 7`.
8. Write the value of `x` after each line. `x //= 4` means `x = x // 4`.

## Section B: Formatting and `%`

9. `:.2f` for 2 decimals, `:,` for commas.
10. `int(input(...))`, then `print(number % 2)`, then a second `print` with the explanation.

## Section C: `//` and `%` at work

11. 7 days in a week. `days // 7` and `days % 7`.
12. 3600 seconds in an hour. First `hours = seconds // 3600`. Then the **rest** is `seconds % 3600`. From the rest, `minutes = rest // 60`, and the seconds are `rest % 60`.
13. `eggs // 30` and `eggs % 30`.
14. Hundreds: `n // 100`. Ones: `n % 10`. Tens: first remove the last digit (`n // 10`), then take the last digit of that (`% 10`).
15. Calculate the three digits as in 14, then add them.
16. `(animals + pen_size - 1) // pen_size`. For pens of 6, that's "add 5 first". Test all three cases.
17. Add the hours, then `% 24`, so 27 becomes 3.
18. `zakat = savings * 2.5 / 100`. Print with `:,.2f`.
19. `hours = minutes / 60`, then `speed = distance / hours`. Or in one line: `distance / (minutes / 60)`. Without the brackets, what would happen?
20. `area = PI * radius ** 2`. `**` happens before `*`, so no brackets are needed. Print with `:.2f`.

## Section E: Planning on paper

21. Pseudocode: `INPUT days`, two `SET` lines, `OUTPUT`. Flowchart: oval, parallelogram, rectangle (or two), parallelogram, oval.
22. Columns: a, b, q, r, check, Output. `check` should equal something you already know.
23. In the trace table, work out `a + b + c + d ÷ 4` **using precedence**: which part is divided by 4?

## Section F: Challenges

24. `boxes = needed // 12`, `singles = needed % 12`, `cost = boxes * 4800 + singles * 450`. Print the cost with `:,`.
25. Turn everything into **minutes since midnight**: `start = hour * 60 + minute`. Add the trip: `arrive = start + trip`. Then `arrive_hour = arrive // 60 % 24` and `arrive_minute = arrive % 60`. To show 1 as `01`, use the format code `:02d` (2 digits, with a 0 in front if needed): `f"{arrive_hour:02d}:{arrive_minute:02d}"`.
