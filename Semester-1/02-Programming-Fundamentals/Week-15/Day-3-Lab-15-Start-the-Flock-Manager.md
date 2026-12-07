# Programming Week 15, Day 3: Lab 15: Start the Flock Manager

**Type:** Lab (plan, then build the first part)
**Time:** about 2 hours 30 minutes
**You need:** Thonny, Notepad, your `toolbox.py`, notebook, a pen, and (for Part 1) someone at home to talk to

---

## Hello, programmer

Today is the first day of your **final project**: the **Flock Manager**, a program for Baba that knows every animal in the flock by name, remembers every evening, and never says "all home" when one is still on the hill. It brings together everything from fifteen weeks: functions, lists, dictionaries, strings, files, errors and tests.

You won't finish it today. Today you **plan** it (yesterday's lesson) and build its **foundation**: the flock file, the tools to load, save, add and remove animals, the tests, and the menu. Next week you build the evening count, the history and the reports on top, and hand it in.

## Yesterday, today, tomorrow

- **Yesterday:** decomposition: requirements, structure charts, data design, stubs, build order.
- **Today (Lab 15):** the Flock Manager's `plan.txt`; `flock.csv`; `flock_tools.py` with tests; `flock_manager.py` version 1.
- **Tomorrow:** 25 practice exercises on recursion and decomposition.
- **Next week:** the Flock Manager, finished; and the final test.

## Our story: The second evening (Programming, Chapter 73)

On Wednesday evening, Zarak made tea again, and sat with Baba on the charpai with his notebook.

He read out last night's list. *Who is missing, by name. Remember every evening. Who goes missing most. Add a lamb. Take away one that's sold. Never say all home when one is missing.*

Baba listened with his eyes closed. "Yes. That's right."

"Is there anything else, Baba?"

Baba thought. "When Haji Sahib asks me how many goats I have, I count on my fingers. The machine should tell me. Goats, sheep and lambs, separately."

Zarak wrote it down. **7. How many of each kind.**

"And it should be simple," Baba said. "Numbers to press. Not long words. My eyes are old, and my English is older."

**8. Simple menu. Short words. Numbers.**

Then Baba opened his eyes, and said something Zarak hadn't expected.

"And the stones stay."

"Baba?"

"Your machine is clever. But machines break. The light goes. The battery dies." He patted his waistcoat pocket, where the bag of stones always was. "The stones never need charging. I'll count with both. If they agree, good. If they don't, one of them is wrong, and we find out which."

Zarak smiled, and wrote it at the bottom of the page: **The stones stay. Two ways of counting: if they disagree, look harder.**

It was, he realised, exactly what Sir Rahim had said about tests.

> **Big question for you:** Baba trusts the program, but not completely. He'll keep counting with his stones too, and compare. Is that a sign of distrust, or of wisdom? When is it good to have two different ways to check the same thing, in programs, in banks, in hospitals, in your own life?

---

## Today's goals

1. Write the Flock Manager's **plan**: requirements, structure chart, data design and build order.
2. Make `flock.csv` with all 45 animals.
3. Build `flock_tools.py`: load and save the flock, add, find and remove animals, count and show them, with stubs for next week.
4. Test every tool in `test_flock_tools.py`.
5. Build `flock_manager.py` version 1: a menu that works, with "coming in Week 16" where the rest will go.
6. Upload the project to GitHub.

---

## Step 0: Typing warm-up: the flock (15 minutes)

Today's typing is the flock itself. Make a new folder, `Programming\Flock-Manager`. This one isn't inside a week folder, because the project lives across two weeks. Open **Notepad** and type Baba's 45 animals, exactly like this, one per line:

```
name,kind
Torn Ear,sheep
Spotty,sheep
Old Grey,sheep
Brownie,sheep
Gul,sheep
Bahar,sheep
Haji,sheep
Badshah,sheep
Rani,sheep
Moti,sheep
Sona,sheep
Chandi,sheep
Cloud,sheep
Patches,sheep
Dusty,sheep
Moon,sheep
Star,sheep
Honey,sheep
Ginger,sheep
Smoky,sheep
Bell,sheep
Sleepy,sheep
Noisy,sheep
Shy One,sheep
Long Legs,sheep
Short Tail,sheep
Grandma,sheep
Pebble,sheep
Kala,goat
Big Horn,goat
Beard,goat
Jumper,goat
Tora,goat
Malang,goat
Shano,goat
Socks,goat
Thief,goat
Nibbles,goat
Stripe,goat
Pari,goat
Little One,lamb
Twinkle,lamb
Button,lamb
Tiny,lamb
Dot,lamb
```

28 sheep, 12 goats and 5 lambs: the same 45 as in Week 1. Save it in `Flock-Manager` as `flock.csv` (**Save as type: All files**). Don't worry about mistakes as you type: today's program will **find** them for you.

---

## Part 1: Requirements (20 minutes)

Make a new file in Notepad, `plan.txt`, in the `Flock-Manager` folder. Start it like this, with Baba's list from Chapters 72 and 73:

```
THE FLOCK MANAGER: PLAN
For Baba. Written by Zarak, Week 15.

REQUIREMENTS
Must have:
 1. Say WHO is missing in the evening, by name, not just how many.
 2. Remember every evening, in a file.
 3. Show which animals go missing most often.
 4. Add a new animal (a lamb is born, or one is bought).
 5. Remove an animal (sold, or died).
 6. NEVER say "all home" when one is missing.
 7. Show how many sheep, goats and lambs there are.
 8. A simple menu: numbers, short words.
 9. Never crash, and never lose data (power cuts, typing mistakes).
Nice to have:
 10. (ask your own user: see below)
 11.

The stones stay. Two ways of counting: if they disagree, look harder.
```

Number 9 isn't Baba's. It's yours: a programmer's promise, from Week 14.

**Now be Mamu.** Sit with someone at home (your father, mother, a grandparent, an uncle, anyone who looks after animals, a shop, or a house), with your notebook, not the computer. Tell them what the Flock Manager will do. Then ask: "If it was yours, what **one more thing** would you want it to do?" Write their answers as numbers 10 and 11. They're your **nice to haves**: you'll build one of them next week, if there's time.

---

## Part 2: Structure chart (15 minutes)

On paper first, then copied into `plan.txt`. Here's the plan for both weeks. The boxes marked `*` are next week's.

```
                         flock_manager.py (the menu)
                                    |
    +---------------+---------------+---------------+---------------+
    |               |               |               |               |
show the flock  evening count*   history*       new animal      animal gone
    |               |               |               |               |
show_flock     ask_number      read_evenings*   add_animal     remove_animal
    |          find_animal     missing_most*        |               |
count_by_kind  record_evening*                  save_flock      find_animal
                                                                save_flock

           and at the start: load_flock (which uses add_animal)
```

Notice that `find_animal` and `save_flock` appear **more than once**. That's one of the best signs of a good plan: one small tool, written once, tested once, used in many places.

---

## Part 3: Data design (15 minutes)

Two files. Write both into `plan.txt`, with examples:

```
DATA
flock.csv: one line per animal, sorted by name.
  name,kind
  Bahar,sheep
  Kala,goat
  Little One,lamb
  In Python: a dictionary, name -> kind. {"Bahar": "sheep", ...}
  Kinds: sheep, goat, lamb. Names: no commas, no two the same.

evenings.csv (Week 16): one line per evening, added, never rewritten.
  date,out,home,missing
  2026-12-14,46,46,
  2026-12-15,46,45,Torn Ear
  2026-12-16,46,44,Torn Ear;Little One
  The missing names are joined with ; (a name can't have a comma).
  In Python: a list of [date, out, home, list of missing names].
```

Why a **dictionary** for the flock? Because we always ask about an animal **by name** (is Spotty in the flock? what kind is Kala?), and a dictionary answers that instantly (Week 12). Why can't two animals have the same name? Because then "Gul is missing" would be no help at all. (Remember the two Guls in Chapter 56?)

Why is `evenings.csv` only ever **added to**? Because it's a history, like Baba's book. Nobody tears out old pages.

---

## Part 4: Build order (5 minutes)

Last part of the plan:

```
BUILD ORDER
Week 15: flock.csv; load_flock, save_flock (round trip test);
         add_animal, find_animal, remove_animal (tests);
         count_by_kind, show_flock; the menu, choices 1, 4, 5, 6.
Week 16: record_evening, read_evenings; the evening count (choice 2);
         missing_most and the history (choice 3); a nice to have;
         final tests; hand it to Baba.
```

Save `plan.txt`. That's the house drawn, with numbers along every wall. Now, the bricks.

---

## Part 5: The tools (35 minutes)

In Thonny, make `flock_tools.py` in the `Flock-Manager` folder. Type it all, reading every docstring as you go:

```python
# flock_tools.py: the functions for Baba's Flock Manager
# Written by Zarak, Week 15

KINDS = ["sheep", "goat", "lamb"]


# ----- The flock file -----

def load_flock(filename):
    """Load the flock from a CSV file with the header name,kind.
    Return two things: a dictionary of name -> kind, and a list of the
    bad lines that were skipped (like "line 4: Spotty,horse")."""
    flock = {}
    bad_lines = []
    with open(filename) as f:
        f.readline()                       # the header
        line_number = 1
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                name, kind = line.split(",")
                add_animal(flock, name, kind)
            except ValueError:
                bad_lines.append(f"line {line_number}: {line}")
    return flock, bad_lines


def save_flock(flock, filename):
    """Save the flock to a CSV file, sorted by name.
    Return True if it worked, False if the file couldn't be written."""
    try:
        with open(filename, "w") as f:
            f.write("name,kind\n")
            for name in sorted(flock):
                f.write(f"{name},{flock[name]}\n")
        return True
    except PermissionError:
        print(f"  WARNING: can't save {filename}. Is it open in another program? Close it!")
        return False


# ----- Changing the flock -----

def add_animal(flock, name, kind):
    """Add one animal to the flock and return its name, neatly written.
    Raise ValueError if the name is empty, has a comma, is already used,
    or the kind isn't one of KINDS."""
    name = name.strip().title()
    kind = kind.strip().lower()
    if name == "":
        raise ValueError("the name is empty")
    if "," in name:
        raise ValueError("a name can't have a comma in it")
    if name in flock:
        raise ValueError(f"there is already an animal called {name}")
    if kind not in KINDS:
        raise ValueError(f"the kind must be sheep, goat or lamb, not '{kind}'")
    flock[name] = kind
    return name


def find_animal(flock, typed):
    """Return the flock's own spelling of a typed name, ignoring capitals
    and spaces at the ends. Raise ValueError if there's no such animal."""
    typed = typed.strip().lower()
    for name in flock:
        if name.lower() == typed:
            return name
    raise ValueError(f"there is no animal called '{typed}' in the flock")


def remove_animal(flock, typed):
    """Take one animal out of the flock (sold, or died). Return its name.
    Raise ValueError if there's no such animal."""
    name = find_animal(flock, typed)
    del flock[name]
    return name


# ----- Looking at the flock -----

def count_by_kind(flock):
    """Return a dictionary of kind -> how many, with every kind in KINDS."""
    counts = {}
    for kind in KINDS:
        counts[kind] = 0
    for name in flock:
        counts[flock[name]] += 1
    return counts


def show_flock(flock):
    """Print the flock, kind by kind, with the names in order."""
    counts = count_by_kind(flock)
    print(f"  Baba's flock: {len(flock)} animals")
    for kind in KINDS:
        names = []
        for name in sorted(flock):
            if flock[name] == kind:
                names.append(name)
        print(f"  {kind.title()} ({counts[kind]}): {', '.join(names)}")


# ----- Coming in Week 16 -----

def record_evening(filename, day, went, came, missing):
    """Add one evening to the evenings file: date,out,home,missing names."""
    pass


def read_evenings(filename):
    """Return every evening in the file as a list of [date, out, home, missing names]."""
    return []


def missing_most(evenings):
    """Return a dictionary of name -> how many evenings it was missing."""
    return {}
```

Read it as a builder would:

- **`load_flock` uses `add_animal`.** Every line from the file goes through **the same checks** as an animal typed in the menu: no empty names, no commas, no twins, only the three kinds. One set of rules, in one place. If a check fails, `add_animal` raises `ValueError`, and `load_flock` catches it and keeps the line in `bad_lines` (Week 14's pattern).
- **`add_animal` cleans before it checks.** `"  torn ear "` becomes `"Torn Ear"`, and `"GOAT"` becomes `"goat"`. So `torn ear` and `Torn Ear` count as the **same** name, and can't both be added.
- **`find_animal` is forgiving.** Baba can type `little one`, `LITTLE ONE` or ` Little One `, and it finds `Little One`. But it doesn't guess: `Litle One` raises `ValueError`. A program that guessed wrong would be worse than one that asks again.
- **`count_by_kind` starts every kind at 0**, so the answer always has all three kinds, even when there are no goats. (Then `show_flock` can never meet a `KeyError`.)
- **Three stubs** at the bottom, for next week. They already have their names, parameters and docstrings: the string between the pegs.

> 💭 **Pause and think:** `add_animal` refuses a second "Gul", even though there really could be two sheep with the same name in a real flock. Is the program being too strict, or is it protecting Baba? What should Baba do if a new lamb looks just like Gul? (Hint: Chapter 56.)

---

## Part 6: The tests (20 minutes)

Before the menu, test the tools. Make `test_flock_tools.py`:

```python
# test_flock_tools.py: tests for the Flock Manager's tools
# Written by Zarak, Week 15

from flock_tools import (load_flock, save_flock, add_animal, find_animal,
                         remove_animal, count_by_kind)

# ----- add_animal -----
flock = {}
assert add_animal(flock, "torn ear", "sheep") == "Torn Ear"
assert add_animal(flock, "  Kala ", "GOAT") == "Kala"
assert flock == {"Torn Ear": "sheep", "Kala": "goat"}
for name, kind in [("", "sheep"), ("   ", "goat"), ("Torn Ear", "sheep"),
                   ("TORN EAR", "lamb"), ("Moti", "horse"), ("Gul,Bahar", "sheep")]:
    try:
        add_animal(flock, name, kind)
        assert False, f"add_animal({name}, {kind}) should raise ValueError"
    except ValueError:
        pass
assert len(flock) == 2, "a refused animal must not be added"

# ----- find_animal and remove_animal -----
assert find_animal(flock, "torn ear") == "Torn Ear"
assert find_animal(flock, " KALA ") == "Kala"
try:
    find_animal(flock, "Snowy")
    assert False, "find_animal should raise ValueError for Snowy"
except ValueError:
    pass
assert remove_animal(flock, "kala") == "Kala"
assert flock == {"Torn Ear": "sheep"}
try:
    remove_animal(flock, "Kala")
    assert False, "Kala is gone: removing her again should raise ValueError"
except ValueError:
    pass

# ----- count_by_kind -----
assert count_by_kind({}) == {"sheep": 0, "goat": 0, "lamb": 0}
assert count_by_kind({"Gul": "sheep", "Bahar": "sheep", "Tiny": "lamb"}) == \
    {"sheep": 2, "goat": 0, "lamb": 1}

# ----- save and load: the round trip -----
flock = {"Gul": "sheep", "Bahar": "sheep", "Kala": "goat", "Little One": "lamb"}
save_flock(flock, "test-flock.csv")
loaded, bad_lines = load_flock("test-flock.csv")
assert loaded == flock
assert bad_lines == []

# ----- a flock file with mistakes -----
with open("test-bad-flock.csv", "w") as f:
    f.write("name,kind\n")
    f.write("Gul,sheep\n")
    f.write("Spotty,horse\n")
    f.write("Old Grey\n")
    f.write("\n")
    f.write("gul,sheep\n")
    f.write("Kala,goat\n")
loaded, bad_lines = load_flock("test-bad-flock.csv")
assert loaded == {"Gul": "sheep", "Kala": "goat"}, loaded
assert bad_lines == ["line 3: Spotty,horse", "line 4: Old Grey",
                     "line 6: gul,sheep"], bad_lines

print("All flock tests passed.")
```

- A `\` at the end of a line means "this line carries on below". (Inside brackets, like the `import` and the lists, you don't need it.)
- The bad file has a wrong kind, a missing comma, an empty line, and a **twin** (`gul` after `Gul`). The twin is caught by `add_animal`'s "already an animal called" check, inside `load_flock`.
- `assert len(flock) == 2` checks that **refusing** an animal changes nothing (Lab 14's lesson).

Run it: `All flock tests passed.` If not, read the `AssertionError`'s line, and what it got instead. Fix the **tool**, not the test (unless the test itself has a typing mistake).

---

## Part 7: The menu (25 minutes)

Now `flock_manager.py`, the part Baba sees:

```python
# flock_manager.py: Baba's Flock Manager, version 1
# Written by Zarak, Week 15, for Baba

import os
from flock_tools import (KINDS, load_flock, save_flock, add_animal,
                         remove_animal, show_flock)

FLOCK_FILE = "flock.csv"
PROBLEMS_FILE = "flock-problems.txt"

# ----- Start: load the flock -----
if not os.path.exists(FLOCK_FILE):
    print(f"I can't find {FLOCK_FILE}. Make it in Notepad first (see the lab).")
    flock = {}
else:
    flock, bad_lines = load_flock(FLOCK_FILE)
    print(f"Loaded {len(flock)} animals from {FLOCK_FILE}.")
    if len(bad_lines) > 0:
        print(f"WARNING: {len(bad_lines)} line(s) had mistakes and were skipped:")
        with open(PROBLEMS_FILE, "a") as f:
            for bad in bad_lines:
                print("   ", bad)
                f.write(bad + "\n")
        print(f"They are saved in {PROBLEMS_FILE}. Fix them in Notepad.")

# ----- The menu -----
while True:
    print()
    print("===== BABA'S FLOCK MANAGER =====")
    print("1. Show the flock")
    print("2. Evening count")
    print("3. History")
    print("4. A new animal (a lamb is born, or one is bought)")
    print("5. An animal has gone (sold, or died)")
    print("6. Close")
    choice = input("Choice: ").strip()

    if choice == "1":
        show_flock(flock)

    elif choice == "2" or choice == "3":
        print("  Coming in Week 16!")

    elif choice == "4":
        name = input("  Name: ")
        kind = input(f"  Kind ({', '.join(KINDS)}): ")
        try:
            name = add_animal(flock, name, kind)
        except ValueError as e:
            print(f"  Sorry, {e}. Nothing was added.")
        else:
            save_flock(flock, FLOCK_FILE)
            print(f"  Welcome, {name}! The flock is now {len(flock)}.")

    elif choice == "5":
        typed = input("  Which animal? ")
        try:
            name = remove_animal(flock, typed)
        except ValueError as e:
            print(f"  Sorry, {e}.")
        else:
            save_flock(flock, FLOCK_FILE)
            print(f"  Khuda hafiz, {name}. The flock is now {len(flock)}.")

    elif choice == "6":
        print("Everything is saved. Shab bakhair, Baba!")
        break

    else:
        print("  Please choose 1 to 6.")
```

- The menu is **short**, because the tools do the work. Choices 4 and 5 are the Week 14 pattern: `try` the tool; `except ValueError as e` shows the tool's own reason; `else` saves.
- The flock is saved **straight after every change**, so a power cut loses nothing (Week 13).
- If `flock.csv` has mistakes, the bad lines are shown **and** saved to `flock-problems.txt`. Why does that matter here? Because the next save rewrites `flock.csv` **without** them, and an animal would silently disappear from Baba's records (Lab 14's lesson).
- Choices 2 and 3 are in the menu already, so Baba can see what's coming, and so next week you only fill them in.

---

## Part 8: Test it like Baba (15 minutes)

Run `flock_manager.py` and do each of these. Write what happens in your notebook:

| # | Do this | Expected |
|---|---|---|
| 1 | Start it | `Loaded 45 animals from flock.csv.` (If it says fewer, the warning shows **your** typing mistakes from Step 0. Fix them in Notepad, delete `flock-problems.txt`, start again.) |
| 2 | Choice `1` | 45 animals: `Sheep (28): Badshah, Bahar, Bell, ...`, `Goat (12): ...`, `Lamb (5): Button, Dot, Little One, Tiny, Twinkle` |
| 3 | `4`, name `gulgul`, kind `lamb` | `Welcome, Gulgul! The flock is now 46.` |
| 4 | `4`, name `spotty`, kind `sheep` | `Sorry, there is already an animal called Spotty. Nothing was added.` |
| 5 | `4`, name `Eid`, kind `horse` | `Sorry, the kind must be sheep, goat or lamb, not 'horse'. Nothing was added.` |
| 6 | `4`, name: just press Enter | `Sorry, the name is empty. Nothing was added.` |
| 7 | `5`, `snowy` | `Sorry, there is no animal called 'snowy' in the flock.` |
| 8 | `5`, `HAJI` | `Khuda hafiz, Haji. The flock is now 45.` |
| 9 | `2`, then `7`, then `6` | `Coming in Week 16!`, then `Please choose 1 to 6.`, then goodbye |
| 10 | Start it again, choice `1` | still 45: Gulgul is there, Haji isn't. It **remembered** |

Open `flock.csv` in Notepad: the animals are now in **alphabetical** order (`save_flock` sorts them), with `Gulgul,lamb` among them and no Haji. Then put Haji back with choice 4 (sheep), so the flock is ready for next week. (You'll keep Gulgul.)

Last: **upload** the `Flock-Manager` folder to your `programming-fundamentals` repository on GitHub, with the message `Start the Flock Manager: plan, tools, tests and menu`. Include `plan.txt`, `flock.csv`, both `.py` files and the test file.

---

## Extension challenges

1. **Rename an animal.** Baba decides "Thief" is unkind, and wants to call her "Clever". Write `rename_animal(flock, old, new)`, which raises `ValueError` if the old name isn't there, or the new name is already used or empty. (Hint: `find_animal` for the old name; then `add_animal` for the new one, with the same kind; **then** `del` the old one. Why in that order?) Test it, and add it to the menu.
2. **A lamb grows up.** A lamb becomes a sheep after about a year. Write `grow_up(flock, typed)`, which changes a **lamb** to a **sheep**, and raises `ValueError` if the animal isn't a lamb. Test it.
3. **The stones' check.** At the start of `show_flock`, add an `assert` that `len(flock)` equals the sum of `count_by_kind(flock)`'s values. It should never fail. When **could** it fail? (What if someone typed `Goat` in `flock.csv`? Try it. Which function stops that from happening?)
4. **Your nice to have.** Look at numbers 10 and 11 in `plan.txt`. Write its stub now: name, parameters, docstring. Add it to the structure chart.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 2 | `plan.txt`: requirements (including two from your own user), structure chart, data design for both files, build order |
| 1 | `flock.csv` with all 45 animals (and any typing mistakes found and fixed) |
| 2 | `load_flock` and `save_flock`: bad lines skipped and returned with line numbers; the round trip works |
| 2 | `add_animal`, `find_animal`, `remove_animal` clean, check and raise `ValueError` with clear messages; refusing changes nothing |
| 2 | `test_flock_tools.py` passes, using its own test files; the menu passes all 10 tests in Part 8 |
| 1 | Clean code (names, docstrings, constants, stubs for Week 16); uploaded to GitHub |

---

## Checklist: tick when done

- [ ] 15 minutes typing: `flock.csv` with 45 animals.
- [ ] `plan.txt`: requirements (with my own user's two), structure chart, data design, build order.
- [ ] `flock_tools.py` made, with three stubs for next week.
- [ ] All flock tests pass.
- [ ] `flock_manager.py`: all 10 tests in Part 8 done; Haji put back.
- [ ] Uploaded to GitHub.
- [ ] (Extra) At least one challenge.

## Skill tip

**One rule, one place.** Today, the rules for a good animal (a name, no comma, no twin, a real kind) live in **one** function, `add_animal`, and both the menu **and** the file loader use it. If Baba starts keeping donkeys, you change `KINDS`, and **everything** follows. Whenever you find yourself writing the same check twice, stop: make it a function, and call it from both places.

## Study tip

**Read your plan before you code.** Next week, before you open Thonny, open `plan.txt` and read it, every time. Tick off what's done. If you've changed your mind about something, change the plan **first**, then the code. A plan that's out of date is worse than no plan, because it lies to you.

---

## Connections: how today links to everything else

- **Week 1:** Baba's first counting program, and the 45 animals. **Week 9:** `which-sheep.py` and the names. **Week 12:** dictionaries, and the two Guls.
- **Week 13:** CSV files, saving after every change. **Week 14:** bad lines kept safe, `raise`, `try`/`except`/`else`, tests with their own files.
- **Yesterday:** requirements, structure charts, data design, stubs, build order: all used today.
- **ICT Week 15:** computers and society. A program that a real person depends on brings real responsibility: "never say all home when one is missing".
- **Next week:** the evening count, the history, and the finished Flock Manager.

## End of Programming, Chapter 73

That night, a little after eleven, there was a noise from the animal shed: not the usual shuffling, but a high, thin bleat that nobody had heard before.

Baba was already pulling on his chaddar. Zarak followed him with the torch.

In the straw, next to Rani, was a lamb, wet and shaking, trying to stand on four legs that didn't yet agree with each other. Rani was licking it. Baba knelt down, looked, and nodded.

"A girl. Healthy." He sat back on his heels. "Forty-six."

By the time they came back in, everyone was awake. Shahzeb, half asleep in his blanket, wanted to know the lamb's name.

"You choose," said Baba.

Shahzeb didn't even think. "Gulgul."

Laila groaned. "That means **biscuit**, in Shahzeb language."

"Then she is Gulgul," said Baba firmly.

Zarak opened the laptop. Baba watched him start the Flock Manager, choose 4, and type `gulgul` and `lamb`.

`Welcome, Gulgul! The flock is now 46.`

Baba read it slowly, moving his lips. Then he reached into his waistcoat pocket, took out the bag of stones, and from the windowsill, where he kept a few spare, he chose one more: a small white one. He dropped it into the bag.

"Forty-six," he said, and patted the laptop, and then the bag. "Now both of them know."

---

## A word for you

Today you started the most important program of your first semester. You didn't start with code: you started with the person it's for, a list of what they need, a drawing of the parts, and the shape of the data. Then you laid the foundation, and tested every brick. Programs that matter are built this way: slowly at first, then surely. Next week, the walls go up. And somewhere, there's a real person who will use what you're making. Never forget them while you work.

---

## Notes (hard words explained)

- **Final project:** one bigger program that uses everything you've learned, built over two weeks and marked as part of your course.
- **Foundation:** in building, the strong part under the ground that holds everything up. In a program: the data design and the basic tools that everything else uses.
- **Stub:** a function with its name, parameters and docstring, but only a placeholder inside (Day 2). Today's three stubs wait for Week 16.
- **`\` at the end of a line:** tells Python the line carries on below. Not needed inside brackets.
- **Alphabetical order:** the order of a dictionary in Urdu or English: by the first letter, then the second, and so on. `sorted()` gives names in this order (capitals first, so keep names in the same style).
