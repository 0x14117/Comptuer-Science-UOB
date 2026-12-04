# Programming Week 5, Day 3: Lab 5: Baba's Sheep Counter, Version 2

**Type:** Lab (guided program, step by step)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-05` folder, notebook, pencil, a USB stick

---

## Hello, programmer

In Week 1, your flock report had every number typed into the code. In Week 2, it asked Baba for the numbers. In Week 4, it decided "All home!" or "Go and find them". But Baba still had to **count** with his stones first.

Today, the program counts **itself**. At the gate in the evening, Baba presses **Enter** once for each sheep that comes in. The program counts, shows the number, warns him when everyone is home, lets him **undo** a mistake, and gives the result at the end.

Today's program uses everything you've learned: variables, input, decisions, a **validation** loop and a **sentinel** loop.

## Yesterday, today, tomorrow

- **Yesterday:** sentinel loops, priming reads, validation loops, flags, biggest and average.
- **Today (Lab 5):** the sheep counter, version 2.
- **Tomorrow:** 25 practice exercises on loops.

## Our story: The stone that fell (Programming, Chapter 23)

Last spring, something happened that Baba never talks about.

It was a cold evening with rain coming. The flock came down the hill fast, pushing through the gate, three and four at a time. Baba was taking stones out of the bag as quickly as he could, one for each sheep, his fingers wet and numb.

A stone slipped. It fell into the mud by the gate. Baba didn't notice.

When the last sheep was in, the bag was empty. All home, Baba thought. He closed the gate and went inside.

In the morning, a ewe was missing. They found her two days later, in a gully on the other side of the ridge, with her leg caught between two rocks. She lived. But Baba was quiet for a week.

When Zarak told Sir Rahim the story, the teacher was silent for a while.

"Your grandfather's algorithm was perfect," he said at last. "The **data** was wrong. One stone fell, and the algorithm had no way to know." He tapped the desk. "Every real program must ask: what if the person makes a mistake? A fast flock, cold hands, a stone in the mud. Your program can't stop the rain. But it can let him **undo**."

> **Big question for you:** Baba's method was right, but one small mistake (a dropped stone) led to a wrong answer, and a sheep spent two nights in a gully. In your life, where can a tiny slip cause a big problem? How do careful people protect themselves from their own small mistakes?

---

## Today's goals

1. Plan a program with two loops and several decisions.
2. Use a **validation loop** for the morning count.
3. Use a **sentinel loop** to count sheep with the **Enter** key.
4. Use `if`/`elif`/`else` **inside** a loop to handle different keys.
5. Add an **undo**, protected so the count can't go below zero.
6. Test every road, including mistakes.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `key = input().strip().lower()` and `while key != "x":`

---

## Part 1: Plan (20 minutes)

### What the program does

**Morning:**
1. Ask how many sheep went out. It must be from **1 to 500**. If not, explain and ask again.

**Evening, at the gate:**
2. For each sheep that comes in, Baba presses **Enter**. The program adds 1 and shows the count.
3. When the count reaches the morning number, say **"That's all of them!"**
4. If Baba makes a mistake, he types **u** to **undo** (take 1 off). The count must never go below 0.
5. Any other key: explain the keys.
6. When no more come, Baba types **x**.

**Result:**
7. Show went out, came home, and the decision: all home; some missing; or more came home than went out.

### A new trick: Enter on its own

When the user presses **Enter** without typing anything, `input()` returns an **empty string**: `""` (two quotes with nothing between). So:

```python
key = input()
if key == "":
    print("You just pressed Enter.")
```

We use this for counting: one press of Enter = one sheep. It's fast: Baba doesn't need to type anything.

### Pseudocode

Write the pseudocode in your notebook. Try it yourself first, then compare:

```
START
    INPUT went_out
    WHILE went_out < 1 OR went_out > 500
        OUTPUT "Please type a number from 1 to 500."
        INPUT went_out
    END WHILE

    OUTPUT the instructions
    SET came_home TO 0
    INPUT key
    WHILE key is not "x"
        IF key is empty THEN
            SET came_home TO came_home + 1
            OUTPUT came_home
            IF came_home = went_out THEN OUTPUT "That's all of them!"
        ELSE IF key is "u" THEN
            IF came_home > 0 THEN SET came_home TO came_home − 1
            OUTPUT "Undo", came_home
        ELSE
            OUTPUT "Press Enter, u or x."
        END IF
        INPUT key
    END WHILE

    SET missing TO went_out − came_home
    IF missing = 0 THEN OUTPUT "All home!"
    ELSE IF missing > 0 THEN OUTPUT missing, "missing"
    ELSE OUTPUT "More came home than went out!"
END
```

### Plan the tests

| Test | Went out | Keys pressed | Expected came home | Expected result |
|---|---|---|---|---|
| 1 | 5 | Enter ×4, x | 4 | 1 missing |
| 2 | 5 | Enter ×5, x | 5 | "That's all of them!", then All home |
| 3 | 5 | Enter ×3, u, Enter, `hello`, x | 3 | "Press Enter, u or x." once; 2 missing |
| 4 | 3 | Enter ×4, x | 4 | 1 more came home than went out |
| 5 | 3 | u, x | 0 | Undo stays at 0; 3 missing |
| 6 | 0, then 600, then 5 | (any) | | asks again twice, then accepts 5 |

---

## Part 2: The morning (15 minutes)

Save as `Programming\Week-05\sheep-counter.py`:

```python
# sheep-counter.py: Baba's sheep counter, version 2
# Written by Zarak, Week 5

print("=" * 36)
print("   BABA'S SHEEP COUNTER, VERSION 2")
print("=" * 36)

# ----- Morning: how many went out? (validation loop) -----
went_out = int(input("How many went out this morning? "))
while went_out < 1 or went_out > 500:
    print("Please type a number from 1 to 500.")
    went_out = int(input("How many went out this morning? "))
```

Run it. Try test 6: `0`, `600`, `5`. It should ask again twice, then accept 5 (and end, for now).

---

## Part 3: The evening loop (30 minutes)

Add the counting loop. Build it in two steps.

### Step 1: counting only

```python
# ----- Evening: count at the gate (sentinel loop) -----
print()
print("EVENING. Stand at the gate.")
print("Press Enter for each sheep that comes in.")
print("Type u to undo a mistake. Type x when no more come.")

came_home = 0
key = input().strip().lower()
while key != "x":
    if key == "":
        came_home += 1
        print(f"  {came_home} home")
    key = input().strip().lower()

print(f"Came home: {came_home}")
```

Run it: type 5, then press Enter 4 times, then `x` and Enter. You should see `1 home`, `2 home`, `3 home`, `4 home`, then `Came home: 4`.

Notice: `input()` with **no prompt**. We don't want "Sheep?" printed 45 times; the instructions at the top are enough. And `.strip().lower()` means `X` and ` x ` also work.

### Step 2: "all of them", undo, and wrong keys

Now replace the loop with the full version:

```python
came_home = 0
key = input().strip().lower()
while key != "x":
    if key == "":
        came_home += 1
        print(f"  {came_home} home")
        if came_home == went_out:
            print("  That's all of them!")
    elif key == "u":
        if came_home > 0:
            came_home -= 1
        print(f"  Undo. {came_home} home")
    else:
        print("  Press Enter, u or x.")
    key = input().strip().lower()
```

(Delete the temporary `print(f"Came home: {came_home}")` line; the result section will replace it.)

Look at the **indentation levels**: the `while` block is indented 4 spaces; the `if`/`elif`/`else` inside it, 8; the small `if`s inside **those**, 12. Each level is "inside" the one above. Thonny's indentation guides help you see this.

**Why `if came_home > 0` before undoing?** If Baba presses **u** before any sheep arrive, the count would become −1: a negative sheep. The `if` protects against that. This kind of check is called a **guard** **[N1]**.

> 💭 **Pause and think:** The undo key exists because people make mistakes. Good programs **expect** mistakes, and make them easy to fix. Think of the apps you use: which ones let you undo? Which ones don't, and how does that feel when you make a mistake?

---

## Part 4: The result (15 minutes)

Add at the end (not indented):

```python
# ----- The result (decision) -----
missing = went_out - came_home
print()
print("=" * 36)
print(f"Went out:  {went_out}")
print(f"Came home: {came_home}")
if missing == 0:
    print("All home! Baba can rest.")
elif missing > 0:
    print(f"{missing} missing. Go and find them, Baba.")
else:
    print(f"{-missing} more came home than went out!")
    print("Check the count, or a neighbour's sheep has joined us.")
print("=" * 36)
```

`-missing` turns a negative number positive: if `missing` is −1, `-missing` is 1. So the message says "1 more came home", not "−1 more".

---

## Part 5: Test every road (15 minutes)

Run all 6 tests from Part 1. Fill in the "Program says" column:

| Test | Expected | Program says | Match? |
|---|---|---|---|
| 1 | 1 missing | | |
| 2 | "That's all of them!", All home | | |
| 3 | one "Press Enter, u or x."; 2 missing | | |
| 4 | 1 more came home than went out | | |
| 5 | Undo stays at 0; 3 missing | | |
| 6 | asks again twice, accepts 5 | | |

Test 1's end should look like:

```
====================================
Went out:  5
Came home: 4
1 missing. Go and find them, Baba.
====================================
```

### What can still go wrong?

Add to your "to fix later" list:

- Typing a word for the morning number still crashes (`ValueError`). → **Week 14**.
- The program counts **how many**, but not **which** sheep. → **Weeks 9 and 12** (lists and dictionaries).
- Every evening is a new run; nothing is remembered from yesterday. → **Week 13** (files).

---

## Part 6: Back up (5 minutes)

Save. Copy `Week-05` to your USB. Keep your pseudocode and test table in your notebook.

---

## Extension challenges

1. **Progress:** after each sheep, also show how many are still out: `23 home, 22 still out`.
2. **Count down instead:** show `22 still out` only, counting down to 0, like Baba's bag of stones emptying.
3. **A week of evenings:** wrap the evening part in a "Another evening? (y/n)" loop, and at the end print the **total** missing over all the evenings.
4. **A shortcut for groups:** if Baba types a **number**, like `3`, add that many sheep at once (for when they come through the gate together). Hint: check `key.isdigit()`, which is `True` if the string is made only of digits; then `int(key)`.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Pseudocode and test table in the notebook, before coding |
| 1 | Morning validation loop works (test 6) |
| 2 | Evening sentinel loop counts with Enter and stops on `x` (any case, with spaces) |
| 1 | "That's all of them!" at exactly the right moment |
| 1 | Undo works and never goes below 0 (test 5) |
| 1 | Wrong keys get a helpful message (test 3) |
| 2 | Correct result for all three cases: all home, missing, more came home |
| 1 | All 6 tests recorded; "to fix later" updated; backup |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Pseudocode and test table planned first.
- [ ] Morning validation loop; test 6 passes.
- [ ] Evening loop built in two steps.
- [ ] Undo with a guard; wrong-key message.
- [ ] Result section with three roads.
- [ ] All 6 tests match.
- [ ] "To fix later" updated; backed up.
- [ ] (Extra) At least one challenge.

## Skill tip

**One level at a time.** Today's loop has three levels of indentation. When you add a new `if` inside the loop, first check it's at the right level: is it inside the `while`? Inside the `if key == ""`? If a line is at the wrong level, the program may run without errors but do the wrong thing. Thonny's thin vertical lines show you the levels; use them.

## Study tip

**Use the program for real.** If you can, count something real with your program: books on a shelf, chickens going into the coop, cars passing on the road for five minutes. Using your own program for a real job shows you things no test table can: is it comfortable? Is it fast enough? What's annoying? Write down what you'd improve.

---

## Connections: how today links to everything else

- **Week 1:** the flock report. **Week 2:** asking for numbers. **Week 4:** deciding. **Today:** counting. The same program, growing.
- **Yesterday:** the validation and sentinel patterns, used together.
- **Week 4:** `if`/`elif`/`else`, now **inside** a loop.
- **ICT Week 5:** the counter is a number held in memory, stored in binary; 45 is `101101`.
- **Week 7:** functions: we'll split this program into tidy parts like `morning()`, `evening()`, `result()`.
- **Week 16:** the **Flock Manager**, the final project, will grow from this counter.

## End of Programming, Chapter 23

On Saturday evening, Zarak brought the laptop up the hill one more time, charged full. He put it on the flat stone by the gate and showed Baba the Enter key. "One press, one sheep. If you make a mistake, this one. U. When they're all in, this one. X."

Baba looked at the keyboard as if it might bite. "Show me first."

The flock came down. Zarak pressed Enter as they came through: 1 home, 2 home, 3... Baba stood beside him with his bag, taking out stones the old way. Neither of them spoke. Sheep, Enter, stone. Sheep, Enter, stone.

At 31, two came through together and Zarak pressed twice too fast: 33. He typed **u**. *Undo. 32 home.* Baba watched.

At 45: **That's all of them!**

Baba looked into his bag. Empty.

"The same," he said. He put the bag on its nail. Then he did something Zarak hadn't expected: he reached out and pressed the **u** key himself, carefully, with one finger.

*Undo. 44 home.*

Then Enter. *45 home. That's all of them!*

Baba straightened up. "So if a stone falls," he said quietly, "you just press this."

"Yes, Baba."

He looked at the key for a long time. "I wish my bag had one," he said, and went inside.

---

## A word for you

Today your program counted, by itself, at a real gate (or a pretend one), and it forgave mistakes. Five weeks ago, it could only print. You've now used all four of the great basic powers: sequence, variables, decisions and loops. Almost every program in the world, however big, is built from just these. The rest of the course gives you better ways to organise them. But the foundation is laid, and **you** laid it.

---

## Notes (hard words explained)

- **[N1] Guard:** a check (usually an `if`) that stops something impossible or harmful from happening, like `if came_home > 0:` before taking one away.
