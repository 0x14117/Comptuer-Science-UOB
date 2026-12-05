# Programming Week 5, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-05` folder, notebook, pencil, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Loops, loops, loops. Today you'll count, add, multiply, reverse numbers, turn numbers into binary, guess secret numbers, and find out whether a number is prime. Some of these are famous problems that computer science students all over the world solve in their first months. Today, so do you.

Before each loop, ask the three questions: **Where does it start? When does it stop? What changes each time?**

## Yesterday, today, tomorrow

- **Yesterday (Lab 5):** the sheep counter at the gate.
- **Today:** 25 exercises on `while` loops.
- **Tomorrow:** the Week 5 quiz.

## Our story: The grain on the chessboard (Programming, Chapter 24)

Imran told the story in the lab, while they waited for the computers to start.

"There was a king in India, long ago, who loved the game of chess. He asked the man who invented it, 'What reward do you want?' The man said, 'Just some wheat. Put one grain on the first square of the chessboard. Two on the second. Four on the third. Double it each time, all 64 squares.'"

"That's nothing," said a boy at the next computer. "A few bags."

"That's what the king thought," said Imran. "He laughed and agreed. But by the end, there wasn't enough wheat in the whole kingdom. Not in the whole world."

Zarak didn't believe it. So he wrote a loop: start with 1 grain, double it, count the squares. When does it pass **one million** grains on a single square?

He pressed F5. **Square 21.**

Only twenty-one squares out of sixty-four, and already a million grains on one square. He changed the loop to go all the way to 64. The number that came out was so long it went off the edge of the screen.

The boy at the next computer stopped laughing.

> **Big question for you:** Doubling looks small at the start (1, 2, 4, 8) and then becomes impossibly huge. Things that grow by doubling are everywhere: rumours, savings, diseases, debts, good habits. Where in your life could something small, repeated and doubling, become very big? Is that a warning, or a hope?

---

## How to work today

1. Folder: `Programming\Week-05\practice`. One file per exercise.
2. For every loop: write **start**, **condition** and **update** in a comment before you code it.
3. Trace the **first two** and **last two** iterations on paper.
4. If a program never stops: **Stop** button (Ctrl + F2). Find the missing or wrong update.
5. Hints: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `while number > 0:` `digit = number % 10` `number //= 10`

---

## Section A: Trace it 🟢🟡 (Exercises 1–6)

Trace on paper first, then run.

**1.** 🟢
```python
i = 1
while i < 10:
    print(i, end=" ")
    i += 2
```

**2.** 🟢 What is printed?
```python
n = 1
while n < 50:
    n *= 2
print(n)
```

**3.** 🟢
```python
total = 0
k = 5
while k > 0:
    total += k
    k -= 1
print(total)
```

**4.** 🟡 What is printed?
```python
x = 10
while x > 0:
    x -= 4
print(x)
```

**5.** 🟡 How many times can you halve 100 (with `//`) before you reach 1? What does this print?
```python
count = 0
n = 100
while n > 1:
    n //= 2
    count += 1
print(count)
```

**6.** 🟢 What happens when you run this? Why? Fix it.
```python
i = 0
while i < 5:
    print(i)
```

---

## Section B: Counting loops 🟢🟡 (Exercises 7–12)

**7.** 🟢 Print the numbers 1 to 20 on **one** line, with spaces.

**8.** 🟢 Count down from 10 to 1, one per line, then print `Lift off!`

**9.** 🟢 Print the multiples of 3 from 3 to 30.

**10.** 🟡 **Any times table.** Ask for a number and print its times table from × 1 to × 10, like `6 x 1 = 6`.

**11.** 🟡 Add up all the **odd** numbers from 1 to 99. Print the total.

**12.** 🟡 **Factorial.** The factorial of n (written n!) is 1 × 2 × 3 × ... × n. Ask for n and print n!.
Tests: 5 → 120. 10 → 3628800. 1 → 1.

---

## Section C: Loops that don't know how many times 🟡🟠 (Exercises 13–17)

**13.** 🟡 Ask for a whole number and print how many **digits** it has.
Tests: 12345 → 5. 7 → 1.

**14.** 🟠 **Reverse a number.** Ask for a number and print it backwards **as a number**.
Tests: 1234 → 4321. 1200 → 21 (why?).

**15.** 🟠 **Decimal to binary** (ICT Week 5!). Ask for a whole number above 0 and print it in binary. Remember the method: divide by 2 again and again, and read the remainders **from the bottom up**.
Tests: 13 → 1101. 45 → 101101. 1 → 1.

**16.** 🟡 **The chessboard.** One grain on square 1, two on square 2, four on square 3, doubling each time. On which square does the number of grains first reach **1,000,000** or more? How many grains are on that square?
Answer to check: square 21, 1,048,576 grains.

**17.** 🟡 **Village growth.** A village has 2,000 people. Each year it grows by 3% (count only whole people: use `//`). After how many years will it have at least 3,000 people?

---

## Section D: Loops with input 🟡🟠 (Exercises 18–22)

**18.** 🟢 **Sentinel.** Ask for numbers until the user types 0. Print how many numbers were entered and their total.

**19.** 🟡 **Validation.** Ask for a number from 1 to 10. Keep asking until it's valid. Then print `Thank you: 7` (with their number).

**20.** 🟠 **Guess the number.** The secret number is 37 (store it in a constant). The user guesses until they get it. After each wrong guess, say `Too high` or `Too low`. At the end: `Correct! You took 5 guesses.`

**21.** 🟡 **PIN.** The PIN is `1234`. Give the user 3 tries. Print `Welcome` or `Card blocked`. Use a flag.

**22.** 🟠 **The smallest.** Ask for numbers until the user types `done`. Print the **smallest**. (Numbers can be negative. What should `smallest` start as? Hint: not 0.)

---

## Section E: Find and fix 🟠 (Exercise 23)

**23.** This should print the average of the numbers entered before the 0. With `10`, `20`, `0` it should print `15.0`. What does it print? Why? Fix it using a **priming read**.
```python
count = 0
total = 0
n = 1
while n != 0:
    n = int(input("Number (0 to stop): "))
    total += n
    count += 1
print(total / count)
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **The 3n + 1 puzzle.** Start with any whole number above 0. If it's even, halve it. If it's odd, multiply by 3 and add 1. Repeat until you reach 1. Ask for a number and print every step, and then how many steps it took.
Tests: 6 → 6 3 10 5 16 8 4 2 1, **8 steps**. 27 → **111 steps** (try it!).
(Nobody in the world has ever proved that this **always** reaches 1, for every number. It's one of the most famous unsolved problems in mathematics, called the **Collatz conjecture**. Every number ever tested reaches 1. But nobody knows why.)

**25.** 🔴 **Is it prime?** A **prime** number is a whole number above 1 that can only be divided exactly by 1 and itself (2, 3, 5, 7, 11, 13...). Ask for a number and say if it's prime. Try dividing by 2, 3, 4... and stop as soon as you find a divisor. (Even better: you only need to try divisors `d` while `d * d <= n`. Why?)
Tests: 97 → prime. 91 → not prime (7 × 13). 2 → prime. 1 → not prime.

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: traced all 6 first; fixed the infinite loop.
- [ ] Section B: counting loops, including factorial.
- [ ] Section C: digits, reverse, binary, chessboard, village.
- [ ] Section D: sentinel, validation, guessing game, PIN, smallest.
- [ ] Section E: found why the average was wrong.
- [ ] Section F: at least one challenge.
- [ ] Checked, scored, bug diary updated, backed up.

## Skill tip

**Write the three parts first.** Before the code of any loop, write three comments: `# start: ...`, `# stop when: ...`, `# each time: ...`. Then the code almost writes itself. If you can't fill in one of the three, you don't understand the loop yet, and that's the moment to think, not to type.

## Study tip

**Play with the numbers.** After an exercise works, change the numbers and see what happens: the chessboard up to 64 squares, the 3n + 1 puzzle with 97, the prime test with your phone number. Curiosity turns exercises into discoveries, and discoveries stay in your memory much longer than exercises.

---

## Connections: how today links to everything else

- **This week:** every kind of `while` loop.
- **Week 3:** `//` and `%` for digits, now in loops of any length.
- **ICT Week 5:** decimal to binary (Exercise 15) is exactly the method you're learning there by hand.
- **Week 6:** `for` loops, a shorter way to write counting loops like Exercises 7 to 12.
- **Week 7:** functions: `is_prime(n)` will become a tool you can reuse anywhere.
- **Discrete Structures (Semester 2) and Algorithms:** primes, factorials, and doubling are all central ideas.

## End of Programming, Chapter 24

At the end of the day, Zarak showed Baba the chessboard program.

"One grain, then two, then four. By the twenty-first square, a million."

Baba thought about it. "A million grains of wheat. That's about..." He measured with his hands. "Forty kilos? Fifty?"

"Something like that. But by the last square, Baba, there isn't enough wheat in the world."

Baba didn't look surprised. "That's how a flock grows, if nothing stops it," he said. "Two sheep become four, four become eight. My grandfather started with six." He looked at the hillside, where his forty-five were settling for the night. "But the wolves, the winters, the market. Something always stops it."

"In the program, nothing stops it."

"Then your program," said Baba, "has never met a wolf."

---

## A word for you

Some of today's problems (the binary conversion, the 3n + 1 puzzle, the prime test) are problems that students at the world's best universities also solve in their first weeks. You solved them in a village in Buner, with a laptop and a notebook. The problems don't care where you are. Neither does your mind.
