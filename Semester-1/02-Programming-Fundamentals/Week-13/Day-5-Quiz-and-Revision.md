# Programming Week 13, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Thirteen weeks. This week your programs learned to **remember**: text files and CSV files, writing, appending and reading, saving and loading, a sales log that survives a power cut, and your code safe on GitHub. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on files and CSV.
- **Today:** revise Week 13, take the quiz, mark it.
- **Next week:** **crash-proof programs**: catching errors with `try` and `except`, testing with `assert`, and writing clean code that other people can read.

## Our story: The letter O (Programming, Chapter 65)

On Saturday morning, `stock.py` wouldn't start.

Uncle phoned Zarak at half past eight. "It's broken. It shows red writing, and then nothing. Faheem didn't touch it. Nobody touched it!"

Zarak came on his bicycle. The red writing was waiting for him:

```
Traceback (most recent call last):
  File "stock.py", line 143, in <module>
    stock = load_stock(STOCK_FILE)
  File "stock.py", line 41, in load_stock
    stock[name] = [int(price), int(qty)]
ValueError: invalid literal for int() with base 10: '1O'
```

`'1O'`. Zarak looked at it for a long time. Then he opened `stock.csv` in Notepad.

`headphones,1200,1O`

Not ten. One and a capital **O**.

"Chacha, did someone change the stock in the spreadsheet last night?"

Uncle looked at Faheem. Faheem looked at the floor. "Ten headphones came," he said quietly. "I typed it in the sheet, like Chacha does. I was quick."

Uncle's O-for-zero habit, from the repair notebook, had found its way into his helper's fingers.

Zarak fixed the `O` in ten seconds. The program started. But he stood there, thinking.

One wrong letter, in one line, in one file, and the whole program refused to start. Not just the headphones: the whole shop. And it wasn't Faheem's fault, really. People make typing mistakes. That's what people do. A program that falls over at the first wrong letter isn't a strong program.

"Chacha," he said, "next week, I'm going to teach it to **survive** a mistake like that. It should say: *Line 5 has a problem, I'll skip it, please check it*, and carry on with the rest."

"Can you do that?"

"Sir Rahim says next week is crash-proof programs." Zarak smiled. "And it's been on my list since your receipt program, Chacha. Remember the page? *Crashes if the user types words: Week 14.*"

> **Big question for you:** The program crashed completely because of one wrong letter. People are like this sometimes too: one small mistake, or one harsh word, and they give up on a whole day, a whole friendship, a whole subject. What does it mean to be strong enough to notice a mistake, deal with it, and carry on? Who do you know who's like that?

---

## Part 1: Revision (20 minutes)

### Week 13 in one page

| Idea | Remember |
|---|---|
| **Why files** | RAM forgets when the program ends; files on the disk remember |
| **Open** | `with open(name, mode) as f:` closes the file by itself at the end of the block |
| **Modes** | `"r"` read (default; missing file → `FileNotFoundError`); `"w"` **wipes** then writes; `"a"` adds to the end |
| **Write** | `f.write(text)`: strings only, **no** automatic new line: add `"\n"`; numbers via `str()` or an f-string |
| **Read** | `f.read()` all; `f.readline()` one line; `for line in f:` line by line |
| **Every line** | a **string** ending in `\n`: `.strip()`, then `int()`/`float()` |
| **Exists?** | `import os`, `os.path.exists(name)` |
| **CSV** | one row per line, values separated by commas, usually a **header** first |
| **Read CSV** | `f.readline()` skips the header; `name, price = line.strip().split(",")`; convert numbers |
| **Empty lines** | `if line == "": continue` |
| **Save / load** | write each item or row as a line; read each line back and convert; test the **round trip** with `==` |
| **Remembering program** | load at the start (or starting data on the first run); work in memory; save after every change |
| **Logs** | append only (`"a"`); header only when the file is new |
| **GitHub** | a repository; Upload files; a clear commit message; no private data |

### Quick self-test (out loud)

1. Which mode would you use for Baba's book? For Uncle's stock file? Why are they different?
2. Why does every number read from a file need `int()`?
3. How does the reading code skip a CSV header?
4. What are the three steps of a program that remembers?
5. Why does the lab's stock manager save after **every** sale, not just at the end?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. Which mode **adds** to the end of a file, keeping what's already there?
   (a) `"r"` (b) `"w"` (c) `"a"` (d) `"x"`
2. You open an existing file with mode `"w"`. What happens to what was in it?
   (a) it's kept (b) it's wiped (c) an error (d) it's moved to the end
3. `f.write(45)` gives:
   (a) `45` in the file (b) `"45\n"` in the file (c) `TypeError` (d) `ValueError`
4. Opening a file that doesn't exist with mode `"r"` gives:
   (a) an empty file (b) `None` (c) `FileNotFoundError` (d) `KeyError`
5. Each `line` in `for line in f:` is:
   (a) a list (b) a string, usually ending in `\n` (c) a number (d) a tuple
6. What is the main advantage of `with open(...) as f:`?
   (a) it's faster (b) it closes the file automatically (c) it can't wipe files (d) it reads numbers as numbers
7. `"mouse,600,2\n".strip().split(",")` gives:
   (a) `["mouse", 600, 2]` (b) `["mouse", "600", "2"]` (c) `"mouse 600 2"` (d) `["mouse,600,2"]`
8. A CSV file's first line is `product,price,qty`. This line is called the:
   (a) title (b) key (c) header (d) commit

### Part B: Short answers (10 marks)

9. (2 marks) Write exactly what this prints:
   ```python
   with open("q.txt", "w") as f:
       f.write("Gul\n")
       f.write("Bahar")
   with open("q.txt", "a") as f:
       f.write("Spotty\n")
   with open("q.txt") as f:
       for line in f:
           print(line.strip())
   ```
10. (2 marks) `t.csv` has three lines: `product,qty`, `cable,9`, `mouse,0`. Write exactly what this prints:
    ```python
    with open("t.csv") as f:
        first = f.readline()
        second = f.readline()
    print(first.strip(), "|", second.strip().split(","))
    ```
11. (3 marks) Uncle's program loads `stock.csv` when it starts, but only saves it when the user chooses "Close". Explain what goes wrong in a power cut. How did the lab's version avoid it? Why does the **sales log** use `"a"` and the **stock file** use `"w"`?
12. (3 marks) Write a function `read_numbers(filename)` that **returns** a list of the whole numbers in a text file, one number per line, **skipping** any empty lines. For a file with the lines `5`, `10`, (empty), `15`, it returns `[5, 10, 15]`.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-13\quiz\milk-record.py`. Bibi wants to record each day's milk from her three cows, Gori, Kali and Bhuri, and see the totals so far. Write a program that:

    - starts with **2 comment lines**;
    - has a function **`add_day(filename, day, litres)`** that **appends** one line to `milk-log.csv`: the day and the three numbers, separated by commas. If the file is **new**, it writes the header `day,gori,kali,bhuri` first;
    - has a function **`read_log(filename)`** that **returns** a 2D list: one row of **three whole numbers** for each day in the file (skip the header);
    - asks for the day and the litres from each cow, adds the day, then reads the whole log and prints how many days are recorded, and each cow's total so far.

    Delete `milk-log.csv` if it exists. Then run the program **three times**: `Mon 4 3 5`, then `Tue 5 3 4`, then `Wed 4 2 5`. The third run should end with:

    ```
    Days recorded: 3
    Gori   13 litres
    Kali   8 litres
    Bhuri  14 litres
    ```

    And `milk-log.csv` should have exactly 4 lines.

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to crash-proof programs! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (modes, reading lines) and Day 2 (CSV); re-do Sections A, B and C of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 13** in the [Programming README](../README.md).
2. Upload `Week-13` to your `programming-fundamentals` repository on GitHub, with a clear commit message. (This is your backup now, as well as your USB.)
3. Thirteenth stone in the bag.
4. Tonight, ask someone at home what records your family keeps, and where. Is there one that should have a second copy?

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 13 ticked; uploaded to GitHub; thirteenth stone.
- [ ] Talked about family records at home.

## Skill tip

**For file questions, draw the file.** On paper, draw a box for the file, and go through the code line by line. `"w"`: rub out the box. `"a"`: write at the bottom. `write("Bahar")` with no `\n`: the next write continues on the **same** line. `readline()`: put your finger on the next line. Then answer from your drawing, not from what you expect.

## Study tip

**Revise by explaining the "why".** For each row of the one-page table, don't just remember the rule; say **why** it's true. Why does `"w"` need care? (It wipes.) Why `strip()`? (The `\n`.) Why save after every change? (Power cuts.) A rule you can explain is a rule you'll still remember in the exam, and long after.

---

## Connections: how today links to everything else

- **This week:** text files, modes, CSV, save and load, logs, GitHub.
- **Week 5:** the sheep counter, which can now remember. **Week 12:** dictionaries and tables, now saved.
- **ICT Weeks 9, 10 and 13:** spreadsheets and CSV; GitHub.
- **ICT Week 14:** passwords, viruses, phishing and **backups**: two books are better than one.
- **Next week:** `try` and `except`: a program that meets `1O` in a file, or `two` from a user, and carries on instead of crashing.

## End of Programming, Chapter 65

That night, the thirteenth stone went into the green bag.

Zarak sat with Baba while he wrote in the book. *45.* Then Zarak typed the same number into `flock-diary.py`, and it said `Saved`.

Two books.

"Baba," said Zarak, "what do you do if you make a mistake in the book? If you write the wrong number?"

Baba thought about it. "I draw one line through it, so it can still be read. And I write the right number next to it." He turned back some pages, and showed him: there, from years ago, *43* crossed out with one neat line, and *45* written beside it. "I don't tear out the page. And I don't stop writing the book."

Zarak thought about Saturday morning, and the red writing, and the whole shop stopped by one wrong letter.

"My program tears out the whole book," he said. "One wrong number, and it won't open at all."

Baba looked at him over his glasses. "Then it's a very proud program," he said. "Teach it some humility."

Zarak laughed. But he wrote it down.

---

## A word for you

Thirteen stones. This week, your programs stopped forgetting. They can keep a book, share a table with a spreadsheet, survive a power cut, and wait safely on GitHub for years. You've also seen the next problem clearly: real data, typed by real people, has mistakes in it, and a strong program must expect them. Next week, you'll teach your programs Baba's way with mistakes: draw a line through it, write a note, and keep going.
