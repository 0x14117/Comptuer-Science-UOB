# Programming Week 6, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-06` folder, squared paper, pencil, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

`for` loops, `range`, nested loops, `break` and `continue`: today you'll use them all. Some exercises are about numbers (primes, perfect numbers), some are about pictures (patterns), some are about time and text. And two of them have bugs that the **debugger** will help you find.

Remember: if anything confuses you, press **Ctrl + F5** and step through it with **F6**.

## Yesterday, today, tomorrow

- **Yesterday (Lab 6):** the times table, patterns, the pens and the practice game.
- **Today:** 25 exercises on `for` loops.
- **Tomorrow:** the Week 6 quiz.

## Our story: The perfect numbers (Programming, Chapter 29)

Sir Rahim wrote three numbers on the board: **6**, **28**, **496**.

"The ancient Greeks called these **perfect** numbers," he said. "Look at 6. What divides it exactly, apart from 6 itself?"

"1, 2 and 3," said Imran.

"Add them."

"Six."

"The number is the sum of its own divisors. Now 28: 1, 2, 4, 7, 14." He added them on the board. **28.** "People have searched for these numbers by hand for more than two thousand years. For well over a thousand of those years, only four were known. Four! Today, with a nested loop, you'll find the first three in about one second."

Zarak raised his hand. "Sir, why are they called perfect?"

Sir Rahim thought for a moment. "Because they're complete. They're made exactly of their own parts. Nothing missing, nothing extra." He put down the marker. "Most numbers are not like that. Most numbers are either a bit more than their parts, or a bit less. Like most people."

> **Big question for you:** A "perfect" number is exactly the sum of its parts. Sir Rahim says most people are "a bit more, or a bit less" than their parts. What does it mean for a person to be more than the sum of their parts? Is a family, or a team, ever more than the people in it?

---

## How to work today

1. Folder: `Programming\Week-06\practice`. One file per exercise.
2. For patterns: squared paper first, find the rule, then code.
3. For every `range`, ask: "Is the last number included?"
4. If stuck: use the **debugger**, then [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `for d in range(2, n):` and `if n % d == 0:`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

**1.** 🟢
```python
for i in range(3):
    print(i, end=" ")
```

**2.** 🟢
```python
for i in range(2, 12, 3):
    print(i, end=" ")
```

**3.** 🟡
```python
total = 0
for i in range(1, 5):
    total += i * i
print(total)
```

**4.** 🟡 How many lines are printed? Write them all.
```python
for i in range(3):
    for j in range(2):
        print(i, j)
```

**5.** 🟢
```python
for n in range(10):
    if n == 4:
        break
    print(n, end=" ")
```

**6.** 🟡
```python
for ch in "banana":
    if ch == "a":
        continue
    print(ch, end="")
```

---

## Section B: `for` basics 🟢🟡 (Exercises 7–11)

**7.** 🟢 Print 10, 20, 30, ... 100 with **one** `range`.

**8.** 🟢 Add up all the multiples of 5 from 5 to 100. (Answer: 1050.)

**9.** 🟡 Ask for `n` and print n! (factorial) with a `for` loop. (5 → 120.)

**10.** 🟡 Ask for a word and print it **backwards**, using a `for` loop over its letters. (`Buner` → `renuB`.)

**11.** 🟡 Ask for a sentence and a letter. Print how many times the letter appears (ignore capitals).
Test: `Baba has a bag of stones`, `a` → 5.

---

## Section C: Nested loops and patterns 🟡🟠 (Exercises 12–17)

**12.** 🟢 Ask for a width and a height, and print a rectangle of `*` of that size.

**13.** 🟡 Print this (size 4), using nested loops:
```
1
22
333
4444
```

**14.** 🟡 Print a 5 × 5 multiplication table (no header), with each number taking 4 spaces.

**15.** 🟡 **Two dice.** Using nested loops over the two dice (1 to 6 each), count how many ways the two dice can add up to **7**. Also print each way, like `1 + 6`.

**16.** 🟡 Print 6 rows of 10 characters, where the **odd** rows (1st, 3rd, 5th) are `*` and the **even** rows are `-`.

**17.** 🟠 **The timetable.** Print every time from **09:00** to **11:45**, every 15 minutes, on one line: `09:00 09:15 09:30 ...`. Use a nested loop: hours outside, minutes inside. (Remember `:02d`.)

---

## Section D: `break` and `continue` 🟡🟠 (Exercises 18–21)

**18.** 🟡 Find the first number **above 1000** that is divisible by **both** 7 and 11. Use `break`.

**19.** 🟡 Add up the numbers from 1 to 100, but **skip** the multiples of 3. Use `continue`. (Answer: 3367.)

**20.** 🟡 With `while True` and `break`: ask for numbers until the user types `done`, then print their average (or `No numbers.` if none).

**21.** 🟠 Ask for a word and a letter. Print the **position** (1 for the first letter) of the **first** time the letter appears, or `Not found`. Use `break`.
Tests: `Zarak`, `a` → 2. `Zarak`, `k` → 5. `Zarak`, `x` → Not found.

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

Run each program. It gives the wrong answer. Use the **debugger** (Ctrl + F5, then F6) to watch the variables and find out **why**. Write what you saw, then fix it.

**22.** This should print a triangle of 5 rows. It prints 4.
```python
size = 5
for row in range(1, size):
    print("*" * row)
```

**23.** This should print the total of 1 to 5 (15). It prints 5.
```python
for n in range(1, 6):
    total = 0
    total += n
print(total)
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **All the primes.** Print every prime number from 2 to 100, on one line. Use a nested loop: the outer loop goes through the numbers; the inner loop tries divisors, and **breaks** as soon as it finds one. Count them too. (There are 25.)

**25.** 🔴 **Perfect numbers.** A number is **perfect** if it equals the sum of its divisors (not counting itself). For example, 6 = 1 + 2 + 3. Find all the perfect numbers from 2 to 1,000. (There are 3. Which?)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first.
- [ ] Section B: `for` with `range` and with strings.
- [ ] Section C: patterns planned on squared paper; dice and timetable.
- [ ] Section D: `break` and `continue` used correctly.
- [ ] Section E: both bugs found **with the debugger**.
- [ ] Section F: at least one challenge.
- [ ] Checked, scored, bug diary updated, backed up.

## Skill tip

**Count the work in a nested loop.** Before running Exercise 25, estimate: the outer loop runs about 1,000 times, the inner loop up to 1,000 times. That's up to a **million** steps. Still fast for a computer (about a second). But up to 1,000,000 would be a **million million** steps: hours! Good programmers estimate the work **before** running. You'll study this properly in your Algorithms course.

## Study tip

**Mix up the order.** Don't always do exercises from 1 to 25. Today, try starting from Section C, then A, then F. When you mix topics, your brain has to **choose** the right tool each time, which is exactly what it must do in an exam. Practising in a fixed order trains you for a test that never comes.

---

## Connections: how today links to everything else

- **This week:** `for`, `range`, nested loops, `break`, `continue`, the debugger.
- **Week 5:** the prime test with `while`; today with `for` and `break`.
- **Week 3:** `:02d` for times; `%` for divisibility.
- **ICT Week 6:** tables in Word; Exercise 14 is a table in the Shell.
- **Week 7:** functions: `is_prime(n)` and `sum_of_divisors(n)` will make Exercises 24 and 25 much shorter.
- **Discrete Structures (Semester 2):** primes, divisors and counting (like the two dice) are all central topics.

## End of Programming, Chapter 29

Zarak's program found them in under a second: **6, 28, 496**.

Then, just to see, he changed 1,000 to 10,000. He pressed F5, and waited. And waited. Ten seconds. Twenty. He almost pressed Stop. Then: **8128**.

The fourth perfect number. The last one the Greeks knew.

He sat back. A loop inside a loop, ten thousand times ten thousand, and the computer had found in half a minute what took humans centuries.

Imran looked over. "What did you find?"

"8128. A perfect number."

"Is there a fifth?"

Zarak checked on his phone. There was: 33,550,336. "My program would need..." He did the sum in his head: thirty million times thirty million. He laughed. "Years, probably."

"So you'd need a better algorithm," said Imran.

"Or a lot of patience," said Zarak, and thought of Imran's grandmother, and her two years at the loom.

---

## A word for you

Today you found numbers that the greatest mathematicians of ancient Greece searched for by hand. A loop inside a loop, and a little patience. But you also saw the limit: some problems are too big even for a fast computer, unless you find a **smarter** way. Speed is the machine's gift. Cleverness is yours. You'll need both.
