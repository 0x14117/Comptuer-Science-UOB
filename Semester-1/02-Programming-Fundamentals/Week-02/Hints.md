# Programming Week 2: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Trace it

1. Line 2 uses the value of `x` **at that moment** (5). Changing `x` later doesn't change `y`.
2. `a` has quotes, so it's a string. A string times a number **repeats**. `b` is a number.
3. What type does `/` **always** give?
4. One line has an `f` before the quote, the other doesn't.
5. Trace it: after each line, write the new value of `n`. Read each line right side first.
6. Two different things, separated by a comma. One adds numbers; the other joins strings.
7. After `a = b`, what's in `a`? Where did the 3 go? Then what does `b = a` copy?

## Section B: Types

8. Quotes make a `str`, even around a number or `True`. A decimal point makes a `float`. `/` always gives a `float`. `True` without quotes is a `bool`.
9. `int()` **cuts off** decimals; it doesn't round. `str(7)` is the text `"7"`.
10. (a) Can `int()` turn text with a decimal point into a whole number? (b) Can `+` join text and a number? (c) Is `"abc"` a number? (d) Python is case-sensitive.

## Section C: Write programs

11. Two `input`s (no conversion needed: names are text). One f-string.
12. Use `float(input(...))` for both. Perimeter needs brackets: `2 * (length + width)`.
13. `float(input(...))`. Then `fahrenheit = celsius * 9 / 5 + 32`. Python does `*` and `/` before `+`, so no brackets are needed here.
14. `int(input(...))` for both years. Age = current year − birth year.
15. Hours = minutes ÷ 60. Use `round(hours, 2)`.
16. Balance is `int`, cost is `float`. Minutes = balance ÷ cost.
17. Sheep have 4 legs, chickens have 2. `legs = sheep * 4 + chickens * 2`.
18. Litres = distance ÷ km per litre. Cost = litres × price per litre. Calculate the litres first, store them in a variable, then use it.
19. Make a **third** variable (like `temp`) and save one value in it **before** you overwrite it. Three lines: `temp = a`, `a = b`, `b = temp`.
20. Three `float(input(...))`. Add them **in brackets**, then divide by 3. `round(average, 1)`.

## Section D: Find and fix

21. What type does `input` return? Can you add 1 to a string?
22. Can `int()` convert `"99.50"`? Which function can?
23. Something is missing just before the opening quote.

## Section E: Challenges

24. Calculate step by step, each in its own variable: `litres_per_day`, then `money_per_day = litres_per_day * price`, then week (× 7) and month (× 30). Print each with an f-string.
25. Total = bill + rickshaw. Each = total ÷ people. Use `round(each, 2)`. With 3 people, 1400 ÷ 3 doesn't divide exactly, so the answer is **rounded**. What happens to the tiny bit that was rounded away?
