# Programming Week 1, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 1 hour 30 minutes to 2 hours
**You need:** Thonny, your `Programming\Week-01` folder, notebook, a pen, [Hints.md](Hints.md), and (only at the very end) [Answers.md](Answers.md)

---

## Hello, my friend

Today there's no teacher at your side. Just you, Thonny, and 25 exercises, from easy to hard. This is where the learning really happens: in the struggle. The lectures showed you the road; today you walk it.

## Yesterday, today, tomorrow

- **Yesterday (Lab 1):** Baba's flock report, built step by step.
- **Today:** 25 exercises on everything from Week 1.
- **Tomorrow:** the Week 1 quiz and revision.

## Our story: The empty lab (Programming, Chapter 4)

On the fourth afternoon of the week, the lab was almost empty. Imran had gone home early. Sir Rahim had left a sheet of paper on each computer: **25 exercises. Do them alone. Hints are allowed. Answers are not, until you've tried.**

Zarak sat down. The first five were easy. On number 14 he got an answer of 193.66666666666666 for an average of three marks, which was clearly wrong; nobody gets 193 out of 100. He stared at it for ten minutes before he opened the hints.

The hint was one line: *Python does × and ÷ before + and −.*

He looked at his code again: `78 + 85 + 92 / 3`. Python had divided **only the 92** by 3, then added. He needed brackets.

When the right answer appeared, 85.0, he felt something he hadn't felt in the lecture: the feeling of having found it **himself**.

> **Big question for you:** If someone had just told Zarak the answer, he'd have saved ten minutes. What would he have lost? Is struggling a waste of time, or is it the learning itself?

---

## How to work today

1. Make a new folder: `Programming\Week-01\practice`. Save each exercise as its own file: `ex01.py`, `ex02.py`, and so on. (For the "predict" exercises, you can also just use the Shell.)
2. **Try first**, for at least 5 minutes.
3. Stuck? Open [Hints.md](Hints.md) and read **only** the hint for that exercise. Try again.
4. Still stuck? Skip it, do the next one, and come back later.
5. Only open [Answers.md](Answers.md) at the end, to **check**, or after you've really tried twice.
6. Tick each exercise when it works: ⬜ → ✅.

There are 4 levels: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge. Don't worry if the 🔴 ones are hard. They're meant to be.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type this line 5 times, correctly: `print("Total: Rs", 6 * 500)  # Uncle's chargers`

---

## Section A: Predict the output 🟢 (Exercises 1–6)

For each one, **first** write in your notebook exactly what you think will be printed. **Then** run it. Mark your prediction ✔ or ✘. If you were wrong, write **why**.

**1.**
```python
print(7 + 8)
```

**2.**
```python
print("7 + 8")
```

**3.**
```python
print("7" + "8")
```

**4.**
```python
print("Sheep:", 20 + 5)
```

**5.**
```python
print("=" * 5, "Buner", "=" * 5)
```

**6.**
```python
print("One\nTwo\n\nThree")
```

---

## Section B: Write short programs 🟢🟡 (Exercises 7–14)

**7.** 🟢 Write a program that starts with **2 comment lines** (what it does, who wrote it), then prints 3 lines: your name, your village, and `I am learning Python.`

**8.** 🟢 Print a line of exactly **25** stars `*`. You may **not** type 25 stars. (Use a Day 2 trick.)

**9.** 🟢 Print this line exactly:

```
She said "Assalam o Alaikum" to me.
```

**10.** 🟢 Print this line exactly:

```
Zarak's book isn't here.
```

**11.** 🟡 Using **only one** `print`, print the five weekdays on 5 separate lines:

```
Monday
Tuesday
Wednesday
Thursday
Friday
```

**12.** 🟡 Uncle sold **6 chargers** at **Rs 500** each. Print the total, and let Python do the multiplication:

```
Total: Rs 3000
```

**13.** 🟡 Let Python calculate and print these three, each on its own line with a label: the number of **hours in a week**, **minutes in a day**, and **seconds in an hour**.

**14.** 🟡 Zarak's marks in three quizzes are **78**, **85** and **92**. Print his **average** (add them, divide by 3). Check your answer by hand first: it must be between 78 and 92!

---

## Section C: Find and fix 🟡🟠 (Exercises 15–20)

Each program has **one** mistake. Type it exactly as shown, run it, and read the error (if there is one). In your notebook, write: the **error type**, **what** is wrong, and the **fixed** line. Then fix it and run again.

**15.**
```python
print("Good morning)
```

**16.**
```python
print("Total", 5 + 5
```

**17.**
```python
PRINT("hello")
```

**18.**
```python
print("Marks: " + 90)
```

**19.** (Notice the spaces at the start of the second line.)
```python
print("Line one")
    print("Line two")
```

**20.** This one gives **no** error. Find the mistake anyway.
```python
# Print the number of hours in 2 days
print("Hours in 2 days:", 24 + 2)
```

---

## Section D: Bigger programs 🟠🔴 (Exercises 21–25)

**21.** 🟠 **Uncle's receipt.** A customer buys 2 tea packs at Rs 450, 3 kg of sugar at Rs 160, and 4 milk packs at Rs 220. Write a program that prints a receipt like this. Python must do **all** the calculations, including the total.

```
================================
     UNCLE'S SHOP RECEIPT
================================
Tea pack   2 x 450 = 900
Sugar (kg) 3 x 160 = 480
Milk pack  4 x 220 = 880
--------------------------------
Total: Rs 2260
================================
Thank you! Come again.
```

**22.** 🟠 **The 7 times table.** Print the 7 times table from `7 x 1 = 7` to `7 x 10 = 70`. Python must calculate each answer. (Yes, it's 10 lines that look almost the same. Notice how boring that is. Remember the feeling: in Week 6 you'll learn to do it in **2** lines.)

**23.** 🟠 **ASCII art.** Draw one of these using `print`: a **house**, a **mountain**, or a **mosque**. At least 5 lines. Use at least one `\` (remember: type `\\`).

**24.** 🔴 **How old in days?** Zarak is **19** years old. Print about how many **days**, **hours** and **minutes** he has lived. (Use 365 days in a year; don't worry about leap years.) Python must do all the maths.

**25.** 🔴 **Three days at the gate.** Baba counted for three days:

| Day | Out | Home |
|---|---|---|
| 1 | 45 | 45 |
| 2 | 45 | 43 |
| 3 | 46 | 46 |

Print a small table with columns **Day**, **Out**, **Home**, **Missing** (use `\t` to line up the columns), where Python calculates **Missing** for each day. Then print the **total** missing over the 3 days, also calculated by Python.

---

## When you've finished

1. Check your work with [Answers.md](Answers.md). For every ✘, write it in your **bug diary**: what you did, the right answer, and why.
2. Count your score: how many of the 25 did you get right **without** opening the answers? Write it in your notebook. ______ / 25
3. Copy the `practice` folder to your USB stick.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 **before** running; wrote why for every wrong prediction.
- [ ] Section B: 8 short programs working.
- [ ] Section C: found and fixed all 6 mistakes; wrote the error types in my notebook.
- [ ] Section D: at least 3 of the 5 bigger programs working.
- [ ] Checked with Answers.md; bug diary updated; score written down.
- [ ] `practice` folder backed up.

## Skill tip

**Read the output like a stranger.** When a program runs, don't just glance at it. Read every line as if you've never seen the code: does it make sense? Is any number impossible (like an average of 193 out of 100)? This habit catches logic errors that Python can never catch.

## Study tip

**Hints before answers, always.** A hint gives you a push and leaves the thinking to you. An answer does the thinking for you. Every time you solve something after a hint, your brain builds a new path. Every time you read an answer too early, that path is never built.

---

## Connections: how today links to everything else

- **Days 1–3:** every exercise uses only `print`, strings, numbers and comments.
- **ICT:** typing speed matters more every day; "predict before Enter" is now Section A.
- **Exercise 14 and 20:** logic errors. Week 3 is all about getting calculations right.
- **Exercise 22:** the boredom of repeating yourself is why **loops** exist (Week 6).
- **Exercise 25:** the start of the **Flock Manager** (Week 16).

## End of Programming, Chapter 4

The lab was dark outside the windows when Zarak finished the last exercise. Three days, a table, a total missing of 2. He leaned back.

The cleaner, an old man with a bucket, was waiting by the door. "Finished, son?"

"Finished," said Zarak. "Twenty-two out of twenty-five without the answers."

The old man nodded as if he understood. Maybe he did. "My son works in Dubai," he said. "He fixes the air conditioners in big buildings. Every day, he says, it's the same: something is broken, nobody knows why, and he has to find it." He picked up his bucket. "He says the job is not knowing the answer. The job is not giving up before you find it."

Zarak walked home in the dark, thinking about air conditioners in Dubai, and averages of 193, and how every job in the world might be the same job underneath.

---

## A word for you

Twenty-five exercises is a lot for a first week. If you did them all, be proud. If you did fifteen, be proud too: you did fifteen more than yesterday. The number isn't what matters. What matters is that you sat alone with a problem, didn't run away, and found your way through. That's the real skill, and you practised it today.
