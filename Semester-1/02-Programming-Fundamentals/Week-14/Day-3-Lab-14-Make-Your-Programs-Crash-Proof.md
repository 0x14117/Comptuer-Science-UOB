# Programming Week 14, Day 3: Lab 14: Make Your Programs Crash-Proof

**Type:** Lab (break it, then fix it, then test it)
**Time:** about 2 hours 15 minutes
**You need:** Thonny, your `Programming\Week-14` folder, last week's `stock.py`, Notepad, a spreadsheet program, notebook

---

## Hello, programmer

Today you're going to attack your own program, and then defend it. First you'll play the worst user in the world against last week's stock manager, and write down every way you can make it crash. Then you'll fix every one of them: bad lines in files, words where numbers should be, a file that's locked by a spreadsheet. Finally you'll write **tests**, so the fixes stay fixed.

And you'll do one more thing that real programmers do all the time: move the functions into their **own file**, so they can be tested on their own.

## Yesterday, today, tomorrow

- **Yesterday:** `assert`, test files, edges, `raise`, clean code.
- **Today (Lab 14):** a "break it" hunt; `shop_tools.py`; files that survive bad lines; a sale that raises its own errors; `test_shop_tools.py`.
- **Tomorrow:** 25 practice exercises on exceptions, testing and clean code.

## Our story: The breaking game (Programming, Chapter 68)

On Wednesday, Zarak gave Faheem a strange job.

"Break it," he said, pointing at the stock manager. "Try everything. Type rubbish. Mess up the files. Every time you make it crash, I'll give you ten rupees."

Faheem looked at Uncle. Uncle shrugged. "It's his money."

Faheem cracked his knuckles.

In the first ten minutes, he typed `two` for a quantity (the program asked again: no money), `-5` (asked again), and the name of his favourite cricketer as a product (`We don't sell...`: no money). Faheem frowned. This was harder than he'd thought.

Then he opened `stock.csv` in Notepad and typed `1O` instead of `10`, just as he'd done by accident on Friday. He saved it, and started the program. Red writing. "Ten rupees!"

He deleted a comma from another line. Red writing. "Twenty!"

Then he did something Zarak hadn't thought of. He opened `stock.csv` in the spreadsheet, **left it open**, went back to the program, and sold a cable.

```
PermissionError: [Errno 13] Permission denied: 'stock.csv'
```

"Thirty!" said Faheem, delighted. "Why did that happen?"

Zarak stared at it. "Windows won't let two programs change the same file at the same time. The spreadsheet had it locked." He handed over the money. "That's a real one. Uncle does that every Saturday. You've just saved the shop from a crash next week."

By lunchtime, Faheem had earned sixty rupees, and Zarak had a list of six crashes in his notebook. He looked at the list with something like gratitude.

"You know what you are, Faheem? You're a **tester**. In big companies, people get paid a salary to do what you just did."

Faheem counted his sixty rupees. "A salary," he said thoughtfully. "For breaking things."

> **Big question for you:** Faheem was paid for finding faults, and Zarak was **grateful**. Most people don't enjoy having their mistakes pointed out. But someone who finds your mistakes before they hurt anyone is doing you a favour. How do you usually react when someone points out a mistake in your work? How could you thank a "tester" in your life, instead of being annoyed?

---

## Today's goals

1. Break a program on purpose, and record every crash.
2. Move a program's functions into their own **module**, so they can be tested.
3. Make file loading **survive** bad lines, without losing them.
4. Handle a file that's **locked** by another program.
5. Make a function **raise** its own errors, and catch them in the menu.
6. Write a test file, and run the attacks again: no crashes.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `except ValueError:` / `bad_lines.append(f"line {line_number}: {line}")`

---

## Part 1: Break it! (20 minutes)

Copy last week's `stock.py`, `stock.csv` and `sales-log.csv` into your `Week-14` folder. Run `stock.py` and try every attack in this table. After each crash, put the files back the way they were. Fill in the last column:

| # | Attack | Crash? Which exception? |
|---|---|---|
| 1 | Sell: quantity `two` | |
| 2 | Sell: quantity `-5`, then `0` | |
| 3 | Sell: a product you don't stock | |
| 4 | In Notepad, change one qty in `stock.csv` to `1O` (letter O), then start | |
| 5 | In Notepad, delete the last comma on one line of `stock.csv`, then start | |
| 6 | Open `stock.csv` in your spreadsheet, **leave it open**, then sell something | |
| 7 | In Notepad, put a word in the money column of `sales-log.csv`, then choose 4 | |

You should find that 1, 2 and 3 are already safe (thanks to `ask_whole` and the checks in the menu), and that 4, 5, 6 and 7 all crash:

- 4: `ValueError: invalid literal for int() with base 10: '1O'`
- 5: `ValueError: not enough values to unpack (expected 3, got 2)`
- 6: `PermissionError: [Errno 13] Permission denied: 'stock.csv'` (on Windows)
- 7: `ValueError: invalid literal for int()...`

Four ways to stop Uncle's shop. Let's close all four.

---

## Part 2: The tools in their own file (15 minutes)

To **test** the functions, a test file must `import` them. But if the test file imports `stock.py`, Python runs the **whole** file, including the menu, which sits and waits for a choice. Your tests would never run.

The answer: split the program in two, as you did with `toolbox.py` in Week 7.

- **`shop_tools.py`**: only the functions (the tools). No menu.
- **`stock.py`**: only the constants and the main program, which imports the tools.
- **`test_shop_tools.py`**: tests, which import the tools.

This is called **decomposition** **[N1]**: breaking a big program into parts, each with one job. You'll do much more of it next week.

Make `shop_tools.py` now. Start with this, and the functions from the next three parts:

```python
# shop_tools.py: the functions for Uncle's stock manager
# Written by Zarak, Week 14

import os

LOW_STOCK = 3
```

Then copy `log_sale`, `show_stock`, `day_report` and `history` from last week's `stock.py` into it, **unchanged**.

---

## Part 3: Files that survive bad lines (25 minutes)

Here's the new `load_stock`. Read it carefully: it's the heart of today.

```python
def load_stock(filename):
    """Load a stock dictionary from a CSV file.
    Return two things: the stock, and a list of the bad lines that were
    skipped (each like "line 3: headphones,1200,1O"). Never crashes."""
    stock = {}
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
                name, price, qty = line.split(",")
                stock[name] = [int(price), int(qty)]
            except ValueError:
                bad_lines.append(f"line {line_number}: {line}")
    return stock, bad_lines
```

- The `try` covers just the two lines that can fail: the **unpacking** (wrong number of commas, attack 5) and the **`int`s** (`1O`, attack 4). Both raise `ValueError`.
- A bad line is **not** added to `stock`. Instead, it's remembered in `bad_lines`, with its line number, so a person can find it.
- `line_number` counts from 1 (the header), so the first data line is line 2, the same number Notepad shows (bottom of the window: *Ln 2*).
- The function returns **two** values (Week 12): the good stock, and the list of problems.

### Don't lose the bad lines!

There's a hidden danger. If `headphones,1200,1O` is skipped, the headphones aren't in `stock`. The next time the program **saves** `stock.csv`, the headphones line **disappears** from the file for ever. The program would quietly destroy Uncle's data, which is worse than crashing!

So the main program (Part 6) will save the bad lines to a separate file, `stock-problems.txt`, before anything else happens. Like Baba's book: draw a line through the mistake, but keep it readable.

### The sales log, too

Do the same for `read_sales` (attack 7). It can just **warn** and skip: it only ever **reads** the log, and never rewrites it, so nothing can be lost.

```python
def read_sales(filename):
    """Return every sale in the log as a list of [day, name, qty, money].
    Bad lines are skipped with a warning."""
    sales = []
    if not os.path.exists(filename):
        return sales
    with open(filename) as f:
        f.readline()
        line_number = 1
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                day, name, qty, money = line.split(",")
                sales.append([day, name, int(qty), int(money)])
            except ValueError:
                print(f"  WARNING: line {line_number} of {filename} skipped: {line}")
    return sales
```

---

## Part 4: A locked file (10 minutes)

Attack 6: Windows **locks** a file while a spreadsheet has it open, and `open(..., "w")` raises `PermissionError`. Catch it, and tell the user what to do:

```python
def save_stock(stock, filename):
    """Save the stock dictionary to a CSV file.
    Return True if it worked, False if the file couldn't be written."""
    try:
        with open(filename, "w") as f:
            f.write("product,price,qty\n")
            for name, info in stock.items():
                price, qty = info
                f.write(f"{name},{price},{qty}\n")
        return True
    except PermissionError:
        print(f"  WARNING: can't save {filename}. Is it open in a spreadsheet? Close it!")
        return False
```

The sale still happens in memory, and the **next** save (after the spreadsheet is closed) writes everything. Nothing is lost, as long as the program keeps running.

---

## Part 5: A sale that checks itself (15 minutes)

Last week, the three checks for a sale (do we sell it? any left? enough?) were in the **menu**. That works, but it can't be **tested** without typing into the menu. Move them into a function that **raises** a `ValueError` when a sale is impossible (yesterday's lesson):

```python
def sell(stock, name, how_many):
    """Take how_many of name out of stock and return the money for it.
    Raise ValueError if the product is unknown or there aren't enough."""
    if name not in stock:
        raise ValueError(f"we don't sell '{name}'")
    if how_many < 1:
        raise ValueError("you must sell at least 1")
    if how_many > stock[name][1]:
        raise ValueError(f"only {stock[name][1]} {name} left")
    stock[name][1] -= how_many
    return stock[name][0] * how_many
```

Notice the order: **all** the checks first, and only then the change. If any check fails, the stock is never touched. (Remember the lab's skill tip: check first, then do.)

And add `ask_whole`, made crash-proof with `try` (yesterday's `ask_number` idea):

```python
def ask_whole(prompt):
    """Ask until the user types a whole number of 1 or more; return it."""
    while True:
        text = input(prompt).strip()
        try:
            number = int(text)
        except ValueError:
            print("  Please type a whole number, like 5.")
            continue
        if number >= 1:
            return number
        print("  Please type 1 or more.")
```

---

## Part 6: The main program (20 minutes)

Now `stock.py` holds only the constants and the main program:

```python
# stock.py: Uncle's shop stock manager, version 3: crash-proof
# Written by Zarak, Week 14

import os
from datetime import date
from shop_tools import (load_stock, save_stock, log_sale, read_sales,
                        ask_whole, sell, show_stock, day_report, history)

STOCK_FILE = "stock.csv"
SALES_LOG = "sales-log.csv"
PROBLEMS_FILE = "stock-problems.txt"

START_STOCK = {
    "charger": [900, 5],
    "cable": [250, 12],
    "mouse": [600, 2],
    "headphones": [1200, 4],
    "keyboard": [1500, 1],
    "usb stick": [1100, 6],
    "screen guard": [300, 20],
    "phone cover": [450, 15],
    "power bank": [2800, 3],
    "earbuds": [1800, 0],
}

# ----- Main program -----
today = str(date.today())

if os.path.exists(STOCK_FILE):
    stock, bad_lines = load_stock(STOCK_FILE)
    print(f"Loaded {len(stock)} products from {STOCK_FILE}.")
    if len(bad_lines) > 0:
        print(f"WARNING: {len(bad_lines)} line(s) of {STOCK_FILE} had mistakes:")
        with open(PROBLEMS_FILE, "a") as f:
            for bad in bad_lines:
                print("   ", bad)
                f.write(f"{today} {bad}\n")
        print(f"They are saved in {PROBLEMS_FILE}, so nothing is lost.")
        print("Check them, then add those products again with choice 3.")
else:
    stock = START_STOCK
    save_stock(stock, STOCK_FILE)
    print(f"First run: made {STOCK_FILE} with {len(stock)} products.")

while True:
    print()
    print("1. Show stock   2. Sell   3. Restock or new product")
    print("4. Today's report   5. History   6. Close")
    choice = input("Choice: ").strip()

    if choice == "1":
        show_stock(stock)

    elif choice == "2":
        name = input("Product: ").strip().lower()
        how_many = ask_whole("How many? ")
        try:
            money = sell(stock, name, how_many)
        except ValueError as e:
            print(f"  Sorry, {e}. Sale cancelled.")
        else:
            save_stock(stock, STOCK_FILE)
            log_sale(SALES_LOG, today, name, how_many, money)
            print(f"  Sold {how_many} {name.title()}: Rs {money:,}")

    elif choice == "3":
        name = input("Product: ").strip().lower()
        how_many = ask_whole("How many arrived? ")
        if name in stock:
            stock[name][1] += how_many
        else:
            price = ask_whole(f"New product! Price of {name.title()}: ")
            stock[name] = [price, how_many]
        save_stock(stock, STOCK_FILE)
        print(f"  {name.title()}: now {stock[name][1]} in stock.")

    elif choice == "4":
        day_report(read_sales(SALES_LOG), today)

    elif choice == "5":
        history(read_sales(SALES_LOG))

    elif choice == "6":
        print("Everything is saved. Khuda hafiz!")
        break

    else:
        print("Please choose 1 to 6.")
```

- `from shop_tools import (...)`: a long import can go over two lines inside round brackets.
- Choice 2 is now much shorter: `try` the sale; `except ValueError as e` prints the function's **own** message (`Sorry, we don't sell 'phone'. Sale cancelled.`); `else` (no error) saves, logs and prints the receipt.
- The bad lines are written to `stock-problems.txt` with the date, **appended**, before the menu starts.

> 💭 **Pause and think:** The messages the user sees (`we don't sell 'phone'`, `only 10 cable left`) are now written **inside** `sell`, next to the checks they belong to. The menu doesn't need to know **why** a sale failed; it just shows the reason. Each part knows its own job. Is that how a good team works too: each person explains their own part, rather than one boss explaining everything?

---

## Part 7: Tests (20 minutes)

Save as `test_shop_tools.py`:

```python
# test_shop_tools.py: tests for Uncle's shop tools
# Written by Zarak, Week 14

from shop_tools import load_stock, save_stock, sell

# ----- sell -----
stock = {"cable": [250, 12], "mouse": [600, 2]}
assert sell(stock, "cable", 3) == 750
assert stock["cable"][1] == 9, "3 cables should have gone"
assert sell(stock, "mouse", 2) == 1200
assert stock["mouse"][1] == 0

for name, how_many in [("phone", 1), ("mouse", 1), ("cable", 0)]:
    try:
        sell(stock, name, how_many)
        assert False, f"sell({name}, {how_many}) should raise ValueError"
    except ValueError:
        pass
assert stock["cable"][1] == 9, "a refused sale must not change the stock"

# ----- save and load: the round trip -----
stock = {"charger": [900, 5], "usb stick": [1100, 6]}
save_stock(stock, "test-stock.csv")
loaded, bad_lines = load_stock("test-stock.csv")
assert loaded == stock
assert bad_lines == []

# ----- a file with bad lines -----
with open("test-bad.csv", "w") as f:
    f.write("product,price,qty\n")
    f.write("charger,900,5\n")
    f.write("headphones,1200,1O\n")
    f.write("mouse,600\n")
    f.write("\n")
    f.write("cable,250,12\n")
loaded, bad_lines = load_stock("test-bad.csv")
assert loaded == {"charger": [900, 5], "cable": [250, 12]}, loaded
assert bad_lines == ["line 3: headphones,1200,1O", "line 4: mouse,600"], bad_lines

print("All shop tests passed.")
```

- The tests for `sell` check the money, the stock afterwards, the three ways a sale can be refused, and that a refused sale **changes nothing**.
- The file tests **make their own test files** (`test-stock.csv`, `test-bad.csv`), so they never touch Uncle's real `stock.csv`. (Remember last week's study tip: keep test data separate.)
- The bad file has every kind of trouble: a letter O, a missing value, an empty line.
- An `assert` with a variable after the comma (`, loaded`) prints that variable if the test fails, so you can see what you actually got.

Run it: `All shop tests passed.` (If not, the `AssertionError` tells you which line, and what it got instead.)

---

## Part 8: Attack again (10 minutes)

Now run the **new** `stock.py` and try all 7 attacks from Part 1 again. Fill in a second table. Expected:

| # | Attack | Now |
|---|---|---|
| 1, 2 | `two`, `-5`, `0` | asks again |
| 3 | unknown product | `Sorry, we don't sell '...'. Sale cancelled.` |
| 4, 5 | `1O`, a missing comma | starts; `WARNING: 1 line(s)...`; the line is saved in `stock-problems.txt` |
| 6 | file open in the spreadsheet | `WARNING: can't save stock.csv...`; no crash; saves after you close it and make another sale |
| 7 | a word in the sales log | the report shows, with `WARNING: line ... skipped` |

Seven attacks, zero crashes. Then upload `Week-14` to GitHub: `Add Week 14 lab: crash-proof stock manager with tests`.

---

## Extension challenges

1. **Takings as a number.** `day_report` prints, so it's hard to test. Write `takings_on(sales, day)`, which **returns** the total money for a day, and test it with `assert` on a small list of sales you make up. Then make `day_report` use it.
2. **A crash-proof sheep counter.** Take the sheep counter from Week 5 (or `flock-diary.py` from Week 13) and replace every `int(input(...))` with `ask_number` from your toolbox. Then make `flock-diary.py` skip bad lines in `flock-log.txt` with a warning, like `load_stock`.
3. **Fix it in the program.** Add a choice that reads `stock-problems.txt` and shows the problems, so Uncle doesn't need Notepad.
4. **Test the edges of `ask_whole`.** You can't easily test a function that calls `input`. Split it: write `parse_whole(text)`, which returns the number or **raises** `ValueError` (for words, and for numbers below 1), and test **that** with `assert`. Then make `ask_whole` use it.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Part 1: all 7 attacks tried; the crashes and exception names recorded |
| 1 | Part 2: the program split into `shop_tools.py` and `stock.py`, and it still runs |
| 2 | `load_stock` skips bad lines (letter O, missing value, empty line), returns them with line numbers; the main program saves them to `stock-problems.txt` |
| 1 | `read_sales` skips bad lines with a warning |
| 1 | `save_stock` catches `PermissionError` with a helpful message |
| 1 | `sell` raises `ValueError` with clear messages and changes nothing when it refuses; the menu catches it |
| 2 | `test_shop_tools.py` passes, using its **own** test files |
| 1 | Part 8: all 7 attacks survived; clean code (names, docstrings, constants); uploaded to GitHub |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Part 1: the "break it" table filled in; 4 crashes found.
- [ ] `shop_tools.py`, `stock.py` and `test_shop_tools.py` made.
- [ ] Bad lines skipped and kept; locked file handled; `sell` raises its own errors.
- [ ] All shop tests pass.
- [ ] Part 8: all 7 attacks survived.
- [ ] Uploaded to GitHub.
- [ ] (Extra) At least one challenge.

## Skill tip

**Never silently lose data.** When a program meets bad data, there are three choices: crash (bad for the user), skip it quietly (bad for the data), or **skip it and keep it somewhere safe, with a warning** (good for both). Today's `stock-problems.txt` is the third way. Whenever your code throws something away, ask: "Could someone need this later? Where does it go?"

## Study tip

**Keep a "break it" list.** Copy today's attack table into the back of your notebook, and add to it whenever you discover a new way to break a program: a word for a number, an empty file, a locked file, a missing comma, a huge number. Before you hand in any program, run through the list. In a few months you'll have your own professional tester's checklist.

---

## Connections: how today links to everything else

- **Days 1 and 2:** `try`/`except`/`else`, `as e`, `raise`, `assert`, tests, clean code.
- **Week 7:** `toolbox.py`, a module of functions; `shop_tools.py` is the same idea.
- **Week 12:** returning two values (`stock, bad_lines`). **Week 13:** the stock manager, files and CSV.
- **ICT Week 14:** backups and safety; today's `stock-problems.txt` is a small backup of bad data.
- **Week 15:** **decomposition**: planning a big program as parts, before you start your final project.

## End of Programming, Chapter 68

At the end of the day, Faheem had one more go.

He opened `stock.csv`, typed `1O` into the headphones line, saved it, and started the program. He leaned forward, ready for red writing.

```
Loaded 9 products from stock.csv.
WARNING: 1 line(s) of stock.csv had mistakes:
    line 5: headphones,1200,1O
They are saved in stock-problems.txt, so nothing is lost.
Check them, then add those products again with choice 3.
```

Faheem sat back, disappointed. Then he read it again, and his face changed.

"It tells me **which line**," he said. "And what I typed. So I can see my own mistake."

"That's the idea."

Faheem was quiet for a moment. "On Friday, when I made the O mistake, everyone was upset, and nobody knew what was wrong, and I felt..." He shrugged. "Now, if I make it again, the program just says: line five, look. Fix it. No shouting."

Zarak nodded. "Baba says: draw one line through the mistake, write the right one next to it, and keep writing the book."

Faheem fixed the `1O`. Then he held out his hand. "No crash. No money?"

Zarak laughed, and gave him ten rupees anyway. "For the best test of the day."

---

## A word for you

Today you attacked your own program, found its weak places, and made each one strong: bad lines kept safe, locked files explained, impossible sales refused politely, and every fix guarded by a test. The program does nothing new for Uncle. But it no longer falls over when real people make real mistakes, and it shows them their mistakes kindly. That's what crash-proof means: not a program that never meets problems, but one that meets them calmly.

---

## Notes (hard words explained)

- **[N1] Decomposition:** breaking a big problem or program into smaller parts, each with one clear job, that can be built and tested separately.
- **Module:** a Python file of functions that other programs can `import` (like `toolbox.py` and `shop_tools.py`).
- **Tester:** a person whose job is to find the faults in software before its users do.
- **PermissionError:** the exception Python raises when the computer won't let it open a file in the way it asked (for example, because another program has locked it).
