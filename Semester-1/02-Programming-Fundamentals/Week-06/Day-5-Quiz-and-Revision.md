# Programming Week 6, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Six weeks. This week: `for` loops, `range`, random numbers, loops inside loops, `break`, `continue`, and the debugger. You made a times table for a real classroom wall. Today: revise, quiz, mark. And then, next week, one more new idea before the midterm.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on `for` loops.
- **Today:** revise Week 6, take the quiz, mark it.
- **Next week:** **functions**: giving a name to a piece of code, so you can use it again and again. Then the **midterm** in Week 8.

## Our story: The same lines again (Programming, Chapter 30)

On Friday, Zarak printed out all his programs from the week and laid them side by side on the floor of his room: the times table, the patterns, the pens, the practice game, the primes, the perfect numbers.

Bibi stepped carefully between the pages with a basket of washing. "Is this homework, or are you papering the floor?"

"I'm looking for something, Bibi."

He'd noticed it while doing the exercises. The same few lines kept appearing, again and again. The lines that check if a number is prime: in Exercise 24, in Week 5's challenge, and he'd wanted them in the dice game too. The lines that draw a row of `o`s: in the pens, and again in the carpet. The lines that ask for a number between 1 and 10 and check it.

He'd typed them over and over. Copied, pasted, changed a name, fixed a bug in one copy and forgot to fix it in the others.

"Bibi, when you make bread," he asked, "do you explain to yourself how to make dough, every single time?"

Bibi laughed. "I just say 'make the dough'. My hands know the rest."

"That's what I need," said Zarak. "A way to say 'check if it's prime' and have the computer know the rest."

"Then teach it," said Bibi, and went out with her washing.

> **Big question for you:** Bibi says "make the dough", and her hands know all the steps. Many things you do every day are like that: one name for many steps. "Pray", "make tea", "go to school". How does giving a **name** to a set of steps help a person? Could it ever be a problem?

---

## Part 1: Revision (20 minutes)

### Week 6 in one page

| Idea | Remember |
|---|---|
| **`for` loop** | `for i in range(...):`. No update needed; no accidental infinite loops |
| **`range(stop)`** | 0 to stop − 1. `range(n)` runs **n** times |
| **`range(start, stop)`** | start to stop − 1. **Stops before** stop |
| **`range(start, stop, step)`** | jumps by step; negative step counts down: `range(10, 0, -1)` |
| **`list(range(...))`** | in the Shell, to **see** the numbers |
| **Loop over text** | `for letter in "Buner":` |
| **`in`** | `"a" in "Zarak"` → `True`; `if letter in "aeiou":` |
| **`len()`** | `len("Buner")` → 5 |
| **`for` or `while`?** | `for`: know how many / each item. `while`: until something happens |
| **`random`** | `import random`; `random.randint(1, 6)` includes **both** ends |
| **Nested loop** | inner loop runs **completely** for each outer round; total = outer × inner |
| **Patterns** | squared paper → count spaces and stars per row → find the rule |
| **`:4`** | a number takes 4 spaces: neat columns |
| **`break`** | leave the (innermost) loop now |
| **`continue`** | skip to the next round |
| **`while True`** | must contain a `break` that can happen |
| **Debugger** | Ctrl + F5 start · F6 step over · F7 step into · F8 resume · View → Variables · click line number for a breakpoint |

### Quick self-test (out loud)

1. What does `range(3, 9, 2)` give?
2. How many times does the inner block run in a 5 × 4 nested loop?
3. `break` or `continue`: which one leaves the loop?
4. What's the rule for the stars in a pyramid?
5. Which key steps to the next line in Thonny's debugger?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `range(1, 5)` gives:
   (a) 1, 2, 3, 4, 5 (b) 1, 2, 3, 4 (c) 0, 1, 2, 3, 4 (d) 2, 3, 4, 5
2. How many times does `for i in range(10):` run?
   (a) 9 (b) 10 (c) 11 (d) it depends on `i`
3. The **last** number in `range(0, 20, 5)` is:
   (a) 20 (b) 15 (c) 5 (d) 25
4. `break`:
   (a) skips to the next iteration (b) leaves the loop (c) stops the whole program (d) pauses the debugger
5. `continue`:
   (a) skips to the next iteration (b) leaves the loop (c) restarts the loop from the beginning (d) does nothing
6. How many stars are printed?
   ```python
   for i in range(4):
       for j in range(3):
           print("*", end="")
   ```
   (a) 7 (b) 4 (c) 12 (d) 3
7. `random.randint(1, 6)` can give:
   (a) 1 to 5 (b) 0 to 6 (c) 1 to 6 (d) only 1 or 6
8. In Thonny's debugger, the key to run the highlighted line and pause at the next is:
   (a) F5 (b) F6 (c) Ctrl + S (d) F1

### Part B: Short answers (10 marks)

9. (2 marks) Rewrite this `while` loop as a `for` loop with `range`:
   ```python
   i = 10
   while i >= 0:
       print(i)
       i -= 2
   ```
10. (2 marks) Write the exact output:
    ```python
    for r in range(1, 4):
        print("#" * r + "." * (3 - r))
    ```
11. (3 marks) Write the exact output, and explain what `continue` and `break` did:
    ```python
    for n in range(1, 10):
        if n % 4 == 0:
            continue
        if n > 6:
            break
        print(n, end=" ")
    ```
12. (3 marks) A pyramid has `h` rows. (a) How many **spaces** and how many **stars** are in row `r`? (b) Write the loop that prints it.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-06\quiz\staircase.py`. Write a program that:

    - starts with **2 comment lines**;
    - asks for a **height** from 1 to 9, and keeps asking until it's valid (a `while` validation loop);
    - prints a **number staircase** with **nested `for` loops**: row `r` prints the numbers 1 to `r`, separated by spaces;
    - adds up **every** number printed, and prints the total at the end.

    Test: height 4 →

    ```
    1
    1 2
    1 2 3
    1 2 3 4
    Total of all numbers: 20
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to functions! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (`range`) and Day 2 (nested loops); re-do Sections A and C of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 6** in the [Programming README](../README.md).
2. Back up `Programming\Week-06`.
3. Sixth stone in the bag.
4. **Midterm warning:** the midterm is in **two weeks** (Week 8). It covers Weeks 1 to 7. Start reading one "one page" table each evening: Week 1 tonight, Week 2 tomorrow...

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 6 ticked; backed up; sixth stone.
- [ ] Started midterm revision: Week 1's one-page table.

## Skill tip

**Write out `range` numbers in exams.** For any question with `range`, first write the numbers it gives, like `range(0, 20, 5) → 0, 5, 10, 15`. Then answer the question. It takes ten seconds and prevents the most common mistake: including the stop number.

## Study tip

**Look for repetition in your own code.** Tonight, look through your programs from Weeks 4 to 6. Circle any group of lines you've written more than once (almost the same). Bring the list to next week. Every circle is a **function** waiting to be born.

---

## Connections: how today links to everything else

- **ICT Week 6 quiz:** the same week. Word tables; today, tables in code.
- **This week:** `for`, `range`, `random`, nested loops, `break`, `continue`, the debugger.
- **Next week:** **functions**: `def`, parameters, `return`. The repeated lines you circled become tools with names.
- **Week 8:** the **midterm**: Weeks 1 to 7. Loops will be a big part.

## End of Programming, Chapter 30

That night, the sixth stone went into the green bag.

Zarak looked at the pages still spread on the floor, and the circles he'd drawn round the repeated lines. Seven circles. Seven pieces of code he'd typed again and again.

He thought of Bibi: *make the dough*. Of Baba: *count them in*. Of Ustad Gul: *biggest note first*. Each of them had a name for a whole set of steps. They didn't think about the steps any more. They just said the name, and their hands did the rest.

He picked up a pen and, above the circle round the prime-checking lines, he wrote a name: **is_prime**.

Above the lines that drew the row of `o`s: **draw_pen**.

Above the lines that asked for a number from 1 to 10: **ask_number**.

He didn't know how to make Python understand these names yet.

Next week, he would.

---

## A word for you

Six stones. You can now make a computer repeat anything, any number of times, in any pattern, and stop exactly when you want. That's a lot of power. Next week you'll learn to **organise** that power: to give names to your best pieces of code, so you can use them anywhere, like tools in a toolbox. It's the last big idea before the midterm. You're ready for it.
