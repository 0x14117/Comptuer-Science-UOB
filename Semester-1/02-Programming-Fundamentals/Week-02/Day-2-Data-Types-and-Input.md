# Programming Week 2, Day 2: Data Types and Input

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-02` folder, notebook, a pen

---

## Hello again, my friend

Yesterday your programs learned to **remember**. Today they learn to **listen**. With one new function, `input`, your program can stop, ask the person at the keyboard a question, and use the answer. But there's a trap waiting inside `input`, a trap that catches almost every beginner in the world. Today you'll fall into it on purpose, so you never fall into it by accident.

## Yesterday, today, tomorrow

- **Yesterday:** variables: names for values, `=`, changing values, naming rules.
- **Today:** the four basic **data types** (`int`, `float`, `str`, `bool`), **`input`**, **type conversion**, and **f-strings** for neat output.
- **Tomorrow (Lab 2):** a shop receipt calculator that asks for prices and quantities.

## Our story: Two thousand and twenty-five (Programming, Chapter 7)

Sir Rahim typed a tiny program on the big screen:

```python
first = input("Sales this morning: ")
second = input("Sales this evening: ")
print("Total sales:", first + second)
```

He ran it, and asked Zarak to come and type. "Your uncle sold how much this morning?"

"Twenty," said Zarak, and typed `20`.

"And this evening?"

"Twenty-five." He typed `25` and pressed Enter.

The screen said:

```
Total sales: 2025
```

The class burst out laughing. "Your uncle's rich!" someone shouted. "Two thousand rupees from two customers!"

Zarak stared at it. Twenty plus twenty-five is forty-five. Everybody knows that. But the computer had written **2025**.

Then he remembered last week. `"5" + "3"` gave `53`. The quotes. Text joined to text.

"It thinks they're **words**," he said slowly. "Not numbers. It just stuck them together."

Sir Rahim nodded. "Everything that comes from the keyboard is **text**, even if it looks like a number. The computer doesn't know that `20` is twenty. To the computer, it's the character `2` followed by the character `0`. If you want a number, you have to **tell** it."

> **Big question for you:** The computer saw `20` and didn't know it was a number, because nobody told it what **kind** of thing it was. People do this too: we see someone and decide what "kind" of person they are, often wrongly. How do you find out what someone really is, instead of what they look like?

---

## Today's goals

1. Name the 4 basic data types: `int`, `float`, `str`, `bool`, and give an example of each.
2. Use `type()` to find the type of a value.
3. Use `input()` to ask the user for a value.
4. Convert between types with `int()`, `float()` and `str()`, and explain why `input` needs this.
5. Recognise a `ValueError` and a `TypeError`, and fix them.
6. Print neatly with **f-strings** and `round()`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times each: `int(input("Age: "))` and `print(f"Total: {total}")`. The curly brackets `{ }` are **Shift** + `[` and **Shift** + `]`.

---

## Part 1: Data types

Every value in Python has a **type** **[N1]**: what **kind** of value it is. The type decides what you can do with it. You can multiply two numbers, but you can't multiply two names.

### The four basic types

| Type | Short for | What it holds | Examples |
|---|---|---|---|
| `int` | **int**eger **[N2]** | whole numbers, with no decimal point | `28`, `0`, `-5`, `1000` |
| `float` | **float**ing-point number **[N3]** | numbers with a decimal point | `1.5`, `18.0`, `-0.25`, `3.14` |
| `str` | **str**ing | text, in quotes | `"Zarak"`, `"Buner"`, `"28"`, `""` |
| `bool` | **bool**ean **[N4]** | only two values: `True` or `False` | `True`, `False` |

Look carefully: `28` is an `int`, but `"28"` (with quotes) is a `str`. Same digits, different **type**.

`bool` might look strange now, but it'll be the heart of Week 4 (decisions). Questions like "Is the bag empty?" or "Did all the sheep come home?" have only two answers: `True` or `False`. (Note: capital **T** and capital **F**, no quotes.)

### `type()`: ask Python

In the Shell, type each line and press Enter:

```python
type(28)
type(1.5)
type("Zarak")
type(True)
type("28")
```

Python answers:

```
<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'str'>
```

(`class` here just means "type". You'll learn its full meaning in your second-semester OOP course.)

### Numbers that change type

Try these in the Shell. Predict first!

```python
10 / 2
7 / 2
2 * 1.5
3 + 2.0
```

Answers: `5.0`, `3.5`, `3.0`, `5.0`. Two rules:

- `/` **always** gives a `float`, even when it divides exactly (you saw this in Lab 1).
- If **one** number in a calculation is a `float`, the answer is a `float`.

> 💭 **Pause and think:** Baba counts sheep in whole numbers: you can't have 2.5 sheep. But milk is measured in litres, and 1.5 litres is normal. So `int` is for things you **count**, and `float` is for things you **measure**. Look around your room: name three things you'd count and three you'd measure.

---

## Part 2: `input`: let the user speak

`input` **[N5]** is a function that:

1. shows a message (the **prompt** **[N6]**),
2. **waits** for the user to type something and press **Enter**,
3. gives back what they typed, as a **string**.

Save a new file as `day2-input.py`:

```python
# day2-input.py: asking the user
name = input("What is your name? ")
village = input("Where are you from? ")
print("Assalam o Alaikum,", name)
print(village, "is a beautiful place.")
```

Run it. In the **Shell**, you'll see the question. Click in the Shell, type your answer, press **Enter**. Then the next question. Then the output:

```
What is your name? Zarak
Where are you from? Buner
Assalam o Alaikum, Zarak
Buner is a beautiful place.
```

**Tip:** put a **space** at the end of the prompt, inside the quotes: `"What is your name? "`. Otherwise the answer is squashed against the question: `What is your name?Zarak`.

### The trap

Now type and run this:

```python
first = input("Sales this morning: ")
second = input("Sales this evening: ")
print("Total sales:", first + second)
```

Type `20` and `25`. Output: `Total sales: 2025`. The same trap as in the story.

Why? `input` **always** gives back a `str`. So `first` is `"20"` and `second` is `"25"`, and `+` on two strings **joins** them. Check it: add `print(type(first))` to the program. It says `<class 'str'>`.

---

## Part 3: Type conversion

To turn a value from one type into another, use the type's name like a function. This is called **type conversion** **[N7]** (or "casting").

| Function | Turns it into | Example | Result |
|---|---|---|---|
| `int()` | a whole number | `int("28")` | `28` |
| `float()` | a decimal number | `float("1.5")` | `1.5` |
| `str()` | text | `str(45)` | `"45"` |

### Fixing the trap

```python
first = int(input("Sales this morning: "))
second = int(input("Sales this evening: "))
print("Total sales:", first + second)
```

Type `20` and `25` again. Output: `Total sales: 45`. 

Read `int(input("..."))` from the **inside out**: first `input` asks and gives back the text `"20"`; then `int` turns it into the number `20`; then `=` stores it in `first`.

**Rule of thumb:**

- Whole numbers (counts, ages, quantities): `int(input(...))`
- Decimals (prices with paisa, litres, kilograms, marks like 72.5): `float(input(...))`
- Text (names, villages): just `input(...)`

### `str()`: when you need to join

Remember last week's `TypeError` for `"Sheep: " + 45`? Now you have two fixes:

```python
sheep = 45
print("Sheep: " + str(sheep))   # convert, then join
print("Sheep:", sheep)          # or just use a comma
```

Both print `Sheep: 45`.

### More about `int()` and `float()`

| Try this | Result | Why |
|---|---|---|
| `int(3.9)` | `3` | `int` **cuts off** the decimal part; it doesn't round |
| `float(5)` | `5.0` | a whole number becomes a decimal |
| `int("45") + int("5")` | `50` | numbers now, so they're added |
| `"45" + "5"` | `"455"` | still text, so they're joined |

### When conversion fails: `ValueError`

Run the fixed sales program again, but this time type `twenty` instead of `20`:

```
ValueError: invalid literal for int() with base 10: 'twenty'
```

A **`ValueError`** means: "this function got the right **type** of thing (a string), but its **value** makes no sense". `int()` can only convert text that looks like a whole number. `int("twenty")` fails. So does `int("2.5")` (that's not a whole number) and `int("")` (the user just pressed Enter).

For now, if you see a `ValueError`, run the program again and type a proper number. In **Week 14**, you'll learn to catch these errors so the program asks again politely instead of crashing.

### Errors so far

| Error | Meaning | Example |
|---|---|---|
| `SyntaxError` | bad grammar | `print("hi)` |
| `NameError` | unknown name | `print(sheeps)` |
| `TypeError` | wrong **type** for this job | `"Age: " + 19` |
| `ValueError` | right type, impossible **value** | `int("twenty")` |
| `IndentationError` | space at the start of a line | ` print("hi")` |

---

## Part 4: Neat output with f-strings

Commas in `print` work, but they add spaces everywhere, and long lines get messy. Python has a better way: the **f-string** **[N8]**.

Put the letter **`f`** just **before** the opening quote. Then, inside the string, put any variable (or calculation) in **curly brackets** `{ }`. Python replaces it with its value.

```python
name = "Zarak"
age = 19
print(f"{name} is {age} years old.")
```

Output: `Zarak is 19 years old.`

```python
price = 450
qty = 3
print(f"Total: Rs {price * qty}")
```

Output: `Total: Rs 1350`

Why f-strings are better:

- You decide **exactly** where the spaces go.
- No need for `str()`: numbers go straight in.
- The line reads almost like the output.

**Don't forget the `f`!** Without it, Python prints the curly brackets as they are: `{name} is {age} years old.` (A very common bug. Put it in your bug diary when it happens.)

### Rounding

```python
print(10 / 3)
print(round(10 / 3, 2))
```

Output:

```
3.3333333333333335
3.33
```

`round(number, 2)` rounds to **2 decimal places**. Use it for money and averages. (The odd `5` at the end of `3.3333333333333335` is not your fault: computers store decimals in binary, and some numbers can't be stored perfectly. It comes from the way computers store decimals in binary, which you'll start to meet in ICT Week 5.)

---

## Part 5: Put it together (15 minutes)

Save as `age-calculator.py`:

```python
# age-calculator.py: how long have you lived?
# Written by Zarak, Week 2

name = input("What is your name? ")
age = int(input("How old are you (in years)? "))

days = age * 365
hours = days * 24

print()
print(f"{name}, you have lived about {days} days.")
print(f"That's about {hours} hours!")
print(f"In 10 years, you will be {age + 10}.")
```

Run it with your own name and age. Example (19 years):

```
What is your name? Zarak
How old are you (in years)? 19

Zarak, you have lived about 6935 days.
That's about 166440 hours!
In 10 years, you will be 29.
```

Look at the shape again: **input** (two questions), **process** (two calculations), **output** (three lines). IPO.

**Experiment:** remove `int(` and its `)` from the second line, and run it. You'll see something very strange: a huge block of `191919...`, then a `TypeError` on the last line. Why? `age` is now the **string** `"19"`, and a string times a number **repeats** it: `"19" * 365` is `19` written 365 times! Then `age + 10` tries to add a number to text. Read the error, then put `int(` back.

---

## Summary (read twice)

- Every value has a **type**: `int` (whole number), `float` (decimal), `str` (text), `bool` (`True`/`False`). Check with `type()`.
- `/` always gives a `float`. A calculation with one `float` gives a `float`.
- `input("prompt ")` waits for the user and **always returns a `str`**.
- Convert with `int()`, `float()`, `str()`. For numbers from the user: `int(input(...))` or `float(input(...))`.
- `int(3.9)` is `3`: it cuts, it doesn't round.
- `ValueError`: the value can't be converted (`int("twenty")`). `TypeError`: wrong type for the job (`"Age: " + 19`).
- **f-strings**: `f"Total: Rs {price * qty}"`. Don't forget the `f`.
- `round(x, 2)` for 2 decimal places.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including `{ }` and `int(input(`.
- [ ] Used `type()` on all 4 types in the Shell.
- [ ] Fell into the "2025" trap on purpose, and fixed it with `int()`.
- [ ] Caused a `ValueError` by typing a word, and read it.
- [ ] Used `str()` to join a number to text.
- [ ] Printed with f-strings, and forgot the `f` once to see what happens.
- [ ] Used `round()` to 2 decimal places.
- [ ] Wrote and ran `age-calculator.py`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Test with strange inputs.** When your program asks a question, don't only type the "nice" answer. Also try `0`, a negative number, a decimal, a word, and just pressing Enter. Watch what happens. Real users will do all of these. Testers call this "trying to break it", and the best programmers do it to their own code before anyone else can.

## Study tip

**Say the types out loud.** When you read code, say the type of each value in your head: "`price` is an int, `name` is a str, `input` gives a str, so I need `int()`...". After a week of this, you'll spot type bugs before you even run the program.

---

## Revision questions

1. Name the 4 basic types and give 2 examples of each.
2. What type is each? `45`, `"45"`, `4.5`, `False`, `"False"`, `10 / 5`
3. What type of value does `input()` always return?
4. A program asks for two numbers with `input` and prints `a + b`. The user types `3` and `4`. What does it print, and how do you fix it?
5. What's the difference between `int(input(...))` and `float(input(...))`? When would you use each?
6. What does `int(7.8)` give? Does it round?
7. Which error do you get from `int("seven")`? From `"Total: " + 7`?
8. Rewrite with an f-string: `print("Name:", name, "Age:", age)` so it prints `Name: Zarak, Age: 19`.
9. What does `print("{name}")` print, if `name = "Imran"`? Why?

## Homework

1. Write `greet.py`: ask for the user's name and their favourite food, and print one sentence with both, using an f-string.
2. Write `milk.py`: ask how many goats there are (`int`) and how many litres each gives per day (`float`). Print the milk per day and per week, rounded to 1 decimal place.
3. In your bug diary, write the "2025" trap in your own words, and how to avoid it.

---

## Connections: how today links to everything else

- **ICT Week 1:** input and output: `input` is the keyboard as **input**, `print` is the screen as **output**.
- **ICT Weeks 4 and 5 (coming):** why computers store text and numbers differently, and why `10 / 3` ends in a strange `5`.
- **Last week:** `"5" + "3"` = `"53"`: the same trap, now with `input`.
- **Tomorrow (Lab 2):** a receipt calculator with `input`, `int`, `float` and f-strings.
- **Week 4:** `bool`, `True` and `False` become decisions.
- **Week 14:** catching `ValueError`, so programs never crash on bad input.

## End of Programming, Chapter 7

That weekend, Zarak sat behind the counter in Uncle's shop with a notebook, writing the sales program again by hand, with `int()` around every `input`.

Uncle looked over his shoulder. "So your computer thought twenty and twenty-five made two thousand and twenty-five?"

"It thought they were words, Uncle. Like writing 'twenty' and 'five' next to each other on a page."

Uncle laughed so hard he had to sit down. Then he grew serious. "You know, last month a man came in and said his phone was 'almost new'. I believed him. It had been dropped in water twice." He tapped the notebook. "Your computer has a good rule. Don't believe what something **looks** like. Check what it **is**."

"Convert it first," said Zarak.

"Convert it first," Uncle agreed, and went to serve a customer.

---

## A word for you before you sleep

Today you fell into a trap that has caught millions of programmers, and you climbed out. The next time you see a strange answer like 2025, you won't panic; you'll think "types!" and check. That's what learning to program really is: collecting traps you've climbed out of, until very few can catch you.

---

## Notes (hard words explained)

- **[N1] Data type (type):** the kind of a value, which decides what you can do with it. Python's basic types are `int`, `float`, `str` and `bool`.
- **[N2] Integer (`int`):** a whole number, positive, negative or zero, with no decimal point: `-3`, `0`, `45`.
- **[N3] Floating-point number (`float`):** a number with a decimal point: `1.5`, `18.0`. "Floating" because the decimal point can be anywhere in the number.
- **[N4] Boolean (`bool`):** a value that can only be `True` or `False`. Named after George Boole, a 19th-century English mathematician who studied the logic of true and false.
- **[N5] `input`:** a function that shows a message, waits for the user to type and press Enter, and returns what they typed as a string.
- **[N6] Prompt:** the message that tells the user what to type, like `"What is your name? "`.
- **[N7] Type conversion (casting):** changing a value from one type to another, with `int()`, `float()` or `str()`.
- **[N8] f-string:** a string with `f` before the quote, where anything inside `{ }` is replaced by its value: `f"Hello {name}"`.
