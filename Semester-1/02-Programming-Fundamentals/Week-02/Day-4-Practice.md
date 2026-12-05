# Programming Week 2, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 1 hour 30 minutes to 2 hours
**You need:** Thonny, your `Programming\Week-02` folder, notebook, a pen, [Hints.md](Hints.md), and (only at the very end) [Answers.md](Answers.md)

---

## Hello, my friend

Practice day again. This week's exercises are about **variables**, **types**, **`input`** and **f-strings**. Many of them are real little programs: things you could actually use, for Baba's flock, Uncle's shop, or your own life. Remember the method: try, hint, try again, then check.

## Yesterday, today, tomorrow

- **Yesterday (Lab 2):** Uncle's receipt calculator, tested properly.
- **Today:** 25 exercises on everything from Week 2.
- **Tomorrow:** the Week 2 quiz and revision.

## Our story: The swap (Programming, Chapter 9)

Exercise 7 looked so easy that Zarak almost skipped it. Two variables, `a` was 3, `b` was 8. "Swap them," it said. Make `a` hold 8 and `b` hold 3.

He typed `a = b`, then `b = a`. He ran it. It printed `8 8`.

Not `8 3`. **Eight, eight.** The 3 had vanished.

He traced it with a pencil, the way Sir Rahim had shown. After `a = b`, `a` was 8. Then `b = a` copied 8 into `b`. The 3 had been **thrown away** on the first line, the moment `a` got a new value. There was nowhere for it to go.

He thought about it for a while. Then he thought about two glasses at home: one with tea, one with milk. How do you swap them? You can't pour the tea into the milk glass; it's full.

You need a **third glass**.

> **Big question for you:** Some problems can't be solved with only what's already on the table; you need one extra, empty place to hold something for a moment. When has a problem in your life needed a "third glass": a pause, a helper, a bit of space, before things could be swapped around?

---

## How to work today

1. Make a folder `Programming\Week-02\practice`. Save each exercise as `ex01.py`, `ex02.py`, ...
2. For **trace** exercises: write the table and your answer on paper **first**, then run to check.
3. For programs that use `input`: run them at least **twice**, with different values. Check the answer by hand at least once.
4. Stuck for 5 minutes? [Hints.md](Hints.md). Still stuck? Skip, come back later.
5. [Answers.md](Answers.md) only at the end, or after two real tries.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `celsius = float(input("Temperature in C: "))`

---

## Section A: Trace it 🟢🟡 (Exercises 1–7)

For each one, make a table with one column per variable, trace it line by line, and write the output. **Then** run it to check.

**1.** 🟢
```python
x = 5
y = x * 2
x = x + 1
print(x, y)
```

**2.** 🟢
```python
a = "5"
b = 5
print(a * 3, b * 3)
```

**3.** 🟢
```python
print(type(7 / 7))
```

**4.** 🟢 What do the two lines print? Why are they different?
```python
name = "Ali"
print(f"Hi {name}!")
print("Hi {name}!")
```

**5.** 🟡
```python
n = 10
n = n + 5
n = n * 2
n = n - 1
print(n)
```

**6.** 🟡
```python
print(int("12") + int("8"), "12" + "8")
```

**7.** 🟡 This program is supposed to **swap** `a` and `b`, so it prints `8 3`. What does it really print? Why?
```python
a = 3
b = 8
a = b
b = a
print(a, b)
```

---

## Section B: Types 🟢🟡 (Exercises 8–10)

**8.** 🟢 Without running anything, write the **type** of each value: `0`, `0.0`, `"0"`, `True`, `"True"`, `3 * 2`, `3 * 2.0`, `9 / 3`. Then check them all with `type()` in the Shell.

**9.** 🟡 What does each give? `int(4.99)`, `float("2.50")`, `str(7) + str(7)`, `int("7") + 7`

**10.** 🟡 Each of these lines crashes. For each, name the **error type** and say why: (a) `int("3.5")` (b) `"Rs " + 500` (c) `float("abc")` (d) `print(Price)` when the variable is called `price`.

---

## Section C: Write programs 🟢🟡🟠 (Exercises 11–20)

Every program starts with **2 comment lines**. Use **f-strings** for the output.

**11.** 🟢 Ask the user's **name** and **village**. Print: `Zarak lives in Buner.` (with their answers).

**12.** 🟢 A field is a rectangle. Ask its **length** and **width** in metres (decimals allowed). Print its **area** (length × width) and its **perimeter** (2 × (length + width)).
Test: length 20.5, width 10 → area 205.0, perimeter 61.0.

**13.** 🟡 Ask a temperature in **Celsius** (a decimal) and print it in **Fahrenheit**: F = C × 9 ÷ 5 + 32.
Tests: 30 → 86.0. 0 → 32.0. 37 → 98.6.

**14.** 🟢 Ask the user's **birth year** and the **current year**. Print their age (this year).

**15.** 🟡 Ask a number of **minutes**. Print how many **hours** that is, as a decimal, rounded to 2 places.
Test: 135 minutes → 2.25 hours.

**16.** 🟡 **Mobile balance.** Ask the user's balance (Rs, whole number) and the cost of one minute of calling (Rs, decimal). Print how many minutes they can talk.
Test: balance 100, cost 2.5 → 40.0 minutes.

**17.** 🟡 **Legs on the farm.** Ask how many **sheep** and how many **chickens** there are. Print the total number of **legs**.
Test: 45 sheep, 6 chickens → 192 legs.

**18.** 🟠 **Motorbike trip.** Ask the **distance** (km), how many **km the bike goes on 1 litre**, and the **price of 1 litre** of petrol (Rs). Print how many litres the trip needs, and how much the petrol costs.
Test: 120 km, 40 km per litre, Rs 260 per litre → 3.0 litres, Rs 780.0. (Use today's real petrol price when you run it for yourself.)

**19.** 🟠 **The real swap.** Fix Exercise 7. Ask the user for two values `a` and `b`, print them, **swap** them correctly, and print them again. (Read the story above for the idea.)

```
a: 3
b: 8
Before: a = 3, b = 8
After: a = 8, b = 3
```

**20.** 🟠 Ask for **3 marks** (decimals allowed). Print the **average**, rounded to **1** decimal place.
Test: 78, 85, 92.5 → 85.2.

---

## Section D: Find and fix 🟡🟠 (Exercises 21–23)

Each has **one** mistake. Run it, read what happens, and write: what's wrong, the error type (or "no error, wrong answer"), and the fix.

**21.** (Type `19` when it asks.)
```python
age = input("Age: ")
print(f"Next year you will be {age + 1}")
```

**22.** (Type `99.50` when it asks.)
```python
price = int(input("Price: "))
print(f"Price with 10 extra: {price + 10}")
```

**23.**
```python
total = 500
print("Total: Rs {total}")
```

---

## Section E: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Baba's milk business.** Ask: the number of **goats**, the **litres** each gives per day (decimal), and the **price of one litre** (Rs). Print a small report with the litres per day, and the money per **day**, per **week**, and per **month** (30 days).
Test: 12 goats, 1.5 litres, Rs 180 → 18.0 litres per day; Rs 3240.0 per day; Rs 22680.0 per week; Rs 97200.0 per month.

**25.** 🔴 **Sharing the bill.** Zarak, Imran and two friends eat at a hotel in the bazaar, then share a rickshaw home. Ask: the **food bill**, the **rickshaw fare**, and the **number of people**. Print the total, and how much **each** person pays, rounded to 2 places.
Test: bill 1200, rickshaw 200, 4 people → total 1400, each pays 350.0.
Then try 3 people. What does each pay? Multiply that answer by 3 on paper: do you get exactly 1400? Why not?

---

## When you've finished

1. Check with [Answers.md](Answers.md). Every ✘ goes in your bug diary.
2. Your score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: traced all 7 with a table **before** running.
- [ ] Section B: types and conversions; 4 crashes explained.
- [ ] Section C: at least 8 of 10 programs working, each tested twice.
- [ ] Section D: 3 bugs found and fixed.
- [ ] Section E: at least one challenge.
- [ ] Checked with Answers.md; bug diary and PROGRESS.md updated; backed up.

## Skill tip

**Copy the test values exactly.** When an exercise gives a test (like "135 minutes → 2.25 hours"), type exactly those values first. If your answer matches, then try your own values. If it doesn't match, the problem is in your code, not in your test.

## Study tip

**Mix old and new.** Each week, try to use something from an earlier week too. Today, use comments, `"-" * 30` lines and `\n` from Week 1 in your Week 2 programs. Skills you keep using stay sharp; skills you leave behind go rusty.

---

## Connections: how today links to everything else

- **Days 1–3:** variables, types, `input`, conversion, f-strings, `round()`.
- **Exercise 7 and 19:** the swap, a classic computer science problem. You'll meet it again in **sorting** (Week 11).
- **Exercise 13:** a **formula** turned into code. In Week 3 you'll do this with pseudocode and flowcharts first.
- **Exercise 25:** a strange decimal: in Week 3 you'll learn to show exactly 2 decimal places.
- **ICT:** spreadsheet formulas (Week 9) do the same job as these calculations.

## End of Programming, Chapter 9

Zarak typed it carefully:

```python
temp = a
a = b
b = temp
```

`temp` was the third glass. He put `a`'s value in it, so it was safe. Then `a` could take `b`'s value. Then `b` could take the old `a` from the glass.

He ran it. **After: a = 8, b = 3.**

Imran, who had come back for his forgotten bag, looked over his shoulder. "Why do you need `temp`? Can't the computer just swap them?"

"No. It's stupid, remember. It can only put one thing in a box at a time. When something new goes in, the old thing is gone forever, unless you saved it somewhere first."

Imran picked up his bag. "Like a phone number," he said. "If you change your number without telling anyone the new one, they lose you."

Zarak laughed. But walking home, he thought about Baba, who had never had a phone number, and whose friends always found him anyway: at the gate, at sunset, with his bag of stones.

---

## A word for you

Some of today's exercises took two tries, or three, or a hint. That's not a sign that you're slow. It's a sign that you're **learning**: building something new in your head that wasn't there yesterday. The swap problem has confused millions of beginners before you. Now you understand it, and it will never confuse you again.
