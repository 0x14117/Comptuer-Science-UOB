# Programming Week 14, Day 2: Testing with assert, and Clean Code

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-14` folder, your `toolbox.py`, notebook, a pen

---

## Hello again, my friend

Yesterday you learned to catch errors when they happen. Today is about finding mistakes **before** anyone else does. You'll write **tests**: small lines of code that check your functions give the right answers, and shout if they don't. You'll learn to **raise** your own errors when someone uses your function wrongly. And you'll learn to write **clean code**: code that another person (or you, in six months) can read without a headache.

## Yesterday, today, tomorrow

- **Yesterday:** exceptions; `try`/`except`; catching `ValueError` and friends; a crash-proof `ask_number`.
- **Today:** **`assert`**; a test file for your toolbox; testing the **edges**; **`raise`** your own errors; **clean code**: names, constants, layout, comments.
- **Tomorrow (Lab 14):** make three of your old programs crash-proof, with tests, including Uncle's stock manager and its `1O`.

## Our story: One line (Programming, Chapter 67)

On Tuesday, Sir Rahim wrote his old program on the board again: the grade program from Week 4, with the questions in the wrong order. The one that gave a girl with 85 marks a C.

```python
if marks >= 50:
    grade = "C"
elif marks >= 65:
    grade = "B"
elif marks >= 80:
    grade = "A"
```

"You all remember," he said. "She came to my office crying. And I told her the computer doesn't make mistakes." He shook his head. "Today I'm going to show you the **one line** that would have saved her."

He wrote underneath:

```python
assert grade(85) == "A"
```

"Before I gave the program to anyone, I should have **asked** it: what does 85 get? If it says A, good, go on. If it says anything else, stop! Shout! Don't let this program near a real student." He tapped the line. "One line. Five seconds to write. I didn't write it, and a girl cried."

Imran put his hand up. "Sir, but you can't test every mark. There are a hundred and one marks."

"Good question. Which marks would **you** test?"

Imran thought. "The... edges? 80 and 79. 65 and 64. 50 and 49. Where the answer changes."

Sir Rahim smiled. "And zero, and a hundred. Nine or ten tests, and you'd catch almost every mistake anyone could make in that program. Tests aren't about checking **everything**. They're about checking the places where things go **wrong**."

He put down the marker. "A test is a question you ask yourself before somebody else asks it, the hard way."

> **Big question for you:** Sir Rahim says a test is "a question you ask yourself before somebody else asks it, the hard way." Before an exam, before a journey, before a big decision, what questions do you ask yourself to check you're ready? Who gets hurt when someone skips the checking?

---

## Today's goals

1. Use `assert` to check that a function gives the right answer.
2. Write a **test file** that tests your toolbox and says `All tests passed`.
3. Choose good tests: normal cases, **edges**, and strange inputs.
4. **Raise** your own exception when a function is used wrongly.
5. Recognise **clean code**, and clean up a messy program.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `assert grade(80) == "A"` and `raise ValueError("price must be more than 0")`

---

## Part 1: assert

`assert` **[N1]** checks that something is `True`. If it is, nothing happens at all. If it's `False`, the program stops with an **`AssertionError`**.

```python
x = 5
assert x == 5        # nothing happens: it's True
assert x == 6        # AssertionError
```

You can add a message after a comma, so you know **which** check failed:

```python
assert x == 6, "x should be 6"
# AssertionError: x should be 6
```

That's all `assert` does. But it's exactly what you need for testing: "This **must** be true. If it isn't, stop and tell me."

---

## Part 2: Testing a function

Here's the **correct** grade function:

```python
def grade(mark):
    """Return the letter grade for a mark from 0 to 100."""
    if mark >= 80:
        return "A"
    elif mark >= 65:
        return "B"
    elif mark >= 50:
        return "C"
    else:
        return "F"
```

And its tests:

```python
assert grade(85) == "A"
assert grade(80) == "A"
assert grade(79) == "B"
assert grade(65) == "B"
assert grade(50) == "C"
assert grade(49) == "F"
assert grade(0) == "F"
print("All grade tests passed.")
```

Run it: `All grade tests passed.` Now change the function to Sir Rahim's old order (50 first, then 65, then 80) and run again:

```
AssertionError
```

on the very first test. The bug is caught **before** anyone gets a C for 85. That's the one line that would have saved her.

### Which tests?

You can't test everything, so test where mistakes **live**:

| Kind of test | Grade examples | Why |
|---|---|---|
| **Normal** | 85, 70, 55, 30 | one from each grade |
| **Edges** | 80 and 79, 65 and 64, 50 and 49 | where the answer changes: off-by-one bugs (`>` instead of `>=`) live here |
| **Extremes** | 0, 100 | the very ends |
| **Strange** | an empty list, a missing key, a word | what the function does with things it doesn't expect |

You met this in Week 11 (test with empty, one item, sorted, backwards). Today, you write the tests **down**, as code, so you can run them again and again.

---

## Part 3: A test file for your toolbox

Your `toolbox.py` has grown since Week 7: `is_prime`, `sum_of_divisors`, `is_perfect`, `ask_number`, and the tools you've added since (`binary_search`, `is_palindrome`, `count_vowels`...). Let's test them.

Save as `Programming\Week-14\test_toolbox.py`, in the **same folder** as a copy of your `toolbox.py`:

```python
# test_toolbox.py: tests for my toolbox
# Written by Zarak, Week 14

from toolbox import is_prime, sum_of_divisors, is_perfect

# is_prime
assert is_prime(2) == True, "2 is prime"
assert is_prime(3) == True
assert is_prime(4) == False
assert is_prime(97) == True
assert is_prime(1) == False, "1 is not prime"
assert is_prime(0) == False

# sum_of_divisors and is_perfect
assert sum_of_divisors(6) == 6, "1 + 2 + 3"
assert sum_of_divisors(12) == 16, "1 + 2 + 3 + 4 + 6"
assert is_perfect(6) == True
assert is_perfect(28) == True
assert is_perfect(12) == False

print("All toolbox tests passed.")
```

- `from toolbox import is_prime, ...` brings in just those functions by name, so you can write `is_prime(7)` instead of `toolbox.is_prime(7)`.
- One `assert` per line, with a message where it helps.
- The last line only prints if **every** test above it passed.

Add tests for the other tools in your toolbox. Run the file **every time** you change `toolbox.py`. If you ever "improve" a function and break it by accident, your tests will tell you in one second. That's called **regression testing** **[N2]**: checking that what worked yesterday still works today.

(Your own toolbox may be a little different from Zarak's. If a test fails, first check: is the **function** wrong, or the **test**? Work it out by hand. Both happen!)

> 💭 **Pause and think:** Testing changes how it feels to change your code. Without tests, every change is a small fear: "What if I break something?" With tests, you change things bravely, because if something breaks, you'll know in a second. Is there something in your life where a good "test" (a check, a friend, a teacher) would let you be braver?

---

## Part 4: Raising your own errors

What should `average([])` do? Last week some of your programs returned 0 for an empty list. But that's a **lie**: the average of nothing isn't 0. Remember Week 11: a wrong answer with no error is the most dangerous kind.

Better: refuse, loudly. You can **raise** **[N3]** an exception yourself:

```python
def average(nums):
    """Return the average of a list of numbers. The list must not be empty."""
    if len(nums) == 0:
        raise ValueError("can't take the average of an empty list")
    return sum(nums) / len(nums)
```

```python
print(average([4, 6]))     # 5.0
print(average([]))         # ValueError: can't take the average of an empty list
```

Now whoever calls `average` with an empty list finds out **at once**, with a clear message. And they can catch it with `try`/`except ValueError`, if they know what to do about it.

Another example, for Uncle's shop:

```python
def set_price(stock, name, price):
    """Change the price of a product. The price must be more than 0."""
    if price <= 0:
        raise ValueError(f"price must be more than 0, not {price}")
    stock[name][0] = price
```

A price of −5 is never right. Better to stop than to sell a cable for minus five rupees.

**When to raise:** when your function is given something it can't sensibly work with, and there is **no** honest answer to return. Use `ValueError` for a bad value, `TypeError` for the wrong type.

### Testing that it raises

To test that a function **does** raise an error when it should, catch it in the test:

```python
try:
    average([])
    assert False, "average([]) should have raised ValueError"
except ValueError:
    pass
```

If `average([])` raises `ValueError`, Python jumps to `except`, and `pass` **[N4]** means "do nothing": the test passes. If it **doesn't** raise, the next line runs, and `assert False` always fails, with the message.

---

## Part 5: Clean code

Here are two programs that do **exactly** the same thing. Which would you rather fix at midnight?

```python
l=[47,41,35,44,49]
t=0
for i in l:
    if i>=40:t+=1
print(t,"passed")
```

```python
PASS_MARK = 40

marks = [47, 41, 35, 44, 49]
passed = 0
for mark in marks:
    if mark >= PASS_MARK:
        passed += 1
print(passed, "passed")
```

Both print `4 passed`. But the second one **explains itself**. Python doesn't care which you write. People do: your teacher, your team, and you, in six months.

Python programmers follow a style guide called **PEP 8** **[N5]**. You've been following most of it since Week 1, without knowing its name. Here are the most important rules:

| Rule | Bad | Good |
|---|---|---|
| **Names say what things are** | `l`, `t`, `x2`, `f` | `marks`, `passed`, `total_price`, `average` |
| **Small letters and underscores** for variables and functions | `TotalPrice`, `totalprice` | `total_price` |
| **CAPITALS** for constants | `40` in the middle of the code | `PASS_MARK = 40` at the top |
| **Spaces** around `=` and operators | `t=t+x` | `total = total + x` |
| **4 spaces** for each indent | 2 spaces, or a mix | always 4 (Thonny does this) |
| **One statement per line** | `if i>=40:t+=1` | `if mark >= PASS_MARK:` then the next line indented |
| **Two blank lines** between functions | functions squashed together | room to breathe |
| **Docstrings** for every function | none | `"""Return the average..."""` |
| **Comments say why, not what** | `x = x + 1  # add 1 to x` | `count += 1  # the gate counts each sheep once` |
| **Short functions** | one 80-line block | several small functions, each with one job |

A **magic number** **[N6]** is a number in the middle of the code with no explanation (`if mark >= 40`). Why 40? Will someone change it in one place and forget the other three? Give it a name at the top: `PASS_MARK = 40`.

> 💭 **Pause and think:** Clean code is a kindness to people you'll never meet: the person who fixes your program after you've left, or the student who reads it to learn. Baba's book is clean in the same way: date, number, a few words, in the same order every night, so that anyone can read it. What would make your own notes, or your handwriting, kinder to the person who reads them next?

---

## Summary (read twice)

- `assert condition, "message"`: nothing happens if `True`; `AssertionError` if `False`.
- A **test file** imports your functions, checks them with `assert`, and prints `All tests passed` at the end.
- Test **normal** cases, **edges** (where the answer changes), **extremes**, and **strange** inputs.
- Run the tests after **every** change (regression testing).
- `raise ValueError("message")` when a function is given something it can't honestly work with. Better a loud error than a quiet wrong answer.
- To test that something raises: `try:` call it, `assert False`; `except ValueError: pass`.
- **Clean code (PEP 8):** clear names, `snake_case`, CONSTANTS for magic numbers, spaces, 4-space indents, one statement per line, docstrings, comments that say why, short functions.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Used `assert` with and without a message.
- [ ] Tested `grade` with 7 tests; broke it with Sir Rahim's order and saw the test catch it.
- [ ] Wrote `test_toolbox.py`; added tests for my own extra tools; all pass.
- [ ] Wrote `average` that raises `ValueError` for an empty list; tested that it raises.
- [ ] Compared the messy and the clean "passed" program; learned the PEP 8 table.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Write the test before you fix the bug.** When you find a bug, first write an `assert` that **fails** because of it (like `assert grade(85) == "A"`). Then fix the code until the test passes. Now that bug can never come back without you knowing. Every bug you ever fix becomes a test that guards your program for ever.

## Study tip

**Read other people's code.** Clean code is easier to recognise once you've seen a lot of it. This week, open two or three of Python's own example programs, or a classmate's program (with permission), and read them like a story. What makes some easy to follow and others hard? Steal the good habits. Every good writer is first a good reader, and the same is true for programmers.

---

## Revision questions

1. What does `assert x > 0` do when `x` is 5? When `x` is −2?
2. Which marks would you choose to test a function that gives `Pass` for 40 or more and `Fail` below? Why those?
3. What is regression testing, and why should you run your tests after every change?
4. Write `assert` lines to test `is_palindrome` (Week 10) with four good test cases.
5. When should a function `raise` an error instead of returning something? Give an example.
6. Write a test that checks `average([])` raises a `ValueError`.
7. Rewrite this as clean code, with good names and a constant:
   ```python
   def f(a,b):
     return a*b*0.9
   ```
   (`a` is a price, `b` a quantity, and Uncle gives 10% off.)

## Homework

1. Write `test_grade.py`: put the `grade` function and at least **10** tests in one file (normal, edges, extremes). Then deliberately put 3 different bugs into `grade` (one at a time): change a `>=` to `>`, swap two lines, change 65 to 56. Does your test file catch **each** bug? If one gets through, add a test that catches it.
2. Find the **messiest** program you've written so far (be honest!). Clean it up using the PEP 8 table: names, constants, spaces, docstrings, comments, functions. Keep both versions. Run them both: the output must be **exactly** the same. (Changing how code looks without changing what it does is called **refactoring**.)

---

## Connections: how today links to everything else

- **Week 4:** Sir Rahim's 85→C bug, caught today by one `assert`.
- **Week 3:** constants in CAPITALS. **Week 7:** docstrings and `toolbox.py`, now with tests.
- **Week 11:** test with empty lists and edges; wrong answers with no error are the most dangerous.
- **Yesterday:** `try`/`except`, now also used to test that errors are raised.
- **Tomorrow (Lab 14):** three old programs made crash-proof, with tests.
- **Software Engineering (later years):** professional testing tools (like `pytest` and `unittest`), which do exactly what you did today, with nicer reports.

## End of Programming, Chapter 67

After class, Sir Rahim stayed behind to clean the board. Zarak stayed too.

"Sir... the girl with 85. Did you ever see her again?"

Sir Rahim stopped wiping. "Yes. Six years later. She came back to the university, to teach."

"To teach what?"

"Programming." He smiled, a little sadly. "She told me she remembered that day. She said it was the day she decided computers were too important to be left to careless people like me."

Zarak didn't know what to say.

"She was right," said Sir Rahim. "So now I teach every student the one line I didn't write." He put down the cloth. "Her name is Miss Nadia. She teaches Data Structures in your second year. You'll meet her." He looked at Zarak over his glasses. "She tests **everything**."

---

## A word for you before you sleep

Today you learned to check your own work in code: `assert` to ask the questions, test files to ask them every time, `raise` to refuse what makes no sense, and clean code so others can check it too. None of it makes your program do anything new. All of it makes your program **trustworthy**. Users never see your tests, but they feel them: in the grades that are right, the receipts that add up, and the girl with 85 who gets her A.

---

## Notes (hard words explained)

- **[N1] assert:** a Python statement that checks a condition. If it's `False`, the program stops with an `AssertionError`. Used for testing.
- **[N2] Regression testing:** running your old tests again after a change, to make sure nothing that used to work has broken ("regressed").
- **[N3] Raise:** to start an exception yourself, with `raise ValueError("message")`, when your code meets something it can't handle.
- **[N4] pass:** a Python statement that does nothing. Used where Python needs a line but there's nothing to do.
- **[N5] PEP 8:** the official style guide for Python code: how to name things, space them and lay them out so all Python code looks familiar.
- **[N6] Magic number:** a number written in the middle of code with no name or explanation. Replace it with a named constant.
- **Refactoring:** changing how code is written (clearer names, smaller functions) without changing what it does.
