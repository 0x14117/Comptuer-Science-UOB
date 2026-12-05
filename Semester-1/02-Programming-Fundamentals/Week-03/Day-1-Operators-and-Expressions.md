# Programming Week 3, Day 1: Operators and Expressions

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-03` folder, notebook, a pen

---

## Welcome to Week 3, my friend

You already know `+`, `-`, `*` and `/`. Today you'll meet two new operators that look strange at first, `//` and `%`, and you'll find out they're some of the most useful tools in programming. You'll learn the **order** Python follows when a calculation has many parts, some shortcuts for changing variables, and, at last, how to make money look like money: `Rs 1,800.00` instead of `1800.0`.

## Yesterday, today, tomorrow

- **Last week:** variables, types, `input`, conversion, f-strings, `round()`.
- **Today:** all the arithmetic **operators**, including `//`, `%` and `**`; the **order of operations**; shortcuts like `+=`; and **formatting** numbers in f-strings.
- **Tomorrow:** **algorithms** in depth: planning with **pseudocode** and **flowcharts**, and checking a plan with a **trace table**.

## Our story: Seven pens and three left over (Programming, Chapter 11)

Last winter, when the snow came early, Baba had to keep the flock in the stone pens behind the house. Each pen held six animals, no more.

Zarak remembered standing in the cold, watching Baba move them in. Six into the first pen. Six into the second. On and on. At the end, Baba looked at the last few animals standing in the snow.

"Seven pens full," Baba had said. "Three left over. They'll come in the house with us."

That night Bibi had complained about three goats in her kitchen, but Baba had just laughed.

Now, in the lab, Sir Rahim wrote on the board:

```python
print(45 // 6)
print(45 % 6)
```

He ran it. The screen showed `7`, then `3`.

Zarak almost laughed out loud. **Seven pens full. Three left over.** Python had just done what Baba did in the snow, in two tiny lines.

"The first operator," Sir Rahim said, "tells you **how many whole groups**. The second tells you **what's left over**. Two of the most useful operators in programming. You'll use them for money, for time, for calendars, for games. And most of your classmates will forget the second one exists."

> **Big question for you:** In every division, there's often something "left over": the remainder. In life too: you share food, time, money, and something doesn't fit neatly. Are the "left overs" in life a problem to get rid of, or sometimes the most interesting part? Think of the three goats in Bibi's kitchen.

---

## Today's goals

1. Use all seven arithmetic operators: `+ - * / // % **`.
2. Use `//` and `%` to solve real problems: groups and leftovers, time, money, digits.
3. Predict the result of an expression using the **order of operations**.
4. Use the shortcut operators `+=`, `-=`, `*=`, `/=`.
5. Format numbers in f-strings: 2 decimal places, and commas for thousands.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times each: `45 // 6` `45 % 6` `total += price` `f"{total:,.2f}"`

---

## Part 1: The seven arithmetic operators

An **operator** **[N1]** is a symbol that does something to values. The values it works on are called **operands** **[N2]**. In `45 // 6`, the operator is `//` and the operands are `45` and `6`.

| Operator | Name | Example | Result |
|---|---|---|---|
| `+` | add | `17 + 5` | `22` |
| `-` | subtract | `17 - 5` | `12` |
| `*` | multiply | `17 * 5` | `85` |
| `/` | divide | `17 / 5` | `3.4` (always a float) |
| `//` | **floor division** **[N3]** (whole groups) | `17 // 5` | `3` |
| `%` | **modulo** **[N4]** (remainder) | `17 % 5` | `2` |
| `**` | power | `2 ** 3` | `8` |

Type them all in the Shell. Remember school division with remainders: 17 ÷ 5 = 3 remainder 2. `//` gives the **3**, `%` gives the **2**.

**Careful:** `%` here has **nothing** to do with percent! It's just the symbol Python uses for "remainder".

### An expression

Anything that Python can **calculate to a single value** is an **expression** **[N5]**. `45 // 6` is an expression (its value is 7). So is `price * qty`, and `"Ha" * 3`, and even just `28`. When you write `total = price * qty`, Python first works out the expression on the right, then stores its value.

---

## Part 2: `//` and `%` in real life

Save a new file as `Programming\Week-03\day1-operators.py` and try each of these.

### 1. Groups and leftovers: Baba's pens

```python
animals = 45
pen_size = 6
full_pens = animals // pen_size
left_over = animals % pen_size
print(f"{full_pens} pens full, {left_over} left over")
```

Output: `7 pens full, 3 left over`

### 2. Time: minutes into hours and minutes

```python
total_minutes = 135
hours = total_minutes // 60
minutes = total_minutes % 60
print(f"{total_minutes} minutes = {hours} hours and {minutes} minutes")
```

Output: `135 minutes = 2 hours and 15 minutes`

Last week, you'd have said 2.25 hours. That's correct, but nobody says "two point two five hours". People say "2 hours 15 minutes". `//` and `%` speak like people.

### 3. Even or odd?

```python
print(7 % 2)
print(8 % 2)
```

Output: `1`, then `0`. Any **even** number divided by 2 leaves **0**; any **odd** number leaves **1**. So `number % 2` tells you if a number is even or odd. You'll use this in Week 4, with `if`.

### 4. Taking a number apart: digits

```python
number = 1234
last_digit = number % 10
without_last = number // 10
print(last_digit, without_last)
```

Output: `4 123`

`% 10` gives the **last digit**. `// 10` **removes** the last digit. Programmers use this trick to check ID card numbers, bank account numbers, and more. (You'll use it with loops in Week 5.)

> 💭 **Pause and think:** `%` gives "what's left over". A clock works like this: 3 hours after 11 o'clock is not 14 o'clock, it's **2** o'clock, because the clock starts again after 12. (14 % 12 = 2.) Where else in life do things "go round and start again"? Days of the week? Seasons? Prayer times?

---

## Part 3: The order of operations

What is `2 + 3 * 4`? If you go left to right: 5 × 4 = 20. But Python says **14**. Why?

Python, like school maths, has an **order of operations**, called **precedence** **[N6]**. You may know it as **BODMAS**. Here is Python's version, from **first** to **last**:

| Order | Operators | Remember |
|---|---|---|
| 1 | `( )` | **B**rackets first, always |
| 2 | `**` | powers (**O**rders) |
| 3 | `*` `/` `//` `%` | **D**ivision and **M**ultiplication (and `//`, `%`), left to right |
| 4 | `+` `-` | **A**ddition and **S**ubtraction, left to right |

So `2 + 3 * 4` = `2 + 12` = **14**. And `(2 + 3) * 4` = `5 * 4` = **20**.

### Step by step

Let's work out `8 + 6 / 2 * 3 - 1`, the way Python does:

```
8 + 6 / 2 * 3 - 1
8 + 3.0 * 3 - 1        ← divide first (/ and * left to right)
8 + 9.0 - 1            ← then multiply
17.0 - 1               ← then add (+ and - left to right)
16.0                   ← then subtract
```

Python gives `16.0`. (A float, because there was a `/`.)

More examples to try in the Shell:

| Expression | Steps | Result |
|---|---|---|
| `10 - 4 - 3` | (10 − 4) − 3, left to right | `3` |
| `2 * 3 ** 2` | `**` first: 2 × 9 | `18` |
| `100 / 10 / 2` | left to right: 10.0 / 2 | `5.0` |
| `(78 + 85 + 92) / 3` | brackets first | `85.0` |

### The golden rule

**When in doubt, use brackets.** They never hurt, and they make your code clearer for people. `(price * qty) + delivery` is easier to read than `price * qty + delivery`, even though Python gives the same answer.

Remember Week 1's average mistake: `78 + 85 + 92 / 3` gave 193.67, because only the 92 was divided. That was a **precedence** bug.

---

## Part 4: Shortcut operators

Last week you wrote lines like `money = money + 400`. This is so common that Python has a shortcut:

| Long way | Shortcut | Meaning |
|---|---|---|
| `x = x + 5` | `x += 5` | add 5 to `x` |
| `x = x - 3` | `x -= 3` | subtract 3 from `x` |
| `x = x * 2` | `x *= 2` | multiply `x` by 2 |
| `x = x / 4` | `x /= 4` | divide `x` by 4 |

These are called **augmented assignment** **[N7]** operators. Try:

```python
sheep = 45
sheep += 1      # a lamb is born
sheep -= 2      # two sold at the market
print(sheep)
```

Output: `44`

Read `sheep += 1` as "sheep **goes up by** 1". You'll write `count += 1` hundreds of times when you learn loops in Week 5.

(No space inside the shortcut: `+=`, never `+ =`.)

---

## Part 5: Making numbers look right

Last week's receipt showed `Rs 1800.0` and `Rs 200.0`. A real receipt shows `Rs 1,800.00`. Here's how.

Inside the `{ }` of an f-string, after the value, you can add a **colon** `:` and a **format code** **[N8]**:

| Code | Meaning | Example | Output |
|---|---|---|---|
| `:.2f` | exactly **2** decimal places | `f"{200.0:.2f}"` | `200.00` |
| `:.1f` | exactly **1** decimal place | `f"{10/3:.1f}"` | `3.3` |
| `:,` | commas for thousands | `f"{97200:,}"` | `97,200` |
| `:,.2f` | commas **and** 2 decimals | `f"{1234567.891:,.2f}"` | `1,234,567.89` |

(The `f` in `.2f` stands for **f**ixed decimal places, a "fixed-point" number.)

```python
total = 1800.0
change = 200
print(f"TOTAL: Rs {total:,.2f}")
print(f"Change: Rs {change:,.2f}")
```

Output:

```
TOTAL: Rs 1,800.00
Change: Rs 200.00
```

### `round()` or `:.2f`?

- `round(x, 2)` **changes the number** (and you may still see `200.0`, with one zero).
- `:.2f` only changes **how it's shown**, and always shows exactly 2 decimals.

For **showing** money, use `:.2f` or `:,.2f`. For **calculating** with a rounded number, use `round()`.

> 💭 **Pause and think:** `1800.0` and `1,800.00` are the **same number**. Only the clothes are different. Why do people trust the second one more on a receipt? How much does "presentation" matter, in code and in life?

---

## Part 6: Put it together (15 minutes)

Save as `time-and-money.py`:

```python
# time-and-money.py: operators in action
# Written by Zarak, Week 3

# ----- Study time -----
study_minutes = int(input("Minutes you studied this week: "))
hours = study_minutes // 60
minutes = study_minutes % 60
print(f"That's {hours} hours and {minutes} minutes.")

# ----- Savings -----
savings = 0
savings += 1500     # helping Uncle
savings += 800      # Eid money
savings -= 650      # books
print(f"Savings: Rs {savings:,.2f}")

# ----- Sharing -----
people = int(input("Share savings between how many people? "))
each = savings / people
print(f"Each gets: Rs {each:,.2f}")
```

Test with 395 minutes and 3 people:

```
Minutes you studied this week: 395
That's 6 hours and 35 minutes.
Savings: Rs 1,650.00
Share savings between how many people? 3
Each gets: Rs 550.00
```

---

## Summary (read twice)

- Operators: `+ - * /`, `//` (whole groups, floor division), `%` (remainder, modulo), `**` (power).
- `a // b` and `a % b` together: how many whole groups, and what's left over. Use them for pens, time, money, digits, even/odd.
- `n % 2` is 0 for even numbers and 1 for odd. `n % 10` is the last digit; `n // 10` removes it.
- **Precedence:** brackets, then `**`, then `* / // %`, then `+ -`; same level goes left to right. **When in doubt, use brackets.**
- Shortcuts: `x += 5`, `x -= 3`, `x *= 2`, `x /= 4`.
- Format codes: `:.2f` (2 decimals), `:,` (commas), `:,.2f` (both). `round()` changes the number; `:.2f` changes how it looks.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including `//`, `%`, `+=` and `:,.2f`.
- [ ] Tried all 7 operators in the Shell.
- [ ] Ran the pens, time, even/odd and digits examples.
- [ ] Worked out `8 + 6 / 2 * 3 - 1` step by step on paper, then checked.
- [ ] Used `+=` and `-=`.
- [ ] Printed money as `Rs 1,800.00`.
- [ ] Wrote and ran `time-and-money.py`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Use `//` and `%` as a pair.** Whenever a problem says "how many whole ..." or "how many left", or turns one unit into two (minutes into hours and minutes, days into weeks and days, rupees into notes), think: `//` for the big unit, `%` for the rest.

## Study tip

**Do it by hand first.** Before you type an expression with three or more operators, write the steps on paper, like the `8 + 6 / 2 * 3 - 1` example. Precedence mistakes are logic errors: Python won't warn you. Only your own careful steps can catch them.

---

## Revision questions

1. What do `//` and `%` do? Give the results of `29 // 4` and `29 % 4`.
2. How can you tell if a number is even, using `%`?
3. What are `5678 % 10` and `5678 // 10`?
4. Work out, step by step: (a) `3 + 4 * 2` (b) `(3 + 4) * 2` (c) `2 ** 3 * 2` (d) `20 - 6 / 3`
5. Rewrite with shortcuts: `score = score + 10`, `stock = stock - 4`, `price = price * 2`.
6. What does `f"{2500:,.2f}"` show? And `f"{3.14159:.1f}"`?
7. What's the difference between `round(x, 2)` and `f"{x:.2f}"`?
8. 200 days: how many whole weeks, and how many days left? Write the two Python expressions.

## Homework

1. Write `pens.py`: ask the number of animals and the size of one pen; print how many pens are full and how many animals are left over.
2. Write `seconds.py`: ask a number of seconds (like 3725) and print it as hours, minutes and seconds (3725 → 1 hour, 2 minutes, 5 seconds). Hint: one hour is 3600 seconds; use `//` and `%` more than once.

---

## Connections: how today links to everything else

- **ICT Week 3:** organising files; today you organise **calculations**.
- **ICT spreadsheets (Week 9, coming):** Excel uses the same precedence rules, and `MOD` is Excel's `%`.
- **Last week:** `x = x + 1` now becomes `x += 1`; `1800.0` now becomes `1,800.00`.
- **Tomorrow:** planning programs with **pseudocode** and **flowcharts**.
- **Lab 3:** using `//` and `%` to give change in banknotes at a tea stall.
- **Week 4:** `n % 2 == 0` to decide even or odd.
- **Discrete Structures (Semester 2):** `%` is the start of **modular arithmetic**, used in cryptography and computer security.

## End of Programming, Chapter 11

That evening, Zarak found Baba in the pen behind the house, mending a gap in the stone wall.

"Baba, how many pens would you need for forty-five animals, if each pen holds six?"

Baba didn't stop working. "Eight."

"Why eight? Forty-five divided by six is seven, and three left over."

"Seven full ones, and one more for the three." Baba put a stone in place. "You can't leave three goats in the snow because your sum has a remainder."

Zarak sat on the wall and thought about it. Seven was the **answer**. Eight was the **truth**. Python's `//` gave seven, because that was what he'd asked. To get eight, he'd have to think like Baba: if anything is left over, you need one more pen.

"Baba," he said, "the computer only answers the question you ask. Not the question you should have asked."

Baba put the last stone on the wall and wiped his hands. "Then ask better questions," he said.

---

## A word for you before you sleep

Today you learned that the same numbers, 45 and 6, can give you 7.5, or 7, or 3, depending on which question you ask. Programming is not only about knowing the operators; it's about knowing which **question** you're really asking. That takes thinking, and thinking is exactly what tomorrow is about.

---

## Notes (hard words explained)

- **[N1] Operator:** a symbol that does something to values, like `+`, `*` or `%`.
- **[N2] Operand:** a value an operator works on. In `7 + 2`, the operands are `7` and `2`.
- **[N3] Floor division (`//`):** division that throws away the decimal part and keeps the whole number of groups. `17 // 5` is `3`. ("Floor" because it goes **down** to the whole number below.)
- **[N4] Modulo (`%`):** the remainder after division. `17 % 5` is `2`. Not related to percent.
- **[N5] Expression:** any piece of code that Python can calculate to one value, like `price * qty` or `45 % 6`.
- **[N6] Precedence:** the order in which Python does the operators in an expression: brackets, powers, multiply/divide, add/subtract.
- **[N7] Augmented assignment:** a shortcut like `x += 5` that changes a variable using its own value. Means `x = x + 5`.
- **[N8] Format code:** instructions after a `:` inside an f-string's `{ }` that control how a number looks, like `:.2f` or `:,`.
