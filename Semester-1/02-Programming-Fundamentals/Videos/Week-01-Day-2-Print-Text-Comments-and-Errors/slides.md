---
marp: true
theme: chalk
paginate: true
footer: 'CS1101 Programming Fundamentals (Python) · Week 1, Day 2'
---

<!-- _class: lead -->
# Print, Text, Comments and Errors
Programming Week 1, Day 2

---

## A letter from Python

```
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

> "You didn't break anything. The computer wrote you a **letter**. Read the last line." (Sir Rahim)

---

## Today's goals

1. Print **numbers**, **sums** and **several things** on one line.
2. Know the difference between `2 + 3` and `"2 + 3"`.
3. Use quotes inside text, and `\n` and `\t`.
4. Write **comments** with `#`.
5. Read and fix: `SyntaxError`, `NameError`, `TypeError`, `IndentationError`.

---

## print can do more

| Code | Output | Why |
|---|---|---|
| `print(2 + 3)` | `5` | calculates first |
| `print("2 + 3")` | `2 + 3` | quotes = text, printed as it is |
| `print("Sheep:", 45)` | `Sheep: 45` | comma: one line, one space |
| `print()` | *(empty line)* | |
| `print("5" + "3")` | `53` | `+` **joins** strings |
| `print("-" * 20)` | `--------------------` | string × number **repeats** |

---

## Strings

- Double `" "` or single `' '` quotes: **start and end with the same kind**.
- Text with `"` inside → wrap in `' '`: `print('Baba said "Come home!"')`
- Text with `'` inside → wrap in `" "`: `print("It's my book.")`

| You type | Means |
|---|---|
| `\n` | new line |
| `\t` | tab (wide space) |
| `\"` | a `"` inside `" "` |
| `\\` | one backslash |

---

## Comments

```python
# My first program about Baba's flock
# Written by Zarak, Week 1
print("Baba's flock")    # the title
print("-" * 12)          # a line under the title
```

- Python **ignores** everything after `#`.
- For others, for future you, and to **comment out** a line.
- Start **every** program with: what it does, who wrote it.

---

## Reading an error: bottom up

```
Traceback (most recent call last):
  File "day2-print.py", line 3, in <module>
    Print("I like cricket")
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

1. **Last line:** the type of error and a message.
2. **Line number:** where Python got confused.
3. **The code** on that line.

---

## Four errors this week

| Error | Example | Meaning |
|---|---|---|
| `SyntaxError` | `print("hi)` | grammar is wrong |
| `NameError` | `Print("hi")` | unknown name (case-sensitive!) |
| `TypeError` | `print("Age: " + 18)` | mixing text and numbers |
| `IndentationError` | `   print("hi")` | unexpected spaces at the start |

---

## Summary

- Quotes make **text**; without quotes Python **calculates**.
- Commas put many things on one line; `+` joins strings; `*` repeats.
- `#` starts a **comment**.
- **Errors are letters. Read the last line first.**
