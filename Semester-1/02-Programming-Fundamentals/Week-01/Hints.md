# Programming Week 1: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md), but open them only after you've tried twice.

---

## Section A: Predict the output

1. No quotes, so Python **calculates** first.
2. Inside quotes, Python doesn't calculate. It copies the text exactly, spaces and all.
3. Both are **strings** (they have quotes). What does `+` do with two strings? (Day 2, Part 1, number 5.)
4. The comma prints two things with one space between them. What's `20 + 5`?
5. Three things separated by commas. `"=" * 5` repeats `=` five times. Don't forget the spaces the commas add.
6. Every `\n` starts a new line. What happens with **two** `\n` together?

## Section B: Write short programs

7. A comment starts with `#`. Then three `print` lines, each with text in quotes.
8. A string **times** a number repeats it.
9. The text has `"` inside it. Which quotes should go **around** it?
10. The text has `'` inside it (twice). Which quotes should go **around** it?
11. Put `\n` between the days, inside **one** string.
12. Use a comma: text in quotes, then the calculation **without** quotes.
13. There are 24 hours in a day and 7 days in a week; 60 minutes in an hour; 60 seconds in a minute. Use `*`.
14. Python does `*` and `/` **before** `+` and `−`, just like the BODMAS rule from school. To make Python add **first**, put the adding inside **brackets** `( )`.

## Section C: Find and fix

15. Count the quotes. Every string needs **two**.
16. Count the brackets. Every `(` needs a `)`.
17. Python is **case-sensitive**.
18. You can't join a string and a number with `+`. What can you use instead?
19. Spaces at the **start** of a line are not allowed in simple programs.
20. Read the comment, then read the calculation. Do they say the same thing? Is "2 days" `24 + 2` hours?

## Section D: Bigger programs

21. Build it in parts: the top lines first, then one item, run, then the next. For each item, put the text in quotes and the calculation after a comma: `print("Tea pack   2 x 450 =", 2 * 450)`. For the total, add up the three calculations in one line. Use `"=" * 32` for the lines.
22. One line looks like `print("7 x 1 =", 7 * 1)`. Write it, run it, then copy the idea 9 more times, changing the number each time. (Yes, you may copy **your own** line here and edit it, but type the first one yourself.)
23. Plan the picture on paper with a pencil first, square by square. A roof can be `/` and `\` (typed as `\\`). Walls can be `|`. The ground can be `_`.
24. Days = 19 × 365. Hours = days × 24. Minutes = hours × 60. Write the whole calculation each time, for example `19 * 365 * 24`.
25. For the header: `print("Day\tOut\tHome\tMissing")`. For each day, put the text part in quotes and the subtraction after a comma. For the total, add the three subtractions together, each in its own brackets.
