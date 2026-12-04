# Programming Week 13, Day 2: CSV Files, and Your Code on GitHub

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-13` folder, Notepad, a spreadsheet program (Excel, LibreOffice Calc or Google Sheets), your GitHub account from ICT Week 13, notebook

---

## Hello again, my friend

Yesterday your programs learned to keep a book: plain lines of text, written and read back. Today you'll learn the most common way in the world to save a **table** in a text file: **CSV**. A CSV file can be written by Python, opened in a spreadsheet, changed by a person, and read by Python again. Then, at the end, you'll put your own programs somewhere much safer than a USB stick: **GitHub**.

## Yesterday, today, tomorrow

- **Yesterday:** `open`, `"w"`, `"a"`, `"r"`, `with`, reading line by line, `os.path.exists`; Baba's sheep counter got a book.
- **Today:** **CSV**: header lines, writing rows with commas, reading and converting them, saving and loading a **dictionary**; opening CSV in a spreadsheet; uploading your code to **GitHub**.
- **Tomorrow (Lab 13):** Uncle's stock manager **saves and loads** its stock, and keeps a log of every sale.

## Our story: Uncle's sheet (Programming, Chapter 62)

Uncle had a spreadsheet.

Zarak had made it for him in ICT, weeks ago: every product, its cost, its price, and a formula for the profit. Uncle loved it. He opened it every Saturday, and changed the prices when the supplier changed his.

"So now," said Uncle, "I have the program **and** the sheet. When the supplier puts the price of cables up, I have to change it in two places?"

Zarak hadn't thought of that. Two places meant that, sooner or later, they'd disagree, just like the two lists. And Uncle would trust the wrong one.

"What if the program could **read** your sheet, Chacha? You change the price in the sheet, and the program reads it in the morning."

Uncle looked doubtful. "Your Python can read Excel?"

"Not the Excel file itself. That's full of colours and formulas and things. But Excel can save a **plain** version of the sheet, just the words and numbers, separated by commas. It's called CSV. Every spreadsheet in the world can read it and write it. And so can Python."

"Every spreadsheet in the world," said Uncle slowly. "Even one made in China? Or America?"

"Every one. It's so simple that everybody agreed to use it."

Uncle thought about this. "Like the Urdu numbers on the price labels," he said. "Every customer can read them. That's why we use them."

> **Big question for you:** CSV is useful because it's simple and **open**: no company owns it, and any program can read it. Other file types can only be opened with one company's software. If you keep your important records (photos, documents, money) in a form that only one company's program can open, what could go wrong in ten or twenty years? Who should own the way we store our own information?

---

## Today's goals

1. Explain what a **CSV** file is, and why a header line is useful.
2. **Write** a table (a 2D list) to a CSV file.
3. **Read** a CSV file: skip the header, `split(",")`, and convert numbers.
4. **Save** a dictionary to CSV, and **load** it back.
5. Open a CSV file in a spreadsheet, change it there, and read it in Python.
6. Upload your programs to a **GitHub** repository with a commit message.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `name, price, qty = line.strip().split(",")` and `f.write(f"{name},{price},{qty}\n")`

---

## Part 1: What is CSV?

**CSV** **[N1]** means *comma-separated values*. It's a plain text file where each line is one **row** of a table, and the values in a row are separated by **commas**:

```
name,pf,maths,english
Zarak,47,38,41
Imran,41,44,36
Asad,35,30,45
```

- The first line is usually a **header** **[N2]**: the names of the columns. It's not data; it tells people (and spreadsheets) what each column means.
- Every other line is one row of data, with the same number of values as the header.
- There are no colours, no fonts, no formulas. Just text.

Type those four lines into Notepad, and save as `marks.csv` (choose **All files** under *Save as type*, so Notepad doesn't add `.txt`). Now double-click `marks.csv` in File Explorer: it opens in your spreadsheet program, as a real table with columns. Same file. Two programs. Both understand it.

---

## Part 2: Writing a table to CSV

In Python, a table is a 2D list (Week 12). Write each row as one line, with commas between the values:

```python
marks = [
    ["Zarak", 47, 38, 41],
    ["Imran", 41, 44, 36],
    ["Asad", 35, 30, 45],
]

with open("marks.csv", "w") as f:
    f.write("name,pf,maths,english\n")
    for row in marks:
        f.write(f"{row[0]},{row[1]},{row[2]},{row[3]}\n")
```

- First the header line, then one line per row.
- The f-string turns the numbers into text for you, and puts the commas in between.

(You could also use `",".join(...)` from Week 10, but `join` only joins **strings**, so the numbers would need `str()` first: `",".join([row[0], str(row[1]), ...])`. The f-string is easier.)

Open `marks.csv` in Notepad, then in your spreadsheet. Python made a spreadsheet file!

---

## Part 3: Reading a CSV file

Reading is the same pattern as yesterday, with two extra steps: **skip the header**, and **split** each line at the commas.

```python
with open("marks.csv") as f:
    header = f.readline()          # read ONE line: the header
    for line in f:                 # the loop carries on from line 2
        parts = line.strip().split(",")
        print(parts)
```

```
['Zarak', '47', '38', '41']
['Imran', '41', '44', '36']
['Asad', '35', '30', '45']
```

- `f.readline()` reads just **one** line. After it, the `for` loop starts from the **next** line, so the header is skipped.
- `.strip()` removes the `\n`; `.split(",")` cuts the line at each comma into a list.

But look carefully: `'47'`, with quotes. Everything read from a file is a **string**. To do sums, convert each number with `int()`:

```python
table = []
with open("marks.csv") as f:
    f.readline()
    for line in f:
        name, pf, maths, english = line.strip().split(",")
        table.append([name, int(pf), int(maths), int(english)])

print(table)
for row in table:
    print(row[0], sum(row[1:]))
```

```
[['Zarak', 47, 38, 41], ['Imran', 41, 44, 36], ['Asad', 35, 30, 45]]
Zarak 126
Imran 121
Asad 110
```

Unpacking (Week 12) gives each column a clear name. Then the table is back in memory, exactly as it was before it was saved: numbers as numbers.

> 💭 **Pause and think:** When you save, numbers become text. When you load, you must turn the text back into numbers yourself. The file doesn't remember **what kind** of thing each value was: it only stores characters. Writing something down always loses something (a tone of voice, a smile, the type of a value). What is lost when a conversation becomes a written message? How do people try to put it back?

---

## Part 4: Saving and loading a dictionary

Uncle's stock is a dictionary: `{"charger": [900, 5], ...}`. In CSV, each key and its value become one row: `charger,900,5`. Two functions:

```python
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
        f.readline()                     # skip the header line
        for line in f:
            line = line.strip()
            if line == "":
                continue                 # skip empty lines
            name, price, qty = line.split(",")
            stock[name] = [int(price), int(qty)]
    return stock
```

Test the **round trip** **[N3]**: save, load, and check that you got back exactly what you saved.

```python
stock = {"charger": [900, 5], "cable": [250, 12], "usb stick": [1100, 6]}
save_stock(stock, "stock.csv")
again = load_stock("stock.csv")
print(again)
print(again == stock)      # True
```

`==` on two dictionaries checks that they have the same keys with the same values. `True` means nothing was lost on the way to the disk and back.

Notice the `if line == "": continue` (Week 6). People editing a CSV file by hand often leave an empty line at the end. Without this check, `line.split(",")` would give `['']`, and unpacking it into three names would crash.

### Change it in the spreadsheet

Now the magic Uncle wanted:

1. Open `stock.csv` in your spreadsheet program.
2. Change the price of cable from 250 to **280**. Add a new row: `mouse`, `600`, `2`.
3. Save it, **keeping the CSV format** (in Excel: *File → Save As → CSV (Comma delimited)*; say **Yes / Keep current format** if it asks). Close it.
4. In Python: `print(load_stock("stock.csv"))`.

The cable costs 280, and the mouse is there. A person changed the data in a spreadsheet, and your program read it. Two very different programs, sharing one simple file.

### One warning: commas inside values

What if a value itself has a comma, like a shop called `Ghani Lala, cloth`? The line `Ghani Lala, cloth,500,3` splits into **four** pieces, not three, and unpacking crashes:

```
ValueError: too many values to unpack (expected 3)
```

For now, the simple rule: **no commas inside your values.** (Real CSV files solve this by putting such values in quotes, `"Ghani Lala, cloth"`, and Python has a `csv` module that understands the quotes. You'll meet it in later courses.)

---

## Part 5: Which kind of file?

| You want to save... | Use | Each line is... |
|---|---|---|
| A list of simple things (names, words) | a text file | one item |
| A diary or log that grows | a text file, mode `"a"` | one entry |
| A table, or a dictionary of records | a **CSV** file | one row, values separated by commas |

And the general recipe for any program that remembers:

1. **At the start:** if the file exists, **load** it into a list or dictionary. If not, start with an empty one (or some starting data).
2. **While running:** work with the list or dictionary in memory, as usual.
3. **Before the end** (or after every change): **save** it back to the file.

That's exactly what you'll do to Uncle's stock manager tomorrow.

---

## Part 6: Your code on GitHub (20 minutes)

Your programs live on one laptop, and maybe a USB stick. A laptop can be dropped, stolen or flooded; a USB stick can be lost. In ICT Week 13 you made a GitHub account. Now let's use it for what it was made for: **code**.

1. Sign in at **github.com**. Click **+** → **New repository**.
2. **Repository name:** `programming-fundamentals`. **Description:** `My Python programs from BSCS Semester 1, University of Buner`. Choose **Public** (so it can be your portfolio) or **Private** (only you). Tick **Add a README file**. Click **Create repository**.
3. Click **Add file** → **Upload files**.
4. Open your `Programming` folder in File Explorer, and **drag** your week folders (`Week-01` to `Week-13`) onto the GitHub page. Wait until every file has finished uploading.
5. At the bottom, write a **commit message** **[N4]**: `Add my programs from Weeks 1 to 13`. Click **Commit changes**.
6. Click into a folder and open one of your programs. GitHub shows your code, with the lines numbered and coloured, from any computer in the world.

From now on, at the end of **every** week, upload that week's folder with a clear commit message (`Add Week 14: crash-proof programs`). Your GitHub becomes a diary of everything you've built.

**Never upload passwords**, or files with private information about other people (like a real class's marks or real customers' phone numbers). Anything on a public repository can be read by anyone.

> 💭 **Pause and think:** In twelve weeks you've written more than a hundred programs. On GitHub, they're all in one place, with dates. One day, an employer or a teacher might look at your very first program, `print(45)`, and your last. What do you hope they'll see in the difference between them?

---

## Summary (read twice)

- **CSV:** a text file, one row per line, values separated by **commas**, usually with a **header** line first.
- **Write:** the header, then `f.write(f"{a},{b},{c}\n")` for each row.
- **Read:** `f.readline()` skips the header; then for each line: `.strip().split(",")`, unpack, and **convert** numbers with `int()`/`float()`.
- Skip empty lines with `if line == "": continue`.
- `save_stock` and `load_stock`: a dictionary to CSV and back. Test the **round trip** with `==`.
- Spreadsheets open and save CSV: a person and a program can share one file.
- No commas inside values (or use the `csv` module, later).
- Programs that remember: **load** at the start, work in memory, **save** at the end.
- **GitHub:** a repository, **Upload files**, a clear commit message, every week.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Made `marks.csv` in Notepad, and opened it in a spreadsheet.
- [ ] Wrote a 2D list to CSV with Python; read it back with numbers converted.
- [ ] Wrote `save_stock` and `load_stock`; the round trip printed `True`.
- [ ] Changed `stock.csv` in a spreadsheet and loaded the change in Python.
- [ ] Saw the "comma inside a value" crash.
- [ ] Made the `programming-fundamentals` repository and uploaded Weeks 1 to 13 with a commit message.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Always test the round trip.** Whenever you write a pair of functions that save and load, test them together: make some data, save it, load it, and check `loaded == original`. Then open the file and look at it. Most save/load bugs (a missing `int()`, a header read as data, numbers saved in the wrong order) show up instantly in this one test.

## Study tip

**Use version history as a learning tool.** On GitHub, every commit is kept forever. In a few weeks, open one of your early programs and one of your recent ones, side by side. Notice how your code has changed: names, comments, functions, layout. Seeing your own progress, in your own code, is one of the best motivators there is.

---

## Revision questions

1. What do the letters CSV stand for? Why is a CSV file easy for so many programs to use?
2. What is a header line, and why must the reading code skip it?
3. What does `f.readline()` do? What happens to the `for line in f:` loop after it?
4. A line in a file is `"cable,250,12\n"`. Write the line of code that gives three variables `name`, `price` and `qty`, with `price` and `qty` as integers.
5. Why does `load_stock` need `if line == "": continue`?
6. What goes wrong if a value has a comma inside it? What is the simple rule?
7. What are the three steps of a program that remembers its data?

## Homework

1. Write `class-csv.py`: ask for students' names and marks until `done`, and save them to `class.csv` (with a header). Then **load** the file again and print the class average and the top student. Open `class.csv` in your spreadsheet to check it.
2. Write `milk-csv.py`: save Bibi's milk table from Week 12 (`DAYS`, `COWS` and `milk`) to `milk.csv` with the header `day,gori,kali,bhuri`. Open it in your spreadsheet and add a **Total** column with a SUM formula. Then load the original file in Python and print each cow's total. (Do your spreadsheet totals and Python totals agree?)

---

## Connections: how today links to everything else

- **ICT Weeks 9 and 10:** spreadsheets. Today, Python and a spreadsheet share the same data.
- **ICT Week 13:** your GitHub account and first repository; today you use them for code.
- **Week 6:** `continue`, to skip empty lines. **Week 10:** `split(",")` and `join`. **Week 12:** unpacking, dictionaries and 2D lists.
- **Tomorrow (Lab 13):** the stock manager loads `stock.csv` when it starts and saves it when it closes, and writes every sale to a log.
- **Databases (Year 2):** when data gets too big or too busy for CSV files, you'll use a database. The ideas (rows, columns, saving, loading) are the same.

## End of Programming, Chapter 62

That Saturday, after Zarak had taught the stock manager to read its file (that was Wednesday's job), the supplier phoned: cables up by thirty rupees.

Uncle opened his spreadsheet, changed 250 to 280, and saved it the way Zarak had shown him, as CSV. He closed it. Then he opened `stock.py`.

`1. Show stock`.

`Cable    280    12`.

Uncle took his glasses off and put them on again. "I changed it there," he said, pointing at the spreadsheet, "and it changed here."

"It's the same file, Chacha. The sheet writes it; the program reads it."

Uncle was quiet for a while. Then he said something Zarak didn't expect.

"When I was your age, my father kept the prices in his head. Then in a notebook. Then I made the price labels. Then you made the spreadsheet. Now, the program." He tapped the screen. "Five different ways of writing the same numbers, in forty years. And all of them were just trying to remember what a cable costs."

"The cable doesn't care, Chacha."

Uncle laughed. "No. But the customer does."

---

## A word for you before you sleep

Today you learned to save tables in the simplest, most widely understood format there is, and to share data between a program and a person with a spreadsheet. You also put your work somewhere safe, where it can grow with you for the next four years. Simple, open formats and safe copies are not exciting, but they are what lets work last. Your code is now part of the record, like Baba's book.

---

## Notes (hard words explained)

- **[N1] CSV (comma-separated values):** a text file that stores a table: one row per line, with the values separated by commas.
- **[N2] Header:** the first line of a CSV file, giving the name of each column. It's a label, not data.
- **[N3] Round trip:** saving data and loading it back, to check that nothing was lost or changed on the way.
- **[N4] Commit message:** a short note that describes a change you saved to a GitHub repository, like `Add Week 13 programs`. It becomes part of the project's history.
- **Repository (repo):** a project folder on GitHub, with all its files and their history (ICT Week 13).
