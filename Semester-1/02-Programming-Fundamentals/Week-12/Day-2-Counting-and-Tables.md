# Programming Week 12, Day 2: Counting with Dictionaries, and Tables

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-12` folder, notebook, a pen

---

## Hello again, my friend

Yesterday you met dictionaries: look up a key, get its value, in about one step. Today you'll use them for one of the most common jobs in all of programming: **counting**. How many votes did each person get? How many times does each word appear? Then you'll meet **tables**: lists inside lists, with rows and columns, like a spreadsheet or Miss Saima's times-table chart.

## Yesterday, today, tomorrow

- **Yesterday:** tuples, unpacking, returning two values; dictionaries: look up, add, change, delete, loop.
- **Today:** **counting** with a dictionary; dictionaries whose values are **lists**; **2D lists** (tables): rows, columns, totals, printing a grid.
- **Tomorrow (Lab 12):** Uncle's **shop stock manager**: prices, stock, sales and a low-stock warning, all in one dictionary.

## Our story: The class election (Programming, Chapter 57)

Laila came home from school bursting with news. Her class had elected a class monitor.

"Miss Saima gave everyone a slip of paper, and we wrote one name and folded it, and put it in her bag. And then she read them out one by one, and Sana drew lines on the board."

She showed Zarak in her exercise book. Under each name, a row of little lines, in groups of five:

```
Laila    ||||| ||||| |||
Asad     ||||| ||
Sana     ||||| |||
Bilal    |||||
```

"Who won?" asked Zarak, though he could see.

"**Me**," said Laila. "Thirteen votes." She tried to look modest and failed completely.

Zarak looked at the tally. It was, he realised, a dictionary. Each name was a key, and each row of lines was its value. For each slip, Miss Saima found the name and added one line. If a new name came up, Sana wrote it on the board and gave it its first line.

"You know what's strange?" said Laila. "Asad is the cleverest boy in the class. And Shahzeb's friend Bilal is the youngest. But their votes counted exactly the same. One slip, one line."

"That's the whole idea," said Zarak.

"Is it fair, though? Shouldn't the cleverest person's vote count more?"

Zarak opened his mouth to answer, and found that it was a harder question than it looked.

> **Big question for you:** In an election, every vote counts the same: the cleverest and the youngest, the richest and the poorest. Why do we do it this way? What would go wrong if some people's votes counted more? Are there decisions where it **would** be right to listen to some people more than others?

---

## Today's goals

1. Count things with a dictionary: `counts[x] = counts.get(x, 0) + 1`.
2. Find the key with the biggest count.
3. Store a **list** as a dictionary value: `stock["charger"] = [900, 5]`.
4. Make and use a **2D list** (a table): `sales[row][column]`.
5. Total each row and each column, and print a table in neat columns.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `counts[name] = counts.get(name, 0) + 1` and `print(sales[r][c])`

---

## Part 1: Counting votes

Here are the slips from a small election:

```python
votes = ["Laila", "Asad", "Laila", "Sana", "Asad", "Laila", "Bilal", "Sana", "Laila"]
```

Count them the way Miss Saima did. Start with an empty board (`{}`). For each slip: if the name is already on the board, add one; if not, write it with its first vote.

```python
counts = {}
for name in votes:
    if name in counts:
        counts[name] += 1
    else:
        counts[name] = 1
print(counts)
```

```
{'Laila': 4, 'Asad': 2, 'Sana': 2, 'Bilal': 1}
```

`counts[name] += 1` works because the key is already there. If it weren't, `counts[name] += 1` would give a `KeyError`: you can't add one to something that doesn't exist. That's why we need the `if`.

### The short way

`.get` can do the `if` for you. `counts.get(name, 0)` gives the count so far, or **0** if the name is new. Add one, and store it:

```python
counts = {}
for name in votes:
    counts[name] = counts.get(name, 0) + 1
```

This one line is the **counting pattern** **[N1]**. You'll use it all your life: counting words, letters, sales, visitors, errors, sheep.

### Who won?

"Biggest so far" (Week 5), with a dictionary:

```python
winner = ""
for name, n in counts.items():
    if winner == "" or n > counts[winner]:
        winner = name
print("Winner:", winner, "with", counts[winner], "votes")
```

`Winner: Laila with 4 votes`

And a little bar chart, with names in alphabetical order:

```python
for name in sorted(counts):
    print(f"{name:6} {'*' * counts[name]} {counts[name]}")
```

```
Asad   ** 2
Bilal  * 1
Laila  **** 4
Sana   ** 2
```

> 💭 **Pause and think:** If two people get the same number of votes, which one does our program choose as the winner? (Look at the `>`: does a tie replace the winner?) Our program quietly decides a tie in one person's favour, and nobody would know. In a real election, a tie needs a fair rule that everyone agreed on **before** the counting. Should programs that make decisions always tell us when they had to break a tie?

---

## Part 2: Counting words

The counting pattern works on anything you can loop over. Counting words:

```python
text = "the sheep and the goats and the lambs came home"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
for word, n in counts.items():
    print(word, n)
```

```
the 3
sheep 1
and 2
goats 1
lambs 1
came 1
home 1
```

Real programs do exactly this, on millions of words: a search engine counting which words appear on a web page, or a spam filter counting suspicious words in an email. And code-breakers counted **letters** (the most common letter in English is `e`) to crack codes like Caesar's.

---

## Part 3: A dictionary of lists

A dictionary's **value** can be anything, including a list. Uncle wants to know each product's price **and** how many he has in stock:

```python
stock = {
    "charger": [900, 5],
    "cable": [250, 12],
    "mouse": [600, 0],
}
```

Each value is a list: `[price, quantity]`.

```python
print(stock["charger"])          # [900, 5]
print(stock["charger"][0])       # 900   (the price)
print(stock["charger"][1])       # 5     (how many)
```

`stock["charger"][1]` reads from left to right: "in `stock`, find `charger`; in that list, take item 1".

Uncle sells one charger:

```python
stock["charger"][1] -= 1
print(stock["charger"])          # [900, 4]
```

You can unpack the list, just like a tuple:

```python
for name, info in stock.items():
    price, qty = info
    print(f"{name:8} Rs {price:5,}  in stock: {qty}")
```

```
charger  Rs   900  in stock: 4
cable    Rs   250  in stock: 12
mouse    Rs   600  in stock: 0
```

How much is all Uncle's stock worth? Price times quantity, for every product, added up:

```python
total = 0
for name, info in stock.items():
    total += info[0] * info[1]
print("Stock value: Rs", total)       # Stock value: Rs 6600
```

(Why a list and not a tuple here? Because the quantity **changes** every time Uncle sells something. Tuples can't change; lists can.)

---

## Part 4: Tables: lists inside lists

Uncle writes down how many chargers, cables and mice he sells each day:

| | Charger | Cable | Mouse |
|---|---|---|---|
| Mon | 3 | 5 | 2 |
| Tue | 1 | 4 | 0 |
| Wed | 2 | 6 | 1 |

In Python, a table is a **list of rows**, and each row is a list. This is called a **2D list** **[N2]** (two-dimensional: it has rows **and** columns):

```python
sales = [
    [3, 5, 2],     # Monday:    chargers, cables, mice
    [1, 4, 0],     # Tuesday
    [2, 6, 1],     # Wednesday
]
```

```python
print(sales[1])          # [1, 4, 0]   row 1: all of Tuesday
print(sales[1][0])       # 1           row 1, column 0: Tuesday's chargers
print(sales[2][1])       # 6           Wednesday's cables
print(len(sales))        # 3           rows
print(len(sales[0]))     # 3           columns (items in a row)
```

**Row first, then column**: `sales[row][column]`. Say it out loud: "row 2, column 1". (Like a spreadsheet, where you find a cell by its row and its column.)

Change a cell the same way: Uncle forgot a mouse on Tuesday.

```python
sales[1][2] = 1
```

### Row totals and column totals

Each **row** is a list, so `sum(row)` totals a day:

```python
DAYS = ["Mon", "Tue", "Wed"]
ITEMS = ["Charger", "Cable", "Mouse"]

for r in range(len(sales)):
    print(DAYS[r], sum(sales[r]))
```

A **column** is spread across all the rows, so you need a loop **down** the rows, adding the same column from each one:

```python
for c in range(len(ITEMS)):
    total = 0
    for r in range(len(sales)):
        total += sales[r][c]
    print(ITEMS[c], total)
```

(With the original table: Mon 10, Tue 5, Wed 9; Charger 6, Cable 15, Mouse 3.)

### Printing the table

A nested loop (Week 6): the outer loop goes down the rows, the inner loop goes across the columns. `end=""` keeps each row on one line:

```python
print(f"{'':5}", end="")
for item in ITEMS:
    print(f"{item:>9}", end="")
print()
for r in range(len(sales)):
    print(f"{DAYS[r]:5}", end="")
    for c in range(len(ITEMS)):
        print(f"{sales[r][c]:9}", end="")
    print()
```

```
       Charger    Cable    Mouse
Mon          3        5        2
Tue          1        4        0
Wed          2        6        1
```

- `{'':5}`: five spaces, so the headings start above the numbers.
- `:>9`: a new format code. The `>` pushes the text to the **right** of its 9 spaces, so the headings line up with the numbers (numbers are pushed right already).

---

## Part 5: Miss Saima's chart

Remember Miss Saima's times-table chart on Laila's classroom wall? It's a 2D list. Build it row by row:

```python
table = []
for r in range(1, 11):
    row = []
    for c in range(1, 11):
        row.append(r * c)
    table.append(row)

print(table[6][7])      # 56
```

Why `table[6][7]` for 7 × 8? Because the row for 7 is at **index 6**, and the column for 8 is at **index 7**. (Indexes start at 0, but the times tables start at 1.)

Print it:

```python
for row in table:
    for x in row:
        print(f"{x:4}", end="")
    print()
```

```
   1   2   3   4   5   6   7   8   9  10
   2   4   6   8  10  12  14  16  18  20
   3   6   9  12  15  18  21  24  27  30
   ...
  10  20  30  40  50  60  70  80  90 100
```

### A trap: copying rows

You might think a 3 × 3 table of zeros could be made like this:

```python
grid = [[0] * 3] * 3
grid[0][0] = 9
print(grid)       # [[9, 0, 0], [9, 0, 0], [9, 0, 0]]   !!!
```

One change appeared in **every** row! `* 3` didn't make three rows. It made **one** row and three **names** for it (remember Week 9: lists are shared). Always build a table with a loop, so each row is a new list:

```python
grid = []
for r in range(3):
    grid.append([0] * 3)
grid[0][0] = 9
print(grid)       # [[9, 0, 0], [0, 0, 0], [0, 0, 0]]
```

> 💭 **Pause and think:** A table is just a list of lists, and a list of lists of lists would be a **cube** (rows, columns and layers). A picture on a screen is a table of pixels (ICT Week 4); a video is a list of pictures. Almost everything a computer stores is built from a few simple pieces, nested inside each other. Is the world built like that too: cells inside bodies, people inside families, families inside villages?

---

## Summary (read twice)

- **Counting pattern:** `counts = {}`, then for each `x`: `counts[x] = counts.get(x, 0) + 1`.
- **Biggest count:** "biggest so far" over `counts.items()`, remembering the **key**.
- A dictionary's values can be **lists**: `stock["charger"] = [900, 5]`; `stock["charger"][1] -= 1`.
- **2D list:** a list of rows. `table[row][column]`, row first.
- **Row total:** `sum(table[r])`. **Column total:** loop down the rows adding `table[r][c]`.
- **Print a table:** nested loops, `end=""`, and widths like `:9` and `:>9`.
- Build tables with a **loop**, not `[[0] * 3] * 3` (that makes one shared row).

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Counted votes the long way and the short way; found the winner; printed a bar chart.
- [ ] Counted words in a sentence.
- [ ] Made a dictionary of `[price, quantity]` lists; sold one; worked out the stock value.
- [ ] Made the sales table; read cells; changed a cell.
- [ ] Totalled rows and columns; printed the table in columns.
- [ ] Built Miss Saima's 10 × 10 chart with nested loops.
- [ ] Saw the `[[0] * 3] * 3` trap, and fixed it with a loop.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Draw the table before you code it.** For any 2D list, draw a grid on paper, write the row indexes down the side and the column indexes across the top, and fill in a few numbers. Then, for every `table[r][c]` in your code, put your finger on the cell. Most 2D bugs are rows and columns swapped, and a drawing shows them at once.

## Study tip

**Count something real.** This week, count something in your own life with a tally: the colours of cars that pass your house in ten minutes, the birds you see, the words your little brother or sister says most. Then type your tally into a Python dictionary and print a bar chart. Data you collected yourself is much more interesting to program than made-up data.

---

## Revision questions

1. Why does `counts[name] += 1` give a `KeyError` the first time a name appears? How does `.get(name, 0)` fix it?
2. Write the counting loop for the letters of `"banana"`. What is the dictionary at the end?
3. `stock = {"cable": [250, 12]}`. What are `stock["cable"][0]` and `stock["cable"][1]`? Write one line that adds 10 cables to the stock.
4. `t = [[1, 2, 3], [4, 5, 6]]`. What are `t[0][2]`, `t[1][0]`, `len(t)` and `len(t[0])`?
5. Write a loop that prints the total of each **column** of `t`.
6. In Miss Saima's chart, where is 9 × 4? Why?
7. What goes wrong with `[[0] * 3] * 3`? How do you make a table of zeros properly?

## Homework

1. Write `letter-count.py`: ask for a sentence, and count how many times each **letter** appears (ignore spaces, punctuation and capitals: use `isalpha` and `.lower()`). Print the letters in alphabetical order with their counts, and say which letter is the most common.
2. Write `marks-table.py`: a 2D list of marks for 4 students in 3 subjects:
   ```python
   NAMES = ["Zarak", "Imran", "Asad", "Hina"]
   SUBJECTS = ["PF", "Maths", "English"]
   marks = [
       [47, 38, 41],
       [41, 44, 36],
       [35, 30, 45],
       [49, 46, 40],
   ]
   ```
   Print the table in neat columns, each student's **total**, and each subject's **average** (to 1 decimal place).

---

## Connections: how today links to everything else

- **Week 5:** "biggest so far", now finding the most votes.
- **Week 6:** nested loops, now going across rows and columns.
- **Week 9:** lists are shared, which explains the `[[0] * 3] * 3` trap.
- **Week 10:** `split()` makes the words to count; `isalpha` and `.lower()` clean letters.
- **ICT Week 4:** a picture is a table of pixels, which is a 2D list. **ICT Week 9:** a spreadsheet is a table; `sum(row)` is the SUM of one row.
- **Tomorrow (Lab 12):** the stock manager, built on a dictionary of `[price, quantity]` lists.

## End of Programming, Chapter 57

After dinner, Zarak typed in Laila's tally from the board. He had to make up the slips, in a list, so that the counts came out right: thirteen Lailas, seven Asads, eight Sanas, five Bilals.

Laila watched the bar chart appear:

```
Asad   ******* 7
Bilal  ***** 5
Laila  ************* 13
Sana   ******** 8
```

"Mine's the longest," she said, very satisfied.

Then she was quiet for a while. "Zarak... thirteen is less than half. Seven and eight and five is twenty. Twenty people **didn't** vote for me."

Zarak added it up. She was right: 33 slips, and 20 of them for someone else.

"But you got the most," he said. "That's how it works."

"I know." Laila looked at the chart. "But I should be a good monitor for the twenty as well. Not just the thirteen."

Zarak thought that was wiser than most grown-ups he'd heard on the radio, and said so. Laila pretended not to be pleased.

---

## A word for you before you sleep

Today you learned to count with a dictionary and to build tables from lists. The counting pattern, `counts[x] = counts.get(x, 0) + 1`, is one line, and it's used everywhere: in elections, in shops, in search engines, in science. Tables are how computers hold pictures, spreadsheets, game boards and maps. And remember Laila: a count tells you who won, but it also tells you who didn't vote for you. Good programmers, like good monitors, look at all of the data.

---

## Notes (hard words explained)

- **[N1] Counting pattern:** the common way to count things with a dictionary: `counts[x] = counts.get(x, 0) + 1`. Start each new key at 0, and add one each time.
- **[N2] 2D list (two-dimensional list):** a list whose items are lists, used as a table with rows and columns. Read a cell with `table[row][column]`.
- **Tally:** counting by drawing a line for each thing, often in groups of five.
