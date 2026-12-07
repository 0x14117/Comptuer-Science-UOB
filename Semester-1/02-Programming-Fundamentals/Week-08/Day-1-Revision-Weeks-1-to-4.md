# Programming Week 8, Day 1: Midterm Revision, Part 1 (Weeks 1 to 4)

**Type:** Revision
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-08` folder, your notebook, bug diary, the Day 5 page of each week

---

## Welcome to midterm week, my friend

No new topics this week. Instead, we gather the first seven weeks and make them **strong**. Today, Weeks 1 to 4: `print`, variables, types, `input`, operators, planning, and decisions. Tomorrow, Weeks 5 to 7: loops and functions. Then a full practice paper, then the real midterm, then marking and a plan.

You've written dozens of programs to get here. This week, you'll find out how much of that is **yours**: in your head and your fingers, not just in your files.

## This week's plan

| Day | What |
|---|---|
| **Day 1 (today)** | Revise Weeks 1–4: `print`, errors, variables, types, `input`, operators, pseudocode, flowcharts, `if` |
| **Day 2** | Revise Weeks 5–7: `while`, `for`, nested loops, functions; make your **code card** |
| **Day 3** | A full **practice midterm** (with answers) |
| **Day 4** | **The midterm test** |
| **Day 5** | Mark it, understand every mistake, and make a fix-it plan |

## Our story: The first program (Programming, Chapter 36)

On Monday evening, Zarak opened his very first program, from Week 1. `flock-report.py`.

```python
print("=" * 30)
print("     BABA'S FLOCK REPORT")
print("=" * 30)
print()
print("Sheep:", 28)
print("Goats:", 12)
print("Lambs:", 5)
```

He remembered typing it. One finger at a time, looking for every key. It had taken him nearly an hour, and when it ran, he'd felt like he'd built a bridge.

Now he read it in three seconds. It looked so **small**.

He scrolled through the weeks. The receipt with its f-strings. The tea stall with its `//` and `%`. The grade calculator, and Sir Rahim's story of the girl whose 85 became a C. The sheep counter. The patterns. The toolbox.

Imran messaged him: *Are you revising? I'm scared of the midterm.*

Zarak looked at the little Week 1 program for a long time. Then he typed back:

*Open your first program. Look at it. Then look at your toolbox. That's how far we've come in seven weeks. The midterm only asks us to show it.*

A minute later: *OK. That helped.* Then: *My first program had a spelling mistake in "Baba". I never noticed.*

> **Big question for you:** When you look at something you made seven weeks ago, it looks small and simple. But it wasn't simple **then**. Is growth something we can see while it's happening, or only when we look back? How can looking back help you when you're scared of what's ahead?

---

## How to revise (the method for this week)

For each week below:

1. **Read the summary** aloud.
2. **Cover it**, and answer the quick-fire questions **from memory**, on paper.
3. **Check** with [Answers.md](Answers.md), section **Day 1**.
4. Any question you got wrong, or weren't sure about → write it in your **weak posts** list (the end of this page).

Don't skip the weeks you feel good about. The weak posts you don't know about are the dangerous ones.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Note your speed, and compare with Week 1. Then type 3 times: `print(f"Total: Rs {price * qty:,.2f}")`

---

## Week 1 summary: First programs

- A **program** is exact instructions; an **algorithm** is the plan (clear, in order, complete, finite).
- Python runs **top to bottom**, line by line. In Thonny: **Ctrl + S** saves, **F5** runs.
- `print("text")`, `print(2 + 3)`, `print("Sheep:", 45)`, `print()` for an empty line.
- Strings: `"a" + "b"` joins, `"-" * 20` repeats. Escape characters: `\n` new line, `\t` tab.
- `#` comments are for people; Python ignores them.
- Errors: read **bottom up**. `SyntaxError` (broken grammar), `NameError` (unknown name), `TypeError`, `IndentationError`.
- A **logic error** gives no red text, only a wrong answer. Always check by hand.
- `*` and `/` before `+` and `−`. `/` always gives a `.0`.

### Quick-fire

1. What does `print("Sheep:", 45)` show? And `print("ab" * 3)`?
2. What do `print(2 + 3 * 4)` and `print(10 / 2)` show?
3. Name the error: (a) `print("Hello)` (b) `prnt("Hi")`
4. What is a logic error? How do you find one?
5. What does `\n` do inside a string?

---

## Week 2 summary: Variables, types and input

- A **variable** is a named drawer in memory: `sheep = 28`. The name on the **left**; the right side is worked out **first**.
- A new value **replaces** the old one. `x = x + 1` adds 1.
- Names: letters, digits, `_`; no digit first; no spaces; **case-sensitive**; meaningful, `snake_case`.
- Types: `int` (count), `float` (measure), `str` (text), `bool` (`True`/`False`). `type()` tells you.
- `input()` **always returns a `str`**. Convert: `int(input(...))`, `float(input(...))`.
- `ValueError`: `int("ten")`. `TypeError`: `"Rs " + 500`.
- f-strings: `f"Total: Rs {price * qty}"`. `round(x, 2)`. `int(3.9)` is `3` (cuts, doesn't round).

### Quick-fire

1. After `a = 5`, then `a = a + 3`, then `a = a * 2`, what is `a`?
2. Which of these names are allowed? `2sheep`, `sheep_count`, `sheep count`, `Sheep`
3. What type is each? `7`, `7.0`, `"7"`, `True`
4. What type does `input()` always give back? What goes wrong with `age = input("Age: ")` and then `age + 1`?
5. Name the error: (a) `int("ten")` (b) `"Rs " + 500`
6. With `price = 250` and `qty = 3`, what does `print(f"Total: Rs {price * qty}")` show?
7. What are `int(3.9)` and `round(2.567, 2)`?

---

## Week 3 summary: Operators and planning

- `//` whole groups, `%` remainder, `**` power. Together, `//` and `%` give groups and leftovers: pens, hours and minutes, notes.
- `n % 2` is 0 for even numbers; `n % 10` is the last digit; `n // 10` removes it.
- Order: `( )` → `**` → `* / // %` → `+ -`. When in doubt, brackets.
- Shortcuts: `x += 5`, `x -= 3`, `x *= 2`, `x //= 4`.
- Format codes: `:.2f`, `:,`, `:,.2f`, `:02d`. Constants in CAPITALS: `TEA = 60`.
- The 6 steps: understand, plan, check the plan, code, test, improve.
- **Pseudocode** words: `START`, `INPUT`, `SET ... TO`, `OUTPUT`, `IF ... THEN ... ELSE ... END IF`, `END`.
- **Flowchart** shapes: oval (start/end), parallelogram (input/output), rectangle (process), diamond (decision).
- A **trace table** has a column for each variable: fill it in by hand to check a plan or program.

### Quick-fire

1. What are `17 // 5`, `17 % 5` and `2 ** 5`?
2. Write 100 minutes as hours and minutes, using `//` and `%`.
3. What is `2 + 3 * 4 ** 2`? Show the order.
4. `x = 10`, then `x //= 3`, then `x *= 2`. What is `x`?
5. What do `f"{1234567.891:,.2f}"` and `f"{7:02d}"` give?
6. Which flowchart shape is used for a decision? For input and output?
7. What is a trace table for?

---

## Week 4 summary: Decisions

- Comparisons: `==` `!=` `<` `>` `<=` `>=` give `True` or `False`. `=` **sets**, `==` **asks**.
- `if condition:` + indented block. `else:` for "otherwise". `elif` for more roads: Python takes the **first** true road and skips the rest.
- Overlapping conditions: **strictest first** (80, then 65, then 50). Test **on** the boundaries: 80 and 79.
- `and` (both), `or` (at least one), `not` (flips).
- Write full comparisons: `day == "Fri" or day == "Sun"`, never `day == "Fri" or "Sun"`.
- Fair text: `answer.strip().lower() == "yes"`.
- Validate first: check input is possible before using it.

### Quick-fire

1. What's the difference between `=` and `==`?
2. With `marks = 65`, which grade does this print?
   ```python
   if marks >= 80:
       print("A")
   elif marks >= 65:
       print("B")
   elif marks >= 50:
       print("C")
   else:
       print("F")
   ```
3. Why must `marks >= 80` come **before** `marks >= 65`?
4. What are `True and False`, `True or False`, `not True`?
5. Fix: `if day == "Fri" or "Sun":`
6. Write the condition: `x` is **outside** 0 to 100.
7. Is `" Yes ".strip().lower() == "yes"` True or False?

---

## Practical warm-up: Ustad Gul's change (20 minutes)

Without looking at any old programs, write `Programming\Week-08\tea-change.py`. It uses all four weeks.

- 2 comment lines; a constant `TEA = 60`.
- Ask how many cups, and how much money the customer gives.
- Work out the bill. If the money isn't enough, print `Not enough. Short by Rs ...`.
- Otherwise, print the bill and the change, and break the change into 100, 50 and 10 rupee notes with `//` and `%`.

Tests:

| Cups | Money | Expected |
|---|---|---|
| 3 | 500 | `Bill: Rs 180. Change: Rs 320.` then `Notes: 3 x 100, 0 x 50, 2 x 10` |
| 2 | 300 | `Bill: Rs 120. Change: Rs 180.` then `Notes: 1 x 100, 1 x 50, 3 x 10` |
| 5 | 200 | `Not enough. Short by Rs 100.` |

Time yourself. If it took more than 20 minutes, or you had to look something up, write what slowed you down in your weak posts list. (A solution is in [Answers.md](Answers.md).)

---

## Your "weak posts" list

At the back of your notebook, start a page:

| Week | What I wasn't sure about | Fixed? |
|---|---|---|
| e.g. 3 | Order of `**` and `*` | |
| e.g. 4 | `or` with full comparisons | |
| | | |

Tonight, for each line: re-read that part of the lecture, re-do one exercise from that week's Day 4 on it, and tick **Fixed?** only when you can do it **without looking**.

---

## Checklist: tick when done

- [ ] 15 minutes typing; compared my speed with Week 1.
- [ ] Week 1: summary read, quick-fire answered from memory, checked.
- [ ] Week 2: summary read, quick-fire answered, checked.
- [ ] Week 3: summary read, quick-fire answered, checked.
- [ ] Week 4: summary read, quick-fire answered, checked.
- [ ] `tea-change.py` written without looking; all three tests pass.
- [ ] Weak posts list started; tonight's fixes done.

## Skill tip

**Predict before you run, every time this week.** Before pressing F5 on anything, say out loud what you expect to see. In the midterm, Section B asks you to predict outputs on **paper**, without Thonny. The only way to get good at it is to predict first, every time, and check.

## Study tip

**Test yourself, don't just re-read.** Reading your notes feels like revising, but it mostly trains your eyes to **recognise** things. The exam asks you to **remember** them. Cover the summary and answer from memory. It feels harder, and that's exactly why it works.

---

## Connections

- **Weeks 1 to 4:** today's revision. Almost every program you'll ever write uses these four weeks.
- **Tomorrow:** Weeks 5 to 7: loops and functions, which are built on top of today's ideas.
- **ICT Week 8:** your ICT midterm is this week too. Same method: summaries, quick-fire, weak posts.

## End of Programming, Chapter 36

At ten o'clock, Imran messaged again.

*I did the quick-fire for Week 3. I got `2 + 3 * 4 ** 2` wrong. I said 400.*

Zarak worked it out on paper. `4 ** 2` first: 16. Then `3 * 16`: 48. Then `2 + 48`: 50.

*50*, he wrote. *Power first, then times, then plus.*

*I know that! I KNOW that. Why did I write 400?*

*Because you added first, like reading a sentence. That's why it's a weak post. Write it in the list.*

There was a pause. Then a photo: Imran's notebook, with a new line at the bottom of his weak posts list. *Week 3: power before times before plus. DON'T READ LEFT TO RIGHT.*

Zarak smiled and added a line to his own list. He'd been unsure about `int(3.9)`: three, not four. It cuts, it doesn't round.

Two weak posts, found on Monday. Better than finding them on Thursday.

---

## A word for you

Today you looked back at four weeks that once felt hard and are now part of you. Every quick-fire question you answered from memory is proof. The ones you got wrong aren't failures: they're the weak posts you found **in time**. Fix them tonight, and they'll be strong by the exam. That's what revision is for.

---

## Notes (hard words explained)

- **Weak post:** a topic you're not yet sure about. (From Baba, who checks every fence post before winter, because one weak post lets the flock out.)
- **Quick-fire:** short questions answered quickly, from memory, to check what you really know.
