# Programming Week 8, Day 3: Practice Midterm (Full Paper)

**Type:** Practice exam under real conditions
**Time:** **2 hours** for the paper + 20 minutes to mark
**You need:** pen, paper, a timer, Thonny (Section D only). **Notebook, code card, old programs and the internet closed.**

---

## Hello, friend

Today you sit a full practice midterm, exactly like the real one tomorrow: same sections, same time, same marks. The real exam should feel **familiar**, not frightening. So treat today seriously: a quiet place, a timer, phone away. After marking, you'll know exactly what to look at tonight.

## Yesterday, today, tomorrow

- **Yesterday:** revised Weeks 5–7; made your code card; `milk.py`.
- **Today:** the practice midterm, then marking.
- **Tomorrow:** **the midterm**.

## Our story: The blank screen (Programming, Chapter 38)

Sir Rahim gave them the practice paper in the lab, with the clock on the wall and the room silent.

Zarak did Section A quickly. Section B, slowly, with trace tables in the margin. Section C: a flowchart, then a function on paper. Then he turned to Section D, the program at the computer, and opened Thonny.

The screen was white and empty. The cursor blinked.

And his mind went white and empty too.

He knew how to do this. He **knew** he did. But he couldn't think where to start. His hands sat on the keyboard and did nothing. The cursor blinked. The clock ticked. Five minutes. Six.

Then he heard Sir Rahim's voice from Week 3, as clearly as if he were standing behind him: *Plan first. Code second.*

Zarak took his hands off the keyboard. He picked up his pen, and on the back of the question paper he wrote, in plain words:

```
ask how many students, check 1 to 40
for each student:
    ask marks, check 0 to 100
    work out grade, print it
    add to total; is it the highest? is it an A?
print average, highest, number of As
```

Six lines. He looked at them. Then he looked back at the screen, and it wasn't empty any more. He could see exactly where each line would go.

He started typing. He finished with eleven minutes to spare.

> **Big question for you:** When Zarak's mind went blank, he didn't push harder. He changed **how** he was working: from typing to writing a plan in plain words. When you're stuck, in an exam or in life, does pushing harder help? What else could you try? What's your own "plan first" for when your mind goes blank?

---

## Exam rules (follow them today, and tomorrow)

1. Read the **whole paper** first (5 minutes) before writing anything.
2. Start with the section you feel strongest in.
3. For every loop question, draw a **trace table**. Show your working.
4. In Section D, write a short **plan** in plain words before you type.
5. Watch the time:

| Section | Marks | Suggested time |
|---|---|---|
| A: Multiple choice | 10 | 10 minutes |
| B: Short answers | 15 | 30 minutes |
| C: Longer answers on paper | 10 | 25 minutes |
| D: Programs (in Thonny) | 15 | 40 minutes |
| Checking your answers | | 15 minutes |
| **Total** | **50** | **2 hours** |

---

# PRACTICE MIDTERM: Programming Fundamentals

**Total marks: 50. Time: 2 hours.**

## Section A: Multiple choice (10 marks, 1 each)

Write only the letter.

1. Which is a valid variable name?
   (a) `2nd_sheep` (b) `sheep count` (c) `sheep_count` (d) `for`
2. `x = input("Age: ")`. If the user types `19`, the type of `x` is:
   (a) `int` (b) `float` (c) `str` (d) `bool`
3. `23 % 5` is:
   (a) 4 (b) 3 (c) 4.6 (d) 5
4. In a flowchart, a **decision** is drawn as:
   (a) an oval (b) a rectangle (c) a diamond (d) a parallelogram
5. `not (5 > 3)` is:
   (a) `True` (b) `False` (c) `5` (d) an error
6. How many times does the loop body run?
   ```python
   i = 0
   while i < 10:
       i += 2
   ```
   (a) 4 (b) 5 (c) 6 (d) 10
7. `range(3, 12, 4)` gives:
   (a) 3, 7, 11 (b) 3, 7 (c) 3, 7, 11, 15 (d) 4, 8
8. Which one skips the rest of this round and goes on to the next round of a loop?
   (a) `break` (b) `continue` (c) `return` (d) `pass`
9. A function with no `return` line gives back:
   (a) 0 (b) `""` (c) `None` (d) `False`
10. `f"{3.14159:.2f}"` gives:
    (a) `3.14159` (b) `3.1` (c) `3.14` (d) `3.15`

## Section B: Short answers (15 marks, 3 each)

11. Write the output. Show a trace table.
    ```python
    total = 0
    for i in range(1, 6):
        if i % 2 == 0:
            total += i
        else:
            total -= 1
    print(total)
    ```
12. This program has **three** errors. Find each one and write the fixed program.
    ```python
    age = input("Age: ")
    if age >= 18
        print("Adult")
    else:
    print("Child")
    ```
13. Write the exact output:
    ```python
    for r in range(1, 4):
        for c in range(r):
            print(r * c, end=" ")
        print()
    ```
14. Rewrite as a `for` loop with `range`, and write its output:
    ```python
    n = 15
    while n > 0:
        print(n)
        n -= 5
    ```
15. Write the output, and explain in one sentence what `mystery` does:
    ```python
    def mystery(word):
        count = 0
        for ch in word:
            if ch == "a":
                count += 1
        return count

    print(mystery("banana") + mystery("Zarak"))
    ```

## Section C: Longer answers on paper (10 marks, 5 each)

16. A shop gives a **10% discount** if the bill is **more than Rs 2,000**.
    - (a) Write **pseudocode** that inputs the bill, applies the discount if needed, and outputs the price to pay. (3)
    - (b) Make a **trace table** for bills of 2500 and 1500. (2)
17. On paper, write a function `count_multiples(n, d)` that **returns** how many whole numbers from 1 to `n` are multiples of `d`. Then write one line that uses it to print how many numbers from 1 to 100 are multiples of 7. (What will it print?)

## Section D: Programs (15 marks), in Thonny

Save both programs in `Programming\Week-08\practice-midterm`.

18. **`stars-and-numbers.py` (6 marks)**
    - 2 comment lines. (1)
    - Ask for a size from 1 to 9, and keep asking until it's valid. (2)
    - Print a triangle where row `r` has `r` stars followed by the number `r`. (2)
    - At the end, print how many stars were printed in total. (1)

    Test: size 4 →
    ```
    *1
    **2
    ***3
    ****4
    Stars printed: 10
    ```

19. **`exam-marks.py` (9 marks)**
    - 2 comment lines; functions at the top, main program at the bottom. (1)
    - A function `ask_number(prompt, low, high)` that keeps asking until the number is from `low` to `high`, and **returns** it. (1)
    - A function `grade(marks)` that **returns** A (80+), B (65+), C (50+) or F. (2)
    - Main program: ask how many students (1 to 40). For each student, ask their marks (0 to 100) and print their grade. (2)
    - At the end, print the **average** (1 decimal place), the **highest** mark, and how many students got an **A**. (3)

    Test: 4 students with 85, 49, 72, 90 →
    ```
    Average: 74.0
    Highest: 90
    A grades: 2
    ```

**END OF PAPER**

---

## After the paper: mark yourself (20 minutes)

1. Open [Answers.md](Answers.md), section **Day 3: Practice midterm**.
2. Mark **strictly**, like a teacher would. Use the marking notes.
3. Write your score: ___ / 50.
4. For every lost mark, write in your weak posts list **why** you lost it:
   - "Didn't know" → re-read tonight, and re-do one exercise on it.
   - "Careless" → write the slip on a sticky note; read it tomorrow morning.
   - "Ran out of time" → practise that type of question with a timer tonight.

> 💭 **Pause and think:** How did you feel at the start of the paper? In the middle? At the end? Did your feelings change once you started writing? Most people find the fear is biggest **before** they start. Remember that tomorrow: the fear shrinks as soon as you begin.

---

## Checklist: tick when done

- [ ] Sat the whole paper in 2 hours, with everything closed.
- [ ] Wrote a plan in plain words before each Section D program.
- [ ] Marked strictly: ___ / 50.
- [ ] Every lost mark in the weak posts list, with **why**.
- [ ] Tonight: fixed the "didn't know" ones; sticky notes for the careless ones.
- [ ] Early to bed.

## Skill tip

**If your mind goes blank, write the plan in words.** Don't stare at the empty screen. Pick up a pen and write what the program must do, in plain words, one line per step, like Zarak's six lines. Then turn each line into code. A plan turns one big frightening task into six small easy ones.

## Study tip

**Sleep is part of revision.** Your brain fixes the day's learning into memory while you **sleep**. Staying up late to cram tonight will make you remember **less** tomorrow, not more. Do your weak posts, read your code card once, and go to bed at a normal time.

---

## End of Programming, Chapter 38

Zarak's practice score was 46 out of 50.

He'd lost two marks in Section B, Question 13: he'd forgotten that `range(r)` starts at **0**, so the first number in every row was `0`. He'd lost one mark in Question 16, for forgetting `END IF` in his pseudocode. And one mark in Question 19, because he'd started `highest` at 100 instead of 0, so every class came out with a highest mark of 100.

He wrote all three in his weak posts list. Then, next to the third, he wrote: *Test with real numbers. If the answer looks too perfect, it's probably wrong.*

Imran got 38. He was happier than Zarak had seen him all term.

"Thirty-eight!" he said. "In Week 3 I couldn't write a loop!"

"Tomorrow," said Zarak, "forty."

"Tomorrow," said Imran, "forty-one. To beat you at **something**."

---

## A word for you

Today was the rehearsal, and rehearsals are where mistakes are **supposed** to happen. Every mark you lost today is one you won't lose tomorrow, if you fix it tonight. Do your weak posts, read your code card once, and sleep. Tomorrow, the real thing. You've practised every step of it.
