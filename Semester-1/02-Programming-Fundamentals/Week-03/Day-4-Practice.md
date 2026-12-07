# Programming Week 3, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-03` folder, notebook, pencil, ruler, [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

This week's practice has two kinds of work: **operators** (especially `//` and `%`) on the computer, and **planning** (pseudocode, flowcharts, trace tables) on paper. Both matter. The paper exercises might feel less exciting, but they're training the most important muscle a programmer has: thinking clearly before typing.

## Yesterday, today, tomorrow

- **Yesterday (Lab 3):** Ustad Gul's tea stall: plan, code, test.
- **Today:** 25 exercises on operators, precedence, formatting and planning.
- **Tomorrow:** the Week 3 quiz.

## Our story: The trick with the pens (Programming, Chapter 14)

Exercise 16 was Baba's problem: how many pens do you need, if each holds 6, and **every** animal needs a place?

Zarak knew the answer for 45 animals: 8 (seven full, one for the three left over). But how do you get Python to say 8? `45 // 6` gives 7. `45 / 6` gives 7.5. Neither is 8.

He tried adding 1: `45 // 6 + 1` = 8. Yes! Then he tested 42 animals, which fit **exactly** into 7 pens. `42 // 6 + 1` = 8. Wrong! One empty pen, for nobody.

He sat back. The problem was the **remainder**. If there's a remainder, add one pen. If there isn't, don't. That needed an `if`, and he hadn't learned `if` yet.

Then Imran, at the next computer, said, without looking up: "Add five first."

"What?"

"Add five animals first. Imaginary ones. Then divide." Imran shrugged. "My father does it with bags of cement. If a bag holds 50 kilos and you need 101, he says 'add 49 and divide'."

Zarak tried it. `(45 + 5) // 6` = 50 // 6 = **8**. `(42 + 5) // 6` = 47 // 6 = **7**. `(1 + 5) // 6` = **1**.

It worked every time. And he didn't fully understand **why**, yet.

> **Big question for you:** Imran's father uses a trick he learned on building sites, not in a classroom, and it's exactly right. Is "practical knowledge" from work and life different from "school knowledge"? Which one do you trust more? Can you have one without the other?

---

## How to work today

1. Folder: `Programming\Week-03\practice`. One file per coding exercise: `ex01.py`, ...
2. Sections A and E are mainly on **paper**. Do them on paper first, then check in the Shell (A) or by thinking it through (E).
3. For coding exercises: write **pseudocode as comments** first, then the Python.
4. Hints: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `pens = (animals + pen_size - 1) // pen_size`

---

## Section A: Work it out 🟢🟡 (Exercises 1–8)

On paper, show the steps. Then check in the Shell.

**1.** 🟢 `23 // 5` and `23 % 5`

**2.** 🟢 `2 + 3 * 4 ** 2`

**3.** 🟢 `(2 + 3) * 4 ** 2`

**4.** 🟢 `20 / 4 * 2` (careful: what type is the answer?)

**5.** 🟡 `20 // 3 * 3 + 20 % 3` (Is the answer a coincidence? Try it with 29 and 4 instead of 20 and 3.)

**6.** 🟡 `7 % 10` and `10 % 7`

**7.** 🟡 `100 - 25 % 7 * 2`

**8.** 🟡 Trace it:
```python
x = 10
x += 5
x *= 2
x //= 4
x %= 4
print(x)
```

---

## Section B: Formatting and `%` 🟢 (Exercises 9–10)

**9.** 🟢 Write one `print` with an f-string for each, to show: `3.14159` as `3.14`; `2500000` as `2,500,000`; `7.5` as `7.50`.

**10.** 🟢 Ask the user for a whole number. Print `number % 2`, then a line that explains: `(0 means even, 1 means odd)`.

---

## Section C: `//` and `%` at work 🟡🟠 (Exercises 11–17)

**11.** 🟡 **Weeks and days.** Ask a number of days. Print it as weeks and days.
Test: 100 days → 14 weeks and 2 days.

**12.** 🟡 **Hours, minutes, seconds.** Ask a number of seconds. Print it as hours, minutes and seconds.
Test: 10000 seconds → 2 hours, 46 minutes, 40 seconds.

**13.** 🟡 **Bibi's eggs.** Bibi's hens laid some eggs this month. Egg trays hold 30. Ask the number of eggs; print the number of **full trays** and the eggs **left over**.
Test: 100 eggs → 3 trays, 10 left over.

**14.** 🟡 **Digits.** Ask for a **3-digit** number. Print its hundreds, tens and ones digits on separate lines.
Test: 472 → 4, 7, 2.

**15.** 🟠 **Sum of digits.** Ask for a 3-digit number. Print the **sum** of its digits.
Test: 472 → 13.

**16.** 🟠 **Baba's pens.** Ask the number of animals and the pen size. Print how many pens are needed so that **every** animal has a place. Use **only** arithmetic (no `if`). Read the story above for the trick.
Tests: 45 and 6 → 8. 42 and 6 → 7. 1 and 6 → 1.

**17.** 🟠 **The clock.** Ask the hour now (0 to 23, 24-hour clock) and a number of hours to wait. Print the hour it will be then.
Tests: now 22, wait 5 → 3. Now 7, wait 30 → 13.

---

## Section D: Formulas and precedence 🟡🟠 (Exercises 18–20)

**18.** 🟡 **Zakat.** Zakat is 2.5% of savings (above the nisab). Ask the user's savings in rupees. Print the zakat, as money with commas and 2 decimals.
Test: Rs 250,000 → Rs 6,250.00.

**19.** 🟠 **Bus speed.** The bus from Daggar takes some minutes to cover some kilometres. Ask the **distance** (km) and the **time** (minutes). Print the average speed in **km per hour**, to 1 decimal place. (Speed = distance ÷ hours, and hours = minutes ÷ 60. Brackets!)
Test: 90 km in 135 minutes → 40.0 km/h.

**20.** 🟠 **A round threshing floor.** Baba's threshing floor is a circle. Ask its **radius** in metres. Print its area (π × r²), to 2 decimal places. Use a **constant** `PI = 3.14159`.
Test: radius 7 → 153.94 square metres.

---

## Section E: Planning on paper 🟡🟠 (Exercises 21–23)

**21.** 🟡 Write **pseudocode** and draw a **flowchart** for Exercise 11 (days to weeks and days). Do a trace table with 100 days.

**22.** 🟡 Do a **trace table** for this pseudocode. What is the output? What does the last value tell you?
```
START
    SET a TO 17
    SET b TO 5
    SET q TO a // b
    SET r TO a % b
    SET check TO q × b + r
    OUTPUT q, r, check
END
```

**23.** 🟠 This pseudocode should find the average of 4 numbers. Do a trace table with 10, 20, 30, 40 (the expected average is 25). Find the bug and fix the pseudocode.
```
START
    INPUT a, b, c, d
    SET average TO a + b + c + d ÷ 4
    OUTPUT average
END
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Uncle's charger order.** Chargers come from the supplier in **boxes of 12**, at **Rs 4,800** per box. Single chargers cost **Rs 450** each. Ask how many chargers Uncle needs. Print how many **boxes**, how many **singles**, and the total **cost** (with commas). Plan it on paper first.
Test: 30 chargers → 2 boxes, 6 singles, Rs 12,300.

**25.** 🔴 **When does the bus arrive?** Ask the departure time as two numbers, **hour** (0 to 23) and **minute** (0 to 59), and the trip length in **minutes**. Print the arrival time like a clock: `12:00`, `01:00`, `09:05`. Plan it on paper first.
Tests: 9:45 + 135 minutes → `12:00`. 22:30 + 150 minutes → `01:00` (the next day).
(For the zero in front of `01` and `05`, look at the hint.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Keep your paper work (Section E) in your notebook. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: steps on paper, then checked in the Shell.
- [ ] Sections B, C and D: programs written with pseudocode comments, and tested with the given tests.
- [ ] Section E: pseudocode, flowchart and two trace tables on paper; found the bug in 23.
- [ ] Section F: at least one challenge, planned on paper first.
- [ ] Checked, scored, bug diary updated, backed up.

## Skill tip

**Test the edges.** For Exercise 16, the "edge cases" are the numbers where things change: an exact fit (42), one more than an exact fit (43), one animal (1), and zero (0). Bugs love edges. Whenever you test, include the edges, not just a "normal" number.

## Study tip

**Understand the trick, don't just use it.** Exercise 16's trick works, but **why**? Take 10 minutes with a pencil: try 42, 43, 47 and 48 animals with pens of 6, and write `(animals + 5) // 6` for each. When you can explain it in your own words, you own it. A trick you can't explain is a trick you'll forget.

---

## Connections: how today links to everything else

- **This week:** operators, precedence, formatting, pseudocode, flowcharts, trace tables.
- **Exercise 16:** rounding **up** without `if`. Next week, you'll also do it with `if`, and compare.
- **Exercise 17 and 25:** the **clock** is `%` in real life. This "wrapping around" is everywhere in computing.
- **Exercise 14 and 15:** taking digits apart. In Week 5, a loop will do it for numbers of **any** length.
- **ICT:** the zakat and charger calculations are exactly what Excel does in ICT Week 9.

## End of Programming, Chapter 14

That evening, Zarak tried to understand Imran's trick, with stones.

He put 42 stones on the floor, in rows of 6. Seven full rows. Then he added 5 more: 47. Still seven full rows, and 5 extra that didn't make a new row. `47 // 6` = 7. Right: 7 pens.

Then he cleared the floor and put 43 stones in rows of 6: seven full rows, and **one** left over, alone. He added 5 more: 48. Now the lonely stone and the 5 new ones made a **full new row**. `48 // 6` = 8. Right: 8 pens.

"The 5 extra are never enough to make a new row by themselves," he said out loud. "But if there's even **one** stone left over, they fill it up."

Bibi, passing with the washing, looked at the forty-eight stones on her clean floor.

"Is this programming?" she asked.

"This is understanding, Bibi."

"Then understand them back into the bag," she said, "before your grandfather comes home and thinks he's lost forty-eight sheep."

---

## A word for you

Today you used a trick, then didn't rest until you understood it. That's the difference between someone who **copies** solutions and someone who **creates** them. Copying is faster today. Understanding is faster for the rest of your life.
