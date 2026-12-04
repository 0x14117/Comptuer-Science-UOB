# Programming Week 2, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Two weeks done. Your programs can now remember (variables), listen (`input`), and speak neatly (f-strings). Today: 20 minutes of revision, a 30-minute quiz, then honest marking.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on variables, types and input.
- **Today:** revise Week 2, take the quiz, mark it.
- **Next week:** **operators** in depth (`//`, `%`, the order of operations), and **planning** programs with **pseudocode** and **flowcharts** before you code.

## Our story: Baba asks (Programming, Chapter 10)

On Friday evening, Zarak brought the old laptop that Uncle had lent him up the hill, charged full, with Thonny on it. He'd written a small program the night before, just for Baba.

He put the laptop on the wall by the gate and pressed F5. The screen said:

```
How many animals went out this morning?
```

"It's asking you, Baba."

Baba frowned at the screen as if it were a stranger at the gate. "Tell it forty-five."

Zarak typed `45`. The next question appeared: `How many came home?` The flock was still coming in, slowly, through the gate, Baba taking out one stone for each. When the last one was in, Baba looked in his bag: one stone left.

"Forty-four," said Baba.

Zarak typed `44`. The screen said:

```
Missing: 1
Go and find her, Baba.
```

Baba read nothing, but he heard Zarak read it out. He was silent for a moment. Then he laughed, a real laugh, the first Zarak had heard from him about computers.

"Your machine," he said, "is learning manners. It asks before it speaks."

Then he picked up his stick and went out to find the old ewe with the torn ear, who was eating by the stream, as always.

> **Big question for you:** Baba says the machine is "learning manners" because it **asks** before it speaks. Is asking good manners? When you meet someone, do you ask more, or tell more? What do you learn when you ask?

---

## Part 1: Revision (20 minutes)

### Week 2 in one page

| Idea | Remember |
|---|---|
| **Variable** | a name for a value in memory (RAM); a labelled drawer |
| **Assignment** | `sheep = 28`: store 28 in `sheep`. Name on the **left**. `=` is **not** "equals" |
| **Changing** | a new value **replaces** the old one; `x = x + 1` (right side first) |
| **Order** | Python runs top to bottom; calculations use the values **at that moment** |
| **Naming rules** | letters, digits, `_`; no digit first; no spaces; not a keyword; **case-sensitive** |
| **Naming habits** | meaningful, `snake_case`, not too long; never `print` or `input` |
| **Types** | `int` (count), `float` (measure), `str` (text), `bool` (`True`/`False`); `type()` |
| **`/`** | always gives a `float` |
| **`input`** | shows a prompt, waits, **always returns a `str`** |
| **Conversion** | `int()`, `float()`, `str()`; `int(input(...))`; `int(3.9)` is `3` |
| **New errors** | `ValueError`: `int("ten")`. `TypeError`: `"Rs " + 500` |
| **f-strings** | `f"Total: Rs {price * qty}"`; don't forget the `f` |
| **`round()`** | `round(x, 2)` for 2 decimal places |
| **Swap** | needs a third variable: `temp = a`, `a = b`, `b = temp` |

### Quick self-test (out loud)

1. What's in `b` after `a = 5`, `b = a`, `a = 9`?
2. A user types `12`. What type is it, and how do you make it a number?
3. Why does `"20" + "25"` give `"2025"`?
4. Name the type: `7`, `7.0`, `"7"`, `7 / 7`.
5. What's wrong with `print("Hi {name}")`?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `sheep = 28` means:
   (a) sheep equals 28 forever (b) store 28 in the variable `sheep` (c) check if sheep is 28 (d) print 28
2. Which is a **valid** variable name?
   (a) `2nd_day` (b) `came home` (c) `came_home` (d) `came-home`
3. `type(3.0)` is:
   (a) `int` (b) `float` (c) `str` (d) `bool`
4. `input()` always returns:
   (a) an `int` (b) a `float` (c) a `str` (d) whatever type the user types
5. `int(9.7)` gives:
   (a) `10` (b) `9` (c) `9.7` (d) an error
6. What does this print?
   ```python
   x = 4
   x = x * 3
   print(x)
   ```
   (a) `4` (b) `7` (c) `12` (d) `x * 3`
7. `int("ten")` gives:
   (a) `10` (b) a `TypeError` (c) a `ValueError` (d) a `NameError`
8. What does this print?
   ```python
   name = "Imran"
   print(f"Hi {name}")
   ```
   (a) `Hi {name}` (b) `Hi Imran` (c) `Hi name` (d) an error

### Part B: Short answers (10 marks)

9. (2 marks) Trace this program with a table, and write the output.
   ```python
   a = 6
   b = a + 4
   a = a * 2
   b = b - a
   print(a, b)
   ```
10. (2 marks) The user types `7`, then `3`. What does this print? Rewrite the program so it prints `10`.
    ```python
    a = input("First: ")
    b = input("Second: ")
    print(a + b)
    ```
11. (3 marks) The user types `50`. The program doesn't crash, but the answer is wrong. What does it print, **why**, and what's the fix?
    ```python
    price = input("Price: ")
    total = price * 3
    print(f"Total: {total}")
    ```
12. (3 marks) Write the **output** and the **type** of each: (a) `10 / 2` (b) `10 * 2` (c) `"10" * 2`

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-02\quiz\wool.py`. Baba sells wool once a year. Write a program that:

    - starts with **2 comment lines**;
    - asks the **number of sheep** (whole number), the **kg of wool per sheep** (decimal), and the **price of 1 kg** (whole rupees);
    - calculates the **total kg** and the **total money**;
    - prints both with **f-strings**, with the money rounded to 2 places.

    Test: 28 sheep, 2.5 kg each, Rs 300 per kg →

    ```
    Total wool: 70.0 kg
    Total money: Rs 21000.0
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer. Write the time you took.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your bug diary or mistake diary.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to Week 3 |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 2 (types and input), re-do Sections A and D of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 2** in the [Programming README](../README.md).
2. Back up `Programming\Week-02`.
3. One stone in the Programming bag. Two stones now.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 2 ticked; folder backed up; second stone in the bag.

## Skill tip

**Read the code before the question.** In trace questions, read the whole program once before you start the table, so you know which variables you'll need columns for. Then trace slowly, one line at a time, never skipping.

## Study tip

**Explain the week to someone else.** Tonight, explain "variable" and "the 2025 trap" to someone at home, in your own language, with Uncle's drawers or Bibi's tins. Teaching is the fastest way to find the parts you don't fully understand yet.

---

## Connections: how today links to everything else

- **ICT Week 2 quiz:** the same week; hardware and RAM are where your variables live.
- **This week:** variables, types, `input`, conversion, f-strings.
- **Next week:** more operators (`//` and `%`), the order of operations, and planning with **pseudocode** and **flowcharts**. Lab 3: the tea stall.
- **Week 4:** `if`: so Baba's program can say "All home!" when nothing is missing, instead of "Missing: 0".

## End of Programming, Chapter 10

The old ewe came home on Baba's shoulders, complaining loudly. Baba put her down inside the gate, and she trotted off to the others as if nothing had happened.

Zarak ran the program again, for practice. This time he typed 45 and 45.

```
Missing: 0
Go and find her, Baba.
```

Baba, who had learned to recognise the shape of the second line, raised his eyebrows. "It wants me to go and find **nobody**?"

Zarak looked at the screen. Baba was right. The program said the same thing every time, whether one sheep was missing, or ten, or none. It couldn't **decide** anything.

"It doesn't know how to choose yet, Baba," he said. "It just does the same thing every time."

"Then it's like a donkey," said Baba. "Very strong, very obedient, and it walks the same road even when the bridge is gone." He patted Zarak's shoulder. "Teach it to look at the bridge."

Zarak wrote in his notebook: *Week 4: if.* And underlined it twice.

---

## A word for you

Two stones in the bag. Two weeks ago, a variable was just a word. Today you can name things, change them, ask the user, convert, and print neat results. You built a receipt that a real shop could use, and a program that talked to Baba at the gate. You're not "learning to program" any more. You're programming.
