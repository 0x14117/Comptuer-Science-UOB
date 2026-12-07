# Programming Week 7: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Functions can be written in many correct ways. If your function returns the right answer for every test (including the edges), it's correct.

---

## Revision questions

### Day 1: Functions and parameters

1. Any four of: `print`, `input`, `len`, `int`, `float`, `str`, `round`, `random.randint`.
2. **Defining** (with `def`) tells Python the name and the steps, but runs nothing. **Calling** (`name()`) runs the steps, now.
3. **Nothing.** The function is defined but never called.
4. The **parameter** is the box in the `def` line: `name` in `def greet(name):`. The **argument** is the value put into it by the call: `"Laila"` in `greet("Laila")`.
5. ```
   3 then 7
   7 then 3
   ```
   The arguments fill the parameters **in order**.
6. Python reads the file from top to bottom. If it meets the call first, it has never heard of the name: `NameError`.
7. Any two: write once, use many times; fix a bug in one place; the name explains what the code does; small pieces are easier to test; you can share them.

**Homework 1 (banner.py):**
```python
def banner(text):
    print("=" * len(text))
    print(text)
    print("=" * len(text))

banner("BUNER")
banner("PROGRAMMING FUNDAMENTALS")
```

**Homework 2 (square-fn.py):**
```python
def draw_square(size, char):
    for row in range(size):
        print(char * size)

draw_square(3, "#")
draw_square(5, "*")
draw_square(2, "o")
```

**Homework 3 (three-tables.py):**
```python
def print_table(n):
    for i in range(1, 11):
        print(f"{n} x {i} = {n * i}")
    print()

print_table(7)
print_table(8)
print_table(9)
```

### Day 2: `return` and scope

1. `return` sends a value back to the place where the function was called, and ends the function. With no `return`, a function gives back **`None`**.
2. `12` (10 + 2).
3. `area_a` **prints** the area and returns `None`. `area_b` **returns** it. `area_b` is more useful: you can store the answer, add to it, compare it, or print it, as you like. With `area_a`, you can only look at it.
4. ```
   big
   small
   ```
   `done` is **never** printed: both roads reach a `return` first, and `return` ends the function at once.
5. A variable made **inside** a function. It only exists while the function runs, and only inside it. `total` was local to `add_up`, so after the function returned, it was gone.
6. ```python
   def is_odd(n):
       return n % 2 == 1
   ```
7. `oooo` (the default `char` is `"o"`).

**Homework 1 (circle.py):**
```python
def circle_area(r):
    return 3.14 * r * r

print(f"Radius 1: {circle_area(1):.2f}")
print(f"Radius 5: {circle_area(5):.2f}")
print(f"Radius 10: {circle_area(10):.2f}")
```
3.14, 78.50, 314.00. (Three calls, one function: the formula is written only once.)

**Homework 2 (max3.py):**
```python
def bigger(a, b):
    if a > b:
        return a
    return b

def biggest(a, b, c):
    return bigger(bigger(a, b), c)

print(biggest(3, 9, 5), biggest(9, 3, 5), biggest(5, 3, 9))
```
`9 9 9`. The biggest of three = the bigger of (the bigger of the first two) and the third.

**Homework 3 (vowels.py):**
```python
def count_vowels(word):
    total = 0
    for letter in word.lower():
        if letter in "aeiou":
            total += 1
    return total

for i in range(3):
    word = input("A word: ")
    print(f"{word} has {count_vowels(word)} vowels.")
```

---

## Lab 7: expected answers

| Call | Expected |
|---|---|
| `is_prime(2)`, `is_prime(1)`, `is_prime(9)`, `is_prime(97)` | True, False, False, True |
| `sum_of_divisors(12)`, `sum_of_divisors(28)` | 16, 28 |
| `is_perfect(28)`, `is_perfect(12)` | True, False |
| `draw_pen(3, 5)` | `Pen 3: ooooo` |
| `ask_number("N: ", 1, 10)` with 0, 11, 7 | two `Please type a number from 1 to 10.`, returns 7 |
| `ask_yes_no("OK?")` with `maybe`, `Y` | `Please type y or n.`, returns True |
| `numbers.py` with 100 | 25 primes; perfect numbers `6 28` |
| `pens-v3.py` with 45/6, `maybe`, `y`, 42/6, `n` | 8 pens (last `ooo`), `Please type y or n.`, 7 pens, `Goodbye, Baba!` |

**Extension 2 (next_prime):**
```python
def next_prime(n):
    """Return the first prime bigger than n."""
    candidate = n + 1
    while not is_prime(candidate):
        candidate += 1
    return candidate
```
`next_prime(13)` → 17; `next_prime(1)` → 2.

---

## Day 4: Practice answers

### Section A: Predict

1. `14` (f(4) is 7; 7 × 2)
2. `Hi Laila` then `Hi Shahzeb`
3. `7 -7`
4. `100` then `5`. The `x` inside `change` is the parameter, a **local** box of its own. Setting it to 100 doesn't touch the `x` in the main program.
5. `even`, `odd`, `even` (0, 1, 2; 0 is even)
6. `8` then `None`. `show` prints 8, but returns nothing, so `result` is `None`.

### Section B: Simple functions

**7.**
```python
def cube(n):
    return n * n * n
```
3 → 27; −2 → −8.

**8.**
```python
def c_to_f(c):
    return c * 9 / 5 + 32
```
100 → 212.0; 0 → 32.0; 37 → 98.6.

**9.**
```python
def smallest(a, b, c):
    small = a
    if b < small:
        small = b
    if c < small:
        small = c
    return small
```
(4, 9, 2) → 2; (1, 1, 5) → 1. (Python also has `min(a, b, c)`, which you'll meet in Week 9. Writing it yourself is the exercise.)

**10.**
```python
def count_letter(text, letter):
    text = text.lower()
    letter = letter.lower()
    count = 0
    for ch in text:
        if ch == letter:
            count += 1
    return count
```
→ 5 and 1. (Changing `text` inside the function is safe: it's a local copy.)

**11.**
```python
def average3(a, b, c):
    return (a + b + c) / 3

def is_pass(marks):
    return marks >= 50

m1 = float(input("Marks 1: "))
m2 = float(input("Marks 2: "))
m3 = float(input("Marks 3: "))
avg = average3(m1, m2, m3)
print(f"Average: {avg:.1f}")
if is_pass(avg):
    print("Pass")
else:
    print("Fail")
```
Test: 70, 80, 82 → `Average: 77.3`, `Pass`.

### Section C: Functions with loops

**12.**
```python
def draw_line(length, char="-"):
    print(char * length)
```

**13.**
```python
def draw_triangle(size):
    for row in range(1, size + 1):
        print(" " * (size - row) + "*" * row)

draw_triangle(3)
draw_triangle(5)
```

**14.**
```python
def sum_range(start, stop):
    total = 0
    for i in range(start, stop + 1):
        total += i
    return total
```
(1, 100) → 5050; (5, 10) → 45. `stop + 1`, because `range` stops **before** its stop, and we want `stop` included.

**15.**
```python
def power(base, exponent):
    result = 1
    for i in range(exponent):
        result *= base
    return result
```
(2, 10) → 1024; (5, 0) → 1.

**16.**
```python
def count_digits(n):
    count = 0
    while n > 0:
        n = n // 10
        count += 1
    return count
```
2026 → 2026, 202, 20, 2, 0: **4** digits. 7 → **1**.

**17.**
```python
def format_time(minutes):
    h = minutes // 60
    m = minutes % 60
    return f"{h:02d}:{m:02d}"
```
125 → `02:05`; 45 → `00:45`; 600 → `10:00`.

### Section D: Tools that ask and decide

**18.**
```python
def ask_positive(prompt):
    number = float(input(prompt))
    while number <= 0:
        print("Please type a number more than 0.")
        number = float(input(prompt))
    return number

length = ask_positive("Length (feet): ")
width = ask_positive("Width (feet): ")
print(f"Area: {length * width} square feet")
```

**19.**
```python
from toolbox import ask_number

def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def show_menu():
    print("1. Add  2. Subtract  3. Quit")

while True:
    show_menu()
    choice = ask_number("Choice: ", 1, 3)
    if choice == 3:
        print("Goodbye!")
        break
    a = float(input("First number: "))
    b = float(input("Second number: "))
    if choice == 1:
        print(f"Answer: {add(a, b)}")
    else:
        print(f"Answer: {subtract(a, b)}")
```
Compare with Week 6's `menu.py` homework: the `Please choose 1, 2 or 3` checking has gone into `ask_number`.

**20.**
```python
def is_leap_year(year):
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0
```
2024 → True; 1900 → False (divides by 100, not by 400); 2000 → True (divides by 400); 2026 → False.

**21.**
```python
from toolbox import ask_number

def grade(marks):
    if marks >= 80:
        return "A"
    elif marks >= 65:
        return "B"
    elif marks >= 50:
        return "C"
    else:
        return "F"

passed = 0
for student in range(1, 6):
    marks = ask_number(f"Marks for student {student}: ", 0, 100)
    g = grade(marks)
    print(f"  Grade: {g}")
    if g != "F":
        passed += 1
print(f"{passed} out of 5 passed.")
```
Test: 85, 49, 65, 50, 90 → A, F, B, C, A; `4 out of 5 passed.`

### Section E: Debug it

**22.** In the debugger, step into `area(3, 4)`: it **prints** 12, then the window closes and the call becomes `None`. Same for `area(2, 5)`. Then Python tries `None + None` and crashes with `TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'`. Fix: `return w * h` instead of `print(w * h)`. Then `Total area: 22`.

**23.** In the debugger, `has_vowel("Buner")` looks at **one** letter only: `B`. It isn't a vowel, so the `else` runs `return False`, and the function ends straight away. It never reaches the `u`. (`"apple"` worked only by luck: its first letter is a vowel.) Fix: return `False` only **after** the loop has checked every letter:
```python
def has_vowel(word):
    for ch in word.lower():
        if ch in "aeiou":
            return True
    return False
```
Now `Buner` → True, `sky` → False. (The same idea as `is_prime`: return the "yes" answer as soon as you find it, the "no" answer only at the end.)

### Section F: Challenges

**24.**
```python
from toolbox import is_prime

pairs = 0
for n in range(2, 98):
    if is_prime(n) and is_prime(n + 2):
        print(f"({n}, {n + 2})", end=" ")
        pairs += 1
print()
print(f"Twin prime pairs: {pairs}")
```
`(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43) (59, 61) (71, 73)`: **8** pairs. (Are there infinitely many twin primes? Another question nobody has proved!)

**25.**
```python
from toolbox import is_prime

def goldbach(n):
    """Return the smallest prime p such that n - p is also prime."""
    for p in range(2, n):
        if is_prime(p) and is_prime(n - p):
            return p
    return 0

for n in range(4, 51, 2):
    p = goldbach(n)
    print(f"{n} = {p} + {n - p}")
```
`4 = 2 + 2`, `6 = 3 + 3`, `8 = 3 + 5`, ... `28 = 5 + 23`, ... `50 = 3 + 47`. **None** fails (a `0` would mean failure), not even up to 1,000.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(c)** 2. **(b)** 3. **(b)** 4. **(b)** 5. **(c)** 6. **(a)** 7. **(c)** 8. **(b)**

### Part B

**9.** (2 marks, 1 each)
```
10
9
```
`add_one(4)` → 5, `double(5)` → 10. `double(4)` → 8, `add_one(8)` → 9. Inside out.

**10.** (2 marks) `total_price` **prints** but doesn't **return**, so it gives back `None`, and `None + 20` is a `TypeError` (1). Fix: `return qty * price` (1). Then `bill` is 170.

**11.** (3 marks: output 1, scope explanation 2)
```
6
10
```
The `count` inside `f` is a **local** variable: its **scope** is only the function. It's a different box from the `count` in the main program, even though it has the same name (1). Setting it to 3 doesn't change the outside `count`, which stays 10; the function only gives back 3 × 2 = 6 through `return` (1).

**12.** (3 marks: function 1, `return` of True/False 1, loop using it 1)
```python
def is_multiple(n, d):
    return n % d == 0

for n in range(1, 51):
    if is_multiple(n, 7):
        print(n, end=" ")
```
`7 14 21 28 35 42 49`

### Part C (6 marks)

```python
# sheep-report.py: how many sheep came home, and what to do
# Written by Zarak, Week 7


def ask_count(prompt, low, high):
    """Ask until the user types a whole number from low to high. Return it."""
    number = int(input(prompt))
    while number < low or number > high:
        print(f"Please type a number from {low} to {high}.")
        number = int(input(prompt))
    return number


def percent(part, whole):
    """Return part as a percentage of whole."""
    return part / whole * 100


def status(missing):
    """Return what Baba should do, for this many missing sheep."""
    if missing == 0:
        return "All home"
    elif missing <= 5:
        return "Search now"
    else:
        return "Call the neighbours"


# ----- Main program -----
went_out = ask_count("How many went out? ", 1, 500)
came_home = ask_count("How many came home? ", 0, went_out)
missing = went_out - came_home

print(f"Missing: {missing}")
print(f"Home: {percent(came_home, went_out):.1f}%")
print(f"Status: {status(missing)}")
```

Other tests: 20 and 20 → `Missing: 0`, `Home: 100.0%`, `Status: All home`. 100 and 80 → `Missing: 20`, `Home: 80.0%`, `Status: Call the neighbours`. 45, then 50 for "came home" → asks again (0 to 45).

| Mark | For |
|---|---|
| 1 | 2 comment lines; functions at the top, main program at the bottom |
| 1 | `ask_count` validates with a loop and **returns** the number |
| 1 | `percent` **returns** the percentage (no printing inside) |
| 1 | `status` **returns** the three right texts, with the right boundaries (0, 1–5, 6+) |
| 1 | Main program: "came home" limited to 0 to the number that went out; missing worked out correctly |
| 1 | Runs without errors; exact test output, with 93.3% to 1 decimal |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
