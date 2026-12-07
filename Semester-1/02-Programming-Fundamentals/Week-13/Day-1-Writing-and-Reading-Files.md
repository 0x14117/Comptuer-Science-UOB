# Programming Week 13, Day 1: Files: Writing and Reading Text

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-13` folder, Notepad, notebook, a pen

---

## Welcome to Week 13, my friend

Every program you've written so far has had the memory of a goldfish. While it runs, it knows everything: Uncle's stock, Shahzeb's words, the votes. The moment it stops, it forgets it all, and next time it starts from nothing. This week, your programs learn to **keep a book**: to write what they know into a **file** on the disk, and read it back next time. Today: writing and reading plain text files.

## Yesterday, today, tomorrow

- **Last week:** tuples, dictionaries, counting, tables; Uncle's stock manager, which forgot everything every night.
- **Today:** **files**: `open`, write (`"w"`), add to the end (`"a"`), read (`"r"`); `with`; reading line by line; checking whether a file exists. Baba's sheep counter finally **remembers** every evening.
- **Tomorrow:** **CSV** files: tables and dictionaries saved in a form any spreadsheet can open.

## Our story: Baba's book (Programming, Chapter 61)

On Monday evening, Zarak asked Baba if he could see the book.

Baba looked at him for a moment, then went to the tin trunk in the corner, and lifted out a thick notebook wrapped in a plastic bag. He unwrapped it carefully.

The first pages were in Baba's father's handwriting, brown with age. A date, a number, sometimes a word or two. *45. 2 lambs born.* *41. Wolf near the stream.* Later, the handwriting changed to Baba's: bigger, slower, but the same pattern. Date. Number. A few words.

"Forty years," said Baba. "Every evening, after the count, I write it. Even when I was sick, your Bibi wrote it for me."

Zarak turned the pages. Here was the winter of the big snow, when the number dropped from 52 to 38 in one week. Here was the spring of the sickness, when it fell to 30. And here, in Baba's slow handwriting, the day Zarak was born: *45. A grandson. Zarak.* He hadn't known that, on the day he was born, Baba had still gone out and counted the sheep.

He sat very still.

"Your program counts very well," said Baba quietly. "But in the morning it remembers nothing. My book remembers everything. Can your program have a book?"

"Yes," said Zarak, and his voice wasn't quite steady. "This week, Baba. It will have a book."

> **Big question for you:** Baba's book holds forty years of his flock, and a moment from Zarak's own life that he didn't know about. Records can hold history that no one remembers any more. What records does your family keep: papers, photos, a family tree, a notebook like Baba's? What would be lost if they were lost?

---

## Today's goals

1. Explain the difference between **memory** (RAM) and **storage** (the disk).
2. **Write** a text file, and **read** it back.
3. Use `with open(...) as f:` so files are always closed properly.
4. Choose the right mode: `"w"` (start fresh), `"a"` (add to the end), `"r"` (read).
5. Read a file **line by line**, and clean each line with `.strip()`.
6. Check if a file exists before reading it.
7. Give Baba's sheep counter a book.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `with open("flock-log.txt", "a") as f:` and `f.write(line + "\n")`

---

## Part 1: Why programs forget

Remember ICT Week 2: a computer has **RAM** (memory) and **storage** (the hard disk or SSD).

- **RAM** is fast, and it's where a running program keeps its variables, lists and dictionaries. But it's wiped when the program ends, or the power goes off.
- **Storage** is slower, but it **keeps** things with the power off. Your `.py` files, photos and documents live there, in **files** **[N1]**.

So, to remember something, a program must **write** it into a file on the disk, and next time **read** it back into variables. Like Baba: the count is in his head in the evening (RAM), and he writes it in the book (storage) before he sleeps.

---

## Part 2: Writing a file

Save as `Programming\Week-13\first-file.py`:

```python
f = open("hello.txt", "w")
f.write("Hello from Buner!\n")
f.write("Baba has 45 animals.\n")
f.close()
print("Done.")
```

Run it. Nothing exciting appears on the screen. But now open your `Week-13` folder in File Explorer: there's a new file, **`hello.txt`**. Open it with Notepad. There are your two lines.

- `open("hello.txt", "w")` opens a file for **writing** (`"w"`). If it doesn't exist, it's **created**. It's found (or made) in the **same folder** as your program.
- `f` is a **file object** **[N2]**: a handle on the open file. You use it to write and read.
- `f.write(...)` writes a string. It does **not** add a new line by itself, unlike `print`. You must put `\n` at the end (Week 1: `\n` is the new-line character).
- `f.close()` closes the file, and makes sure everything is really saved on the disk.

`write` only takes **strings**. To save a number, change it first: `f.write(str(45) + "\n")`, or use an f-string: `f.write(f"{count}\n")`.

**Warning about `"w"`:** if the file already exists, `"w"` **wipes it clean** first. Run `first-file.py` three times: the file still has only two lines, not six. That's what you want for "save the latest version", and a disaster if you wanted to keep the old lines.

---

## Part 3: Reading a file

```python
f = open("hello.txt", "r")
text = f.read()
f.close()
print(text)
```

`f.read()` reads the **whole file** into one string, new lines and all.

### `with`: closing by itself

Forgetting `f.close()` is a very common mistake: the file may not be fully saved. Python has a better way:

```python
with open("hello.txt", "r") as f:
    text = f.read()
print(text)
```

The file is open for the **indented block** under `with`, and is closed **automatically** when the block ends, even if something goes wrong inside it. From now on, always use `with`.

(`"r"` is the default, so `open("hello.txt")` means the same as `open("hello.txt", "r")`.)

### Line by line

Most of the time, you want a file one **line** at a time. A `for` loop over a file gives you its lines:

```python
with open("hello.txt") as f:
    for line in f:
        print(line)
```

```
Hello from Buner!

Baba has 45 animals.

```

Why the empty lines? Each `line` still has its `\n` at the end, and `print` adds **another** one. Clean each line with `.strip()` (Week 10):

```python
with open("hello.txt") as f:
    for line in f:
        print(line.strip())
```

```
Hello from Buner!
Baba has 45 animals.
```

**Rule:** every line you read from a file is a **string**, ending with `\n`. Always `.strip()` it. If it's a number, `int()` or `float()` it.

---

## Part 4: Adding to the end

Baba doesn't tear out the old pages every evening. He adds a new line at the bottom. That's mode **`"a"`** (**append** **[N3]**):

```python
with open("hello.txt", "a") as f:
    f.write("Today: 44 came home.\n")
```

Run it twice and look at the file in Notepad: the old lines are still there, with the new line(s) at the end.

| Mode | Means | If the file exists | If it doesn't |
|---|---|---|---|
| `"r"` | read | read it | `FileNotFoundError` |
| `"w"` | write | **wipe it**, then write | create it |
| `"a"` | append | add to the **end** | create it |

> 💭 **Pause and think:** `"w"` destroys the old file without asking, and there is no undo. One wrong letter (`"w"` instead of `"a"`) can wipe forty years of Baba's book. Computers are powerful partly because they do exactly what they're told, instantly, with no "Are you sure?". Where else in life can one small mistake destroy something that took years to build? How do careful people protect against it?

---

## Part 5: Lists to files and back

Save a list, one item per line:

```python
flock = ["Torn Ear", "Spotty", "Old Grey"]
with open("names.txt", "w") as f:
    for name in flock:
        f.write(name + "\n")
```

Load it back into a list:

```python
names = []
with open("names.txt") as f:
    for line in f:
        names.append(line.strip())
print(names)       # ['Torn Ear', 'Spotty', 'Old Grey']
```

That's the whole pattern for saving and loading: **write** each item as a line; **read** each line, strip it, and turn it back into what it was.

### Does the file exist?

Reading a file that isn't there crashes:

```python
f = open("missing.txt")
# FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'
```

The first time a program runs, its file won't exist yet. Check first, with a tool from the `os` module (`os` means *operating system*: Windows, in your case):

```python
import os

print(os.path.exists("names.txt"))      # True
print(os.path.exists("missing.txt"))    # False
```

(Next week you'll learn another way to handle errors like this.)

---

## Part 6: Baba's sheep counter, with a book

Now the promise from Week 5: *"Every evening is a new run; nothing is remembered from yesterday."* Not any more.

Save as `Programming\Week-13\flock-diary.py`:

```python
# flock-diary.py: Baba's sheep counter that remembers every evening
# Written by Zarak, Week 13

import os
from datetime import date

LOG = "flock-log.txt"

# ----- What happened on earlier days? -----
if os.path.exists(LOG):
    print("Earlier days:")
    with open(LOG) as f:
        for line in f:
            day, went, came = line.split()
            missing = int(went) - int(came)
            if missing == 0:
                print(f"  {day}: {went} out, {came} home, all home")
            else:
                print(f"  {day}: {went} out, {came} home, {missing} MISSING")
else:
    print("No days saved yet. This is the first one!")

# ----- Today -----
print()
today = str(date.today())
went = int(input("How many went out this morning? "))
came = int(input("How many came home this evening? "))

with open(LOG, "a") as f:
    f.write(f"{today} {went} {came}\n")
print(f"Saved {today} in {LOG}.")
```

- `from datetime import date` brings in a tool for dates (like `random` and `time`). `date.today()` is today's date; `str(...)` turns it into text like `2026-12-04` (year, month, day).
- Each line in the book is `date went came`, separated by spaces. Reading it back, `line.split()` cuts it into three strings (Week 10), and **unpacking** (Week 12) gives them names.
- `went` and `came` come back as **strings**, so `int()` them before doing sums.
- Mode `"a"`: every evening adds a line. Nothing is ever wiped.

Run it **three times**: 45 and 45, then 45 and 43, then 45 and 45. The first run says `No days saved yet`. The third run shows:

```
Earlier days:
  2026-12-04: 45 out, 45 home, all home
  2026-12-04: 45 out, 43 home, 2 MISSING

How many went out this morning? 45
How many came home this evening? 45
Saved 2026-12-04 in flock-log.txt.
```

(Your dates will be today's date, on every line, because you ran it three times today. On Baba's computer, it would be a different day each evening.)

Now **close Thonny completely**, open it again, and run the program. The days are still there. Your program has a memory that survives.

Open `flock-log.txt` in Notepad. It's just text: you can read it, and so can anyone else, with any program, in fifty years' time. That's the great strength of a **text file** **[N4]**.

---

## Summary (read twice)

- **RAM** forgets when the program ends; **files** on the disk remember.
- `with open(name, mode) as f:` opens a file and closes it automatically at the end of the block.
- Modes: `"r"` read (default), `"w"` write (**wipes** first), `"a"` append (adds to the end).
- `f.write(text)` writes a **string**, with **no** new line: add `"\n"` yourself. Numbers: `str(n)` or an f-string.
- `f.read()` reads everything; `for line in f:` reads line by line. Every line is a string ending in `\n`: **`.strip()`** it, then `int()` it if needed.
- **Save a list:** one item per line. **Load:** strip each line and append.
- `import os` and `os.path.exists(name)` check if a file is there before reading it.
- Files are found in the **same folder** as your program.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote `hello.txt` and opened it in Notepad.
- [ ] Ran `"w"` three times and saw it wipe; ran `"a"` and saw it add.
- [ ] Read a file with `read()`, then line by line, with and without `.strip()`.
- [ ] Saved a list to a file and loaded it back.
- [ ] Saw a `FileNotFoundError`; used `os.path.exists`.
- [ ] Wrote `flock-diary.py`; ran it three times; closed Thonny and ran it again: it remembered.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Open the file and look.** When a program that reads or writes files misbehaves, open the file in Notepad. Is it empty? Are the new lines missing (everything on one line)? Is there an extra blank line at the end? Is the file in a different folder from the one you think? Nine file bugs out of ten are visible the moment you look at the real file. Don't guess what's in it: **look**.

## Study tip

**Keep your own book.** This week, start a simple learning diary as a text file: one line each day, with the date and one thing you learned (`2026-12-07 with open closes the file by itself`). At the end of the semester you'll have a record of your whole journey, in your own words. Even better: write a tiny Python program that adds the line for you.

---

## Revision questions

1. Why does a program forget everything when it ends? Where must it put data to remember it?
2. What is the difference between modes `"w"` and `"a"`? Which would you use for Baba's book, and why?
3. Why is `with open(...) as f:` better than `open` and `close`?
4. What does `f.write("45")` write if you call it twice? How do you put each on its own line?
5. Why do lines read from a file need `.strip()`? What goes wrong if you forget?
6. A file `marks.txt` has one number on each line. Write the code to read them into a list of **integers** and print their total.
7. What happens if you open a file for reading that doesn't exist? How can you check first?

## Homework

1. Write `learning-diary.py`: ask `What did you learn today?`, and **append** a line with today's date and the answer to `diary.txt`. Then print the whole diary, with each line numbered: `1. 2026-12-07 with open closes the file by itself`.
2. Write `shahzeb-words.py`, keeping Zarak's promise to Laila. Start with an empty dictionary. If `words.txt` exists, load it: each line looks like `gulgul=biscuit` (use `split("=")`). Then let the user look up words, and **add** new ones. Every new word is **appended** to `words.txt` straight away, so it's never lost. Test: add `bobo=cat`, close the program, run it again, and look up `bobo`.

---

## Connections: how today links to everything else

- **ICT Week 2:** RAM and storage. **ICT Week 3:** files, folders and file names. Today your programs make their own files.
- **Week 1:** `\n`, the new-line character, now written into files.
- **Week 5:** the sheep counter, now with a memory.
- **Week 10:** `strip` and `split` on every line read. **Week 12:** unpacking `day, went, came = line.split()`.
- **Tomorrow:** CSV files, a standard way to save tables and dictionaries that a spreadsheet can open.
- **Week 14:** what to do when a file has a bad line in it, without the program crashing.

## End of Programming, Chapter 61

That evening, after the count, Zarak brought the laptop to Baba.

"Forty-five out," said Baba. "Forty-five home."

Zarak typed `45`, Enter, `45`, Enter. `Saved 2026-12-07 in flock-log.txt.`

Baba looked at the screen. "That's all? It's written?"

"It's written. Tomorrow, it will show you today."

Baba nodded. Then he went to the trunk, took out the old book, unwrapped it, and wrote in it too: the date, *45*, and two words Zarak couldn't read upside down.

"You don't trust the computer, Baba?"

"I trust it," said Baba. "But I have written this book every night for forty years. I am not going to stop because a machine has learned to do it too." He wrapped the book up again. "Two books are better than one."

Later, when Baba had gone to bed, Zarak unwrapped the book, very carefully, to see what he'd written.

*45. Zarak's book begins.*

---

## A word for you before you sleep

Today your programs gained something they never had before: a memory that lasts. With three modes and a `for` loop, you can now save anything you can turn into text, and load it again tomorrow, next year, or in fifty years. Almost every useful program in the world, from a phone's contacts to a bank's accounts, rests on this simple idea: write it down before you forget.

---

## Notes (hard words explained)

- **[N1] File:** a named piece of data saved on a disk (like `hello.txt` or `flock-diary.py`). It stays there when the computer is switched off.
- **[N2] File object:** what `open` gives you (`f`): a handle on an open file, which you use to read from it or write to it.
- **[N3] Append:** add to the end, without changing what's already there. Mode `"a"` appends to a file, like `list.append` adds to a list.
- **[N4] Text file:** a file that contains only plain characters (letters, digits, spaces, new lines), which you can open and read in Notepad. `.txt`, `.py` and `.csv` files are all text files.
- **Disk / storage:** the part of a computer that keeps files when the power is off (a hard disk or SSD).
