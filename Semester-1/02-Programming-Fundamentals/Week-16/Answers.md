# Programming Week 16: Answers

> **Stop!** Open this only after you've finished the work (or the test) and stopped the timer. For the final project, your program may look different from Zarak's and still be excellent: what matters is that it meets the requirements, passes its tests, survives the attacks, and helps its user.

---

## Final project: the finished Flock Manager

Here is Zarak's finished project, after Days 1 and 2, for you to compare with yours. Every line has been run, and all the tests pass.

**One extra fix** (from Day 2, Part 1): an animal must never be called `Unknown`, or Baba's "I don't know" and a real animal would be mixed up. So `add_animal` has one more check (`if name == UNKNOWN: raise ...`), and there's one more test. Because `load_flock` uses `add_animal`, the rule works for the file too. One rule, one place.

### flock_tools.py

```python
# flock_tools.py: the functions for Baba's Flock Manager
# Written by Zarak, Weeks 15 and 16

import os

KINDS = ["sheep", "goat", "lamb"]
UNKNOWN = "Unknown"        # for a missing animal Baba can't name yet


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
    Raise ValueError if the name is empty, has a comma, is UNKNOWN,
    is already used, or the kind isn't one of KINDS."""
    name = name.strip().title()
    kind = kind.strip().lower()
    if name == "":
        raise ValueError("the name is empty")
    if "," in name:
        raise ValueError("a name can't have a comma in it")
    if name == UNKNOWN:
        raise ValueError(f"'{UNKNOWN}' is kept for animals nobody can name")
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


# ----- The evenings -----

def record_evening(filename, day, went, came, missing):
    """Add one evening to the evenings file: date,out,home,missing names.
    The missing names are joined with ; and the file is made if it's new."""
    if not os.path.exists(filename):
        with open(filename, "w") as f:
            f.write("date,out,home,missing\n")
    with open(filename, "a") as f:
        f.write(f"{day},{went},{came},{';'.join(missing)}\n")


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


def counted_on(evenings, day):
    """Return True if there is already an evening for this day."""
    for evening in evenings:
        if evening[0] == day:
            return True
    return False


def ask_missing(flock, how_many):
    """Ask for the names of how_many missing animals, one at a time.
    Only names in the flock are accepted, each one only once.
    ? means "I don't know which one" and is saved as UNKNOWN. Return the list."""
    missing = []
    while len(missing) < how_many:
        typed = input(f"  Missing animal {len(missing) + 1} of {how_many} (? if you don't know): ")
        if typed.strip() == "?":
            missing.append(UNKNOWN)
            continue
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


# ----- History and reports -----

def latest_per_day(evenings):
    """Return the evenings with only the LAST count of each day, in date order."""
    latest = {}
    for evening in evenings:
        latest[evening[0]] = evening
    result = []
    for day in sorted(latest):
        result.append(latest[day])
    return result


def missing_most(evenings):
    """Return a dictionary of name -> how many evenings it was missing.
    UNKNOWN is not counted: it isn't a name."""
    counts = {}
    for day, went, came, missing in evenings:
        for name in missing:
            if name != UNKNOWN:
                counts[name] = counts.get(name, 0) + 1
    return counts


def show_history(evenings, how_many):
    """Print the last how_many evenings."""
    if len(evenings) == 0:
        print("  No evenings counted yet.")
        return
    for day, went, came, missing in evenings[-how_many:]:
        if len(missing) == 0:
            print(f"  {day}: {went} out, {came} home, all home")
        else:
            print(f"  {day}: {went} out, {came} home, MISSING: {', '.join(missing)}")


def show_wanderers(counts):
    """Print how often each animal went missing, with a bar of stars,
    and which one to watch."""
    if len(counts) == 0:
        print("  Nobody has ever gone missing. Shabash, Baba!")
        return
    most = ""
    for name in sorted(counts):
        print(f"  {name:12}{counts[name]:3} {'*' * counts[name]}")
        if most == "" or counts[name] > counts[most]:
            most = name
    print(f"  Watch {most}: missing {counts[most]} time(s).")


def last_missing(evenings, name):
    """Return the last date name was missing, or "" if never."""
    last = ""
    for day, went, came, missing in evenings:
        if name in missing:
            last = day
    return last
```

### flock_manager.py

```python
# flock_manager.py: Baba's Flock Manager, version 3: finished
# Written by Zarak, Weeks 15 and 16, for Baba

import os
from datetime import date
from toolbox import ask_number, ask_yes_no
from flock_tools import (KINDS, load_flock, save_flock, add_animal,
                         remove_animal, show_flock, record_evening,
                         read_evenings, counted_on, ask_missing,
                         latest_per_day, missing_most, show_history,
                         show_wanderers, find_animal, last_missing)

FLOCK_FILE = "flock.csv"
EVENINGS_FILE = "evenings.csv"
PROBLEMS_FILE = "flock-problems.txt"
HISTORY_DAYS = 7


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


def history():
    """Show the last evenings, and who goes missing most."""
    evenings = latest_per_day(read_evenings(EVENINGS_FILE))
    print(f"  {len(evenings)} evening(s) counted. The last {HISTORY_DAYS}:")
    show_history(evenings, HISTORY_DAYS)
    print()
    print("  Who goes missing most:")
    show_wanderers(missing_most(evenings))


def when_last_missing(flock):
    """Ask for an animal, and say when it was last missing."""
    typed = input("  Which animal? ")
    try:
        name = find_animal(flock, typed)
    except ValueError as e:
        print(f"  Sorry, {e}.")
        return
    evenings = latest_per_day(read_evenings(EVENINGS_FILE))
    day = last_missing(evenings, name)
    if day == "":
        print(f"  {name} has never been missing.")
    else:
        print(f"  {name} was last missing on {day}.")


# ----- Start: load the flock -----
if not os.path.exists(FLOCK_FILE):
    print(f"I can't find {FLOCK_FILE}. Make it in Notepad first (see Lab 15).")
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
    print("7. When was an animal last missing?")
    choice = input("Choice: ").strip()

    if choice == "1":
        show_flock(flock)

    elif choice == "2":
        evening_count(flock)

    elif choice == "3":
        history()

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

    elif choice == "7":
        when_last_missing(flock)

    else:
        print("  Please choose 1 to 7.")
```

### test_flock_tools.py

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
        assert False, f"add_animal({name!r}, {kind!r}) should raise ValueError"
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

from flock_tools import latest_per_day, missing_most, last_missing, UNKNOWN

# ----- latest_per_day -----
twice = [["2026-12-15", 46, 44, ["Torn Ear", "Gul"]],
         ["2026-12-14", 46, 46, []],
         ["2026-12-15", 46, 45, ["Torn Ear"]]]
assert latest_per_day(twice) == [["2026-12-14", 46, 46, []],
                                 ["2026-12-15", 46, 45, ["Torn Ear"]]]
assert latest_per_day([]) == []

# ----- missing_most -----
evenings = [["2026-12-14", 46, 46, []],
            ["2026-12-15", 46, 45, ["Torn Ear"]],
            ["2026-12-16", 46, 44, ["Torn Ear", "Little One"]],
            ["2026-12-17", 46, 45, [UNKNOWN]]]
assert missing_most(evenings) == {"Torn Ear": 2, "Little One": 1}
assert missing_most([]) == {}

# ----- last_missing -----
assert last_missing(evenings, "Torn Ear") == "2026-12-16"
assert last_missing(evenings, "Gulgul") == ""

try:
    add_animal({}, "unknown", "sheep")
    assert False, "no animal may be called Unknown"
except ValueError:
    pass

print("All Day 2 tests passed.")
```

Running it:
```
All flock tests passed.
All Week 16 tests passed.
All Day 2 tests passed.
```

### Questions from Days 1 and 2

- **Day 1, Part 3: why `if names != ""`?** Because `"".split(";")` is `['']`, a list with one empty name. Without the check, every "all home" evening would come back with a missing animal called `""`: ghost data, with no error.
- **Day 1, Part 6: why can't "all home" be printed by mistake?** It's printed in only one place, inside `if came == went:`. Any other count goes to `ask_missing`, which won't finish until it has exactly `went - came` real, different names (or `?`).
- **Day 2, Part 2: why does a dictionary keep the last count of each day?** A key can have only one value. When the same date comes again, `latest[day] = evening` replaces the old evening with the new one.
- **Day 2, Part 6: attack 4.** `?` twice gives `MISSING: Unknown, Unknown`. Two `Unknown`s are allowed because they're two different animals Baba couldn't name, and it's still not "all home".
- **Your own nice to have:** check it has a tool in `flock_tools.py` with a docstring and tests, a menu choice, and a line in `how-to-use.txt`.

---

## Day 3: Revision answers

### Quick-fire

1. `Rs 500`
2. Always `str` (text). Use `int(input(...))`, or better, a crash-proof `ask_number` (Week 14).
3. `3`, `2` and `16` (`**` first: 2³ = 8, then × 2).
4. It checked `mark >= 50` first, and 85 is more than 50, so it stopped there with a C. Check the **biggest** first: `if mark >= 80` → A, `elif mark >= 65` → B, `elif mark >= 50` → C, `else` F.
5. `True`. `5 > 3 and 2 > 4` is `True and False`, which is `False`; `not False` is `True`.
6. It stops when its condition becomes `False` (or at a `break`). A **sentinel** is a special value that means "stop", like `0` or `done`.
7. `[2, 5, 8]` (11 isn't included).
8. `break` leaves the loop completely; `continue` skips the rest of this round and goes on to the next.
9. `print` only **shows** the answer on the screen; `return` **gives it back** to the line that called the function, so it can be stored, used in a calculation or tested. Only a returned value can be used in a calculation.
10. A variable made inside a function. It exists only while the function runs, and the main program can't see it.
11. `4 4` (the list is `[1, 2, 3, 4]`).
12. `"une"`, `"BUNER"` and `['a', 'b', 'c']`.
13. A string can't be changed after it's made: `word[0] = "b"` is an error. You make a **new** string instead, like `"b" + word[1:]` or `word.replace(...)`.
14. A **sorted** list. At most about **10** steps for 1,000 items, because each step halves what's left (1,000 → 500 → 250 → ... → 1).
15. At the **end** of the list. Each pass carries the biggest remaining number to its place, like a bubble rising.
16. `2 0`
17. `"w"` wipes the file and writes it fresh; `"a"` keeps everything and adds to the end. Opening a file that doesn't exist for reading raises `FileNotFoundError`.
18. Only when **no** exception happened in the `try` block.
19. When `x` is 5: nothing. When `x` is 0: `AssertionError: too small`, and the program stops. A function should `raise` when there's no honest answer it can return (an empty list's average, a sale of more than you have).
20. `n == 0` (return 1). A stub is a function with its name, parameters and docstring, but only a placeholder inside, so the program can run before it's finished.

### Warm-up 1: weather.py

```python
# weather.py: Celsius to Fahrenheit, with a word
# Written by Zarak, Week 16

COLD = 10
HOT = 30

celsius = float(input("Temperature in C: "))
fahrenheit = celsius * 9 / 5 + 32
if celsius < COLD:
    word = "Cold"
elif celsius > HOT:
    word = "Hot"
else:
    word = "Nice"
print(f"{fahrenheit:.1f} F: {word}")
```
`25` → `77.0 F: Nice`; `-5` → `23.0 F: Cold`; `35.5` → `95.9 F: Hot`. (To make it crash-proof, use `ask_float` from Week 14.)

### Warm-up 2: odd-sum.py

```python
# odd-sum.py: add up the odd numbers from 1 to n
# Written by Zarak, Week 16

from toolbox import ask_number

n = ask_number("n (1 to 100): ", 1, 100)
total = 0
count = 0
for number in range(1, n + 1, 2):
    total += number
    count += 1
print(f"{count} odd numbers, total {total}")
```
`10` → `5 odd numbers, total 25` (1 + 3 + 5 + 7 + 9). `range(1, n + 1, 2)` starts at 1 and jumps by 2, so it only meets odd numbers. (Without your toolbox, write the `while True` / `try` loop from Week 14.)

### Warm-up 3: vowels.py

```python
def is_vowel(ch):
    """Return True if ch is a vowel (a, e, i, o, u), small or capital."""
    return ch.lower() in "aeiou"


def count_vowels(text):
    """Return how many vowels are in text."""
    count = 0
    for ch in text:
        if is_vowel(ch):
            count += 1
    return count


assert count_vowels("Buner University") == 6
assert count_vowels("") == 0
assert count_vowels("rhythm") == 0
```
`Buner University`: u, e, U, i, e, i = **6** (`y` isn't in `"aeiou"`).

### Warm-up 4: marks-check.py

```python
marks = [55, 72, 40, 91, 66]
average = sum(marks) / len(marks)
above = 0
for mark in marks:
    if mark > average:
        above += 1
print(f"Average: {average:.1f}")
print("Highest:", max(marks))
print("Above the average:", above)
print("Biggest first:", sorted(marks, reverse=True))
```
```
Average: 64.8
Highest: 91
Above the average: 3
Biggest first: [91, 72, 66, 55, 40]
```

### Warm-up 5: word-count.py

```python
def word_count(text):
    """Return a dictionary of word -> how many times it appears."""
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts


counts = word_count("The cat and the hat and the bat")
for word in sorted(counts):
    print(word, counts[word])
```
```
and 2
bat 1
cat 1
hat 1
the 3
```
`lower()` first, so `The` and `the` are the same word.

### Warm-up 6: score.py

```python
def parse_score(text):
    """Turn "7/10" into (7, 10). Raise ValueError if it isn't a real score."""
    parts = text.split("/")
    if len(parts) != 2:
        raise ValueError(f"'{text}' is not like 7/10")
    got = int(parts[0])
    out_of = int(parts[1])
    if out_of < 1 or got < 0 or got > out_of:
        raise ValueError(f"'{text}' is not a real score")
    return got, out_of


assert parse_score("7/10") == (7, 10)
assert parse_score("0/5") == (0, 5)
for bad in ["7", "11/10", "a/10", "5/0", "-1/10"]:
    try:
        parse_score(bad)
        assert False, f"parse_score({bad}) should raise ValueError"
    except ValueError:
        pass
```
`"a/10"` needs no check of its own: `int("a")` raises `ValueError` by itself (Week 14's `parse_time`).

---

## Day 4: Final test answers

### Section A (1 mark each)

1. (b) 2. (b) 3. (a) 4. (b) 5. (b) 6. (c) 7. (b) 8. (b) 9. (b) 10. (b)

(Q2: `Buner` is 5, the space 1, `University` 10. Q4: `y = x` doesn't copy: both names point to the **same** list, so `x` has 4 items.)

### Section B (3 marks each)

**11.** `PES 3`. (2 for `PES`, 1 for the `3`)
`range(4, -1, -2)` gives 4, 2, 0: `word[4]` is `P`, `word[2]` is `E`, `word[0]` is `S`.

**12.** (1 for the three names in alphabetical order, 1 for the right counts, 1 for the last line)
```
Asad 2
Gul 3
Hina 1
3
```

**13.** (1 for splitting into words, 1 for the first letter as a capital, 1 for the dots and returning)
```python
def initials(full_name):
    """Return the initials of a name, like "Z.K." for "zarak khan"."""
    letters = ""
    for part in full_name.split():
        letters += part[0].upper() + "."
    return letters
```
`split()` with no argument splits at **any** spaces and ignores extra ones, so `"  Miss   Saima Bibi "` works too.

**14.** (1 for "0, because...", 1 for each bug fixed)
It gives **0**. The first mark is 50, and `50 > 50` is `False`, so it isn't counted; then `return count` runs at the end of the **first** round, because it's indented inside the loop. Two bugs: `>` should be `>=`, and the `return` must be **outside** the loop.
```python
def count_pass(marks):
    """Return how many marks are 50 or more."""
    count = 0
    for m in marks:
        if m >= 50:
            count += 1
    return count
```

**15.** (1 for each line, with the explanation for the third)
```
4
zero
type
```
`"8" // 2` raises a `TypeError` (text can't be divided). `safe_div` only catches `ZeroDivisionError`, so the `TypeError` **travels up** out of the function to the loop's `try`, which catches it and prints `type`.

### Section C (5 marks each)

**16. (a)** (2 for the stack going down and up, 1 for 27)
```
power(3, 3) = 3 * power(3, 2)
                  power(3, 2) = 3 * power(3, 1)
                                    power(3, 1) = 3 * power(3, 0)
                                                      power(3, 0) = 1
                                    power(3, 1) = 3 * 1 = 3
                  power(3, 2) = 3 * 3 = 9
power(3, 3) = 3 * 9 = 27
```
**(b)** (1 for the explanation, 1 for the fix)
`exp` goes -1, -2, -3... and **never reaches 0**, so it ends in a `RecursionError`. Change the base case to `if exp <= 0:`. (Also good: raise a `ValueError` for a negative `exp`, with a docstring that says "exp must be 0 or more".)

**17.** Answers will differ. One good answer:

(a) (1 mark) *Must have:* 1. Add a repair: customer, phone, job, price, date in. 2. Mark a repair as collected, with the date. 3. Show the phones still waiting. 4. Show the money taken this month (collected repairs only). (Also good: never crash, save at once.) *Nice to have:* 5. Search by customer name.

(b) (2 marks: 1 for a clear tree from the menu down, 1 for at least five sensible function names)
```
                       repair-book.py (the menu)
                                  |
     +---------------+------------+-------------+---------------+
     |               |            |             |               |
 add repair     collected     waiting      month's money     (close)
     |               |            |             |
 ask_number     find_repair   load_repairs  load_repairs
 add_repair     mark_collected show_waiting money_in_month
 save_repairs   save_repairs

         and at the start: load_repairs
```

(c) (2 marks: 1 for the file with a header and two correct example lines, 1 for the Python shape with a reason)
```
repairs.csv
number,customer,phone,job,price,date_in,date_out
1,Hamid Sahib,Samsung A12,new screen,4500,2026-12-14,
2,Ghani Lala,Nokia 105,charging port,800,2026-12-15,2026-12-17
```
In Python: a **dictionary** of repair number → `[customer, phone, job, price, date_in, date_out]`, because each repair is found by its number (it's on the paper ticket Uncle gives the customer), and two customers can have the same name. `date_out` is empty until it's collected.

### Section D

**18. egg-count.py** (6 marks)
```python
# egg-count.py: Bibi's eggs for one week
# Written by Zarak, Week 16 (final test)

DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
MOST_EGGS = 30


def ask_eggs(prompt):
    """Ask until the user types a whole number from 0 to MOST_EGGS; return it."""
    while True:
        text = input(prompt).strip()
        try:
            eggs = int(text)
        except ValueError:
            print("  Please type a whole number.")
            continue
        if 0 <= eggs <= MOST_EGGS:
            return eggs
        print(f"  Please type a number from 0 to {MOST_EGGS}.")


eggs = []
for day in DAYS:
    eggs.append(ask_eggs(f"Eggs on {day}: "))

print()
best = 0
for i in range(len(DAYS)):
    print(f"{DAYS[i]} {eggs[i]:2} {'*' * eggs[i]}")
    if eggs[i] > eggs[best]:
        best = i
print(f"Total: {sum(eggs)} eggs")
print(f"Best day: {DAYS[best]} ({eggs[best]} eggs)")
```

| Mark | For |
|---|---|
| 1 | Two comment lines; the `DAYS` constant |
| 2 | `ask_eggs`: 1 for the range check, 1 for surviving words, empty input and decimals (`try`/`except ValueError`) |
| 1 | A loop over the days, filling a list |
| 2 | 1 for each day's line with stars and the total; 1 for the best day (the **first** biggest: `>`, not `>=`) |

Extra edges to test: just Enter; `2.5`; `31`; all seven days `0` (best day should be `Mon`, with 0 eggs: no crash).

**19. phone-book.py** (9 marks)
```python
# phone-book.py: the family phone book, kept in a file
# Written by Zarak, Week 16 (final test)

import os

BOOK_FILE = "contacts.csv"
PROBLEMS_FILE = "contacts-problems.txt"
NUMBER_LENGTH = 11


def add_contact(book, name, number):
    """Add a contact and return the name, neatly written.
    Raise ValueError if the name is empty or already used,
    or the number isn't exactly 11 digits."""
    name = name.strip().title()
    number = number.strip()
    if name == "":
        raise ValueError("the name is empty")
    if name in book:
        raise ValueError(f"{name} is already in the book")
    if not number.isdigit() or len(number) != NUMBER_LENGTH:
        raise ValueError(f"a number must be {NUMBER_LENGTH} digits, like 03001234567")
    book[name] = number
    return name


def load_book(filename):
    """Return the book (name -> number) from a CSV file, and a list of bad lines."""
    book = {}
    bad_lines = []
    if not os.path.exists(filename):
        return book, bad_lines
    with open(filename) as f:
        f.readline()
        line_number = 1
        for line in f:
            line_number += 1
            line = line.strip()
            if line == "":
                continue
            try:
                name, number = line.split(",")
                add_contact(book, name, number)
            except ValueError:
                bad_lines.append(f"line {line_number}: {line}")
    return book, bad_lines


def save_book(book, filename):
    """Save the book to a CSV file, sorted by name."""
    with open(filename, "w") as f:
        f.write("name,number\n")
        for name in sorted(book):
            f.write(f"{name},{book[name]}\n")


# ----- Tests -----
test_book = {}
assert add_contact(test_book, " laila ", "03331234567") == "Laila"
assert test_book == {"Laila": "03331234567"}
for name, number in [("Laila", "03009999999"), ("", "03331234567"),
                     ("Gul", "0333-123"), ("Gul", "0333123456")]:
    try:
        add_contact(test_book, name, number)
        assert False, f"add_contact({name}, {number}) should raise ValueError"
    except ValueError:
        pass

# ----- Main program -----
book, bad_lines = load_book(BOOK_FILE)
if len(bad_lines) > 0:
    with open(PROBLEMS_FILE, "a") as f:
        for bad in bad_lines:
            print("WARNING:", bad, "skipped")
            f.write(bad + "\n")
print(f"Loaded {len(book)} contacts.")

while True:
    choice = input("a = add, f = find, q = quit: ").strip().lower()
    if choice == "a":
        name = input("  Name: ")
        number = input("  Number: ")
        try:
            name = add_contact(book, name, number)
        except ValueError as e:
            print(f"  Sorry, {e}.")
        else:
            save_book(book, BOOK_FILE)
            print(f"  Saved {name}.")
    elif choice == "f":
        name = input("  Name: ").strip().title()
        if name in book:
            print(f"  {name}: {book[name]}")
        else:
            print(f"  Sorry, {name} is not in the book.")
    elif choice == "q":
        print("Khuda hafiz!")
        break
    else:
        print("  Please type a, f or q.")
```

| Mark | For |
|---|---|
| 1 | Two comment lines; constants for both file names (and the number length) |
| 2 | `add_contact`: cleans name and number; raises for an empty name, a name already used, and a number that isn't exactly 11 digits (`isdigit` **and** `len`); adds and returns |
| 2 | `load_book`: no file → `{}` and `[]`; skips the header and empty lines; uses `add_contact` inside `try`, so every bad line is caught and recorded with its line number |
| 1 | `save_book`: the header and every contact, sorted |
| 1 | At least 3 `assert` tests, including one that checks the raise, on a **test** dictionary |
| 2 | The main program: warnings shown **and** appended to `contacts-problems.txt`; the count; `a` saves at once or says `Sorry, ...`; `f` works with any capitals; other keys get the message; `q` ends |

Extra edges to test: delete `contacts.csv` and start (`Loaded 0 contacts.`, no crash); an empty name; a number with a space or a dash; `f` with a name in capitals; a line with **two** commas in the file.

Why append the bad lines to `contacts-problems.txt`? Because the next `save_book` rewrites `contacts.csv` **without** them, and Imran's number would be lost for ever (Lab 14's lesson).

---

## Day 5: Your final mark

`final-grade.py` is in Day 5, with Zarak's scores (91.4, an A). Check yours by hand for **one** part: for example, add up your 12 best quizzes on paper, divide by 240, and multiply by 15. Does it match the program? (Two ways of counting: if they agree, you can trust them.)

| Total | Our practice grade |
|---|---|
| 80 or more | A |
| 65 to 79.9 | B |
| 50 to 64.9 | C |
| below 50 | F: talk to your teacher, and re-do your weakest weeks over the holiday before Semester 2 |

Whatever your grade: you built a real program for a real person. Shabash.
