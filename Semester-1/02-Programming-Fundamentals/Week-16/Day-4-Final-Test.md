# Programming Week 16, Day 4: THE FINAL TEST

**Type:** Final examination
**Time:** **2 hours**
**You need:** pen, paper, a timer, Thonny (Section D only). **Everything else closed**: notebook, old programs, toolbox, Flock Manager, internet, phone.

---

## Before you start (read this, then breathe)

Assalam o Alaikum, my friend. This is the last test of your first programming course. Fifteen weeks of lectures, labs, 350 practice exercises, fourteen quizzes, a midterm, and a final project for a real person. Everything in this paper is something you've already seen and done.

**First, open your letter.** In Week 8 you wrote `note-to-future-me.py` and promised not to open it until today. Open it now in Thonny, and run it. Read what you wrote to yourself, eight weeks ago. Then close it.

Three slow breaths. Read the whole paper. Then begin with the section you feel strongest in.

**Rules:**

1. Read the whole paper first (5 minutes).
2. Draw a trace table or a call stack for every "output" question. Show your working.
3. In Section D, write a short plan in plain words before you type. Test the edges.
4. Watch your time: A 10 min · B 30 min · C 25 min · D 40 min · checking 15 min.
5. Don't open the answers until you've finished **and** stopped the timer.
6. Be honest. A test is a question you're asked for your own good (Miss Nadia). A fake score answers nothing.

> **A thought to carry in with you:** Baba doesn't count faster when the light is going. He counts the same way he always does: one animal, one stone, one at a time. Do this paper the same way. One question, one answer. Close the gate on it, and go to the next.

---

# FINAL EXAMINATION: CS1101 Programming Fundamentals

**Total marks: 50. Time: 2 hours.**

## Section A: Multiple choice (10 marks, 1 each)

Write only the letter.

1. `print(type(3.0))` shows:
   (a) `<class 'int'>` (b) `<class 'float'>` (c) `<class 'str'>` (d) `<class 'bool'>`
2. `len("Buner University")` is:
   (a) 15 (b) 16 (c) 2 (d) 17
3. `for i in range(1, 10, 4): print(i, end=" ")` prints:
   (a) `1 5 9` (b) `1 4 7 10` (c) `1 5` (d) `4 8`
4. ```python
   x = [3, 1, 2]
   y = x
   y.append(5)
   print(len(x))
   ```
   prints: (a) 3 (b) 4 (c) 5 (d) an error
5. Which one only works on a **sorted** list?
   (a) linear search (b) binary search (c) `len` (d) `append`
6. `{"a": 1, "b": 2}.get("c", 0)` is:
   (a) `None` (b) a `KeyError` (c) `0` (d) `"c"`
7. Opening a file that already exists with `open("log.txt", "w")`:
   (a) adds to the end (b) wipes it and starts fresh (c) gives an error (d) only reads it
8. `int("3.5")` raises:
   (a) `TypeError` (b) `ValueError` (c) `ZeroDivisionError` (d) nothing: it gives 3
9. Every recursive function must have:
   (a) a loop (b) a base case (c) a list (d) a `try`
10. The best name for a **constant** holding a late fee of Rs 50:
    (a) `lateFee` (b) `LATE_FEE` (c) `lf` (d) `Late_fee`

## Section B: Short answers (15 marks, 3 each)

11. Write the exact output:
    ```python
    word = "SHEEP"
    result = ""
    for i in range(len(word) - 1, -1, -2):
        result += word[i]
    print(result, len(result))
    ```
12. Write the exact output:
    ```python
    votes = ["Gul", "Asad", "Gul", "Hina", "Gul", "Asad"]
    count = {}
    for v in votes:
        count[v] = count.get(v, 0) + 1
    for name in sorted(count):
        print(name, count[name])
    print(max(count.values()))
    ```
13. Write a function `initials(full_name)` that returns the first letter of each word, as a capital, with a dot after each one. `initials("zarak khan")` → `"Z.K."`; `initials("  Miss   Saima Bibi ")` → `"M.S.B."`.
14. This function should return how many marks are 50 **or more**. `count_pass([50, 49, 80])` should give 2. What does it give, and why? There are **two** bugs. Write the fixed function.
    ```python
    def count_pass(marks):
        count = 0
        for m in marks:
            if m > 50:
                count += 1
            return count
    ```
15. Write the exact output, and explain the last line in one sentence:
    ```python
    def safe_div(a, b):
        try:
            answer = a // b
        except ZeroDivisionError:
            return "zero"
        else:
            return answer


    for a, b in [(9, 2), (5, 0), ("8", 2)]:
        try:
            print(safe_div(a, b))
        except TypeError:
            print("type")
    ```

## Section C: Longer answers on paper (10 marks, 5 each)

16. ```python
    def power(base, exp):
        if exp == 0:
            return 1
        return base * power(base, exp - 1)
    ```
    - (a) Draw the call stack for `power(3, 3)`, going down and coming back up, with every return value. What is the answer? (3)
    - (b) What happens with `power(2, -1)`, and why? Change **one line** so that it can't happen. (2)
17. Uncle wants a **repair book** program. Every phone that comes in for repair is written down with the customer's name, the phone, the job and the price. When the customer collects it, it's marked as collected. Uncle wants to see the phones that are still waiting, and the money taken this month.
    - (a) Write **four** must-have requirements and **one** nice to have. (1)
    - (b) Draw a structure chart, with at least **five** functions at the bottom, each with a good name. (2)
    - (c) Design the data file: its name, its header, two example lines, and the shape it will have in Python. (2)

## Section D: Programs (15 marks), in Thonny

Save both programs in `Programming\Week-16\final`.

18. **`egg-count.py` (6 marks).** Bibi wants to know how her hens did this week.
    - 2 comment lines; a constant `DAYS` with the seven days (`"Mon"` to `"Sun"`). (1)
    - A function `ask_eggs(prompt)` that keeps asking until the user types a whole number from 0 to 30, and **never crashes**, whatever is typed. (2)
    - Ask for the eggs on each of the 7 days, with a loop, and keep them in a list. (1)
    - Print each day with its number and a bar of stars; then the total, and the best day (the **first** one, if two are equal). (2)

    Test: `5`, `3`, `six`, `6`, `0`, `-1`, `4`, `5`, `2` →
    ```
    Eggs on Mon: 5
    Eggs on Tue: 3
    Eggs on Wed: six
      Please type a whole number.
    Eggs on Wed: 6
    Eggs on Thu: 0
    Eggs on Fri: -1
      Please type a number from 0 to 30.
    Eggs on Fri: 4
    Eggs on Sat: 5
    Eggs on Sun: 2

    Mon  5 *****
    Tue  3 ***
    Wed  6 ******
    Thu  0
    Fri  4 ****
    Sat  5 *****
    Sun  2 **
    Total: 25 eggs
    Best day: Wed (6 eggs)
    ```

19. **`phone-book.py` (9 marks).** The family's phone numbers, kept in a file.
    - 2 comment lines; constants for the file names (`contacts.csv`, `contacts-problems.txt`). (1)
    - `add_contact(book, name, number)`: strips the name and makes it Title Case, strips the number; **raises** `ValueError` if the name is empty, the name is already in the book, or the number isn't exactly 11 digits. Otherwise adds it and returns the name. (2)
    - `load_book(filename)`: returns a dictionary (name → number) and a list of bad lines like `"line 3: Imran,0300-123"`, using `add_contact` for every line. No file yet → an empty book and no bad lines. **Never crashes.** (2)
    - `save_book(book, filename)`: writes the header `name,number` and every contact, sorted by name. (1)
    - At least **3** `assert` tests for `add_contact`, including one that checks it raises. (1)
    - Main program: load the book; if there are bad lines, print a warning for each **and** append them to `contacts-problems.txt`, so they're never lost; print how many contacts were loaded. Then a menu until `q`: `a` adds a contact (saving at once, or `Sorry, ...`), `f` finds one (any capitals), and anything else gets `Please type a, f or q.` (2)

    Make `contacts.csv` in Notepad (**All files**):
    ```
    name,number
    Uncle,03001234567
    Imran,0300-123
    Miss Saima,03111234567
    ```
    Test: `a`, `laila`, `03331234567`; `a`, `uncle`, `03009999999`; `f`, `miss saima`; `f`, `bibi`; `x`; `q` →
    ```
    WARNING: line 3: Imran,0300-123 skipped
    Loaded 2 contacts.
    a = add, f = find, q = quit: a
      Name: laila
      Number: 03331234567
      Saved Laila.
    a = add, f = find, q = quit: a
      Name: uncle
      Number: 03009999999
      Sorry, Uncle is already in the book.
    a = add, f = find, q = quit: f
      Name: miss saima
      Miss Saima: 03111234567
    a = add, f = find, q = quit: f
      Name: bibi
      Sorry, Bibi is not in the book.
    a = add, f = find, q = quit: x
      Please type a, f or q.
    a = add, f = find, q = quit: q
    Khuda hafiz!
    ```
    Afterwards, `contacts.csv` has Laila, Miss Saima and Uncle, in that order, and `contacts-problems.txt` has Imran's line.

**END OF PAPER**

---

## After the exam

1. Stop the timer. Write the time you used at the top of your paper.
2. Put the paper away. **Don't** mark it today. Tomorrow, with fresh eyes, you'll mark it with [Answers.md](Answers.md), work out your final grade, and look back over the whole course.
3. Go outside. You've earned it.

---

## End of Programming, Chapter 79 (Exam day)

The exam room was cold, and very quiet. Thirty students, thirty computers, one clock.

Before he turned the paper over, Zarak opened `note-to-future-me.py`, the way Sir Rahim had told them to, and pressed F5.

```
Dear me, in Week 16,

In the midterm I got 47 out of 50.
I did well at loops and functions.
I lost marks because I didn't check my flowchart shapes, and I mixed up < and <=.
Before the final, remember to: check the edges. Every time.

You can do this. You've done it before.
```

He read it twice. The boy who had written it, eight weeks ago, hadn't known what a dictionary was, or a file, or `try`, or recursion. He hadn't known that there would be a lamb called Gulgul, or a final project, or a rainy evening at the gate with his hands in his pockets.

*Check the edges. Every time.*

He closed the file, turned the paper over, and began.

It took him the whole two hours. In Question 14 he found the first bug at once, and almost missed the second one, the `return` inside the loop, until he traced it with `[50, 49, 80]` and got 0. In Question 16 he drew the call stack like a staircase, the way he had drawn it for Shahzeb with the stones. In Question 19, when his program was finished, he typed `0300-123` on purpose, and `uncle` in small letters, and an empty name, before he trusted it.

When the clock said two hours, he was checking his last answer. He put down his pen.

That evening, Baba was waiting at the gate, as always. But not with the stones in his hand. He was holding a bunch of wild green grass.

"I followed Torn Ear," he said, before Zarak could say anything. "Up behind the big rock. There's a spring there, a small one, new since the summer rains. Green grass all round it, in December." He held up the grass. "She found it. She's been going there every few days, and coming back when she's had enough."

"So she wasn't lost."

"She was never lost. She was **exploring**." Baba smiled. "Your machine told me she went missing three times. My legs told me where. Tomorrow I'll take the whole flock up there." He handed Zarak the grass, for no reason at all. "How was your test?"

Zarak thought about it.

"I checked the edges," he said. "Every time."

---

## A word for you

Whatever happened in the exam room today, the test is over, and the important things aren't on that paper. They're in the programs you've built, the habits in your fingers, and the way you now think about problems: one step, and the rest. Tomorrow you'll mark it, and see how far you've come. Tonight, just rest.
