# Programming Week 4, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

This week, your programs learned to choose. You fixed three problems from your "to fix later" list, built a grade calculator and a quiz game, and helped Uncle understand his electricity bill. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on decisions.
- **Today:** revise Week 4, take the quiz, mark it.
- **Next week:** **loops**: `while`. Programs that **repeat**, and Baba's sheep counter, version 2.

## Our story: The gate that thinks (Programming, Chapter 20)

On Friday evening, Zarak took the laptop up the hill again. The program had changed. Now it asked how many went out, how many came home, and then it **decided**:

```
All home! Baba can rest.
```

Or, on the evening when the young ram had followed a girl from the next village halfway to Daggar:

```
1 missing. Go and find them, Baba.
```

But there was a new road, one Zarak had added after a strange evening last week, when he'd typed the numbers the wrong way round by mistake: 44 went out, 45 came home.

```
More came home than went out! Check your count, Baba.
(Or a neighbour's sheep has joined us.)
```

Baba had laughed at that one for a long time. "That happened once," he said. "In 1987. Haji Sahib's ewe. She stayed with us for three weeks and refused to go home. In the end Haji Sahib said, 'Keep her, she likes you better.'"

"Was she a good sheep?"

"The best I ever had." Baba looked out at the flock. "Sometimes, the thing your program says is impossible is the best thing that ever happens."

Zarak didn't add that to the program. But he wrote it in his notebook.

> **Big question for you:** Zarak's program now has a road for something "impossible", and Baba says the impossible thing turned out to be a gift. When you plan, how do you prepare for things you think can't happen? Should a good program (or a good person) always have an "else"?

---

## Part 1: Revision (20 minutes)

### Week 4 in one page

| Idea | Remember |
|---|---|
| **Comparisons** | `==` `!=` `<` `>` `<=` `>=` → `True` or `False` |
| **`=` vs `==`** | single **sets**, double **asks** |
| **`if`** | `if condition:` + indented block (4 spaces); runs only if `True` |
| **`else`** | no condition; runs if the `if` was `False`; optional |
| **`elif`** | more roads; Python takes the **first** true road and skips the rest |
| **Order** | overlapping conditions: **strictest first** (80, then 65, then 50) |
| **Boundaries** | test exactly on them: 80 and 79, 50 and 49 |
| **`and`** | both true · **`or`** at least one true · **`not`** flips |
| **Full comparisons** | `day == "Fri" or day == "Sun"`, never `day == "Fri" or "Sun"` |
| **Ranges** | `0 <= x <= 100`; outside: `x < 0 or x > 100` |
| **Nested `if`** | an `if` inside a block; first validate, then work |
| **Fair text** | `answer.strip().lower() == "islamabad"` |
| **Validation** | never trust input; check it's possible first |
| **Score** | `score = 0`, then `score += 1` on the right road |
| **Errors** | missing `:` → `SyntaxError`; `if x = 5` → `SyntaxError`; bad indent → `IndentationError` |

### Truth tables (write from memory)

| A | B | A and B | A or B |
|---|---|---|---|
| T | T | | |
| T | F | | |
| F | T | | |
| F | F | | |

### Quick self-test (out loud)

1. Why does `if marks >= 50` before `elif marks >= 80` break a grade program?
2. Two separate `if`s versus `if`/`elif`: what's the difference?
3. What's wrong with `if x > 3` (no colon)?
4. How do you accept "KP", "kp" and " Kp "?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `5 == 5.0` gives:
   (a) `True` (b) `False` (c) an error (d) `5`
2. Which operator means "is **not** equal to"?
   (a) `=!` (b) `<>` (c) `!=` (d) `not=`
3. `True and False` is:
   (a) `True` (b) `False`
4. `False or True` is:
   (a) `True` (b) `False`
5. What does this print when `m` is 75?
   ```python
   if m >= 80:
       print("A")
   elif m >= 65:
       print("B")
   else:
       print("C")
   ```
   (a) A (b) B (c) C (d) B and C
6. Which condition is true **only** when `x` is from 1 to 10?
   (a) `1 <= x <= 10` (b) `x >= 1 or x <= 10` (c) `x > 1 and x < 10` (d) `x == 1 or 10`
7. If you forget the colon after `if x > 3`, you get:
   (a) a `NameError` (b) a `SyntaxError` (c) a `ValueError` (d) no error
8. `"Yes ".strip().lower() == "yes"` is:
   (a) `True` (b) `False`

### Part B: Short answers (10 marks)

9. (2 marks) Write the value (`True` or `False`) of each:
   (a) `not (3 > 2)` (b) `(3 > 2) and (2 > 3)` (c) `(3 > 2) or (2 > 3)` (d) `not (2 > 3) and 1 == 1`
10. (2 marks) What's wrong with this line? What does it do instead? Rewrite it correctly.
    ```python
    if day == "Friday" or "Saturday":
    ```
11. (3 marks) What does this print when `n` is **8**? When `n` is **−3**? When `n` is **0**?
    ```python
    if n > 0:
        if n % 2 == 0:
            print("positive even")
        else:
            print("positive odd")
    elif n == 0:
        print("zero")
    else:
        print("negative")
    ```
12. (3 marks) A mobile shop labels phones by price: below Rs 10,000 `budget`, Rs 10,000 to Rs 39,999 `mid-range`, Rs 40,000 or more `flagship`. (a) Write the `if`/`elif`/`else` (2 marks). (b) Which **four** prices would you test, and why? (1 mark)

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-04\quiz\bus-fare.py`. The bus from Daggar to Swat charges by age:

    | Age | Fare |
    |---|---|
    | under 5 | free |
    | 5 to 11 | Rs 100 |
    | 12 to 59 | Rs 200 |
    | 60 and over | Rs 100 |

    The program must:

    - start with **2 comment lines**;
    - ask the passenger's **age**;
    - if the age is below 0 or above 120, print `Invalid age.`;
    - otherwise print the fare;
    - **and** if the age is 12 to 59, ask `Student? (y/n)`. A student pays **25% less** (Rs 150). Accept `y`, `Y` or ` y `.

    Tests: age 3 → free. Age 8 → Rs 100. Age 20, student `y` → Rs 150. Age 20, `n` → Rs 200. Age 65 → Rs 100. Age 130 → `Invalid age.`

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to loops! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 2 (order, `and`/`or`); re-do Sections C and E of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 4** in the [Programming README](../README.md).
2. Back up `Programming\Week-04`.
3. Fourth stone in the bag.
4. Look at your "to fix later" list. Cross off what `if` fixed this week. What's left? (Loops, lists, exceptions...)

---

## Checklist: tick when done

- [ ] Revised; wrote the truth tables from memory.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 4 ticked; backed up; fourth stone; "to fix later" list updated.

## Skill tip

**Draw the decision tree for hard questions.** For Question 11 or 13, quickly sketch the diamonds and arrows on scrap paper before you write anything. A 30-second sketch shows you every road, so you don't miss one.

## Study tip

**Rest your eyes.** You've been looking at screens a lot this week: ICT, Programming, maybe your phone too. Every 20 minutes, look at something far away (the mountains are perfect) for 20 seconds. Your eyes will thank you in four years.

---

## Connections: how today links to everything else

- **ICT Week 4 quiz:** the same week. Bits are 0 or 1, `False` or `True`: decisions at the smallest level.
- **This week:** comparisons, `if`/`elif`/`else`, `and`/`or`/`not`, validation, fair text comparison.
- **Next week:** `while` loops: the program keeps going **while** a condition is true. Every loop has an `if` hidden inside it.
- **Week 8 (midterm):** decision questions and truth tables will be there.

## End of Programming, Chapter 20

That night, Zarak put the fourth stone in the green bag. It made a small click against the other three.

Four weeks. Print. Variables. Operators. Decisions.

He thought about the program at the gate. It could now ask, calculate, and decide. It could say "All home", or "Go and find them", or "Check your count". But it still needed Baba to count first, with his stones, one by one, and then type the total.

The program didn't **count**. Baba did.

What would it take, Zarak wondered, for the program to count the sheep **itself**, one at a time, as they came through the gate? It would have to do the same thing again and again: one sheep, add one; another sheep, add one; another... until there were no more sheep.

Again and again. Until.

He opened his notebook to the page with Baba's algorithm from the very first day, and found the line:

*4. Repeat step 3 until no more sheep come out.*

**Repeat.** Next week.

---

## A word for you

Four stones. Your programs can now remember, listen, calculate and decide. That's already more than many people think a computer can do. Next week, they'll learn the last of the great basic powers: to **repeat**. Once you have that, there's almost no simple problem you can't solve. Rest well this weekend. You've earned it.
