# Programming Week 4: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Decision code can be written in many correct ways. If your program gives the right answer on **every road and every boundary**, it's correct.

---

## Revision questions

### Day 1: `if` and `else`

1. `7 != 7` → `False`; `7 >= 7` → `True`; `"A" == "a"` → `False` (capitals matter).
2. `=` stores a value: `missing = 0`. `==` asks if two values are equal: `if missing == 0:`. "Single sets, double asks."
3. A group of lines that belong together, for example the lines that run when an `if` is true. Python knows by the **indentation**: all the lines indented the same amount under the `if` are in its block.
4. `x` = 10: `big`, then `done`. `x` = 3: only `done`.
5. Yes, an `if` can have no `else`. No, an `else` can never have a condition.
6. ```python
   if marks >= 50:
       print("Pass")
   else:
       print("Fail")
   ```
7. Because the boundary is where bugs hide. When `paid` equals `bill`, `paid < bill` is `False`, so the program goes to the `else` and gives change of 0. You need to check that's what you want (it's correct, but you might want a nicer message: that's tomorrow's `elif`).

**Homework 1 (vote.py):**
```python
age = int(input("Your age: "))
if age >= 18:
    print("You can vote.")
else:
    print(f"You can vote in {18 - age} years.")
```

**Homework 2 (bigger.py):** see Exercise 8 below.

### Day 2: `elif`, `and`, `or`, `not`

1. Only **one**: the first one whose condition is true (or the `else`, if none is true).
2. The first condition, `marks >= 50`, was true for 85, so Python took that road (C) and never checked the others. Fix: put the strictest condition first: `>= 80`, then `>= 65`, then `>= 50`.
3. `False`, `True`, `True`, `False`.
4. It's always true, because Python reads it as `(fruit == "apple") or ("mango")`, and a non-empty string counts as true. Fix: `if fruit == "apple" or fruit == "mango":`
5. `13 <= age <= 19`, or `age >= 13 and age <= 19`.
6. `"hello"`
7. The boundaries: 100, 80, 79, 65, 64, 50, 49, 0. Because a wrong `>` or `>=`, or a wrong order, shows up exactly where the grade changes.

**Homework 1 (time-of-day.py):**
```python
hour = int(input("Hour (0-23): "))
if 5 <= hour <= 11:
    print("Good morning")
elif 12 <= hour <= 16:
    print("Good afternoon")
elif 17 <= hour <= 20:
    print("Good evening")
else:
    print("Good night")
```

**Homework 2 (leap.py):**
```python
year = int(input("Year: "))
if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print(f"{year} is a leap year.")
else:
    print(f"{year} is not a leap year.")
```
2024 yes, 1900 no, 2000 yes, 2025 no.

---

## Lab 4: expected answers

### Grade calculator

| Test | Total | Grade | Message |
|---|---|---|---|
| 1 Ayesha (18, 27, 45) | 90 | A | Distinction! Outstanding work. |
| 2 Bilal (12, 20, 33) | 65 | B | Passed. Well done! |
| 3 Noman (10, 15, 24) | 49 | F | You needed 1 more marks to pass. Don't give up! |
| 4 Sana (10, 20, 20) | 50 | C | Passed. Well done! |
| 5 Zainab (20, 30, 50) | 100 | A | Distinction! Outstanding work. |
| 6 (25, 10, 10) | | | Error: quiz marks must be from 0 to 20. |
| 7 (10, 31, 10) | | | Error: midterm marks must be from 0 to 30. |
| 8 (10, 10, −1) | | | Error: final marks must be from 0 to 50. |

**Challenge 1 (mark or marks):**
```python
    if grade == "F":
        short = 50 - total
        if short == 1:
            print("You needed 1 more mark to pass. Don't give up!")
        else:
            print(f"You needed {short} more marks to pass. Don't give up!")
```

**Challenge 2 (A+):** `if total >= 90: grade = "A+"` must go **first**, before `elif total >= 80`.

### Quiz game

| Test | Score | Message |
|---|---|---|
| 1 | 5 | Excellent! Perfect score! |
| 2 | 4 | Good job! |
| 3 | 2 | Not bad. Keep learning! |
| 4 | 0 | Try again! |
| 5 | 3 | Good job! |
| 6 | 1 | Not bad. Keep learning! |

---

## Day 4: Practice answers

### Section A: Predict

1. `True False False`
2. `True` (`not (5 > 2)` is `False`; `3 == 3` is `True`; `False or True` is `True`)
3. `A` then `B` (two separate `if`s: both are checked, both are true)
4. `A` only (one chain: after the first true road, the rest are skipped)
5. `odd` then `done`
6. `b is bigger`

### Section B: Simple decisions

**7.**
```python
n = float(input("A number: "))
if n > 0:
    print("positive")
elif n < 0:
    print("negative")
else:
    print("zero")
```

**8.**
```python
a = float(input("First number: "))
b = float(input("Second number: "))
if a > b:
    print(f"The bigger is {a}")
elif b > a:
    print(f"The bigger is {b}")
else:
    print("They are equal.")
```

**9.**
```python
password = input("Password: ")
if password == "buner123":
    print("Welcome!")
else:
    print("Wrong password.")
```

**10.**
```python
n = int(input("A whole number: "))
if n % 5 == 0:
    print(f"{n} is divisible by 5.")
else:
    print(f"{n} is not divisible by 5.")
```

**11.**
```python
bill = float(input("Bill (Rs): "))
if bill >= 2000:
    bill = bill - bill * 10 / 100
print(f"Final amount: Rs {bill:.2f}")
```
2500 → 2250.00; 1500 → 1500.00; 2000 → 1800.00 (the boundary gets the discount, because of `>=`).

**12.**
```python
level = float(input("Tank level (%): "))
if level < 0 or level > 100:
    print("Invalid reading.")
elif level < 20:
    print("Turn ON the pump.")
elif level > 90:
    print("Turn OFF the pump.")
else:
    print("Level OK.")
```
15 → ON; 20 → OK; 90 → OK; 95 → OFF; 101 and −5 → Invalid.

### Section C: `elif` chains

**13.**
```python
t = float(input("Temperature (C): "))
if t < 0:
    print("Freezing")
elif t < 15:
    print("Cold")
elif t < 25:
    print("Pleasant")
elif t < 35:
    print("Warm")
else:
    print("Hot")
```
−1 Freezing · 0 Cold · 14 Cold · 15 Pleasant · 24 Pleasant · 25 Warm · 34 Warm · 35 Hot.
(Using `t < 15` instead of `t <= 14` also works for decimals like 14.5. Think about why.)

**14.**
```python
bill = float(input("Bill (Rs): "))
if bill >= 5000:
    percent = 15
elif bill >= 2000:
    percent = 10
elif bill >= 1000:
    percent = 5
else:
    percent = 0
final = bill - bill * percent / 100
print(f"Discount: {percent}%")
print(f"Final amount: Rs {final:,.2f}")
```
6000 → 15%, 5,100.00 · 2000 → 10%, 1,800.00 · 1000 → 5%, 950.00 · 999 → 0%, 999.00.

**15.**
```python
day = int(input("Day number (1-7): "))
if day == 1:
    print("Monday")
elif day == 2:
    print("Tuesday")
elif day == 3:
    print("Wednesday")
elif day == 4:
    print("Thursday")
elif day == 5:
    print("Friday")
elif day == 6:
    print("Saturday")
elif day == 7:
    print("Sunday")
else:
    print("Invalid day.")
```
(Long and repetitive! In Week 9, a **list** will do this in 2 lines.)

**16.**
```python
month = int(input("Month (1-12): "))
if month == 12 or month == 1 or month == 2:
    print("Winter")
elif 3 <= month <= 5:
    print("Spring")
elif 6 <= month <= 8:
    print("Summer")
elif 9 <= month <= 11:
    print("Autumn")
else:
    print("Invalid month.")
```

**17.**
```python
speed = int(input("Speed (km/h): "))
if speed <= 120:
    print("OK.")
elif speed <= 140:
    print("Fine: Rs 1,500.")
elif speed <= 160:
    print("Fine: Rs 3,000.")
else:
    print("Fine: Rs 5,000 and licence points.")
```

### Section D: `and`, `or`, `not`

**18.**
```python
raining = input("Is it raining? (y/n) ").strip().lower()
temp = float(input("Temperature (C): "))
if raining == "n" and temp >= 10:
    print("Go to the high pasture.")
else:
    print("Stay near the village today.")
```

**19.**
```python
attendance = float(input("Attendance (%): "))
fees = input("Fees paid? (yes/no) ").strip().lower()
if attendance >= 75 and fees == "yes":
    print("You may sit the exam.")
else:
    print("You may NOT sit the exam.")
    if attendance < 75:
        print("Reason: attendance is below 75%.")
    if fees != "yes":
        print("Reason: fees are not paid.")
```
The two reasons are **separate** `if`s (not `if`/`elif`), so that **both** can print when both are true.

**20.**
```python
hour = int(input("Hour: "))
minute = int(input("Minute: "))
if 0 <= hour <= 23 and 0 <= minute <= 59:
    print("Valid time")
else:
    print("Invalid time")
```

**21.**
```python
day = input("Day: ").strip().lower()
if day == "tuesday" or day == "friday":
    print("Market day!")
else:
    print("No market today.")
```

### Section E: Find and fix

**22.** With 95, the first condition `marks >= 50` is true, so it prints `Pass` and never checks `>= 90`. Nobody can ever get `Excellent`. Fix: the stricter condition first.
```python
if marks >= 90:
    print("Excellent")
elif marks >= 50:
    print("Pass")
else:
    print("Fail")
```

**23.** With `no`, it still prints `OK`. Python reads `answer == "yes" or "y"` as `(answer == "yes") or ("y")`, and the string `"y"` on its own counts as true, so the whole condition is **always** true. Fix:
```python
if answer == "yes" or answer == "y":
```

### Section F: Challenges

**24.**
```python
a = float(input("Side a: "))
b = float(input("Side b: "))
c = float(input("Side c: "))
if a + b > c and a + c > b and b + c > a:
    if a == b and b == c:
        print("Equilateral")
    elif a == b or b == c or a == c:
        print("Isosceles")
    else:
        print("Scalene")
else:
    print("Not a triangle.")
```
Equilateral must come **before** isosceles, because an equilateral triangle **also** has two equal sides. If isosceles came first, 3, 3, 3 would be called isosceles.

**25.**
```python
units = int(input("Units used: "))
if units <= 100:
    bill = units * 10
elif units <= 200:
    bill = 100 * 10 + (units - 100) * 15
else:
    bill = 100 * 10 + 100 * 15 + (units - 200) * 20
print(f"Bill: Rs {bill:,}")
```
By hand: 150 units → 100 × 10 + 50 × 15 = 1,000 + 750 = **1,750**. 250 units → 1,000 + 1,500 + 50 × 20 = **3,500**.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(a)** 2. **(c)** 3. **(b)** 4. **(a)** 5. **(b)** 6. **(a)** 7. **(b)** 8. **(a)**

### Part B

**9.** (½ mark each) (a) `False` (b) `False` (c) `True` (d) `True`

**10.** (2 marks) It's **always true** (1 mark), because Python reads it as `(day == "Friday") or ("Saturday")`, and `"Saturday"` by itself counts as true. Correct (1 mark): `if day == "Friday" or day == "Saturday":`

**11.** (1 mark each) 8 → `positive even`. −3 → `negative`. 0 → `zero`.

**12.** (a) (2 marks)
```python
if price < 10000:
    print("budget")
elif price < 40000:
    print("mid-range")
else:
    print("flagship")
```
(b) (1 mark) 9,999 and 10,000 (the first boundary), 39,999 and 40,000 (the second boundary). Those are where a wrong `<` or `<=` would show.

### Part C (6 marks)

```python
# bus-fare.py: bus fare from Daggar to Swat
# Written by Zarak, Week 4

age = int(input("Age: "))

if age < 0 or age > 120:
    print("Invalid age.")
elif age < 5:
    print("Fare: free")
elif age <= 11:
    print("Fare: Rs 100")
elif age <= 59:
    student = input("Student? (y/n) ").strip().lower()
    if student == "y":
        fare = 200 - 200 * 25 / 100
    else:
        fare = 200
    print(f"Fare: Rs {fare:.0f}")
else:
    print("Fare: Rs 100")
```

| Mark | For |
|---|---|
| 1 | Two comment lines; age read with `int()` |
| 1 | Invalid age checked first (`< 0 or > 120`) |
| 2 | Correct fares for all four age groups, with the right boundaries (5, 11/12, 59/60) |
| 1 | Student question asked **only** for 12 to 59 (nested), with `.strip().lower()` |
| 1 | Student fare Rs 150; all 6 tests correct |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
