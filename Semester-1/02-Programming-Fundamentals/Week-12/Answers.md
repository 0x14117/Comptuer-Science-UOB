# Programming Week 12: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Dictionary and table programs can be written in many correct ways. If yours gives the right answer for every test, including an empty dictionary and a key that isn't there, it's correct.

---

## Revision questions

### Day 1: Tuples and dictionaries

1. A list can be changed (append, remove, change an item); a tuple **can't** be changed after it's made. Tuples suit small groups of things that belong together and shouldn't change: a date `(4, 12, 2026)`, a point `(3, 4)`, a product and its price `("Cable", 250)`.
2. It **swaps** `a` and `b`. The right side is worked out first, making the tuple `(b, a)` from the **old** values; then it's unpacked into `a` and `b`.
3.
   ```python
   def min_max_avg(nums):
       return min(nums), max(nums), sum(nums) / len(nums)
   ```
   `low, high, avg = min_max_avg([4, 8, 6])` → `4 8 6.0`.
4. `d["b"]` → 2. `d.get("c", 0)` → 0. `"a" in d` → `True`. `1 in d` → `False` (1 is a **value**; `in` checks keys).
5. `d["a"] = 5` **changes** the value of `"a"`: `{"a": 5, "b": 2}`. `d["z"] = 9` **adds** a new key: `{"a": 5, "b": 2, "z": 9}`.
6. Because a key is how you find a value. If two entries had the same key, `d[key]` wouldn't know which value to give you. So Python keeps each key once: writing to an existing key replaces its value.
7. (Any two.) A name and its price are stored **together**, so they can't come apart (Uncle's mistake becomes impossible). Adding a product is **one** line. Looking up a price needs **no search** (no sorting, no binary search), and it's about one step even for millions of products. The code is much shorter.

### Day 1: Homework

**1. phone-book.py**
```python
# phone-book.py: look up and add phone numbers
# Written by Zarak, Week 12

book = {
    "Baba": "0300-1111111",
    "Uncle": "0301-2222222",
    "Imran": "0302-3333333",
    "Ustad Gul": "0303-4444444",
    "Sir Rahim": "0304-5555555",
}

name = input("Name (or done): ").strip().title()
while name != "Done":
    if name in book:
        print(f"  {name}: {book[name]}")
    else:
        print("  Not in my book.")
        answer = input("  Add them? (y/n) ").strip().lower()
        if answer == "y":
            book[name] = input("  Number: ").strip()
            print(f"  Added {name}.")
    name = input("Name (or done): ").strip().title()

print()
for name in sorted(book):
    print(f"{name:12} {book[name]}")
```
Phone numbers are stored as **strings**, not numbers: they have dashes, and a number would lose the leading 0. `.title()` makes `imran`, `IMRAN` and `Imran` all the same key. (Note: because of `.title()`, the word `done` becomes `Done`, so that's what the loop checks for.)

**2. translate.py**
```python
# translate.py: English to Urdu, word by word
# Written by Zarak, Week 12

MEANINGS = {
    "water": "pani",
    "house": "ghar",
    "book": "kitab",
    "star": "sitara",
    "sky": "asman",
    "river": "darya",
    "earth": "zameen",
    "tea": "chai",
}

sentence = input("English: ").strip().lower()
result = []
for word in sentence.split():
    result.append(MEANINGS.get(word, word))
print(" ".join(result))
```
`MEANINGS.get(word, word)`: if the word is a key, you get its meaning; if not, the **default** is the word itself, so unknown words are left as they are. `The STAR over the river` → `the sitara over the darya`. (Real translation is much harder than this: word order, grammar and meaning all change between languages. But this is how a word list starts.)

### Day 2: Counting and tables

1. The first time a name appears, it isn't a key yet, so `counts[name]` doesn't exist: you can't add 1 to something that isn't there. `.get(name, 0)` gives 0 for a new name, so `counts.get(name, 0) + 1` is 1, and that is stored.
2.
   ```python
   counts = {}
   for ch in "banana":
       counts[ch] = counts.get(ch, 0) + 1
   ```
   `{'b': 1, 'a': 3, 'n': 2}`
3. `stock["cable"][0]` → 250 (the price). `stock["cable"][1]` → 12 (the quantity). Add 10: `stock["cable"][1] += 10`.
4. `t[0][2]` → 3. `t[1][0]` → 4. `len(t)` → 2 (rows). `len(t[0])` → 3 (columns).
5.
   ```python
   for c in range(len(t[0])):
       total = 0
       for r in range(len(t)):
           total += t[r][c]
       print(total)
   ```
   Prints 5, 7, 9.
6. `table[8][3]`. The row for 9 is at index 8, and the column for 4 is at index 3, because indexes start at 0 but the times tables start at 1.
7. It makes **one** row, and puts it in the table three times. All three "rows" are the same list, so changing one changes them all. Build the table with a loop: `grid = []`, then `for r in range(3): grid.append([0] * 3)`, so each row is a new list.

### Day 2: Homework

**1. letter-count.py**
```python
# letter-count.py: how many times each letter appears
# Written by Zarak, Week 12

sentence = input("Sentence: ")
counts = {}
for ch in sentence.lower():
    if ch.isalpha():
        counts[ch] = counts.get(ch, 0) + 1

best = ""
for ch in sorted(counts):
    print(ch, counts[ch])
    if best == "" or counts[ch] > counts[best]:
        best = ch
if best == "":
    print("No letters!")
else:
    print(f"Most common: {best} ({counts[best]} times)")
```
`Baba has a bag of stones!` → a 5, b 3, e 1, f 1, g 1, h 1, n 1, o 2, s 3, t 1; `Most common: a (5 times)`.

**2. marks-table.py**
```python
# marks-table.py: totals for each student, averages for each subject
# Written by Zarak, Week 12

NAMES = ["Zarak", "Imran", "Asad", "Hina"]
SUBJECTS = ["PF", "Maths", "English"]
marks = [
    [47, 38, 41],
    [41, 44, 36],
    [35, 30, 45],
    [49, 46, 40],
]

print(f"{'':7}", end="")
for s in SUBJECTS:
    print(f"{s:>8}", end="")
print(f"{'Total':>8}")
for r in range(len(NAMES)):
    print(f"{NAMES[r]:7}", end="")
    for c in range(len(SUBJECTS)):
        print(f"{marks[r][c]:8}", end="")
    print(f"{sum(marks[r]):8}")

print(f"{'Average':7}", end="")
for c in range(len(SUBJECTS)):
    total = 0
    for r in range(len(NAMES)):
        total += marks[r][c]
    print(f"{total / len(NAMES):8.1f}", end="")
print()
```
```
             PF   Maths English   Total
Zarak        47      38      41     126
Imran        41      44      36     121
Asad         35      30      45     110
Hina         49      46      40     135
Average    43.0    39.5    40.5
```

---

## Lab 12: expected answers

**Part 1, on paper:**
1. `stock["mouse"][0]` → **600**.
2. `stock["keyboard"][1]` → **1**.
3. The cable quantity changes from 12 to **9**; in `sold`, a new row `cable: 3`.
4. The earbuds quantity changes from 0 to **10**.
5. A new row: `smart watch: [3500, 2]`.
6. Earbuds (0), keyboard (1), mouse (2), power bank (3).

**Tests:** all as in the table in the lab. The key numbers: stock value at the start **Rs 42,750**; after the test steps, takings **Rs 5,700**, best seller **Cable (4 sold)**, stock on the shelves **Rs 62,050**.

**Extension 1 (change a price):**
```python
    elif choice == "7":
        name = input("Product: ").strip().lower()
        if name in stock:
            stock[name][0] = ask_whole("New price: ")
            print(f"  {name.title()} now costs Rs {stock[name][0]:,}")
        else:
            print(f"  We don't sell '{name}'.")
```
Why are the takings wrong after a price change? `day_report` works out the money as **today's price** × how many were sold. If 2 cables were sold at Rs 250 and the price is then changed to 300, the report says Rs 600 instead of Rs 500. The fix is to record the **money** at the moment of each sale, in a second dictionary:
```python
takings = {}     # name -> rupees taken today (next to sold = {})

# in choice 2, after money = sell(...):
                takings[name] = takings.get(name, 0) + money
```
and make the report add up `takings` instead of multiplying. Lesson: record what **happened**, not something you'll have to work out again later, because the inputs may have changed.

**Extension 2 (remove a product):**
```python
    elif choice == "8":
        name = input("Product to remove: ").strip().lower()
        if name not in stock:
            print(f"  We don't sell '{name}'.")
        elif stock[name][1] > 0:
            print(f"  There are still {stock[name][1]} on the shelf. Sell them first!")
        else:
            del stock[name]
            print(f"  {name.title()} removed.")
```
(If a product sold today is removed, `day_report` will crash looking up its price. With Extension 1's `takings` dictionary, it won't need the price at all.)

**Extension 3 (search by part of a name):**
```python
        part = input("Search: ").strip().lower()
        found = []
        for name in sorted(stock):
            if part in name:
                found.append(name.title())
        if len(found) == 0:
            print("  Nothing found.")
        else:
            print("  " + ", ".join(found))
```
`phone` → `Phone Cover`. `er` → `Charger, Phone Cover, Power Bank`.

**Extension 4 (the week's table):** keep `ITEMS = sorted(stock)` and `week = []` before the loop. At close: `today = []`, then `for name in ITEMS: today.append(sold.get(name, 0))`, then `week.append(today)`. Printing and totals are exactly as in Day 2, Part 4.

---

## Day 4: Practice answers

### Section A: Predict

1. `7 3 1`
2. `3 70`
3. `13 True False` (3 + 10; `"b"` is a key; 5 is a value, not a key).
4. `{'h': 1, 'e': 1, 'l': 2, 'o': 1}`
5. `7 3 15 3`
6.
   ```
   x
   yy
   ```

### Section B: Tuples

**7.**
```python
def divide(a, b):
    return a // b, a % b


pens, left = divide(17, 5)
print(f"{pens} full pens and {left} left over")
```
(Python has this already, called `divmod(17, 5)`. Now you know how it works.)

**8.**
```python
flock = [("Torn Ear", 6), ("Spotty", 3), ("Old Grey", 9), ("Little One", 1)]
oldest = flock[0]
for name, age in flock:
    if age > oldest[1]:
        oldest = (name, age)
print(oldest[0], oldest[1])
```

**9.**
```python
def stats(nums):
    total = sum(nums)
    return total, total / len(nums), min(nums), max(nums)


total, avg, low, high = stats([4, 8, 15, 16, 23, 42])
print(total, avg, low, high)       # 108 18.0 4 42
```

**10.**
```python
products = [("Charger", 900), ("Cable", 250), ("Mouse", 600), ("Headphones", 1200)]
flipped = []
for name, price in products:
    flipped.append((price, name))
flipped.sort()
for price, name in flipped:
    print(f"{name:12} Rs {price:,}")
```
```
Cable        Rs 250
Mouse        Rs 600
Charger      Rs 900
Headphones   Rs 1,200
```
Tuples are compared by their first item, so putting the price **first** makes `sort()` sort by price. Each name travels with its price: no swapping of two lists, no `sort_by_price`. (This trick is used by real programmers all the time.)

### Section C: Dictionaries

**11.**
```python
MENU = {"chai": 60, "paratha": 80, "omelette": 120, "samosa": 40}

for item in sorted(MENU):
    print(f"{item:10} Rs {MENU[item]}")

item = input("What would you like? ").strip().lower()
if item in MENU:
    print(f"{item.title()}: Rs {MENU[item]}")
else:
    print("Not on the menu")
```

**12.**
```python
total = 0
item = input("Item (or done): ").strip().lower()
while item != "done":
    if item in MENU:
        total += MENU[item]
    else:
        print("Not on the menu")
    item = input("Item (or done): ").strip().lower()
print(f"Total: Rs {total}")
```
`chai`, `Paratha`, `paratha`, `pizza` → 60 + 80 + 80 = `Total: Rs 220`.

**13.**
```python
NUMBER_WORDS = {"0": "zero", "1": "one", "2": "two", "3": "three", "4": "four",
                "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine"}


def say_digits(number):
    words = []
    for ch in number:
        words.append(NUMBER_WORDS[ch])
    return " ".join(words)
```
The keys are **strings** (`"3"`, not `3`), because looping over the string `"305"` gives the characters `"3"`, `"0"`, `"5"`.

**14.**
```python
def invert(d):
    result = {}
    for key, value in d.items():
        result[value] = key
    return result
```
If two keys had the same value (say `{"pani": "water", "aab": "water"}`), the inverted dictionary would set the key `"water"` **twice**, and the second would replace the first: one of the words would be lost. Inverting only works safely when every value is different.

**15.**
```python
def grade(mark):
    if mark >= 80:
        return "A"
    elif mark >= 65:
        return "B"
    elif mark >= 50:
        return "C"
    else:
        return "F"


marks = [85, 72, 45, 90, 66, 55, 78, 81, 40, 69]
counts = {}
for m in marks:
    g = grade(m)
    counts[g] = counts.get(g, 0) + 1
for g in sorted(counts):
    print(g, counts[g])
```
`A 3`, `B 4`, `C 1`, `F 2`.

**16.**
```python
def most_common_word(sentence):
    counts = {}
    for word in sentence.lower().split():
        counts[word] = counts.get(word, 0) + 1
    best = ""
    for word, n in counts.items():
        if best == "" or n > counts[best]:
            best = word
    return best, counts[best]
```
`most_common_word("The cat and the dog and THE bird")` → `('the', 3)`. (An empty sentence would crash at `counts[best]`, because `best` would still be `""`. Can you add a check?)

### Section D: Tables

**17.**
```python
grid = []
for r in range(3):
    grid.append([0] * 4)
grid[1][2] = 5
for row in grid:
    print(row)
```
```
[0, 0, 0, 0]
[0, 0, 5, 0]
[0, 0, 0, 0]
```

**18.**
```python
for r in range(len(DAYS)):
    print(DAYS[r], sum(milk[r]))

best = 0
best_total = 0
for c in range(len(COWS)):
    total = 0
    for r in range(len(DAYS)):
        total += milk[r][c]
    print(COWS[c], total)
    if total > best_total:
        best = c
        best_total = total
print("Best cow:", COWS[best], best_total)
```
Mon 12, Tue 12, Wed 11, Thu 14, Fri 13. Gori 24, Kali 15, Bhuri 23. `Best cow: Gori 24`.

**19.**
```python
def biggest_cell(table):
    best = (table[0][0], 0, 0)
    for r in range(len(table)):
        for c in range(len(table[r])):
            if table[r][c] > best[0]:
                best = (table[r][c], r, c)
    return best
```

**20.**
```python
def print_board(board):
    for r in range(3):
        print(" " + board[r][0] + " | " + board[r][1] + " | " + board[r][2])
        if r < 2:
            print("---+---+---")


def wins_row(board, mark):
    for row in board:
        if row[0] == mark and row[1] == mark and row[2] == mark:
            return True
    return False


board = []
for r in range(3):
    board.append([" "] * 3)
board[1][0] = "X"
board[1][1] = "X"
board[1][2] = "X"
board[0][2] = "O"
print_board(board)
print(wins_row(board, "X"), wins_row(board, "O"))     # True False
```
Extra: a column `c` wins if `board[0][c] == board[1][c] == board[2][c] == mark`; the diagonals are `board[0][0], board[1][1], board[2][2]` and `board[0][2], board[1][1], board[2][0]`.

**21.**
```python
def flip(table):
    result = []
    for c in range(len(table[0])):
        new_row = []
        for r in range(len(table)):
            new_row.append(table[r][c])
        result.append(new_row)
    return result
```

### Section E: Debug it

**22.** The first letter, `"b"`, isn't a key yet, so `counts["b"] += 1` tries to add 1 to a value that doesn't exist: `KeyError`. Fix with the counting pattern:
```python
    counts[ch] = counts.get(ch, 0) + 1
```
Result: `{'b': 1, 'a': 3, 'n': 2}`.

**23.** A `for` loop over a dictionary gives only the **keys**. So `name, price = "chai"` tries to unpack a 4-letter string into 2 variables: "too many values". Fix: loop over `.items()`, which gives `(key, value)` pairs.
```python
for name, price in prices.items():
    print(name, price)
```

### Section F: Challenges

**24.**
```python
words = ["listen", "silent", "enlist", "stone", "notes", "tones", "onset", "baba", "tinsel"]
groups = {}
for word in words:
    key = "".join(sorted(word))
    if key in groups:
        groups[key].append(word)
    else:
        groups[key] = [word]

for key, group in groups.items():
    if len(group) > 1:
        print(", ".join(group))
```
A dictionary whose values are **lists** that grow: a very common pattern for **grouping** things (all the sheep of each colour, all the students in each class).

**25.**
```python
def mine_numbers(field):
    rows = len(field)
    cols = len(field[0])
    result = []
    for r in range(rows):
        line = ""
        for c in range(cols):
            if field[r][c] == "*":
                line += "*"
            else:
                count = 0
                for dr in [-1, 0, 1]:
                    for dc in [-1, 0, 1]:
                        rr = r + dr
                        cc = c + dc
                        if 0 <= rr < rows and 0 <= cc < cols and field[rr][cc] == "*":
                            count += 1
                line += str(count)
        result.append(line)
    return result
```
The edge check matters twice: without it, row −1 would **not** crash, but quietly wrap round to the **last** row (index −1), and count mines on the other side of the field. A wrong answer with no error, again!

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. (b) 2. (c) 3. (b) 4. (b) 5. (a) 6. (b) 7. (d) 8. (b)

### Part B

**9.** (2 marks: 1 for `Spotty 4` staying first, 1 for `Bahar 2` added at the end)
```
Spotty 4
Gul 5
Bahar 2
```
Changing `Spotty` doesn't move it; the new key `Bahar` goes at the end.

**10.** (2 marks: 1 for the dictionary, 1 for the 3)
```
{'a': 3, 'b': 2, 'c': 1} 3
```

**11.** (3 marks, 1 each)
(a) **5** (row 1, column 2).
(b) `IndexError`: there are only 2 rows (indexes 0 and 1), so there is no row 2.
(c) `3 7 11 ` (the column totals: 2 + 1, 4 + 3, 6 + 5).

**12.** (3 marks: 1 for starting with `{}`, 1 for the loop pairing `names[i]` with `prices[i]`, 1 for returning the dictionary)
```python
def to_dict(names, prices):
    """Turn two parallel lists into one dictionary."""
    result = {}
    for i in range(len(names)):
        result[names[i]] = prices[i]
    return result
```

### Part C (6 marks)

```python
# election.py: count the votes and find the winner
# Written by Zarak, Week 12

def count_votes(votes):
    """Return a dictionary: name -> number of votes."""
    counts = {}
    for name in votes:
        counts[name] = counts.get(name, 0) + 1
    return counts


def winner(counts):
    """Return the name with the most votes, and its number of votes."""
    best = ""
    for name, n in counts.items():
        if best == "" or n > counts[best]:
            best = name
    return best, counts[best]


# ----- Main program -----
votes = []
vote = input("Vote (or done): ").strip().title()
while vote != "Done":
    votes.append(vote)
    vote = input("Vote (or done): ").strip().title()

if len(votes) == 0:
    print("No votes.")
else:
    counts = count_votes(votes)
    for name in sorted(counts):
        print(f"{name:6} {'*' * counts[name]} {counts[name]}")
    name, n = winner(counts)
    print(f"Winner: {name} with {n} votes")
```

**Marking (6):**

| Mark | For |
|---|---|
| 1 | Two comment lines at the top; the program runs |
| 1 | `count_votes` returns the right dictionary (the counting pattern, or `if`/`else`) |
| 1 | `winner` returns **two** values, and they're unpacked |
| 1 | The `done` loop works with any capitals, and `.strip().title()` makes `laila`, `LAILA` and ` Laila` one person |
| 1 | Names printed A–Z with stars and counts, lined up |
| 1 | `No votes.` when there are none (no crash) |

(Checking `vote.lower() != "done"` before `.title()` is also fine.)
