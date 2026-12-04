# Programming Week 4, Day 1: Making Decisions with `if` and `else`

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-04` folder, notebook, a pen, your Lab 3 program `tea-stall.py`

---

## Welcome to Week 4, my friend

Until today, every program you wrote went in a **straight line**: line 1, line 2, line 3, to the end, the same every time. Today that changes. Your programs will learn to look at a situation and **choose**: do this, **or** do that. It's one small word, `if`, and it's the beginning of everything that makes software feel "clever".

## Yesterday, today, tomorrow

- **Last week:** operators, pseudocode, flowcharts with the **diamond** (decision), and a list of problems "to fix later".
- **Today:** **comparison operators** (`==`, `!=`, `<`, `>`, `<=`, `>=`); **`True`** and **`False`**; **`if`** and **`else`**; **indentation** and **blocks**. You'll fix three problems on your list.
- **Tomorrow:** many choices with **`elif`**; combining conditions with **`and`**, **`or`** and **`not`**.

## Our story: All home (Programming, Chapter 16)

It had annoyed Zarak all week. Every evening, the little program on Uncle's laptop said **"Go and find her, Baba"**, even when nobody was missing. Baba had started to make fun of it.

"Your machine is like old Sherin's donkey," Baba said, "who goes to the stream every morning, even when the stream is frozen."

On Monday, Sir Rahim wrote on the board:

```python
if missing == 0:
    print("All home!")
else:
    print("Go and find them.")
```

"Read it out loud," he said. "Like English."

Imran read: "If missing equals zero: print All home. Else: print Go and find them."

"Good. 'Else' means 'otherwise'. The computer checks the **condition**. If it's **true**, it does the first block. If it's **false**, it does the second. **Never both.** Never neither. Exactly one."

He drew Baba's diamond from last week next to it, with its two arrows, **Yes** and **No**.

"This," he said, tapping the code, "is that." He tapped the diamond.

That evening, Zarak changed four lines in the program. When 45 sheep went out and 45 came home, the screen said:

```
All home!
```

Baba read the shape of the words, which were different now: shorter. "What does it say?"

"It says 'All home', Baba."

Baba nodded slowly. "Now," he said, "your donkey has learned to look at the stream."

> **Big question for you:** A program with `if` can respond to what's actually happening. A program without it does the same thing, no matter what. Think about rules in your life: at home, in school, in the mosque, on the road. Which ones are "always do this", and which ones are "**if** this, **then** that"? Which kind is wiser?

---

## Today's goals

1. Use the 6 **comparison operators** and explain their `True`/`False` results.
2. Write an **`if`** statement with a **condition** and an indented **block**.
3. Add an **`else`** block for "otherwise".
4. Explain why **indentation** matters in Python, and fix indentation errors.
5. Fix the "to fix later" problems: "Missing: 0", negative change, and pens with leftovers.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times each: `==` `!=` `>=` `<=` `if missing == 0:` and press **Tab** and **Shift + Tab** in Thonny to see what they do.

---

## Part 1: Comparisons: questions with two answers

A **comparison operator** **[N1]** compares two values and gives back a **`bool`**: `True` or `False`. (Remember `bool` from Week 2? Here's what it's for.)

| Operator | Means | Example | Result |
|---|---|---|---|
| `==` | is equal to | `5 == 5` | `True` |
| `!=` | is **not** equal to | `5 != 5` | `False` |
| `>` | is greater than | `5 > 3` | `True` |
| `<` | is less than | `5 < 3` | `False` |
| `>=` | is greater than **or equal to** | `5 >= 5` | `True` |
| `<=` | is less than **or equal to** | `4 <= 3` | `False` |

Try them all in the Shell.

### `=` versus `==`: the most important difference today

| | Means | Example |
|---|---|---|
| `=` (one) | **store** a value (assignment) | `missing = 0` |
| `==` (two) | **ask** "are these equal?" (comparison) | `missing == 0` |

One `=` **tells**. Two `==` **asks**. Mixing them up is one of the most common bugs in the world. Say it in your head: **"single sets, double asks"**.

### Comparing text

```python
"Zarak" == "Zarak"
"Buner" == "buner"
```

Results: `True`, then `False`. Text comparisons are **exact**, including capital letters. (Tomorrow you'll learn how to ignore capitals.)

And be careful with types:

```python
10 == 10.0
"10" == 10
```

Results: `True` (the same number), then `False` (text is never equal to a number). Another reason to convert your `input`!

### A condition

Anything that gives `True` or `False` is a **condition** **[N2]**. `missing == 0` is a condition. So is `paid < bill`, or `age >= 18`, or `number % 2 == 0`.

---

## Part 2: `if`: do something only when it's true

```python
missing = int(input("How many are missing? "))

if missing == 0:
    print("All home!")
    print("Baba can rest.")

print("Good night.")
```

Run it twice: once with `0`, once with `2`.

With `0`:

```
All home!
Baba can rest.
Good night.
```

With `2`:

```
Good night.
```

### How it works

```python
if missing == 0:          ← the condition, then a colon :
    print("All home!")    ← the BLOCK: indented lines that run
    print("Baba can rest.")    only if the condition is True
print("Good night.")      ← not indented: always runs
```

The rules:

1. `if`, then a **condition**, then a **colon** `:`.
2. The lines that belong to the `if` are **indented**: pushed to the right by **4 spaces**. These lines are called a **block** **[N3]**.
3. If the condition is `True`, the block runs. If it's `False`, Python **skips** the block.
4. The first line that's **not** indented is outside the `if`, and always runs.

**In Thonny:** after you type the colon and press **Enter**, Thonny indents the next line **automatically**. To come back out of the block, press **Backspace** (or **Shift + Tab**) at the start of the line.

### Indentation is not decoration

In many languages, indentation is just to make code look nice. In Python, it's **part of the meaning**. The indentation tells Python which lines are **inside** the `if`. Remember Week 1's `IndentationError: unexpected indent`? Now you know why spaces at the start of a line matter: they mean "I belong to the block above".

> 💭 **Pause and think:** In Python, the **shape** of the code on the page shows its meaning: what belongs together is pushed in together. In a book, paragraphs do the same. Where else does the **layout** of something carry meaning, not just the words? A family tree? A letter? A prayer mat facing the qibla?

---

## Part 3: `else`: otherwise

`else` **[N4]** gives a block for when the condition is **False**:

```python
missing = int(input("How many are missing? "))

if missing == 0:
    print("All home!")
else:
    print(f"{missing} missing. Go and find them.")
```

With `0`: `All home!`. With `2`: `2 missing. Go and find them.`

Rules for `else`:

- `else` has **no condition** (it means "in every other case").
- `else` is at the **same** indentation as its `if`, and has a colon `:`.
- Exactly **one** of the two blocks runs. Always.

### Flowchart → code

Last week's diamond becomes `if`/`else`:

```
         < missing == 0 ? >
          /             \
       Yes               No
        |                 |
 / "All home!" /   / "Go and find them" /
```

```python
if missing == 0:            # the diamond
    print("All home!")      # the Yes arrow
else:
    print("Go and find them.")   # the No arrow
```

### Even or odd

```python
number = int(input("A whole number: "))
if number % 2 == 0:
    print(f"{number} is even.")
else:
    print(f"{number} is odd.")
```

Last week you could only print `0` or `1` and explain it. Now the program **says** it.

---

## Part 4: Errors you'll meet today

| You wrote | Error | Fix |
|---|---|---|
| `if x > 3` (no colon) | `SyntaxError: expected ':'` | add the `:` |
| `if x = 5:` | `SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?` | use `==` |
| a block that isn't indented | `IndentationError: expected an indented block after 'if' statement on line 2` | indent it 4 spaces |
| lines in one block with different indents (4 spaces, then 2) | `IndentationError: unindent does not match any outer indentation level` | make them line up |
| `else` with a condition: `else x > 3:` | `SyntaxError` | `else` never has a condition |

And one **logic** error with no message: putting a line inside the block when it should be outside (or the other way round). Always check: "Should this line run **every** time, or only when the condition is true?"

**A tip:** use **spaces**, never mix in **Tab** characters by hand. Thonny turns the Tab key into 4 spaces for you, so it's safe to press Tab in Thonny.

---

## Part 5: Fix the "to fix later" list (20 minutes)

### Fix 1: The tea stall's negative change

Open `Week-03\tea-stall.py` and **save a copy** as `Week-04\tea-stall-v2.py`. Find the lines after `paid = int(input(...))`. Put the change part inside an `if`:

```python
paid = int(input("Amount paid (Rs): "))

if paid < bill:
    short = bill - paid
    print(f"Not enough! You need Rs {short:,} more.")
else:
    change = paid - bill
    print(f"Change: Rs {change:,}")
    # ... all the notes lines go here, indented ...
```

Select all the notes lines and press **Tab** once to indent them all together. Test with paid **300** for a bill of 410:

```
Not enough! You need Rs 110 more.
```

No more "Rs 1000 x −1". 

### Fix 2: Baba's gate program

```python
# gate.py: Baba's evening check, version 2
went_out = int(input("How many went out this morning? "))
came_home = int(input("How many came home? "))
missing = went_out - came_home

if missing == 0:
    print("All home! Baba can rest.")
else:
    print(f"{missing} missing. Go and find them, Baba.")
```

Test with 45 and 45, then 45 and 44.

### Fix 3: Pens, the `if` way

Last week, Imran's trick `(animals + pen_size - 1) // pen_size` gave the number of pens. Now you can say it the way **Baba** thinks: "seven full ones, **and if** there are any left over, one more."

```python
animals = int(input("Animals: "))
pen_size = int(input("Pen size: "))

pens = animals // pen_size
if animals % pen_size != 0:
    pens += 1

print(f"Pens needed: {pens}")
```

Test with 45 (→ 8), 42 (→ 7) and 1 (→ 1). Notice: this `if` has **no `else`**. If there's no remainder, nothing extra happens, and that's fine. `else` is **optional**.

Which version do you prefer: the trick, or the `if`? The `if` is longer, but anyone can read it. Programmers usually choose the version that's easier to **read**.

---

## Summary (read twice)

- **Comparison operators:** `==` `!=` `<` `>` `<=` `>=`. They give `True` or `False` (a `bool`).
- **Single `=` sets; double `==` asks.**
- A **condition** is anything that's `True` or `False`.
- `if condition:` then an **indented block** (4 spaces). The block runs only if the condition is `True`.
- `else:` (no condition) for the other case. Exactly **one** of the two blocks runs. `else` is optional.
- **Indentation** is part of Python's meaning: it shows which lines are inside the block.
- `n % 2 == 0` means "n is even".
- An `if` is the **diamond** in a flowchart.

---

## Checklist: tick when done

- [ ] 15 minutes typing; tried Tab and Shift + Tab in Thonny.
- [ ] Tried all 6 comparison operators in the Shell, with numbers and text.
- [ ] Can explain "single sets, double asks".
- [ ] Ran the `if` example with 0 and with 2, and understood why "Good night." always prints.
- [ ] Wrote if/else for missing sheep and for even/odd.
- [ ] Made each of the 5 errors in the table once, on purpose, and fixed them.
- [ ] Fixed the tea stall (v2), Baba's gate, and the pens with `if`.
- [ ] Crossed 3 things off my "to fix later" list!
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Test both roads.** Every `if`/`else` has two paths. If you only test one, you've only tested half your program. For every `if`, run the program at least **twice**: once where the condition is `True`, once where it's `False`. And if there's a boundary, like `paid < bill`, test **exactly** on it too: paid **equal** to the bill. (What happens? Is it right?)

## Study tip

**Read code out loud, as English.** `if missing == 0:` → "If missing equals zero, then...". `else:` → "Otherwise...". If a line doesn't make sense when you say it out loud, it probably doesn't make sense to Python either.

---

## Revision questions

1. What do `7 != 7`, `7 >= 7` and `"A" == "a"` give?
2. What's the difference between `=` and `==`? Give an example of each.
3. What is a block? How does Python know which lines are in it?
4. What does this print when `x` is 10? When `x` is 3?
   ```python
   if x > 5:
       print("big")
   print("done")
   ```
5. Can an `if` have no `else`? Can an `else` have a condition?
6. Write an `if`/`else` that prints `Pass` if `marks` is 50 or more, otherwise `Fail`.
7. Why must `paid < bill` be tested with `paid` equal to `bill` too?

## Homework

1. Write `vote.py`: ask the user's age. If it's 18 or more, print `You can vote.` Otherwise, print how many years they must wait.
2. Write `bigger.py`: ask for two numbers and print the bigger one. (What should it print if they're equal? Decide, and make it work.)

---

## Connections: how today links to everything else

- **Week 2:** `bool`, `True` and `False`: now they make decisions.
- **Week 3:** the flowchart diamond; `%` for even and odd; your "to fix later" list.
- **ICT Week 4:** bits are 1 or 0, on or off: true or false. Every `if` in every computer comes down to that.
- **ICT (spreadsheets, Week 10, coming):** Excel's `IF` function does the same job as Python's `if`.
- **Tomorrow:** many roads with `elif`, and combining conditions with `and`, `or`, `not`.
- **Discrete Structures (Semester 2):** the mathematics of `True` and `False` (logic).

## End of Programming, Chapter 16

Later that night, Zarak tested the tea stall program one more time. Bill 410, paid 410.

He waited. Which road would it take? `paid < bill`? 410 is not less than 410. So: `else`. Change: Rs 0. Then a list of notes: all zeros.

Correct, but silly. "Give back: Rs 1000 × 0, Rs 500 × 0..." for a customer who paid exactly. Ustad Gul would just say "Shukriya" and hand over the tea.

He thought about it. There weren't two roads here. There were **three**: not enough, exactly right, and too much. And an `if` with an `else` could only make two.

He wrote in his notebook: *How do you make three roads?*

Then, under it, in Sir Rahim's handwriting from the board that morning, which he'd copied without understanding: `elif`.

---

## A word for you before you sleep

Today your programs started to **think**: a tiny bit, just "this or that". But don't underestimate it. Every app that checks your password, every game that knows when you've won, every ATM that says "insufficient funds" is built from exactly the `if` you wrote today, many thousands of times over. You now know the secret.

---

## Notes (hard words explained)

- **[N1] Comparison operator:** an operator that compares two values and gives `True` or `False`: `==`, `!=`, `<`, `>`, `<=`, `>=`.
- **[N2] Condition:** an expression that is either `True` or `False`, used to make a decision, like `missing == 0`.
- **[N3] Block:** a group of lines that belong together, shown in Python by the same indentation (usually 4 spaces). The block after an `if` runs only when its condition is `True`.
- **[N4] `else`:** the part of an `if` statement that runs when the condition is `False`. It has no condition of its own.
