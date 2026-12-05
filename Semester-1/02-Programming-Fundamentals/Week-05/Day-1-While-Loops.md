# Programming Week 5, Day 1: Repeating with `while`

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-05` folder, notebook, a pen

---

## Welcome to Week 5, my friend

Four weeks ago, Baba's algorithm had a line you couldn't program yet: *"Repeat step 3 until no more sheep come out."* Today you can. A **loop** lets a program do the same thing again and again: ten times, a thousand times, or until something happens. It's the last of the four great powers of programming (sequence, variables, decisions, **repetition**), and with it, the computer's speed finally becomes useful.

## Yesterday, today, tomorrow

- **Last week:** decisions with `if`, `elif`, `else`, `and`, `or`, `not`.
- **Today:** the **`while` loop**: its condition, its body, and the **update** that makes it stop; **counters** and **totals**; **infinite loops** and how to escape them; **tracing** loops.
- **Tomorrow:** loops with **input**: keep asking until the user says stop, until the input is valid, or until the tries run out.

## Our story: A billion stones (Programming, Chapter 21)

Sir Rahim came into the lab carrying a small cloth bag. He emptied it on the desk: a heap of dried chickpeas.

"Imran. Count them for me, please. Out loud."

Imran began. "One, two, three, four..." At forty-seven, he lost his place, and had to start again. The class laughed. At about eighty, Sir Rahim stopped him.

"How did you count?" he asked.

"I... took one, said the next number, put it to the side. Again and again until there were none left."

"Exactly." Sir Rahim wrote on the board:

```
while there are chickpeas left:
    take one
    add 1 to the count
```

"Three lines. And how many chickpeas could this count?"

"As many as there are," said Zarak.

"A hundred? A million? A billion?" Sir Rahim typed on the computer. "Watch."

```python
count = 0
while count < 1000000:
    count += 1
print(count)
```

He pressed F5. Before Zarak could blink, the Shell said `1000000`.

"One million. Counted one by one. In less than a second." Sir Rahim looked at Imran. "You counted eighty in a minute and lost your place once. The computer counted a million, and it will **never** lose its place. This is what loops are for."

Zarak thought of Baba at the gate, sixty years of evenings, a stone for each sheep. Never losing count.

Baba had been a loop.

> **Big question for you:** A computer can repeat something a million times without getting bored or making a mistake. People get bored after ten. Is boredom a weakness, or is it useful? What might boredom be **telling** us, that a computer will never notice?

---

## Today's goals

1. Explain the three parts of a loop: **start**, **condition**, **update**.
2. Write `while` loops that count up, count down, and count in steps.
3. Use a **counter** and an **accumulator** (a running total).
4. Recognise an **infinite loop**, and stop it in Thonny.
5. **Trace** a loop with a trace table.
6. Use a loop when you **don't know** in advance how many times to repeat.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `while count <= 10:` and `total += count`

---

## Part 1: The `while` loop

```python
count = 1
while count <= 5:
    print(count)
    count += 1
print("Done")
```

Output:

```
1
2
3
4
5
Done
```

### How it works

`while` **[N1]** looks a lot like `if`: a condition, a colon, an indented block. The difference: after the block runs, Python goes **back up** and checks the condition **again**. And again. As long as the condition is `True`, the block keeps running. When it becomes `False`, Python jumps to the first line after the block.

```
            count = 1
                |
                v
   +---> < count <= 5 ? > ---No---> print("Done")
   |            |
   |           Yes
   |            |
   |            v
   |    [ print(count)  ]
   |    [ count += 1    ]
   |            |
   +------------+
```

The arrow going **back up** is what makes it a loop. Every flowchart with a loop has an arrow like this.

Each time the block runs is called an **iteration** **[N2]**. This loop has 5 iterations.

### The three parts of every loop

| Part | In the example | What it does |
|---|---|---|
| 1. **Start** (initialise) | `count = 1` | gives the loop variable its first value, **before** the loop |
| 2. **Condition** | `count <= 5` | decides if the loop runs again |
| 3. **Update** | `count += 1` | changes the variable **inside** the loop, so the condition will one day be `False` |

Forget any one of these, and the loop breaks. Write them on a card and keep it next to your keyboard.

### Trace it

| Iteration | count (at the check) | `count <= 5`? | Prints | count after `+= 1` |
|---|---|---|---|---|
| 1 | 1 | True | 1 | 2 |
| 2 | 2 | True | 2 | 3 |
| 3 | 3 | True | 3 | 4 |
| 4 | 4 | True | 4 | 5 |
| 5 | 5 | True | 5 | 6 |
| — | 6 | **False** | (loop ends) | |

Notice: the loop ends when `count` is **6**, not 5. After the loop, `count` is 6. Off-by-one surprises like this are very common; tracing catches them.

---

## Part 2: Variations

Save as `Programming\Week-05\day1-loops.py` and try each one. **Predict first.**

### Counting down

```python
n = 5
while n > 0:
    print(n)
    n -= 1
print("Go!")
```

Output: `5`, `4`, `3`, `2`, `1`, `Go!` (each on its own line).

### Counting in steps

```python
n = 0
while n <= 20:
    print(n)
    n += 5
```

Output: `0`, `5`, `10`, `15`, `20`.

### Printing on one line: `end=`

By default, `print` goes to a **new line** after it prints. You can change that with `end=`:

```python
n = 5
while n > 0:
    print(n, end=" ")
    n -= 1
print("Go!")
```

Output: `5 4 3 2 1 Go!`

`end=" "` means "after printing, put a space instead of a new line".

### The 7 times table, at last

Remember Week 1, Exercise 22: ten almost identical lines? Here it is with a loop:

```python
n = 1
while n <= 10:
    print(f"7 x {n} = {7 * n}")
    n += 1
```

Four lines instead of ten. And to make the **100** times table, you change one number. That's the power of loops.

> 💭 **Pause and think:** In Week 1, you typed the 7 times table line by line and felt how boring it was. Today, four lines. What other "boring" jobs in the world (in offices, in shops, in fields) could be done by a loop? What happens to the people who used to do them? Is that good or bad, or both?

---

## Part 3: Counters and totals

Two patterns you'll use in almost every loop you ever write.

### A counter

A **counter** **[N3]** is a variable that **counts how many times** something happens. Start at 0, add 1 each time.

```python
count = 0
# ... inside a loop:
    count += 1
```

### An accumulator (running total)

An **accumulator** **[N4]** collects a **total**. Start at 0, add the value each time.

```python
total = 0
n = 1
while n <= 100:
    total += n
    n += 1
print(f"1 + 2 + ... + 100 = {total}")
```

Output: `1 + 2 + ... + 100 = 5050`

Trace the first few iterations by hand: total 0 → 1 → 3 → 6 → 10 → 15 ... Do you see how `total` **grows**, collecting each `n`?

(There's a famous story that a young boy called Gauss, in Germany, about 250 years ago, found this answer in his head in seconds, when his teacher wanted to keep the class busy. He noticed that 1 + 100, 2 + 99, 3 + 98... all make 101, and there are 50 pairs: 50 × 101 = 5050. A good algorithm can beat a fast one!)

**Very important:** the accumulator must start at **0 before** the loop. If you put `total = 0` **inside** the loop, it's reset every time, and you'll only ever get the last number.

---

## Part 4: Loops that don't know how many times

The real power of `while` is that it doesn't need to know **how many** times to run. It just runs **until** something happens.

### The digits of any number

In Week 3 you found the sum of the digits of a **3-digit** number, with three separate lines. Now: **any** number of digits.

```python
number = int(input("A whole number: "))
digit_sum = 0
digits = 0
while number > 0:
    digit_sum += number % 10    # take the last digit
    number //= 10               # remove it
    digits += 1
print(f"It has {digits} digits, and they add up to {digit_sum}.")
```

Try `4725`: `It has 4 digits, and they add up to 18.` Try `7`. Try `1234567890`.

The loop keeps taking the last digit off until there's nothing left (`number` becomes 0). It doesn't care if there are 3 digits or 30.

### How many years until 100 animals?

Baba's flock grows by about **10%** each year (counting only whole animals). He has 45. How many years until there are at least 100?

```python
animals = 45
years = 0
while animals < 100:
    animals += animals * 10 // 100
    years += 1
print(f"After {years} years: {animals} animals")
```

Output: `After 10 years: 108 animals`

You couldn't solve this with one calculation from Week 3. You have to go year by year, and stop when you get there. That's a loop.

---

## Part 5: The infinite loop

What if the condition **never** becomes `False`?

```python
count = 1
while count <= 5:
    print(count)
```

Can you see the problem? There's no **update**. `count` stays 1 forever. `1 <= 5` is always `True`. The program prints `1`, `1`, `1`... forever. This is an **infinite loop** **[N5]**.

**How to stop it in Thonny:** click the red **Stop** button 🛑, or press **Ctrl + F2**. (In many other programs, **Ctrl + C** stops a running program.)

Try it now, on purpose, so you know what it looks like. Run it, watch the 1s pour down the Shell, and press **Stop**. No harm done.

### Common causes

| Cause | Example | Fix |
|---|---|---|
| Forgot the update | no `count += 1` | add it, **inside** the loop |
| Update **outside** the loop (not indented) | `count += 1` at the left edge | indent it |
| Update goes the wrong way | `count -= 1` while counting up to 5 | `+=` |
| Condition can never be false | `while n != 10:` with `n += 3` from 0 (0, 3, 6, 9, 12...) | use `<` instead of `!=` |

The last one is sneaky: `n` jumps **over** 10 and never equals it. That's why `<` and `<=` are usually safer in loop conditions than `!=`.

---

## Summary (read twice)

- `while condition:` + indented block. The block repeats **as long as** the condition is `True`.
- Each run of the block is an **iteration**.
- Every loop needs **start** (before), **condition**, and **update** (inside).
- `print(x, end=" ")` stays on the same line.
- **Counter:** start at 0, `count += 1`. **Accumulator:** start at 0 **before** the loop, `total += value`.
- `while` is perfect when you **don't know** how many times: digits of a number, years until 100.
- **Infinite loop:** the condition never becomes false. Stop it with the **Stop** button (or Ctrl + F2) in Thonny.
- Prefer `<` or `<=` over `!=` in loop conditions.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Can name the 3 parts of a loop, and wrote them on a card.
- [ ] Traced the `count <= 5` loop in a table; know `count` ends at 6.
- [ ] Counted down, counted in 5s, printed on one line with `end=" "`.
- [ ] Printed the 7 times table in 4 lines.
- [ ] Added 1 to 100 with an accumulator: 5050.
- [ ] Summed the digits of any number.
- [ ] Found the years until 100 animals.
- [ ] Made an infinite loop on purpose, and stopped it.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Print inside the loop to see what's happening.** When a loop doesn't do what you expect, add a temporary line like `print("DEBUG:", count, total)` inside it. You'll see every iteration, like a trace table that writes itself. Remove the line when the bug is fixed.

## Study tip

**Trace the first two and the last two iterations.** You don't need to trace all 100 iterations of a loop by hand. The bugs are almost always at the **start** (wrong first value) or the **end** (one too many, one too few). Check those carefully, and trust the middle.

---

## Revision questions

1. What are the three parts of a loop? What happens if you forget the update?
2. How is `while` different from `if`?
3. What does this print? What's the value of `n` after the loop?
   ```python
   n = 10
   while n > 0:
       print(n, end=" ")
       n -= 3
   ```
4. What's the difference between a counter and an accumulator? Where must they start?
5. Why is `total = 0` inside the loop a bug?
6. How do you stop an infinite loop in Thonny?
7. Why might `while n != 10:` never stop if `n` goes up by 3 from 0?

## Homework

1. Write `evens.py`: print all the even numbers from 2 to 50 on one line.
2. Write `sum-to-n.py`: ask for a number `n`, and print the sum 1 + 2 + ... + n, using a loop. Test: 10 → 55, 100 → 5050.
3. Write `savings.py`: Zarak saves Rs 500 in the first month, and every month he saves Rs 100 **more** than the month before (500, 600, 700...). How many months until his total savings reach at least Rs 10,000? Print the number of months and the total.

---

## Connections: how today links to everything else

- **Week 1, Day 1:** Baba's algorithm, "Repeat step 3 until no more sheep". Now you can write it.
- **Week 3:** flowcharts: the arrow that goes **back up** is a loop; `%` and `//` for digits.
- **Week 4:** a loop's condition is just like an `if`'s condition.
- **ICT Week 5:** converting a number to binary means dividing by 2 **again and again**: a perfect job for a `while` loop (try it in the practice!).
- **Tomorrow:** loops with input: until the user says stop, until the input is valid.
- **Week 6:** `for` loops, for when you **do** know how many times.

## End of Programming, Chapter 21

That evening, Zarak typed a small program on Uncle's laptop and showed it to Baba.

```python
stones = 0
while stones < 45:
    stones += 1
    print(f"Stone {stones}")
print("All 45 sheep are out.")
```

The screen filled with lines, faster than Zarak could read: Stone 1, Stone 2, Stone 3... Stone 45. All 45 sheep are out.

"That's my morning," said Baba, "in one second."

"Your morning, Baba. A loop. One stone, then the next, then the next, until the number is reached."

Baba watched the screen. "And it never gets tired."

"Never."

"And it never stops to look at the sunrise." Baba stood up and went to the door, where the sky over the mountains was turning orange. "Sixty years of mornings. Every morning, between the twentieth sheep and the twenty-first, I look up at the hills. Your machine is faster. But it's never seen a single one."

---

## A word for you before you sleep

Today you learned to make a computer repeat. It sounds simple, and it is. But almost every useful program you'll ever write has a loop at its heart: going through every student, every sale, every pixel, every message. You've just learned the engine that makes computers worth having. And remember Baba at the door: the speed is the machine's. The sunrise is yours.

---

## Notes (hard words explained)

- **[N1] `while` loop:** a loop that repeats its block as long as its condition is `True`, checking the condition before each repeat.
- **[N2] Iteration:** one run of a loop's block. A loop that runs 5 times has 5 iterations.
- **[N3] Counter:** a variable that counts how many times something happens; starts at 0 and goes up by 1.
- **[N4] Accumulator:** a variable that collects a running total; starts at 0 before the loop and has a value added each time.
- **[N5] Infinite loop:** a loop whose condition never becomes `False`, so it runs forever (until you stop it).
