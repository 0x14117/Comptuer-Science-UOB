# Programming Week 14: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Programs that catch errors can be written in many correct ways. Yours is correct if it gives the right answers **and** you can't make it crash, however hard you (or Faheem) try.

---

## Revision questions

### Day 1: Catching errors

1. An exception is an error that happens **while the program is running**, like `ValueError` or `ZeroDivisionError`. If nobody catches it, Python prints a traceback and the program **stops**. Everything after that line is never run.
2. `int("2.5")`: `ValueError`. `[1, 2][2]`: `IndexError`. `{"a": 1}["b"]`: `KeyError`. `5 / 0`: `ZeroDivisionError`. `open("nope.txt")`: `FileNotFoundError`.
3. No. As soon as the second line raises, Python **jumps** out of the `try` block. The third line is skipped. Next comes the matching `except ValueError:` block, and then whatever comes after the whole `try`/`except`.
4.
   ```python
   def ask_float(prompt):
       """Ask until the user types a number (with or without a point). Return it."""
       while True:
           text = input(prompt).strip()
           try:
               return float(text)
           except ValueError:
               print("Please type a number, like 2.5 or 45.")
   ```
   (If `float` works, `return` ends the function at once. If not, the message, and round the loop again.)
5. A bare `except:` catches **every** error, including the ones you didn't expect: a spelling mistake in a name (`NameError`), a wrong type, even pressing Ctrl + C. It hides real bugs behind a polite message, so you never find them. Name the exception you expect: `except ValueError:`.
6. `isdigit()` asks "is every character a digit?" **before** you try. `try`/`except` just **tries** `int()` and deals with it if it fails. They disagree on `"-3"` (`isdigit` says `False` because of the `-`, but `int("-3")` works) and on `" 45 "` (the spaces make `isdigit` say `False`, but `int(" 45 ")` gives 45). `try` agrees with `int` exactly, because it **is** `int`.
7. Errors travel **up**: to the line that called the function, then to whoever called **that** function, and so on, up to the main program. A `try`/`except KeyError` around the call, in any of those places, catches it. If nothing catches it, the program stops.

### Day 1: Homework

**1. safe-receipt.py**
```python
# safe-receipt.py: Uncle's receipt, version 2: it can't be crashed
# Written by Zarak, Week 14

from toolbox import ask_number

SHOP_NAME = "ZARAK COMPUTER & MOBILE SHOP"
LINE_WIDTH = 36

customer = input("Customer name: ").strip()
names = []
prices = []
quantities = []
for i in range(1, 4):
    print()
    name = input(f"Item {i} name: ").strip()
    while name == "":
        name = input(f"Please type a name. Item {i} name: ").strip()
    names.append(name)
    prices.append(ask_number(f"Item {i} price (Rs): ", 1, 100000))
    quantities.append(ask_number(f"Item {i} quantity: ", 1, 100))

print()
print("=" * LINE_WIDTH)
print(f"  {SHOP_NAME}")
print("=" * LINE_WIDTH)
print(f"Customer: {customer}")
print("-" * LINE_WIDTH)
subtotal = 0
for i in range(3):
    line_total = prices[i] * quantities[i]
    subtotal += line_total
    print(f"{names[i]}: {quantities[i]} x Rs {prices[i]:,} = Rs {line_total:,}")
print("-" * LINE_WIDTH)
print(f"TOTAL: Rs {subtotal:,}")
print("=" * LINE_WIDTH)
```
Attacks to try: `five hundred`, `-3`, `three`, `0`, `100001`, an empty name, just Enter. Each one gets a polite message and the question again. With Week 2's Test 1 (Charger 2 × 500, USB cable 3 × 200, Earphones 1 × 400), the total is **Rs 2,000**. (Your version may still have the discount and the change from Week 2. Use `ask_number` for those too: discount 0 to 100.)

**2. safe-divide.py**
```python
# safe-divide.py: divide two numbers, safely
# Written by Zarak, Week 14

while True:
    try:
        top = float(input("First number: "))
        bottom = float(input("Divide by: "))
        answer = top / bottom
    except ValueError:
        print("Those must be numbers, like 7 or 2.5. Try again.")
    except ZeroDivisionError:
        print("You can't divide by zero. Try again.")
    else:
        print(f"{top} / {bottom} = {answer:.2f}")
        break
```
Test: `ten` → the numbers message; `7`, `0` → the zero message; `7`, `2` → `7.0 / 2.0 = 3.50`. The `else` runs only when nothing went wrong, and `break` ends the loop.

### Day 2: Testing and clean code

1. When `x` is 5: nothing at all, and the program carries on. When `x` is −2: the program stops with an `AssertionError`.
2. The **edges**, where mistakes live: **40** (the smallest pass) and **39** (the biggest fail). Then the **extremes**: 0 and 100. Then one **normal** mark from each side, like 75 and 20. If `>=` was typed as `>`, only the 40 test catches it.
3. Regression testing means running **all** your old tests again after **any** change, to check that nothing that used to work has broken. A change in one place can break something somewhere else, without any error message. The tests find it in a second, before a user does.
4.
   ```python
   assert is_palindrome("level") == True
   assert is_palindrome("Level") == True, "capitals should not matter"
   assert is_palindrome("Nurses run") == True, "spaces should not matter"
   assert is_palindrome("Buner") == False
   ```
   (Other good ones: a single letter, and the empty string. Both should be `True`.)
5. When there's **no honest answer** to return. If it returned 0 or `None`, the caller might use that wrong value without knowing. Example: `average([])`. There is no average of nothing, and returning 0 would make it look as if the class scored 0. So it raises `ValueError("can't take the average of an empty list")`.
6.
   ```python
   try:
       average([])
       assert False, "average([]) should raise ValueError"
   except ValueError:
       pass
   ```
   If `average` raises, Python jumps to `except` and `pass` does nothing: the test passed. If it doesn't raise, `assert False` stops the program with the message: the test failed.
7.
   ```python
   DISCOUNT = 0.9   # Uncle gives 10% off


   def discounted_total(price, quantity):
       """Return the total for quantity items at price, after Uncle's 10% off."""
       return price * quantity * DISCOUNT
   ```
   `discounted_total(100, 3)` gives `270.0`, the same as before. Now a reader knows what it does without asking you.

### Day 2: Homework

**1. test_grade.py**
```python
def grade(mark):
    """Return the letter grade for a mark from 0 to 100."""
    if mark >= 80:
        return "A"
    elif mark >= 65:
        return "B"
    elif mark >= 50:
        return "C"
    else:
        return "F"


assert grade(100) == "A", "top extreme"
assert grade(92) == "A", "normal A"
assert grade(80) == "A", "edge of A"
assert grade(79) == "B", "just below A"
assert grade(70) == "B", "normal B"
assert grade(65) == "B", "edge of B"
assert grade(64) == "C", "just below B"
assert grade(50) == "C", "edge of C"
assert grade(49) == "F", "just below C"
assert grade(0) == "F", "bottom extreme"
print("All 10 grade tests passed.")
```
The three bugs, and which test catches each one:

| Bug | Caught by |
|---|---|
| `mark >= 80` changed to `mark > 80` | `AssertionError: edge of A` (80 now gets a B) |
| the 65 and 50 checks swapped | `AssertionError: just below A` (79 now gets a C) |
| 65 changed to 56 | `AssertionError: just below B` (64 now gets a B) |

Notice: the 56 bug is caught **only** by 64, the mark just below the edge. Without that one test, it would get through. Edges, and **both sides** of every edge.

**2. Refactoring:** answers will be different for everyone. Check: the old and new versions give **exactly** the same output for the same input; names say what they hold; numbers like `3` or `0.9` became CONSTANTS; every function has a docstring; 4 spaces for every indent; one statement on each line.

---

## Lab 14: expected answers

**Part 1:** as in the lab. 1, 2 and 3 are safe; 4 and 7 crash with `ValueError` (from `int()`), 5 with `ValueError: not enough values to unpack`, and 6 with `PermissionError`.

**Tests:** `test_shop_tools.py` prints `All shop tests passed.` With `1O` in `stock.csv`, the program starts with:
```
Loaded 9 products from stock.csv.
WARNING: 1 line(s) of stock.csv had mistakes:
    line 5: headphones,1200,1O
They are saved in stock-problems.txt, so nothing is lost.
Check them, then add those products again with choice 3.
```
(Your line number depends on which line you changed.) Part 8: all 7 attacks, zero crashes.

**Extension 1 (takings as a number):**
```python
def takings_on(sales, day):
    """Return the total money taken on one day."""
    total = 0
    for sale_day, name, qty, money in sales:
        if sale_day == day:
            total += money
    return total


sales = [["2026-12-07", "cable", 2, 500],
         ["2026-12-07", "mouse", 1, 600],
         ["2026-12-08", "cable", 1, 250]]
assert takings_on(sales, "2026-12-07") == 1100
assert takings_on(sales, "2026-12-08") == 250
assert takings_on(sales, "2026-12-09") == 0, "a day with no sales"
assert takings_on([], "2026-12-07") == 0, "an empty log"
```
In `day_report`, replace `sum(money.values())` with `takings_on(sales, day)`.

**Extension 2 (a humble flock diary):** this is exactly the program in Chapter 70.
```python
# flock-diary.py: Baba's sheep counter, version 3: humble
# Written by Zarak, Week 14

import os
from datetime import date
from toolbox import ask_number

LOG = "flock-log.txt"
FLOCK_MAX = 500

# ----- What happened on earlier days? -----
if os.path.exists(LOG):
    print("Earlier days:")
    with open(LOG) as f:
        line_number = 0
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                day, went, came = line.split()
                missing = int(went) - int(came)
            except ValueError:
                print(f"  WARNING: line {line_number} has a mistake, skipped: {line}")
                continue
            if missing == 0:
                print(f"  {day}: {went} out, {came} home, all home")
            else:
                print(f"  {day}: {went} out, {came} home, {missing} MISSING")
else:
    print("No days saved yet. This is the first one!")

# ----- Today -----
print()
today = str(date.today())
went = ask_number("How many went out this morning? ", 0, FLOCK_MAX)
came = ask_number("How many came home this evening? ", 0, FLOCK_MAX)

with open(LOG, "a") as f:
    f.write(f"{today} {went} {came}\n")
print(f"Saved {today} in {LOG}.")
```
This file has no header, so `line_number` starts at 0. With `4S` on line 2, it prints `WARNING: line 2 has a mistake, skipped: 2026-12-08 45 4S` and carries on. The diary only **reads** the old lines and never rewrites them, so the bad line stays in the file for Baba to fix. Nothing is lost.

**Extension 3 (show the problems):**
```python
def show_problems(filename):
    """Print the bad lines saved in the problems file, if there are any."""
    if not os.path.exists(filename):
        print("  No problems saved. Everything loaded well.")
        return
    with open(filename) as f:
        for line in f:
            print("  ", line.strip())
```
Add `7. Problems` to the menu, and `elif choice == "7": show_problems(PROBLEMS_FILE)`. Put it in `shop_tools.py` and add it to the import.

**Extension 4 (parse_whole):**
```python
def parse_whole(text):
    """Return text as a whole number of 1 or more. Raise ValueError if it isn't one."""
    number = int(text.strip())
    if number < 1:
        raise ValueError(f"must be 1 or more, not {number}")
    return number


def ask_whole(prompt):
    """Ask until the user types a whole number of 1 or more; return it."""
    while True:
        try:
            return parse_whole(input(prompt))
        except ValueError:
            print("  Please type a whole number of 1 or more, like 5.")


assert parse_whole("5") == 5
assert parse_whole(" 12 ") == 12
assert parse_whole("1") == 1, "the smallest allowed"
for bad in ["0", "-5", "two", "", "2.5"]:
    try:
        parse_whole(bad)
        assert False, f"parse_whole({bad!r}) should raise ValueError"
    except ValueError:
        pass
```
The `int` raises `ValueError` **by itself** for words, empty text and `2.5`; `parse_whole` raises it for 0 and below. Now the hard part (the checking) is tested, and the part that talks to the user is tiny. (`{bad!r}` shows the text with its quotes, so an empty string shows as `''`. Plain `{bad}` is fine too.)

---

## Day 4: Practice answers

### Section A: Predict

1. ```
   7
   A
   C
   ```
2. ```
   B
   C
   ```
   (`int("seven")` raises on the first line of the `try`, so `A` is never printed.)
3. `I` (the list has places 0, 1 and 2, so `[3]` is an `IndexError`. `X` is skipped, and so is the `ValueError` block, which doesn't match.)
4. `24` (no error, so the `else` runs.)
5. ```
   20
   Error: negative age
   ```
   (`check(-1)` raises inside the function, and the error travels out to the `except`. `e` holds the message.)
6. ```
   ok
   ```
   then the program stops with `AssertionError: too small`. `done` is never printed.

### Section B: Catching errors

**7.** The same as Day 1 revision question 4. `two` and `2,5` get the message (a comma isn't a decimal point in Python); `2.5` gives `2.5`.

**8.**
```python
def safe_int(text, default):
    """Return text as a whole number, or default if it isn't one."""
    try:
        return int(text)
    except ValueError:
        return default


assert safe_int("12", 0) == 12
assert safe_int("abc", 0) == 0
assert safe_int("", -1) == -1
assert safe_int(" 7 ", 0) == 7
```

**9.**
```python
MENU = {"chai": 60, "paratha": 80, "omelette": 120, "samosa": 40}

total = 0
item = input("Item (or done): ").strip().lower()
while item != "done":
    try:
        total += MENU[item]
    except KeyError:
        print("Not on the menu:", item)
    item = input("Item (or done): ").strip().lower()
print(f"Total: Rs {total}")
```
With `chai`, `pizza`, `samosa`, `done`: `Not on the menu: pizza`, then `Total: Rs 100`.

**10.**
```python
def read_lines(filename):
    """Return the stripped lines of a file, or [] if there's no such file."""
    try:
        with open(filename) as f:
            lines = []
            for line in f:
                lines.append(line.strip())
            return lines
    except FileNotFoundError:
        print(f"No file called {filename}.")
        return []
```

**11.**
```python
total = 0
problems = []
line_number = 0
with open("numbers.txt") as f:
    for line in f:
        line_number += 1
        line = line.strip()
        if line == "":
            continue
        try:
            total += int(line)
        except ValueError:
            problems.append(f"line {line_number}: {line}")
print("Total:", total)
print("Skipped:", problems)
```
`Total: 30` and `Skipped: ['line 3: ten', 'line 5: 2.5']`. (`int("2.5")` is a `ValueError`: it's not a **whole** number.)

### Section C: Raising errors

**12.**
```python
def check_mark(mark):
    """Return mark if it's from 0 to 100. Raise ValueError if it isn't."""
    if mark < 0 or mark > 100:
        raise ValueError(f"a mark must be from 0 to 100, not {mark}")
    return mark


assert check_mark(55) == 55
assert check_mark(0) == 0, "bottom edge"
assert check_mark(100) == 100, "top edge"
for bad in [-1, 101]:
    try:
        check_mark(bad)
        assert False, f"check_mark({bad}) should raise ValueError"
    except ValueError:
        pass
```

**13.**
```python
def withdraw(balance, amount):
    """Return the balance after taking out amount.
    Raise ValueError if amount is 0 or less, or more than the balance."""
    if amount <= 0:
        raise ValueError("the amount must be more than 0")
    if amount > balance:
        raise ValueError(f"not enough money: you have Rs {balance}")
    return balance - amount


assert withdraw(5000, 1500) == 3500
assert withdraw(5000, 5000) == 0, "taking out everything is allowed"
for bad in [0, -100, 6000]:
    try:
        withdraw(5000, bad)
        assert False, f"withdraw(5000, {bad}) should raise ValueError"
    except ValueError:
        pass
```

**14.**
```python
def make_username(first, last):
    """Return a username like zarak_kha.
    Raise ValueError if a name is empty or isn't all letters."""
    first = first.strip()
    last = last.strip()
    if not first.isalpha() or not last.isalpha():
        raise ValueError("names must be letters only, and not empty")
    return first.lower() + "_" + last[:3].lower()


assert make_username("Zarak", "Khan") == "zarak_kha"
assert make_username(" Zarak ", "Khan") == "zarak_kha", "spaces are stripped"
for first, last in [("", "Khan"), ("Zarak", "Kh4n")]:
    try:
        make_username(first, last)
        assert False, f"make_username({first}, {last}) should raise ValueError"
    except ValueError:
        pass
```

**15.**
```python
def parse_time(text):
    """Turn "14:30" into (14, 30). Raise ValueError if it isn't a real time."""
    parts = text.split(":")
    if len(parts) != 2:
        raise ValueError(f"'{text}' is not like 14:30")
    hours = int(parts[0])
    minutes = int(parts[1])
    if hours < 0 or hours > 23 or minutes < 0 or minutes > 59:
        raise ValueError(f"'{text}' is not a real time")
    return hours, minutes


assert parse_time("14:30") == (14, 30)
assert parse_time("0:05") == (0, 5)
for bad in ["1430", "25:00", "ab:cd", "12:60", "1:2:3"]:
    try:
        parse_time(bad)
        assert False, f"parse_time({bad}) should raise ValueError"
    except ValueError:
        pass
```
`"1430"` and `"1:2:3"` fail the `len(parts)` check; `"ab:cd"` makes `int` raise by itself; `"25:00"` and `"12:60"` fail the range check.

### Section D: Testing

**16.**
```python
assert is_palindrome("level") == True
assert is_palindrome("Level") == True
assert is_palindrome("Nurses run") == True
assert is_palindrome("Buner") == False
assert is_palindrome("a") == True
assert is_palindrome("") == True
```
The empty string is the same backwards (it's still empty), so `True`.

**17.**
```python
nums = [3, 8, 12, 19, 25]
assert binary_search(nums, 3) == 0, "first"
assert binary_search(nums, 25) == 4, "last"
assert binary_search(nums, 12) == 2, "middle"
assert binary_search(nums, 10) == -1, "missing, between"
assert binary_search(nums, 99) == -1, "missing, too big"
assert binary_search([], 5) == -1, "empty"
assert binary_search([7], 7) == 0, "one item"
```
(If your Week 11 version returns `None` instead of `-1` when it's missing, test for that.)

**18.**
```python
def median(nums):
    """Return the middle value of a list of numbers.
    Raise ValueError if the list is empty."""
    if len(nums) == 0:
        raise ValueError("no median of an empty list")
    s = sorted(nums)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2


assert median([7, 1, 3]) == 3, "odd length"
assert median([4, 1, 3, 2]) == 2.5, "even length"
assert median([10]) == 10, "one item"
nums = [7, 1, 3]
median(nums)
assert nums == [7, 1, 3], "median must not change the list"
try:
    median([])
    assert False, "median([]) should raise ValueError"
except ValueError:
    pass
```
`sorted` makes a **new** list, so the original isn't changed. (`nums.sort()` would change it, and the test would catch that.)

**19.** The tests:
```python
assert is_leap(2024) == True
assert is_leap(2023) == False
assert is_leap(2000) == True
assert is_leap(1900) == False, "1900 was not a leap year"
```
With the buggy function, **1900** fails: it divides by 4, so the bug says `True`. The fix checks the biggest rule first:
```python
def is_leap(year):
    """Return True if year is a leap year."""
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0
```
All four pass. (The same lesson as Sir Rahim's grades: the **order** of the checks matters.)

**20.** The tests, written first:
```python
assert discount(1000, 10) == 900
assert discount(250, 0) == 250
assert discount(99, 100) == 0
assert discount(250, 10) == 225
for bad in [-5, 101]:
    try:
        discount(100, bad)
        assert False, f"discount(100, {bad}) should raise ValueError"
    except ValueError:
        pass
```
The first run: `NameError: name 'discount' is not defined`, a failing test. Then the function (above the tests):
```python
def discount(price, percent):
    """Return price after percent is taken off, in whole rupees."""
    if percent < 0 or percent > 100:
        raise ValueError("percent must be from 0 to 100")
    return price - price * percent // 100
```
All pass. (`250 * 10 // 100` is 25, so 225.)

### Section E: Debug and clean

**21.**
```python
LOW_STOCK = 3


def count_low(quantities):
    """Return how many quantities are below LOW_STOCK."""
    count = 0
    for qty in quantities:
        if qty < LOW_STOCK:
            count += 1
    return count


stock = {"charger": 5, "cable": 12, "mouse": 2, "keyboard": 1}
print(count_low(list(stock.values())), "products are low")
```
The same output as before: `2 products are low`.

**22.** The bare `except:` catches **every** error, not just `ValueError`. Without it, `5` gives the real error: `NameError: name 'numbr' is not defined`. It's a spelling mistake! The polite message was hiding a bug. The fix:
```python
try:
    number = int(input("Number: "))
except ValueError:
    print("Please type a number.")
else:
    print("Double:", number * 2)
```
(Moving the `print` into `else` also keeps the `try` small: only the line that can really fail.)

**23.** When `int("x")` raises, Python jumps **out of the `try`**, and the `try` is around the whole loop, so the loop is finished. `20` is never added: 5 + 10 = 15. Put the `try` **inside** the loop, around just the one line:
```python
total = 0
for text in ["5", "10", "x", "20"]:
    try:
        total += int(text)
    except ValueError:
        print("Skipped a bad one:", text)
print(total)
```
`Skipped a bad one: x`, then `35`.

### Section F: Challenges

**24.**
```python
def load_marks(filename):
    """Load name -> mark from a CSV file.
    Return the marks and a list of the bad lines that were skipped."""
    marks = {}
    bad_lines = []
    with open(filename) as f:
        f.readline()                       # the header
        line_number = 1
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                name, mark = line.split(",")
                mark = int(mark)
                if mark < 0 or mark > 100:
                    raise ValueError("mark out of range")
                marks[name] = mark
            except ValueError:
                bad_lines.append(f"line {line_number}: {line}")
    return marks, bad_lines


with open("test-class.csv", "w") as f:
    f.write("name,mark\nZarak,85\nImran,7two\nAsad,45\n\nHina\nBilal,66\nSana,150\n")
marks, bad_lines = load_marks("test-class.csv")
assert marks == {"Zarak": 85, "Asad": 45, "Bilal": 66}, marks
assert bad_lines == ["line 3: Imran,7two", "line 6: Hina", "line 8: Sana,150"], bad_lines
print("All tests passed.")
print(f"Average: {sum(marks.values()) / len(marks):.1f}")
for bad in bad_lines:
    print("Problem:", bad)
```
Output:
```
All tests passed.
Average: 65.3
Problem: line 3: Imran,7two
Problem: line 6: Hina
Problem: line 8: Sana,150
```
The `raise` is **inside** the `try`, so a mark of 150 is caught by the same `except` as `7two`, and recorded the same way. The empty line (line 5) is skipped but still counted, so `Hina` is line 6, as Notepad shows.

**25.**
```python
def check(name, got, expected):
    """Print PASS or FAIL for one test, and return True if it passed."""
    if got == expected:
        print(f"PASS  {name}")
        return True
    print(f"FAIL  {name}: expected {expected}, got {got}")
    return False


def is_leap_buggy(year):
    return year % 4 == 0


results = []
results.append(check("palindrome level", is_palindrome("level"), True))
results.append(check("palindrome Buner", is_palindrome("Buner"), False))
results.append(check("search first", binary_search([3, 8, 12], 3), 0))
results.append(check("leap 1900 (buggy)", is_leap_buggy(1900), False))
results.append(check("median odd", median([7, 1, 3]), 3))
print(f"{results.count(True)} passed, {results.count(False)} failed")
```
Output:
```
PASS  palindrome level
PASS  palindrome Buner
PASS  search first
FAIL  leap 1900 (buggy): expected False, got True
PASS  median odd
4 passed, 1 failed
```
Unlike `assert`, a failure doesn't stop the others, so you see **every** problem at once.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. (b) 2. (c) 3. (b) 4. (c) 5. (b) 6. (c) 7. (c) 8. (c)

### Part B

**9.** (2 marks: 1 for `1`, 1 for the other two lines in the right order)
```
1
not a number
zero!
```
`10 // 8` is 1. `int("eight")` raises `ValueError`. `int("0")` works, but `10 // 0` raises `ZeroDivisionError`.

**10.** (2 marks: 1 for `5` and `Problem: odd`, 1 for **no** `all fine` and **no** `2`)
```
5
Problem: odd
end
```
`half(7)` raises, so `print(half(4))` is skipped, and the `else` doesn't run (an error happened).

**11.** (3 marks: 1 for why, 2 for a working fix)
The `try` is around the **whole** loop. When `int("x")` raises, Python jumps out of the `try`, and so out of the loop: `20` is never added, and the total is 5 + 10 = 15. The fix puts the `try` **inside** the loop, around the one line:
```python
total = 0
for text in ["5", "10", "x", "20"]:
    try:
        total += int(text)
    except ValueError:
        print("Skipped a bad one")
print(total)
```
This prints `Skipped a bad one`, then `35`.

**12.** (3 marks: 1 for the function returning the number, 1 for raising for words **and** for out of range, 1 for three good tests including one that checks the raise)
```python
def check_quantity(text):
    """Return text as a whole number from 1 to 100. Raise ValueError if it isn't one."""
    qty = int(text)
    if qty < 1 or qty > 100:
        raise ValueError(f"quantity must be from 1 to 100, not {qty}")
    return qty


assert check_quantity("5") == 5
assert check_quantity("100") == 100, "the top edge"
try:
    check_quantity("0")
    assert False, "check_quantity('0') should raise ValueError"
except ValueError:
    pass
```
`int` raises `ValueError` by itself for words and empty text, so only the range needs a `raise`.

### Part C (6 marks)

```python
# price-check.py: Uncle's price checker, version 2: crash-proof and tested
# Written by Zarak, Week 14

import os

PRICE_FILE = "prices.csv"


def load_prices(filename):
    """Load item -> price from a CSV file.
    Return the prices and a list of the bad lines that were skipped."""
    prices = {}
    bad_lines = []
    with open(filename) as f:
        f.readline()                       # the header
        line_number = 1
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                item, price = line.split(",")
                prices[item] = int(price)
            except ValueError:
                bad_lines.append(f"line {line_number}: {line}")
    return prices, bad_lines


def price_of(prices, item):
    """Return the price of item. Raise ValueError if we don't sell it."""
    if item not in prices:
        raise ValueError(f"we don't sell '{item}'")
    return prices[item]


# ----- Tests -----
TEST_PRICES = {"cable": 250, "charger": 900}
assert price_of(TEST_PRICES, "cable") == 250
assert price_of(TEST_PRICES, "charger") == 900
try:
    price_of(TEST_PRICES, "phone")
    assert False, "price_of should raise ValueError for 'phone'"
except ValueError:
    pass

# ----- Main program -----
if not os.path.exists(PRICE_FILE):
    print("No price list found.")
else:
    prices, bad_lines = load_prices(PRICE_FILE)
    for bad in bad_lines:
        print("WARNING:", bad, "skipped")
    print(f"Loaded {len(prices)} prices.")

    item = input("Item (or done): ").strip().lower()
    while item != "done":
        try:
            print(f"  {item.title()}: Rs {price_of(prices, item):,}")
        except ValueError as e:
            print(f"  Sorry, {e}.")
        item = input("Item (or done): ").strip().lower()
    print("Khuda hafiz!")
```
- The tests use their **own** small dictionary, not the file, so they always give the same result.
- `mouse,6OO` (letters O) and `earbuds` (no comma) are both a `ValueError`, from `int` and from the unpacking. So `mouse` isn't loaded, and looking it up later says `Sorry, we don't sell 'mouse'.` That's correct: the price list has a mistake, and the warning told Uncle where.
- Using `os.path.exists` or `try`/`except FileNotFoundError` for the missing file are both fine.

**Marking (6):**

| Mark | For |
|---|---|
| 1 | Two comment lines at the top; the program runs |
| 1 | `load_prices` returns a dictionary of **whole numbers** and skips empty lines |
| 1 | Bad lines are skipped **without crashing** and returned like `line 3: mouse,6OO` |
| 1 | `price_of` returns the price, or **raises** `ValueError` with the right message |
| 1 | At least 3 `assert` tests for `price_of`, including one that checks the raise |
| 1 | The main program: `No price list found.`, the warnings, `Loaded 2 prices.`, the lookups until `done`, exactly as in the test |
