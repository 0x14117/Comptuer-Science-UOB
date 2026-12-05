# Programming Week 14, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-14` folder, notebook, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Today: catching errors, raising your own, testing, and cleaning up. Two habits for the whole day. First, before you write `except`, **make the error happen** and read its real name from the red writing. Second, every function you write today gets at least **three** `assert` tests: a normal case, an edge, and a strange input.

## Yesterday, today, tomorrow

- **Yesterday (Lab 14):** the breaking game; `shop_tools.py`; bad lines kept safe; a locked file; `sell` that raises; tests that pass.
- **Today:** 25 exercises on exceptions, `raise`, `assert` and clean code.
- **Tomorrow:** the Week 14 quiz.

## Our story: The plumb line (Programming, Chapter 69)

On Thursday, Mamu Sher Khan came to visit, with his tool bag over his shoulder, on his way to a job in Daggar.

Zarak showed him the stock manager, and the tests. Mamu watched `All shop tests passed.` appear on the screen, and asked what it meant. Zarak explained: little questions the program asks itself, to check it's right, every time anything changes.

Mamu nodded slowly. Then he opened his tool bag and took out a piece of string with a small, heavy, pointed weight on the end.

"Do you know what this is?"

"A plumb line," said Zarak. He remembered it from when Mamu built the back room.

"When I build a wall, I lay a few stones. Then I hang this next to the wall." He let it dangle, perfectly still, perfectly straight. "The string always points straight down. Always. If the wall is not the same as the string, the wall is wrong. Not the string."

He wound it up again. "Every three or four rows, I check. Not at the end. If I check only at the end and the wall is leaning, I must knock it all down. If I check every few rows, I fix one stone."

"That's exactly what tests are, Mamu. You check every few rows."

Mamu smiled. "My teacher told me something when I was younger than you. *Nobody will ever see the inside of this wall. But the wall knows.*" He put the plumb line back in the bag. "Your tests: does the customer ever see them?"

"No. Never."

"But the program knows," said Mamu.

> **Big question for you:** Mamu's teacher said, "Nobody will ever see the inside of this wall, but the wall knows." Tests, like the inside of a wall, are work nobody else sees. Why do good craftsmen do careful work in places no one will ever look? Is there work like that in your life, done well even though no one will notice?

---

## How to work today

1. Folder: `Programming\Week-14\practice`. One file per exercise.
2. Make the error first; read its name; then catch exactly that name.
3. Every function gets `assert` tests underneath it, and a `print("All tests passed.")` at the end.
4. Keep `try` blocks small. Never a bare `except:`.
5. If stuck: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `except ValueError as e:` and `assert median([4, 1, 3, 2]) == 2.5`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running.

**1.** 🟢
```python
try:
    print(int("7"))
    print("A")
except ValueError:
    print("B")
print("C")
```

**2.** 🟢 The same as Exercise 1, but with `int("seven")`.

**3.** 🟡
```python
try:
    x = [1, 2, 3][3]
    print("X")
except ValueError:
    print("V")
except IndexError:
    print("I")
```

**4.** 🟡
```python
try:
    n = int("12")
except ValueError:
    print("bad")
else:
    print(n * 2)
```

**5.** 🟡
```python
def check(age):
    if age < 0:
        raise ValueError("negative age")
    return age


try:
    print(check(20))
    print(check(-1))
except ValueError as e:
    print("Error:", e)
```

**6.** 🟡
```python
x = 3
assert x > 0
print("ok")
assert x > 5, "too small"
print("done")
```

---

## Section B: Catching errors 🟢🟡 (Exercises 7–11)

**7.** 🟢 Write `ask_float(prompt)`, which keeps asking until the user types a number (with or without a decimal point), and returns it as a `float`. Test by hand: `two`, `2,5`, then `2.5`.

**8.** 🟢 Write `safe_int(text, default)`, which returns `int(text)`, or `default` if that's impossible. Test with `assert`: `safe_int("12", 0)` → 12; `safe_int("abc", 0)` → 0; `safe_int("", -1)` → −1; `safe_int(" 7 ", 0)` → 7.

**9.** 🟡 **Crash-proof order.** Using Ustad Gul's menu `{"chai": 60, "paratha": 80, "omelette": 120, "samosa": 40}`, ask for items until `done`. Look each one up with `MENU[item]` **inside a `try`**, catch the `KeyError`, and print `Not on the menu: pizza`. Print the total at the end.

**10.** 🟡 Write `read_lines(filename)`, which returns a list of the (stripped) lines of a file, or prints `No file called nope.txt.` and returns `[]` if the file doesn't exist. Use `try`/`except FileNotFoundError`, not `os.path.exists`.

**11.** 🟡 **Add up the good ones.** Make `numbers.txt` with these lines: `5`, `10`, `ten`, `15`, `2.5`, and an empty line. Add up every line that is a whole number, skip empty lines, and keep a list of the bad lines with their line numbers. Print `Total: 30` and `Skipped: ['line 3: ten', 'line 5: 2.5']`.

---

## Section C: Raising errors 🟢🟡🟠 (Exercises 12–15)

For each function: write it, then test it with `assert`, **including** tests that check it raises `ValueError` when it should.

**12.** 🟢 `check_mark(mark)` returns the mark if it's from 0 to 100, and raises `ValueError` otherwise, with a message like `a mark must be from 0 to 100, not 101`.

**13.** 🟡 `withdraw(balance, amount)` returns the new balance. It raises `ValueError` if the amount is 0 or less, or more than the balance (`not enough money: you have Rs 5000`). Test: `withdraw(5000, 1500)` → 3500.

**14.** 🟡 `make_username(first, last)`, like Week 10's quiz: the first name in small letters, `_`, and the first 3 letters of the last name. It raises `ValueError` if either name (after `strip`) is empty or isn't all letters. Test: (`"Zarak"`, `"Khan"`) → `zarak_kha`; (`""`, `"Khan"`) and (`"Zarak"`, `"Kh4n"`) raise.

**15.** 🟠 `parse_time(text)` turns `"14:30"` into the tuple `(14, 30)`. It raises `ValueError` if there isn't exactly one `:`, or the parts aren't numbers, or the hour isn't 0–23, or the minutes aren't 0–59. Test: `"14:30"`, `"0:05"` work; `"1430"`, `"25:00"`, `"ab:cd"`, `"12:60"`, `"1:2:3"` raise.

---

## Section D: Testing 🟢🟡🟠 (Exercises 16–20)

**16.** 🟢 Copy `is_palindrome` from Week 10 (ignoring capitals and spaces). Write 6 tests: `level`, `Level`, `Nurses run`, `Buner`, a single letter, and the empty string.

**17.** 🟡 Copy `binary_search` from Week 11. Write tests for: the first item, the last, a middle one, a missing one **between** two items, a missing one bigger than all, an empty list, and a list of one item. Give each `assert` a message.

**18.** 🟡 Copy `median` from Week 11's practice. Change it to **raise** `ValueError` for an empty list. Test: odd length, even length, one item, that it doesn't change the original list, and that `median([])` raises.

**19.** 🟠 **Find the bug with tests.** A year is a leap year if it divides by 4, **except** years that divide by 100, which are **not**, **except** years that divide by 400, which **are**. This function is wrong:
```python
def is_leap(year):
    return year % 4 == 0
```
Write tests for 2024, 2023, 2000 and 1900 (2024 and 2000 are leap years; 2023 and 1900 aren't). Which test fails? Then fix the function until **all** pass.

**20.** 🟠 **Tests first.** Write the tests **before** the function. `discount(price, percent)` returns the price after the percent is taken off, as a whole number of rupees (use `//`). Tests: `discount(1000, 10)` → 900; `discount(250, 0)` → 250; `discount(99, 100)` → 0; `discount(250, 10)` → 225; a percent below 0 or above 100 raises `ValueError`. Run them (they fail: no function yet!). **Then** write the function until they pass.

---

## Section E: Debug and clean 🟡🟠 (Exercises 21–23)

**21.** 🟡 **Clean it up.** This works, but it's a mess. Rewrite it as clean code (names, a constant, spaces, a docstring, one statement per line). The output must stay the same.
```python
def c(l):
  n=0
  for x in l:
    if x<3:n=n+1
  return n
s={"charger":5,"cable":12,"mouse":2,"keyboard":1}
print(c(list(s.values())),"products are low")
```

**22.** 🟡 This should double a number, and complain politely about words. But it **always** says `Please type a number.`, even for `5`. Why? (Hint: take away the `except:` line and its print, and run it.) Fix it properly.
```python
try:
    number = int(input("Number: "))
    print("Double:", numbr * 2)
except:
    print("Please type a number.")
```

**23.** 🟠 This should add up the good numbers and skip bad ones: 5 + 10 + 20 = 35. It prints `Skipped a bad one` and then `15`. Why does it stop at `x`? Fix it.
```python
total = 0
try:
    for text in ["5", "10", "x", "20"]:
        total += int(text)
except ValueError:
    print("Skipped a bad one")
print(total)
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **A class file that can't crash.** Write `load_marks(filename)`, which reads a `name,mark` CSV and returns **two** things: a dictionary of good name → mark, and a list of bad lines (with line numbers). A line is bad if it has the wrong number of commas, the mark isn't a whole number, or the mark isn't from 0 to 100. Test it with this file (make it in your test, as in the lab):
```
name,mark
Zarak,85
Imran,7two
Asad,45

Hina
Bilal,66
Sana,150
```
Expected: `{"Zarak": 85, "Asad": 45, "Bilal": 66}` and `["line 3: Imran,7two", "line 6: Hina", "line 8: Sana,150"]`. Then print the average of the good marks (65.3) and the problems.

**25.** 🔴 **Your own test runner.** `assert` stops at the **first** failure, so you never know how many others failed. Write `check(name, got, expected)`, which prints `PASS  name` or `FAIL  name: expected False, got True`, and **returns** `True` or `False`. Collect the results in a list, and finish with a summary: `4 passed, 1 failed`. Use it to run at least 5 tests from today, including the buggy `is_leap` from Exercise 19. (This is what professional tools like `pytest` do, with more colours.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add `safe_int`, `ask_float` and `check` to `toolbox.py`, and their tests to `test_toolbox.py`.
4. Upload the `practice` folder to GitHub.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first.
- [ ] Section B: `ask_float`, `safe_int`, crash-proof order, `read_lines`, adding up the good ones.
- [ ] Section C: four functions that raise, each with tests that check the raising.
- [ ] Section D: tests for palindromes, binary search, median; leap-year bug found; tests written first.
- [ ] Section E: cleaned a messy program; explained both bugs.
- [ ] Section F: at least one challenge.
- [ ] Toolbox and tests updated; checked, scored, uploaded.

## Skill tip

**Small try, specific except.** The two most common mistakes with exceptions are a `try` that's too **big** (Exercise 23: one bad number stops the whole loop) and an `except` that's too **wide** (Exercise 22: a typo is hidden as "please type a number"). Put only the risky line inside `try`, and catch only the exception you expect. Then everything else that goes wrong will still show itself.

## Study tip

**Check every few rows, like Mamu.** Don't write a whole program and test it at the end. Write one function, test it, then the next. If a test fails, you know the mistake is in the last few lines you wrote, not anywhere in two hundred. Short steps, checked often, are faster in the end than long steps checked once.

---

## Connections: how today links to everything else

- **This week:** `try`/`except`/`else`, `as e`, `raise`, `assert`, test files, clean code.
- **Weeks 10 and 11:** `is_palindrome`, `binary_search`, `median`, now properly tested.
- **Week 12:** returning two values (Exercise 24); `list.count` (Exercise 25).
- **Week 13:** reading files that may have bad lines (Exercises 10, 11 and 24).
- **ICT Week 14:** safety and security. A crash-proof program is part of a **safe** program: errors handled, data kept.
- **Week 15:** recursion, and planning your final project: every part of it will be tested as you build.

## End of Programming, Chapter 69

Before he left for Daggar, Mamu asked to see one of the tests fail.

Zarak changed one line in `shop_tools.py`, so that `sell` took away one too many. He ran the tests.

```
AssertionError: 3 cables should have gone
```

Mamu looked at the red line for a long time.

"It knows," he said. "You told it once, 'three cables should have gone,' and now it will remember that for ever, and shout if you ever forget."

"Every time I change anything."

Mamu nodded, satisfied, and picked up his tool bag. At the door, he turned back.

"Your Baba's sheep, your Uncle's shop, your tea man's khata," he said. "All these people will trust your programs without ever looking inside them. Like people trust a wall." He tapped the doorframe, his own work, solid after ten years. "Check every few rows, beta. The wall knows."

---

## A word for you

Twenty-five exercises on handling errors, raising them, and testing for them. You can now build programs that refuse nonsense politely, survive real people's mistakes, and check themselves every time they change. These are habits that separate a hobby programmer from a professional. And like Mamu's plumb line, they're mostly invisible: nobody will ever see your tests. But your programs will be straight because of them.
