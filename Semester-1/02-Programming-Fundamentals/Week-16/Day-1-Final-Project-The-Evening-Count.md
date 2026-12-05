# Programming Week 16, Day 1: Final Project: The Evening Count

**Type:** Final project (building day 1 of 2)
**Time:** about 2 hours
**You need:** Thonny, Notepad, your `Programming\Flock-Manager` folder from Lab 15, your `toolbox.py`, notebook

---

## Welcome to the last week, my friend

Sixteen weeks ago you typed `print(45)`. This week you finish a program that knows forty-six animals by name, remembers every evening, and tells a shepherd exactly who is still on the hill. Here's the plan for the week:

| Day | What |
|---|---|
| **Day 1 (today)** | Final project: the **evening count**: who's missing, saved every evening |
| **Day 2** | Final project: **history and reports**; watch your user; hand it in |
| **Day 3** | Final revision: Weeks 1 to 15 |
| **Day 4** | **The final test** |
| **Day 5** | Mark it, work out your final grade, look back, and celebrate |

Today there are no new Python ideas. Everything you need, you already know. Today is about **using** it, carefully, on something real.

## Yesterday, today, tomorrow

- **Last week:** recursion; decomposition; the Flock Manager's plan, `flock_tools.py`, tests and menu.
- **Today:** `record_evening`, `read_evenings`, `counted_on` and `ask_missing`, with tests; the evening count in the menu; the first real evening at the gate.
- **Tomorrow:** the history, "who goes missing most", what watching Baba teaches you, and handing the project in.

## Our story: The first evening (Programming, Chapter 76)

On Monday evening, Zarak carried a stool out to the gate, and put the laptop on it.

The sun was low over the hill. Baba stood by the gatepost, as he had stood every evening for forty years, with the bag of stones in his hand. Laila sat on the wall to watch. Shahzeb sat on Laila.

"Ready, Baba?"

"I'm always ready," said Baba. "Are **you**?"

Zarak chose 2. `How many went out this morning?` He typed `46`.

The first animals came round the corner of the path. Baba began to move stones from his right hand to his left, one for each animal through the gate, his lips moving. Zarak counted too, with his fingers on the edge of the stool.

Gulgul came last, as always, running.

"Forty-five," said Baba.

"Forty-five," said Zarak, and typed it. `How many came home this evening?` `45`.

`1 missing! Which ones?`

`Missing animal 1 of 1:`

Zarak looked at Baba. Baba was already looking at the flock in the pen, his eyes moving from animal to animal, the way Zarak's eyes moved along a line of code looking for a mistake.

"Torn Ear," said Baba. "She's not here."

Zarak typed it. `MISSING: Torn Ear`. `Saved in evenings.csv.`

Baba was already walking back up the path with his stick. Zarak ran after him with the torch.

They found her twenty minutes later, in a hollow below the big rock, eating the last green grass of the year as if nothing in the world was wrong. Baba put his hand on her back and said something to her in Pashto that Zarak didn't catch, and walked her home.

At the gate, Baba stopped by the laptop. The screen had gone dark. He tapped a key, the way he'd seen Zarak do, and it woke up, with the menu waiting.

"Tomorrow," he said, "it will remember that she was missing today?"

"Tomorrow, and next year, Baba. It's in the file."

Baba nodded. "Good. Because she's done this before. I want to know how often." He looked at the screen. "Can it tell me that?"

"Tomorrow," said Zarak.

> **Big question for you:** The program didn't find Torn Ear. Baba did, with his eyes, his legs and forty years of knowing his animals. What did the program actually do, then? What is a program good for, and what will always need a person?

---

## Today's goals

1. Re-read your plan, and see exactly what's left to build.
2. Write `record_evening` and `read_evenings`, and test them with a round trip.
3. Write `counted_on` and `ask_missing`.
4. Add the evening count to the menu, keeping Baba's most important requirement: **never say "all home" when one is missing**.
5. Test it like a real evening, and upload it.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `f.write(f"{day},{went},{came},{';'.join(missing)}\n")`

---

## Part 1: Read the plan (10 minutes)

Open `plan.txt` from the `Flock-Manager` folder (Lab 15). Read the whole thing, slowly. Then, next to each requirement, write `DONE`, `TODAY` or `TOMORROW`:

```
 1. Say WHO is missing in the evening, by name.          TODAY
 2. Remember every evening, in a file.                   TODAY
 3. Show which animals go missing most often.            TOMORROW
 4. Add a new animal.                                    DONE (Week 15)
 5. Remove an animal.                                    DONE (Week 15)
 6. NEVER say "all home" when one is missing.            TODAY
 7. Show how many sheep, goats and lambs.                DONE (Week 15)
 8. A simple menu: numbers, short words.                 DONE (Week 15)
 9. Never crash, never lose data.                        EVERY DAY
```

Then run `test_flock_tools.py`. It must still say `All flock tests passed.` before you change anything. (Always start from something that works.)

Re-read the **data design** for `evenings.csv` too. Today you build exactly what it says:

```
date,out,home,missing
2026-12-14,46,46,
2026-12-15,46,45,Torn Ear
2026-12-16,46,44,Torn Ear;Little One
```

---

## Part 2: Saving an evening (15 minutes)

In `flock_tools.py`, add `import os` under the comment lines at the top (and change the second comment to `Weeks 15 and 16`). Then **replace** the three stubs at the bottom ("Coming in Week 16") with real functions, starting with this one:

```python
# ----- The evenings -----

def record_evening(filename, day, went, came, missing):
    """Add one evening to the evenings file: date,out,home,missing names.
    The missing names are joined with ; and the file is made if it's new."""
    if not os.path.exists(filename):
        with open(filename, "w") as f:
            f.write("date,out,home,missing\n")
    with open(filename, "a") as f:
        f.write(f"{day},{went},{came},{';'.join(missing)}\n")
```

- The header is written only when the file is **new**: the same pattern as `save_score` in Week 15 and `log_sale` in Week 13.
- Then the evening is **appended**: the history is only ever added to, never rewritten. Nobody tears pages out of Baba's book.
- `';'.join(missing)` (Week 10) turns `["Torn Ear", "Little One"]` into `Torn Ear;Little One`. And for an empty list, `';'.join([])` is `""`, so an evening with everyone home ends with a comma and nothing after it: `2026-12-14,46,46,`. That's exactly the data design.

---

## Part 3: Reading the evenings back (15 minutes)

```python
def read_evenings(filename):
    """Return every evening in the file as a list of
    [date, out, home, list of missing names]. Bad lines are skipped with a warning."""
    evenings = []
    if not os.path.exists(filename):
        return evenings
    with open(filename) as f:
        f.readline()                       # the header
        line_number = 1
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                day, went, came, names = line.split(",")
                missing = []
                if names != "":
                    missing = names.split(";")
                evenings.append([day, int(went), int(came), missing])
            except ValueError:
                print(f"  WARNING: line {line_number} of {filename} skipped: {line}")
    return evenings
```

You've written this shape many times (`read_sales`, `load_scores`). One new trap: **why `if names != ""`?** Try this in the Shell:

```python
>>> "".split(";")
['']
```

Splitting empty text gives a list with **one empty name** in it, not an empty list! Without the `if`, every "all home" evening would come back with one missing animal called `""`, and Baba's history would be full of ghosts. That's the kind of bug only a **test** will find, because nothing crashes.

`read_evenings` can just **warn** about bad lines (like `read_sales` in Lab 14), because it only reads the file and never rewrites it, so nothing can be lost.

---

## Part 4: Test the evenings (15 minutes)

At the **bottom** of `test_flock_tools.py`, add:

```python
# ===== Week 16 =====
from flock_tools import record_evening, read_evenings, counted_on
import os

# ----- record and read: the round trip -----
if os.path.exists("test-evenings.csv"):
    os.remove("test-evenings.csv")
assert read_evenings("test-evenings.csv") == [], "no file yet"
record_evening("test-evenings.csv", "2026-12-14", 46, 46, [])
record_evening("test-evenings.csv", "2026-12-15", 46, 45, ["Torn Ear"])
record_evening("test-evenings.csv", "2026-12-16", 46, 44, ["Torn Ear", "Little One"])
evenings = read_evenings("test-evenings.csv")
assert evenings == [["2026-12-14", 46, 46, []],
                    ["2026-12-15", 46, 45, ["Torn Ear"]],
                    ["2026-12-16", 46, 44, ["Torn Ear", "Little One"]]], evenings
with open("test-evenings.csv") as f:
    lines = f.read().split("\n")
assert lines[0] == "date,out,home,missing"
assert lines[1] == "2026-12-14,46,46,"
assert lines[3] == "2026-12-16,46,44,Torn Ear;Little One"

# ----- counted_on -----
assert counted_on(evenings, "2026-12-15") == True
assert counted_on(evenings, "2026-12-17") == False
assert counted_on([], "2026-12-15") == False

print("All Week 16 tests passed.")
```

- `os.remove` deletes a file. Here it deletes only the **test** file, so every run starts fresh (otherwise the evenings would pile up, run after run, and the test would fail the second time). Never point it at real data.
- The test checks the evenings **and** the exact lines in the file. The second check catches mistakes in the **file format** that a round trip alone would miss.
- Note the first test: the empty list `[]` must come back as `[]`, not `['']`. That's Part 3's ghost, caught.

It won't run yet: `counted_on` doesn't exist. (A failing test first, then the code: Week 14!) Add it to `flock_tools.py`:

```python
def counted_on(evenings, day):
    """Return True if there is already an evening for this day."""
    for evening in evenings:
        if evening[0] == day:
            return True
    return False
```

Run the tests:

```
All flock tests passed.
All Week 16 tests passed.
```

---

## Part 5: Asking who is missing (15 minutes)

This is requirement 6, Baba's most important: **never say "all home" when one is missing.** So if the numbers don't match, the program must not let Baba skip the names. It asks for exactly as many names as are missing, and accepts only real animals, each only once.

```python
def ask_missing(flock, how_many):
    """Ask for the names of how_many missing animals, one at a time.
    Only names in the flock are accepted, each one only once. Return the list."""
    missing = []
    while len(missing) < how_many:
        typed = input(f"  Missing animal {len(missing) + 1} of {how_many}: ")
        try:
            name = find_animal(flock, typed)
        except ValueError as e:
            print(f"  Sorry, {e}. Try again.")
            continue
        if name in missing:
            print(f"  You already said {name}.")
        else:
            missing.append(name)
    return missing
```

- `find_animal` from Lab 15 does the hard part: `torn ear`, `TORN EAR` and ` Torn Ear ` all become `Torn Ear`, and `Snowy` raises `ValueError`. One rule, one place.
- The loop ends only when the list is full, so Baba can't say "2 missing" and then name only one.

Leave the `missing_most` stub at the bottom as it is. It's tomorrow's job.

---

## Part 6: The evening count in the menu (20 minutes)

In `flock_manager.py`, change the second comment to `version 2: the evening count` and `Weeks 15 and 16`. Then change the imports at the top:

```python
import os
from datetime import date
from toolbox import ask_number, ask_yes_no
from flock_tools import (KINDS, load_flock, save_flock, add_animal,
                         remove_animal, show_flock, record_evening,
                         read_evenings, counted_on, ask_missing)

FLOCK_FILE = "flock.csv"
EVENINGS_FILE = "evenings.csv"
PROBLEMS_FILE = "flock-problems.txt"
```

(Copy `toolbox.py` into the `Flock-Manager` folder. It needs `ask_number` from Week 14 and `ask_yes_no` from Week 7.)

Now add a function **above** `# ----- Start: load the flock -----`. It uses the tools, and talks to Baba:

```python
def evening_count(flock):
    """Ask for the evening count, find out who is missing, and save it."""
    today = str(date.today())
    if counted_on(read_evenings(EVENINGS_FILE), today):
        if not ask_yes_no("  Today is already counted. Count again?"):
            return
    went = ask_number("  How many went out this morning? ", 0, len(flock))
    came = ask_number("  How many came home this evening? ", 0, went)
    missing = []
    if came == went:
        print(f"  All {came} home. Shab bakhair, Baba!")
    else:
        how_many = went - came
        print(f"  {how_many} missing! Which ones?")
        missing = ask_missing(flock, how_many)
        print(f"  MISSING: {', '.join(missing)}")
    record_evening(EVENINGS_FILE, today, went, came, missing)
    print(f"  Saved in {EVENINGS_FILE}.")
```

And in the menu, replace choice 2's "Coming in Week 16!":

```python
    elif choice == "2":
        evening_count(flock)

    elif choice == "3":
        print("  Coming on Day 2!")
```

Read `evening_count` against the requirements:

- **"All home" is printed in only one place**, and only when `came == went`. There is no other way to reach it. That's requirement 6, kept by the **shape** of the code.
- `ask_number(..., 0, went)`: more animals can't come home than went out. If Baba types 47, he's asked again: someone miscounted, and it's better to count again than to save a wrong evening.
- `went` can be from 0 to the size of the flock: some days, a sick animal stays in the shed.
- If today is already counted (maybe Laila counted earlier), Baba is asked before a second count is saved. (Tomorrow you'll decide what a second count **means**.)
- The evening is saved **straight away**, whatever happens next (power cuts!).

---

## Part 7: The first evening, at your desk (15 minutes)

Before Baba sees it, **you** are Baba. Delete `evenings.csv` if you have one. Run `flock_manager.py` and try each of these:

| # | Do this | Expected |
|---|---|---|
| 1 | `2`, then `46` and `46` | `All 46 home. Shab bakhair, Baba!` and `Saved in evenings.csv.` |
| 2 | `2` again | `Today is already counted. Count again? (y/n)`. Type `y` |
| 3 | `46`, then `48` | `Please type a number from 0 to 46.` Then `44` |
| 4 | Missing animal 1: `Torn ear` | accepted |
| 5 | Missing animal 2: `snowy`, then `torn ear` | `Sorry, there is no animal called 'snowy' in the flock. Try again.`, then `You already said Torn Ear.` |
| 6 | Missing animal 2: `little one` | `MISSING: Torn Ear, Little One` and `Saved in evenings.csv.` |
| 7 | `2`, then `n` | back to the menu, nothing saved |
| 8 | `forty-six` for "went out" | `Please type a whole number, like 0.` |

Then open `evenings.csv` in Notepad. You should see the header and two lines with today's date: one `46,46,` and one `46,44,Torn Ear;Little One`. Exactly the data design. (Tomorrow you'll make a practice file with a whole week of evenings in it.)

Finally, run `test_flock_tools.py` once more (everything still passes?), write `DONE` next to requirements 1, 2 and 6 in `plan.txt`, and upload the `Flock-Manager` folder to GitHub: `Add the evening count, with tests`.

> 💭 **Pause and think:** Requirement 6 is kept not by a test, and not by a message, but by the **shape** of the code: there's only one door to "all home", and it only opens when the numbers match. Can you think of rules in real life that are kept the same way, by how something is built, so that nobody can break them even by accident?

---

## Summary (read twice)

- **Re-read the plan** before you build; mark what's done; start from code whose tests pass.
- `record_evening`: header only for a new file, then **append**. `';'.join(missing)` makes `Torn Ear;Little One`, or `""` when nobody is missing.
- `read_evenings`: the usual shape, plus one trap: `"".split(";")` is `['']`, so check for empty text first.
- `os.remove` deletes a file: only for **test** files, so each test run starts fresh.
- `ask_missing` asks for exactly the right number of **real**, **different** names, using `find_animal`.
- `evening_count`: "all home" only when `came == went`; `ask_number` stops impossible counts; save at once.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Read `plan.txt`; marked every requirement DONE, TODAY or TOMORROW; the old tests still pass.
- [ ] `record_evening` and `read_evenings` written; saw `"".split(";")` give `['']`.
- [ ] Week 16 tests added; `counted_on` written; all tests pass.
- [ ] `ask_missing` written; never accepts a wrong or repeated name.
- [ ] `evening_count` in the menu; all 8 checks in Part 7 done; `evenings.csv` looks right in Notepad.
- [ ] `plan.txt` updated; uploaded to GitHub.

## Skill tip

**Make the wrong thing impossible, not just unlikely.** You could have kept requirement 6 by printing a warning ("Are you sure they're all home?"). Instead, the code simply has **no way** to print "all home" unless the numbers match, and no way to finish the count without the right number of names. When a mistake would really hurt someone, don't just warn about it: build the program so that the mistake can't happen.

## Study tip

**Explain your code to your user.** Tonight, show Baba (or whoever your user is) what happens when one is missing: the program asks "which ones?" and won't let them skip it. Explain it **without** any programming words. If you can explain what your program does in their language, you understand it properly. And watch their face: they'll tell you, without saying anything, whether it makes sense to them.

---

## Connections: how today links to everything else

- **Week 5:** the first sheep counter: how many went out, how many came home. Today, it knows **who**.
- **Week 7:** `ask_yes_no` in your toolbox. **Week 9:** `which-sheep.py`, names, `not in`. **Week 10:** `split` and `join`.
- **Week 13:** appending to a log; dates with `date.today()`. **Week 14:** crash-proof input, warnings for bad lines, tests with their own files.
- **Week 15:** the plan, the data design and the stubs, filled in today exactly as planned.
- **Tomorrow:** the history, "who goes missing most", and the most important test of all: watching Baba use it.

## End of Programming, Chapter 76

That night, Zarak couldn't sleep. He lay on his charpai, listening to the animals shifting in the shed, and thinking about the gate.

The program had worked. It had asked the right question at the right moment, and saved the answer. But it was Baba who had **known**. Baba had looked at forty-five animals in a pen in the dusk, and seen, in a few seconds, which one wasn't there.

Zarak got up, quietly, and opened the laptop at the table. He opened `evenings.csv` in Notepad.

```
date,out,home,missing
2026-12-14,46,45,Torn Ear
```

One line. The first line of the new book.

He thought of Baba's tin trunk, and the old book inside it, forty years of lines in faded pencil. *45. A grandson. Zarak.* And now this: a new book, started by the grandson, in a file that would never fade.

He closed the laptop, and went back to bed, and slept.

---

## A word for you before you sleep

Today you built the heart of your final project: a program that stands at the gate with a shepherd, asks the right question, refuses to be fooled, and remembers the answer for ever. Notice that it took no new Python at all. Everything came from the last fifteen weeks: input, loops, lists, strings, functions, files, errors, tests. That's what learning a skill feels like at the end: not knowing more tricks, but being able to use the ones you have, calmly, for something that matters.

---

## Notes (hard words explained)

- **`os.remove(filename)`:** deletes a file. Use it only on test files that your test made itself. A deleted file doesn't go to the Recycle Bin.
- **Ghost data:** wrong data that appears without any error (like a missing animal called `""`). Only tests find it, because nothing crashes.
- **Requirement:** something the user needs the program to do (Week 15). Today you ticked off three of them.
