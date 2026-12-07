# Programming Week 9, Day 2: List Tools, Two Lists Together, and Lists in Functions

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-09` folder, notebook, a pen

---

## Hello again, my friend

Yesterday you made lists, read items by index, looped over them and built them with `append`. Today you'll learn the other tools in the list toolbox: putting items **in the middle**, **removing** them, **finding** them, and **sorting** them. Then two big ideas: two lists that work **together** (questions and answers!), and functions that take a whole list. And at the end, an old promise from Week 5: a sheep counter that knows **which** sheep is missing.

## Yesterday, today, tomorrow

- **Yesterday:** lists, indexes from 0, changing items, `for` over a list, `in`, `append`, `len`/`sum`/`min`/`max`, `choice` and `shuffle`.
- **Today:** `insert`, `remove`, `pop`, `index`, `count`; `sort`, `sorted`, `reverse`; loops with `range(len(...))`; **parallel lists**; lists as **parameters** and **return values**; `not in`.
- **Tomorrow (Lab 9):** the **class marks analyser**, and Laila's sheep quiz, finished.

## Our story: Which one? (Programming, Chapter 42)

In Week 5, Zarak's sheep counter could tell Baba **how many** sheep were missing. One evening it said `1 missing`, and Baba had nodded, and gone straight up the hill in the dark, and come back twenty minutes later with Old Grey.

"How did you know it was Old Grey, Baba? The program only said one."

"I looked at the flock," said Baba. "Old Grey wasn't there."

"But there are forty-five of them!"

Baba shrugged, as if it were nothing. "I know their faces."

Zarak had thought about that for four weeks. The program knew **how many**. Baba knew **which**. Baba was still better than the program.

On Tuesday evening, he sat down next to Baba with his notebook.

"Baba, will you tell me their names? All of them?"

Baba looked at him for a long moment. Then he began. "Torn Ear. You know her. Spotty. Old Grey. Little One, the smallest lamb from last spring. Brownie. The Twins, but they each have a name: Gul and Bahar. Haji Sahib's ewe, the one we bought in 1987, her daughter's daughter: we call her Haji..."

It took nearly an hour. Zarak wrote every name in his notebook, in a long column. Forty-five names. Some sheep had two. Some names made Baba laugh, and he told the story behind them. Some made him go quiet.

When they finished, Zarak looked at the column and thought: *That's a list.*

> **Big question for you:** To Zarak's program, the flock was a number: 45. To Baba, it was forty-five faces, each with a name and a story. When we count people as numbers (students in a class, patients in a hospital, voters, customers), what do we lose? When is it right to see a number, and when must we see the names?

---

## Today's goals

1. Add items anywhere with `insert`; remove them with `remove` and `pop`.
2. Find items with `index` and `count`.
3. Sort a list with `sort` and `sorted`, and turn it around with `reverse`.
4. Loop over the **indexes** of a list with `range(len(...))`.
5. Use two **parallel lists** together: questions and answers.
6. Write functions that take a list and return a value or a new list.
7. Find which items are in one list but **not in** another.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `for i in range(len(questions)):` and `if sheep not in came_home:`

---

## Part 1: Adding and removing

Save as `Programming\Week-09\list-tools.py`.

```python
flock = ["Torn Ear", "Spotty", "Old Grey"]
```

| Method | What it does | Example | `flock` after |
|---|---|---|---|
| `append(x)` | add `x` at the **end** | `flock.append("Brownie")` | `[..., "Old Grey", "Brownie"]` |
| `insert(i, x)` | put `x` **at index `i`**; the rest move along | `flock.insert(0, "Little One")` | `["Little One", "Torn Ear", ...]` |
| `remove(x)` | remove the **first** `x` found | `flock.remove("Spotty")` | `"Spotty"` gone |
| `pop()` | remove the **last** item, and **return** it | `last = flock.pop()` | last item gone, and in `last` |
| `pop(i)` | remove the item at index `i`, and return it | `first = flock.pop(0)` | first item gone, and in `first` |

Try each one, and `print(flock)` after every line.

Two warnings:

- `flock.remove("Snowy")`, when there's no Snowy: `ValueError: list.remove(x): x not in list`. Check with `in` first:
  ```python
  if "Snowy" in flock:
      flock.remove("Snowy")
  ```
- `pop()` on an empty list: `IndexError: pop from empty list`.

---

## Part 2: Finding and counting

```python
marks = [72, 85, 49, 90, 85]

print(marks.index(85))    # 1  (the index of the FIRST 85)
print(marks.count(85))    # 2  (how many 85s)
```

`index` also gives a `ValueError` if the item isn't there (`100 is not in list`). Same rule: check with `in` first.

---

## Part 3: Sorting

```python
marks = [72, 85, 49, 90, 85]
marks.sort()
print(marks)                  # [49, 72, 85, 85, 90]

marks.sort(reverse=True)
print(marks)                  # [90, 85, 85, 72, 49]
```

`sort()` changes the list **itself**, like `shuffle`, and returns `None`. If you want to **keep** the original order and get a sorted copy, use the function `sorted()`:

```python
marks = [72, 85, 49]
in_order = sorted(marks)
print(marks)        # [72, 85, 49]  (unchanged)
print(in_order)     # [49, 72, 85]
```

| | `my_list.sort()` | `sorted(my_list)` |
|---|---|---|
| Changes the original? | **Yes** | No |
| Returns? | `None` | a **new**, sorted list |

`reverse()` turns a list back to front: `[49, 85, 72]` → `[72, 85, 49]`.

Text sorts in alphabetical order, but careful: **capital letters come before small letters**. `["zarak", "Imran", "Laila", "bibi"]` sorts to `['Imran', 'Laila', 'bibi', 'zarak']`. (Week 4 trick: keep names in one style, with `.lower()` or capitals at the start.)

> 💭 **Pause and think:** How would **you** sort 45 exam papers by marks, by hand? Many people pick the highest, put it on a new pile, then pick the highest of the rest... Others take one paper at a time and slide it into the right place in the pile. Both work. Which is faster? In Week 11, you'll write these sorting methods yourself, and **measure** which is faster. For now, `sort()` does it for you.

---

## Part 4: Looping with indexes

`for name in flock:` gives you each **item**. But sometimes you also need its **position**. Then loop over the indexes, with `range(len(...))`:

```python
days = ["Mon", "Tue", "Wed"]
for i in range(len(days)):
    print(i + 1, days[i])
```

```
1 Mon
2 Tue
3 Wed
```

`len(days)` is 3, so `range(3)` gives 0, 1, 2: exactly the indexes. `days[i]` is the item at that position. (We print `i + 1` because people count from 1.)

You also need indexes to **change** every item:

```python
prices = [100, 250, 80]
for i in range(len(prices)):
    prices[i] = prices[i] * 2
print(prices)       # [200, 500, 160]
```

This does **not** work:

```python
for p in prices:
    p = p * 2       # changes p, a copy of the item, not the list
```

`p` is just a variable holding a copy of each item. Changing `p` doesn't touch the list. To change the list, use its index.

---

## Part 5: Two lists together (parallel lists)

Laila's quiz needs questions **and** answers. Keep them in two lists, in the **same order**, so that `answers[i]` is the answer to `questions[i]`:

```python
questions = [
    "How many legs do 7 sheep have?",
    "Baba has 45 animals. 12 are goats. How many are sheep?",
    "A sheep eats 2 kg of grass a day. How many kg in a week?",
    "5 pens with 6 sheep in each. How many sheep?",
    "30 lambs are shared equally between 3 farmers. How many each?",
]
answers = [28, 33, 14, 30, 10]
```

| i | `questions[i]` | `answers[i]` |
|---|---|---|
| 0 | How many legs do 7 sheep have? | 28 |
| 1 | Baba has 45 animals... | 33 |
| 2 | A sheep eats 2 kg... | 14 |
| ... | ... | ... |

These are called **parallel lists** **[N1]**: two lists, side by side, joined by the index.

Now, how to shuffle? If we shuffle `questions`, the answers no longer match! Instead, we shuffle a list of **indexes**, and use each index for **both** lists:

Save as `Programming\Week-09\sheep-quiz.py`:

```python
import random

questions = [
    "How many legs do 7 sheep have?",
    "Baba has 45 animals. 12 are goats. How many are sheep?",
    "A sheep eats 2 kg of grass a day. How many kg in a week?",
    "5 pens with 6 sheep in each. How many sheep?",
    "30 lambs are shared equally between 3 farmers. How many each?",
]
answers = [28, 33, 14, 30, 10]

order = list(range(len(questions)))
random.shuffle(order)

score = 0
for i in order:
    reply = int(input(questions[i] + " "))
    if reply == answers[i]:
        print("  Correct!")
        score += 1
    else:
        print(f"  Not quite. The answer is {answers[i]}.")

print(f"You got {score} out of {len(questions)}.")
```

`list(range(len(questions)))` makes the list `[0, 1, 2, 3, 4]`. We shuffle **that**, maybe to `[2, 1, 3, 4, 0]`. Then the loop asks question 2, then 1, then 3... and always checks against the answer with the **same** index. The pairs never come apart.

The one rule of parallel lists: **whenever you add, remove or move an item in one list, do the same in the other.** If they get out of step, every answer after that point is wrong. (In Week 12, you'll learn a way to keep each question and its answer **together** in one place, so they can never get out of step.)

---

## Part 6: Lists in functions

A whole list can be an argument, and a function can return a list.

```python
def average(numbers):
    """Return the average of a list of numbers (not empty)."""
    return sum(numbers) / len(numbers)


def above(numbers, limit):
    """Return a NEW list of the numbers bigger than limit."""
    result = []
    for n in numbers:
        if n > limit:
            result.append(n)
    return result


marks = [72, 85, 49, 90]
avg = average(marks)
print(f"Average: {avg}")                    # 74.0
print(f"Above average: {above(marks, avg)}")  # [85, 90]
```

`above` builds a brand new list inside, and returns it: the **filter** **[N2]** pattern. Start empty, loop, append the ones you want, return.

### A surprise: lists are shared

In Week 7, a function couldn't change a number in the main program. A list is different:

```python
def add_lamb(flock):
    flock.append("Lamb")

my_flock = ["Torn Ear"]
add_lamb(my_flock)
print(my_flock)          # ['Torn Ear', 'Lamb']
```

The function changed the **main program's** list! When you pass a list, the function gets the **same** list, not a copy. So `append`, `remove`, `sort` and changing `list[i]` inside a function all change the original.

Rule for now: if a function's job is to **change** a list, that's fine, but say so in its docstring. If it's meant to **look** at a list, don't change it: build and return a new one, like `above`.

---

## Part 7: Which sheep is missing?

Now the promise from Week 5. Morning: the names of the sheep that went out. Evening: the names of those that came home. Which are missing? The ones **in** the first list but **not in** the second.

`not in` is the opposite of `in`: `"Old Grey" not in came_home` is `True` if Old Grey isn't in the list.

Save as `Programming\Week-09\which-sheep.py`:

```python
# which-sheep.py: who went out, who came home, who is missing
# Written by Zarak, Week 9

went_out = ["Torn Ear", "Spotty", "Old Grey", "Little One", "Brownie"]

came_home = []
name = input("Name of a sheep that came home (or 'done'): ")
while name != "done":
    if name not in went_out:
        print(f"  {name} didn't go out this morning! Check the spelling.")
    elif name in came_home:
        print(f"  {name} is already counted.")
    else:
        came_home.append(name)
        print(f"  {name} is home. ({len(came_home)} of {len(went_out)})")
    name = input("Name of a sheep that came home (or 'done'): ")

missing = []
for sheep in went_out:
    if sheep not in came_home:
        missing.append(sheep)

if len(missing) == 0:
    print("All home! Baba can rest.")
else:
    print(f"Missing ({len(missing)}): {missing}")
```

Test: type `Spotty`, `Little One`, `Spotty` (again!), `Torn Ear`, `Snowy`, `Brownie`, `done`.

```
Missing (1): ['Old Grey']
```

Look at what the program now catches: a sheep counted **twice**, a name that didn't go out, and **which** sheep is missing. Week 5's counter could do none of these.

---

## Summary (read twice)

- `insert(i, x)` puts `x` at index `i`. `remove(x)` removes the first `x` (check `in` first). `pop()` removes and **returns** the last item; `pop(i)` the item at `i`.
- `index(x)` gives the position of the first `x`; `count(x)` how many there are.
- `my_list.sort()` sorts the list itself (returns `None`); `sort(reverse=True)` for biggest first. `sorted(my_list)` returns a **new** sorted list. `reverse()` turns it back to front. Capitals sort before small letters.
- `for i in range(len(my_list)):` loops over the indexes; use `my_list[i]`. Use indexes to **change** items.
- **Parallel lists:** `answers[i]` belongs to `questions[i]`. Shuffle a list of **indexes**, not the lists.
- Functions can take a list and return a value or a **new** list (filter pattern).
- A list passed to a function is **shared**: changes inside change the original.
- `x not in my_list` is `True` if `x` isn't there.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Tried `insert`, `remove`, `pop()`, `pop(0)`, printing after each; saw the `ValueError` for a missing item.
- [ ] Used `index` and `count`.
- [ ] Sorted with `sort()`, `sort(reverse=True)` and `sorted()`; saw capitals sort first.
- [ ] Looped with `range(len(...))`; doubled every price using indexes.
- [ ] Wrote `sheep-quiz.py` with parallel lists and a shuffled order.
- [ ] Wrote `average` and `above`; saw that `add_lamb` changes the original list.
- [ ] Wrote `which-sheep.py`; it found Old Grey, and caught the double count and the stranger.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Ask "does it change the list, or return a new one?"** For every list tool, know the answer: `append`, `insert`, `remove`, `sort`, `reverse` and `random.shuffle` **change** the list and return `None`. `sorted`, `len`, `sum`, `min`, `max` **return** something and leave the list alone. Mixing them up (`marks = marks.sort()`) is one of the most common list bugs: suddenly `marks` is `None`.

## Study tip

**Make a method card.** On a small card, write every list method from today, with a three-word description and one example: `insert(i, x)`: put at position. Keep it next to your keyboard this week. By Friday, you won't need it.

---

## Revision questions

1. `nums = [5, 3, 8]`. Write the list after each of these, one after the other: `nums.append(1)`, `nums.insert(0, 9)`, `nums.remove(8)`, `x = nums.pop()`. What is `x`?
2. What's the difference between `marks.sort()` and `sorted(marks)`?
3. What's wrong with `marks = marks.sort()`?
4. Why does this **not** change the list? How do you fix it?
   ```python
   for p in prices:
       p = p + 10
   ```
5. What are parallel lists? Why must you shuffle a list of indexes, not the questions?
6. What does this print?
   ```python
   def evens(numbers):
       result = []
       for n in numbers:
           if n % 2 == 0:
               result.append(n)
       return result

   print(evens([3, 4, 7, 10, 12]))
   ```
7. What does `["b", "C", "a"]` look like after `.sort()`? Why?

## Homework

1. Write `top3.py`: ask for marks until `-1`, then print the **three highest** marks, highest first. (Hint: `sorted(marks, reverse=True)`, then the items at indexes 0, 1, 2. What if fewer than 3 marks were entered?)
2. Write `remove-all.py`: a function `remove_all(items, x)` that **returns a new list** with every `x` taken out. Test: `remove_all([1, 2, 1, 3, 1], 1)` → `[2, 3]`.
3. Add 5 of **your own** questions (with answers) to `sheep-quiz.py`. Keep the lists parallel!

---

## Connections: how today links to everything else

- **Yesterday:** lists, indexes, `append`, `for` over a list.
- **Week 5:** the sheep counter that could only count. Today's `which-sheep.py` knows **who**.
- **Week 7:** functions with parameters and `return`. Now a parameter can be a whole list. And Week 7's scope rule has an exception: lists are shared.
- **Tomorrow (Lab 9):** the class marks analyser, with every tool from today; and Laila's full quiz.
- **Week 11:** you'll write `sort` **yourself**, and search lists in clever ways.
- **Week 12:** **dictionaries**, a better way to keep a question with its answer than parallel lists.

## End of Programming, Chapter 42

That night, Zarak typed all forty-five names into `went_out`. Then he called Baba over and ran `which-sheep.py`.

"Baba, pretend it's evening. Tell me the names as they come through the gate."

Baba sat down, closed his eyes, and began to list them, in the order they usually came home: the old ewes first, then the young ones, the lambs last, running. Zarak typed each one.

When Baba stopped, Zarak typed `done`.

`Missing (2): ['Bahar', 'Little One']`

Baba opened his eyes. "Bahar always comes with her sister. And Little One..." He thought. "Little One I forgot. She's so small."

"The program didn't forget."

Baba looked at the screen for a long time. Then he reached into his pocket and took out the bag of stones, and put it on the table next to the laptop.

"Forty-five stones," he said. "Every stone, a sheep. But the stones don't have names." He tapped the screen gently, over `Little One`. "This one knows their names."

It was the first time Baba had ever said the computer could do something the stones couldn't.

---

## A word for you before you sleep

Today your lists got powerful: they can grow and shrink in the middle, sort themselves, work in pairs, and travel into functions. And you kept a promise from four weeks ago: a counter that knows **which** sheep is missing, not just how many. That's the difference between data and information you learned in ICT Week 1: "1 missing" is data; "Little One is missing" is something Baba can **act** on.

---

## Notes (hard words explained)

- **[N1] Parallel lists:** two (or more) lists where the items at the same index belong together, like `questions[i]` and `answers[i]`.
- **[N2] Filter:** a pattern that makes a new list containing only the items that pass a test (e.g. only marks above the average).
- **`not in`:** the opposite of `in`; `True` when the item is **not** in the list (or text).
