---
marp: true
theme: chalk
paginate: true
footer: 'CS1101 Programming Fundamentals · Week 1, Day 4 · Practice'
---

<!-- _class: lead -->
# Python Practice: 25 Exercises
Programming Week 1, Day 4 · on your own

---

## The empty lab

**25 exercises. Do them alone. Hints are allowed. Answers are not, until you've tried.**

Exercise 14: the average of 78, 85 and 92.

```python
print(78 + 85 + 92 / 3)     # 193.66666666666666 ?!
```

Nobody gets 193 out of 100.

---

## The bug

Hint: *Python does × and ÷ before + and −.*

```python
print(78 + 85 + 92 / 3)     # only 92 is divided
print((78 + 85 + 92) / 3)   # 85.0 ✓
```

> The feeling of having found it **himself**.

---

## How to work today

1. Folder `Programming\Week-01\practice`: `ex01.py`, `ex02.py`, …
2. **Try first**, for at least 5 minutes.
3. Stuck? Read **only** the hint for that exercise.
4. Still stuck? Skip it, come back later.
5. Open the answers **only at the end**.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Section A: Predict the output 🟢

```python
print(7 + 8)                       # 1
print("7 + 8")                     # 2
print("7" + "8")                   # 3
print("Sheep:", 20 + 5)            # 4
print("=" * 5, "Buner", "=" * 5)   # 5
print("One\nTwo\n\nThree")         # 6
```

Write your prediction **first**. Then run it, and mark ✔ or ✘.

---

## Section B: Write short programs 🟢🟡

- Two comment lines, then your name, your village and `I am learning Python.`
- A line of exactly **25** stars, without typing 25 stars.
- `She said "Assalam o Alaikum" to me.` and `Zarak's book isn't here.`
- Five weekdays on 5 lines with **one** `print`.
- 6 chargers at Rs 500: `Total: Rs 3000`
- Hours in a week, minutes in a day, seconds in an hour.

---

## Section C: Find and fix 🟡🟠

```python
print("Good morning)      # 15
print("Total", 5 + 5      # 16
PRINT("hello")            # 17
```

For each, write: the **error type**, **what** is wrong, and the **fixed** line.

---

<!-- _class: lead -->
## The struggle is the learning

**Tomorrow:** the Week 1 quiz and revision.
