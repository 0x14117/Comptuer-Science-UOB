# Programming Week 9, Day 1: Lists: Many Values in One Name

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-09` folder, notebook, a pen

---

## Welcome to Week 9, my friend

Welcome to the second half of the course. Until now, every variable held **one** thing: one number, one name, one answer. But real life is full of **many**: many sheep, many marks, many questions in a ten-year-old's exercise book. Today you'll meet the **list**: one name that holds a whole row of values, in order. With lists, your loops finally have something to loop **over**.

## Yesterday, today, tomorrow

- **Last week:** the midterm: revision, practice paper, exam, and a fix-it plan.
- **Today:** making a **list**; **indexes** (counting from 0); changing items; looping over a list; `in`; building a list with **`append`**; `len`, `sum`, `min`, `max`; random picks with **`random.choice`** and **`random.shuffle`**.
- **Tomorrow:** more list tools (`insert`, `remove`, `sort`...), lists and functions, and two lists that work together.

## Our story: Twenty variables (Programming, Chapter 41)

Laila's exercise book had twenty questions in it by Monday. She'd written them all in pencil, in her best handwriting, and every one was about sheep and every one was maths.

*1. How many legs do 7 sheep have?*
*2. Baba has 45 animals. 12 are goats. How many are sheep?*
*3. A sheep eats 2 kg of grass a day. How much in a week?*

...all the way to 20.

In the lab, Zarak started typing them in:

```python
q1 = "How many legs do 7 sheep have?"
q2 = "Baba has 45 animals. 12 are goats. How many are sheep?"
q3 = "A sheep eats 2 kg of grass a day. How much in a week?"
```

He stopped at `q4`. Imran was watching over his shoulder.

"Twenty variables," said Imran. "And then twenty `if`s to ask them? And how will you pick a **random** one? `random.randint(1, 20)`, and then twenty `elif`s?"

Zarak looked at the screen. Imran was right. It would be the longest, ugliest program he'd ever written. And if Laila wrote a twenty-first question...

Sir Rahim had been listening. He came over, looked at the screen, and smiled.

"Zarak. When your grandfather counts his sheep with stones, how many bags does he use?"

"One, sir. One bag."

"Not forty-five bags, one for each stone?"

"No. One bag holds all of them."

"Then you need a bag." Sir Rahim took the marker and wrote on the board:

```python
questions = ["How many legs do 7 sheep have?", "Baba has 45 animals...", "A sheep eats..."]
```

"One name," he said. "Many values. In Python, we call it a **list**."

> **Big question for you:** Baba's bag holds forty-five stones, but it's still one bag. A class holds forty students, but it's one class. A family, a flock, a library. Why do people give one name to a group of many things? What do we gain? What might we lose, when we think of many things as one?

---

## Today's goals

1. Make a list with square brackets, and print it.
2. Get any item with its **index**, counting from **0**; use negative indexes for the end.
3. Change an item in a list.
4. Loop over a list with `for`, and check membership with `in`.
5. Build a list from nothing with `append`.
6. Use `len`, `sum`, `min` and `max` on a list.
7. Pick a random item with `random.choice`, and mix a list with `random.shuffle`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `sheep = ["Torn Ear", "Spotty", "Old Grey"]` (square brackets: the keys next to **P** on your keyboard).

---

## Part 1: Making a list

Save as `Programming\Week-09\lists.py`:

```python
sheep = ["Torn Ear", "Spotty", "Old Grey", "Little One"]
print(sheep)
```

```
['Torn Ear', 'Spotty', 'Old Grey', 'Little One']
```

A **list** **[N1]**:

- starts with `[` and ends with `]` (square brackets);
- has **items** **[N2]** separated by commas;
- keeps them **in order**: the first item stays first.

A list can hold anything: text, numbers, a mix.

```python
milk = [4, 5.5, 3, 6, 4.5, 5, 2]
marks = [72, 85, 49, 90]
empty = []
```

`empty = []` is a list with nothing in it yet. Like an empty bag, waiting for stones.

`len()`, which you used on text, also works on lists: it tells you **how many items**.

```python
print(len(sheep))     # 4
print(len(milk))      # 7
print(len(empty))     # 0
```

---

## Part 2: Indexes: which item?

Each item has a position number called its **index** **[N3]**. And, just like `range`, Python counts from **0**:

| Index | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Item | `"Torn Ear"` | `"Spotty"` | `"Old Grey"` | `"Little One"` |

To get one item, write the list's name, then the index in square brackets:

```python
print(sheep[0])    # Torn Ear   (the first)
print(sheep[1])    # Spotty     (the second)
print(sheep[3])    # Little One (the fourth, and last)
```

**The first item is `[0]`. The last item of a list of 4 is `[3]`.** In general, the last index is `len(list) - 1`. Remember `range(4)` gives 0, 1, 2, 3? Same idea.

### Counting from the end

Negative indexes count backwards from the end. `[-1]` is always the **last** item, whatever the length:

```python
print(sheep[-1])   # Little One
print(sheep[-2])   # Old Grey
```

### Out of range

Try `print(sheep[4])`:

```
IndexError: list index out of range
```

There **is** no item 4; the list stops at 3. When you see `IndexError`, check: did you count from 0? Did you go one too far?

> 💭 **Pause and think:** Why would anyone start counting at 0? Think of a ruler: the first centimetre goes from 0 to 1, not from 1 to 2. Or the floors of a building: in many countries the ground floor is 0, and the first floor is one floor **up**. The index says how many steps you are **from the start**. The first item is zero steps from the start. Does that help?

---

## Part 3: Changing an item

You can replace an item by giving its index a new value:

```python
sheep[1] = "Spotty Face"
print(sheep)
```

```
['Torn Ear', 'Spotty Face', 'Old Grey', 'Little One']
```

Exactly like changing a variable, but only **one** item in the list changes. The others stay where they were.

---

## Part 4: Looping over a list

This is where lists and loops become best friends. A `for` loop can go through a list item by item, just like it went through the letters of `"Buner"`:

```python
for name in sheep:
    print(f"Welcome home, {name}!")
```

```
Welcome home, Torn Ear!
Welcome home, Spotty Face!
Welcome home, Old Grey!
Welcome home, Little One!
```

Read it like English: "for each `name` in `sheep`, print a welcome." The loop runs once for each item, however many there are. Add a fifth sheep to the list, and the loop runs five times. **You don't change the loop.**

An accumulator works the same way:

```python
milk = [4, 5.5, 3, 6, 4.5, 5, 2]
total = 0
for litres in milk:
    total += litres
print(f"Total milk this week: {total} litres")
```

Output: `Total milk this week: 30.0 litres`.

### Is it in the list?

`in` works on lists too:

```python
print("Old Grey" in sheep)    # True
print("Spotty" in sheep)      # False: we changed it to "Spotty Face"
```

```python
name = input("Which sheep? ")
if name in sheep:
    print(f"Yes, {name} is in Baba's flock.")
else:
    print(f"No sheep called {name}.")
```

`in` checks for an **exact** match: `"spotty face"` (small letters) is not `"Spotty Face"`.

---

## Part 5: Building a list with `append`

Usually you don't know the items in advance: they come from the user. Start with an **empty** list, and **add** each item to the end with `.append()` **[N4]**:

```python
marks = []
marks.append(72)
marks.append(85)
print(marks)        # [72, 85]
```

`marks.append(72)` means "put 72 at the end of `marks`". Notice the **dot**: `append` belongs to the list, like `.lower()` belongs to a string. A function that belongs to a value like this is called a **method** **[N5]**.

Now with a sentinel loop (Week 5!):

```python
marks = []

mark = int(input("Marks (-1 to finish): "))
while mark != -1:
    marks.append(mark)
    mark = int(input("Marks (-1 to finish): "))

print(f"You entered {len(marks)} marks: {marks}")
```

```
Marks (-1 to finish): 72
Marks (-1 to finish): 85
Marks (-1 to finish): 49
Marks (-1 to finish): -1
You entered 3 marks: [72, 85, 49]
```

In Week 5, after the loop, the marks were **gone**: you only kept a total and a count. Now **every** mark is kept, in order. You can go back and use them again, as many times as you like.

---

## Part 6: `sum`, `min`, `max`

Python has ready-made functions for the most common list jobs:

```python
milk = [4, 5.5, 3, 6, 4.5, 5, 2]

print(sum(milk))                       # 30.0  (add them all up)
print(min(milk))                       # 2     (the smallest)
print(max(milk))                       # 6     (the biggest)
print(f"{sum(milk) / len(milk):.1f}")  # 4.3   (the average)
```

Average = `sum(list) / len(list)`. One line!

But careful: on an **empty** list, `max([])` and `min([])` crash with `ValueError`, and `sum([]) / len([])` divides by zero. Always check first:

```python
if len(marks) > 0:
    print(f"Average: {sum(marks) / len(marks):.1f}")
    print(f"Highest: {max(marks)}")
else:
    print("No marks entered.")
```

(Week 5's "check `count > 0`" rule, in a new form.)

> 💭 **Pause and think:** In Week 5, you wrote your own "biggest so far" loop to find the highest mark. Now `max()` does it in one word. Was the Week 5 work wasted? (Think about it: how do you think `max` works **inside**? Someone had to write that loop. Now you know what it does, and why it crashes on an empty list.)

---

## Part 7: Random picks: `choice` and `shuffle`

Remember `import random` from Week 6? It has two tools made for lists.

**`random.choice(list)`** picks one item at random:

```python
import random

sheep = ["Torn Ear", "Spotty Face", "Old Grey", "Little One"]
print(f"Check this one's hooves today: {random.choice(sheep)}")
```

Run it a few times. A different sheep (usually) each time.

**`random.shuffle(list)`** mixes the whole list into a random order, like shuffling cards:

```python
order = [1, 2, 3, 4, 5]
random.shuffle(order)
print(order)          # e.g. [5, 4, 2, 1, 3]
```

Note: `shuffle` **changes the list itself**. It doesn't return a new list. So you write `random.shuffle(order)` on its own line, **not** `order = random.shuffle(order)` (that would make `order` into `None`!).

### Laila's quiz, a first taste

```python
import random

questions = [
    "How many legs do 7 sheep have?",
    "Baba has 45 animals. 12 are goats. How many are sheep?",
    "A sheep eats 2 kg of grass a day. How much in a week?",
]

random.shuffle(questions)
for q in questions:
    print(q)
    input("Your answer: ")
```

The questions come out in a different order every time. (A long list can be written over several lines, like this, with one item per line. The comma after the last item is allowed, and makes adding a new line easier.)

But how will the program know if Laila's answer is **right**? It needs the **answers** too, in a second list, matched with the questions. That's tomorrow.

---

## Summary (read twice)

- A **list** holds many values in order: `sheep = ["Torn Ear", "Spotty"]`. Empty list: `[]`.
- **Index** from **0**: `sheep[0]` is the first; `sheep[-1]` is the last. Last index = `len(list) - 1`. Too far → `IndexError`.
- Change one item: `sheep[1] = "Spotty Face"`.
- `for item in my_list:` goes through every item. `in` checks if an item is in the list (exact match).
- `my_list.append(x)` adds `x` to the end. Start with `[]`, then append in a loop.
- `len`, `sum`, `min`, `max`; average = `sum(x) / len(x)`. Check the list isn't empty first.
- `random.choice(list)` picks one item; `random.shuffle(list)` mixes the list itself (returns `None`).

---

## Checklist: tick when done

- [ ] 15 minutes typing (square brackets!).
- [ ] Made lists of text and numbers, and an empty list; used `len`.
- [ ] Got items by index (0, 1, the last, `[-1]`); saw `IndexError`.
- [ ] Changed an item.
- [ ] Looped over a list with a welcome message and with an accumulator.
- [ ] Used `in` to check for a sheep's name.
- [ ] Built a list of marks with `append` and a sentinel loop.
- [ ] Used `sum`, `min`, `max` and worked out an average, with the empty-list check.
- [ ] Used `random.choice` and `random.shuffle`; ran Laila's first taste.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Print the list while you're building it.** When a list program goes wrong, add `print(my_list)` inside the loop, or just after it. Seeing the whole list at each step shows you at once whether items are missing, doubled, or in the wrong order. (The debugger's Variables window shows lists too: watch the list grow as you press F6.)

## Study tip

**Draw lists as boxes.** In your notebook, draw a list as a row of boxes, with the index **under** each box: `0`, `1`, `2`... and the item **inside**. When you trace code with lists, update the boxes. Drawing it makes "starts at 0" and "last index is length minus 1" impossible to forget.

---

## Revision questions

1. Make a list called `days` with the seven days of the week.
2. With `days` from Question 1: what is `days[0]`? `days[6]`? `days[-1]`? What happens with `days[7]`?
3. What does `len(days)` give?
4. What does this print?
   ```python
   nums = [3, 8, 1, 6]
   nums[2] = 10
   print(nums)
   print(sum(nums), max(nums))
   ```
5. How do you add `"Lamb"` to the end of a list called `animals`?
6. What's wrong with `order = random.shuffle(order)`?
7. Why should you check `len(marks) > 0` before working out `sum(marks) / len(marks)`?

## Homework

1. Write `days.py`: make a list of the seven days, and print each one with its number: `1. Monday`, `2. Tuesday`... (Hint: a counter, like `letters.py` in Week 6.)
2. Write `shopping.py`: ask for shopping items until the user types `done`, adding each to a list. Then print how many items there are, and print each one on its own line with `- ` in front.
3. Write `dice-list.py`: roll a dice 20 times, **appending** each roll to a list. Print the list, then the total, the average (1 decimal), the highest and the lowest roll.

---

## Connections: how today links to everything else

- **Week 5:** sentinel loops and "biggest so far". Now the values are **kept**, and `max` finds the biggest.
- **Week 6:** `for` over a string, `in`, `range` starting at 0, and `random`. All of them work with lists.
- **Week 7:** functions; tomorrow, functions that take a whole list as a parameter.
- **ICT Week 9:** spreadsheets. A column of numbers in a spreadsheet is very like a Python list, and `SUM`, `MIN`, `MAX` and `AVERAGE` do the same jobs.
- **Tomorrow:** `insert`, `remove`, `sort`, and **two lists together**: questions and answers.
- **Week 12:** lists **inside** lists (grids), and dictionaries.

## End of Programming, Chapter 41

That evening, Zarak typed all twenty of Laila's questions into one list. It took twenty lines, but it was **one** variable.

```python
questions = [
    "How many legs do 7 sheep have?",
    "Baba has 45 animals. 12 are goats. How many are sheep?",
    ...
]
```

He added `random.shuffle(questions)` and a loop, and ran it. The questions came out in a new order. He ran it again. Another order.

He showed Bibi. She looked at the screen and nodded slowly. "Like shaking the stones in the bag before you take one out."

"Exactly like that."

"And the answers? How does it know if Laila is right?"

Zarak sighed. Everyone in this family asked the next question before he'd learned it. "Tomorrow, Bibi."

"Tomorrow," Bibi agreed. "It's always tomorrow with you." But she was smiling.

---

## A word for you before you sleep

Today you learned the most useful container in all of Python. A list can hold four sheep or four million, and your `for` loop doesn't care: it goes through them all. From now on, when you meet "many" of anything, marks, prices, names, readings, questions, you'll reach for a list. And for the first time, your programs can **remember** everything the user typed, not just a total. That's a big step.

---

## Notes (hard words explained)

- **[N1] List:** a Python value that holds many items in order, written in square brackets: `[1, 2, 3]`.
- **[N2] Item:** one value inside a list. (Also called an *element*.)
- **[N3] Index:** the position number of an item in a list. The first item has index 0.
- **[N4] `append`:** a list method that adds one item to the **end** of the list.
- **[N5] Method:** a function that belongs to a value, called with a dot: `marks.append(72)`, `name.lower()`.
