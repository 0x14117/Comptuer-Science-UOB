# Programming Week 6: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Loops can be written in many correct ways. If your program gives the right answer for every test, it's correct.

---

## Revision questions

### Day 1: `for` loops and `range`

1. `range(6)` → 0 1 2 3 4 5. `range(2, 7)` → 2 3 4 5 6. `range(1, 10, 3)` → 1 4 7. `range(5, 0, -1)` → 5 4 3 2 1.
2. **10** times. First `i` is **0**, last is **9**.
3. ```python
   for i in range(5, 51, 5):
       print(i)
   ```
4. `I.m.r.a.n.` (a dot after **every** letter, even the last).
5. `True` (there's an `r` in "Zarak"). `False` (Python cares about capitals: "zarak" has a small `z`, not a big `Z`).
6. `for` when you know **how many times**, or you go through **each item** (each letter, each number in a range). Example: print the 7 times table. `while` when you repeat **until something happens** and you don't know when. Example: ask for a password until it's right.
7. `range(1, 6)` **stops before** 6 (top number 5). `random.randint(1, 6)` **includes** 6. Two different rules, so always check.

**Homework 1 (squares.py):**
```python
for n in range(1, 11):
    print(f"{n} squared is {n * n}")
```

**Homework 2 (letters.py):**
```python
word = input("A word: ")
position = 0
for letter in word:
    position += 1
    print(f"{position}: {letter}")
```

**Homework 3 (dice-100.py):**
```python
import random

sixes = 0
for roll in range(100):
    if random.randint(1, 6) == 6:
        sixes += 1
print(f"Sixes: {sixes}")
```
A six comes up about 1 time in 6, so expect **about 17** (100 ÷ 6 = 16.7). Each run is different: 12, 19, 15... all normal.

### Day 2: Nested loops, `break`, `continue`, the debugger

1. **24** stars (4 × 6), on **4** lines.
2. The **inner** loop. It runs completely, from start to finish, for each round of the outer loop.
3. `break` leaves the loop **now**. `continue` skips the rest of this round and goes to the **next** round.
4. **No.** `break` only leaves the **innermost** loop it's in. The outer loop carries on with its next round.
5. ```
   1
   3
   ```
   1 is printed. 2 is even: `continue`. 3 is printed. 4 is even: `continue`. At 5, `break`, so 5, 6 and 7 never happen.
6. `while True` is always true, so the loop can only stop with a `break`. Without one, it's an infinite loop.
7. **Ctrl + F5** starts the debugger. **F6** steps over (runs the highlighted line and pauses at the next).

**Homework 1 (square.py):**
```python
size = int(input("Size: "))
for row in range(size):
    for col in range(size):
        print("#", end="")
    print()
```
(`print("#" * size)` inside one loop is also correct.)

**Homework 2 (countdown-triangle.py):**
```python
for start in range(1, 6):
    for n in range(5, start - 1, -1):
        print(n, end="")
    print()
```
Row 1 prints 5 down to 1; row 2 prints 5 down to 2; and so on. Each row stops one number earlier.

**Homework 3 (menu.py):**
```python
while True:
    print("1. Add  2. Subtract  3. Quit")
    choice = input("Choice: ")
    if choice == "3":
        print("Goodbye!")
        break
    if choice == "1" or choice == "2":
        a = float(input("First number: "))
        b = float(input("Second number: "))
        if choice == "1":
            print(f"Answer: {a + b}")
        else:
            print(f"Answer: {a - b}")
    else:
        print("Please choose 1, 2 or 3.")
```

---

## Lab 6: expected answers

| Program | Test | Expected |
|---|---|---|
| times-table.py | `SIZE = 10` | Row 8, column 7: **56**. Row 10, column 10: **100**. Line is 40 dashes after `-----+` |
| times-table.py | `SIZE = 12` | 12 × 12 table; last number **144**; line grows to 48 dashes |
| patterns.py | `size = 5` | A: 5, 4, 3, 2, 1 stars. B: right-aligned, 1 to 5. C: 1, 3, 5, 7, 9 stars. D: hollow 5 × 5 |
| patterns.py | `size = 9` | All four grow; pyramid's bottom row has **17** stars |
| pens.py | 45 and 6 | Pens 1 to 7 with `oooooo`, then `Pen 8: ooo` |
| pens.py | 42 and 6 | Pens 1 to 7, **no** Pen 8 |
| pens.py | 5 and 6 | Only `Pen 1: ooooo` |
| practice-game.py | `q` at Q4 after 3 right | `You got 3 out of 3.` No crash |

**Extension 1 (diamond):**
```python
size = 5
for row in range(1, size + 1):
    print(" " * (size - row) + "*" * (2 * row - 1))
for row in range(size - 1, 0, -1):
    print(" " * (size - row) + "*" * (2 * row - 1))
```
The second loop counts **down** from `size - 1`, so the middle row isn't printed twice.

**Extension 2 (number triangle):**
```python
for row in range(1, 6):
    for col in range(1, row + 1):
        print(col, end="")
    print()
```

**Extension 3 (chessboard):**
```python
for row in range(8):
    for col in range(8):
        if (row + col) % 2 == 0:
            print("#", end="")
        else:
            print(".", end="")
    print()
```

---

## Day 4: Practice answers

### Section A: Predict

1. `0 1 2`
2. `2 5 8 11`
3. `30` (1 + 4 + 9 + 16)
4. **6** lines: `0 0`, `0 1`, `1 0`, `1 1`, `2 0`, `2 1`
5. `0 1 2 3` (the `break` comes **before** the print, so 4 is never printed)
6. `bnn`

### Section B: `for` basics

**7.**
```python
for n in range(10, 101, 10):
    print(n)
```
101, not 100, because `range` stops **before** the stop number.

**8.**
```python
total = 0
for n in range(5, 101, 5):
    total += n
print(total)
```
**1050.**

**9.**
```python
n = int(input("n: "))
result = 1
for i in range(1, n + 1):
    result *= i
print(f"{n}! = {result}")
```
5 → **120**. (`result` starts at **1**, not 0: anything times 0 is 0.)

**10.**
```python
word = input("A word: ")
backwards = ""
for letter in word:
    backwards = letter + backwards
print(backwards)
```
`Buner` → `renuB`.

**11.**
```python
sentence = input("A sentence: ").lower()
letter = input("A letter: ").lower()
count = 0
for ch in sentence:
    if ch == letter:
        count += 1
print(f"'{letter}' appears {count} times.")
```
`Baba has a bag of stones`, `a` → **5**.

### Section C: Nested loops and patterns

**12.**
```python
width = int(input("Width: "))
height = int(input("Height: "))
for row in range(height):
    for col in range(width):
        print("*", end="")
    print()
```

**13.**
```python
for r in range(1, 5):
    for k in range(r):
        print(r, end="")
    print()
```

**14.**
```python
for r in range(1, 6):
    for c in range(1, 6):
        print(f"{r * c:4}", end="")
    print()
```

**15.**
```python
ways = 0
for a in range(1, 7):
    for b in range(1, 7):
        if a + b == 7:
            print(f"{a} + {b}")
            ways += 1
print(f"Ways to make 7: {ways}")
```
**6** ways: 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2, 6 + 1. (7 is the most common total with two dice. That's why it matters in so many dice games.)

**16.**
```python
for row in range(1, 7):
    if row % 2 == 1:
        print("*" * 10)
    else:
        print("-" * 10)
```

**17.**
```python
for h in range(9, 12):
    for m in range(0, 60, 15):
        print(f"{h:02d}:{m:02d}", end=" ")
print()
```
`09:00 09:15 09:30 09:45 10:00 ... 11:30 11:45`: **12** times. `range(9, 12)` gives 9, 10, 11 (not 12, so 12:00 isn't printed).

### Section D: `break` and `continue`

**18.**
```python
for n in range(1001, 2000):
    if n % 7 == 0 and n % 11 == 0:
        print(n)
        break
```
**1001** (= 7 × 11 × 13). The very first number tried!

**19.**
```python
total = 0
for n in range(1, 101):
    if n % 3 == 0:
        continue
    total += n
print(total)
```
**3367.** (Check: 1 to 100 is 5050; the multiples of 3 add up to 1683; 5050 − 1683 = 3367.)

**20.**
```python
total = 0
count = 0
while True:
    entry = input("Number (or 'done'): ")
    if entry == "done":
        break
    total += float(entry)
    count += 1
if count > 0:
    print(f"Average: {total / count}")
else:
    print("No numbers.")
```
Test: 4, 6, 11, done → `Average: 7.0`. `done` first → `No numbers.`

**21.**
```python
word = input("A word: ")
letter = input("A letter: ")
position = 0
found = False
for ch in word:
    position += 1
    if ch == letter:
        found = True
        break
if found:
    print(f"First found at position {position}")
else:
    print("Not found")
```
`Zarak`, `a` → 2. `Zarak`, `k` → 5. `Zarak`, `x` → Not found.
Why the flag? Without it, after the loop we can't tell "found at the last letter" (position 5) from "not found at all" (also position 5).

### Section E: Debug it

**22.** In the debugger, `row` goes 1, 2, 3, 4, and then the loop ends. It never becomes 5, because `range(1, 5)` stops **before** 5. Fix: `range(1, size + 1)`.

**23.** In the debugger, `total` goes back to **0** at the start of every round, so it only ever holds the last `n`. Fix: move `total = 0` **above** the loop:
```python
total = 0
for n in range(1, 6):
    total += n
print(total)
```
**15.** (The same bug as Week 5. Accumulators start **before** the loop.)

### Section F: Challenges

**24.**
```python
count = 0
for n in range(2, 101):
    is_prime = True
    for d in range(2, n):
        if d * d > n:
            break
        if n % d == 0:
            is_prime = False
            break
    if is_prime:
        print(n, end=" ")
        count += 1
print()
print(f"Primes found: {count}")
```
`2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97`: **25** primes.

**25.**
```python
for n in range(2, 1001):
    total = 0
    for d in range(1, n):
        if n % d == 0:
            total += d
    if total == n:
        print(n)
```
**6, 28, 496.** Change 1001 to 10001 and wait a while: **8128** appears too.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(b)** 2. **(b)** 3. **(b)** 4. **(b)** 5. **(a)** 6. **(c)** 7. **(c)** 8. **(b)**

### Part B

**9.** (2 marks: start and stop correct 1, step −2 1)
```python
for i in range(10, -1, -2):
    print(i)
```
Prints 10 8 6 4 2 0. The stop is **−1**, not 0, because `range` stops **before** the stop number, and we want 0 included.

**10.** (2 marks: 1 for the right shape, 1 for every character exact)
```
#..
##.
###
```

**11.** (3 marks: output 1, `continue` 1, `break` 1)
Output: `1 2 3 5 6`
- `continue`: when `n` is **4** (4 % 4 == 0), the rest of that round is skipped, so 4 is not printed.
- `break`: when `n` is **7** (7 > 6), the loop ends, so 7, 8 and 9 are never printed. (8 would also have been skipped by `continue`, but the loop has already ended.)

**12.** (3 marks: (a) 1 each for spaces and stars, (b) 1)
(a) Row `r` has **`h - r`** spaces and **`2 * r - 1`** stars.
(b)
```python
for r in range(1, h + 1):
    print(" " * (h - r) + "*" * (2 * r - 1))
```

### Part C (6 marks)

```python
# staircase.py: a number staircase and its total
# Written by Zarak, Week 6

height = int(input("Height (1-9): "))
while height < 1 or height > 9:
    print("Please type a number from 1 to 9.")
    height = int(input("Height (1-9): "))

total = 0
for r in range(1, height + 1):
    for n in range(1, r + 1):
        print(n, end=" ")
        total += n
    print()

print(f"Total of all numbers: {total}")
```

Height 4 → rows `1`, `1 2`, `1 2 3`, `1 2 3 4`, and `Total of all numbers: 20` (1 + 3 + 6 + 10).

| Mark | For |
|---|---|
| 1 | 2 comment lines at the top |
| 1 | `while` validation loop: asks again for 0, 10, −3; accepts 1 to 9 |
| 1 | Nested `for` loops with the right ranges (row `r` goes 1 to `r`) |
| 1 | Numbers separated by spaces, a new line after each row |
| 1 | Total added inside the inner loop, `total = 0` before the loops |
| 1 | Runs without errors; height 4 gives the exact test output and total 20 |

(A space at the end of each line, after the last number, is fine.)

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
