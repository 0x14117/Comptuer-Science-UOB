# Programming Week 7, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Seven weeks. This week: `def`, parameters, `return`, scope, default values, docstrings, and your own module, `toolbox.py`. Today: revise, quiz, mark. And then, next week, the **midterm**. Today's quiz is the last practice before the real thing, so take it seriously: timer on, everything closed.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on functions.
- **Today:** revise Week 7, take the quiz, mark it, and plan your midterm revision.
- **Next week:** **Week 8: midterm revision and the midterm test**, covering Weeks 1 to 7.

## Our story: The seventh stone (Programming, Chapter 35)

On Friday, at the end of the lesson, Sir Rahim wrote a date on the board and drew a box around it.

"Midterm. One week from today. Everything from Week 1 to Week 7. A paper part, and a part at the computer."

The room went quiet. Somebody at the back groaned.

Walking to the bus, Imran was worried. "Seven weeks. How do we revise seven weeks in seven days?"

Zarak didn't answer for a while. Then he took out his notebook, opened it to a clean page, and wrote:

```python
def revise(week):
    read_one_page_table(week)
    redo_wrong_exercises(week)
    take_quiz_again(week)
```

Imran looked at it and laughed. "That's not real Python."

"No. But it's a real plan." Zarak wrote underneath:

```python
for week in range(1, 8):
    revise(week)
```

"One function. Seven calls. One a day."

Imran was quiet for a moment. Then he took out his own notebook and copied it.

> **Big question for you:** Zarak turned a big, frightening job (revise seven weeks) into one small job done seven times. Many big things in life can be broken down like this: a long journey, learning a language, building a house. Why does a big job feel easier when it's broken into small, named steps? Is there a big job in your life right now that you could break down this way?

---

## Part 1: Revision (20 minutes)

### Week 7 in one page

| Idea | Remember |
|---|---|
| **Function** | a named piece of code that does one job; `print`, `len`, `int` are functions |
| **`def`** | `def name(parameters):` then an indented body. Defining runs **nothing** |
| **Call** | `name(arguments)`. The **brackets** make it run. Define **before** you call |
| **Parameter / argument** | parameter = the box in the `def`; argument = the value in the call. Matched **in order** |
| **Wrong number of arguments** | `TypeError: ... missing 1 required positional argument` |
| **`return`** | sends a value **back**; the call is replaced by that value |
| **Print ≠ return** | print shows a person; return gives the program a value to use. No `return` → `None` |
| **Early `return`** | ends the function at once, like `break` for a loop |
| **Yes/no functions** | `is_prime(n)`, `is_even(n)`: return `True`/`False` |
| **Scope** | variables made inside a function are **local**: they vanish when it returns |
| **Clean functions** | in through **parameters**, out through **`return`**; don't use outside variables |
| **Default value** | `def draw_row(count, char="o"):`. Defaults go **last** |
| **Docstring** | `"""What it does."""` under the `def`; `help(name)` shows it |
| **Module** | `import toolbox` → `toolbox.is_prime(7)`; or `from toolbox import is_prime` |
| **Layout** | comments, imports, constants, functions, then the main program |
| **Debugger** | **F7** steps **into** a function; each call gets its own window |

### Quick self-test (out loud)

1. What's the difference between defining and calling?
2. What does a function return if it has no `return` line?
3. What is a local variable?
4. Why is `return` usually better than `print` inside a function?
5. How do you use a function from `toolbox.py` in another program?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. The keyword to make a function is:
   (a) `func` (b) `define` (c) `def` (d) `function`
2. A function with no `return` line gives back:
   (a) 0 (b) `None` (c) `""` (d) an error
3. In `def area(w, h):`, `w` and `h` are:
   (a) arguments (b) parameters (c) return values (d) modules
4. What does this print?
   ```python
   def f(n):
       return n * 2

   print(f(3) + 1)
   ```
   (a) 6 (b) 7 (c) 8 (d) an error
5. A variable made inside a function is:
   (a) global (b) a constant (c) local (d) an argument
6. When Python reaches `return` inside a function:
   (a) the function ends at once (b) the whole program stops (c) the function starts again (d) nothing special happens
7. After `def greet(): print("Hi")`, the line `greet` (without brackets) on its own:
   (a) prints `Hi` (b) gives an error (c) does nothing visible (d) prints `greet`
8. To use `is_prime` from `toolbox.py`, you write:
   (a) `import toolbox.py` (b) `from toolbox import is_prime` (c) `include toolbox` (d) `open("toolbox")`

### Part B: Short answers (10 marks)

9. (2 marks) Write the exact output:
   ```python
   def double(n):
       return n * 2

   def add_one(n):
       return n + 1

   print(double(add_one(4)))
   print(add_one(double(4)))
   ```
10. (2 marks) This program crashes. Explain why, and fix it.
    ```python
    def total_price(qty, price):
        print(qty * price)

    bill = total_price(3, 50) + 20
    print(bill)
    ```
11. (3 marks) Write the exact output, and explain it using the word **scope**:
    ```python
    count = 10

    def f():
        count = 3
        return count * 2

    print(f())
    print(count)
    ```
12. (3 marks) Write a function `is_multiple(n, d)` that returns `True` if `n` divides exactly by `d`. Then write a `for` loop that uses it to print every multiple of 7 from 1 to 50.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-07\quiz\sheep-report.py`. Write a program that:

    - starts with **2 comment lines**;
    - has a function **`ask_count(prompt, low, high)`** that keeps asking until the number is from `low` to `high`, and **returns** it;
    - has a function **`percent(part, whole)`** that **returns** `part` as a percentage of `whole`;
    - has a function **`status(missing)`** that **returns** `"All home"` if 0 are missing, `"Search now"` if 1 to 5 are missing, and `"Call the neighbours"` if more than 5;
    - in the main program: asks how many sheep went out (1 to 500) and how many came home (0 to the number that went out), then prints the number missing, the percentage home (1 decimal place), and the status. **All printing is in the main program.**

    Test: 45 out, 42 home →

    ```
    Missing: 3
    Home: 93.3%
    Status: Search now
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. Ready for the midterm! |
| 16–20 | Good. Re-do the exercises you got wrong before the midterm |
| 11–15 | Re-read Day 2 (`return` and scope); re-do Sections A and B of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again this weekend, then retake the quiz |

---

## Part 4: Close the week, and plan the midterm

1. Tick **Week 7** in the [Programming README](../README.md).
2. Back up `Programming\Week-07`, and **`toolbox.py`** twice (USB and one more place).
3. Seventh stone in the bag.
4. **Midterm plan.** Like Zarak, one week a day. For each week: read its one-page table (Day 5 of that week), re-do every exercise you got wrong (your bug diary helps), and re-take that week's quiz in 30 minutes.

| Day | Revise |
|---|---|
| Revision day 1 | Weeks 1 and 2: `print`, errors, variables, types, `input` |
| Revision day 2 | Week 3: operators, `//`, `%`, pseudocode, flowcharts, trace tables |
| Revision day 3 | Week 4: `if`, `elif`, `else`, `and`, `or`, `not` |
| Revision day 4 | Week 5: `while`, counters, totals, sentinels, validation |
| Revision day 5 | Week 6: `for`, `range`, nested loops, `break`, `continue` |
| Revision day 6 | Week 7: functions; then Week 8's practice paper |

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 7 ticked; backed up (and `toolbox.py` twice); seventh stone.
- [ ] Midterm revision plan written in my notebook.

## Skill tip

**In a code question, say what each function returns.** For any question with functions, write next to each call what it returns, like `add_one(4) → 5`, then `double(5) → 10`. Work from the **inside** out: the innermost brackets first. It takes ten seconds and catches most mistakes, especially print-versus-return.

## Study tip

**Re-take old quizzes, not just re-read them.** Reading your marked quiz again feels like revision, but your brain only recognises the answers; it doesn't practise **finding** them. Cover the answers and do the quiz again, on fresh paper, with a timer. Getting it right from memory is what makes it stick, and it's exactly what the midterm will ask you to do.

---

## Connections: how today links to everything else

- **This week:** `def`, parameters, `return`, scope, defaults, docstrings, modules.
- **Weeks 1 to 6:** everything you've learned now fits **inside** functions: input, decisions, loops.
- **ICT Week 7 quiz:** the same week. ICT's midterm is next week too.
- **Next week:** the **midterm**, Weeks 1 to 7: a revision day, a practice paper, then the test.
- **After the midterm:** Week 9, **lists**, and Laila's sheep questions, at last.

## End of Programming, Chapter 35

That night, Zarak sat on the floor next to Baba with the green bag between them.

He took out the seventh stone and held it for a moment before he dropped it in. Seven stones. Seven weeks. The bag was getting heavy.

"You've been writing names again," said Baba, nodding at the notebook. "Zarak's functions."

"How do you know about functions, Baba?"

"Your grandmother told me. Make the dough." Baba smiled. "She's very proud of it. She tells everyone in the village she has a function."

Zarak laughed so hard that the bag fell over.

When he'd picked up the stones, Baba took one from him and turned it in his fingers.

"Next week is your test?"

"Yes, Baba. Everything from the beginning."

"Then do it like the sheep," said Baba. "Don't count all the weeks at once. Count them in, one at a time. Week one through the gate. Then week two. When they're all inside, close the gate and sleep."

He put the stone back in Zarak's hand.

Zarak opened his notebook to his plan. `for week in range(1, 8): revise(week)`. Baba couldn't read it. But Baba had just said exactly the same thing.

---

## A word for you

Seven stones. You can now write programs that ask, decide, repeat, and, this week, programs built from **your own tools**. That's the whole of the first half of this course, and it's a lot. Next week is the midterm. Don't be afraid of it. You've done every one of these things already, many times, in labs and exercises. The midterm only asks you to do them once more, calmly, in order. Count them in, one at a time, like Baba says. You're ready.
