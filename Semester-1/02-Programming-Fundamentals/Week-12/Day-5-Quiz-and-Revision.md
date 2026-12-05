# Programming Week 12, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Twelve weeks. This week: **keeping things together**. Tuples and unpacking, dictionaries and keys, the counting pattern, and tables made of lists. Uncle's shop now runs on one dictionary, and the drawer agrees with the program to the rupee. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on tuples, dictionaries and tables.
- **Today:** revise Week 12, take the quiz, mark it.
- **Next week:** **files**: saving data so a program remembers it after the computer is switched off. Uncle's stock, Shahzeb's words, and Baba's sheep counter will finally remember.

## Our story: The empty morning (Programming, Chapter 60)

On Thursday morning, Uncle switched on the laptop and opened `stock.py`.

He chose `5. Day report`.

`Nothing sold yet today.`

Of course: it was morning. But then he chose `1. Show stock`, and frowned. Five chargers. Twelve cables. Earbuds: `OUT`.

"Zarak!" he called. "Where are yesterday's ten earbuds? The delivery man brought them, I typed them in myself."

Zarak was already there, because he'd been expecting this since the moment Uncle had switched the laptop off. "They're on the shelf, Chacha. The earbuds are real. But the program forgot them."

"Forgot? You said the program was never wrong!"

"While it's running, it's never wrong. But everything it knows is in the computer's **memory**, and memory is wiped when the power goes off. Every time it starts, it starts from the list I typed into the code."

Uncle looked at the laptop as if it had betrayed him. "So, every morning, I have to type in yesterday again?"

"No," said Zarak. "Next week, I'll teach it to write everything into a **file** before it closes, like you write in the notebook before you lock up. And to read the file when it starts."

Uncle grunted. Then he took the old notebook down from the shelf, and wrote, in his careful handwriting: *Earbuds: 10 arrived Wednesday.*

"Until next week," he said, "the notebook remembers."

> **Big question for you:** A person's memory, like the computer's, doesn't keep everything. That's why people write diaries, keep photographs, record family histories, and carve names on stones. What do you want to be remembered, about this year of your life? Where will you write it so that it lasts?

---

## Part 1: Revision (20 minutes)

### Week 12 in one page

| Idea | Remember |
|---|---|
| **Tuple** | `t = ("Cable", 250)`; `t[0]`; can't change: `t[0] = "x"` → `TypeError` |
| **Unpack** | `name, price = t`; same number of names as items |
| **Return two** | `return a, b`; then `x, y = f()` |
| **Swap** | `a, b = b, a` |
| **List of tuples** | `for name, price in products:`; sorting keeps each pair together; sorts by **first** item |
| **Dictionary** | `d = {"chai": 60, "samosa": 40}`; `d["chai"]` → 60; missing key → `KeyError` |
| **Safe lookup** | `d.get(key, default)`; `key in d` checks **keys** only |
| **Add / change / delete** | `d[key] = value` adds **or** changes; `del d[key]`; `len(d)` |
| **Keys** | each key **once**; exact (`"Chai"` ≠ `"chai"`) |
| **Loops** | `for k in d:` keys; `for k, v in d.items():` both; `d.values()`; `sorted(d)` |
| **Counting pattern** | `counts[x] = counts.get(x, 0) + 1` |
| **Dictionary of lists** | `stock["charger"] = [900, 5]`; `stock["charger"][1] -= 1` |
| **2D list** | `t[row][col]`, row first; `len(t)` rows, `len(t[0])` columns |
| **Totals** | row: `sum(t[r])`; column: loop down the rows adding `t[r][c]` |
| **Make a table** | with a loop: `for r in ...: t.append([0] * cols)`; **not** `[[0] * 3] * 3` |

### Quick self-test (out loud)

1. When would you use a tuple instead of a list?
2. What's the difference between `d["x"]` and `d.get("x", 0)` when `"x"` isn't a key?
3. Say the counting pattern without looking.
4. In `t[2][0]`, which number is the row?
5. Why is one dictionary better than two parallel lists for Uncle's prices?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `t = (3, 5)`, then `t[0] = 9` gives:
   (a) `(9, 5)` (b) `TypeError` (c) `KeyError` (d) `IndexError`
2. `d = {"chai": 60}`. `d["Chai"]` gives:
   (a) 60 (b) `None` (c) `KeyError` (d) `"chai"`
3. `len({"a": 1, "b": 2, "a": 3})` is:
   (a) 1 (b) 2 (c) 3 (d) an error
4. `60 in {"chai": 60}` is:
   (a) `True` (b) `False` (c) `KeyError` (d) 60
5. `d = {"a": 1}`. `d.get("x", 0)` gives:
   (a) 0 (b) 1 (c) `None` (d) `KeyError`
6. `for k in d:` (where `d` is a dictionary) gives you:
   (a) the values (b) the keys (c) `(key, value)` tuples (d) the indexes
7. `t = [[1, 2], [3, 4], [5, 6]]`. `t[2][1]` is:
   (a) 2 (b) 4 (c) 5 (d) 6
8. After `a = 1`, `b = 2`, `a, b = b, a`:
   (a) `a` is 1, `b` is 2 (b) `a` is 2, `b` is 1 (c) both are 2 (d) an error

### Part B: Short answers (10 marks)

9. (2 marks) Write the exact output:
   ```python
   x = {"Spotty": 3, "Gul": 5}
   x["Spotty"] += 1
   x["Bahar"] = 2
   for name, n in x.items():
       print(name, n)
   ```
10. (2 marks) Write the exact output:
    ```python
    counts = {}
    for w in "a b a c b a".split():
        counts[w] = counts.get(w, 0) + 1
    print(counts, len(counts))
    ```
11. (3 marks) `t = [[2, 4, 6], [1, 3, 5]]`.
    (a) What is `t[1][2]`?
    (b) What happens with `t[2][1]`? Why?
    (c) Write the exact output of:
    ```python
    for c in range(3):
        total = 0
        for r in range(2):
            total += t[r][c]
        print(total, end=" ")
    ```
12. (3 marks) Uncle still has some old programs with two parallel lists. Write a function `to_dict(names, prices)` that **returns** one dictionary made from them. `to_dict(["Cable", "Mouse"], [250, 600])` → `{"Cable": 250, "Mouse": 600}`.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-12\quiz\election.py`. Write a program that:

    - starts with **2 comment lines**;
    - has a function **`count_votes(votes)`** that takes a list of names and **returns** a dictionary of name → number of votes;
    - has a function **`winner(counts)`** that **returns two values**: the name with the most votes, and its number of votes;
    - asks for votes until the user types `done` (any capitals), making every name tidy with `.strip().title()`;
    - prints `No votes.` if there were none; otherwise prints every name in **A–Z order** with a bar of stars and the count, then the winner.

    Test: `laila`, `Asad`, `LAILA`, ` sana`, `asad`, `laila`, `done` →

    ```
    Asad   ** 2
    Laila  *** 3
    Sana   * 1
    Winner: Laila with 3 votes
    ```

    And test `done` straight away → `No votes.`

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to files! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (dictionaries) and Day 2 (counting and tables); re-do Sections A, C and D of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 12** in the [Programming README](../README.md).
2. Back up `Programming\Week-12` and `toolbox.py`.
3. Twelfth stone in the bag.
4. Tonight, make a dictionary of words with someone at home (family words, or Pashto and English), like Laila did. Keep the program: next week, you'll make it remember new words.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 12 ticked; backed up; twelfth stone.
- [ ] Made a word dictionary with someone at home.

## Skill tip

**For any "write the output" question about a dictionary, draw the box and update it.** Draw two columns, key and value. Go through the code one line at a time: a new key adds a row at the **bottom**; an existing key just changes its value (it doesn't move). At the end, read the rows from top to bottom. That's exactly the order Python prints them.

## Study tip

**Mix old and new.** This week's tools work best with the old ones: `split` to get words to count, `sorted` to print keys in order, `isdigit` to check input, "biggest so far" to find a winner. When you revise, don't just practise dictionaries alone. Take an old exercise (from Week 9 or 10) and ask: "Would a dictionary make this shorter?" Often it will, and seeing that is real understanding.

---

## Connections: how today links to everything else

- **This week:** tuples, dictionaries, the counting pattern, 2D lists.
- **Week 9:** parallel lists (Question 12 turns them into a dictionary).
- **Week 11:** sorting tuples, and why a dictionary needs no search.
- **ICT Week 9:** a spreadsheet is a table; a column total is a loop down the rows.
- **ICT Week 12:** DNS, the internet's dictionary from names to addresses.
- **Next week:** **files** and **CSV**: save a dictionary or a table to a file, and load it again tomorrow. And GitHub, to keep your code safe forever.

## End of Programming, Chapter 60

That night, the twelfth stone went into the green bag.

Zarak tipped all twelve out onto the charpai, the way he did sometimes, just to look at them. Twelve weeks. He remembered the first one: `print(45)`, Baba's flock, and how hard it had been to find the brackets on the keyboard.

Baba sat down next to him. He picked up a stone, and turned it over in his fingers.

"Do you remember what each one is for?"

Zarak pointed. "Printing. Variables. Sums. Decisions. Loops. More loops. Functions. The midterm. Lists. Strings. Searching and sorting." He picked up the newest one. "Dictionaries."

Baba nodded slowly. "And how do you remember them? You didn't write on the stones."

Zarak thought about it. "I remember them because I **used** them. Every week, I used all the old ones again, to build the new thing."

"Hm," said Baba. "The stones don't remember anything. **You** remember. The stones only help you count." He put the stone back on the pile. "That is why I write the flock in the book, too. My memory is good, but I will not live forever. The book will tell your sons how many sheep there were."

Zarak looked at the pile of stones, and thought about Uncle's notebook, and Shahzeb's words, and the stock list that disappeared every night.

Next week, he thought, my programs learn to keep a book.

---

## A word for you

Twelve stones. This week you learned to keep things together: a name with its price, a word with its meaning, a vote with its count, a day with its sales. You can now choose the right shape for any data: a list, a tuple, a dictionary, or a table. Next week, you'll give your programs something they've never had: a memory that survives being switched off. And then everything you build can grow, day by day, like Baba's book.
