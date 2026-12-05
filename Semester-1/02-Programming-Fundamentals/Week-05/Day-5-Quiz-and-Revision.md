# Programming Week 5, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Five weeks. This week, your programs learned to **repeat**: to count, to add up, to keep asking, to give three tries, and to count sheep at a real gate. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on `while` loops.
- **Today:** revise Week 5, take the quiz, mark it.
- **Next week:** **`for` loops** and `range`; loops **inside** loops (patterns and tables); `break` and `continue`; and **debugging** step by step with Thonny's debugger.

## Our story: The halfway stone (Programming, Chapter 25)

That night, Zarak counted the stones in his green Programming bag. Five.

Then he got out his ICT notebook and counted the weeks in the course. Sixteen. He did the sum: five out of sixteen. Less than a third.

He felt tired suddenly. Eleven more weeks. The midterm in three. Calculus homework on the table, untouched. Statistics. English. He put his head on the desk.

Bibi came in with tea and found him like that.

"What's wrong?"

"I'm only at five, Bibi. Out of sixteen. There's so much left."

Bibi put the tea down and sat on the edge of the bed. "When I was a girl," she said, "my mother sent me to the spring for water, every morning. Two hours there and back, with the pot on my head. The first week, I counted every step, and every step was heavy." She smiled. "Then one day I stopped counting steps, and started looking at the birds. The pot was just as heavy. But the walk was shorter."

"So I should stop counting?"

"No. Count the stones. Baba does. But don't count the ones you haven't put in yet." She stood up. "You can only carry one at a time anyway."

> **Big question for you:** When a long task feels too big, is it better to look at how much is left, or at the step you're on now? Bibi's advice is to count what you've done, not what's left. Does that work for you? What helps you keep going in the middle of something long?

---

## Part 1: Revision (20 minutes)

### Week 5 in one page

| Idea | Remember |
|---|---|
| **`while`** | `while condition:` + block; repeats **as long as** the condition is `True` |
| **3 parts** | **start** (before), **condition**, **update** (inside) |
| **Iteration** | one run of the block |
| **`end=" "`** | print on the same line |
| **Counter** | `count = 0` before; `count += 1` inside |
| **Accumulator** | `total = 0` **before** the loop; `total += value` inside. For a product: start at **1** |
| **Unknown repeats** | digits (`% 10`, `//= 10`), binary, doubling, growth: loop **until** |
| **Infinite loop** | condition never false; Stop button / Ctrl + F2; prefer `<` to `!=` |
| **Sentinel** | special stop value (0, "done"); **priming read**: input before the loop and at the **end** of it |
| **Text sentinel** | compare with `"done"` **before** `int()` |
| **Biggest/smallest so far** | compare each value; for smallest (or possible negatives) start with the **first** value |
| **Average** | `total / count` only `if count > 0` |
| **Validation loop** | `while` invalid: explain, ask again |
| **Limited tries + flag** | `while tries < 3 and not ok:` |
| **Play again** | `while again == "y":` |
| **Guard** | an `if` that stops something impossible (undo below 0) |

### Quick self-test (out loud)

1. What are the three parts of a loop?
2. Where must `total = 0` go? Why?
3. Why is the sentinel never added to the total with a priming read?
4. How do you stop an infinite loop in Thonny?
5. What should `smallest` start as?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. How many times does the block run?
   ```python
   i = 0
   while i < 4:
       i += 1
   ```
   (a) 3 (b) 4 (c) 5 (d) forever
2. An infinite loop happens when:
   (a) the condition is never true (b) the condition never becomes false (c) there's no `print` (d) you use `while`
3. An accumulator for a total should start at:
   (a) 1, inside the loop (b) 0, inside the loop (c) 0, before the loop (d) the first value, after the loop
4. A sentinel is:
   (a) a special value that tells a loop to stop (b) a kind of error (c) the first iteration (d) a counter
5. What does this print?
   ```python
   n = 3
   while n > 0:
       print(n, end="")
       n -= 1
   ```
   (a) `3 2 1` (b) `321` (c) `123` (d) `3210`
6. In Thonny, to stop a program that's stuck in a loop:
   (a) press F5 (b) press Ctrl + S (c) click the Stop button (d) close the laptop
7. Which loop keeps asking until `n` is from 1 to 10?
   (a) `while n >= 1 and n <= 10:` (b) `while n < 1 or n > 10:` (c) `while n < 1 and n > 10:` (d) `while n == 10:`
8. After this code, what is `x`?
   ```python
   x = 1
   while x < 20:
       x *= 3
   ```
   (a) 9 (b) 20 (c) 27 (d) 81

### Part B: Short answers (10 marks)

9. (2 marks) Do a trace table for this loop. What are `total` and `i` at the end?
   ```python
   total = 0
   i = 2
   while i <= 8:
       total += i
       i += 3
   ```
10. (2 marks) What happens when this runs? Why? Write the fix.
    ```python
    count = 1
    while count <= 5:
        print(count)
    ```
11. (3 marks) Write a `while` loop that prints the even numbers from **20 down to 2**, on one line.
12. (3 marks) Explain the **priming read**: where are the two `input` lines, and what goes wrong if the program reads the number at the **start** of the loop and then adds it straight away?

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-05\quiz\class-marks.py`. Write a program that:

    - starts with **2 comment lines**;
    - asks for marks, one at a time, until the user types **−1**;
    - **ignores** impossible marks (below 0 or above 100) with the message `Impossible marks, ignored.`, and doesn't count them;
    - at the end, prints the number of students, the **average** (1 decimal) and the **highest** mark;
    - if no valid marks were entered, prints `No marks entered.` instead (no crash!).

    Test: `70`, `85`, `150`, `60`, `-1` →

    ```
    Impossible marks, ignored.
    Students: 3
    Average: 71.7
    Highest: 85
    ```

    Test: `-1` straight away → `No marks entered.`

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to `for` loops! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 2 (input loops, priming read); re-do Sections D and E of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 5** in the [Programming README](../README.md).
2. Back up `Programming\Week-05`.
3. Fifth stone in the bag.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 5 ticked; backed up; fifth stone.

## Skill tip

**For loop questions, write the values in a row.** For Question 8, write `x: 1 → 3 → 9 → 27` and check the condition at each arrow. It's faster than a full trace table, and almost as safe. Use a full table when there are two or more variables.

## Study tip

**Start preparing for the midterm, gently.** It's in Week 8, three weeks away. This weekend, spend just 20 minutes reading your Week 1 and Week 2 "one page" tables again. A little revision now, spread out, is worth far more than a lot of revision the night before.

---

## Connections: how today links to everything else

- **ICT Week 5 quiz:** the same week. Binary conversion is a loop: divide by 2 until you reach 0.
- **This week:** `while` loops, counters, accumulators, sentinels, validation, tries, flags.
- **Next week:** `for` loops for counting, **nested** loops, `break`/`continue`, and the debugger.
- **Week 8 (midterm):** loops will be a big part of it: tracing, writing, and finding bugs.

## End of Programming, Chapter 25

Zarak drank Bibi's tea, and opened his Calculus homework. Three problems. He did the first one. Then the second. He didn't think about the third until he got there.

When he finished, it was late. He put his books away, and looked at the green bag on the shelf. Five stones.

He didn't count the eleven that weren't there.

Instead he thought about the five that were: the first `print`; the receipt for Uncle; Ustad Gul's fingers; the program that said "All home"; and tonight, the counter at the gate, with Baba's finger on the **u** key.

Five stones. Each one a story.

He turned off the light.

---

## A word for you

Five weeks, five stones. You've now learned all four of the basic powers of programming: sequence, variables, decisions and repetition. Everything else you'll ever learn in programming is built on these four. Don't count the weeks ahead. Look at what you've already carried up the hill. It's a lot.
