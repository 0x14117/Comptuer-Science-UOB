# Programming Week 2, Day 1: Variables

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming` folder, notebook, a pen, your Lab 1 program `flock-report.py`

---

## Welcome back, my friend

Last week you made the computer **speak**. This week you'll make it **remember**, and then **ask**. Today's idea is small but it's everywhere: every app on your phone, every game, every bank system is full of it. It's called a **variable**: a name for a value. Once you understand variables, you'll never see a program the same way again.

## Yesterday, today, tomorrow

- **Last week:** `print`, strings, comments, errors, and Baba's flock report, with every number typed straight into the code.
- **Today:** **variables**: naming values, changing them, and using them in calculations. You'll solve the "tomorrow problem" from Lab 1.
- **Tomorrow:** **data types** (whole numbers, decimals, text, True/False) and **`input`**: letting the user type values in.

## Our story: The drawers in Uncle's shop (Programming, Chapter 6)

Behind the counter in Uncle's shop there's a tall wooden cabinet with thirty small drawers. On the front of each drawer, Uncle has stuck a piece of paper with a name in marker: **CHARGERS. CABLES. SIM PINS. SCREWS. EARPHONES.**

When a customer asks for a charger, Uncle doesn't search the shop. He opens the drawer called **CHARGERS**. When new stock comes, he puts it in the same drawer. The things inside change every day. The **name** on the front stays the same.

On Monday, Sir Rahim drew three boxes on the whiteboard. On each one, he wrote a word: `sheep`, `goats`, `lambs`. Inside each box, he wrote a number: `28`, `12`, `5`.

"A **variable**," he said, "is a box with a name on it. You put a value inside. Later, you ask for the box **by its name**, and you get what's inside."

Zarak put up his hand. "Like Uncle's drawers."

Sir Rahim smiled. "Exactly like your uncle's drawers. And what happens when a new lamb is born?"

"You change what's inside the box. The name stays the same."

"And everywhere you used the name," Sir Rahim said, "the program uses the **new** value. You change it once. In **one** place."

Zarak thought of the "tomorrow problem" in his notebook: the number 45 written in three different places in his flock report. Today, he realised, he would never have to do that again.

> **Big question for you:** Your **name** stays the same all your life, but what's "inside" you, what you know, what you believe, what you can do, changes every year. Are you the name, or what's inside? Is the Zarak of today the same person as the Zarak of five years ago?

---

## Today's goals

1. Explain what a **variable** is, using the labelled-box idea.
2. Create variables with `=`, and use them in `print` and calculations.
3. **Change** a variable's value, and understand what happens.
4. Follow the **rules** and **good habits** for naming variables.
5. Rewrite Baba's flock report with variables, so a new number is changed in **one** place.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type each of these 5 times: `=` `_` `sheep = 28` `came_home = 44`. The underscore `_` is **Shift** + the key next to `0`.

---

## Part 1: What is a variable?

A **variable** **[N1]** is a **name** that refers to a **value** stored in the computer's memory.

```python
sheep = 28
```

Read it like this: **"sheep gets 28"**, or "put 28 in the box called `sheep`".

| Part | Meaning |
|---|---|
| `sheep` | the **name** of the variable (the label on the drawer) |
| `=` | the **assignment** **[N2]** sign: "store the value on the right in the name on the left" |
| `28` | the **value** (what's inside the drawer) |

Where is the box? In **RAM**, the computer's working memory, which you're learning about in ICT. While the program runs, Python keeps each value in RAM, and remembers which name points to it. When the program ends, RAM is cleared and the values are gone.

### The `=` sign is not "equals" in maths

This is the most important sentence today:

> In Python, `=` does **not** mean "is equal to". It means **"store this value in this name"**.

In maths, `x = 5` and `5 = x` mean the same thing. In Python, `5 = x` is an error:

```
SyntaxError: cannot assign to literal here. Maybe you meant '==' instead of '='?
```

The **name** always goes on the **left**; the **value** on the right. (And yes, `==` exists too. It's for comparing, and you'll meet it in Week 4.)

---

## Part 2: Using variables

Make a new folder `Programming\Week-02`. In Thonny, **File → New**, save as `day1-variables.py`. Type and run:

```python
# day1-variables.py: first steps with variables
sheep = 28
goats = 12
lambs = 5

total = sheep + goats + lambs
print("Total animals:", total)
```

Output:

```
Total animals: 45
```

What happened, line by line:

1. Python makes a box `sheep` and puts `28` inside.
2. Box `goats`, `12`. Box `lambs`, `5`.
3. Python **looks inside** `sheep`, `goats` and `lambs`, adds `28 + 12 + 5`, and puts the answer `45` in a new box `total`.
4. `print` looks inside `total` and shows `45`.

### Variable names have no quotes

Look carefully at these two lines:

```python
print("total")
print(total)
```

Output:

```
total
45
```

With quotes, `"total"` is **text**: Python prints the word. Without quotes, `total` is a **variable**: Python prints what's **inside** it. Remember last week's `NameError` for `print(Zarak)`? Python was looking for a box called `Zarak`, and there wasn't one. Now you know how to make one.

### Text in a variable

A variable can hold text too:

```python
name = "Zarak"
village = "Buner"
print(name, "is from", village)
```

Output:

```
Zarak is from Buner
```

### Baba's count with variables

```python
went_out = 45
came_home = 44
missing = went_out - came_home
print("Missing:", missing)
```

Output: `Missing: 1`

Compare with last week's `print("Missing:", 45 - 44)`. The new version says **what the numbers mean**. Anyone can read `went_out - came_home` and understand it. Nobody knows what `45 - 44` is about.

> 💭 **Pause and think:** `45 - 44` and `went_out - came_home` give the same answer. So why is the second one better? Who is a program really written for: the computer, or the people who read it?

---

## Part 3: Changing a variable

A variable can **change**. That's why it's called a **vari**able: it can **vary**.

```python
lambs = 5
print("Lambs:", lambs)
lambs = 6
print("Lambs now:", lambs)
```

Output:

```
Lambs: 5
Lambs now: 6
```

When you store a new value, the old one is **thrown away**. The drawer only holds one thing at a time.

### Order matters

Now try this. Predict the output first!

```python
sheep = 28
goats = 12
lambs = 5
total = sheep + goats + lambs

lambs = 6
print("Total is still:", total)
```

Output:

```
Total is still: 45
```

Not 46! Why? Because `total` was calculated on line 4, when `lambs` was still 5. Python calculated `45`, stored it, and **forgot how it got there**. Changing `lambs` later doesn't change `total`. Python runs **top to bottom** (sequence, from Week 1). If you want the new total, you must calculate it **again**, after the change:

```python
total = sheep + goats + lambs
print("New total:", total)
```

Output: `New total: 46`

### A variable can use itself

This line looks impossible in maths, but it's one of the most common lines in programming:

```python
x = 5
x = x + 1
print(x)
```

Output: `6`

Read the second line **right side first**: "take what's in `x` (5), add 1 (6), then store the answer back in `x`". So `x` becomes 6.

Here's a real example. Zarak has Rs 1,000. He spends 250 on books, then earns 400 helping in Uncle's shop:

```python
money = 1000
money = money - 250
money = money + 400
print("Zarak's money:", money)
```

Output: `Zarak's money: 1150`

This is how a **bank balance**, a **game score**, or a **sheep counter** works: one variable, changed again and again.

### Tracing: be the computer

To understand a program, **trace** **[N3]** it: go line by line and write down the value in every box after each line. Like this:

```python
a = 10
b = a
a = 20
print(a, b)
```

| After line | `a` | `b` |
|---|---|---|
| 1 | 10 | |
| 2 | 10 | 10 |
| 3 | 20 | 10 |

Output: `20 10`

Line 2 copies the **value** 10 into `b`. It does **not** tie `b` to `a` forever. So when `a` changes, `b` stays 10.

---

## Part 4: Naming variables

### The rules (break them, and Python gives an error)

| Rule | ✅ Good | ❌ Error |
|---|---|---|
| Only letters, numbers and `_` | `came_home` | `came-home`, `came home` |
| Can't **start** with a number | `day2` | `2day` |
| No spaces | `total_price` | `total price` |
| Not a Python **keyword** **[N4]** | `count` | `for`, `if`, `while`, `True` |

Python is **case-sensitive**, so `Sheep`, `sheep` and `SHEEP` are **three different** variables.

(A word of warning: Python will actually **let** you write `print = 5`, but then `print` stops working for the rest of the program! Never use the names of things Python already has, like `print`, `input`, `sum` or `max`, as your variable names.)

### Good habits (Python won't complain, but people will)

1. **Use meaningful names.** `went_out` is better than `w`, `x1` or `a`. Your name should say **what's inside**.
2. **Use small letters, with `_` between words.** `came_home`, `total_price`, `milk_per_day`. This style is called **snake_case** **[N5]**, and it's the normal style in Python.
3. **Not too long.** `number_of_sheep_that_came_home_this_evening` is clear but tiring. `came_home` is enough.

> 💭 **Pause and think:** Baba gives every animal in his flock a name: the old ewe is "Torn Ear", the black ram is "Shah". A good name tells you something true about the one who carries it. What would a good variable name for Baba himself be?

---

## Part 5: Solve the "tomorrow problem" (20 minutes)

Open your notebook to the "tomorrow problem" from Lab 1. Last week, the number of animals going out was typed in **3** places. Now let's fix it.

Save a new file as `Programming\Week-02\flock-report-v2.py`:

```python
# flock-report-v2.py: Baba's flock report, with variables
# Written by Zarak, Week 2

# ----- The numbers (change them HERE only) -----
sheep = 28
goats = 12
lambs = 5
came_home = 44
milk_per_goat = 1.5
fields = 3

# ----- Calculations -----
went_out = sheep + goats + lambs
missing = went_out - came_home
milk_per_day = goats * milk_per_goat
milk_per_week = milk_per_day * 7
per_field = went_out / fields

# ----- The report -----
print("=" * 30)
print("     BABA'S FLOCK REPORT")
print("=" * 30)
print("Sheep:", sheep)
print("Goats:", goats)
print("Lambs:", lambs)
print("Went out:", went_out)
print("Came home:", came_home)
print("Missing:", missing)
print("Milk per day (litres):", milk_per_day)
print("Milk per week (litres):", milk_per_week)
print("Animals in each field:", per_field)
print("=" * 30)
```

Run it. You should see the same numbers as last week: 45 went out, 1 missing, 18.0 and 126.0 litres, 15.0 per field.

**Now the test.** A new lamb is born, and tonight 46 come home. Change **only two lines** at the top:

```python
lambs = 6
came_home = 46
```

Run again. **Every** number that depends on the lambs updates by itself: went out 46, missing 0, 15.333333333333334 per field. You changed **2 values**, in **1 place**, and nothing can contradict anything else.

Look at the shape of the program: **numbers at the top, calculations in the middle, output at the bottom**. That's the IPO model from ICT, written in code: **input**, **process**, **output**.

---

## Summary (read twice)

- A **variable** is a **name** for a **value** stored in memory (RAM). Think: a labelled drawer.
- `sheep = 28` means "store 28 in `sheep`". `=` is **assignment**, not "equals". Name on the **left**.
- Use the name **without quotes** to get the value: `print(sheep)`.
- A new assignment **replaces** the old value.
- Python runs top to bottom: a calculation uses the values **at that moment**. Change something, then recalculate.
- `x = x + 1`: read the right side first, then store.
- **Trace** a program with a table of values, line by line.
- **Rules:** letters, numbers, `_`; no number at the start; no spaces; not a keyword. **Case-sensitive.**
- **Habits:** meaningful names, `snake_case`, not too long. Never use `print` or `input` as a name.
- Put the values at the **top**, so you change them in **one** place.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including `=` and `_`.
- [ ] Can explain a variable with the drawer idea, and say why `=` isn't "equals".
- [ ] Ran `day1-variables.py`: total, text variables and Baba's count.
- [ ] Predicted "Total is still: 45" (or understood why I was wrong).
- [ ] Traced the `a`, `b` program in a table.
- [ ] Know the 4 naming rules and 3 good habits.
- [ ] Wrote `flock-report-v2.py`, changed 2 lines, and saw everything update.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Values at the top.** Put the numbers that might change (prices, counts, rates) in variables at the **top** of your program, with a comment like `# change them HERE only`. Professional programmers call these "settings" or "constants", and they never bury them deep inside the code.

## Study tip

**Trace with a pencil.** When a program confuses you, don't stare at it. Draw a table with one column per variable, go line by line, and write the values down. Your pencil is slower than Python, and that's the point: it forces you to see every step.

---

## Revision questions

1. What is a variable? Explain it with Uncle's drawers.
2. What does `=` mean in Python? Why is `5 = x` an error?
3. What's the difference between `print("sheep")` and `print(sheep)`?
4. Which of these names are **not allowed**, and why? `total_price`, `2nd_day`, `came home`, `milk7`, `my-name`, `_count`
5. What does this print? Trace it.
   ```python
   x = 3
   y = x + 2
   x = 10
   print(x, y)
   ```
6. What does this print?
   ```python
   score = 0
   score = score + 5
   score = score + 5
   score = score - 3
   print(score)
   ```
7. Why is `went_out - came_home` better than `45 - 44`?

## Homework

1. Write `my-week.py`. Make variables for: the number of days you study each week, the hours you study each day, and the number of weeks in a semester (16). Calculate and print the hours you study **each week** and in the **whole semester**.
2. Trace this program in a table, **then** run it to check:
   ```python
   a = 4
   b = 7
   a = b
   b = a + 1
   print(a, b)
   ```

---

## Connections: how today links to everything else

- **ICT Week 2:** **RAM**: where every variable lives while your program runs, and why it's gone when the program ends.
- **ICT Week 1:** IPO; your program now has an input part (values), a process part (calculations), and an output part.
- **Last week:** `NameError` for `print(Zarak)`: now you know how to make a name.
- **Tomorrow:** the **types** of values a variable can hold, and **`input`**, so the user can fill the drawers.
- **Week 5:** `count = count + 1` inside a loop: Baba's sheep counter, version 2.
- **Spreadsheets (ICT Week 9, coming):** a cell like `B2` is a kind of variable: a named place that holds a value.

## End of Programming, Chapter 6

After class, Imran was quiet for a long time. Then he said, "So a variable is just a name for something you'll need later."

"Yes," said Zarak.

"My grandmother does that. She can't read. But she has a tin for tea, a tin for sugar, a tin for salt. All the same tin. She knows which is which because she put a different coloured cloth on each lid. Red for tea." Imran laughed. "She's been using variables for sixty years."

That evening, Zarak told Baba about the drawers and the tins.

Baba thought about it. "And in my bag," he said, "every stone is the same. No names. Just how many."

"Yes, Baba. Your bag is **one** variable. Its name is **sheep that went out**. And every evening, you change its value, one stone at a time."

Baba looked at the bag on its nail by the door. "Sixty years," he said, "and nobody told me I had a variable."

---

## A word for you before you sleep

Today you learned to give things names, so you can find them again, change them, and use them anywhere. It's such a simple idea that it's easy to miss how powerful it is: from today, your programs can **remember**. Tomorrow, they'll learn to **listen**. Rest well.

---

## Notes (hard words explained)

- **[N1] Variable:** a name that refers to a value stored in the computer's memory. The value can change while the program runs.
- **[N2] Assignment:** storing a value in a variable, with `=`. `sheep = 28` "assigns 28 to sheep".
- **[N3] Trace:** to follow a program line by line, by hand, writing down the value of every variable after each line.
- **[N4] Keyword:** a word with a special meaning in Python, like `if`, `for`, `while`, `True`, `def`. It can't be used as a variable name.
- **[N5] snake_case:** writing names in small letters with `_` between the words, like `came_home`. The usual style in Python.
