# Programming Week 15: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Recursive functions and plans can both be written in many correct ways. A recursive function is correct if it has a base case, every call gets closer to it, and its tests pass. A plan is correct if someone else could build the program from it.

---

## Revision questions

### Day 1: Recursion

1. **Recursion** is when a function calls **itself**, to solve a problem using a smaller copy of the same problem. The **base case** is the smallest problem, answered straight away, with no more calls: it's where the recursion stops. The **recursive case** does one step and calls the function on a smaller problem.
2. A **base case**; a **recursive case** that calls the same function; and each call must be on a **smaller** problem, moving **towards** the base case.
3. ```
   2
   1
   Go!
   ```
   The base case is `n == 0`, which prints `Go!` and makes no more calls.
4. ```
   total([3, 4, 5]) = 3 + total([4, 5])
                          total([4, 5]) = 4 + total([5])
                                              total([5]) = 5 + total([])
                                                               total([]) = 0
                                              total([5]) = 5 + 0 = 5
                          total([4, 5]) = 4 + 5 = 9
   total([3, 4, 5]) = 3 + 9 = 12
   ```
5. `factorial(5)` = 5 × 4 × 3 × 2 × 1 = **120**. `factorial(0)` is 1 because there's exactly **one** way to put no things in order (do nothing). It also makes the pattern work: 1! = 1 × 0! = 1.
6. Too many calls waiting on the call stack (about 1,000). Two ways: (a) **no base case**, like `mirrors`; (b) the problem never reaches the base case, like `countdown(-1)` with `if n == 0`, or a call with `n + 1` instead of `n - 1`.
7. `False`. The first call compares `"a"` and `"a"`: the same, so it calls `is_palindrome("bc")`. The **second** call compares `"b"` and `"c"`: different, so the line `if text[0] != text[-1]: return False` decides it. Two calls.

### Day 1: Homework

**1. digit_sum**
```python
def digit_sum(n):
    """Return the sum of the digits of a whole number (0 or more)."""
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)


assert digit_sum(2026) == 10
assert digit_sum(7) == 7, "one digit: the base case"
assert digit_sum(0) == 0
assert digit_sum(99) == 18
```
`digit_sum(2026)` = 6 + `digit_sum(202)` = 6 + 2 + `digit_sum(20)` = 6 + 2 + 0 + `digit_sum(2)` = 6 + 2 + 0 + 2 = **10**.

**2. count_char and biggest**
```python
def count_char(text, ch):
    """Return how many times ch appears in text."""
    if text == "":
        return 0
    if text[0] == ch:
        return 1 + count_char(text[1:], ch)
    return count_char(text[1:], ch)


def biggest(nums):
    """Return the biggest number in a list that isn't empty."""
    if len(nums) == 1:
        return nums[0]
    rest = biggest(nums[1:])
    if nums[0] > rest:
        return nums[0]
    return rest


assert count_char("banana", "a") == 3
assert count_char("", "a") == 0, "empty text"
assert count_char("xyz", "a") == 0, "not there at all"
assert biggest([3, 9, 2, 7]) == 9
assert biggest([5]) == 5, "one number: the base case"
assert biggest([-4, -2, -9]) == -2, "all negative"
assert biggest([9, 1]) == 9, "biggest first"
```
`biggest([])` would crash with an `IndexError`. The docstring says "a list that isn't empty". You could also add `if nums == []: raise ValueError(...)`, as in Week 14.

### Day 2: Decomposition and planning

1. **Decomposition** is breaking a big problem into smaller parts, each simple enough to solve and test on its own. Outside programming: building a house (rooms, walls, rows of bricks); cooking a wedding meal (rice, meat, bread, sweets, each with its own cook); a degree (semesters, subjects, weeks, days).
2. **Requirements** are what the program must do, in the user's words. They come from **asking and listening to the user**. A **must have** is something the program is useless without. A **nice to have** is something that would help, but can wait.
3. **Top-down design** means starting with the whole program in one sentence, breaking it into main parts, then breaking those into smaller parts. You stop when each part is **one function you know how to write**, with a one-line docstring.
4. For example:
   ```
               marks.py
                  |
        +---------+---------+
        |         |         |
   ask 5 marks  average   grade
        |
   ask_number (x 5)
   ```
   (Your boxes may be different. The test: is each bottom box one small function?)
5. Because everything else depends on it: every function that reads, saves or uses the data must agree on its shape. If you change it later, you rebuild many functions. In Week 9, questions and answers were in **parallel lists**, which broke when one list was sorted or changed without the other. In Week 12, a **dictionary** kept each key with its value, so they could never get separated.
6. A stub is a function with its name, parameters and docstring, and only a placeholder inside, so the rest of the program can run before it's finished.
   ```python
   def best_score(scores, name):
       """Return the best score of one child, or 0 if they have no tests yet."""
       return 0
   ```
7. First `save_score` and `load_scores`, with a round trip test, because everything else needs the data. Then `ask_answer` and `give_test`, because giving a test is the most useful thing for Miss Saima, and she can start using it. Last, `class_report`, because it needs saved scores to report on.

### Day 2: Homework

Answers will be different. Here is one good plan for **(b) the class library**:

```
REQUIREMENTS
Must have:
 1. Add a book (title and author).
 2. Lend a book to a child; remember the date.
 3. Take a book back.
 4. List the books that have been out for more than 14 days, and who has them.
 5. Save everything in files at once. Never crash.
Nice to have:
 6. Show which books are most popular.
 7. Show everything one child has borrowed.

STRUCTURE CHART
                       library.py (the menu)
                               |
     +-------------+-----------+------------+-------------+
     |             |           |            |             |
  add book     lend book   take back   late books     (close)
     |             |           |            |
 save_books   find_book    find_book   load_loans
              add_loan     end_loan    days_out
              save_loans   save_loans

DATA
books.csv: title,author
  The Little Prince,Saint-Exupery
loans.csv: title,child,out,back   (back is empty while it's still out)
  The Little Prince,Gul,2026-12-01,2026-12-09
  Panchatantra,Laila,2026-12-10,
```

For homework 2, the stub program must run, choose every option, and close without crashing. Check: every function has a docstring; the menu uses the stubs; nothing is printed except "coming soon" messages.

---

## Lab 15: expected answers

**Tests:** `test_flock_tools.py` prints `All flock tests passed.` Part 8: as in the table. After Part 8, `flock.csv` has 46 lines of animals (45 + Gulgul, with Haji put back), sorted by name.

**Extension 1 (rename an animal):**
```python
def rename_animal(flock, old, new):
    """Give an animal a new name, keeping its kind. Return the new name.
    Raise ValueError if the old name isn't there, or the new one can't be used."""
    old_name = find_animal(flock, old)
    new_name = add_animal(flock, new, flock[old_name])
    del flock[old_name]
    return new_name


flock = {"Thief": "goat", "Gul": "sheep", "Tiny": "lamb"}
assert rename_animal(flock, "thief", "clever") == "Clever"
assert flock == {"Gul": "sheep", "Tiny": "lamb", "Clever": "goat"}
for old, new in [("Thief", "Bob"), ("Clever", "gul"), ("Clever", "  ")]:
    try:
        rename_animal(flock, old, new)
        assert False, f"rename_animal({old}, {new}) should raise ValueError"
    except ValueError:
        pass
assert flock == {"Gul": "sheep", "Tiny": "lamb", "Clever": "goat"}
```
**Why that order?** `add_animal` does all the checks on the new name. If it raises, Python jumps out **before** `del`, and the old animal is still safe. If you deleted first and then the new name was refused, the animal would be **gone**, with no name at all. Check first, then change (Lab 14's skill tip).

**Extension 2 (a lamb grows up):**
```python
def grow_up(flock, typed):
    """Change a lamb into a sheep. Return its name.
    Raise ValueError if there's no such animal, or it isn't a lamb."""
    name = find_animal(flock, typed)
    if flock[name] != "lamb":
        raise ValueError(f"{name} is a {flock[name]}, not a lamb")
    flock[name] = "sheep"
    return name
```
Test: `grow_up(flock, "tiny")` → `"Tiny"`, now a sheep; then `grow_up(flock, "Tiny")` again raises (`Tiny is a sheep, not a lamb`), and so do a goat and an unknown name.

**Extension 3 (the stones' check):** `assert len(flock) == sum(count_by_kind(flock).values())`. It can't fail, because every animal enters the flock through `add_animal`, which only allows the three kinds. `Goat` in `flock.csv` is **fine**: `add_animal` makes it `goat`. `Horse` is refused and kept in the bad lines. The only way to break it is to skip `add_animal` and write `flock["X"] = "horse"` directly. Then `count_by_kind` crashes with a `KeyError` (there's no `"horse"` counter). That's exactly why there's **one** door into the flock.

**Extension 4:** your own. Check that the stub has a clear name, the right parameters, and a docstring someone else could build from.

---

## Day 4: Practice answers

### Section A: Predict

1. ```
   1
   2
   3
   ```
   The `print` is **after** the call, so nothing prints on the way down. `up(1)` is the first to finish its call (to `up(0)`), so it prints first.
2. `10` (4 + 3 + 2 + 1).
3. `5` (it counts the letters: it's `len`, written recursively).
4. ```
   down 2
   down 1
   bottom
   up 1
   up 2
   ```
5. `[3, 2, 1]` (each first item goes to the **end**: it reverses the list).
6. `6`, then a `RecursionError`. `h(4)`: 4 + 2 + 0. But `h(5)`: 5, 3, 1, -1, -3... it **jumps over** 0 and never stops. Fix: `if n <= 0: return 0`.

### Section B: Write it recursively

**7.**
```python
def sum_to(n):
    """Return 1 + 2 + ... + n: the bricks in a stepped wall of n steps."""
    if n == 0:
        return 0
    return n + sum_to(n - 1)


assert sum_to(5) == 15
assert sum_to(1) == 1
assert sum_to(0) == 0
print(sum_to(100))         # 5050
```

**8.**
```python
def repeat(text, n):
    """Return text written n times, without using *."""
    if n == 0:
        return ""
    return text + repeat(text, n - 1)


assert repeat("ba", 3) == "bababa"
assert repeat("x", 0) == ""
assert repeat("Baa", 1) == "Baa"
```

**9.**
```python
def count_evens(nums):
    """Return how many numbers in the list are even."""
    if nums == []:
        return 0
    if nums[0] % 2 == 0:
        return 1 + count_evens(nums[1:])
    return count_evens(nums[1:])


assert count_evens([2, 5, 8, 11, 4]) == 3
assert count_evens([]) == 0
assert count_evens([1, 3]) == 0
```

**10.**
```python
def product(nums):
    """Return all the numbers in the list multiplied together."""
    if nums == []:
        return 1
    return nums[0] * product(nums[1:])


assert product([2, 3, 4]) == 24
assert product([]) == 1
assert product([5, 0, 7]) == 0
```
`product([])` must be **1**: multiplying by 1 changes nothing, just as adding 0 changes nothing for `total`. If it were 0, **every** product would be 0.

**11.**
```python
def is_sorted(nums):
    """Return True if the list is in order, smallest first."""
    if len(nums) <= 1:
        return True
    if nums[0] > nums[1]:
        return False
    return is_sorted(nums[1:])


assert is_sorted([3, 8, 12, 19]) == True
assert is_sorted([3, 12, 8]) == False
assert is_sorted([]) == True
assert is_sorted([7]) == True
assert is_sorted([2, 2, 3]) == True, "equal neighbours are still in order"
```

**12.**
```python
def fib(n):
    """Return the nth Fibonacci number: fib(0) is 0, fib(1) is 1."""
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)


assert fib(0) == 0
assert fib(1) == 1
assert fib(10) == 55
```
The tree for `fib(4)`:
```
                 fib(4)
               /        \
          fib(3)         fib(2)
         /     \         /    \
     fib(2)   fib(1)  fib(1) fib(0)
     /    \
  fib(1) fib(0)
```
`fib(2)` is worked out **twice**, `fib(1)` three times. Each call makes **two** more calls, so the work nearly doubles with every step up: `fib(30)` makes over **2.6 million** calls, mostly working out the same small answers again and again. (A loop that keeps the last two numbers needs only 30 steps. In later courses you'll learn to make recursion **remember** its answers, called *memoization*.)

### Section C: Trace and fix

**13.**
```
sum_to(3) = 3 + sum_to(2)
                sum_to(2) = 2 + sum_to(1)
                                sum_to(1) = 1 + sum_to(0)
                                                sum_to(0) = 0
                                sum_to(1) = 1 + 0 = 1
                sum_to(2) = 2 + 1 = 3
sum_to(3) = 3 + 3 = 6
```

**14.** `IndexError: list index out of range`. With no base case, the list gets shorter each time: `[1, 2]`, `[2]`, then `[]`. On the empty list, `nums[0]` doesn't exist, so it crashes with an `IndexError` **before** the call stack gets anywhere near 1,000. The fix: the base case.
```python
def total(nums):
    """Return the sum of a list of numbers."""
    if nums == []:
        return 0
    return nums[0] + total(nums[1:])
```

**15.** `n + 1` goes **away** from 0: 3, 4, 5, 6... until a `RecursionError`. The fix: `n - 1`. For `countdown(-2)`: -2, -3, -4... never reaches 0. Make the base case catch everything at or below 0:
```python
def countdown(n):
    """Count down from n to 1, then say Go!"""
    if n <= 0:
        print("Go!")
    else:
        print(n)
        countdown(n - 1)
```

**16.** The missing word is **`return`**: `return n * factorial(n - 1)`. Without it, the recursive case works out the answer and throws it away, and the function returns `None`.
- `factorial(1)`: works out `1 * factorial(0)` = 1, throws it away, returns `None`. So `print` shows `None`.
- `factorial(3)` calls `factorial(2)`, which calls `factorial(1)`, which returns `None`. Then `factorial(2)` tries `2 * None`: `TypeError: unsupported operand type(s) for *: 'int' and 'NoneType'`.

### Section D: Plan it

**17.**
```
Must have:
 1. Ask for a wall's length and height in feet (few keys to press).
 2. Work out the bricks for the wall.
 3. Work out the bags of cement.
 4. Work out the price (bricks and cement).
 5. Add up several walls for one house (a job).
 6. Let the brick and cement prices be changed easily (they change monthly).
Nice to have:
 7. Print the job for the customer.
 8. Remember old jobs in a file.
```
Number 6 matters: put the prices in **constants** at the top (or in a file), never in the middle of the code. "Not too much typing" goes into number 1: use numbers, `ask_number`, and short menus.

**18.** One good chart:
```
                         library.py (the menu)
                                  |
     +-------------+--------------+--------------+--------------+
     |             |              |              |              |
  add book     lend book     take back       late books     (close)
     |             |              |              |
 add_book     find_book      find_book      load_loans
 save_books   add_loan       end_loan       days_out
              save_loans     save_loans     late_loans

         and at the start: load_books, load_loans
```

**19.** As in the Day 2 homework answer: `books.csv` (`title,author`) and `loans.csv` (`title,child,out,back`, with `back` empty while the book is still out). In Python, the books as a **dictionary** of title → author (we look books up **by title**, and titles must be unique); the loans as a **list** of `[title, child, out, back]` (a history, in order, like the sales log). Loans are only ever **added**, or have their `back` date filled in.

**20.**
```python
# brick-calculator.py: Imran's brick calculator, version 0: the skeleton
# Written by Imran, Week 15

from toolbox import ask_number

BRICK_PRICE = 18        # rupees for one brick
CEMENT_PRICE = 1450     # rupees for one bag


def wall_bricks(length, height):
    """Return how many bricks a wall needs (about 5 for every square foot)."""
    return length * height * 5


def cement_bags(bricks):
    """Return how many bags of cement the bricks need."""
    return 0


def job_cost(walls):
    """Return the total price of bricks and cement for all the walls."""
    return 0


def show_job(walls):
    """Print every wall, the bricks and cement, and the total price."""
    print("  (show_job: coming soon)")


assert wall_bricks(10, 6) == 300
assert wall_bricks(1, 1) == 5
assert wall_bricks(0, 6) == 0

# ----- Main program -----
walls = []
while True:
    print()
    print("1. Add a wall   2. Show the job   3. New job   4. Close")
    choice = input("Choice: ").strip()
    if choice == "1":
        length = ask_number("Length (feet): ", 1, 500)
        height = ask_number("Height (feet): ", 1, 50)
        bricks = wall_bricks(length, height)
        walls.append([length, height, bricks])
        print(f"  Wall {len(walls)}: {bricks} bricks, {cement_bags(bricks)} bags of cement")
    elif choice == "2":
        show_job(walls)
        print(f"  Total: Rs {job_cost(walls):,}")
    elif choice == "3":
        walls = []
        print("  New job started.")
    elif choice == "4":
        print("Khuda hafiz, Abba!")
        break
    else:
        print("  Please choose 1 to 4.")
```
Choosing 1 with 10 and 6: `Wall 1: 300 bricks, 0 bags of cement` (the 0 is a stub, for now). Every choice works; nothing crashes.

**21.** The three new functions (with `import os` and `import random` at the top):
```python
def give_test(name, table):
    """Give one child QUESTIONS questions from one table; return the score."""
    print(f"Table of {table} for {name}. {QUESTIONS} questions!")
    score = 0
    for i in range(QUESTIONS):
        if ask_answer(table, random.randint(1, 10)):
            score += 1
    return score


def load_scores(filename):
    """Return every score in the file as a list of [name, table, score]."""
    scores = []
    if not os.path.exists(filename):
        return scores
    with open(filename) as f:
        f.readline()                       # the header
        for line in f:
            line = line.strip()
            if line == "":
                continue
            try:
                name, table, score = line.split(",")
                scores.append([name, int(table), int(score)])
            except ValueError:
                print("  WARNING: skipped a bad line:", line)
    return scores


def class_report(scores):
    """Print each child's best score, and the class average."""
    if len(scores) == 0:
        print("  No tests yet.")
        return
    best = {}
    for name, table, score in scores:
        if score > best.get(name, -1):
            best[name] = score
    for name in sorted(best):
        print(f"  {name:10} best {best[name]}/{QUESTIONS}")
    total = 0
    for name, table, score in scores:
        total += score
    print(f"  Average of {len(scores)} tests: {total / len(scores):.1f}")
```
The round trip test (in `test_times.py`, with the functions moved to `times_tools.py`, as in Day 2 Part 7, or at the bottom of the same file):
```python
import os

if os.path.exists("test-scores.csv"):
    os.remove("test-scores.csv")
assert load_scores("test-scores.csv") == [], "no file yet"
save_score("test-scores.csv", "Laila", 7, 9)
save_score("test-scores.csv", "Laila", 8, 6)
save_score("test-scores.csv", "Gul", 7, 10)
scores = load_scores("test-scores.csv")
assert scores == [["Laila", 7, 9], ["Laila", 8, 6], ["Gul", 7, 10]], scores
class_report(scores)
```
```
  Gul        best 10/10
  Laila      best 9/10
  Average of 3 tests: 8.3
```
(`os.remove` deletes a file. It's used here only on the **test** file, so each run starts fresh. Never point it at real data!)

### Section E: Think like a builder

**22.** The second check says `"lambs"`, not `"lamb"`. So a lamb typed in the menu is accepted and saved as `Gulgul,lamb`, but the next time the file is loaded, `"lamb"` isn't in `["sheep", "goat", "lambs"]`, and **every lamb disappears** (and with Lab 14's habits missing, maybe silently). Lab 15's `add_animal` is the **only** place the rule is written, and both the menu and `load_flock` use it, so they can never disagree. One rule, one place.

**23.**
```python
def sum_to(n):
    """Return 1 + 2 + ... + n, with a loop."""
    total = 0
    for i in range(1, n + 1):
        total += i
    return total


def reverse(text):
    """Return text backwards, with a loop."""
    backwards = ""
    for letter in text:
        backwards = letter + backwards
    return backwards
```
The loop `sum_to(2000)` gives `2001000`. The recursive one crashes with a `RecursionError`: it needs 2,000 calls waiting at once, and Python allows about 1,000. One good answer: *Choose recursion when the problem is naturally made of smaller copies of itself (folders in folders, binary search, the Tower of Hanoi), and the recursive version is clearer. Choose a loop when it's just as clear, or when the problem could need more than a few hundred steps.*

### Section F: Challenges

**24.**
```python
def search(items, target, low, high):
    """Return the index of target in items[low..high] (sorted), or -1."""
    if low > high:
        return -1
    mid = (low + high) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return search(items, target, mid + 1, high)
    return search(items, target, low, mid - 1)


def binary_search(items, target):
    """Return the index of target in a sorted list, or -1 if it isn't there."""
    return search(items, target, 0, len(items) - 1)


nums = [3, 8, 12, 19, 25]
assert binary_search(nums, 3) == 0, "first"
assert binary_search(nums, 25) == 4, "last"
assert binary_search(nums, 12) == 2, "middle"
assert binary_search(nums, 10) == -1, "missing, between"
assert binary_search(nums, 99) == -1, "missing, too big"
assert binary_search([], 5) == -1, "empty"
assert binary_search([7], 7) == 0, "one item"
```
Each call halves the part of the list still to search, so even a list of a million items needs only about 20 calls: no danger of a `RecursionError`.

**25.**
```python
def hanoi(n, start, end, spare):
    """Print the moves for a pile of n stones from start to end.
    Return the number of moves."""
    if n == 0:
        return 0
    moves = hanoi(n - 1, start, spare, end)
    print(f"Move stone {n} from {start} to {end}")
    moves += 1
    moves += hanoi(n - 1, spare, end, start)
    return moves


print(hanoi(3, "A", "C", "B"))
```
```
Move stone 1 from A to C
Move stone 2 from A to B
Move stone 1 from C to B
Move stone 3 from A to C
Move stone 1 from B to A
Move stone 2 from B to C
Move stone 1 from A to C
7
```
Moves: 1 stone → 1; 2 → 3; 3 → 7; 4 → 15; 5 → 31; 10 → 1,023. Add 1: 2, 4, 8, 16, 32, 1,024: powers of 2. So `n` stones need **2ⁿ − 1** moves. (The old story says monks are moving a tower of 64 golden discs, and the world ends when they finish. At one move a second, that's about 585 **billion** years. We're safe.)

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. (b) 2. (c) 3. (c) 4. (a) 5. (b) 6. (b) 7. (c) 8. (b)

### Part B

**9.** (2 marks: 1 for `2`, `1`, `done` in order, 1 for `10`, `20` in that order after it)
```
2
1
done
10
20
```
The `print(n * 10)` lines run on the way back **up**, so `show(1)`'s `10` comes before `show(2)`'s `20`.

**10.** (2 marks: 1 for `"cba"`, 1 for `""` and the explanation)
`m("abc")` returns `"cba"`, and `m("")` returns `""`. `m` returns the text **backwards**: the last letter, then the rest reversed.

**11.** (3 marks: 1 for why `None`, 1 for why `TypeError`, 1 for the fix)
The recursive case has no `return`, so it works out `1 + ...` and throws it away, and the function returns `None`. `length(["Gul"])` therefore gives `None`. For three items, `length(["Spotty"])` returns `None`, and then the call above it tries `1 + None`: `TypeError`. The fix:
```python
def length(items):
    """Return how many items are in the list, without len()."""
    if items == []:
        return 0
    return 1 + length(items[1:])
```

**12.** (3 marks: 1 for the base case, 1 for the recursive case with both branches, 1 for three good tests)
```python
def count_above(weights, limit):
    """Return how many weights are more than limit."""
    if weights == []:
        return 0
    if weights[0] > limit:
        return 1 + count_above(weights[1:], limit)
    return count_above(weights[1:], limit)


assert count_above([42, 55, 38, 61], 50) == 2
assert count_above([], 50) == 0, "empty list"
assert count_above([50], 50) == 0, "the edge: 50 is not MORE than 50"
```

### Part C (6 marks)

```python
# spelling.py: Laila's spelling list, which remembers
# Written by Zarak, Week 15

import os

WORDS_FILE = "words.txt"


def add_word(words, word):
    """Add a word to the list and return it, in small letters.
    Raise ValueError if it isn't all letters, or is already in the list."""
    word = word.strip().lower()
    if not word.isalpha():
        raise ValueError(f"'{word}' must be letters only")
    if word in words:
        raise ValueError(f"'{word}' is already in the list")
    words.append(word)
    return word


def total_letters(words):
    """Return how many letters there are in all the words together."""
    if words == []:
        return 0
    return len(words[0]) + total_letters(words[1:])


# ----- Tests -----
test_words = []
assert add_word(test_words, " Sheep ") == "sheep"
assert test_words == ["sheep"]
assert total_letters(["sheep", "goat"]) == 9
assert total_letters([]) == 0
for bad in ["sheep", "g0at", ""]:
    try:
        add_word(test_words, bad)
        assert False, f"add_word({bad}) should raise ValueError"
    except ValueError:
        pass

# ----- Main program -----
words = []
if os.path.exists(WORDS_FILE):
    with open(WORDS_FILE) as f:
        for line in f:
            line = line.strip()
            if line != "":
                words.append(line)
    print(f"Loaded {len(words)} words.")

word = input("New word (or done): ")
while word.strip().lower() != "done":
    try:
        word = add_word(words, word)
    except ValueError as e:
        print(f"  Sorry, {e}.")
    else:
        with open(WORDS_FILE, "a") as f:
            f.write(word + "\n")
        print(f"  Added: {word}")
    word = input("New word (or done): ")
print(f"{len(words)} words, {total_letters(words)} letters. Shabash, Laila!")
```
- The tests use their **own** list (`test_words`), not Laila's real words.
- `"".isalpha()` is `False`, so one check covers both empty text and digits (as in Week 14's `make_username`).
- Each good word is appended **straight away**, so a power cut loses nothing.

**Marking (6):**

| Mark | For |
|---|---|
| 1 | Two comment lines at the top; the program runs |
| 1 | `add_word` cleans the word, raises `ValueError` with both messages, and adds only good words |
| 1 | `total_letters` is **recursive** (no loop), with a correct base case |
| 1 | At least 3 `assert` tests, including one that checks the raise |
| 1 | Loads `words.txt` if it exists; appends each good word at once |
| 1 | The output matches both test runs exactly (`2 words, 9 letters.` both times) |
