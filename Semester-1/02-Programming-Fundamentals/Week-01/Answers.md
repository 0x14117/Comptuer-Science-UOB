# Programming Week 1: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Your code may look a little different from these answers and still be **correct**. If the output is exactly the same, your answer is right.

---

## Revision questions (Days 1 and 2)

**Day 1**

1. A **program** is a list of exact instructions for a computer, written in a programming language. An **algorithm** is the step-by-step plan for solving a problem; it can be written in words, drawn, or coded. A program is an algorithm written in a language a computer can run.
2. Clear, in order, complete, finite.
3. It's very hard for people to read and write long patterns of 0s and 1s, and easy to make mistakes. High-level languages are much easier.
4. It reads Python code one line at a time, from top to bottom, and runs each line. If it finds a mistake, it stops and shows an error.
5. The **editor** is for writing a whole program that you can **save**. The **Shell** shows the output, and lets you test **one** line at a time; it doesn't save.
6. ```
   one
   two
   three
   ```

**Day 2**

1. `print(10 + 5)` shows `15` (a calculation). `print("10 + 5")` shows `10 + 5` (text, copied exactly).
2. `AbAbAbAb`
3. `77`. Both are strings, so `+` **joins** them instead of adding.
4. `print("It's Baba's stick.")` (double quotes around, because the text has `'` inside).
5. `\n` starts a new line. `\t` adds a tab (a wide space).
6. A note in the code, starting with `#`, that Python ignores. Reasons: to help others understand the code; to remind future you; to switch a line off (comment it out).
7. `SyntaxError`: the bracket was never closed. Fix: `print("Hello")`.
8. `NameError`: `Buner` has no quotes, so Python thinks it's a name it doesn't know. Fix: `print("Buner")`.
9. A mistake that gives no error message but gives a wrong result. Python can only check the grammar; it can't know what you **meant** to calculate.

---

## Lab 1: expected answers

| Question | Answer |
|---|---|
| Total animals | 45 |
| Missing | 1 |
| Milk per day | 18.0 |
| Milk per week | 126.0 |
| Animals in each field | 15.0 |

**The "tomorrow problem":** `45` appears in 3 places (the morning count, the missing calculation and the sharing calculation), and the total animals line also depends on the number of lambs (`5`), which appears twice. If 46 go out tomorrow, you must change several lines by hand. If you forget one, the report will **contradict itself** (for example, 46 animals out but 45 shared between the fields), and Python won't warn you. Baba can't change the numbers himself without opening the code. Next week's **variables** and **`input`** fix all of this.

**Extension answers:** (1) `print("Wool per year (kg):", 28 * 2)` gives `56`. (2) `print("5 lambs: Rs", 5 * 18000)` gives `90000`. (3) and (4) are your own design; any version that runs is fine.

---

## Day 4: Practice answers

### Section A: Predict the output

**1.** `15`

**2.** `7 + 8`

**3.** `78` (strings are **joined**, not added).

**4.** `Sheep: 25`

**5.** `===== Buner =====` (the commas add one space between the three parts).

**6.**
```
One
Two

Three
```
(Two `\n` together make an **empty** line.)

### Section B: Write short programs

**7.**
```python
# ex07.py: three lines about me
# Written by Zarak, Week 1
print("Zarak Khan")
print("Buner")
print("I am learning Python.")
```

**8.**
```python
print("*" * 25)
```

**9.**
```python
print('She said "Assalam o Alaikum" to me.')
```
(Or: `print("She said \"Assalam o Alaikum\" to me.")`)

**10.**
```python
print("Zarak's book isn't here.")
```

**11.**
```python
print("Monday\nTuesday\nWednesday\nThursday\nFriday")
```

**12.**
```python
print("Total: Rs", 6 * 500)
```
Output: `Total: Rs 3000`

**13.**
```python
print("Hours in a week:", 24 * 7)
print("Minutes in a day:", 24 * 60)
print("Seconds in an hour:", 60 * 60)
```
Output:
```
Hours in a week: 168
Minutes in a day: 1440
Seconds in an hour: 3600
```

**14.**
```python
print("Average:", (78 + 85 + 92) / 3)
```
Output: `Average: 85.0`

**Common mistake:** `print(78 + 85 + 92 / 3)` gives `193.66666666666666`, because Python divides only `92` by 3 first, then adds. That's a **logic error**: no red text, but an impossible answer. Brackets fix it.

### Section C: Find and fix

| # | Error type | What's wrong | Fixed line |
|---|---|---|---|
| 15 | `SyntaxError` (unterminated string literal) | The closing quote is missing | `print("Good morning")` |
| 16 | `SyntaxError` ('(' was never closed) | The closing bracket is missing | `print("Total", 5 + 5)` |
| 17 | `NameError` (name 'PRINT' is not defined) | Python is case-sensitive | `print("hello")` |
| 18 | `TypeError` (can only concatenate str (not "int") to str) | Can't join a string and a number with `+` | `print("Marks:", 90)` |
| 19 | `IndentationError` (unexpected indent) | Spaces at the start of line 2 | `print("Line two")` (starting at the left edge) |
| 20 | **None**: it's a **logic error** | 2 days = 24 × 2 hours, not 24 + 2 | `print("Hours in 2 days:", 24 * 2)` gives `48` |

(Your error messages may be worded a little differently, depending on your version of Python. The error **type** is what matters.)

### Section D: Bigger programs

**21.**
```python
# ex21.py: Uncle's shop receipt
# Written by Zarak, Week 1
print("=" * 32)
print("     UNCLE'S SHOP RECEIPT")
print("=" * 32)
print("Tea pack   2 x 450 =", 2 * 450)
print("Sugar (kg) 3 x 160 =", 3 * 160)
print("Milk pack  4 x 220 =", 4 * 220)
print("-" * 32)
print("Total: Rs", 2 * 450 + 3 * 160 + 4 * 220)
print("=" * 32)
print("Thank you! Come again.")
```
Total: 900 + 480 + 880 = **2260**. (No brackets are needed in the total, because Python multiplies before it adds. Brackets like `(2 * 450) + (3 * 160) + (4 * 220)` are also fine, and some people find them clearer.)

**22.**
```python
# ex22.py: the 7 times table
print("7 x 1 =", 7 * 1)
print("7 x 2 =", 7 * 2)
print("7 x 3 =", 7 * 3)
print("7 x 4 =", 7 * 4)
print("7 x 5 =", 7 * 5)
print("7 x 6 =", 7 * 6)
print("7 x 7 =", 7 * 7)
print("7 x 8 =", 7 * 8)
print("7 x 9 =", 7 * 9)
print("7 x 10 =", 7 * 10)
```
Answers: 7, 14, 21, 28, 35, 42, 49, 56, 63, 70.

**23.** One example (a house):
```python
print("    /\\")
print("   /  \\")
print("  /    \\")
print(" /______\\")
print(" |  __  |")
print(" | |  | |")
print(" |_|__|_|")
```
Output:
```
    /\
   /  \
  /    \
 /______\
 |  __  |
 | |  | |
 |_|__|_|
```
Any picture with at least 5 lines that runs without errors, and uses `\\` correctly, is a correct answer.

**24.**
```python
# ex24.py: Zarak's age in days, hours and minutes
print("Zarak has lived about:")
print("Days:", 19 * 365)
print("Hours:", 19 * 365 * 24)
print("Minutes:", 19 * 365 * 24 * 60)
```
Output:
```
Zarak has lived about:
Days: 6935
Hours: 166440
Minutes: 9986400
```
Almost **10 million** minutes!

**25.**
```python
# ex25.py: three days at the gate
print("Day\tOut\tHome\tMissing")
print("1\t45\t45\t", 45 - 45)
print("2\t45\t43\t", 45 - 43)
print("3\t46\t46\t", 46 - 46)
print("Total missing in 3 days:", (45 - 45) + (45 - 43) + (46 - 46))
```
Output (the columns line up because of the tabs):
```
Day     Out     Home    Missing
1       45      45       0
2       45      43       2
3       46      46       0
Total missing in 3 days: 2
```
(The comma adds one extra space before each missing number. That's fine.)

**Think about it:** to change one day's numbers, you have to change them in **two** places (the table row and the total). That's the "tomorrow problem" from Lab 1 again. Variables, next week, will fix it.

---

## Day 5: Quiz answers

See the bottom of [Day-5-Quiz-and-Revision.md](Day-5-Quiz-and-Revision.md) for how to mark; the answers are below.

### Part A: Multiple choice (1 mark each)

1. **(b)** a clear, step-by-step list of instructions to solve a problem
2. **(c)** finite
3. **(a)** reads and runs the code one line at a time
4. **(b)** `.py`
5. **(d)** `Hello Zarak` (the comma adds one space)
6. **(c)** `55`
7. **(b)** `NameError`
8. **(a)** `#`

### Part B: Short answers

9. (2 marks) `print(3 * 4)` shows `12` (a calculation, 1 mark); `print("3 * 4")` shows `3 * 4` (text, copied exactly, 1 mark).
10. (2 marks) `print('Baba said "Stop!"')` (1 mark for the right outer quotes, 1 for the exact text). `print("Baba said \"Stop!\"")` also gets full marks.
11. (3 marks) Error type `SyntaxError` (1). The closing quote after `Buner` is missing, so the string never ends (1). Fix: `print("Welcome to Buner")` (1).
12. (3 marks) It runs, with **no** error (1), but prints `Minutes in 3 hours: 63`, which is wrong (1). It's a **logic error**; the fix is `3 * 60`, which gives `180` (1).

### Part C: Write a program (6 marks)

```python
# shop-sign.py: a sign for Uncle's shop
# Written by Zarak, Week 1
print("*" * 26)
print("*   UNCLE'S MOBILE SHOP  *")
print("*" * 26)
print()
print("Chargers: Rs", 500)
print("3 chargers: Rs", 3 * 500)
print("Open:\t9 am to 9 pm")
```

| Mark | For |
|---|---|
| 1 | Two comment lines at the top |
| 1 | Lines of stars made with `"*" * 26` (not typed by hand) |
| 1 | The title with the apostrophe printed correctly (double quotes around it) |
| 1 | An empty line with `print()` |
| 1 | `3 * 500` calculated by Python (output `1500`), using a comma, not `+` |
| 1 | `\t` used in the last line; the whole program runs without errors |

**Total: 24 marks.** Your score out of 20: your mark ÷ 24 × 20.
