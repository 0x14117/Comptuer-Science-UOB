# Programming Week 6, Day 2: Nested Loops, `break`, `continue`, and the Debugger

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-06` folder, notebook, squared paper (or draw a grid), a pen

---

## Hello again, my friend

Today: three new tools and one superpower.

- **Nested loops**: a loop **inside** a loop. That's how you make grids, tables and patterns.
- **`break`**: leave a loop **early**, the moment you've found what you need.
- **`continue`**: **skip** the rest of this round, and go straight to the next.
- **The debugger**: run your program in **slow motion**, one line at a time, and watch every variable change. It's like a trace table that fills itself in.

## Yesterday, today, tomorrow

- **Yesterday:** `for`, `range`, looping over strings, `in`, `len`, `random`.
- **Today:** nested loops; `break`; `continue`; `while True` with `break`; debugging with Thonny's step-by-step tools.
- **Tomorrow (Lab 6):** times tables and patterns.

## Our story: The carpet (Programming, Chapter 27)

In Imran's house there's a carpet his grandmother wove when she was young. Red and dark blue, with rows of small diamonds.

"She made it on a loom," Imran said, showing Zarak a photo on his phone. "Row by row. In every row, she tied knot after knot, all the way across. Then the next row. Two hundred rows. Thousands of knots."

Zarak looked at the photo. "Row by row, and in every row, knot by knot."

"Yes. Why?"

"Because that's a loop inside a loop." He opened Thonny. "The outer loop is the rows. The inner loop is the knots in each row."

He typed:

```python
for row in range(5):
    for knot in range(10):
        print("*", end="")
    print()
```

A small rectangle of stars appeared: five rows, ten stars each. A tiny carpet.

Imran stared at it. "My grandmother's carpet took two years," he said. "And she couldn't read or write."

"She was running a nested loop," said Zarak, "in her head, with her hands, for two years, and never made a mistake."

Imran was quiet. "She made **one**," he said. "On purpose. In the corner. She said only God makes perfect things."

> **Big question for you:** Imran's grandmother made one mistake on purpose, because "only God makes perfect things". Programmers work very hard to make their programs perfect. Is perfection possible for people? Should we always aim for it? What's the difference between aiming high and fearing every mistake?

---

## Today's goals

1. Write **nested** loops, and count how many times the inner block runs.
2. Draw rectangles, triangles and grids with nested loops.
3. Use **`break`** to leave a loop early.
4. Use **`continue`** to skip to the next iteration.
5. Write a `while True` loop that ends with `break`.
6. Use Thonny's **debugger** to run a program step by step and watch the variables.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times, with the right indentation:
```
for row in range(3):
    for col in range(4):
        print("*", end="")
    print()
```

---

## Part 1: Nested loops

A **nested loop** **[N1]** is a loop inside another loop's block. For **each** round of the outer loop, the inner loop runs **completely**.

```python
for row in range(3):
    for col in range(4):
        print("*", end="")
    print()
```

Output:

```
****
****
****
```

### How it runs

| Outer (`row`) | Inner (`col`) runs... | Then |
|---|---|---|
| 0 | 0, 1, 2, 3 → prints `****` | `print()` → new line |
| 1 | 0, 1, 2, 3 → prints `****` | `print()` → new line |
| 2 | 0, 1, 2, 3 → prints `****` | `print()` → new line |

The inner `print("*", end="")` runs **3 × 4 = 12** times. **Total runs of the inner block = outer count × inner count.**

Look carefully at the **indentation**:

- `print("*", end="")` is indented **8** spaces: inside **both** loops. It runs 12 times.
- `print()` is indented **4**: inside the **outer** loop only. It runs 3 times, once **after** each row, to start a new line.

Move `print()` to 8 spaces and see what happens. Then to 0 spaces. The indentation is the whole meaning.

### The inner loop can use the outer variable

This is where patterns come from. A **triangle**:

```python
for row in range(1, 6):
    for col in range(row):
        print("*", end="")
    print()
```

Output:

```
*
**
***
****
*****
```

In row 1, the inner loop runs 1 time; row 2, 2 times; ... row 5, 5 times. The inner loop's **length** depends on the outer loop.

(You could also write `print("*" * row)` with a single loop, using Week 1's string repetition. Both are correct. The nested version is how you'd do it in languages that don't have `*` for strings, and it's great practice.)

### A multiplication grid

```python
for r in range(1, 6):
    for c in range(1, 6):
        print(f"{r * c:4}", end="")
    print()
```

Output:

```
   1   2   3   4   5
   2   4   6   8  10
   3   6   9  12  15
   4   8  12  16  20
   5  10  15  20  25
```

`{r * c:4}` is a new **format code**: it makes the number take **4 spaces** (lined up on the right), so the columns are neat, whether the number has 1 digit or 2.

> 💭 **Pause and think:** A clock is a nested loop: the minute hand goes round 60 times for each time the hour hand moves one step. A calendar too: days inside weeks inside months inside years. Where else do you see "loops inside loops" in your life? Prayers in a day, days in Ramadan?

---

## Part 2: `break`: leave the loop now

`break` **[N2]** stops the loop **immediately** and jumps to the first line **after** the loop. Use it when you've found what you were looking for, and there's no point continuing.

### Find the first multiple of 7 above 100

```python
for n in range(101, 200):
    if n % 7 == 0:
        print(f"Found it: {n}")
        break
print("Search finished.")
```

Output:

```
Found it: 105
Search finished.
```

Without `break`, the loop would print 105, 112, 119... all the way to 196. With `break`, it stops at the first one.

### `while True` with `break`

Sometimes the cleanest loop is "**forever**, until I say stop":

```python
total = 0
while True:
    entry = input("Price (or 'done'): ")
    if entry == "done":
        break
    total += int(entry)
print(f"Total: Rs {total}")
```

`while True` would run forever, but the `break` inside gives a way out. This is often **easier to read** than a priming read: you ask in **one** place, and check straight away. Many programmers prefer it.

**Rule:** every `while True:` must have a `break` that can really happen. Otherwise, it's an infinite loop.

### `break` only leaves the **innermost** loop

```python
for i in range(1, 4):
    for j in range(1, 4):
        if j == 2:
            break
        print(i, j)
```

Output: `1 1`, `2 1`, `3 1`. The `break` stops the **inner** loop each time, but the outer loop carries on.

---

## Part 3: `continue`: skip to the next round

`continue` **[N3]** stops **this** iteration and jumps straight to the **next** one. The loop doesn't end; it just skips the rest of the block this time.

```python
for n in range(1, 11):
    if n % 3 == 0:
        continue
    print(n, end=" ")
```

Output: `1 2 4 5 7 8 10` (3, 6 and 9 are skipped).

A real use: skip bad data without stopping.

```python
total = 0
for day in range(1, 8):
    sales = int(input(f"Sales on day {day}: "))
    if sales < 0:
        print("Negative sales? Ignored.")
        continue
    total += sales
print(f"Week total: Rs {total:,}")
```

### `break` vs `continue`

| | `break` | `continue` |
|---|---|---|
| What it does | **leaves** the loop completely | **skips** to the next iteration |
| Like... | leaving the bazaar | skipping one shop and going to the next |
| Use it when | you've found what you need, or the user wants to stop | this one item should be ignored |

**Use them sparingly.** A loop with many `break`s and `continue`s is hard to follow. Often an `if`/`else` is clearer. Use them when they make the code **simpler**.

---

## Part 4: The debugger: slow motion

Until now, you've found bugs by thinking, tracing on paper, and adding `print` lines. Thonny has a better tool: the **debugger** **[N4]**. It runs your program **one step at a time**, and shows you the value of **every variable** after every step.

### Turn on the Variables view

**View → Variables**. A panel opens that shows all your variables and their values.

### Step through a program

Type this small program and save it as `debug-me.py`:

```python
total = 0
for n in range(1, 5):
    total += n
print(total)
```

Now, instead of **F5**, press **Ctrl + F5** (or click the **bug** icon 🐞, "Debug current script"). The program starts, but **pauses** on the first line, highlighted.

| Key | Name | What it does |
|---|---|---|
| **F6** | Step over | run the highlighted line, then pause at the next |
| **F7** | Step into | go **inside** the highlighted line, one small piece at a time |
| **F8** | Resume | run normally until the end (or the next breakpoint) |
| 🛑 | Stop | stop debugging |

Press **F6** again and again. Watch:

- the highlight move from line to line, going **back up** to the `for` each time;
- `n` change: 1, 2, 3, 4;
- `total` grow: 0, 1, 3, 6, 10.

It's a trace table, filling itself in, in front of your eyes.

(Thonny is famous among teachers for this debugger. It was made for beginners, and it's one of the best ways in the world to **see** what a program really does.)

### Breakpoints

In a long program, you don't want to step through 100 lines to reach the interesting part. Click on the **line number** (in the margin, on the left) of the line you care about. A **red dot** appears: a **breakpoint** **[N5]**. Now start the debugger and press **F8** (Resume): the program runs normally and **stops** at the breakpoint. Then step with F6 from there. Click the red dot again to remove it.

### Find a bug with the debugger

This should print the sum of the **even** numbers from 2 to 10 (2 + 4 + 6 + 8 + 10 = 30). It prints something else. Use the debugger (don't just read it!) to find out what's happening:

```python
total = 0
for n in range(2, 10, 2):
    total += n
print(total)
```

Step through it with F6. Watch `n`. What's the **last** value of `n`? Is 10 ever added? Fix it.

---

## Summary (read twice)

- **Nested loop:** a loop inside a loop's block. The inner loop runs **completely** for each outer round. Total inner runs = outer × inner.
- **Indentation** decides which lines are in the inner loop, the outer loop, or neither.
- The inner loop can depend on the outer variable: `for col in range(row):` → triangles.
- `f"{x:4}"` makes a number take 4 spaces: neat columns.
- **`break`**: leave the loop now. Only the **innermost** loop. `while True:` + `break` is a clean "until" loop.
- **`continue`**: skip the rest of this round, go to the next.
- **Debugger:** Ctrl + F5 to start; F6 step over; F7 step into; F8 resume; View → Variables. **Breakpoints:** click the line number.

---

## Checklist: tick when done

- [ ] 15 minutes typing, with correct indentation.
- [ ] Drew the rectangle; moved `print()` to see what indentation does.
- [ ] Drew the triangle both ways (nested, and `"*" * row`).
- [ ] Printed the 5 × 5 multiplication grid with `:4`.
- [ ] Used `break` to find the first multiple of 7 above 100.
- [ ] Wrote a `while True` loop with `break`.
- [ ] Used `continue` to skip numbers and bad input.
- [ ] Stepped through `debug-me.py` with the debugger, watching the Variables view.
- [ ] Set and used a breakpoint.
- [ ] Found the `range(2, 10, 2)` bug with the debugger.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Draw patterns on squared paper first.** Before coding any pattern, draw it on squared paper, one character per square. Number the rows. For each row, count the spaces and the stars. Then look for the rule: "row 3 has 3 stars", or "row r has 5 − r spaces and 2r − 1 stars". The rule **is** the code.

## Study tip

**Use the debugger on code you think you understand.** Pick a program you wrote last week, one that works, and step through it with the debugger anyway. You'll often be surprised: "Oh, it checks the condition **before** the first round", "Oh, the variable is 6 after the loop, not 5". Surprises are where learning happens.

---

## Revision questions

1. How many stars does this print? How many lines?
   ```python
   for i in range(4):
       for j in range(6):
           print("*", end="")
       print()
   ```
2. In a nested loop, which loop finishes first each time: inner or outer?
3. What does `break` do? What does `continue` do?
4. In a nested loop, does `break` in the inner loop stop the outer loop too?
5. What does this print?
   ```python
   for n in range(1, 8):
       if n == 5:
           break
       if n % 2 == 0:
           continue
       print(n)
   ```
6. Why must a `while True` loop contain a `break`?
7. In Thonny, how do you start the debugger? Which key steps to the next line?

## Homework

1. Write `square.py`: ask for a size, and print a square of `#` that size (e.g. 4 → 4 rows of `####`).
2. Write `countdown-triangle.py`: print this, using nested loops:
   ```
   54321
   5432
   543
   54
   5
   ```
3. Write `menu.py` with `while True`: show a menu `1. Add  2. Subtract  3. Quit`, ask for a choice and two numbers (for 1 and 2), print the answer, and `break` on 3.

---

## Connections: how today links to everything else

- **Yesterday:** `for` and `range`, now one inside another.
- **Week 5:** the priming read; today's `while True` + `break` is another way to write it.
- **Week 3:** trace tables; the debugger is a trace table that fills itself in.
- **ICT Week 6:** a Word **table** has rows and columns, just like a nested loop.
- **Tomorrow (Lab 6):** the full 10 × 10 times table, and patterns from triangles to a pyramid.
- **Week 12:** **2D lists** (grids of data) are always processed with nested loops.

## End of Programming, Chapter 27

At the end of the lesson, Zarak changed his little carpet program. He made it 20 rows of 40 stars, and then he added one line inside the inner loop:

```python
        if row == 19 and knot == 39:
            print("+", end="")
            continue
```

A carpet of 800 stars, perfect, except the very last knot, in the corner: a `+`.

He showed Imran.

Imran looked at it for a long time. Then he took a photo of the screen with his phone.

"I'll show my grandmother," he said. "She won't understand the program." He put the phone away. "But she'll understand the corner."

---

## A word for you before you sleep

Today you learned to put loops inside loops, which is how computers draw every picture, fill every table and search every grid. You also learned to use the debugger, the tool real programmers use every single day. From now on, when a program confuses you, don't stare at it. Step through it. Watch. The program will show you what it's really doing.

---

## Notes (hard words explained)

- **[N1] Nested loop:** a loop inside another loop's block. The inner loop runs completely for each round of the outer loop.
- **[N2] `break`:** a statement that stops the innermost loop immediately and continues after it.
- **[N3] `continue`:** a statement that skips the rest of the current iteration and goes to the next one.
- **[N4] Debugger:** a tool that runs a program step by step, so you can watch what each line does and see the values of all variables.
- **[N5] Breakpoint:** a marker on a line (a red dot in Thonny) where the debugger will pause the program.
