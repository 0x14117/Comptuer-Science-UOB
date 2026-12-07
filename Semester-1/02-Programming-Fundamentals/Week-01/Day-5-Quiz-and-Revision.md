# Programming Week 1, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

One week ago, you had never written a line of code. Today you'll take your first programming quiz. Don't be nervous: it only asks about what you've already done, many times, this week. First revise (20 minutes), then the quiz (30 minutes), then mark it yourself (10 minutes).

## Yesterday, today, tomorrow

- **Yesterday:** 25 practice exercises.
- **Today:** revise Week 1, take the quiz, mark it.
- **Next week:** **variables**, **data types** and **`input`**: programs that remember and ask.

## Our story: Two bags (Programming, Chapter 5)

On Saturday morning, Baba came down to the village for the weekly market, and he took the paper out of his waistcoat pocket to show Uncle.

"Look," he said. "The boy's machine made this."

Uncle read it and laughed. "Forty-five animals, one missing, eighteen litres of milk. Baba, you knew all this already!"

"Of course I knew," said Baba. "But now it's **written**. When I'm gone, somebody can still read it."

Later, Zarak found Baba in the market, buying a new cloth bag, small and dark green.

"For the stones?" Zarak asked.

"For you." Baba put it in his hand. It was empty. "Your old bag is for ICT. This one is for your programs. Every week you finish, put in one stone. One week, one stone."

Zarak took a small, smooth stone from the road and dropped it in. It made a tiny sound.

"Only one," he said.

"Every flock started with one sheep," said Baba.

> **Big question for you:** Baba thinks something **written** is stronger than something remembered, because it lasts after the person is gone. Is that true for code too? Who might read **your** programs one day, long after you've forgotten writing them?

---

## Part 1: Revision (20 minutes)

### Week 1 in one page

| Idea | Remember |
|---|---|
| **Program** | exact instructions for a computer; "very fast, very stupid" |
| **Algorithm** | clear, in order, complete, finite steps; plan **before** code |
| **Python, interpreter** | high-level language; runs code line by line, top to bottom |
| **Thonny** | editor (write, save `.py`), Shell (output, test one line); **Ctrl + S**, **F5** |
| **`print`** | `print("text")`, `print(2 + 3)`, `print("Sheep:", 45)`, `print()` |
| **Strings** | `" "` or `' '`; `"a" + "b"` joins; `"-" * 20` repeats |
| **Escape characters** | `\n` new line, `\t` tab, `\\` backslash, `\"` quote |
| **Comments** | `#` note for people; Python ignores it |
| **Errors** | read **bottom up**; `SyntaxError`, `NameError`, `TypeError`, `IndentationError` |
| **Logic error** | no red text, wrong answer; always check by hand |
| **Maths** | `+ - * / **`; `*` and `/` before `+` and `−`; use brackets; `/` gives a `.0` |

### Quick self-test (out loud, no writing)

1. What's the difference between the editor and the Shell?
2. What does `print("Ab" + "cd")` show? And `print("Ab" * 2)`?
3. How do you print `It's` and `"Hello"` correctly?
4. You see `NameError: name 'pritn' is not defined`. What do you do?
5. What's wrong with `print(10 + 20 + 30 / 3)` if you wanted the average?

If you got stuck on any, re-read that part of Day 1 or Day 2 before the quiz.

### Your bug diary

Read your bug diary from this week. Which mistake did you make the **most**? Write it on a sticky note and put it next to your screen.

---

## Part 2: The quiz (30 minutes)

**Rules:** Close your notebook, the lectures and the internet. Set a timer for 30 minutes. Parts A and B on **paper**. Part C on the **computer**, in Thonny, without looking at any other code.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. An algorithm is:
   (a) a kind of computer (b) a clear, step-by-step list of instructions to solve a problem (c) a programming language (d) an error message
2. "Keep stirring the tea" is a bad algorithm step because it is not:
   (a) in order (b) written in Python (c) finite (d) short
3. The Python interpreter:
   (a) reads and runs the code one line at a time (b) translates Python into English (c) finds logic errors (d) saves your file
4. Python program files end with:
   (a) `.txt` (b) `.py` (c) `.exe` (d) `.doc`
5. What does `print("Hello", "Zarak")` show?
   (a) `HelloZarak` (b) `"Hello" "Zarak"` (c) `Hello, Zarak` (d) `Hello Zarak`
6. What does `print("5" + "5")` show?
   (a) `10` (b) `5 + 5` (c) `55` (d) an error
7. `print(Buner)` (without quotes) gives a:
   (a) `SyntaxError` (b) `NameError` (c) `TypeError` (d) no error
8. A comment in Python starts with:
   (a) `#` (b) `//` (c) `"` (d) `\n`

### Part B: Short answers (10 marks)

9. (2 marks) What does each line show? Explain the difference.
   ```python
   print(3 * 4)
   print("3 * 4")
   ```
10. (2 marks) Write **one** `print` line that shows exactly: `Baba said "Stop!"`
11. (3 marks) This program gives an error. Name the **type** of error, say **what** is wrong, and write the **fixed** line.
    ```python
    print("Welcome to Buner)
    ```
12. (3 marks) What happens when this runs? Is there an error? What kind of mistake is it, and how do you fix it?
    ```python
    # Minutes in 3 hours
    print("Minutes in 3 hours:", 3 + 60)
    ```

### Part C: Write a program (6 marks), on the computer

13. Save as `Programming\Week-01\quiz\shop-sign.py`. Write a program that prints a sign for Uncle's shop:

    - Start with **2 comment lines**: what it does, and who wrote it.
    - A line of **26 stars**, made with `*` (don't type 26 stars by hand).
    - The title: `*   UNCLE'S MOBILE SHOP  *` (note the apostrophe).
    - Another line of 26 stars.
    - One **empty** line.
    - `Chargers: Rs 500`
    - `3 chargers: Rs 1500`, where Python **calculates** `3 * 500`.
    - `Open:` then a **tab**, then `9 am to 9 pm`, using `\t`.

    Expected output:

    ```
    **************************
    *   UNCLE'S MOBILE SHOP  *
    **************************

    Chargers: Rs 500
    3 chargers: Rs 1500
    Open:   9 am to 9 pm
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer. Write the time you took.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour pen. Be strict but fair: if the idea is right but the words are different, give the mark.
3. Your score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20.
4. Write it in [PROGRESS.md](../../../PROGRESS.md), under Programming, Week 1.
5. Every mistake goes in your **bug diary** (for code) or your **mistake diary** (for theory).

| Score out of 24 | What it means | What to do |
|---|---|---|
| 21–24 | Excellent | Go on to Week 2 with confidence |
| 16–20 | Good | Re-do the exercises you got wrong before Week 2 |
| 11–15 | Getting there | Re-read Day 2 and re-do Section C of Day 4 |
| 0–10 | Not yet | Don't worry. Do Days 2 and 4 again this weekend, then take the quiz again |

---

## Part 4: Close the week

1. Tick **Week 1** in the [Programming README](../README.md) (section H, "My progress").
2. Back up `Programming\Week-01` to your USB stick.
3. **Your stone:** put one small stone in a bag, box or jar for Programming. One week, one stone.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and the quick self-test.
- [ ] Read my bug diary; my most common mistake is on a sticky note.
- [ ] Took the quiz in 30 minutes, with everything closed.
- [ ] Marked it honestly; score in PROGRESS.md.
- [ ] Every mistake in my bug or mistake diary.
- [ ] Week 1 ticked in the README; folder backed up.
- [ ] One stone in the Programming bag.

## Skill tip

**Read the whole question, then read it again.** In Part C, the expected output shows exactly what's wanted, down to the spaces. Programmers call this the **specification** **[N1]**: what the program must do. Before you code, read the specification twice. Most "wrong" programs are correct programs that answered a different question.

## Study tip

**Space your revision.** Look at this week's one-page table again in **3 days**, and once more in **a week**. Remembering something just as you're about to forget it is the strongest way to keep it. It takes 2 minutes and saves hours before the midterm.

---

## Connections: how today links to everything else

- **ICT Week 1 quiz:** the same week; the same habit of marking yourself honestly.
- **This week:** program, algorithm, Python, `print`, strings, comments, errors.
- **Next week:** **variables** (names for values), **data types** (`int`, `float`, `str`, `bool`), and **`input`** (asking the user). You'll finally solve the "tomorrow problem" from Lab 1.
- **Week 8:** the midterm will include questions just like today's.

## End of Programming, Chapter 5

That evening, Zarak put the green bag on the shelf above his bed, next to his ICT notebook. One stone inside.

He thought about the week. Monday, he hadn't known what an algorithm was. Today, he had written a program that made a shop sign, with stars and tabs and a calculation, without looking at anything.

It was a small thing. A shop sign. But he remembered what Sir Rahim had said on the first day, while the tea box sat stuck in the cup: *A computer knows nothing. You must tell it every step.*

This week, Zarak had learned to tell it a few steps.

Next week, he would learn to make it **ask**.

---

## A word for you

One week, one stone. It doesn't feel like much. But look back: you installed a programming tool, wrote programs, read error messages without fear, fixed bugs, and took a programming quiz. A week ago, all of that was impossible for you. Now it's normal. That's how it will go, every week, for four years: the impossible becomes normal, one stone at a time.

---

## Notes (hard words explained)

- **[N1] Specification:** an exact description of what a program must do: what it takes in, and what it must show. Programmers often call it a "spec".
