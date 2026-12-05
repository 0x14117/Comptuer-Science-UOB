# Programming Week 4, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-04` folder, notebook, pencil, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Decisions everywhere today: tickets, discounts, fines, seasons, passwords, electricity bills. For each program, before you code, ask yourself: **How many roads are there? Where are the boundaries? Which condition goes first?** Then test every road.

## Yesterday, today, tomorrow

- **Yesterday (Lab 4):** the grade calculator and Laila's quiz game.
- **Today:** 25 exercises on `if`, `elif`, `else`, `and`, `or`, `not`.
- **Tomorrow:** the Week 4 quiz.

## Our story: The electricity bill (Programming, Chapter 19)

When the electricity bill came, Uncle groaned so loudly that customers in the shop turned round.

"Three thousand five hundred! Last month it was seventeen hundred and fifty! We only used a hundred more units!"

Zarak looked at the bill. The units were 250 this month, 150 last month. A hundred more units, but **twice** the money. How?

On the back of the bill, in tiny print, was a table. The first 100 units cost one price. The next 100 cost more. Everything above 200 cost even more. The more you used, the more **each** unit cost.

"It's slabs, Uncle," he said. "Like steps. Each step is more expensive."

He sat down with a pencil and worked it out, step by step: 100 units at the first price, 100 at the second, 50 at the third. It came to exactly 3,500.

"So they're not cheating us?"

"Not cheating. But" (Zarak pointed at the 50 units above 200) "these last 50 units cost more than the first hundred. If you'd used 200 units instead of 250, the bill would be a thousand rupees less."

Uncle looked at the old fan in the corner that had been running all night for a month, cooling nobody.

He got up and switched it off.

> **Big question for you:** Uncle didn't understand the bill until someone broke it into steps. Many important things in life (bills, contracts, loans, rules) are written so they're hard to understand. Is that an accident? Whose job is it to understand them: yours, or the people who write them? How can programming help ordinary people understand?

---

## How to work today

1. Folder: `Programming\Week-04\practice`. One file per exercise.
2. Before coding each program: count the **roads**, mark the **boundaries** on a number line, decide the **order**.
3. Test **every road**, and every **boundary**.
4. Hints: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `elif 100 < units <= 200:`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output on paper **first**, then run to check.

**1.** 🟢
```python
print(10 > 7, 10 == "10", 3 != 3.0)
```

**2.** 🟡
```python
print(not (5 > 2) or 3 == 3)
```

**3.** 🟡 (Two **separate** `if`s.)
```python
x = 15
if x > 10:
    print("A")
if x > 5:
    print("B")
```

**4.** 🟡 (The same, with `elif`.)
```python
x = 15
if x > 10:
    print("A")
elif x > 5:
    print("B")
```

**5.** 🟢
```python
n = 7
if n % 2 == 0:
    print("even")
else:
    print("odd")
print("done")
```

**6.** 🟢
```python
a = 5
b = 10
if a > b:
    print("a is bigger")
elif a == b:
    print("same")
else:
    print("b is bigger")
```

---

## Section B: Simple decisions 🟢🟡 (Exercises 7–12)

**7.** 🟢 Ask for a number. Print `positive`, `negative` or `zero`.

**8.** 🟢 Ask for two numbers. Print the bigger one, or `They are equal.`

**9.** 🟢 **Password.** Ask for a password. If it's `buner123`, print `Welcome!`, otherwise `Wrong password.` (This is only practice! In ICT Week 14 you'll learn why real passwords are never written in code like this.)

**10.** 🟢 Ask for a whole number. Say if it's divisible by 5 or not.

**11.** 🟡 **Uncle's offer.** Ask the bill. If it's **2,000 or more**, take 10% off. Print the final amount with 2 decimals.
Tests: 2500 → 2250.00. 1500 → 1500.00. 2000 → 1800.00.

**12.** 🟡 **The water tank.** Ask how full the tank is, in percent. If it's below 0 or above 100, print `Invalid reading.` Otherwise: below 20, `Turn ON the pump.`; above 90, `Turn OFF the pump.`; anything else, `Level OK.`
Tests: 15, 20, 90, 95, 101, −5.

---

## Section C: `elif` chains 🟡🟠 (Exercises 13–17)

**13.** 🟡 **What's the weather like?** Ask the temperature (°C). Print `Freezing` (below 0), `Cold` (0 to 14), `Pleasant` (15 to 24), `Warm` (25 to 34) or `Hot` (35 and above).
Test all the boundaries: −1, 0, 14, 15, 24, 25, 34, 35.

**14.** 🟡 **Bigger bill, bigger discount.** Bill 5,000 or more: 15% off. 2,000 or more: 10%. 1,000 or more: 5%. Otherwise: no discount. Print the discount percent and the final amount (2 decimals).
Tests: 6000 → 15%, 5100.00. 2000 → 10%, 1800.00. 1000 → 5%, 950.00. 999 → 0%, 999.00.

**15.** 🟢 Ask a day number from 1 to 7. Print the day's name (1 = Monday ... 7 = Sunday), or `Invalid day.`

**16.** 🟡 **Seasons.** Ask a month number (1 to 12). Print `Winter` (12, 1, 2), `Spring` (3 to 5), `Summer` (6 to 8) or `Autumn` (9 to 11). Anything else: `Invalid month.`

**17.** 🟠 **Speed check on the motorway.** Ask a car's speed (km/h). Up to 120: `OK.` 121 to 140: `Fine: Rs 1,500.` 141 to 160: `Fine: Rs 3,000.` Above 160: `Fine: Rs 5,000 and licence points.` (These numbers are invented, for practice.)

---

## Section D: `and`, `or`, `not` 🟡🟠 (Exercises 18–21)

**18.** 🟡 **The high pasture.** Ask if it's raining (`y`/`n`) and the temperature. Baba takes the flock to the high pasture only if it's **not** raining **and** it's at least 10 °C. Print the decision.

**19.** 🟠 **Exam entry.** Ask a student's attendance (%) and whether fees are paid (`yes`/`no`). The student may sit the exam only if attendance is **75% or more** **and** fees are paid. If not allowed, print **which** reason (or both reasons).

**20.** 🟡 **A valid time.** Ask an hour and a minute. Print `Valid time` if the hour is 0 to 23 **and** the minute is 0 to 59; otherwise `Invalid time`.

**21.** 🟡 **Market day.** The village market is on **Tuesday** and **Friday**. Ask the day name. Accept any capitals and spaces. Print `Market day!` or `No market today.`

---

## Section E: Find and fix 🟡🟠 (Exercises 22–23)

**22.** This should print `Excellent` for 90 or more, and `Pass` for 50 to 89. Test it with 95. What's wrong? Fix it.
```python
marks = int(input("Marks: "))
if marks >= 50:
    print("Pass")
elif marks >= 90:
    print("Excellent")
else:
    print("Fail")
```

**23.** This should print `OK` only for `yes` or `y`. Test it with `no`. What's wrong? Fix it.
```python
answer = input("Continue? ")
if answer == "yes" or "y":
    print("OK")
else:
    print("Stopping.")
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Triangles.** Ask for three side lengths. First check they can make a triangle: each pair of sides together must be **longer** than the third side (a + b > c, a + c > b, b + c > a). If not, print `Not a triangle.` If yes, print `Equilateral` (all three equal), `Isosceles` (exactly two equal) or `Scalene` (none equal).
Tests: 3, 3, 3 → Equilateral. 5, 5, 8 → Isosceles. 3, 4, 5 → Scalene. 1, 2, 10 → Not a triangle.

**25.** 🔴 **Uncle's electricity bill.** Ask the number of units. Calculate the bill with these (invented) slabs:

| Units | Price per unit |
|---|---|
| the first 100 | Rs 10 |
| the next 100 (101 to 200) | Rs 15 |
| everything above 200 | Rs 20 |

Tests: 80 units → Rs 800. 150 → Rs 1,750. 250 → Rs 3,500. 100 → Rs 1,000. 200 → Rs 2,500.
Plan it on paper first. Work out 150 and 250 by hand, step by step, like Zarak in the story.

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first.
- [ ] Sections B and C: every road and every boundary tested.
- [ ] Section D: `and`, `or`, `not` used correctly; full comparisons on both sides of `or`.
- [ ] Section E: both bugs found and explained.
- [ ] Section F: at least one challenge, planned on paper.
- [ ] Checked, scored, bug diary updated, backed up.

## Skill tip

**Write `<=` and `<` deliberately.** "Up to 120" means `<= 120`. "Above 160" means `> 160`. "From 0 to 14" means `0 <= t <= 14`. Before you type each comparison, say the English words to yourself and choose the symbol carefully. A single missing `=` moves a boundary by one, and it's the most common bug in decision code.

## Study tip

**Notice your patterns.** By now your bug diary has a few weeks of entries. Read it. Do you often forget the colon? Mix up `=` and `==`? Put conditions in the wrong order? Write your top 3 on the inside cover of your notebook. Knowing your own habits is half the cure.

---

## Connections: how today links to everything else

- **This week:** every kind of decision you've learned.
- **Week 3:** `%` for divisibility (Exercise 10); boundaries and test data.
- **ICT Week 14 (coming):** passwords (Exercise 9) and why they're stored safely.
- **ICT spreadsheets (Weeks 9 and 10, coming):** the electricity slabs and discount tiers are classic spreadsheet problems too.
- **Week 5:** loops: keep asking for the password until it's right (with a limit of 3 tries).
- **Week 7:** functions: put the electricity calculation in a function and reuse it for every month.

## End of Programming, Chapter 19

Zarak wrote the electricity program that night, and showed Uncle the next morning.

```
Units used: 250
Bill: Rs 3,500
```

Then he typed 200.

```
Units used: 200
Bill: Rs 2,500
```

Uncle studied the two results. Then he typed 180 himself, slowly, with one finger.

```
Units used: 180
Bill: Rs 2,200
```

"So every unit I save from the top is worth twenty rupees," he said. "Not ten. Twenty." He looked around the shop: at the fan he'd switched off, at the tube light over the empty back room, at the old fridge with nothing in it but water bottles.

That afternoon, the back-room light was off, and the fridge was unplugged.

The next month's bill was 2,050.

Uncle framed it and hung it next to his first rupee note, and told every customer for a week that his nephew's computer had saved him fourteen hundred and fifty rupees.

---

## A word for you

The electricity program is fifteen lines. It saved a real family real money, because it made something confusing **clear**. That's one of the most useful things a programmer can do. You don't need to build a giant app to help people. Sometimes you just need an `if` and an `elif`, and someone who cares enough to understand the bill.
