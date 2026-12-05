# Programming Week 15, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-15` folder, your `toolbox.py`, notebook, a pen, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Today: recursion, and planning. Two habits for the whole day. For every recursive function, write the **base case first**, and ask: "Does every call get **closer** to it?" And for every planning exercise, use **paper** before Thonny. Some of today's exercises have no code at all. They're just as important.

## Yesterday, today, tomorrow

- **Yesterday (Lab 15):** the Flock Manager's plan, `flock_tools.py`, tests, and the menu. And a lamb called Gulgul.
- **Today:** 25 exercises on recursion and decomposition.
- **Tomorrow:** the Week 15 quiz.

## Our story: The stepped wall (Programming, Chapter 74)

On Thursday, at Ustad Gul's stall, Imran showed Zarak his notebook.

"My final project," he said. "For my father."

Imran's father was a mason, like Mamu. Every job started the same way: a customer asked "How much?", and Imran's father sat with a pencil for an hour, working out how many bricks, how many bags of cement, how much sand, and then how much money. Half the time he made a mistake, and either lost money or lost the job.

Imran had written: **THE BRICK CALCULATOR. Requirements.** Then a list. Then a structure chart, a bit crooked, with boxes for walls, bricks, cement and cost.

"There's one thing I can't work out," said Imran. He drew a wall that went up in steps at the end, like a staircase. "My father builds the ends of garden walls like this. Five bricks on the bottom row, four on the next, then three, two, one. How many bricks is that?"

"Fifteen," said Zarak, counting.

"But what if it's twenty steps? Or forty?" Imran tapped the drawing. "Then I remembered Monday. A stepped wall of five is... the bottom row of five, plus a stepped wall of **four**."

Zarak grinned. "And a stepped wall of four is four, plus a stepped wall of three..."

"...until a stepped wall of nothing, which is nothing." Imran wrote it in Python, right there in his notebook, in four lines.

That evening, he showed his father. His father looked at the four lines for a long time, without understanding the Python. Then Imran explained it in Pashto: "The bottom row, and what's on top of it."

His father put down his tea. "But that's how I count them," he said. "I've always counted them like that. The bottom row, and what's on top."

> **Big question for you:** Imran's father had been using recursion all his life, without the word. Many "new" ideas in science are names for things that skilled people have always done. What do you think a university can teach someone who already knows how to do a thing? And what can that person teach the university?

---

## How to work today

1. Folder: `Programming\Week-15\practice`. One file per coding exercise. Exercises 17 to 19 are on **paper** (or in a `.txt` file).
2. Recursive functions: base case first. Then test with `assert`: the base case itself, one step above it, and a normal case.
3. No loops in Sections A to C, except where an exercise asks for one. That's the point!
4. If stuck: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `return nums[0] + total(nums[1:])` and `def give_test(name, table):`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running. Draw the calls on paper if it helps.

**1.** 🟢 (Look carefully: where is the `print`?)
```python
def up(n):
    if n == 0:
        return
    up(n - 1)
    print(n)


up(3)
```

**2.** 🟢
```python
def f(n):
    if n == 1:
        return 1
    return n + f(n - 1)


print(f(4))
```

**3.** 🟢
```python
def g(text):
    if text == "":
        return 0
    return 1 + g(text[1:])


print(g("Buner"))
```

**4.** 🟡
```python
def echo(n):
    if n == 0:
        print("bottom")
        return
    print("down", n)
    echo(n - 1)
    print("up", n)


echo(2)
```

**5.** 🟡
```python
def mystery(nums):
    if nums == []:
        return []
    return mystery(nums[1:]) + [nums[0]]


print(mystery([1, 2, 3]))
```

**6.** 🟡 What happens with each call?
```python
def h(n):
    if n == 0:
        return 0
    return n + h(n - 2)


print(h(4))
print(h(5))
```

---

## Section B: Write it recursively 🟢🟡🟠 (Exercises 7–12)

No loops! Each function gets at least three `assert` tests.

**7.** 🟢 **Imran's stepped wall.** `sum_to(n)` returns 1 + 2 + ... + n, the bricks in a stepped wall of `n` steps. `sum_to(5)` → 15; `sum_to(0)` → 0. Then print `sum_to(100)`.

**8.** 🟢 `repeat(text, n)` returns `text` written `n` times, **without** using `*`. `repeat("ba", 3)` → `"bababa"`; `repeat("x", 0)` → `""`.

**9.** 🟡 `count_evens(nums)` returns how many numbers in the list are even. `count_evens([2, 5, 8, 11, 4])` → 3; `count_evens([])` → 0.

**10.** 🟡 `product(nums)` multiplies all the numbers in a list. `product([2, 3, 4])` → 24. What should `product([])` be? (Think: what number can you multiply by, and change nothing?)

**11.** 🟡 `is_sorted(nums)` returns `True` if the list is in order, smallest first (Week 11). `[3, 8, 12, 19]` → `True`; `[3, 12, 8]` → `False`; `[]`, `[7]` and `[2, 2, 3]` → `True`.

**12.** 🟠 **Fibonacci.** The Fibonacci numbers **[N1]** start 0, 1, and then each one is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8, 13... They appear in sunflower seeds and pine cones. Write `fib(n)`, where `fib(0)` is 0, `fib(1)` is 1, and `fib(n)` is `fib(n - 1) + fib(n - 2)`. Test `fib(10)` → 55. Then try `fib(25)`, `fib(30)` and `fib(32)`, and notice how much **longer** each one takes. Draw the calls for `fib(4)` on paper as a tree, and count how many times `fib(2)` is worked out. Why is it so slow?

---

## Section C: Trace and fix 🟡🟠 (Exercises 13–16)

**13.** 🟡 On paper, draw the call stack for `sum_to(3)` (Exercise 7), going down and coming back up, as on Day 1, with every return value.

**14.** 🟡 This crashes for every list. Run it with `total([1, 2])`. Which error do you get? (It's **not** a `RecursionError`. Why not?) Fix it.
```python
def total(nums):
    return nums[0] + total(nums[1:])
```

**15.** 🟡 `countdown(3)` never says `Go!`. Why? Fix it. Then make sure `countdown(-2)` is safe too.
```python
def countdown(n):
    if n == 0:
        print("Go!")
    else:
        print(n)
        countdown(n + 1)
```

**16.** 🟠 `factorial(1)` prints `None`, and `factorial(3)` crashes with a `TypeError`. One word is missing. Which, and why does it cause these two different problems?
```python
def factorial(n):
    if n == 0:
        return 1
    n * factorial(n - 1)
```

---

## Section D: Plan it 🟢🟡🟠 (Exercises 17–21)

**17.** 🟢 **Requirements.** Imran asked his father questions. Here are the answers. Turn them into a numbered list of requirements, sorted into **must have** and **nice to have**:

> "I need to know how many bricks for a wall: I'll tell you how long and how high, in feet. And how many bags of cement. Then the price, because that's what the customer asks. Bricks are 18 rupees each now, but the price changes every month. Cement is 1,450 a bag. Sometimes I build three or four walls for one house, so I need the total. It would be nice to print it for the customer, but I can just copy it by hand. And it would be nice if it remembered old jobs, but that's not important. Oh, and my hands are full of cement, so not too much typing!"

**18.** 🟡 **Structure chart.** Draw a structure chart for Laila's **class library**: the teacher can add a book, lend a book to a child (it records the date), take a book back, and see a list of books that have been out for more than 14 days. Every book and every loan must be saved in files. Name every bottom box as a function.

**19.** 🟡 **Data design.** For the class library in Exercise 18, design the files: their names, their headers, and three example lines each. Then say what shape each file has in Python (a dictionary? a list of lists?) and why.

**20.** 🟠 **Stubs.** Write Imran's brick calculator as a program of **stubs**, from this plan. It must run, and every menu choice must work, without doing anything useful yet:
```
brick-calculator.py (the menu: 1. Add a wall  2. Show the job  3. New job  4. Close)
  add a wall:  ask_number (length in feet)  ask_number (height in feet)
               wall_bricks(length, height)  cement_bags(bricks)
  show job:    job_cost(walls)  show_job(walls)
  constants:   BRICK_PRICE = 18, CEMENT_PRICE = 1450
  data:        walls = a list of [length, height, bricks]
```
Then fill in **one** stub: `wall_bricks(length, height)` returns `length * height * 5` (about 5 bricks for every square foot of wall). Test it: a wall 10 feet long and 6 high needs 300 bricks.

**21.** 🟠 **Finish Miss Saima's program.** Take `times-test.py` from Day 2 (with `save_score` and `ask_answer` filled in) and fill in the other three stubs:
- `give_test(name, table)`: asks `QUESTIONS` questions, each `table` times a random number from 1 to 10, using `ask_answer`; returns the score.
- `load_scores(filename)`: the opposite of `save_score`: returns a list of `[name, table, score]` with **whole numbers**, or `[]` if there's no file yet. Bad lines are skipped with a warning.
- `class_report(scores)`: each child's **best** score (in alphabetical order), and the average of all tests, to 1 decimal place. If there are no scores yet: `No tests yet.`

Test `save_score` and `load_scores` with a round trip, on a **test** file: save Laila 7 9, Laila 8 6, Gul 7 10, load them, and check. Then `class_report` on those should print Gul's best 10, Laila's best 9, and an average of 8.3.

---

## Section E: Think like a builder 🟡🟠 (Exercises 22–23)

**22.** 🟡 **The same rule, twice.** A student's Flock Manager checks the kind of animal in **two** places. One of them has a mistake. Find it. Which animal can be **typed in** the menu but is then lost when the file is **loaded** again? How does Lab 15's `add_animal` stop this from ever happening?
```python
# in the menu
if kind == "sheep" or kind == "goat" or kind == "lamb":
    flock[name] = kind

# in load_flock
if kind in ["sheep", "goat", "lambs"]:
    flock[name] = kind
```

**23.** 🟠 **Recursion or a loop?** Write `sum_to` (Exercise 7) and `reverse` (Day 1) again, with **loops** this time. Then run the recursive `sum_to(2000)` and the loop `sum_to(2000)`. What happens to each, and why? Write two sentences: when would you choose recursion, and when a loop?

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Binary search, recursively.** In Week 11, binary search used a `while` loop. But it's naturally recursive: look at the middle; if it's not the one, do **the same search** on one half. Write `search(items, target, low, high)`, which searches only between `low` and `high`, and calls itself on the left half or the right half. Base cases: `low > high` (nothing left: return -1), or the middle is the target (return `mid`). Then write `binary_search(items, target)`, which just calls `search(items, target, 0, len(items) - 1)`. Test it with all 7 tests from Week 14's Exercise 17.

**25.** 🔴 **Mamu's three piles.** Mamu has a pile of stones of different sizes on spot A, the biggest at the bottom, the smallest on top. He wants the whole pile on spot C. Rules: move **one** stone at a time, from the top of one pile to the top of another, and **never** put a bigger stone on a smaller one. Spot B can be used to help. (This puzzle is famous: it's called the **Tower of Hanoi**.)

The recursive idea: to move a pile of `n` stones from A to C, first move the top `n - 1` stones out of the way to B (using C to help), then move the biggest stone from A to C, then move the `n - 1` stones from B onto it at C (using A to help). A pile of 0 stones needs no moves.

Write `hanoi(n, start, end, spare)` that **prints** each move (`Move stone 1 from A to C`) and **returns** the number of moves. `hanoi(3, "A", "C", "B")` should print 7 moves. Then find the number of moves for 1, 2, 4, 5 and 10 stones. Can you see the pattern? (Hint: add 1 to each.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add `sum_to` and `is_sorted` to `toolbox.py`, and their tests to `test_toolbox.py`.
4. Upload the `practice` folder to GitHub.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first.
- [ ] Section B: six recursive functions, no loops, each with tests; felt `fib` slow down.
- [ ] Section C: drew a call stack; fixed three broken recursive functions.
- [ ] Section D: requirements, a structure chart and a data design on paper; brick calculator stubs; Miss Saima's program finished.
- [ ] Section E: found the twin rule; compared recursion and loops.
- [ ] Section F: at least one challenge.
- [ ] Toolbox and tests updated; checked, scored, uploaded.

## Skill tip

**Three questions for every recursive function.** Before you run it, ask: (1) **Is there a base case**, and does it return the right thing? (2) **Does every call get smaller**, towards the base case, for **every** possible input, even 0 and negative numbers? (3) **Does the recursive case `return`** its answer? Exercises 14, 15 and 16 each break one of these. If you check all three, your recursive functions will almost always work the first time.

## Study tip

**Keep a "plans" page.** In the back of your notebook, start a page called "Programs I could build", and write down every idea you have for a program for someone you know: Imran's brick calculator, Laila's library, Uncle's repair book, Bibi's kitchen. For each one, just the user, and three requirements. You'll never run out of projects, and next semester, when you learn more, you'll come back to them.

---

## Connections: how today links to everything else

- **Day 1:** base case, recursive case, the call stack, `RecursionError`. **Day 2:** requirements, structure charts, data design, stubs.
- **Week 10:** slices and string reversing. **Week 11:** `is_sorted`, binary search, now recursive.
- **Week 12:** dictionaries for "best score per child" (Exercise 21). **Week 13:** files and the round trip.
- **Week 14:** tests for every function; Exercise 14's `IndexError`, Exercise 16's `TypeError`.
- **Lab 15:** "one rule, one place" (Exercise 22).
- **Next week:** the Flock Manager, finished, and your final test.

## End of Programming, Chapter 74

At the end of the evening, Imran's father asked him to do it again with the computer: a stepped wall of forty.

Imran typed `print(sum_to(40))`.

`820`

His father checked on paper, row by row, for twenty minutes, while Imran waited and his mother brought more tea. At the end, his father wrote the number at the bottom of the page, and circled it.

**820.**

He looked at it, and at the screen, and back at the paper.

"Twenty minutes for me," he said. "Less than one second for the machine."

"But you checked it, Abba," said Imran. "That's important too. Our teacher says: if two ways of counting agree, you can trust them."

His father thought about that. Then he tore the page out of his notebook, folded it, and gave it to Imran.

"Put it in your project," he said. "In the plan. So the machine knows it was checked by a mason."

---

## A word for you

Twenty-five exercises on two ideas that look different, but are really one: **break big problems into smaller ones**. In recursion, the smaller problem is a copy of the big one. In decomposition, the smaller problems are the parts of a plan. Both start with the same question: "What's one step, and what's left?" Next week you'll use both to finish the biggest thing you've ever built. You're ready.

---

## Notes (hard words explained)

- **[N1] Fibonacci numbers:** the sequence 0, 1, 1, 2, 3, 5, 8, 13, 21..., where each number is the sum of the two before it. Named after an Italian mathematician who wrote about them 800 years ago (Indian mathematicians knew them even earlier).
- **Tower of Hanoi:** a famous puzzle about moving a pile of discs from one place to another, one at a time, never putting a bigger disc on a smaller one. It's a classic example of recursion.
- **Square foot:** the area of a square 1 foot long and 1 foot wide. A wall 10 feet long and 6 feet high is 60 square feet.
