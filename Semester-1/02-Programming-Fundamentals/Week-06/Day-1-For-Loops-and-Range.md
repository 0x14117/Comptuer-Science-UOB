# Programming Week 6, Day 1: `for` Loops, `range` and Random Numbers

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-06` folder, notebook, a pen

---

## Welcome to Week 6, my friend

Last week, every loop needed three parts that you had to write yourself: start, condition, update. Forget one, and the loop ran forever. Today you'll meet the **`for` loop**, which does all three for you in a single line. You'll use it to count, to walk through text letter by letter, and, with Python's **random** numbers, to finally keep a promise to Laila.

## Yesterday, today, tomorrow

- **Last week:** `while` loops, counters, totals, sentinels, validation.
- **Today:** **`for`** with **`range`** (start, stop, step); looping over a **string**; the **`in`** operator; choosing between `for` and `while`; **random numbers** with `import random`.
- **Tomorrow:** loops **inside** loops (patterns and tables); **`break`** and **`continue`**; and **debugging** step by step in Thonny.

## Our story: Laila's note (Programming, Chapter 26)

The note was still on the laptop, a bit curled at the edges, the tape gone yellow:

*ZARAK PROMISED. RANDOM QUESTIONS. ABOUT SHEEP.*

Zarak had looked at it every day for two weeks. He knew how to ask questions, keep a score, loop "play again". But **random**? How could a computer, which does exactly what it's told, ever do something it **wasn't** told? Every program he'd written did the same thing every time.

On Monday, he asked Sir Rahim.

Sir Rahim smiled the way he did when a student asked a good question. "A computer can't be truly random, Zarak. It's too obedient. But some clever people wrote a recipe: a calculation so mixed-up that its results **look** random, and nobody can guess the next one. Python has it ready for you." He wrote on the board:

```python
import random
print(random.randint(1, 6))
```

"A dice," he said. "Run it ten times."

Zarak ran it. `4`. Again: `1`. Again: `6`. `6`. `2`. `5`...

He couldn't predict a single one.

That evening, he took Laila's note off the laptop, very carefully, and stuck it inside the cover of his Programming notebook. Not because the promise was kept. Because now he knew it **could** be.

> **Big question for you:** The computer can't be truly random; it only follows a recipe so complicated that nobody can guess it. Is anything in life truly random? The weather? Which sheep walks through the gate first? Or is "random" just a word for "too complicated for us to predict"?

---

## Today's goals

1. Write `for` loops with `range(stop)`, `range(start, stop)` and `range(start, stop, step)`.
2. Remember that `range` **stops before** the stop number.
3. Loop over the **letters** of a string, and use `in` to check a letter.
4. Choose between `for` (you know how many times) and `while` (you don't).
5. Use `import random` and `random.randint()` to make random numbers.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `for i in range(1, 11):` and `import random`

---

## Part 1: The `for` loop

Remember last week's counting loop?

```python
i = 1
while i <= 5:
    print(i)
    i += 1
```

Here's the same thing with `for`:

```python
for i in range(1, 6):
    print(i)
```

Output (both): `1`, `2`, `3`, `4`, `5`.

**Two lines instead of four**, and you **can't** forget the update: `for` does it for you. No infinite loops by accident.

Read it like English: "**for** each `i` **in** the range from 1 to 6, print `i`."

### How it works

`range(1, 6)` makes a sequence of numbers: 1, 2, 3, 4, 5. The `for` loop takes them **one at a time**: the first time round, `i` is 1; the second time, `i` is 2; and so on. When the numbers run out, the loop ends.

The variable after `for` (here `i`) is called the **loop variable** **[N1]**. You can call it anything: `i`, `n`, `day`, `sheep`. Programmers often use `i` for a simple counter.

---

## Part 2: `range` in detail

`range` **[N2]** has three forms:

| Form | Numbers | Example | Gives |
|---|---|---|---|
| `range(stop)` | from 0, up to **before** `stop` | `range(5)` | 0, 1, 2, 3, 4 |
| `range(start, stop)` | from `start`, up to **before** `stop` | `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(start, stop, step)` | from `start`, jumping by `step` | `range(0, 21, 5)` | 0, 5, 10, 15, 20 |

### The most important rule

**`range` stops BEFORE the stop number.** `range(1, 10)` gives 1 to **9**, not 10. To include 10, write `range(1, 11)`.

Why? One good reason: `range(5)` gives **exactly 5** numbers (0 to 4). So `for i in range(5):` runs exactly 5 times. Easy to remember: **`range(n)` runs n times**.

### Counting down

Use a **negative** step:

```python
for n in range(10, 0, -1):
    print(n, end=" ")
print("Lift off!")
```

Output: `10 9 8 7 6 5 4 3 2 1 Lift off!`

(The stop is 0, so it stops **before** 0, at 1.)

### Try these in the Shell

To **see** a range, wrap it in `list()`: `list(range(1, 6))` shows `[1, 2, 3, 4, 5]`. (Lists properly in Week 9.) Predict, then check:

| Range | Your prediction | Real answer |
|---|---|---|
| `list(range(4))` | | |
| `list(range(3, 8))` | | |
| `list(range(2, 11, 2))` | | |
| `list(range(10, 0, -3))` | | |
| `list(range(5, 5))` | | |

(The last one is **empty**: `[]`. Start equals stop, so there are no numbers. A `for` over it runs **zero** times.)

---

## Part 3: Old friends, shorter

Save as `Programming\Week-06\day1-for.py` and try each one.

### The 7 times table

```python
for n in range(1, 11):
    print(f"7 x {n} = {7 * n}")
```

Week 1: 10 lines. Week 5: 4 lines. Today: **2**.

### Add 1 to 100

```python
total = 0
for n in range(1, 101):
    total += n
print(total)
```

`5050`. The accumulator pattern is the same; only the loop changed.

### Ask a fixed number of times

```python
total = 0
for day in range(1, 8):
    sales = int(input(f"Sales on day {day}: "))
    total += sales
print(f"Week total: Rs {total:,}")
```

When you **know** how many inputs (7 days), `for` is perfect. Notice how the loop variable `day` is used inside the prompt: `Sales on day 1:`, `Sales on day 2:`...

> 💭 **Pause and think:** A `while` loop is like walking until you reach the village. A `for` loop is like walking exactly 100 steps. Both are walking. When do you know in advance how many "steps" a job takes? When can you only say "until it's done"?

---

## Part 4: Looping over a string

A `for` loop can also go through the **characters** of a string, one by one:

```python
for letter in "Buner":
    print(letter)
```

Output: `B`, `u`, `n`, `e`, `r` (each on its own line).

No `range` needed: the string itself is the sequence. Each time round, `letter` is the next character.

### The `in` operator

`in` **[N3]** also works on its own, to ask "is this inside that?":

```python
"a" in "Zarak"        # True
"z" in "Zarak"        # False (capital Z is different!)
"rak" in "Zarak"      # True
```

Together with `for`, it makes counting vowels easy:

```python
word = input("A word: ").lower()
vowels = 0
for letter in word:
    if letter in "aeiou":
        vowels += 1
print(f"Vowels: {vowels}")
```

With `programming`: `Vowels: 3` (o, a, i).

`if letter in "aeiou":` is much shorter than `if letter == "a" or letter == "e" or ...`!

### `len()`: how long is a string?

```python
len("Buner")      # 5
```

`len` **[N4]** gives the number of characters (including spaces). You'll use it a lot in Weeks 9 and 10.

---

## Part 5: `for` or `while`?

| Use `for` when... | Use `while` when... |
|---|---|
| you know **how many times** (10 times, 7 days, 45 sheep) | you **don't know** how many times |
| you go through **each item** of something (each letter of a word) | you repeat **until** something happens (until 0, until valid, until correct) |
| Example: times tables, totals of 1 to 100, each letter | Example: sentinel loops, validation, guessing games, digits of a number |

**Rule of thumb:** if you can write the number of repeats before the loop starts, use `for`. Otherwise, `while`.

---

## Part 6: Random numbers

Python comes with many ready-made tools, grouped into **modules** **[N5]**. To use a module, you **import** it at the top of your program:

```python
import random
```

Now you can use its functions, with the module name and a dot in front:

| Function | What it gives | Example |
|---|---|---|
| `random.randint(a, b)` | a random whole number from `a` to `b`, **including both** | `random.randint(1, 6)` → like a dice |
| `random.random()` | a random decimal from 0.0 up to (not including) 1.0 | `0.7283...` |

(Careful: `randint` **includes** the top number, unlike `range`. Two different tools, two different rules. Write it in your notebook.)

### A dice

```python
import random

for roll in range(5):
    print(random.randint(1, 6), end=" ")
```

Run it three times. Different every time.

### The guessing game, with a random secret

Last week's guessing game always used 37. Now:

```python
import random

secret = random.randint(1, 100)
guesses = 0
guess = 0
while guess != secret:
    guess = int(input("Guess (1-100): "))
    guesses += 1
    if guess > secret:
        print("Too high")
    elif guess < secret:
        print("Too low")
print(f"Correct! It was {secret}. You took {guesses} guesses.")
```

(Here we started `guess` at 0, a value that can never be the secret, instead of a priming read. Both ways work.)

Notice: this is a **`while`** loop, because we don't know how many guesses it will take. Not every loop becomes a `for`!

**A clever strategy:** always guess the **middle** of what's left (50, then 25 or 75, then...). You'll never need more than 7 guesses for 1 to 100. You'll learn why in Week 11 (it's called **binary search**).

### Random maths questions for Laila

```python
import random

score = 0
for question in range(1, 6):
    a = random.randint(2, 9)
    b = random.randint(2, 9)
    answer = int(input(f"Question {question}: {a} x {b} = "))
    if answer == a * b:
        print("Correct!")
        score += 1
    else:
        print(f"Not quite. {a} x {b} = {a * b}")
print(f"Score: {score} / 5")
```

Five questions, different **every** time she plays. It's not sheep questions yet (that needs lists, Week 9), but it's random. Half the promise kept.

---

## Summary (read twice)

- `for i in range(...):` repeats once for each number. No update needed; no accidental infinite loops.
- `range(5)` → 0 to 4. `range(1, 6)` → 1 to 5. `range(0, 21, 5)` → 0, 5, 10, 15, 20. `range(10, 0, -1)` → 10 down to 1.
- **`range` stops before the stop number.** `range(n)` runs n times.
- `for letter in "Buner":` goes through each character.
- `in` asks "is this inside that?": `"a" in "Zarak"`. `len("Buner")` is 5.
- `for` when you know how many times or go through each item; `while` when you repeat **until**.
- `import random`, then `random.randint(a, b)` gives a whole number from a to b, **including b**.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Rewrote the counting loop with `for` and compared with `while`.
- [ ] Predicted the 5 ranges in the table, then checked with `list()`.
- [ ] Counted down with a negative step.
- [ ] Wrote the 7 times table in 2 lines and 1 to 100 with `for`.
- [ ] Looped over a string; counted vowels with `in`.
- [ ] Can say when to use `for` and when `while`.
- [ ] Rolled a dice; played the random guessing game; made Laila's random maths quiz.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Check the last number of a range.** Every time you write `range(a, b)`, ask: "Do I want `b` included?" If yes, write `b + 1`. Off-by-one errors with `range` are the most common `for` loop bug in the world. A quick `print(list(range(...)))` in the Shell settles it in a second.

## Study tip

**Rewrite old programs.** Take three of your `while` programs from last week that **count** (the times table, the sum, the evens) and rewrite them with `for`. Compare the two versions side by side. Seeing the same problem solved two ways teaches you more than two new problems.

---

## Revision questions

1. What numbers do these give? `range(6)`, `range(2, 7)`, `range(1, 10, 3)`, `range(5, 0, -1)`
2. How many times does `for i in range(10):` run? What's the first value of `i`? The last?
3. Write a `for` loop that prints 5, 10, 15, ... 50.
4. What does `for ch in "Imran": print(ch, end=".")` print?
5. What do `"r" in "Zarak"` and `"Z" in "zarak"` give?
6. When should you use `for`, and when `while`? Give an example of each.
7. What's the difference between the top number in `range(1, 6)` and in `random.randint(1, 6)`?

## Homework

1. Write `squares.py`: print the numbers 1 to 10 and their squares, like `3 squared is 9`.
2. Write `letters.py`: ask for a word and print each letter on its own line, with its position: `1: B`, `2: u`, ...
3. Write `dice-100.py`: roll a dice 100 times and count how many sixes you get. (About how many would you expect? Run it a few times.)

---

## Connections: how today links to everything else

- **Last week:** `while` loops. Today's `for` loops are shorter for counting, but `while` is still needed for "until".
- **Week 4:** `if` inside loops; `in` makes some conditions much shorter.
- **ICT Week 6:** typing a page about Buner in Word; today you went through "Buner" letter by letter.
- **Tomorrow:** loops inside loops (the full times-table grid, patterns); `break` and `continue`; the debugger.
- **Week 9:** lists: `for` loops work on lists exactly like on strings, and `random.choice()` picks a random question from a list.
- **Week 10:** strings in depth: indexes, slices and many more methods.

## End of Programming, Chapter 26

On Saturday, Zarak gave Laila the laptop with the new maths quiz.

`Question 1: 7 x 4 =`

She typed `28`. *Correct!*

`Question 2: 3 x 9 =`

`27`. *Correct!*

She played it once, then again. The questions were different. She narrowed her eyes, played a third time, and turned to Zarak.

"It's different every time."

"Every time."

"Is it the sheep questions?"

"Not yet," Zarak admitted. "For sheep questions, I need to learn how to keep a whole list of questions inside the program. That's three more weeks."

Laila considered this. Then she took a pencil and, on the back of the old note, wrote in small letters under *ZARAK PROMISED*: *Half done.*

"I'll check in three weeks," she said.

---

## A word for you before you sleep

Today you wrote loops in two lines that took ten lines in Week 1. And you made a computer, the most obedient thing in the world, surprise you. Loops and randomness together are how every game, every simulation, and every "shuffle" button works. You're not just writing programs any more. You're starting to build things people want to **play**.

---

## Notes (hard words explained)

- **[N1] Loop variable:** the variable after `for` (like `i` in `for i in range(5)`) that takes the next value each time round the loop.
- **[N2] `range`:** a Python function that makes a sequence of whole numbers, from a start, up to (but not including) a stop, jumping by a step.
- **[N3] `in`:** an operator that checks if one thing is inside another: `"a" in "Zarak"` is `True`. Also used in `for x in ...`.
- **[N4] `len()`:** a function that gives the length of something; for a string, the number of characters.
- **[N5] Module:** a file of ready-made Python tools (functions) that you can use after `import`, like `random` or `math`.
