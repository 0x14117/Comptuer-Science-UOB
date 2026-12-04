# Programming Week 7, Day 3: Lab 7: A Toolbox of Useful Functions

**Type:** Lab (guided programs)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-07` folder, your Week 6 programs (`pens.py`, `practice-game.py`), notebook, a USB stick

---

## Hello, programmer

Today you'll build your own **toolbox**: one file full of tested, useful functions, the ones you circled on Friday. Then you'll do something new: use that toolbox from **other** programs, with `import`, exactly like you use `import random`. You'll rebuild Baba's pens and Laila's game with it, and see how short and clear they become.

## Yesterday, today, tomorrow

- **Yesterday:** `return`, printing vs returning, early returns, `ask_number`, scope, default values.
- **Today (Lab 7):** `toolbox.py`; testing each function; `import toolbox`; three programs built from tools.
- **Tomorrow:** 25 practice exercises on functions.

## Our story: Mamu's tool bag (Programming, Chapter 33)

On Wednesday afternoon, Mamu Sher Khan was building a wall behind the house, and Zarak went to help carry stones.

Mamu's tool bag lay open on the ground. Zarak had seen it all his life, but today he looked at it differently. A trowel. A level, with its little bubble. A plumb line on a string. A hammer. A chisel. A folding ruler. A piece of chalk line, blue with powder.

"Mamu, why so many tools? Couldn't you have one big tool that does everything?"

Mamu laughed and held up the level. "This does one thing. It tells me if the stone is flat. That's all. But it does it perfectly, every time, on every wall I've built for thirty years." He put it down and picked up the plumb line. "This tells me if the wall is straight up. One job. I trust it completely. When the wall is wrong, I don't wonder if the level is broken. I know it isn't. I look at **my** work."

He pointed to an old trowel with a handle wrapped in cloth. "That one, I made myself. I cut the blade from an old one, to get into corners. When I need a tool that doesn't exist, I make it. And then I keep it, and I use it for twenty years."

Zarak thought about his three circles. `is_prime`. `draw_pen`. `ask_number`. Each one, one job. Tested once, trusted forever.

"Mamu," he said, "I'm making a tool bag too. For my programs."

Mamu put a stone in place, tapped it twice with the trowel handle, and checked it with the level. The bubble sat exactly in the middle.

"Then make each tool well," he said. "A bad tool is worse than no tool. It lies to you."

> **Big question for you:** Mamu says a bad tool is worse than no tool, because "it lies to you". If you trust something that is wrong, a broken scale in a shop, a wrong map, a false rumour, you make mistakes without knowing. How do you decide what to trust? How do you **test** something before you trust it?

---

## Today's goals

1. Build `toolbox.py`: six functions, each with one job and a description.
2. **Test** every function in the Shell with a test table, before trusting it.
3. Use your toolbox from another file with **`import toolbox`** and **`from toolbox import ...`**.
4. Rebuild Baba's pens and Laila's game from small functions.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `from toolbox import draw_pen, ask_number` and `return answer == "y"`

---

## Part 1: Build the toolbox (35 minutes)

Save as `Programming\Week-07\toolbox.py`. (The name matters: small letters, **no spaces, no dashes**, so Python can import it later.)

This file has **only functions**, no main program. It's a bag of tools, not a job.

```python
# toolbox.py: Zarak's useful functions
# Written by Zarak, Week 7


# ----- Numbers -----

def is_prime(n):
    """Return True if n is a prime number."""
    if n < 2:
        return False
    for d in range(2, n):
        if d * d > n:
            break
        if n % d == 0:
            return False
    return True


def sum_of_divisors(n):
    """Return the sum of the divisors of n, not counting n itself."""
    total = 0
    for d in range(1, n):
        if n % d == 0:
            total += d
    return total


def is_perfect(n):
    """Return True if n is a perfect number."""
    return n > 1 and sum_of_divisors(n) == n


# ----- Drawing -----

def draw_pen(pen_number, count):
    """Draw one pen: its number, then one o for each animal."""
    print(f"Pen {pen_number}: ", end="")
    print("o" * count)


# ----- Asking -----

def ask_number(prompt, low, high):
    """Ask until the user types a whole number from low to high. Return it."""
    number = int(input(prompt))
    while number < low or number > high:
        print(f"Please type a number from {low} to {high}.")
        number = int(input(prompt))
    return number


def ask_yes_no(question):
    """Ask until the user types y or n. Return True for y, False for n."""
    answer = input(question + " (y/n) ").strip().lower()
    while answer != "y" and answer != "n":
        print("Please type y or n.")
        answer = input(question + " (y/n) ").strip().lower()
    return answer == "y"
```

### New thing: the description line

The line in triple quotes, just under each `def`, is a **docstring** **[N1]**: a short description of what the function does and what it returns. It isn't a comment (`#`), but Python ignores it when running, just the same. It's for **people**.

Try this: press F5, then in the Shell type `help(ask_number)`. Python shows your description! Every good tool has a label.

### Look closely

- `is_perfect` uses `sum_of_divisors`: a tool made from a tool.
- `is_perfect` returns `n > 1 and sum_of_divisors(n) == n`: that whole expression is `True` or `False`, so we return it directly. (`n > 1` stops 1 from counting as perfect: 1 has no divisors below itself, so its sum is 0, not 1. But it's safer to say so clearly.)
- `ask_yes_no` returns `answer == "y"`: `True` if they typed y, `False` if n. The loop made sure it's one of those two.
- `draw_pen` is shorter than yesterday: `"o" * count` instead of an inner loop. Same job, simpler inside. Nobody who **uses** `draw_pen` has to know you changed it. That's the beauty of a tool.

---

## Part 2: Test every tool (20 minutes)

A tool you haven't tested is a tool that might lie to you. Press **F5** (nothing happens, which is correct: no main program). Then, in the **Shell**, call each function and fill in this table in your notebook:

| Call | Expected | Got | ✓/✘ |
|---|---|---|---|
| `is_prime(2)` | True | | |
| `is_prime(1)` | False | | |
| `is_prime(9)` | False | | |
| `is_prime(97)` | True | | |
| `sum_of_divisors(12)` | 16 (1+2+3+4+6) | | |
| `sum_of_divisors(28)` | 28 | | |
| `is_perfect(28)` | True | | |
| `is_perfect(12)` | False | | |
| `draw_pen(3, 5)` | `Pen 3: ooooo` | | |
| `ask_number("N: ", 1, 10)`, type 0, then 11, then 7 | asks twice more, returns 7 | | |
| `ask_yes_no("OK?")`, type `maybe`, then `Y` | asks again, returns True | | |
| `ask_yes_no("OK?")`, type `n` | False | | |

Look at the edges: 1 and 2 for primes, 0 and 11 for a range of 1 to 10, a capital `Y`. That's where bugs hide.

If any line is ✘, fix the function **now**, press F5 again, and re-test. Don't build with a broken tool.

> 💭 **Pause and think:** You tested `is_prime` once, today, carefully. Next month you'll use it in a program, and you won't need to think about whether it works. Testing is a kind of **gift** to your future self. What other things do you do now to make life easier for yourself later?

---

## Part 3: Use the toolbox with `import` (20 minutes)

Now the magic. Create a **new** file in the **same folder**, `Programming\Week-07\numbers.py`:

```python
# numbers.py: primes and perfect numbers, using my toolbox
# Written by Zarak, Week 7

import toolbox

limit = toolbox.ask_number("Up to which number (2-10000)? ", 2, 10000)

print(f"Primes up to {limit}:")
count = 0
for n in range(2, limit + 1):
    if toolbox.is_prime(n):
        print(n, end=" ")
        count += 1
print()
print(f"That's {count} primes.")

print(f"Perfect numbers up to {limit}:")
for n in range(2, limit + 1):
    if toolbox.is_perfect(n):
        print(n, end=" ")
print()
```

Run it with 100:

```
Primes up to 100:
2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97
That's 25 primes.
Perfect numbers up to 100:
6 28
```

`import toolbox` told Python: "open `toolbox.py` and make all its functions available". You call them with the file name, a dot, and the function name: `toolbox.is_prime(n)`. Exactly like `random.randint`. **Your file is now a module** **[N2]**, just like `random`.

Two rules:

1. `toolbox.py` must be in the **same folder** as the program that imports it.
2. You write `import toolbox`, **without** `.py`.

Compare this with last week's Exercises 24 and 25: two nested loops with flags and `break`s. Now the main program has no nested loops at all. The hard parts are inside tested tools.

### Another way: `from ... import ...`

If you only need a few tools and don't want to type `toolbox.` every time:

```python
from toolbox import is_prime, ask_number

if is_prime(ask_number("A number: ", 1, 1000)):
    print("Prime!")
```

Now you use the names directly. Both ways are fine. `import toolbox` makes it clear where each tool came from; `from toolbox import ...` is shorter.

---

## Part 4: Baba's pens, version 3 (15 minutes)

Save as `Programming\Week-07\pens-v3.py`:

```python
# pens-v3.py: Baba's pens, using my toolbox
# Written by Zarak, Week 7

from toolbox import draw_pen, ask_number, ask_yes_no


def draw_all_pens(animals, pen_size):
    """Draw every pen for this many animals."""
    full_pens = animals // pen_size
    left_over = animals % pen_size
    for pen in range(1, full_pens + 1):
        draw_pen(pen, pen_size)
    if left_over > 0:
        draw_pen(full_pens + 1, left_over)


# ----- Main program -----
while True:
    animals = ask_number("How many animals? ", 1, 500)
    pen_size = ask_number("How many in each pen? ", 1, 50)
    draw_all_pens(animals, pen_size)
    if not ask_yes_no("Another flock?"):
        break
print("Goodbye, Baba!")
```

Test: 45 and 6, then `maybe`, then `y`, then 42 and 6, then `n`.

Read the main program out loud. "Ask the number of animals. Ask the pen size. Draw all the pens. If he doesn't want another flock, stop." **The code says what it does.** No comment needed.

Notice: this program has its **own** function (`draw_all_pens`) **and** uses tools from the toolbox. That's normal. Not every function belongs in the toolbox: only the ones you'll use in **many** programs.

---

## Part 5: Laila's game, version 2 (25 minutes)

Save as `Programming\Week-07\practice-game-v2.py`:

```python
# practice-game-v2.py: Laila's times-table game, built from functions
# Written by Zarak, Week 7

import random
from toolbox import ask_number, ask_yes_no

QUESTIONS = 10


def ask_question(table):
    """Ask one random question from this table. Return True if correct."""
    n = random.randint(1, 10)
    answer = int(input(f"{table} x {n} = "))
    if answer == table * n:
        print("  Correct!")
        return True
    print(f"  Not quite: {table} x {n} = {table * n}")
    return False


def play_round(table):
    """Ask QUESTIONS questions. Return the score."""
    score = 0
    for q in range(QUESTIONS):
        if ask_question(table):
            score += 1
    return score


# ----- Main program -----
print("Laila's times-table practice")
while True:
    table = ask_number("Which table (2-12)? ", 2, 12)
    score = play_round(table)
    print(f"You got {score} out of {QUESTIONS}.")
    if score == QUESTIONS:
        print("Perfect! Shabash, Laila!")
    if not ask_yes_no("Play again?"):
        break
print("Khuda hafiz!")
```

Look at how the pieces fit:

- `ask_question` asks **one** question and returns `True` or `False`.
- `play_round` calls `ask_question` 10 times and **returns** the score.
- The main program calls `play_round`, prints the score, and asks to play again.

Each function is short enough to understand in ten seconds. Use the debugger (**Ctrl + F5**, then **F7** into `play_round`, then **F7** into `ask_question`) and watch the windows open inside each other, and close again as each function returns.

(We took out the `q` to stop early, to keep it simple. One of the challenges puts it back.)

---

## Part 6: Back up (5 minutes)

Save all files. Copy `Week-07` to your USB. **Keep `toolbox.py` safe**: you'll add to it for the rest of the course.

---

## Extension challenges

1. **More tools.** Add to `toolbox.py`, with a docstring and a test table for each:
   - `count_vowels(text)` → the number of vowels.
   - `reverse(text)` → the text backwards.
   - `factorial(n)` → n!
2. **Next prime.** Add `next_prime(n)`, which returns the first prime **bigger** than `n`. Use `is_prime` inside it. (`next_prime(13)` → 17; `next_prime(1)` → 2.)
3. **Quit early.** Change `ask_question` so that if Laila types `q`, it returns the text `"quit"` instead of `True`/`False`, and `play_round` stops (with `break`) and returns the score so far.
4. **Draw a box tool.** Add `draw_box(width, height, char)` to the toolbox. Use it in a new program that draws a box round Baba's name.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 2 | `toolbox.py`: all six functions, each with a docstring; only functions, no main program |
| 2 | Test table filled in, with every edge case; all ✓ (or fixed until ✓) |
| 2 | `numbers.py` works with `import toolbox` (25 primes; 6 and 28 for 100) |
| 2 | `pens-v3.py`: correct pens; `ask_yes_no` handles `maybe`; stops on `n` |
| 1 | `practice-game-v2.py`: `ask_question` returns True/False; `play_round` returns the score |
| 1 | Layout: comments, imports, constants, functions, main program; backed up |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] `toolbox.py` written: six functions, each with a docstring.
- [ ] `help(ask_number)` showed my description.
- [ ] Test table: every call checked; any bug fixed.
- [ ] `numbers.py` uses `import toolbox`.
- [ ] `pens-v3.py` uses `from toolbox import ...` and its own `draw_all_pens`.
- [ ] `practice-game-v2.py`: stepped into the functions with F7.
- [ ] Backed up, especially `toolbox.py`.
- [ ] (Extra) At least one challenge.

## Skill tip

**Build bottom-up, test bottom-up.** Write the smallest tools first (`is_prime`, `sum_of_divisors`), test them, and only then build the bigger ones that use them (`is_perfect`, then `numbers.py`). If something goes wrong in a big program built from tested tools, you know where to look: in the new code, not in the tools.

## Study tip

**Read other people's functions.** Ask Imran (or a classmate) to swap toolboxes with you. Read each of their functions, and before running it, say what you think it returns for two inputs. Then test. Reading code you didn't write is a skill every programmer needs, and it shows you new ways to solve the same problem.

---

## Connections: how today links to everything else

- **Days 1 and 2:** `def`, parameters, `return`, scope, now all used together.
- **Week 5:** validation loops, now hidden inside `ask_number` and `ask_yes_no`.
- **Week 6:** the primes, perfect numbers, pens and practice game, all rebuilt from tools.
- **Week 6 Day 1:** `import random`; today you wrote a module of your **own**.
- **Week 9:** lists: Laila's questions **about sheep**, finally, stored in a list.
- **Week 14:** testing tools automatically with `assert`, instead of by hand in the Shell.
- **Week 16:** the Flock Manager will be built from tools like these.

## End of Programming, Chapter 33

By sunset, Mamu's wall was finished: thirty stones long, chest high, and straight as a ruler. He checked it one last time with the plumb line, then the level. The bubble sat in the middle.

He packed his tools one by one into the bag, each into its own place.

"Show me your tool bag, then," he said.

Zarak opened the laptop on the new wall and showed him `toolbox.py`. Six functions. Each one with its label in triple quotes. And the test table in his notebook, every line ticked.

Mamu couldn't read the code. But he read the notebook page slowly, running his thick finger down the ticks.

"You tested each one."

"Every one, Mamu. With the hard cases too. Zero. One. A capital Y."

Mamu nodded, and for a moment he looked at Zarak the way he looked at a good stone, one that would sit well in a wall for a hundred years.

"Then they won't lie to you," he said.

---

## A word for you

Today you built something that will stay with you: a toolbox. Every function in it is tested, labelled, and ready to use in any program you write from now on. And you learned to **import** your own code, the same way you import Python's. The line between "Python's tools" and "your tools" has disappeared. Keep adding to your toolbox all through this course. By Week 16, it will be full of tools you made and trust, and the Flock Manager will be built from them.

---

## Notes (hard words explained)

- **[N1] Docstring:** a description in triple quotes (`"""..."""`) on the first line inside a function. It says what the function does. `help(name)` shows it.
- **[N2] Module:** a Python file whose functions other programs can use with `import`. `random` is a module; now `toolbox` is one too.
- **Bottom-up:** building the smallest parts first, testing them, then building bigger parts from them.
