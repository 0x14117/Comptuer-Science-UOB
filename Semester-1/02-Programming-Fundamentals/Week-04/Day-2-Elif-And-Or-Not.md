# Programming Week 4, Day 2: Many Roads: `elif`, `and`, `or`, `not`

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-04` folder, notebook, a pen

---

## Hello again, my friend

Yesterday your programs learned to choose between **two** roads. But life usually has more: not enough money, exactly right, or too much; grade A, B, C or F; morning, afternoon, evening or night. Today you'll learn `elif` for **many** roads, and `and`, `or` and `not` for questions with more than one part. You'll also learn why the **order** of your questions can make a program right or badly wrong.

## Yesterday, today, tomorrow

- **Yesterday:** comparisons, `True`/`False`, `if`, `else`, indentation and blocks.
- **Today:** **`elif`** chains; why **order matters**; **logical operators** `and`, `or`, `not`; checking a **range**; **nested** `if`; comparing text with `.lower()` and `.strip()`.
- **Tomorrow (Lab 4):** a grade calculator and a quiz game.

## Our story: The student who got a C (Programming, Chapter 17)

Sir Rahim began the lesson with a confession.

"Ten years ago," he said, "when I was young and clever, I wrote a program for the department to give students their grades. A, B, C or F. It was very simple. I tested it with a few marks. It worked. I was proud."

He wrote on the board:

```python
if marks >= 50:
    grade = "C"
elif marks >= 65:
    grade = "B"
elif marks >= 80:
    grade = "A"
else:
    grade = "F"
```

"The first year, a girl came to my office. She had 85 marks, the best in the class. The program had given her a **C**." He put down the marker. "She was crying. I told her the computer doesn't make mistakes."

The class was silent.

"I was wrong. The computer did exactly what I said. Look." He pointed. "85. Is it 50 or more? **Yes.** So: C. Done. Python never even looked at the other lines. My first question caught **everybody** over 50, the A students and the B students too."

He turned the order upside down on the board: 80 first, then 65, then 50.

"She got her A. I learned the most important lesson of my career: the computer will follow your logic **perfectly**, even when your logic is stupid. Especially when your logic is stupid."

> **Big question for you:** Sir Rahim's mistake wasn't in Python. It was in the **order** of his questions. In life too, the order of questions matters: a doctor asks "Can you breathe?" before "Where does it hurt?". What questions should come **first** in your own decisions: about your studies, your money, your time?

---

## Today's goals

1. Write `if`/`elif`/`else` chains for three or more roads.
2. Explain why the **order** of conditions in an `elif` chain matters, and choose the right order.
3. Use `and`, `or` and `not`, and read their **truth tables**.
4. Check that a value is in a **range**.
5. Write a **nested** `if` (an `if` inside an `if`).
6. Compare text without worrying about capitals or spaces, using `.lower()` and `.strip()`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `elif marks >= 65:` and `if 0 <= marks <= 100:`

---

## Part 1: `elif`: more than two roads

`elif` **[N1]** is short for **"else if"**: "otherwise, if this...". It lets you add as many roads as you need.

### Three roads at the tea stall

```python
bill = 410
paid = int(input("Amount paid (Rs): "))

if paid < bill:
    print(f"Not enough! Rs {bill - paid} more, please.")
elif paid == bill:
    print("Exactly right. Shukriya!")
else:
    print(f"Change: Rs {paid - bill}")
```

Test with 300, 410 and 1000. Each gives a different road.

### How Python reads an `if`/`elif`/`else` chain

1. Check the `if` condition. **True?** Run its block, then **skip the rest of the chain**.
2. If not, check the first `elif`. **True?** Run its block, skip the rest.
3. ... and so on, down the chain.
4. If **none** was true, run the `else` block (if there is one).

**Only one block runs**: the **first** one whose condition is true. Python stops looking after that.

The `else` at the end is still optional. And you can have as many `elif`s as you like.

### Order matters: Sir Rahim's grades, fixed

Our practice grade scale: **A** for 80 or more, **B** for 65 or more, **C** for 50 or more, otherwise **F**.

```python
marks = int(input("Marks (0-100): "))

if marks >= 80:
    grade = "A"
elif marks >= 65:
    grade = "B"
elif marks >= 50:
    grade = "C"
else:
    grade = "F"

print(f"Grade: {grade}")
```

Trace it with **85**: `85 >= 80`? Yes → A. Stop. ✓
Trace it with **70**: `70 >= 80`? No. `70 >= 65`? Yes → B. Stop. ✓

Notice: the `elif marks >= 65` line doesn't need to say "and less than 80". By the time Python gets there, it **already knows** the marks are less than 80, because otherwise the first road would have been taken.

**The rule:** when the conditions **overlap** (every 85 is also ≥ 65 and ≥ 50), put the **strictest** (the hardest to reach) condition **first**.

### Test the edges

For a grade program, the important tests are the **boundaries**, where the grade changes:

| Marks | Expected |
|---|---|
| 100 | A |
| 80 | A |
| 79 | B |
| 65 | B |
| 64 | C |
| 50 | C |
| 49 | F |
| 0 | F |

Most grade bugs are at exactly 80, 65 or 50: a `>` where there should be `>=`. Test them all.

> 💭 **Pause and think:** One mark, 49 or 50, decides between F and C. Is that fair? A program **must** draw the line somewhere. Where else in life is there a sharp line, a single number that changes everything? Is a sharp line better or worse than a person deciding?

---

## Part 2: Logical operators: `and`, `or`, `not`

Sometimes one question isn't enough. "Is the customer **an adult AND a member**?" "Is it **Friday OR Sunday**?" Python has three **logical operators** **[N2]**:

| Operator | True when... | Example | Result |
|---|---|---|---|
| `and` | **both** sides are true | `5 > 3 and 2 > 4` | `False` |
| `or` | **at least one** side is true | `5 > 3 or 2 > 4` | `True` |
| `not` | turns true into false, and false into true | `not True` | `False` |

### Truth tables

A **truth table** **[N3]** shows every possible case. Copy these into your notebook:

| A | B | A `and` B | A `or` B |
|---|---|---|---|
| True | True | **True** | **True** |
| True | False | False | **True** |
| False | True | False | **True** |
| False | False | False | False |

| A | `not` A |
|---|---|
| True | False |
| False | True |

An easy way to remember: `and` is **strict** (it needs everything); `or` is **easy-going** (it needs anything).

### Examples

```python
age = int(input("Age: "))
has_card = input("Do you have a CNIC? (y/n) ")

if age >= 18 and has_card == "y":
    print("You can open a bank account.")
else:
    print("Sorry, not yet.")
```

```python
day = input("Day: ")
if day == "Friday" or day == "Sunday":
    print("The shop opens late today.")
```

Careful! A very common mistake is `if day == "Friday" or "Sunday":`. It looks like English, but Python reads it as `(day == "Friday") or ("Sunday")`, and a non-empty string counts as **true**, so the condition is **always** true. Always write the full comparison on **both** sides: `day == "Friday" or day == "Sunday"`.

### `not`

```python
raining = False
if not raining:
    print("Take the flock to the high pasture.")
```

`not raining` is `True` when `raining` is `False`. Read it as English: "if not raining".

---

## Part 3: Checking a range

Marks must be from 0 to 100. Anything else is a typing mistake. With `and`:

```python
if marks >= 0 and marks <= 100:
    print("Valid marks.")
else:
    print("Marks must be from 0 to 100!")
```

Python also lets you write it like in maths, which is shorter and clearer:

```python
if 0 <= marks <= 100:
    print("Valid marks.")
```

This is called a **chained comparison** **[N4]**. `0 <= marks <= 100` means "marks is between 0 and 100, including both".

The opposite, "**outside** the range", uses `or`:

```python
if marks < 0 or marks > 100:
    print("Impossible marks!")
```

(Think about it: a number can't be below 0 **and** above 100 at the same time, so this must be `or`.)

---

## Part 4: Nested `if`

You can put an `if` **inside** another `if`'s block. This is called **nesting** **[N5]**. The inner `if` is indented **one more step** (8 spaces):

```python
marks = int(input("Marks (0-100): "))

if 0 <= marks <= 100:
    if marks >= 50:
        print("Pass")
    else:
        print("Fail")
else:
    print("Invalid marks!")
```

The outer `if` checks the marks are **valid**. Only then does the inner `if` decide pass or fail. This is a very common pattern: **first check the input is sensible, then do the real work.**

Don't nest too deep. Three levels is usually the limit before code becomes hard to read. Often, `elif` or `and` can do the same job with less indentation.

---

## Part 5: Comparing text fairly: `.lower()` and `.strip()`

A quiz asks: "What is the capital of Pakistan?" The user types `islamabad`, or `ISLAMABAD`, or ` Islamabad ` (with spaces). All are right, but `answer == "Islamabad"` would say **False** for all three!

Python strings have **methods** **[N6]**: built-in actions you call with a dot after the string:

| Method | Does | Example | Result |
|---|---|---|---|
| `.lower()` | makes all letters small | `"ISLAMABAD".lower()` | `"islamabad"` |
| `.upper()` | makes all letters capital | `"buner".upper()` | `"BUNER"` |
| `.strip()` | removes spaces at the start and end | `"  yes ".strip()` | `"yes"` |

You can use them together:

```python
answer = input("What is the capital of Pakistan? ")
if answer.strip().lower() == "islamabad":
    print("Correct!")
else:
    print("Not quite. It's Islamabad.")
```

Read `answer.strip().lower()` left to right: take the answer, strip the spaces, then make it small. Then compare with `"islamabad"`, written in small letters.

(You'll learn many more string methods in Week 10.)

---

## Summary (read twice)

- `if` / `elif` / `else`: Python checks from the top, runs the **first** true block, and skips the rest.
- **Order matters** when conditions overlap: put the **strictest** first (80 before 65 before 50).
- **Test the boundaries**: 80 and 79, 65 and 64, 50 and 49.
- `and`: both true. `or`: at least one true. `not`: flips true/false. Learn the truth tables.
- Write full comparisons on both sides: `day == "Friday" or day == "Sunday"`.
- Ranges: `0 <= marks <= 100`. Outside: `marks < 0 or marks > 100`.
- **Nested** `if`: an `if` inside a block (one more indent). First check the input, then do the work.
- `.strip().lower()` to compare text fairly.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Ran the three-road tea stall with 300, 410 and 1000.
- [ ] Wrote the grade program and tested all 8 boundary marks.
- [ ] Ran Sir Rahim's wrong order with 85 and saw the C.
- [ ] Copied the truth tables; tried `and`, `or`, `not` in the Shell.
- [ ] Saw the `day == "Friday" or "Sunday"` bug for myself.
- [ ] Wrote a range check two ways.
- [ ] Wrote a nested `if` (valid marks → pass/fail).
- [ ] Made a quiz question that accepts any capitals and spaces.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Draw the number line.** For any `elif` chain with numbers, draw a line from 0 to 100 and mark where each condition starts. You'll see at once if two roads overlap, or if there's a gap where no road goes. Many grade and price bugs are found this way in 30 seconds.

## Study tip

**Learn the truth tables by heart.** They're small (4 rows), and you'll use them in programming every day, in the midterm, and in Discrete Structures next semester. Write them on a card and test yourself until you can write them from memory in 30 seconds.

---

## Revision questions

1. In an `if`/`elif`/`else` chain, how many blocks can run? Which one?
2. Why did Sir Rahim's program give 85 marks a C? How do you fix it?
3. Complete: `True and False` = ___, `True or False` = ___, `not False` = ___, `False or False` = ___
4. What's wrong with `if fruit == "apple" or "mango":`? Fix it.
5. Write a condition that is true when `age` is from 13 to 19 (a teenager), in two ways.
6. What does `" Hello ".strip().lower()` give?
7. Which marks should you test for the grade program? Why those?

## Homework

1. Write `time-of-day.py`: ask the hour (0 to 23). Print `Good morning` (5 to 11), `Good afternoon` (12 to 16), `Good evening` (17 to 20), or `Good night` (all other hours). Test all the boundaries.
2. Write `leap.py`: a year is a **leap year** if it's divisible by 4 **and not** by 100, **or** if it's divisible by 400. Ask a year and say if it's a leap year. Tests: 2024 → yes, 1900 → no, 2000 → yes, 2025 → no.

---

## Connections: how today links to everything else

- **Yesterday:** `if` and `else`; today, the roads in between.
- **Week 3:** test data and boundaries; the trace table for an `elif` chain.
- **ICT (Week 10, coming):** you'll write the same A/B/C/F grades with Excel's nested `IF`, and meet the same "order matters" rule.
- **Tomorrow (Lab 4):** a full grade calculator, and a quiz game with a score.
- **Week 5:** loops that keep asking **until** the input is valid.
- **Discrete Structures (Semester 2):** truth tables, `and`, `or`, `not`: the start of **propositional logic**.

## End of Programming, Chapter 17

At the end of the lesson, Zarak asked, "Sir, what happened to the girl? The one who got the C?"

Sir Rahim smiled. "She's a lecturer now. At a university in Lahore. She teaches programming." He picked up his bag. "She told me once that she tells my story to her students every year, in their first month. The teacher who said the computer doesn't make mistakes."

"Doesn't that embarrass you?"

"Why? It's true. And it's the most useful thing I ever taught anyone." He stopped at the door. "If you write programs for long enough, Zarak, you will hurt someone with a bug. Not because you're bad. Because you're human, and the computer isn't. When it happens, don't hide it. Fix it, say sorry, and tell the story so the next person doesn't do it."

Zarak wrote it in his notebook, under *Errors are letters* and *Read the sky*:

*Fix it. Say sorry. Tell the story.*

---

## A word for you before you sleep

Today you learned to build programs that choose between many roads, and to ask questions with "and", "or" and "not". You also learned something harder: that a program can be perfectly obedient and still perfectly wrong, because of the **order** of its questions. Careful thinking isn't just for programmers. But programmers learn it faster, because the computer never lets them get away without it.

---

## Notes (hard words explained)

- **[N1] `elif`:** short for "else if". An extra condition in an `if` chain, checked only if all the conditions above it were `False`.
- **[N2] Logical operator:** an operator that combines conditions: `and` (both must be true), `or` (at least one true), `not` (the opposite).
- **[N3] Truth table:** a table that shows the result of a logical operator for every possible combination of `True` and `False`.
- **[N4] Chained comparison:** comparing a value with two limits at once, like `0 <= marks <= 100`.
- **[N5] Nesting:** putting one statement inside another, like an `if` inside another `if`'s block.
- **[N6] Method:** an action that belongs to a value, called with a dot: `name.lower()`. You'll learn many string methods in Week 10.
