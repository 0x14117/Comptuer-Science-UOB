# Programming Week 9: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. List programs can be written in many correct ways. If yours gives the right answer for every test, including an empty list, it's correct.

---

## Revision questions

### Day 1: Lists

1. `days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]`
2. `days[0]` → `"Monday"`. `days[6]` → `"Sunday"`. `days[-1]` → `"Sunday"`. `days[7]` → `IndexError: list index out of range` (the indexes go from 0 to 6).
3. `7`.
4. ```
   [3, 8, 10, 6]
   27 10
   ```
5. `animals.append("Lamb")`.
6. `shuffle` changes the list itself and returns `None`, so `order` becomes `None` and the shuffled list is lost. Write `random.shuffle(order)` on its own.
7. If the list is empty, `len(marks)` is 0, and dividing by 0 crashes (`ZeroDivisionError`).

**Homework 1 (days.py):**
```python
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
for i in range(len(days)):
    print(f"{i + 1}. {days[i]}")
```
(A counter that starts at 0 and adds 1 before each print, with `for day in days:`, is also correct.)

**Homework 2 (shopping.py):**
```python
items = []
item = input("Item (or 'done'): ")
while item != "done":
    items.append(item)
    item = input("Item (or 'done'): ")

print(f"{len(items)} items:")
for item in items:
    print(f"- {item}")
```

**Homework 3 (dice-list.py):**
```python
import random

rolls = []
for i in range(20):
    rolls.append(random.randint(1, 6))

print(rolls)
print(f"Total: {sum(rolls)}")
print(f"Average: {sum(rolls) / len(rolls):.1f}")
print(f"Highest: {max(rolls)}, lowest: {min(rolls)}")
```
The average is usually close to **3.5** (the middle of 1 to 6).

### Day 2: List tools, parallel lists, lists in functions

1. `[5, 3, 8, 1]` → `[9, 5, 3, 8, 1]` → `[9, 5, 3, 1]` → `[9, 5, 3]`, and `x` is **1**.
2. `marks.sort()` changes `marks` itself and returns `None`. `sorted(marks)` leaves `marks` alone and returns a **new**, sorted list.
3. `sort()` returns `None`, so `marks` becomes `None`, and the list is gone.
4. `p` is a separate variable holding a **copy** of each item; changing `p` doesn't change the list. Fix:
   ```python
   for i in range(len(prices)):
       prices[i] = prices[i] + 10
   ```
5. Two lists where the items at the same index belong together (`answers[i]` is the answer to `questions[i]`). If you shuffle the questions, the answers stay where they were, and every pair comes apart. Shuffling a list of **indexes** and using each index for both lists keeps the pairs together.
6. `[4, 10, 12]`.
7. `['C', 'a', 'b']`. Capital letters come **before** small letters when Python sorts text.

**Homework 1 (top3.py):**
```python
marks = []
mark = int(input("Marks (-1 to finish): "))
while mark != -1:
    marks.append(mark)
    mark = int(input("Marks (-1 to finish): "))

top = sorted(marks, reverse=True)
how_many = 3
if len(top) < 3:
    how_many = len(top)

print("Top marks:")
for i in range(how_many):
    print(top[i])
```
72, 49, 85, 90, 60 → `90`, `85`, `72`. With only 2 marks, only 2 are printed; with none, just the title (no crash).

**Homework 2 (remove-all.py):**
```python
def remove_all(items, x):
    """Return a new list with every x taken out."""
    result = []
    for item in items:
        if item != x:
            result.append(item)
    return result

print(remove_all([1, 2, 1, 3, 1], 1))
```
→ `[2, 3]`. (The filter pattern: keep everything that **isn't** `x`.)

**Homework 3:** any five new questions are fine, as long as `QUESTIONS` and `ANSWERS` still have the **same length** and each answer is at the same index as its question. Check: `print(len(QUESTIONS), len(ANSWERS))` should print two equal numbers.

---

## Lab 9: expected answers

**Shell tests:** `'A' 'B' 'C' 'F'`; `80.0`; `['B', 'C']`; `3`.

**Sir Rahim's sheet:**

```
================================
        CLASS MARKS REPORT
================================
Imran       82 A  ########
Zarak       94 A  #########
Sana        67 B  ######
Bilal       45 F  ####
Hina        73 B  #######
Asad        58 C  #####
--------------------------------
Students: 6
Average:  69.8
Highest:  94 (Zarak)
Lowest:   45 (Bilal)
Above average: ['Imran', 'Zarak', 'Hina']
Grade A: 2
Grade B: 2
Grade C: 1
Grade F: 1
Marks, highest first: [94, 82, 73, 67, 58, 45]
```

(Average: 419 ÷ 6 = 69.83...) 145 for Bilal → `Please type a mark from 0 to 100.` `done` first → `No students entered.`

**Extension 1 (pass rate):**
```python
def count_passed(marks):
    """Return how many marks are a C or better (50 or more)."""
    count = 0
    for mark in marks:
        if mark >= 50:
            count += 1
    return count

passed = count_passed(marks)
print(f"Passed: {passed} of {len(marks)} ({passed / len(marks) * 100:.1f}%)")
```
→ `Passed: 5 of 6 (83.3%)`.

**Extension 2 (names in order):**
```python
names_left = names.copy()
marks_left = marks.copy()
while len(marks_left) > 0:
    i = marks_left.index(max(marks_left))
    print(f"{names_left[i]:10} {marks_left[i]}")
    names_left.pop(i)
    marks_left.pop(i)
```
(`.copy()` makes a new list with the same items, so the originals aren't emptied. `names_left = names[:]` does the same; you'll meet `[:]` next week.) Zarak 94, Imran 82, Hina 73, Sana 67, Asad 58, Bilal 45.

---

## Day 4: Practice answers

### Section A: Predict

1. `7 9 4`
2. `[0, 1, 2, 3, 4]`
3. `23` (8 + 10 + 5)
4. `0 Zarak`, `1 Imran`, `2 Laila`
5. `[8, 2, 5] [2, 5, 8]` (`sorted` made a new list from `[5, 2, 8]`; then `reverse` turned `m` around)
6. `[1, 2, 30]` (`pop` took out 3; then 30 was appended)

### Section B: List basics

**7.**
```python
cities = ["Lahore", "Karachi", "Islamabad", "Peshawar", "Quetta"]
for city in cities:
    print(f"I want to visit {city}.")
```

**8.**
```python
prices = [120, 80, 250, 40, 300]
print(f"Total: {sum(prices)}")
print(f"Cheapest: {min(prices)}")
print(f"Dearest: {max(prices)}")
print(f"Average: {sum(prices) / len(prices)}")
```
790, 40, 300, 158.0.

**9.**
```python
numbers = []
for i in range(5):
    numbers.append(int(input("A number: ")))

print(numbers)
for i in range(len(numbers) - 1, -1, -1):
    print(numbers[i], end=" ")
print()
```
`range(4, -1, -1)` gives 4, 3, 2, 1, 0: the indexes backwards. (`print(sorted(numbers, reverse=True))` is **not** the same: that sorts by size, not back to front.)

**10.**
```python
def count_above(numbers, limit):
    count = 0
    for n in numbers:
        if n > limit:
            count += 1
    return count
```
→ 3.

**11.**
```python
words = []
word = input("A word (or 'done'): ")
while word != "done":
    words.append(word)
    word = input("A word (or 'done'): ")

if len(words) == 0:
    print("No words.")
else:
    longest = words[0]
    for w in words:
        if len(w) > len(longest):
            longest = w
    print(f"Longest: {longest}")
```

### Section C: Building and filtering

**12.**
```python
squares = []
for i in range(1, 11):
    squares.append(i * i)
print(squares)
```

**13.**
```python
def evens_only(numbers):
    result = []
    for n in numbers:
        if n % 2 == 0:
            result.append(n)
    return result
```

**14.**
```python
temps = [12, -3, 5, 0, -7, 9, 15]
below_zero = []
zero_or_more = []
for t in temps:
    if t < 0:
        below_zero.append(t)
    else:
        zero_or_more.append(t)
print(below_zero)
print(zero_or_more)
print(f"Mornings below zero: {len(below_zero)}")
```
`[-3, -7]`, `[12, 5, 0, 9, 15]`, 2.

**15.**
```python
def double_all(numbers):
    result = []
    for n in numbers:
        result.append(n * 2)
    return result

original = [3, 5, 10]
doubled = double_all(original)
print(original)    # [3, 5, 10]  unchanged
print(doubled)     # [6, 10, 20]
```

**16.**
```python
def table(n):
    result = []
    for i in range(1, 11):
        result.append(n * i)
    return result
```

**17.**
```python
def unique(items):
    result = []
    for item in items:
        if item not in result:
            result.append(item)
    return result
```
→ `[3, 1, 2]`.

### Section D: Parallel lists and searching

**18.**
```python
items = ["Charger", "Cable", "Mouse", "Headphones"]
prices = [800, 250, 600, 1200]

name = input("Item (or 'done'): ")
while name != "done":
    if name in items:
        print(f"  Rs {prices[items.index(name)]}")
    else:
        print("  Sorry, we don't sell that.")
    name = input("Item (or 'done'): ")
```

**19.**
```python
for i in range(len(items)):
    if prices[i] < 700:
        print(f"{items[i]}: Rs {prices[i]}")
```
`Cable: Rs 250`, `Mouse: Rs 600`.

**20.**
```python
def position_of(items, x):
    for i in range(len(items)):
        if items[i] == x:
            return i
    return -1
```
→ 2 and −1. This is **linear search**: look at each item in turn until you find it. (Week 11!)

**21.**
```python
went_out = ["Torn Ear", "Spotty", "Old Grey", "Brownie"]
came_home = ["Spotty", "Brownie", "Snowy", "Torn Ear"]

missing = []
for s in went_out:
    if s not in came_home:
        missing.append(s)

strangers = []
for s in came_home:
    if s not in went_out:
        strangers.append(s)

tomorrow = []
for s in came_home:
    if s in went_out:
        tomorrow.append(s)

print(f"Missing: {missing}")
print(f"Strangers: {strangers}")
print(f"Tomorrow's list: {tomorrow}")
```
Missing: `['Old Grey']`. Strangers: `['Snowy']` (somebody else's sheep!). Tomorrow: `['Spotty', 'Brownie', 'Torn Ear']`.

### Section E: Debug it

**22.** A list of 3 has indexes 0, 1, 2. `range(len(nums) + 1)` is `range(4)`: 0, 1, 2, **3**. `nums[3]` doesn't exist: `IndexError`. Fix: `range(len(nums))`. (Or, simpler: `for n in nums: print(n)`.)

**23.** `marks.sort()` sorts `marks` and returns `None`, so line 2 makes `marks` into `None`, and `None[0]` is the `TypeError`. Fix: `marks.sort()` on its own line (then `marks[0]` is 49), or `print(f"Lowest: {min(marks)}")`.

### Section F: Challenges

**24.**
```python
def second_highest(marks):
    highest = max(marks)
    second = -1
    for m in marks:
        if m < highest and m > second:
            second = m
    return second
```
→ 85. (If every mark is the same, it returns −1: there's no second-highest. A list with only one mark, the same.)

**25.**
```python
import random

counts = [0] * 13
for roll in range(1000):
    total = random.randint(1, 6) + random.randint(1, 6)
    counts[total] += 1

for t in range(2, 13):
    print(f"{t:2}: {counts[t]:3} {'#' * (counts[t] // 5)}")
```
The numbers change each run, but **7** almost always wins (about 167 times in 1,000), and 2 and 12 are the rarest (about 28 each). The bars make a hill, highest in the middle. It matches Week 6: 7 has the most ways (6 out of 36); 2 and 12 have only one way each.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(b)** 2. **(b)** 3. **(b)** 4. **(c)** 5. **(b)** 6. **(b)** 7. **(b)** 8. **(b)**

### Part B

**9.** (2 marks: list 1, length 1) `[5, 9, 3, 2] 4`
(`[5, 3, 8, 2]` → `[5, 9, 3, 8, 2]` → `[5, 9, 3, 2]`)

**10.** (2 marks: list 1, sum 1) `[60, 85, 90] 235`

**11.** (3 marks)
(a) `print(names[marks.index(max(marks))])` → **`Hina`** (2: the line 1, the answer 1).
(b) Sorting `marks` alone moves the marks but not the names, so the two lists are no longer in step: the mark at index `i` no longer belongs to the name at index `i` (1).

**12.** (3 marks: total starts at 0 1, loop with the `> limit` check 1, `return` 1)
```python
def total_over(prices, limit):
    total = 0
    for p in prices:
        if p > limit:
            total += p
    return total
```
→ **670** (120 + 250 + 300).

### Part C (6 marks)

```python
# flock-list.py: which sheep went out, which came home, which are missing
# Written by Zarak, Week 9


def missing(went_out, came_home):
    """Return a new list of the sheep in went_out that are not in came_home."""
    result = []
    for sheep in went_out:
        if sheep not in came_home:
            result.append(sheep)
    return result


# ----- Morning -----
went_out = []
name = input("Sheep going out (or 'done'): ")
while name != "done":
    if name in went_out:
        print(f"  {name} is already in the list.")
    else:
        went_out.append(name)
    name = input("Sheep going out (or 'done'): ")

# ----- Evening -----
came_home = []
name = input("Sheep coming home (or 'done'): ")
while name != "done":
    if name not in went_out:
        print(f"  {name} didn't go out this morning.")
    elif name not in came_home:
        came_home.append(name)
    name = input("Sheep coming home (or 'done'): ")

# ----- Report -----
lost = missing(went_out, came_home)
print(f"Went out: {len(went_out)}")
print(f"Came home: {len(came_home)}")
if len(lost) == 0:
    print("All home!")
else:
    print(f"Missing: {lost}")
```

(The `elif name not in came_home` line, which stops a sheep being counted twice in the evening, wasn't asked for. It's a nice extra, not required.)

| Mark | For |
|---|---|
| 1 | 2 comment lines; function at the top |
| 1 | `missing` builds and **returns** a new list (filter pattern) |
| 1 | Morning sentinel loop with `append`; duplicates refused with the message |
| 1 | Evening sentinel loop; strangers refused with the message |
| 1 | Counts printed correctly (3 and 2 for the test) |
| 1 | `All home!` or `Missing: ['Torn Ear']`; runs without errors |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
