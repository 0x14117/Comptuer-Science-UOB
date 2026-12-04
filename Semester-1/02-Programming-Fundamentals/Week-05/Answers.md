# Programming Week 5: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Loops can be written in many correct ways. If your program gives the right answer for every test (including the edges), it's correct.

---

## Revision questions

### Day 1: `while` loops

1. **Start** (give the loop variable its first value, before the loop), **condition** (decides if the loop runs again), **update** (changes the variable inside the loop). Without the update, the condition never changes: an **infinite loop**.
2. `if` checks its condition **once** and runs the block at most once. `while` checks again after every run of the block, and keeps repeating as long as the condition is true.
3. `10 7 4 1`. After the loop, `n` is **−2**.
4. A counter counts **how many times** (adds 1). An accumulator collects a **total** (adds a value). Both start at 0 **before** the loop.
5. Because `total` is set back to 0 every iteration, so it forgets everything before; at the end it only holds the last value.
6. Click the red **Stop** button (or press Ctrl + F2).
7. `n` goes 0, 3, 6, 9, 12, 15... It jumps **over** 10, so `n != 10` is always true. Use `while n < 10:` instead.

**Homework 1 (evens.py):**
```python
n = 2
while n <= 50:
    print(n, end=" ")
    n += 2
```

**Homework 2 (sum-to-n.py):**
```python
n = int(input("n: "))
total = 0
i = 1
while i <= n:
    total += i
    i += 1
print(f"Sum: {total}")
```

**Homework 3 (savings.py):**
```python
saving = 500
total = 0
months = 0
while total < 10000:
    total += saving
    months += 1
    saving += 100
print(f"After {months} months: Rs {total:,}")
```
Answer: **11 months, Rs 11,000**. (500 + 600 + ... + 1,500.)

### Day 2: Loops with input

1. A special value that means "stop" and isn't real data. 0 is good for prices (nothing costs 0), but bad for temperatures, because 0 °C is a real, common temperature in Buner's winter. For temperatures, use a word like `"done"`.
2. One before the loop (so the condition has a first value to check), and one at the **end** of the loop body (so the next value is checked by the condition **before** it's used).
3. The value is used **before** it's checked. So the sentinel (0) would be added and counted as real data (see Exercise 23).
4. If no values were entered, `count` is 0, and dividing by 0 crashes with `ZeroDivisionError`.
5. ```python
   age = int(input("Age: "))
   while age < 1 or age > 120:
       print("Please enter an age from 1 to 120.")
       age = int(input("Age: "))
   ```
6. A `bool` variable that remembers whether something has happened. Example: `logged_in = False`, set to `True` when the password is right.
7. The password is right (`logged_in` becomes `True`), or the tries run out (`tries` reaches 3).

**Homework 1 (temps.py):** `highest` should start with the **first** temperature entered, not 0 (if every temperature is below zero, a start of 0 would wrongly be the highest).
```python
entry = input("Temperature (or 'done'): ")
if entry == "done":
    print("No temperatures entered.")
else:
    t = float(entry)
    count = 1
    total = t
    highest = t
    entry = input("Temperature (or 'done'): ")
    while entry != "done":
        t = float(entry)
        count += 1
        total += t
        if t > highest:
            highest = t
        entry = input("Temperature (or 'done'): ")
    print(f"Count: {count}")
    print(f"Average: {total / count:.1f}")
    print(f"Highest: {highest}")
```

---

## Lab 5: expected answers

| Test | Came home | Result |
|---|---|---|
| 1 (5; Enter ×4) | 4 | `1 missing. Go and find them, Baba.` |
| 2 (5; Enter ×5) | 5 | `That's all of them!` after the 5th, then `All home! Baba can rest.` |
| 3 (5; Enter ×3, u, Enter, hello) | 3 | `Undo. 2 home`, `3 home`, `Press Enter, u or x.`, then `2 missing.` |
| 4 (3; Enter ×4) | 4 | `That's all of them!` after the 3rd; then `1 more came home than went out!` |
| 5 (3; u) | 0 | `Undo. 0 home`; then `3 missing.` |
| 6 (0, 600, 5) | | `Please type a number from 1 to 500.` twice, then accepts 5 |

**Challenge 1 (progress):** inside the Enter road: `print(f"  {came_home} home, {went_out - came_home} still out")`.

---

## Day 4: Practice answers

### Section A: Trace it

1. `1 3 5 7 9`
2. `64` (1 → 2 → 4 → 8 → 16 → 32 → 64; 64 is not < 50, so the loop stops)
3. `15`
4. `-2` (10 → 6 → 2 → −2)
5. `6` (100 → 50 → 25 → 12 → 6 → 3 → 1)
6. It prints `0` forever: an infinite loop. The **update** is missing. Fix: add `i += 1` inside the loop (indented).

### Section B: Counting loops

**7.**
```python
n = 1
while n <= 20:
    print(n, end=" ")
    n += 1
```

**8.**
```python
n = 10
while n >= 1:
    print(n)
    n -= 1
print("Lift off!")
```

**9.**
```python
n = 3
while n <= 30:
    print(n)
    n += 3
```

**10.**
```python
number = int(input("Times table of: "))
i = 1
while i <= 10:
    print(f"{number} x {i} = {number * i}")
    i += 1
```

**11.**
```python
total = 0
n = 1
while n <= 99:
    total += n
    n += 2
print(f"Sum of odd numbers 1 to 99: {total}")
```
Answer: **2500**. (Interesting: the sum of the first k odd numbers is always k × k. There are 50 odd numbers here, and 50 × 50 = 2500.)

**12.**
```python
n = int(input("n: "))
result = 1
i = 1
while i <= n:
    result *= i
    i += 1
print(f"{n}! = {result}")
```
Start at **1**, not 0: anything multiplied by 0 is 0. Tests: 120, 3628800, 1. (And 0! is also 1, which this program gives too, because the loop doesn't run.)

### Section C: Loops that don't know how many times

**13.**
```python
number = int(input("A whole number: "))
digits = 1
while number >= 10:
    number //= 10
    digits += 1
print(f"Digits: {digits}")
```
Tests: 12345 → 5, 7 → 1, and 0 → 1 (correct: 0 has one digit). (If you started at 0 and looped `while number > 0`, then 0 would give 0 digits. That's a classic edge-case bug.)

**14.**
```python
number = int(input("A whole number: "))
reversed_number = 0
while number > 0:
    digit = number % 10
    reversed_number = reversed_number * 10 + digit
    number //= 10
print(f"Reversed: {reversed_number}")
```
1234 → **4321**. 1200 → **21**, because "0021" as a number is just 21: numbers don't keep zeros at the front.

**15.**
```python
n = int(input("A whole number above 0: "))
bits = ""
while n > 0:
    bits = str(n % 2) + bits
    n //= 2
print(f"Binary: {bits}")
```
13 → **1101**; 45 → **101101**; 1 → **1**. Putting each new remainder at the **front** of the string is the same as "reading the remainders from the bottom up".

**16.**
```python
square = 1
grains = 1
while grains < 1000000:
    square += 1
    grains *= 2
print(f"Square {square}: {grains:,} grains")
```
`Square 21: 1,048,576 grains`

**17.**
```python
people = 2000
years = 0
while people < 3000:
    people += people * 3 // 100
    years += 1
print(f"After {years} years: {people} people")
```
`After 14 years: 3016 people`

### Section D: Loops with input

**18.**
```python
total = 0
count = 0
n = int(input("Number (0 to stop): "))
while n != 0:
    total += n
    count += 1
    n = int(input("Number (0 to stop): "))
print(f"Numbers: {count}, total: {total}")
```

**19.**
```python
n = int(input("A number from 1 to 10: "))
while n < 1 or n > 10:
    print("That's not from 1 to 10.")
    n = int(input("A number from 1 to 10: "))
print(f"Thank you: {n}")
```

**20.**
```python
SECRET = 37
guesses = 0
guess = int(input("Your guess: "))
guesses += 1
while guess != SECRET:
    if guess > SECRET:
        print("Too high")
    else:
        print("Too low")
    guess = int(input("Your guess: "))
    guesses += 1
print(f"Correct! You took {guesses} guesses.")
```
(Next week, you'll learn `random`, so the secret is different every time. Laila will be happy.)

**21.**
```python
PIN = "1234"
tries = 0
ok = False
while tries < 3 and not ok:
    guess = input("PIN: ")
    tries += 1
    if guess == PIN:
        ok = True
    else:
        print("Wrong PIN.")
if ok:
    print("Welcome")
else:
    print("Card blocked")
```

**22.**
```python
entry = input("Number (or 'done'): ")
if entry == "done":
    print("No numbers entered.")
else:
    smallest = float(entry)
    entry = input("Number (or 'done'): ")
    while entry != "done":
        number = float(entry)
        if number < smallest:
            smallest = number
        entry = input("Number (or 'done'): ")
    print(f"Smallest: {smallest}")
```
With 5, −3, 8, −1 → `Smallest: -3.0`. If `smallest` started at 0, the answer for 5, 8, 9 would wrongly be 0.

### Section E: Find and fix

**23.** With 10, 20, 0 it prints **10.0**, not 15.0. The loop reads a number and **immediately** adds and counts it, **then** checks the condition. So the sentinel 0 is counted: total 30, count 3, average 10.0. Fix with a priming read:
```python
count = 0
total = 0
n = int(input("Number (0 to stop): "))
while n != 0:
    total += n
    count += 1
    n = int(input("Number (0 to stop): "))
if count > 0:
    print(total / count)
```
Now: total 30, count 2 → **15.0**.

### Section F: Challenges

**24.**
```python
n = int(input("A whole number above 0: "))
steps = 0
print(n, end=" ")
while n != 1:
    if n % 2 == 0:
        n //= 2
    else:
        n = 3 * n + 1
    steps += 1
    print(n, end=" ")
print()
print(f"Steps: {steps}")
```
6 → `6 3 10 5 16 8 4 2 1`, **8 steps**. 27 → **111 steps** (it climbs as high as 9,232 before coming down!).

**25.**
```python
n = int(input("A whole number: "))
if n < 2:
    print(f"{n} is not prime.")
else:
    is_prime = True
    d = 2
    while d * d <= n and is_prime:
        if n % d == 0:
            is_prime = False
        else:
            d += 1
    if is_prime:
        print(f"{n} is prime.")
    else:
        print(f"{n} is not prime ({d} x {n // d}).")
```
97 → prime. 91 → not prime (7 × 13). 2 → prime (the loop doesn't run, because 2 × 2 > 2). 1 → not prime.
**Why `d * d <= n`?** If n = a × b and both a and b were bigger than √n, then a × b would be bigger than n. So at least one of them is at most √n. If we haven't found a divisor by then, there isn't one. For 97, we only try 2 to 9, instead of 2 to 96.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(b)** 2. **(b)** 3. **(c)** 4. **(a)** 5. **(b)** 6. **(c)** 7. **(b)** 8. **(c)**

### Part B

**9.** (2 marks: table 1, both final values 1)

| Iteration | i (at check) | `i <= 8`? | total after | i after |
|---|---|---|---|---|
| 1 | 2 | True | 2 | 5 |
| 2 | 5 | True | 7 | 8 |
| 3 | 8 | True | 15 | 11 |
| — | 11 | False | | |

`total` = **15**, `i` = **11**.

**10.** (2 marks) It prints `1` forever, an infinite loop (1 mark), because `count` never changes, so `count <= 5` is always true. Fix: add `count += 1` inside the loop (1 mark).

**11.** (3 marks: start/condition 1, update 1, one line with `end=" "` 1)
```python
n = 20
while n >= 2:
    print(n, end=" ")
    n -= 2
```

**12.** (3 marks) The first `input` is **before** the loop, so the condition has a value to check (1). The second `input` is at the **end** of the loop body, so each new value is checked by the condition before it's used (1). If the program reads at the start of the loop and adds the value straight away, the **sentinel** is added and counted as if it were real data, giving a wrong total or average (1).

### Part C (6 marks)

```python
# class-marks.py: average and highest mark
# Written by Zarak, Week 5

count = 0
total = 0
highest = 0

marks = int(input("Marks (-1 to finish): "))
while marks != -1:
    if marks < 0 or marks > 100:
        print("Impossible marks, ignored.")
    else:
        total += marks
        count += 1
        if marks > highest:
            highest = marks
    marks = int(input("Marks (-1 to finish): "))

if count == 0:
    print("No marks entered.")
else:
    print(f"Students: {count}")
    print(f"Average: {total / count:.1f}")
    print(f"Highest: {highest}")
```

(Starting `highest` at 0 is safe here, because valid marks are never below 0.)

| Mark | For |
|---|---|
| 1 | Comments; sentinel loop with a priming read, stopping on −1 |
| 1 | Impossible marks ignored with the message, and not counted |
| 1 | Count and total correct |
| 1 | Highest found with "biggest so far" |
| 1 | Average to 1 decimal (71.7 for the test) |
| 1 | `No marks entered.` when −1 is first; no crash |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
