# Programming Week 8, Day 2: Midterm Revision, Part 2 (Weeks 5 to 7)

**Type:** Revision
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-08` folder, notebook, bug diary, weak posts list, a clean sheet of paper for your **code card**

---

## Hello, friend

Yesterday: the foundations. Today: the three weeks that made your programs **powerful**: `while` loops, `for` loops, and functions. These are the topics where most midterm marks are won and lost, because they need you to **trace** code in your head: what happens in round 1, round 2, round 3...

Today you'll also make a **code card**: one page, from memory, with one example of every pattern you know.

## Yesterday, today, tomorrow

- **Yesterday:** revised Weeks 1–4; started the weak posts list; `tea-change.py`.
- **Today:** revise Weeks 5–7; make your code card; `milk.py`.
- **Tomorrow:** a full **practice midterm**, under real exam conditions.

## Our story: Teaching Imran (Programming, Chapter 37)

On Tuesday, after class, Imran and Zarak stayed in the lab to revise together.

"You ask me, I ask you," said Imran. "Week 5. What's a priming read?"

"An `input` before the loop, so the condition has something to check. And another one at the **end** of the loop, for the next value." Zarak turned the question back. "Week 6. What does `range(5, 0, -2)` give?"

Imran thought. "5... 3... 1. And it stops before 0."

"Week 7. What's the difference between `print` and `return`?"

Imran opened his mouth, then closed it. "They both... show the answer?"

"No." Zarak pulled a chair over. "`print` shows it to a **person**. `return` gives it back to the **program**." He typed:

```python
def show(n):
    print(n * 2)

x = show(4)
print(x)
```

"What's `x`?"

"8."

"Run it."

Imran ran it. `8`, then `None`.

He stared at it. Then he laughed, a little embarrassed. "I did Exercise 6 last week. I got it right. I just didn't understand it."

"Now you do," said Zarak. And he noticed something strange: explaining it to Imran had made it clearer in his **own** head too. Clearer than it had ever been.

> **Big question for you:** Zarak understood `return` better **after** explaining it to Imran. Many people say "you only really understand something when you can teach it". Why might teaching help the teacher learn? Who in your life could you explain today's topics to?

---

## The method (same as yesterday)

1. **Read the summary** aloud.
2. **Cover it**, and answer the quick-fire questions **from memory**, on paper.
3. **Check** with [Answers.md](Answers.md), section **Day 2**.
4. Anything wrong or unsure → your **weak posts** list.

For any question with a loop, **draw a trace table**. Don't do loops in your head.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `while number < low or number > high:` and `for r in range(1, height + 1):`

---

## Week 5 summary: `while` loops

- `while condition:` repeats **as long as** the condition is `True`.
- Three parts: **start** (before the loop), **condition**, **update** (inside). No update → **infinite loop** (Stop button or Ctrl + F2).
- **Counter:** `count = 0` before, `count += 1` inside. **Accumulator:** `total = 0` **before**, `total += value` inside.
- **Sentinel:** a special stop value (`0`, `-1`, `"done"`). **Priming read:** `input` before the loop **and** at the end of it.
- **Biggest so far:** compare each new value with the biggest; start with the first value (or a safe low number).
- **Average:** only if `count > 0`.
- **Validation loop:** `while` the input is impossible: explain, ask again.
- **Flags:** `found = False`, set to `True` when it happens.

### Quick-fire

1. Name the three parts of a `while` loop. What happens if you forget the update?
2. What does this print?
   ```python
   n = 1
   while n < 20:
       print(n, end=" ")
       n *= 3
   ```
3. What is a sentinel? In a priming read, where do the two `input` lines go?
4. Why must you check `count > 0` before working out an average?
5. Write a validation loop that asks for a mark until it's from 0 to 100.
6. Why must `total = 0` go **before** the loop, not inside it?

---

## Week 6 summary: `for` loops

- `for i in range(...):` runs once for each number. No update to forget.
- `range(stop)`: 0 to stop − 1. `range(start, stop)`: **stops before** stop. `range(start, stop, step)`; negative step counts down.
- `for letter in "Buner":` goes through each character. `in` checks: `"a" in "Zarak"`. `len("Buner")` is 5.
- `for` when you know how many times (or go through each item); `while` when you repeat **until**.
- `import random`; `random.randint(1, 6)` includes **both** ends.
- **Nested loops:** the inner loop runs completely for each outer round; total = outer × inner.
- **Patterns:** squared paper → count spaces and stars → find the rule (`h - r` spaces, `2r - 1` stars).
- `break` leaves the loop now; `continue` skips to the next round. `while True` needs a `break`.
- **Debugger:** Ctrl + F5 start, F6 step over, F7 step into, F8 resume.

### Quick-fire

1. What numbers do these give? `range(4)`, `range(2, 10, 3)`, `range(5, 0, -2)`
2. In a nested loop of 3 outer rounds and 5 inner rounds, how many times does the inner body run?
3. What's the difference between `break` and `continue`?
4. What does this print?
   ```python
   for ch in "Buner":
       if ch in "aeiou":
           continue
       print(ch, end="")
   ```
5. Can `random.randint(1, 6)` give 6? Can `range(1, 6)` give 6?
6. You want to ask for numbers until the user types `done`. `for` or `while`? Why?
7. In Thonny's debugger, which key steps **into** a function?

---

## Week 7 summary: Functions

- `def name(parameters):` + indented body. Defining runs **nothing**; **calling** `name(arguments)` runs it. Define **before** you call.
- **Parameters** are the boxes in the `def`; **arguments** are the values in the call; matched **in order**.
- `return value` sends a value back; the call is **replaced** by that value. No `return` → `None`.
- **Print ≠ return:** print shows a person; return gives the program something to use.
- `return` ends the function at once. Yes/no functions: `is_prime(n)` returns `True`/`False`.
- **Scope:** variables made in a function are **local**; they vanish when it returns. In through parameters, out through `return`.
- Defaults: `def draw_row(count, char="o"):`. Docstrings: `"""What it does."""`.
- Modules: `import toolbox` → `toolbox.is_prime(7)`; or `from toolbox import is_prime`.

### Quick-fire

1. What's the difference between **defining** and **calling** a function?
2. Point to the parameter and the argument: `def greet(name):` ... `greet("Laila")`.
3. A function has no `return`. What does it give back?
4. What does this print?
   ```python
   def f(a, b=2):
       return a * b

   print(f(3), f(3, 4))
   ```
5. A function makes a variable `total`. Can the main program use `total` after the call? Why?
6. How do you use `is_prime` from `toolbox.py` in a new program? Give two ways.

---

## Make your code card (25 minutes)

Take a clean sheet of paper. **Without looking at anything**, write one short example of each of these patterns. Then check each one in Thonny, and correct it in a different colour.

| # | Pattern | Example to write |
|---|---|---|
| 1 | Input a number, f-string output | ask for a price and quantity, print the total |
| 2 | `if` / `elif` / `else` | the grade (A 80+, B 65+, C 50+, F) |
| 3 | `while` validation loop | ask for a mark until it's 0 to 100 |
| 4 | Sentinel loop with priming read | add numbers until `0`; print total and count |
| 5 | `for` with `range` and an accumulator | add up 1 to 100 |
| 6 | Loop over a string | count the vowels in a word |
| 7 | Nested loops | a 4 × 6 rectangle of `*` |
| 8 | Function with `return` | `is_even(n)`, and a call that uses it in an `if` |

This card is for **revising**, not for the exam (the midterm is closed book). Read it every morning until Thursday. If any pattern still needs correcting by Wednesday night, it goes on your weak posts list.

> 💭 **Pause and think:** Eight patterns. Almost every program you've written in seven weeks is made of these eight pieces, put together in different ways. The receipt, the sheep counter, the times table, the toolbox. Is that surprising? Think of the alphabet: 26 letters, and every book ever written.

---

## Practical warm-up: Baba's milk (20 minutes)

Without looking at any old programs, write `Programming\Week-08\milk.py`:

- 2 comment lines.
- A function `ask_litres(day)` that asks for that day's milk (`Day 3 litres: `), keeps asking until it's from 0 to 50, and **returns** it as a `float`.
- In the main program, a `for` loop over the 7 days of the week. Add up the total, and find the **best day** (its number and its litres).
- Print the total, the average (1 decimal place) and the best day.

Test: 4, then −1 and 60 (both refused), then 5.5, 3, 6, 4.5, 5, 2:

```
Total: 30.0 litres
Average: 4.3 litres a day
Best day: day 4, 6.0 litres
```

Time yourself. Anything that slowed you down → weak posts list. (A solution is in [Answers.md](Answers.md).)

---

## Add to your "weak posts" list

Add today's weak posts to yesterday's list. Then, tonight:

1. Look at **all** the lines that aren't ticked yet.
2. For each one: re-read that part of the lecture, re-do one exercise on it from that week's Day 4, and tick it only when you can do it **without looking**.
3. If more than 5 lines are still open, re-take the Day 5 quiz of the week with the most lines.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Week 5: summary, quick-fire from memory (with trace tables), checked.
- [ ] Week 6: summary, quick-fire, checked.
- [ ] Week 7: summary, quick-fire, checked.
- [ ] Code card: 8 patterns from memory, checked in Thonny, corrected.
- [ ] `milk.py` written without looking; the test gives the right total, average and best day.
- [ ] Weak posts list updated; tonight's fixes done.

## Skill tip

**Trace on paper, with a table.** For any loop question, draw a table: one column for each variable, and one for the output. Fill in one row for each round of the loop. It feels slow, but it's how you get loop questions **right**, and in an exam, right is better than fast. It's also exactly what the debugger does: you're being your own debugger.

## Study tip

**Revise with someone.** Like Zarak and Imran, take turns asking each other the quick-fire questions. When you get one wrong, your partner explains it; when they get one wrong, you explain it. Explaining is the strongest kind of revision there is. No partner? Explain out loud to an empty chair. It still works.

---

## Connections

- **Weeks 5 to 7:** today's revision: loops and functions.
- **Yesterday:** Weeks 1 to 4. Every loop and function uses them inside.
- **Tomorrow:** a full practice paper, with the same sections and timing as the real midterm.
- **ICT Week 8:** your ICT revision this week uses the same method. Two midterms, one way of preparing.

## End of Programming, Chapter 37

When they left the lab, it was nearly dark. The guard was locking the gate.

On the bus, Imran was quiet for a while. Then he said: "Can I tell you something? I almost left. In Week 3. I thought programming wasn't for people like me."

Zarak looked at him. "People like what?"

"People who didn't have a computer at home. People who type with two fingers." Imran shrugged. "Everyone else seemed to understand faster."

"I typed with **one** finger," said Zarak. "In Week 1, it took me an hour to type ten lines."

Imran laughed. "Really?"

"Really. Ask Sir Rahim. He watched me."

They were quiet again. The bus bumped over the bridge.

"I'm glad I didn't leave," said Imran.

"Me too," said Zarak. "Who else would I explain `return` to?"

---

## A word for you

Loops and functions are the heart of programming, and you've revised them all today. If some quick-fire answers came out wrong, good: you found them now, not on Thursday. Tonight, fix your weak posts. Tomorrow, the rehearsal. Remember Imran: almost everyone feels, at some point, that "this isn't for people like me". Almost everyone is wrong. You're here, and you've done seven weeks of real work. It is for you.

---

## Notes (hard words explained)

- **Code card:** one page with a short example of each programming pattern you know, written from memory, for revising.
- **Pattern:** a way of solving a common problem that you can use again and again, like the validation loop or the accumulator.
