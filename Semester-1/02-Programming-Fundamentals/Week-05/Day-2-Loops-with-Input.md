# Programming Week 5, Day 2: Loops with Input

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-05` folder, notebook, a pen

---

## Hello again, my friend

Yesterday's loops counted by themselves: 1 to 5, 1 to 100, digit by digit. Today, the **user** decides when the loop ends. You'll learn to keep asking for numbers until the user says "stop", to keep asking until the answer is **valid**, and to give someone exactly three tries at a password. These patterns are in every real program: ATMs, shop tills, login screens, games.

## Yesterday, today, tomorrow

- **Yesterday:** `while`, start/condition/update, counters, accumulators, infinite loops.
- **Today:** **sentinel** loops (stop on a special value); **input validation** loops (ask again); **limited tries** with a **flag**; finding the **biggest** and the **average**; "play again?" loops.
- **Tomorrow (Lab 5):** Baba's sheep counter, version 2: the program counts at the gate.

## Our story: Until the last customer (Programming, Chapter 22)

At nine o'clock every night, Uncle closes the shop, sits down with a pile of paper slips, one for each sale, and adds them up on an old calculator with sticky buttons.

"How many slips are there tonight, Uncle?" Zarak asked.

"How should I know? As many as there were customers." Uncle pressed `+` and typed another number. "I keep going until there are no more slips."

Zarak watched him. Uncle didn't know how many slips at the start. He just did the same thing, again and again, **until** the pile was empty. Then he looked at the total.

"Uncle, what if your calculator asked you for each slip, and you typed 0 when you'd finished?"

Uncle looked at him over his glasses. "Then I'd have a calculator that does exactly what this calculator does."

"But it could also tell you how many customers came, and the average sale, and the biggest sale of the day. At the same time."

Uncle stopped typing. "The biggest sale?"

"Every night. Without any extra work."

Uncle pushed the pile of slips across the table. "Show me," he said.

> **Big question for you:** Uncle has added up slips the same way for twenty years. It works. Why would he change? When is the "old way that works" better than a new way? When is it worth learning something new, even if the old way still works?

---

## Today's goals

1. Write a **sentinel** loop that stops on a special value (like 0 or "done").
2. Write a **validation loop** that keeps asking until the input is possible.
3. Limit the number of **tries**, using a counter and a **flag**.
4. Find the **biggest** value and the **average** inside a loop.
5. Write a "**play again?**" loop.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `while marks < 0 or marks > 100:` and `while tries < 3 and not logged_in:`

---

## Part 1: The sentinel loop

A **sentinel** **[N1]** is a special value that means "stop". It's not real data; it's a signal. For prices, 0 is a good sentinel (nothing costs 0). For names, `"done"` or an empty string works.

### Uncle's sales

Save as `Programming\Week-05\sales.py`:

```python
# sales.py: add up the day's sales, 0 to finish
# Written by Zarak, Week 5

total = 0
count = 0

sale = int(input("Sale (0 to finish): "))     # first read, BEFORE the loop
while sale != 0:
    total += sale
    count += 1
    sale = int(input("Sale (0 to finish): "))  # next read, at the END of the loop

print(f"Sales: {count}")
print(f"Total: Rs {total:,}")
```

Run it. Type `450`, `1200`, `80`, `2500`, `350`, then `0`:

```
Sales: 5
Total: Rs 4,580
```

### Why are there two `input` lines?

Look carefully. The first `input` is **before** the loop. The second is at the **end** of the loop. This pattern is called a **priming read** **[N2]** ("priming" means getting something ready):

1. Read the **first** value before the loop, so the condition has something to check.
2. Inside the loop: **use** the value, **then** read the **next** one.
3. The condition checks the new value. If it's the sentinel, stop, **before** using it.

This way, the 0 is **never** added to the total or counted as a sale. Try typing `0` straight away: `Sales: 0`, `Total: Rs 0`. The loop never ran.

### A text sentinel

For text, check the sentinel **before** converting to a number:

```python
total = 0
entry = input("Price (or 'done'): ")
while entry != "done":
    total += int(entry)
    entry = input("Price (or 'done'): ")
print(f"Total: Rs {total}")
```

(If you did `int(input(...))` first, typing `done` would crash with a `ValueError`.)

---

## Part 2: Biggest and average

Let's give Uncle what Zarak promised. Change `sales.py`:

```python
total = 0
count = 0
biggest = 0

sale = int(input("Sale (0 to finish): "))
while sale != 0:
    total += sale
    count += 1
    if sale > biggest:
        biggest = sale
    sale = int(input("Sale (0 to finish): "))

print(f"Sales: {count}")
print(f"Total: Rs {total:,}")
if count > 0:
    print(f"Average sale: Rs {total / count:,.2f}")
    print(f"Biggest sale: Rs {biggest:,}")
```

With the same 5 sales:

```
Sales: 5
Total: Rs 4,580
Average sale: Rs 916.00
Biggest sale: Rs 2,500
```

### The "biggest so far" pattern

`biggest` remembers the **largest value seen so far**. Each new sale is compared with it. If the new one is bigger, it becomes the new `biggest`. By the end of the loop, it's the biggest of all.

Trace it: 450 (biggest 450) → 1200 (biggest 1200) → 80 (still 1200) → 2500 (biggest 2500) → 350 (still 2500).

(Starting `biggest` at 0 works here because sales are always positive. For numbers that might be negative, like temperatures, start `biggest` with the **first** value instead. You'll practise this tomorrow.)

### Why `if count > 0`?

The average is `total / count`. If the user types 0 straight away, `count` is 0, and `total / count` would be **dividing by zero**: `ZeroDivisionError`. The `if` protects against it. Always check before dividing by something the user controls.

> 💭 **Pause and think:** The "biggest so far" pattern is how you'd find the tallest person in a line without measuring everyone twice: walk along, remember the tallest you've seen, and swap when you meet someone taller. What else do you do in daily life "so far"? Best price seen so far, in the bazaar? Best answer so far, in an exam?

---

## Part 3: The validation loop

Last week, the grade calculator printed an error for impossible marks, and **stopped**. The user had to run the whole program again. A better program **asks again**:

```python
marks = int(input("Marks (0-100): "))
while marks < 0 or marks > 100:
    print("Impossible! Marks must be from 0 to 100.")
    marks = int(input("Marks (0-100): "))
print(f"Thank you. Marks: {marks}")
```

Try typing `150`, then `-5`, then `75`:

```
Marks (0-100): 150
Impossible! Marks must be from 0 to 100.
Marks (0-100): -5
Impossible! Marks must be from 0 to 100.
Marks (0-100): 75
Thank you. Marks: 75
```

The loop's condition is the **opposite** of "valid": it keeps going **while** the input is **invalid**. When the user finally types something valid, the loop ends, and the program continues knowing `marks` is good.

This is the same **priming read** shape: ask once before, ask again at the end of the loop.

(If the user types a **word**, `int()` still crashes with a `ValueError`. Catching that needs Week 14's exceptions. For now, the loop handles impossible **numbers**.)

---

## Part 4: Limited tries, and a flag

An ATM gives you **3** tries at your PIN. Then it keeps your card. The loop must stop in **two** situations: the password is right, **or** the tries are used up.

```python
PASSWORD = "buner123"
tries = 0
logged_in = False

while tries < 3 and not logged_in:
    guess = input("Password: ")
    tries += 1
    if guess == PASSWORD:
        logged_in = True
    else:
        print(f"Wrong. {3 - tries} tries left.")

if logged_in:
    print("Welcome!")
else:
    print("Too many wrong tries. Locked.")
```

`logged_in` is a **flag** **[N3]**: a `bool` variable that remembers whether something has happened. It starts `False`. When the password is right, it becomes `True`, and `not logged_in` becomes `False`, so the loop stops.

The condition `tries < 3 and not logged_in` reads like English: "keep going while there are tries left **and** we haven't logged in yet".

After the loop, we check the flag to know **why** it ended: success, or out of tries.

Test it: right on the first try; right on the third; wrong three times.

---

## Part 5: "Play again?"

```python
again = "y"
while again == "y":
    # ... the whole game or calculation goes here ...
    n = int(input("A number: "))
    print(f"{n} squared is {n ** 2}")

    again = input("Again? (y/n) ").strip().lower()
print("Khuda Hafiz!")
```

The loop runs at least once (because `again` starts as `"y"`), and then as many times as the user wants. You could wrap Laila's quiz from Lab 4 in a loop like this, so she can play eleven times without pressing F5 eleven times.

---

## The four input-loop patterns

| Pattern | Use it when | Condition |
|---|---|---|
| **Sentinel** | an unknown number of values, ended by a special one | `while value != 0:` |
| **Validation** | the input must be possible | `while marks < 0 or marks > 100:` |
| **Limited tries** | a maximum number of attempts | `while tries < 3 and not done:` |
| **Play again** | repeat the whole program | `while again == "y":` |

---

## Summary (read twice)

- A **sentinel** is a special "stop" value (0, "done"). Check for it **before** using the value.
- **Priming read:** one `input` before the loop, one at the **end** of the loop body.
- For a text sentinel, check before `int()`.
- **Biggest so far:** compare each new value with `biggest`; replace it if bigger.
- **Average:** `total / count`, but only `if count > 0` (no dividing by zero).
- **Validation loop:** `while` the input is **invalid**, explain and ask again.
- **Flag:** a `bool` that remembers if something happened (`logged_in`). Use it with `and not` in the condition.
- **Play again:** `while again == "y":`, ask at the end.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote `sales.py` with a priming read; tested with 0 first, too.
- [ ] Explained to myself why the 0 is never added.
- [ ] Made a text sentinel with `"done"`.
- [ ] Added biggest and average, with `if count > 0`.
- [ ] Wrote a marks validation loop and tested 150, −5, 75.
- [ ] Wrote the 3-tries password with a flag; tested all three cases.
- [ ] Wrote a "play again?" loop.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Name your flags as yes/no questions.** `logged_in`, `found`, `is_valid`, `all_home`. Then `if logged_in:` and `while not found:` read like English. A flag called `x` or `flag` tells nobody anything.

## Study tip

**Learn the patterns, not just the programs.** You'll forget the exact sales program. But if you remember the **shape** (read before, use, read again at the end), you can write a hundred different sentinel loops. Copy the "four patterns" table into your notebook and look at it before you start any loop.

---

## Revision questions

1. What is a sentinel? Why is 0 a good sentinel for prices but a bad one for temperatures?
2. Why is there an `input` before the loop **and** at the end of it?
3. What goes wrong if the second `input` is at the **start** of the loop body instead of the end?
4. Why must we check `count > 0` before calculating an average?
5. Write a validation loop that asks for an age until it's from 1 to 120.
6. What is a flag? Give an example.
7. In the password program, what two things can make the loop stop?

## Homework

1. Write `temps.py`: ask for temperatures, one at a time, until the user types `done`. Then print how many were entered, the average, and the highest. (Careful: temperatures can be negative in Buner's winter, so what should `highest` start as?)
2. Change your Lab 4 grade calculator so it **asks again** for any impossible mark, instead of stopping.

---

## Connections: how today links to everything else

- **Yesterday:** the `while` loop, counters and accumulators.
- **Week 4:** `if` inside loops; `and`, `not`; validation; flags are `bool`s.
- **ICT Week 14 (coming):** why systems lock you out after a few wrong passwords (to stop guessing attacks).
- **Tomorrow (Lab 5):** a sentinel loop at Baba's gate: one press for each sheep.
- **Week 9:** lists: store all the sales, not just the total and the biggest.
- **Week 14:** exceptions: a validation loop that also survives words like "five".

## End of Programming, Chapter 22

At nine o'clock, Uncle sat at the laptop instead of the old calculator. Zarak stood behind him, not touching anything.

Uncle typed each slip with one finger. Slowly. Forty-one slips. Then `0`.

```
Sales: 41
Total: Rs 38,450
Average sale: Rs 937.80
Biggest sale: Rs 6,500
```

"Six thousand five hundred," Uncle said. "That was the man from the school. A printer cable and a keyboard and a mouse." He leaned back. "Forty-one customers. I never knew how many customers came in a day. I only knew the money."

"Now you can write it down every day," said Zarak. "And see which days are busy."

Uncle took a fresh notebook from the drawer, and on the first page he drew two columns: **Date** and **Customers**. He wrote today's date and **41**.

"Twenty years," he said, "and I only ever counted the money. I never counted the people."

---

## A word for you before you sleep

Today you wrote programs that **listen** until they're told to stop, that **refuse** impossible answers politely, and that give people a fair number of chances. Those are not just programming skills. They're good manners for a machine. A program that crashes on the first mistake is rude; a program that says "Impossible! Please try again" is kind. Write kind programs.

---

## Notes (hard words explained)

- **[N1] Sentinel:** a special input value that means "stop the loop", such as 0 or "done". It is not real data.
- **[N2] Priming read:** reading the first input **before** a loop starts, so the loop's condition has a value to check; the next input is read at the end of each iteration.
- **[N3] Flag:** a `bool` variable (`True`/`False`) that records whether something has happened, like `logged_in` or `found`.
