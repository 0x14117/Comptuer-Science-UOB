# Programming Week 16, Day 2: Final Project: History, Reports and Hand-In

**Type:** Final project (building day 2 of 2, and hand-in)
**Time:** about 2 hours 30 minutes
**You need:** Thonny, Notepad, your `Flock-Manager` folder, notebook, and your **user** (Baba, or the person you chose) for 20 minutes

---

## Hello, programmer

Last day of building. Today the Flock Manager learns to look **back**: the last week of evenings, and which animals go missing most often. But first, you do the thing Sir Rahim said was worth ten weeks of lectures: you **watch your user** use what you've built, and you change the program because of what you see. Then you finish, check, attack, document and hand in.

## Yesterday, today, tomorrow

- **Yesterday:** the evening count: `record_evening`, `read_evenings`, `ask_missing`; never "all home" by mistake.
- **Today:** three changes from watching Baba; `latest_per_day`, `missing_most`, `show_history`, `show_wanderers`; your nice to have; the last attack; `how-to-use.txt`; hand-in.
- **Tomorrow:** revision for the final test.

## Our story: The dark evening (Programming, Chapter 77)

On Tuesday it rained all afternoon, and the flock came down the hill late, in the half dark, wet and crowded and pushing at the gate.

This time, Zarak had promised himself he would only **watch**. Baba would use the program himself. Zarak sat on the wall next to Laila, with his notebook, and kept his hands in his pockets.

Baba typed `2`, slowly, with one finger. Then `46`. He counted the animals in with his stones, and typed `44`.

`2 missing! Which ones?`

`Missing animal 1 of 2:`

Baba looked at the pen. In the dark and the rain, forty-four wet animals were pressed together, steaming. He couldn't see faces. He could hardly see colours.

"I don't know," he said. "That's why I'm counting!"

He typed `don't know`.

`Sorry, there is no animal called 'don't know' in the flock. Try again.`

`Missing animal 1 of 2:`

Baba looked at Zarak. Zarak, with great difficulty, kept his hands in his pockets and wrote in his notebook: **1. Baba doesn't always KNOW who is missing. The program won't let him go on.**

Laila slid off the wall. "Baba, I'll count them again, in the light, with the torch." She went into the pen, and came out five minutes later. "It's Bahar and Spotty. Both by the far wall, behind the others: I think they're in. Forty-six."

Baba pressed keys until he got back to the menu, chose 2 again, and the program asked: `Today is already counted. Count again? (y/n)`. He typed `y`, and `46`, and `46`.

`All 46 home. Shab bakhair, Baba!`

Zarak wrote: **2. Today was counted twice: first 44, then 46. Which one is true? The LAST one.**

Then Baba said, without looking up: "When was Bahar last missing? She's been strange this week."

Zarak wrote: **3. Baba wants to ask about ONE animal.**

Later, by the stove, Zarak showed Baba the three notes.

"Three things in ten minutes," Baba said. "And you never saw them at your desk."

"I was Baba at my desk," said Zarak. "But I was a Baba who always knows the answer."

Baba laughed, properly, for the first time in days. "Then you were a very bad Baba."

> **Big question for you:** At his desk, Zarak "was Baba", but a Baba who always knew the answer, never got wet, and never counted twice. Why is it so hard to imagine being someone else? What can you only learn by watching a real person, in their real place?

---

## Today's goals

1. Turn three things you **saw** into three changes in the program.
2. Write `latest_per_day`, `missing_most`, `show_history` and `show_wanderers`, with tests.
3. Add the history to the menu, and one **nice to have**.
4. Attack the finished program one last time.
5. Write `how-to-use.txt`, do the hand-in checklist, give it to your user, and write down what you saw.

---

## Step 0: Typing warm-up: a week of evenings (15 minutes)

To test a history, you need history. Close your Flock Manager, and in Notepad, **replace** everything in `evenings.csv` with this practice week (it's from before your program existed, so the dates are in the past):

```
date,out,home,missing
2026-11-23,46,46,
2026-11-24,46,45,Torn Ear
2026-11-25,46,46,
2026-11-26,46,44,Torn Ear;Little One
2026-11-27,46,45,Unknown
2026-11-27,46,45,Bahar
2026-11-28,46,46,
2026-11-29,46,45,Torn Ear
```

Look at the 27th: it was counted **twice**. The first time, Baba didn't know who was missing; the second time, he did. You'll see why that matters in Part 2.

---

## Part 1: Three things from watching (20 minutes)

**First, watch your own user.** Before you change anything, give your program to Baba (or whoever your user is) and ask them to do one evening count, and add one animal. **Don't help. Don't explain. Don't touch the keyboard.** Just watch, and write down every moment where they stop, frown, ask a question, or type something you didn't expect. Ten minutes is enough.

Your notes will be your own. Zarak's were these three, and today you'll make the same three changes:

**1. Sometimes Baba doesn't know who's missing.** In the dark, he knows the **number** from his stones, but not the names. The program must let him say "I don't know", without breaking requirement 6: the evening must still be saved as **not** all home.

At the top of `flock_tools.py`, under `KINDS`, add a constant:

```python
UNKNOWN = "Unknown"        # for a missing animal Baba can't name yet
```

In `ask_missing`, change the docstring, the `input` line, and add three lines before `try`:

```python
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
```

`?` is short (Baba's requirement 8: not much typing), and the prompt tells him about it. `Unknown` can be given more than once (two unknown animals are two `Unknown`s), and it's still a missing animal: the program still won't say "all home". (Could a real animal ever be called "Unknown"? `add_animal` would allow it. That's a problem to note in your plan, and the Answers suggest a fix.)

**2. A day counted twice: the last count is the true one.** Baba (or Laila) may count again, in the light, and get a better answer. The history must keep **both** lines (nobody tears out pages), but when we **report**, only the **last** count of each day should count. Part 2 does this.

**3. Baba wants to ask about one animal.** That's a **nice to have**, and a good one. Part 5 does it.

> 💭 **Pause and think:** None of these three were in the plan. All three came from ten minutes of watching. Your plan wasn't wrong; it just didn't know what it couldn't know. Is it a failure to change the plan, or is it the plan working?

---

## Part 2: The last count of each day (15 minutes)

Replace the `missing_most` stub at the bottom of `flock_tools.py` with a new section. First:

```python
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
```

- A dictionary with the **date** as the key (Week 12). When a date comes again, the later evening **replaces** the earlier one, because a key can only have one value. So at the end, each date holds its **last** count. The dictionary does the hard work for free.
- `sorted(latest)` puts the dates in order. Dates written as year-month-day sort correctly as text (Week 13).
- The **file** still has both lines. Only the **report** uses the last one.

---

## Part 3: Who goes missing most (20 minutes)

Then, under `latest_per_day`:

```python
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
```

Every one of these is a pattern you know:

- `missing_most` is the **counting pattern** (Week 12): `counts.get(name, 0) + 1`, with a loop inside a loop (Week 6), because each evening has a **list** of missing names.
- `show_history` uses a **negative slice** (Week 10): `evenings[-7:]` is the last 7. If there are fewer than 7, it simply gives all of them: no crash.
- `show_wanderers` is a text **bar chart** (like the charts in ICT Week 10, made of stars), plus "biggest so far" (Week 9). `'*' * 3` is `***`.

Now the tests. At the bottom of `test_flock_tools.py`:

```python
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

print("All Day 2 tests passed.")
```

`twice` is out of order **and** has a day twice, on purpose: the strange input (Week 14). `last_missing` doesn't exist yet: it's the nice to have in Part 5. Write it there, then run the tests.

---

## Part 4: The history in the menu (10 minutes)

In `flock_manager.py`: change the version comment to `version 3: finished`; add the new names to the `from flock_tools import (...)` list (`latest_per_day, missing_most, show_history, show_wanderers, find_animal, last_missing`); and add a constant `HISTORY_DAYS = 7` under the file names. Then, above `# ----- Start: load the flock -----`:

```python
def history():
    """Show the last evenings, and who goes missing most."""
    evenings = latest_per_day(read_evenings(EVENINGS_FILE))
    print(f"  {len(evenings)} evening(s) counted. The last {HISTORY_DAYS}:")
    show_history(evenings, HISTORY_DAYS)
    print()
    print("  Who goes missing most:")
    show_wanderers(missing_most(evenings))
```

And in the menu, choice 3 becomes `history()`.

---

## Part 5: A nice to have (20 minutes)

Zarak's is note 3: "When was Bahar last missing?" In `flock_tools.py`:

```python
def last_missing(evenings, name):
    """Return the last date name was missing, or "" if never."""
    last = ""
    for day, went, came, missing in evenings:
        if name in missing:
            last = day
    return last
```

In `flock_manager.py`, a function that talks to Baba:

```python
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
```

Add `print("7. When was an animal last missing?")` to the menu (**after** `6. Close`: Baba already knows 6 means close, so don't move it!), `elif choice == "7": when_last_missing(flock)`, and change the last message to `Please choose 1 to 7.`

**Then build your own.** Look at numbers 10 and 11 in `plan.txt`, from the person you asked in Lab 15. Choose one. Write its tool in `flock_tools.py` (with tests) and its menu choice. If it's too big for today, make it as small as it can be and still help, and write the rest in `plan.txt` under **Next time**.

Now run all the tests:

```
All flock tests passed.
All Week 16 tests passed.
All Day 2 tests passed.
```

Then run the program with the practice week, and choose 3:

```
  7 evening(s) counted. The last 7:
  2026-11-23: 46 out, 46 home, all home
  2026-11-24: 46 out, 45 home, MISSING: Torn Ear
  2026-11-25: 46 out, 46 home, all home
  2026-11-26: 46 out, 44 home, MISSING: Torn Ear, Little One
  2026-11-27: 46 out, 45 home, MISSING: Bahar
  2026-11-28: 46 out, 46 home, all home
  2026-11-29: 46 out, 45 home, MISSING: Torn Ear

  Who goes missing most:
  Bahar         1 *
  Little One    1 *
  Torn Ear      3 ***
  Watch Torn Ear: missing 3 time(s).
```

Eight lines in the file, but **seven** evenings: the 27th shows only Bahar, its last count. Then `7` and `bahar`: `Bahar was last missing on 2026-11-27.` And `7` and `gulgul`: `Gulgul has never been missing.`

---

## Part 6: The last attack (15 minutes)

Be Faheem, one last time. Every attack, and what the finished program must do:

| # | Attack | Must happen |
|---|---|---|
| 1 | Words, nothing, `-5`, `4500` for any number | asks again, politely |
| 2 | More home than went out | asks again |
| 3 | A wrong name, or the same name twice, for a missing animal | asks again |
| 4 | `?` for both missing animals | `MISSING: Unknown, Unknown`; not "all home" |
| 5 | A twin, a comma in a name, a horse, an empty name (choice 4) | `Sorry, ...` and nothing added |
| 6 | A word in a number in `evenings.csv` (like `4S`), then choice 3 | a `WARNING` line, and the rest of the history |
| 7 | A bad line in `flock.csv`, then start | `WARNING`, saved in `flock-problems.txt` |
| 8 | `flock.csv` open in your spreadsheet, then add an animal | `WARNING: can't save...`; no crash |
| 9 | Rename `flock.csv` for a moment, then start | `I can't find flock.csv...`; no crash |
| 10 | `8`, `x`, Enter, at the menu | `Please choose 1 to 7.` |

Ten attacks, no crashes? Put `flock.csv` back the way it was.

---

## Part 7: Finish and hand in (25 minutes)

**1. Clean up.** Read every function. Good names? A docstring each? Constants in CAPITALS, no magic numbers? Comments say **why**, not what? Any old stubs or "Coming soon" left?

**2. Fresh history.** Delete the practice `evenings.csv`, so Baba's history starts on his own first evening. (Keep a copy in a `test-data` folder if you like.) Delete `test-flock.csv`, `test-bad-flock.csv` and `test-evenings.csv`: the tests make them again when they run.

**3. Write `how-to-use.txt`** in Notepad, for the person who'll use it. Short sentences, no programming words. For example:

```
BABA'S FLOCK MANAGER: HOW TO USE IT

To start: double-click flock_manager.py (or open it in Thonny and press F5).

Every evening:
  Press 2. Type how many went out, and how many came home.
  If any are missing, type their names. If you don't know, type ?

To see the last week, and who goes missing most: press 3.
A lamb is born, or you buy one: press 4.
One is sold, or dies: press 5.
When was one animal last missing? Press 7.
To close: press 6. Everything is saved all the time.

If something goes wrong, the program will tell you what. Don't worry:
it never loses what you've typed. Then call Zarak.

The stones stay.
```

**4. Update `plan.txt`.** Mark every requirement DONE (or say what's left). Add a section **What I learned from watching**, with your notes from Part 1, and **Next time**, with what you'd add with more time.

**5. Upload** the whole `Flock-Manager` folder to GitHub: `Finish the Flock Manager: history, reports, how-to-use`. Check on the website that every file is there: `plan.txt`, `how-to-use.txt`, `flock.csv`, `flock_tools.py`, `flock_manager.py`, `test_flock_tools.py`, `toolbox.py`.

**6. Hand it over, and watch again.** Give it to your user for one real evening (or one real use). Watch, don't help. Afterwards, write `user-test.txt`: what they did, where they got stuck, what they said, and one thing you'd change. Upload it too.

---

## Final project marking (out of 15)

This is 15 marks of your 100 (the marks plan in the README). Mark it honestly, against this table, and write the mark in [PROGRESS.md](../../../PROGRESS.md):

| Marks | What earns it |
|---|---|
| 2 | `plan.txt`: requirements (with your user's), structure chart, data design, build order, all kept up to date; "What I learned from watching"; "Next time" |
| 2 | The flock: load and save with bad lines kept safe; add, find and remove animals with clear refusals (Lab 15) |
| 3 | The evening count: saved straight away in the right format; asks for exactly the right number of real, different names; `?` works; **never** says "all home" when one is missing |
| 2 | The history: the last 7 evenings, only the last count of each day; who goes missing most, with stars; your nice to have |
| 2 | Crash-proof: all 10 attacks in Part 6 survived |
| 2 | `test_flock_tools.py`: tests for every tool, using its own test files; all pass |
| 1 | Clean code; `how-to-use.txt` in plain words; everything on GitHub |
| 1 | Given to a real user and watched; `user-test.txt` written |

---

## Checklist: tick when done

- [ ] 15 minutes typing: the practice week of evenings.
- [ ] Watched my user for 10 minutes without helping; wrote my notes.
- [ ] `?` in `ask_missing`; `latest_per_day`, `missing_most`, `show_history`, `show_wanderers`; all three test groups pass.
- [ ] History in the menu; `last_missing` and choice 7; my own nice to have (or its plan).
- [ ] All 10 attacks survived.
- [ ] Cleaned; practice and test files deleted; `how-to-use.txt`; `plan.txt` updated; uploaded.
- [ ] Given to my user; `user-test.txt` written and uploaded.
- [ ] Final project marked out of 15; mark in PROGRESS.md.

## Skill tip

**Watch, don't help.** When someone uses your program for the first time, everything in you will want to point, explain, or grab the keyboard. Don't. Every time you'd want to help, the program has a problem: a message that isn't clear, a step that isn't obvious, a case you didn't imagine. Write it down instead. Professional software companies pay people to sit behind glass and do exactly this. It's called **user testing**, and it's the fastest way to make a program good.

## Study tip

**Finish, then stop.** A program can always be better: there's always one more feature. But a finished program that helps someone today is worth more than a perfect one next year. Hand in what you have, write the rest under "Next time", and rest. You can come back to it in Semester 2, with new tools, and make it even better.

---

## Connections: how today links to everything else

- **Week 6:** loops inside loops. **Week 9:** "biggest so far". **Week 10:** negative slices, `join`. **Week 12:** the counting pattern, and a dictionary that keeps the last value for each key.
- **Week 13:** dates that sort as text; the history file only ever appended. **Week 14:** the attack table, tests for strange inputs.
- **Week 15:** the plan, changed because of what the user showed you.
- **ICT Week 10:** charts, here made of stars. **ICT Week 15:** technology that serves people: you watched, and changed the program to fit the person.
- **Tomorrow:** revision of everything, for the final test.

## End of Programming, Chapter 77

On Wednesday evening, there was no rain.

Baba stood at the gate, with the laptop on its stool and the stones in his hand. Zarak sat on the wall with his hands in his pockets, and didn't say a word.

Baba typed `2`, `46`, counted the flock in with his stones, and typed `45`.

`Missing animal 1 of 1 (? if you don't know):`

Baba looked at the pen for a long moment.

"Torn Ear," he said, to nobody in particular, and typed it.

Then he pressed `3`, the way Zarak had shown him only once.

`Watch Torn Ear: missing 2 time(s).`

He read it. He read it again, his lips moving. Then he looked up the hill, towards the hollow below the big rock.

"Twice in three days," he said. "She's not lost. She's going **somewhere**." He picked up his stick. "Tomorrow I'll follow her."

He went up the path. Zarak didn't follow. He sat on the wall, looking at the little screen, at the two stars next to Torn Ear's name, and he thought: *The stones could never have told him that.*

---

## A word for you

Your final project is finished. Take a moment to look at it: a program for a real person, planned from what they need, built from fifteen weeks of small skills, tested at every step, attacked and survived, changed because you watched them use it, and explained in their words. Whatever mark you give it, you've done something most people never do: you've made a tool that helps someone you love. That's what programming is **for**.

---

## Notes (hard words explained)

- **User testing:** watching real users try a program, without helping them, to find out what's confusing or missing.
- **Nice to have:** a requirement that would help, but that the program isn't useless without (Week 15).
- **Bar chart:** a chart where each value is shown as a bar whose length matches the number. Here the bars are made of stars.
- **Hand in:** give your finished work to be marked. For your project: everything on GitHub, and given to your user.
