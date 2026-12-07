# Programming Week 8: Answers

> **Stop!** For the revision days, answer from memory first. For the practice midterm and the midterm, open this only after the timer has stopped. Mark strictly, but fairly: a program that is written differently but gives the right output for **every** test, and follows the question, gets full marks.

---

## Day 1: Quick-fire answers (Weeks 1–4)

### Week 1

1. `Sheep: 45` (a space is added between the items). `ababab`.
2. `14` (`3 * 4` first) and `5.0` (`/` always gives a float).
3. (a) `SyntaxError` (the closing `"` is missing). (b) `NameError` (Python doesn't know `prnt`).
4. A program that runs with no red text but gives the **wrong answer**. You find it by working out the right answer by hand and comparing (and with the debugger).
5. It starts a new line, inside the string.

### Week 2

1. **16** (5 → 8 → 16).
2. `sheep_count` and `Sheep` are allowed. `2sheep` starts with a digit; `sheep count` has a space.
3. `int`, `float`, `str`, `bool`.
4. Always a **`str`**. `age + 1` is `"19" + 1`: a `TypeError`. Fix: `age = int(input("Age: "))`.
5. (a) `ValueError` (b) `TypeError`.
6. `Total: Rs 750`.
7. `3` (`int` cuts off the decimals, it doesn't round) and `2.57`.

### Week 3

1. `3`, `2`, `32`.
2. `100 // 60` = **1** hour, `100 % 60` = **40** minutes.
3. **50**: `4 ** 2` = 16 first, then `3 * 16` = 48, then `2 + 48` = 50.
4. **6** (`10 // 3` = 3, then `3 * 2` = 6).
5. `1,234,567.89` and `07`.
6. Decision: a **diamond**. Input and output: a **parallelogram**.
7. To check a plan or program **by hand**, before running it: one column for each variable, one row for each step, plus the output.

### Week 4

1. `=` **sets** a variable (assignment). `==` **asks** if two values are equal (comparison).
2. `B`. 65 is not ≥ 80; it **is** ≥ 65, so Python takes that road and skips the rest.
3. Because every 85 is also ≥ 65 and ≥ 50. If `>= 50` came first, an 85 would take that road and get a C (Sir Rahim's bug). The **strictest** condition goes first.
4. `False`, `True`, `False`.
5. `if day == "Fri" or day == "Sun":` (each side of `or` must be a full comparison).
6. `x < 0 or x > 100`.
7. `True`.

### Practical warm-up: tea-change.py

```python
# tea-change.py: Ustad Gul's bill and change
# Written by Zarak, Week 8 revision

TEA = 60

cups = int(input("How many cups? "))
money = int(input("Money given (Rs): "))
bill = cups * TEA

if money < bill:
    print(f"Not enough. Short by Rs {bill - money}.")
else:
    change = money - bill
    print(f"Bill: Rs {bill}. Change: Rs {change}.")
    hundreds = change // 100
    change = change % 100
    fifties = change // 50
    change = change % 50
    tens = change // 10
    print(f"Notes: {hundreds} x 100, {fifties} x 50, {tens} x 10")
```

---

## Day 2: Quick-fire answers (Weeks 5–7)

### Week 5

1. **Start** (before the loop), **condition**, **update** (inside). Without the update, the condition never changes: an **infinite loop** (stop it with the Stop button or Ctrl + F2).
2. `1 3 9` (next would be 27, which is not < 20).
3. A special value that means "stop" and isn't real data (like `0`, `-1` or `"done"`). One `input` **before** the loop, and one at the **end** of the loop body.
4. If no values were entered, `count` is 0, and dividing by 0 crashes the program (`ZeroDivisionError`).
5. ```python
   mark = int(input("Mark: "))
   while mark < 0 or mark > 100:
       print("Please type a mark from 0 to 100.")
       mark = int(input("Mark: "))
   ```
6. Inside the loop, `total` would be set back to 0 every round, so it would forget everything except the last value.

### Week 6

1. `0 1 2 3`; `2 5 8`; `5 3 1`.
2. **15** (3 × 5).
3. `break` leaves the loop completely. `continue` skips the rest of this round and goes on to the next round.
4. `Bnr` (the vowels `u` and `e` are skipped).
5. Yes, `randint(1, 6)` can give 6 (both ends included). No, `range(1, 6)` stops **before** 6.
6. **`while`**: you don't know how many numbers will come; you repeat **until** `done`.
7. **F7**.

### Week 7

1. **Defining** (`def`) gives a name to the steps but runs nothing. **Calling** (`name()`) runs them.
2. `name` is the **parameter**. `"Laila"` is the **argument**.
3. **`None`**.
4. `6 12` (`b` uses its default 2 in the first call, and 4 in the second).
5. **No.** `total` is **local** to the function: it only exists inside it, while it runs. The main program only gets what the function **returns**.
6. `import toolbox` then `toolbox.is_prime(7)`; or `from toolbox import is_prime` then `is_prime(7)`. (`toolbox.py` must be in the same folder.)

### Code card: a model

```python
# 1. Input and f-string
price = float(input("Price: "))
qty = int(input("Quantity: "))
print(f"Total: Rs {price * qty:.2f}")

# 2. if / elif / else
if marks >= 80:
    print("A")
elif marks >= 65:
    print("B")
elif marks >= 50:
    print("C")
else:
    print("F")

# 3. Validation loop
mark = int(input("Mark: "))
while mark < 0 or mark > 100:
    print("Please type a mark from 0 to 100.")
    mark = int(input("Mark: "))

# 4. Sentinel loop with a priming read
total = 0
count = 0
n = int(input("Number (0 to stop): "))
while n != 0:
    total += n
    count += 1
    n = int(input("Number (0 to stop): "))
print(total, count)

# 5. for with range and an accumulator
total = 0
for i in range(1, 101):
    total += i
print(total)

# 6. Loop over a string
vowels = 0
for letter in word.lower():
    if letter in "aeiou":
        vowels += 1

# 7. Nested loops
for row in range(4):
    for col in range(6):
        print("*", end="")
    print()

# 8. Function with return
def is_even(n):
    return n % 2 == 0

if is_even(14):
    print("Even")
```

### Practical warm-up: milk.py

```python
# milk.py: a week of milk from Baba's goats
# Written by Zarak, Week 8 revision


def ask_litres(day):
    """Ask for one day's milk until it's from 0 to 50 litres. Return it."""
    litres = float(input(f"Day {day} litres: "))
    while litres < 0 or litres > 50:
        print("Please type a number from 0 to 50.")
        litres = float(input(f"Day {day} litres: "))
    return litres


# ----- Main program -----
total = 0
best_day = 1
best_litres = -1

for day in range(1, 8):
    litres = ask_litres(day)
    total += litres
    if litres > best_litres:
        best_litres = litres
        best_day = day

print(f"Total: {total} litres")
print(f"Average: {total / 7:.1f} litres a day")
print(f"Best day: day {best_day}, {best_litres} litres")
```
(`best_litres` starts at −1, so even a day with 0 litres would beat it. Starting at the first day's value is also correct.)

---

## Day 3: Practice midterm, answers and marking

### Section A (1 each)

1. **(c)** 2. **(c)** 3. **(b)** 4. **(c)** 5. **(b)** 6. **(b)** (i = 0, 2, 4, 6, 8) 7. **(a)** 8. **(b)** 9. **(c)** 10. **(c)**

### Section B (3 each)

**11.** Output: **`3`**. (Trace table 2, answer 1.)

| i | even? | total after |
|---|---|---|
| 1 | no | −1 |
| 2 | yes | 1 |
| 3 | no | 0 |
| 4 | yes | 4 |
| 5 | no | 3 |

**12.** (1 for each error found **and** fixed.)
```python
age = int(input("Age: "))
if age >= 18:
    print("Adult")
else:
    print("Child")
```
1. `input` gives a `str`; comparing `"19" >= 18` is a `TypeError`. Add `int(...)`.
2. Missing `:` after the `if` line.
3. `print("Child")` must be **indented** under `else:` (`IndentationError`).

**13.** (1 per correct row.)
```
0
0 2
0 3 6
```
`range(r)` starts at **0**, so every row starts with `r × 0 = 0`.

**14.** (Range 2, output 1.)
```python
for n in range(15, 0, -5):
    print(n)
```
Output: `15`, `10`, `5`. (Any stop from 0 to 4 gives the same numbers; full marks.)

**15.** Output: **`5`** (1). `mystery("banana")` = 3, `mystery("Zarak")` = 2 (the capital `Z` is not an `a`, but both small `a`s count) (1). `mystery` **returns how many times the letter `a` appears** in a word (1).

### Section C (5 each)

**16.** (a) (3 marks: input/output 1, the `IF` with the right condition 1, the discount worked out correctly 1)
```
START
    INPUT bill
    IF bill > 2000 THEN
        SET bill TO bill - bill × 10 / 100
    END IF
    OUTPUT bill
END
```
(b) (1 per row)

| bill (input) | bill > 2000? | bill (output) |
|---|---|---|
| 2500 | Yes | 2250 |
| 1500 | No | 1500 |

**17.** (5 marks: `def` line with 2 parameters 1, counter starts at 0 before the loop 1, the right `range` (1 to `n` included) 1, the `%` check 1, `return` + the call 1)
```python
def count_multiples(n, d):
    count = 0
    for i in range(1, n + 1):
        if i % d == 0:
            count += 1
    return count

print(count_multiples(100, 7))
```
It prints **14** (7, 14, ..., 98). (`return n // d` is a clever one-line answer, and also correct.)

### Section D (15)

**18. stars-and-numbers.py**
```python
# stars-and-numbers.py: a triangle of stars, each row ending with its number
# Written by Zarak, practice midterm

n = int(input("Size (1-9): "))
while n < 1 or n > 9:
    print("Please type a number from 1 to 9.")
    n = int(input("Size (1-9): "))

stars = 0
for r in range(1, n + 1):
    print("*" * r + str(r))
    stars += r

print(f"Stars printed: {stars}")
```
Marking: comments 1; validation loop that asks **again** (try 0 and 10) 2; triangle exactly right (no space between stars and number) 2; total 1. (A nested loop for the stars is also fine.)

**19. exam-marks.py**
```python
# exam-marks.py: grades, average, highest and A grades for a class
# Written by Zarak, practice midterm


def ask_number(prompt, low, high):
    """Ask until the user types a whole number from low to high. Return it."""
    number = int(input(prompt))
    while number < low or number > high:
        print(f"Please type a number from {low} to {high}.")
        number = int(input(prompt))
    return number


def grade(marks):
    """Return the letter grade for these marks."""
    if marks >= 80:
        return "A"
    elif marks >= 65:
        return "B"
    elif marks >= 50:
        return "C"
    else:
        return "F"


# ----- Main program -----
students = ask_number("How many students (1-40)? ", 1, 40)

total = 0
highest = 0
a_grades = 0

for s in range(1, students + 1):
    marks = ask_number(f"Marks for student {s}: ", 0, 100)
    g = grade(marks)
    print(f"  Grade: {g}")
    total += marks
    if marks > highest:
        highest = marks
    if g == "A":
        a_grades += 1

print(f"Average: {total / students:.1f}")
print(f"Highest: {highest}")
print(f"A grades: {a_grades}")
```

| Mark | For |
|---|---|
| 1 | Comments; functions at the top, main program at the bottom |
| 1 | `ask_number` validates with a loop and **returns** |
| 2 | `grade` **returns** the right letter, strictest first; boundaries right (80 → A, 79 → B, 50 → C, 49 → F) |
| 2 | Asks the number of students (validated), then each student's marks (validated) and prints each grade |
| 1 | Average correct, 1 decimal place (74.0 for the test) |
| 1 | Highest correct (90). `highest = 100` at the start loses this mark |
| 1 | A grades counted correctly (2) |

---

## Day 4: Midterm, answers and marking

### Section A (1 each)

1. **(b)** 2. **(b)** 3. **(b)** 4. **(d)** 5. **(b)** 6. **(b)** (small `b` is not capital `B`) 7. **(c)** 8. **(b)** (2, 3, 4, 5, 6, 7) 9. **(b)** 10. **(b)**

### Section B (3 each)

**11.** Output: **`5`**. (Trace table 2, answer 1.)

| Round | n at start | even? | n after | steps |
|---|---|---|---|---|
| 1 | 5 | no | 16 | 1 |
| 2 | 16 | yes | 8 | 2 |
| 3 | 8 | yes | 4 | 3 |
| 4 | 4 | yes | 2 | 4 |
| 5 | 2 | yes | 1 | 5 |
| — | 1 | (loop ends: n is 1) | | |

**12.** (1 for each error found **and** fixed.)
```python
def area(w, h):
    return w * h

total = area(3, 4) + 2
print(total)
```
1. `area` is called **before** it's defined: `NameError`. Move the `def` to the top.
2. Missing `:` at the end of the `def` line: `SyntaxError`.
3. `area` **prints** instead of **returning**, so it gives back `None`, and `None + 2` is a `TypeError`. Use `return`.

It now prints **14**.

**13.** `1 2 4 5` (3 marks; 1 off for each wrong or missing number. 3 and 6 are skipped by `continue`; at 7, `break`.)

**14.** (Loop 2, output 1.)
```python
n = 3
while n < 20:
    print(n)
    n += 4
```
Output: `3`, `7`, `11`, `15`, `19`. (`while n <= 19:` is also fully correct. `while n <= 20:` gives the same output here, but doesn't mean the same as `range(3, 20, 4)`: 1 mark off.)

**15.** Output: **`5 10`** (1). The `x` inside `double` is a **local** variable (the parameter): a separate box that only exists inside the function (1). Doubling it changes only that local box; the `x` in the main program stays 5, and only the returned value, 10, comes out into `y` (1).

### Section C (5 each)

**16.** (a) (3 marks: right shapes 1, the two decisions 1, correct order and arrows 1)
```
        ( START )
            |
     / INPUT a, b, c /
            |
   [ SET largest TO a ]
            |
     < b > largest? > --Yes--> [ SET largest TO b ]
            | No                       |
            |<-------------------------+
            |
     < c > largest? > --Yes--> [ SET largest TO c ]
            | No                       |
            |<-------------------------+
            |
     / OUTPUT largest /
            |
         ( END )
```
`( )` oval, `/ /` parallelogram, `[ ]` rectangle, `< >` diamond. (Other correct designs, like comparing `a` with `b` and `c` directly, get full marks if the shapes are right and every case gives the largest.)

(b) (2 marks)

| Step | a | b | c | largest | Output |
|---|---|---|---|---|---|
| input | 4 | 9 | 2 | | |
| set | | | | 4 | |
| b > 4? Yes | | | | 9 | |
| c > 9? No | | | | 9 | |
| output | | | | | 9 |

**17.** (5 marks: `def` and `total = 0` 1, `while n > 0` 1, `% 10` added 1, `// 10` update 1, `return` + the call 1)
```python
def digit_sum(n):
    total = 0
    while n > 0:
        total += n % 10
        n = n // 10
    return total

print(digit_sum(7))
```
It prints **7**. (`digit_sum(2026)` → 6 + 2 + 0 + 2 = 10.)

### Section D (15)

**18. number-steps.py**
```python
# number-steps.py: an upside-down number triangle
# Written by Zarak, midterm

h = int(input("Height (1-9): "))
while h < 1 or h > 9:
    print("Please type a number from 1 to 9.")
    h = int(input("Height (1-9): "))

count = 0
for r in range(h, 0, -1):
    for n in range(1, r + 1):
        print(n, end=" ")
        count += 1
    print()

print(f"Numbers printed: {count}")
```
Marking: comments 1; validation loop (try 0 and 12) 2; triangle with **nested** `for` loops, upside down, right numbers 2 (1 only if not nested); count right (10 for height 4) 1. (Counting rows from 1 and printing `range(1, h - r + 2)` is also fine, if the output is right.)

**19. shop-day.py**
```python
# shop-day.py: a shop bill with a discount for big quantities
# Written by Zarak, midterm

DISCOUNT_QTY = 10


def ask_number(prompt, low, high):
    """Ask until the user types a whole number from low to high. Return it."""
    number = int(input(prompt))
    while number < low or number > high:
        print(f"Please type a number from {low} to {high}.")
        number = int(input(prompt))
    return number


def line_total(price, qty):
    """Return price x qty, with 10% off when qty is DISCOUNT_QTY or more."""
    total = price * qty
    if qty >= DISCOUNT_QTY:
        total = total * 0.9
    return total


# ----- Main program -----
bill = 0
items = 0

price = ask_number("Price (0 to finish): ", 0, 10000)
while price != 0:
    qty = ask_number("Quantity: ", 1, 100)
    t = line_total(price, qty)
    print(f"  Line total: Rs {t:.2f}")
    bill += t
    items += 1
    price = ask_number("Price (0 to finish): ", 0, 10000)

if items == 0:
    print("No items.")
else:
    print(f"Items: {items}")
    print(f"Total: Rs {bill:.2f}")
    if bill > 5000:
        print("Big sale!")
```

Extra tests: `0` first → `No items.` (no crash). 600 × 10, then 0 → `Line total: Rs 5400.00`, `Items: 1`, `Total: Rs 5400.00`, `Big sale!` (10 is exactly `DISCOUNT_QTY`, so the discount applies). A quantity of 0 or 101 → asked again.

| Mark | For |
|---|---|
| 1 | Comments; `DISCOUNT_QTY = 10`; functions at the top, main program at the bottom |
| 1 | `ask_number` validates and **returns** |
| 2 | `line_total` **returns** the right amount; discount at 10 **or more** (`>=`), not only more than 10 |
| 3 | Sentinel loop with a priming read (1); quantity validated (1); line total printed to 2 decimals and added up (1) |
| 2 | `No items.` when 0 is first (1); items, total to 2 decimals, and `Big sale!` only above 5,000 (1) |

### Converting to course marks

Midterm score ÷ 50 × 20. Example: 43 / 50 → 43 ÷ 50 × 20 = **17.2 / 20**.
