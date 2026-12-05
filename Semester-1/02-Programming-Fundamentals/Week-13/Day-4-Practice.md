# Programming Week 13, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-13` folder, Notepad, a spreadsheet program, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Files, all day. Today's golden rule: **after every run, open the file in Notepad and look.** Is it what you expected? Are the new lines there? Is there a header? Is the number of lines right? Files are the one place where you can always see exactly what your program did, so use it.

Many exercises need a file to read. When an exercise says "make the file first", type it in Notepad (save it in the `practice` folder, as **All files**, with the right name), or write a tiny Python program to make it.

## Yesterday, today, tomorrow

- **Yesterday (Lab 13):** the stock manager that remembers; the power cut test; a sales log; your code on GitHub.
- **Today:** 25 exercises on text files, CSV and programs that remember.
- **Tomorrow:** the Week 13 quiz.

## Our story: Ustad Gul's khata (Programming, Chapter 64)

Ustad Gul kept a **khata**: a small, greasy notebook under the counter of his tea stall, with the names of everyone who owed him money.

Imran was in it. So was Zarak, sometimes. So were half the students of the university, a few teachers, two security guards, and a man who'd moved to Karachi in 2019 and still owed forty rupees.

On Thursday, Zarak watched Ustad Gul search for Imran's page, licking his thumb, turning page after page.

"Ustad-ji, I could make you a program for that. Names and money in a file. You type a name, it shows you what they owe. Instantly."

Ustad Gul kept turning pages. "And where would the file be?"

"On a computer. Or your phone."

"And who else could see it?"

Zarak hesitated. "Well... anyone who used the phone. Or if it was copied, or on the internet..."

Ustad Gul found Imran's page, and wrote *60* under the last line. Then he closed the khata, and held it up.

"Beta, this book is between me and my customers. A student who owes me for tea is not a thief. He's a young man who's short this week. If this book was on the internet and his friends saw it, or his father, or a girl he likes..." He shook his head. "He would never come back to my stall. He would be ashamed. And for what? For a cup of tea."

He put the khata back under the counter, under the sugar tin. "Some books are for keeping. Not for showing."

Zarak thought about Uncle's sales log, which he'd been about to upload to GitHub. He decided not to.

> **Big question for you:** Ustad Gul's khata is private, not because he has anything to hide, but to protect the dignity of the people in it. Data about people (what they owe, their marks, their health, where they go) can help them or hurt them, depending on who sees it. When you write a program that keeps information about people, what promises should you make to them?

---

## How to work today

1. Folder: `Programming\Week-13\practice`. One `.py` file per exercise; the data files go in the same folder.
2. After every run: open the file in Notepad and look.
3. Remember: every line read from a file is a **string** with `\n` at the end. `.strip()`, then `int()` if it's a number.
4. If stuck: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `with open("menu.csv") as f:` and `item, price = line.strip().split(",")`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running.

**1.** 🟢
```python
with open("a.txt", "w") as f:
    f.write("one")
    f.write("two\n")
    f.write("three\n")
with open("a.txt") as f:
    print(f.read())
```

**2.** 🟢
```python
for i in range(3):
    with open("b.txt", "w") as f:
        f.write(f"line {i}\n")
with open("b.txt", "a") as f:
    f.write("end\n")
with open("b.txt") as f:
    print(f.read())
```

**3.** 🟡
```python
print("cable,250,12\n".strip().split(","))
```

**4.** 🟡 The file `nums.txt` has three lines: `5`, `10`, `15`.
```python
total = 0
with open("nums.txt") as f:
    for line in f:
        total += int(line.strip())
print(total)
```

**5.** 🟡 The file `c.csv` has three lines: `name,age`, `Gul,4`, `Spotty,3`.
```python
count = 0
with open("c.csv") as f:
    f.readline()
    for line in f:
        count += 1
print(count)
```

**6.** 🟡
```python
print("2026-12-09" < "2026-12-10", "9" < "10")
```
Why is the first one `True`, but the second one isn't?

---

## Section B: Text files 🟢🟡 (Exercises 7–11)

**7.** 🟢 Ask for 5 names and write them to `names.txt`, one per line. Then read the file back and print the names numbered: `1. Torn Ear`.

**8.** 🟢 Write `file_stats(filename)`, which returns **three** values: the number of lines, words and characters (not counting the new lines) in a text file. Test it on `hello.txt` from Day 1 (`Hello from Buner!` and `Baba has 45 animals.`): `(2, 7, 37)`.

**9.** 🟡 **To-do list.** `todo.txt` holds one task per line. Write a menu: `1. Show`, `2. Add`, `3. Quit`. Show prints the tasks numbered (or `Nothing to do!` if the file doesn't exist). Add **appends** a task. Close the program, run it again: the tasks are still there.

**10.** 🟡 **High score.** `highscore.txt` holds one number. Ask for today's score. If the file doesn't exist, or today's score is **higher** than the saved one, save it and print `New high score!`. Otherwise print `The high score is still 85.` (or whatever it is).

**11.** 🟡 **Shouting copy.** Read `hello.txt`, and write every line in **capitals** to a new file, `hello-upper.txt`. (Two files open at once: one to read, one to write.)

---

## Section C: CSV 🟢🟡🟠 (Exercises 12–17)

**12.** 🟢 Save Ustad Gul's menu, `{"chai": 60, "paratha": 80, "omelette": 120, "samosa": 40}`, to `menu.csv` with the header `item,price`. Open it in your spreadsheet.

**13.** 🟢 Load `menu.csv` back into a dictionary (prices as numbers). Check the round trip: `loaded == MENU` should be `True`.

**14.** 🟡 Make `class.csv`:
```
name,mark
Zarak,85
Imran,72
Asad,45
Hina,90
Bilal,66
```
Read it and print each student with their mark and grade (A 80+, B 65+, C 50+, otherwise F), lined up, then the class average: `Average: 71.6`.

**15.** 🟡 **Low-stock file.** Make a `stock.csv` like the lab's (with a few products at 3 or fewer). Read it, and write **only** the rows with `qty` 3 or less to a new file, `low-stock.csv`, **with** the same header. Uncle can print it and take it to the supplier.

**16.** 🟠 **Column totals from a file.** Make `milk.csv`:
```
day,gori,kali,bhuri
Mon,4,3,5
Tue,5,3,4
Wed,4,2,5
Thu,6,3,5
Fri,5,4,4
```
Read it, and print each cow's total, using the **header** for the names (so the program would still work with different cows): `Gori 24`, `Kali 15`, `Bhuri 23`.

**17.** 🟠 **Two sellers, one total.** Faheem and Uncle each keep a sales file:

`faheem.csv`: `product,qty`, `cable,3`, `mouse,1`, `charger,2`
`uncle.csv`: `product,qty`, `cable,2`, `earbuds,1`, `charger,1`

Write `add_sales(filename, totals)`, which reads one file and adds its sales into the `totals` dictionary. Call it for both files, then save `total.csv`, sorted A–Z: `cable,5`, `charger,3`, `earbuds,1`, `mouse,1`.

---

## Section D: Programs that remember 🟡🟠 (Exercises 18–21)

**18.** 🟡 **How many times?** Every time this program runs, it prints `This program has run 3 times.` (with the right number). Keep the count in `counter.txt`.

**19.** 🟡 **The phone book remembers.** Take last week's `phone-book.py`. At the start, load the book from `phone-book.csv` (header `name,number`) if it exists. Every time a number is added, save the whole book. Test: add someone, close, run again, look them up.

**20.** 🟠 **Any table, saved.** Write `save_table(table, filename)` and `load_table(filename)` for a 2D list of **whole numbers** (no header: just rows of numbers separated by commas). Test the round trip with Miss Saima's 10 × 10 times-table chart from Week 12. The first line of the file should be `1,2,3,4,5,6,7,8,9,10`.

**21.** 🟠 **Baba's book, studied.** Make a `flock-log.txt` like Day 1's, with these 5 days:
```
2026-12-01 45 45
2026-12-02 45 43
2026-12-03 45 45
2026-12-04 45 44
2026-12-05 45 45
```
Read it and print: how many days are recorded, on how many days something was missing, the total missing over all the days, and the worst day: `5 days, 2 with missing animals, 3 missing in all. Worst day: 2026-12-02 (2 missing).`

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

**22.** This should add up the numbers in `nums.txt`. It crashes: `TypeError: unsupported operand type(s) for +=: 'int' and 'str'`. Why? Fix it.
```python
total = 0
with open("nums.txt") as f:
    for line in f:
        total += line
print(total)
```

**23.** This should keep a diary. But however many times you run it, `diary.txt` only ever has **one** line: the latest. Why? Fix it.
```python
from datetime import date

entry = input("What happened today? ")
with open("diary.txt", "w") as f:
    f.write(f"{date.today()} {entry}\n")
print("Saved.")
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **The five most common words.** Make `story.txt` with this text (three lines):
```
Baba counts the sheep. The sheep come home, and Baba counts them again.
Every evening the sheep come down the hill, and every evening Baba is waiting.
The book remembers. The sheep do not.
```
Count every word, ignoring capitals and the punctuation `.,!?` at the ends of words (`word.strip(".,!?")`). Print the 5 most common: `the 6`, `sheep 4`, `baba 3`, and two more with 2. (Hint: Week 12, Exercise 10's trick: make `(count, word)` tuples and sort them.)

**25.** 🔴 **Commas inside quotes.** Real CSV files put a value with a comma inside **double quotes**: `"Ghani Lala, cloth",500,3`. Write `split_csv_line(line)`, which splits a line at commas, **except** commas inside quotes, and removes the quotes. Go through the line one character at a time, with a **flag** `in_quotes` that flips each time you see `"`. Test:
- `'"Ghani Lala, cloth",500,3'` → `['Ghani Lala, cloth', '500', '3']`
- `'cable,250,12'` → `['cable', '250', '12']`
- `'a,,b'` → `['a', '', 'b']`

(Python's `csv` module does exactly this. Now you know what's inside it.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add `save_table`, `load_table` and `file_stats` to `toolbox.py`.
4. Upload the `practice` folder to GitHub (but think first: is there any private data in your files?).

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first.
- [ ] Section B: names, file stats, to-do list, high score, shouting copy.
- [ ] Section C: menu round trip, class grades, low-stock file, column totals, two sellers.
- [ ] Section D: run counter, phone book that remembers, any table saved, Baba's book studied.
- [ ] Section E: both bugs explained and fixed.
- [ ] Section F: at least one challenge.
- [ ] Opened every file in Notepad after running.
- [ ] Tools in `toolbox.py`; checked, scored, uploaded.

## Skill tip

**Make small test files by hand.** Before you write a program that reads a file, make a tiny version of that file yourself in Notepad: three or four lines, with numbers you can add up in your head. Then you know exactly what the right answer is. Once it works on the tiny file, try it on the big one. A test you can check in your head is worth more than a big test you can't check at all.

## Study tip

**Think about privacy before you share.** This week you started uploading to GitHub. Before every upload, ask Ustad Gul's question: "Is there anything here about a real person that they wouldn't want strangers to see?" Real marks, real phone numbers, real debts and real addresses stay on your computer. Make up test data instead: Baba's sheep don't mind.

---

## Connections: how today links to everything else

- **This week:** text files, modes, CSV, save and load, logs, GitHub.
- **Week 5:** high scores and counters (biggest so far, counting). **Week 6:** `continue`.
- **Week 10:** `strip`, `split`, `upper`; a flag in a loop (Exercise 25).
- **Week 12:** dictionaries, the counting pattern, sorting tuples, 2D lists, all saved to files now.
- **ICT Week 14 (coming):** safety and security. Exercise 23's lost diary and Ustad Gul's khata are the first steps: protect data from mistakes, and protect people's privacy.
- **Week 14:** a file with a bad line (a letter where a number should be) crashes every program you wrote today. Next week: how to stop that.

## End of Programming, Chapter 64

The next day, Zarak went back to Ustad Gul's stall with a small notebook. A new one, plain, with a strong cover.

"For your khata, Ustad-ji. The old one's falling apart."

Ustad Gul turned it over in his hands. "No computer?"

"No computer. You were right. Some books are for keeping, not showing. This one's for keeping."

Ustad Gul smiled, and Zarak saw that he was pleased, more pleased than the notebook deserved. He opened the old khata, found Imran's page, and, carefully, crossed out the sixty rupees.

"Tell your friend," he said, "that a man who gives me a good notebook has paid for his friend's tea."

---

## A word for you

Twenty-five exercises with files: writing, appending, reading, CSV in and out, programs that count their own runs and remember their own data. You can now build programs that last longer than one run, which is what makes software truly useful. And you've learned something just as important from Ustad Gul: the power to keep information comes with a duty to keep it well. Good programmers protect the data, **and** the people in it.
