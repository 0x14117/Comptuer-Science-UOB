# Programming Week 8, Day 4: THE MIDTERM EXAM

**Type:** Midterm examination
**Time:** **2 hours**
**You need:** pen, paper, a timer, Thonny (Section D only). **Everything else closed**: notebook, code card, old programs, toolbox, internet, phone.

---

## Before you start (read this, then breathe)

Assalam o Alaikum, my friend. Today is the day. You've done the work: seven weeks of lectures, labs, 175 practice exercises, seven quizzes, two days of revision and a full rehearsal. Everything in this paper is something you've already seen and practised.

Three slow breaths. Read the whole paper. Then begin with the section you feel strongest in.

**Rules:**

1. Read the whole paper first (5 minutes).
2. Draw a trace table for every loop question. Show your working.
3. In Section D, write a short plan in plain words before you type.
4. Watch your time: A 10 min · B 30 min · C 25 min · D 40 min · checking 15 min.
5. Don't open the answers until you've finished **and** stopped the timer.
6. Be honest. This test is for **you**. A fake score teaches you nothing.

> **A thought to carry in with you:** Baba never counts his sheep in a panic. He counts them in, one at a time, calmly, every evening. Answer this paper the same way: one question at a time. When one is done, close the gate on it and go to the next.

---

# MIDTERM EXAMINATION: CS1101 Programming Fundamentals

**Total marks: 50. Time: 2 hours.**

## Section A: Multiple choice (10 marks, 1 each)

Write only the letter.

1. Which line prints `Rs 500`?
   (a) `print("Rs" + 500)` (b) `print("Rs", 500)` (c) `print(Rs 500)` (d) `print("Rs" 500)`
2. `int("12") + 3` gives:
   (a) `"123"` (b) `15` (c) `"15"` (d) an error
3. `7 // 2` is:
   (a) 3.5 (b) 3 (c) 4 (d) 1
4. `int("five")` causes which error?
   (a) `SyntaxError` (b) `NameError` (c) `TypeError` (d) `ValueError`
5. `x = 4`, then `x += 3`, then `x *= 2`. Now `x` is:
   (a) 11 (b) 14 (c) 10 (d) 7
6. `"b" in "Buner"` is:
   (a) `True` (b) `False` (c) `1` (d) an error
7. The best loop for "ask for the password until it's correct" is:
   (a) `for i in range(3):` (b) `for letter in password:` (c) `while` (d) a nested `for`
8. How many times does `for i in range(2, 8):` run?
   (a) 5 (b) 6 (c) 7 (d) 8
9. After `def area(w, h):`, in the call `area(3, 4)`, the value 3 is:
   (a) the parameter `h` (b) the argument for `w` (c) the return value (d) a local variable of the main program
10. After `from toolbox import is_prime`, which call is correct?
    (a) `toolbox.is_prime(7)` (b) `is_prime(7)` (c) `import is_prime(7)` (d) `is_prime[7]`

## Section B: Short answers (15 marks, 3 each)

11. Write the output. Show a trace table.
    ```python
    n = 5
    steps = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        steps += 1
    print(steps)
    ```
12. This program has **three** errors. Find each one and write the fixed program, so that it prints `14`.
    ```python
    total = area(3, 4) + 2

    def area(w, h)
        print(w * h)

    print(total)
    ```
13. Write the exact output:
    ```python
    for i in range(1, 10):
        if i == 7:
            break
        if i % 3 == 0:
            continue
        print(i, end=" ")
    ```
14. Rewrite as a `while` loop, and write its output:
    ```python
    for n in range(3, 20, 4):
        print(n)
    ```
15. Write the output, and explain it using the word **local**:
    ```python
    def double(x):
        x = x * 2
        return x

    x = 5
    y = double(x)
    print(x, y)
    ```

## Section C: Longer answers on paper (10 marks, 5 each)

16. A program inputs **three** numbers and outputs the **largest**.
    - (a) Draw a **flowchart** for it. Use the right shapes. (3)
    - (b) Make a **trace table** for the inputs 4, 9, 2. (2)
17. On paper, write a function `digit_sum(n)` that **returns** the sum of the digits of a whole number `n` (1 or more), using a `while` loop, `%` and `//`. For example, `digit_sum(2026)` returns 2 + 0 + 2 + 6 = 10. Then write one line that prints `digit_sum(7)`. (What will it print?)

## Section D: Programs (15 marks), in Thonny

Save both programs in `Programming\Week-08\midterm`.

18. **`number-steps.py` (6 marks)**
    - 2 comment lines. (1)
    - Ask for a height from 1 to 9, and keep asking until it's valid. (2)
    - Print an **upside-down** number triangle with **nested** `for` loops: the first row is 1 to `height`, and each row after it is one number shorter. Numbers separated by spaces. (2)
    - At the end, print how many numbers were printed. (1)

    Test: height 4 →
    ```
    1 2 3 4
    1 2 3
    1 2
    1
    Numbers printed: 10
    ```

19. **`shop-day.py` (9 marks)**
    - 2 comment lines; a constant `DISCOUNT_QTY = 10`; functions at the top, main program at the bottom. (1)
    - A function `ask_number(prompt, low, high)` that keeps asking until the number is from `low` to `high`, and **returns** it. (1)
    - A function `line_total(price, qty)` that **returns** price × qty, with **10% off** when `qty` is `DISCOUNT_QTY` or more. (2)
    - Main program: a **sentinel** loop. Ask for a price (0 to 10,000; **0 means finish**). For each item, ask the quantity (1 to 100), and print its line total to 2 decimal places. (3)
    - At the end: if there were no items, print `No items.` Otherwise print the number of items and the total (2 decimal places), and also `Big sale!` if the total is more than Rs 5,000. (2)

    Test: 250 × 3, then 100 × 12, then 0 →
    ```
      Line total: Rs 750.00
      Line total: Rs 1080.00
    Items: 2
    Total: Rs 1830.00
    ```

**END OF PAPER**

---

## After the exam

1. Stop the timer. Write the time you finished.
2. Save both programs. Back up the `midterm` folder.
3. **Don't mark it today.** Go outside. Have tea. Tomorrow, with fresh eyes, you'll mark it properly.

---

## End of Programming, Chapter 39 (Exam day)

The exam room was the big lab, with a desk between every student. Sir Rahim gave out the papers face down and said, "Begin," and forty papers turned over together, like birds taking off.

Zarak read the whole paper first. Five minutes. Then he started with Section A, because it was quick, and his hand stopped shaking somewhere around Question 4.

Question 11 was a loop that went up and down: 5, 16, 8, 4, 2, 1. He drew the trace table in the margin, carefully, and counted the rows twice. Five.

In Section D, the screen was white again. This time, he didn't wait. He picked up his pen and wrote the plan first, in plain words. Then he typed.

He ran `shop-day.py` with the test. `Line total: Rs 1080.00`. He checked it on paper: 100 times 12 is 1,200; 10% off is 120; 1,080. Correct.

Then he did one more thing. He ran it again and typed `0` first. `No items.` No crash.

With twelve minutes left, he went back to Question 6 in Section A. `"b" in "Buner"`. He'd written (a), `True`. He looked at it again. Capital **B**. Small **b**. Python cares about capitals.

He crossed out (a) and wrote (b).

When Sir Rahim called "Stop," Zarak put down his pen and breathed out for what felt like the first time in two hours. Across the room, Imran was looking at him. He held up four fingers, then one: forty-one, his promise from the practice day.

Zarak grinned and held up a thumb. *We'll see tomorrow.*

---

## A word for you

Whatever happened in there, you sat a full programming exam: reading code, tracing loops, finding bugs, drawing a flowchart, and writing two real programs with functions, from an empty screen, in two hours. Seven weeks ago, you were looking for the keys one at a time. Be proud of that, today, before you see a single mark. Tomorrow we'll look at the details.
