# Programming Week 7, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-07` folder (with `toolbox.py`), notebook, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Today, every exercise is a **function**. Some you'll predict, some you'll write, some you'll fix with the debugger. For each function you write, do three things: **name** it (one job), **write** it, and **test** it in the Shell with at least two inputs, including an edge.

## Yesterday, today, tomorrow

- **Yesterday (Lab 7):** your toolbox, `import toolbox`, pens version 3, Laila's game version 2.
- **Today:** 25 exercises on functions.
- **Tomorrow:** the Week 7 quiz, and the start of midterm revision.

## Our story: The unproved idea (Programming, Chapter 34)

Sir Rahim wrote a sentence on the board and turned to the class.

*Every even number bigger than 2 is the sum of two primes.*

"Check it," he said.

They checked. 4 = 2 + 2. 6 = 3 + 3. 8 = 3 + 5. 10 = 3 + 7, or 5 + 5. 12 = 5 + 7. Imran tried 100 and found 3 + 97.

"A man called Goldbach wrote this idea in a letter, in 1742," said Sir Rahim. "Mathematicians have checked it with computers for every even number up to four billion billion. It is true for every single one."

"So it's true," said Imran.

"Nobody knows." Sir Rahim put the marker down. "Checking is not proving. Nobody has ever **proved** that it works for **every** even number, forever. For more than 280 years, the greatest minds in the world have tried. Nobody has done it."

Zarak frowned. "But if it works for four billion billion numbers..."

"Then maybe the next one is different. Probably not. But **maybe**." Sir Rahim smiled. "Today, you'll write a function that checks it, and see it work for yourself. But remember: your program can check. Only a proof can be sure."

> **Big question for you:** Goldbach's idea has worked for every number anyone has ever tried, but nobody can prove it. Is it "true"? Many things in life are like this: we've always seen them, but we can't be **sure**. The sun has risen every morning. Your friend has always kept his promises. What's the difference between "it has always been true" and "it must be true"?

---

## How to work today

1. Folder: `Programming\Week-07\practice`. One file per exercise.
2. For every function: put it at the top, then 2 or 3 test calls at the bottom, with the expected answer in a comment.
3. You may copy `toolbox.py` into the `practice` folder and import from it.
4. If stuck: the **debugger** (F7 to step into a function), then [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `def is_leap_year(year):` and `return answer == "y"`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running.

**1.** 🟢
```python
def f(x):
    return x + 3

print(f(4) * 2)
```

**2.** 🟢
```python
def hello(name):
    print("Hi", name)

hello("Laila")
hello("Shahzeb")
```

**3.** 🟡
```python
def g(a, b):
    return a - b

print(g(10, 3), g(3, 10))
```

**4.** 🟡 Careful!
```python
x = 5

def change(x):
    x = 100
    return x

print(change(x))
print(x)
```

**5.** 🟡
```python
def mystery(n):
    if n % 2 == 0:
        return "even"
    return "odd"

for i in range(3):
    print(mystery(i))
```

**6.** 🟡
```python
def show(n):
    print(n * 2)

result = show(4)
print(result)
```

---

## Section B: Simple functions 🟢🟡 (Exercises 7–11)

**7.** 🟢 Write `cube(n)`, which returns n × n × n. Test: `cube(3)` → 27, `cube(-2)` → −8.

**8.** 🟢 Write `c_to_f(c)`, which turns Celsius into Fahrenheit: `c × 9 / 5 + 32`. Test: 100 → 212.0, 0 → 32.0, 37 → 98.6.

**9.** 🟡 Write `smallest(a, b, c)`, which returns the smallest of three numbers. Test: (4, 9, 2) → 2, (1, 1, 5) → 1.

**10.** 🟡 Write `count_letter(text, letter)`, which returns how many times the letter appears, ignoring capitals. Test: `count_letter("Baba has a bag of stones", "a")` → 5. `count_letter("Buner", "B")` → 1.

**11.** 🟡 Write `average3(a, b, c)`, which returns the average, and `is_pass(marks)`, which returns `True` if marks are 50 or more. In the main program, ask for three marks, and print the average (1 decimal) and `Pass` or `Fail`, using **both** functions.

---

## Section C: Functions with loops 🟡🟠 (Exercises 12–17)

**12.** 🟢 Write `draw_line(length, char="-")`. Test: `draw_line(10)` → `----------`, `draw_line(5, "=")` → `=====`.

**13.** 🟡 Write `draw_triangle(size)`, which draws a right-aligned triangle of `*` (Lab 6's Pattern B). Call it with 3 and 5.

**14.** 🟡 Write `sum_range(start, stop)`, which returns the sum of all whole numbers from `start` to `stop`, **including** `stop`. Test: (1, 100) → 5050, (5, 10) → 45.

**15.** 🟡 Write `power(base, exponent)` with a `for` loop (**not** `**`). Test: (2, 10) → 1024, (5, 0) → 1.

**16.** 🟡 Write `count_digits(n)` for a whole number `n` of 1 or more, using a `while` loop and `// 10`. Test: 2026 → 4, 7 → 1.

**17.** 🟠 Write `format_time(minutes)`, which returns the time as text in hours and minutes, like a clock: `format_time(125)` → `"02:05"`, `format_time(45)` → `"00:45"`, `format_time(600)` → `"10:00"`. (Remember `//`, `%` and `:02d`.)

---

## Section D: Tools that ask and decide 🟡🟠 (Exercises 18–21)

**18.** 🟡 Write `ask_positive(prompt)`, which asks for a number and keeps asking until it's **more than 0**, then returns it (as a `float`). Use it to ask for the length and width of a field, and print its area.

**19.** 🟡 **Calculator.** Write `add(a, b)` and `subtract(a, b)` (each returns the answer), and `show_menu()` (prints `1. Add  2. Subtract  3. Quit`). Main program: a `while True` loop that shows the menu, uses `ask_number` (from your toolbox) for the choice 1 to 3, and stops on 3.

**20.** 🟠 Write `is_leap_year(year)`. A year is a leap year if it divides by 4 **and not** by 100, **or** if it divides by 400. Test: 2024 → True, 1900 → False, 2000 → True, 2026 → False.

**21.** 🟠 Write `grade(marks)` (A 80+, B 65+, C 50+, otherwise F). Main program: ask for the marks of **5** students (with `ask_number` from 0 to 100), print each student's grade, and at the end print how many passed (C or better).

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

Run each one. Use the **debugger** (Ctrl + F5, **F7** into the function) to find out **why** it's wrong. Write what you saw, then fix it.

**22.** This should print `Total area: 22`. It crashes.
```python
def area(w, h):
    print(w * h)

total = area(3, 4) + area(2, 5)
print(f"Total area: {total}")
```

**23.** This should say whether a word has a vowel. `has_vowel("Buner")` gives `False`. Why?
```python
def has_vowel(word):
    for ch in word:
        if ch in "aeiou":
            return True
        else:
            return False

print(has_vowel("Buner"))
print(has_vowel("apple"))
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Twin primes.** Two primes are **twins** if they differ by 2, like (3, 5) and (11, 13). Using `is_prime` from your toolbox, print every pair of twin primes below 100, and count them. (There are 8.)

**25.** 🔴 **Goldbach.** Write `goldbach(n)`, which returns the **smallest** prime `p` such that `n − p` is also prime. Then, for every even number from 4 to 50, print it like `28 = 5 + 23`. Did any even number fail? (Change 50 to 1000. Still none? Goldbach would be pleased.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add your best new functions to `toolbox.py` (with docstrings): `is_leap_year`, `format_time`, `count_letter`...
4. Back up the `practice` folder and `toolbox.py`.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first (especially 4 and 6).
- [ ] Section B: five small functions, each tested in the Shell.
- [ ] Section C: functions with loops; `format_time` works for all three tests.
- [ ] Section D: tools that ask; the calculator; leap years.
- [ ] Section E: both bugs found **with the debugger** (F7).
- [ ] Section F: at least one challenge.
- [ ] Best functions added to `toolbox.py`; checked, scored, backed up.

## Skill tip

**Write the test before the function.** Before writing `is_leap_year`, write the test calls at the bottom of the file: `print(is_leap_year(2024), "should be True")`, and so on for 1900, 2000 and 2026. Then write the function until all four are right. Knowing exactly what "right" looks like **before** you start makes the code much easier to write. Professional programmers call this *test-first*.

## Study tip

**Space out your revision.** The midterm is next week. Don't wait to revise everything the night before. Tonight, 20 minutes on Week 1 and 2's one-page tables. Tomorrow, Weeks 3 and 4. Your memory holds things much better when you meet them again and again with gaps in between, than when you cram them all at once.

---

## Connections: how today links to everything else

- **This week:** `def`, parameters, `return`, scope, defaults, `import`.
- **Week 3:** `//`, `%` and `:02d`, now inside `format_time`.
- **Week 4:** `and`, `or`, `not` for the leap year; grades as a function.
- **Week 6:** primes, now tools for twins and Goldbach.
- **Week 8:** the **midterm**, Weeks 1 to 7. Functions will be in it.
- **Discrete Structures (Semester 2):** you'll learn what a **proof** is, the thing that turns "always worked" into "always true".

## End of Programming, Chapter 34

Zarak ran `goldbach` for every even number up to 10,000. Five thousand lines poured down the Shell, each one ending with two primes. None failed.

Then he changed it to 100,000. It took longer. None failed.

He sat looking at the screen. Fifty thousand even numbers, and every single one had kept Goldbach's promise. And still, Sir Rahim said, nobody could be **sure**.

Imran leaned over. "Still checking?"

"I thought, if I go far enough, I'd find the answer."

"Sir says computers have gone to four billion billion."

"I know." Zarak closed the Shell. "It's strange. A function can check a million cases in a second. But it can't check **all** of them. Not ever. There's always one more."

Imran thought about it. "Like counting sheep," he said. "You can count the ones that came home. You can't count the ones that will be born next year."

Zarak laughed. But he wrote it in his notebook anyway, under Goldbach: *checking is not proving.*

---

## A word for you

Today you wrote twenty-five functions, and some of them tested an idea that the world's best mathematicians still can't prove. Notice how much easier the hard problems became once `is_prime` was a tool: twin primes and Goldbach took only a few lines each. That's the power of building on your own tools. And remember Sir Rahim's lesson: a program can **check**, but understanding **why** is still your job.
