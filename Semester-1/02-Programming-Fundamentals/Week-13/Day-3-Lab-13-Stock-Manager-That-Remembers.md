# Programming Week 13, Day 3: Lab 13: A Stock Manager That Remembers

**Type:** Lab (guided program, then testing with a "power cut")
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-13` folder, last week's `stock.py`, Notepad, a spreadsheet program, your GitHub account, notebook

---

## Hello, programmer

Last week's stock manager was clever, but it had the memory of a goldfish: every morning, it started again with five chargers and no earbuds. Today you'll fix that. The new version **loads** the stock from a CSV file when it starts, **saves** it after every change, and writes every sale into a **sales log** that grows day by day. Then you'll test it the hard way: by pulling the plug in the middle of the day.

## Yesterday, today, tomorrow

- **Yesterday:** CSV files: writing, reading, `save_stock` and `load_stock`, sharing with a spreadsheet; your code on GitHub.
- **Today (Lab 13):** `stock.py` version 2: load at start, save after every change, a sales log, today's report and a history, all from files.
- **Tomorrow:** 25 practice exercises on files and CSV.

## Our story: Load-shedding (Programming, Chapter 63)

At eleven o'clock on Wednesday morning, the electricity went off.

Nobody in the bazaar even looked up. Load-shedding was as normal as the call to prayer: two hours off, two hours on, on a good day. The shopkeepers lit their little generators, or didn't, and carried on.

Uncle's shop had a UPS **[N1]** for the light and the fan, and the laptop had its battery. But Uncle had forgotten to charge it the night before. At a quarter past twelve, in the middle of selling a power bank (of all things), the laptop gave a small sad beep, and the screen went black.

Faheem stared at it. "Chacha... the sales. This morning's sales."

Uncle closed his eyes. Eleven sales, since nine o'clock. Last week's program would have lost every one of them.

Zarak arrived at two, with the power, and the whole story was told to him at once by both of them, Faheem talking faster and Uncle louder.

He plugged in the laptop, started it, and opened `stock.py`.

`Loaded 10 products from stock.csv.`

He chose `4. Today's report`. And there they were: all eleven sales, to the rupee, except the power bank, which had never been finished.

Faheem let out a breath he seemed to have been holding for two hours.

"How?" said Uncle.

"I made it save after **every** sale, Chacha. Not at the end of the day. Every single one. So when the power goes, the most you can lose is the sale you were in the middle of."

Uncle looked at the screen for a long time. "In this country," he said finally, "that is the only kind of program worth having."

> **Big question for you:** In Pakistan, load-shedding teaches everyone to plan for things going wrong: charging phones when the power is on, keeping water stored, saving work often. Is it better to build things that are strong enough never to fail, or things that fail **safely**, losing as little as possible? What else in your life is designed to fail safely?

---

## Today's goals

1. Turn a program that forgets into one that **remembers**: load at the start, save after every change.
2. Handle the **first run**, when the files don't exist yet.
3. **Append** every sale to a CSV log, with a header only when the file is new.
4. Build reports (today, and every day) by **reading the log**.
5. Test what happens when the program is stopped suddenly.
6. Share the data with a spreadsheet, and upload the lab to GitHub.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `stock = load_stock(STOCK_FILE)` and `log_sale(SALES_LOG, today, name, how_many, money)`

---

## Part 1: Plan the files (10 minutes)

The program will use **two** files. In your notebook, draw what each one will look like:

**`stock.csv`**: the shelf **now**. Rewritten (`"w"`) after every change.
```
product,price,qty
charger,900,5
cable,250,9
...
```

**`sales-log.csv`**: every sale **ever**. Only ever added to (`"a"`), never rewritten.
```
date,product,qty,money
2026-12-09,cable,3,750
2026-12-09,mouse,2,1200
...
```

Answer in your notebook:

1. Why is `stock.csv` rewritten with `"w"`, but the log only appended with `"a"`?
2. Last week, the day report used a `sold` dictionary in memory. Why is it better to build the report from the **log** now? (Think: what happens to `sold` in a power cut?)
3. What should the program do the very first time it runs, when neither file exists?

---

## Part 2: The file functions (30 minutes)

Make a **new** file, `Programming\Week-13\stock.py`. (Keep last week's version as it was.) Start with the constants, the starting stock, and the four file functions:

```python
# stock.py: Uncle's shop stock manager, version 2: it remembers!
# Written by Zarak, Week 13

import os
from datetime import date

STOCK_FILE = "stock.csv"
SALES_LOG = "sales-log.csv"
LOW_STOCK = 3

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


# ----- Files -----
def save_stock(stock, filename):
    """Save the stock dictionary to a CSV file."""
    with open(filename, "w") as f:
        f.write("product,price,qty\n")
        for name, info in stock.items():
            price, qty = info
            f.write(f"{name},{price},{qty}\n")


def load_stock(filename):
    """Load a stock dictionary from a CSV file, and return it."""
    stock = {}
    with open(filename) as f:
        f.readline()
        for line in f:
            line = line.strip()
            if line == "":
                continue
            name, price, qty = line.split(",")
            stock[name] = [int(price), int(qty)]
    return stock


def log_sale(filename, day, name, how_many, money):
    """Add one sale to the end of the sales log (with a header if new)."""
    new_file = not os.path.exists(filename)
    with open(filename, "a") as f:
        if new_file:
            f.write("date,product,qty,money\n")
        f.write(f"{day},{name},{how_many},{money}\n")


def read_sales(filename):
    """Return every sale in the log as a list of [day, name, qty, money]."""
    sales = []
    if not os.path.exists(filename):
        return sales
    with open(filename) as f:
        f.readline()
        for line in f:
            line = line.strip()
            if line == "":
                continue
            day, name, qty, money = line.split(",")
            sales.append([day, name, int(qty), int(money)])
    return sales
```

- `save_stock` and `load_stock` are yesterday's.
- `log_sale` checks whether the log is **new** **before** opening it. (After `open(..., "a")`, the file always exists, so it would be too late to ask.) A new log gets its header line first.
- `read_sales` returns an **empty list** if there's no log yet, so the reports work even before the first sale.

Test in the Shell (F5 first):

```python
>>> log_sale("test-log.csv", "2026-12-09", "cable", 2, 500)
>>> log_sale("test-log.csv", "2026-12-09", "mouse", 1, 600)
>>> read_sales("test-log.csv")
[['2026-12-09', 'cable', 2, 500], ['2026-12-09', 'mouse', 1, 600]]
```

Open `test-log.csv` in Notepad: one header line, two sales. Then delete `test-log.csv`.

---

## Part 3: Shop work and reports (25 minutes)

Copy `show_stock` and `ask_whole` from last week's `stock.py`, unchanged. Then two report functions that read the **log** instead of a `sold` dictionary:

```python
def day_report(sales, day):
    """Print what was sold on one day, its takings and its best seller."""
    count = {}
    money = {}
    for sale_day, name, qty, rupees in sales:
        if sale_day == day:
            count[name] = count.get(name, 0) + qty
            money[name] = money.get(name, 0) + rupees
    if len(count) == 0:
        print(f"  Nothing sold on {day}.")
        return
    best = ""
    for name in sorted(count):
        print(f"  {name.title():14}{count[name]:4} sold   Rs {money[name]:7,}")
        if best == "" or count[name] > count[best]:
            best = name
    print(f"  Takings on {day}: Rs {sum(money.values()):,}")
    print(f"  Best seller: {best.title()} ({count[best]} sold)")


def history(sales):
    """Print the takings for every day in the log."""
    takings = {}
    for day, name, qty, rupees in sales:
        takings[day] = takings.get(day, 0) + rupees
    if len(takings) == 0:
        print("  No sales recorded yet.")
    for day in sorted(takings):
        print(f"  {day}   Rs {takings[day]:7,}")
```

- `for sale_day, name, qty, rupees in sales:` unpacks each sale (a list of four) straight in the `for` line, as you did with tuples.
- `day_report` uses the counting pattern **twice**: once for how many were sold, once for the money.
- The money in the log is the money **actually taken** at the time of the sale. If Uncle changes a price tomorrow, today's report is still right. (Remember last week's Extension 1? This solves it.)
- Dates like `2026-12-09` sort correctly as **strings**, because the year comes first, then the month, then the day, all with the same number of digits.

---

## Part 4: The main program (20 minutes)

```python
# ----- Main program -----
if os.path.exists(STOCK_FILE):
    stock = load_stock(STOCK_FILE)
    print(f"Loaded {len(stock)} products from {STOCK_FILE}.")
else:
    stock = START_STOCK
    save_stock(stock, STOCK_FILE)
    print(f"First run: made {STOCK_FILE} with {len(stock)} products.")

today = str(date.today())

while True:
    print()
    print("1. Show stock   2. Sell   3. Restock or new product")
    print("4. Today's report   5. History   6. Close")
    choice = input("Choice: ").strip()

    if choice == "1":
        show_stock(stock)

    elif choice == "2":
        name = input("Product: ").strip().lower()
        if name not in stock:
            print(f"  We don't sell '{name}'.")
        elif stock[name][1] == 0:
            print(f"  Sorry, {name.title()} is out of stock.")
        else:
            how_many = ask_whole("How many? ")
            if how_many > stock[name][1]:
                print(f"  Only {stock[name][1]} left. Sale cancelled.")
            else:
                stock[name][1] -= how_many
                money = stock[name][0] * how_many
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

Look at the three steps from yesterday:

1. **Load at the start:** from `stock.csv` if it exists; otherwise from `START_STOCK`, which is saved at once so the file exists from now on.
2. **Work in memory:** `stock` is an ordinary dictionary, as last week.
3. **Save after every change:** a sale saves the stock **and** logs the sale; a delivery saves the stock. Closing doesn't need to save anything, because everything is already saved.

> 💭 **Pause and think:** Saving after every change is a little slower than saving once at the end. For Uncle's shop, the difference is a few thousandths of a second. For a big bank, saving millions of times a second, it's a real cost, and engineers spend whole careers on making it fast **and** safe. Where in life do you "save as you go", and where do you leave it all to the end and hope?

---

## Part 5: Test it, with a power cut (20 minutes)

Before you start, **delete** `stock.csv` and `sales-log.csv` if they exist in your `Week-13` folder (from yesterday), so you test the first run.

**Run 1:**

| Step | Choice | Type | Expected |
|---|---|---|---|
| 1 | (start) | | `First run: made stock.csv with 10 products.` |
| 2 | 4 | | `Nothing sold on ...` (today's date) |
| 3 | 5 | | `No sales recorded yet.` |
| 4 | 2 | `cable`, `3` | `Sold 3 Cable: Rs 750` |
| 5 | 2 | `mouse`, `2` | `Sold 2 Mouse: Rs 1,200` |
| 6 | 3 | `earbuds`, `10` | `Earbuds: now 10 in stock.` |
| 7 | **Power cut!** | | Don't choose 6. Click Thonny's red **Stop** button (or close Thonny completely). |

Now open `stock.csv` and `sales-log.csv` in Notepad. Cable 9, mouse 0, earbuds 10; two sales in the log. Nothing was lost.

**Run 2:**

| Step | Choice | Type | Expected |
|---|---|---|---|
| 8 | (start) | | `Loaded 10 products from stock.csv.` |
| 9 | 1 | | Cable 9, Earbuds 10, Mouse 0 `OUT` |
| 10 | 2 | `earbuds`, `1` | `Sold 1 Earbuds: Rs 1,800` |
| 11 | 4 | | Cable 3 (Rs 750), Earbuds 1 (Rs 1,800), Mouse 2 (Rs 1,200); takings **Rs 3,750**; best seller **Cable (3 sold)** |
| 12 | 6 | | `Everything is saved. Khuda hafiz!` |

Today's report includes the sales from **before** the power cut, because it reads the log, not memory.

### Fake a yesterday

The history only gets interesting after several days. You can't wait a week, so do what programmers do: make test data by hand. Open `sales-log.csv` in Notepad, and add these lines **after** the header (before today's lines):

```
2026-12-07,charger,2,1800
2026-12-07,cable,4,1000
2026-12-08,power bank,1,2800
```

Save, run `stock.py`, choose `5`:

```
  2026-12-07   Rs   2,800
  2026-12-08   Rs   2,800
  2026-12-09   Rs   3,750
```

(Your last date will be today's.) Finally, open `sales-log.csv` in your spreadsheet. Every sale, in columns, ready for a chart: you learned how in ICT Week 10.

---

## Part 6: Save it on GitHub (5 minutes)

Open your `programming-fundamentals` repository on github.com. **Add file → Upload files**, drag your `Week-13` folder, and commit with the message `Add Week 13: files, CSV and the stock manager that remembers`. Don't upload `stock.csv` or `sales-log.csv` if they had real shop data in them: that's Uncle's business, not the internet's.

---

## Extension challenges

1. **Any day's report.** Add a choice that asks for a date (`2026-12-07`) and shows `day_report` for that day.
2. **Best seller of all time.** Add a choice that reads the whole log and finds the product with the most sold, ever, and the product that brought in the most **money**. Are they the same?
3. **A backup.** Before saving `stock.csv`, copy the old one to `stock-backup.csv` (read it all with `f.read()`, then write it to the backup). If a save ever goes wrong halfway, yesterday's version is still there.
4. **Prices from the spreadsheet.** Open `stock.csv` in your spreadsheet, change two prices and add a product. Save as CSV, then run `stock.py`. Does it load the changes? What happens if you type a **letter** in the qty column by mistake? (Write down the error. You'll learn to deal with it next week.)

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Part 1: both files drawn; the three questions answered |
| 2 | `save_stock` and `load_stock` work; first run makes `stock.csv` from `START_STOCK`; later runs load it |
| 2 | `log_sale` appends each sale with a header only when the file is new; `read_sales` returns `[]` with no log |
| 2 | `day_report` and `history` read from the log; Rs 3,750 and best seller Cable in step 11 |
| 1 | The power cut test (step 7) loses nothing: stock and log are correct in Notepad |
| 1 | Faked yesterday's sales, and the history shows three days; log opened in a spreadsheet |
| 1 | Comments, docstrings, constants, layout; uploaded to GitHub with a clear commit message |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Drew both files; answered the three questions.
- [ ] File functions written and tested in the Shell.
- [ ] Reports read from the log.
- [ ] Run 1, power cut, Run 2: all 12 steps passed.
- [ ] Faked yesterday; history shows three days; log opened in a spreadsheet.
- [ ] Week 13 uploaded to GitHub with a clear commit message.
- [ ] (Extra) At least one challenge.

## Skill tip

**Test by breaking things on purpose.** Today you stopped the program in the middle, deliberately, to see what was lost. Professional testers do this all the time: they pull out cables, fill up disks, type nonsense, and switch things off at the worst moment. A program isn't finished when it works on a good day. It's finished when you know what it does on a **bad** day.

## Study tip

**Keep test data separate from real data.** Today you made `test-log.csv` and fake sales for yesterday. When you test a program that saves files, always know which files are real and which are for testing, and delete or rename the test ones when you're done. Mixing them up is how real records get damaged: in a shop, in a hospital, or in a bank.

---

## Connections: how today links to everything else

- **Days 1 and 2:** `with open`, `"w"` and `"a"`, `os.path.exists`, CSV, `save_stock`, `load_stock`, the round trip.
- **Week 12:** the stock manager itself, the counting pattern, unpacking in a `for` line.
- **Week 10:** `split(",")`, `strip()`, `isdigit` in `ask_whole`.
- **ICT Week 10:** charts from a sheet. **ICT Week 13:** GitHub.
- **Week 14:** what happens when a file has a mistake in it (a letter where a number should be), and how to stop that from crashing the whole program.

## End of Programming, Chapter 63

When the shop closed that evening, Uncle asked Zarak to show him the files.

Zarak opened `sales-log.csv` in the spreadsheet. Twenty-three sales, in neat columns: date, product, how many, money.

Uncle ran his finger down the money column, the way he did with his notebook. "This is a record nobody can lose," he said. "Not in a power cut, not in a flood."

"Well," said Zarak, "a flood could take the laptop."

Uncle looked alarmed. Zarak smiled. "That's why there's GitHub for the program, Chacha. And for the data... maybe we copy it to your USB every Friday. Two books are better than one. Baba says so."

Uncle laughed. "Your Baba has been saying that for forty years. I'm glad somebody finally listened."

Then he took a USB stick from the drawer, the one with *SHOP* written on it in marker, and held it out. "Friday," he said. "Every Friday. You remind me."

---

## A word for you

Today you built a program that survives a power cut. It loads what it knew, saves after every change, and keeps a log that only ever grows. That's not a small thing: it's the same idea that banks, hospitals and airlines rely on, written in about a hundred and fifty lines of Python by you. And you tested it the honest way, by breaking it on purpose. A program that works on a good day is a start. A program that's still right after a bad day is one people can trust.

---

## Notes (hard words explained)

- **[N1] UPS (uninterruptible power supply):** a box with a battery that keeps a few things (a light, a fan, a computer) running for a while when the electricity goes off.
- **Load-shedding:** planned power cuts, when there isn't enough electricity for everyone at the same time.
- **Log:** a file that records events (like sales) in the order they happened, and is only ever added to.
