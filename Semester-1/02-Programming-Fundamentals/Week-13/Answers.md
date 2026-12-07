# Programming Week 13: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. File programs can be written in many correct ways. If yours gives the right answer, **and the file looks right in Notepad**, it's correct. Your dates will be different from the ones here: they're whatever day you ran the program.

---

## Revision questions

### Day 1: Writing and reading files

1. While it runs, a program keeps its data in **RAM** (memory), which is wiped when the program ends or the power goes off. To remember, it must write the data into a **file** on the disk (storage), and read it back next time.
2. `"w"` **wipes** the file and writes it fresh; `"a"` keeps everything and adds to the **end**. Baba's book needs `"a"`: every evening adds a line, and the old evenings must never be lost.
3. `with` closes the file **automatically** at the end of the block, even if something goes wrong inside it. With `open` and `close`, it's easy to forget `close`, and then the data may not be fully saved.
4. `4545`, on one line: `write` doesn't add a new line. To put each on its own line: `f.write("45\n")`.
5. Every line ends with `\n`. Without `.strip()`, printing it gives an extra empty line, comparing it fails (`"done\n"` is not `"done"`), and keys in a dictionary would have `\n` stuck to them.
6.
   ```python
   nums = []
   with open("marks.txt") as f:
       for line in f:
           nums.append(int(line.strip()))
   print(sum(nums))
   ```
7. `FileNotFoundError`, and the program stops. Check first with `import os` and `os.path.exists("marks.txt")`.

### Day 1: Homework

**1. learning-diary.py**
```python
# learning-diary.py: one line a day about what I learned
# Written by Zarak, Week 13

from datetime import date

DIARY = "diary.txt"

entry = input("What did you learn today? ").strip()
with open(DIARY, "a") as f:
    f.write(f"{date.today()} {entry}\n")

print()
number = 1
with open(DIARY) as f:
    for line in f:
        print(f"{number}. {line.strip()}")
        number += 1
```
(An f-string turns `date.today()` into text by itself, so `str()` isn't needed here.)

**2. shahzeb-words.py**
```python
# shahzeb-words.py: Shahzeb's dictionary, which remembers new words
# Written by Zarak, Week 13

import os

WORDS_FILE = "words.txt"

words = {}
if os.path.exists(WORDS_FILE):
    with open(WORDS_FILE) as f:
        for line in f:
            line = line.strip()
            if line == "":
                continue
            word, meaning = line.split("=")
            words[word] = meaning
print(f"I know {len(words)} Shahzeb words.")

word = input("Shahzeb word (or done): ").strip().lower()
while word != "done":
    if word in words:
        print(f"  {word} means {words[word]}")
    else:
        meaning = input(f"  I don't know '{word}'. What does it mean? (Enter to skip) ").strip()
        if meaning != "":
            words[word] = meaning
            with open(WORDS_FILE, "a") as f:
                f.write(f"{word}={meaning}\n")
            print("  Saved!")
    word = input("Shahzeb word (or done): ").strip().lower()
```
Run 1: add `gulgul` = `biscuit` and `bobo` = `cat`. Run 2 says `I know 2 Shahzeb words.`, and `bobo` → `bobo means cat`. Each new word is appended **the moment** it's added, so even a power cut can't lose it. (Promise to Laila: kept.)

### Day 2: CSV files and GitHub

1. *Comma-separated values.* It's plain text with a very simple rule (commas between values, one row per line), so any program, in any country, from any company, can read and write it.
2. The header is the first line, with the **names** of the columns. It's a label, not data: if the reading code tried to treat `product,price,qty` as a product, `int("price")` would crash.
3. It reads **one** line (here, the header). The `for line in f:` loop then carries on from the **next** line, so the header is skipped.
4. `name, price, qty = line.strip().split(",")`, then `price = int(price)` and `qty = int(qty)`.
5. People editing CSV files often leave an empty line, especially at the end. `"".split(",")` gives `['']`: one value, not three, so the unpacking would crash.
6. The line splits into **too many** pieces, and unpacking crashes with `ValueError: too many values to unpack`. Simple rule: no commas inside values. (Real CSV uses quotes, and Python's `csv` module understands them.)
7. **Load** at the start (or use starting data on the first run); **work** with the data in memory; **save** after every change (or at the end).

### Day 2: Homework

**1. class-csv.py**
```python
# class-csv.py: save a class to CSV, then load it and study it
# Written by Zarak, Week 13

FILE = "class.csv"

with open(FILE, "w") as f:
    f.write("name,mark\n")
    name = input("Name (or done): ").strip()
    while name.lower() != "done":
        mark = int(input(f"Mark for {name}: "))
        f.write(f"{name},{mark}\n")
        name = input("Name (or done): ").strip()

total = 0
count = 0
top_name = ""
top_mark = -1
with open(FILE) as f:
    f.readline()
    for line in f:
        name, mark = line.strip().split(",")
        mark = int(mark)
        total += mark
        count += 1
        if mark > top_mark:
            top_name = name
            top_mark = mark

if count == 0:
    print("No students.")
else:
    print(f"Class average: {total / count:.1f}")
    print(f"Top student: {top_name} ({top_mark})")
```
`Zarak 85`, `Imran 72`, `Hina 90` → `Class average: 82.3`, `Top student: Hina (90)`.

**2. milk-csv.py**
```python
# milk-csv.py: Bibi's milk table, saved and loaded as CSV
# Written by Zarak, Week 13

DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]
COWS = ["Gori", "Kali", "Bhuri"]
milk = [
    [4, 3, 5],
    [5, 3, 4],
    [4, 2, 5],
    [6, 3, 5],
    [5, 4, 4],
]

with open("milk.csv", "w") as f:
    f.write("day,gori,kali,bhuri\n")
    for r in range(len(DAYS)):
        f.write(f"{DAYS[r]},{milk[r][0]},{milk[r][1]},{milk[r][2]}\n")

totals = [0, 0, 0]
with open("milk.csv") as f:
    f.readline()
    for line in f:
        day, a, b, c = line.strip().split(",")
        totals[0] += int(a)
        totals[1] += int(b)
        totals[2] += int(c)

for i in range(len(COWS)):
    print(COWS[i], totals[i])
```
Gori 24, Kali 15, Bhuri 23. In the spreadsheet, a SUM down each column (for example `=SUM(B2:B6)`) gives the same three numbers. (Careful: if you **save** the spreadsheet as CSV with your new Total column, the Python program will crash, because `day, a, b, c = ...` expects exactly four values per line. That's why the homework says to load the **original** file. Exercise 16 in Day 4 shows a way to read columns that doesn't break so easily.)

---

## Lab 13: expected answers

**Part 1:**
1. `stock.csv` is the shelf **now**: only the latest numbers matter, so each save replaces the whole file. The log is a **history**: every sale must be kept forever, so new sales are added to the end.
2. `sold` lived in memory, so a power cut (or closing the program) lost it, and the report was wrong. The log is on the disk, and saved after every sale, so the report built from it is always complete, even after a restart.
3. Start from `START_STOCK`, and save it straight away, so `stock.csv` exists from then on. The log doesn't need to exist yet: `read_sales` returns `[]`, and `log_sale` makes the file (with its header) at the first sale.

**Tests:** as in the two tables in the lab. After Run 1 and the "power cut", `stock.csv` has cable 9, mouse 0, earbuds 10, and the log has 2 sales. Step 11: takings **Rs 3,750**, best seller **Cable (3 sold)**. With the faked days, the history shows Rs 2,800, Rs 2,800, and today's Rs 3,750.

**Extension 1 (any day's report):**
```python
    elif choice == "7":
        day = input("Which day? (like 2026-12-07) ").strip()
        day_report(read_sales(SALES_LOG), day)
```

**Extension 2 (best seller of all time):**
```python
        count = {}
        money = {}
        for day, name, qty, rupees in read_sales(SALES_LOG):
            count[name] = count.get(name, 0) + qty
            money[name] = money.get(name, 0) + rupees
```
then "biggest so far" over each dictionary. With the test data, the most sold is **cable** (7), but the most money is **power bank** (Rs 2,800). Cheap things sell often; expensive things earn more each time. Uncle needs both answers.

**Extension 3 (a backup):**
```python
def save_stock(stock, filename):
    """Save the stock to a CSV file, keeping the old one as a backup."""
    if os.path.exists(filename):
        with open(filename) as f:
            old = f.read()
        with open("stock-backup.csv", "w") as f:
            f.write(old)
    with open(filename, "w") as f:
        ...                              # the same as before
```

**Extension 4:** price changes and new products made in the spreadsheet are loaded. A letter in the qty column (like `1O`) crashes `load_stock` with a `ValueError` from `int()`, and the program can't start at all. (That's Chapter 65's story, and next week's lesson.)

---

## Day 4: Practice answers

### Section A: Predict

1. ```
   onetwo
   three

   ```
   (`"one"` had no `\n`, so `"two"` continued on the same line. The empty line at the end comes from the file's last `\n` plus `print`'s own.)
2. ```
   line 2
   end

   ```
   (`"w"` wiped the file each time round, so only `line 2` survived; then `"a"` added `end`.)
3. `['cable', '250', '12']` (strings, not numbers).
4. `30`
5. `2` (the header was read by `readline`, so the loop sees two lines).
6. `True False`. Strings compare character by character. The dates have the same length and the year, then the month, then the day, so they compare correctly (`...-09` vs `...-10`: `0` comes before `1`). But `"9"` and `"10"`: the first characters are `9` and `1`, and `1` comes first, so `"10"` is **smaller**. As text, `"10" < "9"`. That's one reason to `int()` numbers read from a file before comparing them.

### Section B: Text files

**7.**
```python
with open("names.txt", "w") as f:
    for i in range(5):
        name = input("Name: ").strip()
        f.write(name + "\n")

number = 1
with open("names.txt") as f:
    for line in f:
        print(f"{number}. {line.strip()}")
        number += 1
```

**8.**
```python
def file_stats(filename):
    lines = 0
    words = 0
    chars = 0
    with open(filename) as f:
        for line in f:
            lines += 1
            words += len(line.split())
            chars += len(line.strip())
    return lines, words, chars
```
`(2, 7, 37)`: 17 characters in `Hello from Buner!` and 20 in `Baba has 45 animals.`.

**9.**
```python
# todo.py: a to-do list that remembers
# Written by Zarak, Week 13

import os

TODO = "todo.txt"

while True:
    print()
    choice = input("1. Show   2. Add   3. Quit: ").strip()
    if choice == "1":
        if os.path.exists(TODO):
            number = 1
            with open(TODO) as f:
                for line in f:
                    print(f"  {number}. {line.strip()}")
                    number += 1
        else:
            print("  Nothing to do!")
    elif choice == "2":
        task = input("  New task: ").strip()
        with open(TODO, "a") as f:
            f.write(task + "\n")
    elif choice == "3":
        break
```

**10.**
```python
import os

FILE = "highscore.txt"

score = int(input("Today's score: "))
if os.path.exists(FILE):
    with open(FILE) as f:
        best = int(f.read().strip())
else:
    best = -1

if score > best:
    with open(FILE, "w") as f:
        f.write(f"{score}\n")
    print("New high score!")
else:
    print(f"The high score is still {best}.")
```
`best = -1` when there's no file means **any** first score is a new high score. Test: 70 (new), 85 (new), 60 (`still 85`).

**11.**
```python
with open("hello.txt") as src:
    with open("hello-upper.txt", "w") as dst:
        for line in src:
            dst.write(line.upper())
```
`HELLO FROM BUNER!` and `BABA HAS 45 ANIMALS.`

### Section C: CSV

**12.**
```python
MENU = {"chai": 60, "paratha": 80, "omelette": 120, "samosa": 40}
with open("menu.csv", "w") as f:
    f.write("item,price\n")
    for item, price in MENU.items():
        f.write(f"{item},{price}\n")
```

**13.**
```python
menu = {}
with open("menu.csv") as f:
    f.readline()
    for line in f:
        item, price = line.strip().split(",")
        menu[item] = int(price)
print(menu == MENU)       # True
```
(Forget the `int()`, and the round trip gives `False`: `"60"` is not `60`.)

**14.**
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


total = 0
count = 0
with open("class.csv") as f:
    f.readline()
    for line in f:
        name, mark = line.strip().split(",")
        mark = int(mark)
        print(f"{name:8}{mark:4}  {grade(mark)}")
        total += mark
        count += 1
print(f"Average: {total / count:.1f}")
```
Zarak 85 A, Imran 72 B, Asad 45 F, Hina 90 A, Bilal 66 B; `Average: 71.6`.

**15.**
```python
with open("stock.csv") as src:
    with open("low-stock.csv", "w") as dst:
        dst.write(src.readline())          # copy the header
        for line in src:
            name, price, qty = line.strip().split(",")
            if int(qty) <= 3:
                dst.write(line)
```
Writing `line` itself (not a new f-string) copies the row exactly as it was, `\n` included.

**16.**
```python
with open("milk.csv") as f:
    names = f.readline().strip().split(",")[1:]
    totals = [0] * len(names)
    for line in f:
        parts = line.strip().split(",")
        for c in range(len(names)):
            totals[c] += int(parts[c + 1])

for c in range(len(names)):
    print(names[c].title(), totals[c])
```
`Gori 24`, `Kali 15`, `Bhuri 23`. Add a fourth cow to the file (a new column), and the program still works without any change: that's why we read the names from the header.

**17.**
```python
def add_sales(filename, totals):
    with open(filename) as f:
        f.readline()
        for line in f:
            product, qty = line.strip().split(",")
            totals[product] = totals.get(product, 0) + int(qty)


totals = {}
add_sales("faheem.csv", totals)
add_sales("uncle.csv", totals)
with open("total.csv", "w") as f:
    f.write("product,qty\n")
    for product in sorted(totals):
        f.write(f"{product},{totals[product]}\n")
```

### Section D: Programs that remember

**18.**
```python
import os

COUNTER = "counter.txt"

if os.path.exists(COUNTER):
    with open(COUNTER) as f:
        runs = int(f.read().strip())
else:
    runs = 0
runs += 1
with open(COUNTER, "w") as f:
    f.write(f"{runs}\n")
print(f"This program has run {runs} times.")
```

**19.**
```python
# phone-book.py, version 2: the book remembers
# Written by Zarak, Week 13

import os

BOOK_FILE = "phone-book.csv"


def save_book(book):
    """Save the whole phone book to BOOK_FILE."""
    with open(BOOK_FILE, "w") as f:
        f.write("name,number\n")
        for name in sorted(book):
            f.write(f"{name},{book[name]}\n")


def load_book():
    """Return the phone book from BOOK_FILE, or an empty one."""
    book = {}
    if os.path.exists(BOOK_FILE):
        with open(BOOK_FILE) as f:
            f.readline()
            for line in f:
                line = line.strip()
                if line == "":
                    continue
                name, number = line.split(",")
                book[name] = number
    return book


book = load_book()
print(f"{len(book)} people in the book.")

name = input("Name (or done): ").strip().title()
while name != "Done":
    if name in book:
        print(f"  {name}: {book[name]}")
    else:
        print("  Not in my book.")
        answer = input("  Add them? (y/n) ").strip().lower()
        if answer == "y":
            book[name] = input("  Number: ").strip()
            save_book(book)
            print(f"  Added {name}.")
    name = input("Name (or done): ").strip().title()
```
(If you want last week's five starting names, use them in `load_book` when the file doesn't exist.)

**20.**
```python
def save_table(table, filename):
    with open(filename, "w") as f:
        for row in table:
            words = []
            for x in row:
                words.append(str(x))
            f.write(",".join(words) + "\n")


def load_table(filename):
    table = []
    with open(filename) as f:
        for line in f:
            row = []
            for x in line.strip().split(","):
                row.append(int(x))
            table.append(row)
    return table
```
`load_table("chart.csv") == chart` → `True`.

**21.**
```python
days = 0
bad_days = 0
total_missing = 0
worst_day = ""
worst = 0
with open("flock-log.txt") as f:
    for line in f:
        day, went, came = line.split()
        missing = int(went) - int(came)
        days += 1
        total_missing += missing
        if missing > 0:
            bad_days += 1
        if missing > worst:
            worst = missing
            worst_day = day

print(f"{days} days, {bad_days} with missing animals, {total_missing} missing in all.", end=" ")
if worst > 0:
    print(f"Worst day: {worst_day} ({worst} missing).")
else:
    print("Never a bad day!")
```

### Section E: Debug it

**22.** `line` is a **string** (`"5\n"`) and `total` is an **int**: Python can't add them. Fix: `total += int(line.strip())`. (Remember: everything read from a file is text.)

**23.** Mode `"w"` **wipes** the file every time the program runs, so only the latest entry survives. A diary must **append**: `open("diary.txt", "a")`. One letter, and every earlier day was being destroyed without any warning.

### Section F: Challenges

**24.**
```python
counts = {}
with open("story.txt") as f:
    for line in f:
        for word in line.lower().split():
            word = word.strip(".,!?")
            if word != "":
                counts[word] = counts.get(word, 0) + 1

pairs = []
for word, n in counts.items():
    pairs.append((n, word))
pairs.sort()
pairs.reverse()
for n, word in pairs[:5]:
    print(word, n)
```
```
the 6
sheep 4
baba 3
every 2
evening 2
```
Four words appear twice (`come`, `counts`, `evening`, `every`). When counts are equal, tuples are compared by the **word**, so after `reverse()` the ties come in reverse A–Z order. Any two of them are a correct answer.

**25.**
```python
def split_csv_line(line):
    parts = []
    current = ""
    in_quotes = False
    for ch in line:
        if ch == '"':
            in_quotes = not in_quotes
        elif ch == "," and not in_quotes:
            parts.append(current)
            current = ""
        else:
            current += ch
    parts.append(current)
    return parts
```
The flag remembers whether we're **inside** quotes. Inside, a comma is just a character; outside, it ends a value. (The real `csv` module also handles a quote **inside** a quoted value, written `""`. Try to imagine how!)

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. (c) 2. (b) 3. (c) 4. (c) 5. (b) 6. (b) 7. (b) 8. (c)

### Part B

**9.** (2 marks: 1 for `BaharSpotty` on one line, 1 for everything else right)
```
Gul
BaharSpotty
```
`"Bahar"` had no `\n`, so the appended `"Spotty"` continued on the same line.

**10.** (2 marks: 1 for the header, 1 for the list of **strings**)
```
product,qty | ['cable', '9']
```

**11.** (3 marks, 1 each)
- In a power cut, the program never reaches "Close", so nothing is saved: every sale and delivery since it started is **lost**, and next time it loads the old stock.
- The lab's version **saves after every change** (every sale and every delivery), so a power cut loses at most the one action in progress.
- The stock file holds only the **latest** state, so each save replaces it (`"w"`). The log is a **history** of every sale, which must never be lost, so new sales are added to the end (`"a"`).

**12.** (3 marks: 1 for opening and looping over lines, 1 for `strip` and skipping empty lines, 1 for `int` and returning the list)
```python
def read_numbers(filename):
    """Return a list of the whole numbers in a file, one per line."""
    nums = []
    with open(filename) as f:
        for line in f:
            line = line.strip()
            if line != "":
                nums.append(int(line))
    return nums
```

### Part C (6 marks)

```python
# milk-record.py: Bibi's milk record, kept in a file
# Written by Zarak, Week 13

import os

LOG = "milk-log.csv"
COWS = ["Gori", "Kali", "Bhuri"]


def add_day(filename, day, litres):
    """Append one day's milk (a list of 3 numbers) to the log."""
    new_file = not os.path.exists(filename)
    with open(filename, "a") as f:
        if new_file:
            f.write("day,gori,kali,bhuri\n")
        f.write(f"{day},{litres[0]},{litres[1]},{litres[2]}\n")


def read_log(filename):
    """Return the log as a 2D list: one row of 3 whole numbers per day."""
    table = []
    with open(filename) as f:
        f.readline()
        for line in f:
            line = line.strip()
            if line == "":
                continue
            parts = line.split(",")
            table.append([int(parts[1]), int(parts[2]), int(parts[3])])
    return table


# ----- Main program -----
day = input("Day: ").strip()
litres = []
for cow in COWS:
    litres.append(int(input(f"Litres from {cow}: ")))
add_day(LOG, day, litres)

table = read_log(LOG)
print(f"Days recorded: {len(table)}")
for c in range(len(COWS)):
    total = 0
    for row in table:
        total += row[c]
    print(f"{COWS[c]:6} {total} litres")
```

**Marking (6):**

| Mark | For |
|---|---|
| 1 | Two comment lines at the top; the program runs |
| 1 | `add_day` **appends** (`"a"`) one correct line |
| 1 | The header is written **only** when the file is new (exactly 4 lines after 3 runs) |
| 1 | `read_log` skips the header and returns rows of **whole numbers** |
| 1 | Days recorded and each cow's total are right after the third run (3; 13, 8, 14) |
| 1 | Clear names, docstrings, a constant for the file name, neat output |
