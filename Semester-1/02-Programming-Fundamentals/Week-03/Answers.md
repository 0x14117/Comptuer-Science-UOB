# Programming Week 3: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Your code and pseudocode can be different and still be correct, as long as the logic and the outputs are the same.

---

## Revision questions

### Day 1: Operators and expressions

1. `//` gives the number of whole groups (floor division); `%` gives the remainder (modulo). `29 // 4` = **7**, `29 % 4` = **1**.
2. `number % 2`: if it's 0, the number is even; if it's 1, it's odd.
3. `5678 % 10` = **8** (the last digit); `5678 // 10` = **567** (the last digit removed).
4. (a) `3 + 4 * 2` = 3 + 8 = **11** (b) `(3 + 4) * 2` = 7 × 2 = **14** (c) `2 ** 3 * 2` = 8 × 2 = **16** (d) `20 - 6 / 3` = 20 − 2.0 = **18.0**
5. `score += 10`, `stock -= 4`, `price *= 2`
6. `2,500.00`; `3.1`
7. `round(x, 2)` changes the **number** itself (and may still show only one decimal, like `200.0`). `f"{x:.2f}"` only changes how it's **shown**, always with exactly 2 decimals.
8. `200 // 7` = **28** weeks; `200 % 7` = **4** days.

**Homework 2 (seconds.py):** 3725 seconds → `3725 // 3600` = 1 hour; rest `3725 % 3600` = 125; `125 // 60` = 2 minutes; `125 % 60` = 5 seconds.

### Day 2: Algorithms, pseudocode and flowcharts

1. Understand, plan, check the plan, code, test, improve. The first three (understand, plan, check the plan) happen on paper.
2. Simple, exact English for an algorithm, using a few fixed words, before writing real code. We leave out `int(input())` because pseudocode is about **what** to do, not how a particular language spells it; the same pseudocode could become Python, C++ or Java.
3. Oval: start/end. Parallelogram: input/output. Rectangle: process (calculation). Diamond: decision. Arrow: the order of steps.
4. Two: **Yes** and **No**.
5. Desk checking is testing an algorithm by hand, with test data, before coding. A trace table is the table you fill in while doing it: one column per variable, plus the output.
6. ```
   START
       INPUT price
       INPUT quantity
       SET total TO price × quantity
       OUTPUT total
   END
   ```
7. Because bugs often hide in unusual cases, and "normal" data might not show them. Examples: quantity 0 (total should be 0), quantity 1, a price with paisa like 99.50, a very big quantity.

**Homework 1 (milk):** money per day = 12 × 1.5 × 180 = **3,240**; per week = 3,240 × 7 = **22,680**.

---

## Lab 3: expected answers

| Test | Bill | Change | Notes |
|---|---|---|---|
| A: 3 tea, 2 paratha, 1 egg, paid 1,000 | 180 + 160 + 70 = **410** | **590** | 500 × 1, 50 × 1, 20 × 2 |
| B: 1 kahwa, paid 5,000 | **50** | **4,950** | 1000 × 4, 500 × 1, 100 × 4, 50 × 1 |
| C: 7 tea, 5 paratha, paid 1,000 | 420 + 400 = **820** | **180** | 100 × 1, 50 × 1, 20 × 1, 10 × 1 |

**Break it:**

1. Paid 300 for a bill of 410: change is **−110**, and the notes are nonsense: `Rs 1000 x -1`, `Rs 500 x 1`, `Rs 100 x 3`, `Rs 50 x 1`, `Rs 20 x 2`. That's because `-110 // 1000` is **−1** (floor division rounds **down**, towards the more negative number) and `-110 % 1000` is **890**, so the rest of the notes "give back" 890. Fix in Week 4: check `if paid < bill` first.
2. Bill is **0**.
3. All prices are multiples of 10, so the change is always a multiple of 10, and the coins are always 0. To test coins, you need a price that isn't a multiple of 10 (challenge 1).

**Challenge 1:** special chai Rs 65, paid 100: change 35 → 20 × 1, 10 × 1, coins **5**.
**Challenge 3:** the Rs 5000 lines must go **before** the Rs 1000 lines, because the algorithm only works biggest note first.

---

## Day 4: Practice answers

### Section A: Work it out

**1.** `4` and `3`

**2.** `4 ** 2` = 16 → `3 * 16` = 48 → `2 + 48` = **50**

**3.** `(2 + 3)` = 5 → `4 ** 2` = 16 → `5 * 16` = **80**

**4.** `20 / 4` = 5.0 → `5.0 * 2` = **10.0** (a float, because of `/`)

**5.** `20 // 3` = 6 → `6 * 3` = 18 → `20 % 3` = 2 → `18 + 2` = **20**. Not a coincidence! For **any** numbers, `(a // b) * b + a % b` gives back `a`. (With 29 and 4: 7 × 4 + 1 = 29.) The groups times the group size, plus the leftovers, is everything you started with.

**6.** `7 % 10` = **7** (10 doesn't fit into 7 at all, so all 7 are left over). `10 % 7` = **3**.

**7.** `25 % 7` = 4 → `4 * 2` = 8 → `100 - 8` = **92**

**8.** 10 → 15 → 30 → 7 → **3**

| After line | x |
|---|---|
| 1 | 10 |
| 2 | 15 |
| 3 | 30 |
| 4 | 7 |
| 5 | 3 |

### Section B

**9.**
```python
print(f"{3.14159:.2f}")
print(f"{2500000:,}")
print(f"{7.5:.2f}")
```

**10.**
```python
# ex10.py: even or odd
number = int(input("A whole number: "))
print(number % 2)
print("(0 means even, 1 means odd)")
```

### Section C

**11.**
```python
# ex11.py: days into weeks and days
days = int(input("Days: "))
weeks = days // 7
left = days % 7
print(f"{days} days = {weeks} weeks and {left} days")
```
Test: `100 days = 14 weeks and 2 days`

**12.**
```python
# ex12.py: seconds into hours, minutes and seconds
seconds = int(input("Seconds: "))
hours = seconds // 3600
rest = seconds % 3600
minutes = rest // 60
secs = rest % 60
print(f"{hours} hours, {minutes} minutes, {secs} seconds")
```
Test: `2 hours, 46 minutes, 40 seconds`

**13.**
```python
# ex13.py: Bibi's egg trays
eggs = int(input("Eggs: "))
trays = eggs // 30
left = eggs % 30
print(f"{trays} full trays, {left} eggs left over")
```

**14.**
```python
# ex14.py: the digits of a 3-digit number
n = int(input("A 3-digit number: "))
hundreds = n // 100
tens = n // 10 % 10
ones = n % 10
print(hundreds)
print(tens)
print(ones)
```
(`n // 10 % 10`: `//` and `%` are the same level, so left to right: 472 // 10 = 47, then 47 % 10 = 7.)

**15.**
```python
# ex15.py: sum of the digits
n = int(input("A 3-digit number: "))
total = n // 100 + n // 10 % 10 + n % 10
print(f"Sum of digits: {total}")
```
Test: 4 + 7 + 2 = **13**.

**16.**
```python
# ex16.py: pens needed, so every animal has a place
animals = int(input("Animals: "))
pen_size = int(input("Pen size: "))
pens = (animals + pen_size - 1) // pen_size
print(f"Pens needed: {pens}")
```
Tests: 45 → **8**, 42 → **7**, 1 → **1** (and 0 → 0).

**Why it works:** adding `pen_size - 1` is never enough to make a new full pen by itself. But if there's even **one** animal left over, the extra fills that pen up to a full one, so `//` counts it. (This is called **rounding up**, or the "ceiling". In Week 4 you'll write it with `if` too.)

**17.**
```python
# ex17.py: what hour will it be?
now = int(input("Hour now (0-23): "))
wait = int(input("Hours to wait: "))
later = (now + wait) % 24
print(f"It will be {later}:00")
```
Tests: (22 + 5) % 24 = **3**; (7 + 30) % 24 = **13**.

### Section D

**18.**
```python
# ex18.py: zakat at 2.5%
savings = float(input("Savings (Rs): "))
zakat = savings * 2.5 / 100
print(f"Zakat: Rs {zakat:,.2f}")
```
Test: 250,000 × 2.5 ÷ 100 = **Rs 6,250.00**.

**19.**
```python
# ex19.py: average speed of the bus
distance = float(input("Distance (km): "))
minutes = float(input("Time (minutes): "))
speed = distance / (minutes / 60)
print(f"Average speed: {speed:.1f} km/h")
```
Test: 90 ÷ (135 ÷ 60) = 90 ÷ 2.25 = **40.0 km/h**. Without the brackets, `distance / minutes / 60` = 90 ÷ 135 ÷ 60 = 0.0111..., which is nonsense.

**20.**
```python
# ex20.py: area of a round threshing floor
PI = 3.14159
radius = float(input("Radius (m): "))
area = PI * radius ** 2
print(f"Area: {area:.2f} square metres")
```
Test: 3.14159 × 49 = **153.94**.

### Section E

**21.**
```
START
    INPUT days
    SET weeks TO days // 7
    SET left TO days % 7
    OUTPUT weeks, "weeks and", left, "days"
END
```
Flowchart: `( START )` → `/ INPUT days /` → `[ weeks = days // 7 ]` → `[ left = days % 7 ]` → `/ OUTPUT weeks, left /` → `( END )`.

| Step | days | weeks | left | Output |
|---|---|---|---|---|
| INPUT | 100 | | | |
| SET weeks | | 14 | | |
| SET left | | | 2 | |
| OUTPUT | | | | 14 weeks and 2 days |

**22.**

| Step | a | b | q | r | check | Output |
|---|---|---|---|---|---|---|
| SET a | 17 | | | | | |
| SET b | | 5 | | | | |
| SET q | | | 3 | | | |
| SET r | | | | 2 | | |
| SET check | | | | | 17 | |
| OUTPUT | | | | | | 3, 2, 17 |

`check` is 17, the same as `a`. It proves that the groups and the remainder together give back the original number (see Exercise 5).

**23.** With 10, 20, 30, 40: `a + b + c + d ÷ 4` = 10 + 20 + 30 + (40 ÷ 4) = 10 + 20 + 30 + 10 = **70**. Expected 25. Only `d` was divided, because ÷ comes before +. Fix:
```
SET average TO (a + b + c + d) ÷ 4
```
Now: 100 ÷ 4 = **25** ✓.

### Section F

**24.**
```python
# ex24.py: Uncle's charger order
BOX_SIZE = 12
BOX_PRICE = 4800
SINGLE_PRICE = 450

needed = int(input("Chargers needed: "))
boxes = needed // BOX_SIZE
singles = needed % BOX_SIZE
cost = boxes * BOX_PRICE + singles * SINGLE_PRICE
print(f"Boxes: {boxes}")
print(f"Singles: {singles}")
print(f"Total cost: Rs {cost:,}")
```
Test: 2 boxes (9,600) + 6 singles (2,700) = **Rs 12,300**.

(Interesting: a box of 12 costs 4,800, which is 400 per charger. 11 singles would cost 4,950, **more** than a whole box! So for 11 chargers, Uncle should buy a box and keep one spare. A smarter program would check this, with `if`, next week.)

**25.**
```python
# ex25.py: when does the bus arrive?
hour = int(input("Departure hour (0-23): "))
minute = int(input("Departure minute (0-59): "))
trip = int(input("Trip length (minutes): "))

start = hour * 60 + minute          # minutes since midnight
arrive = start + trip
arrive_hour = arrive // 60 % 24
arrive_minute = arrive % 60

print(f"Arrival: {arrive_hour:02d}:{arrive_minute:02d}")
```
Tests: 9:45 → 585 + 135 = 720 minutes → 720 // 60 = 12, 720 % 60 = 0 → **12:00**. 22:30 → 1350 + 150 = 1500 → 1500 // 60 = 25, 25 % 24 = 1; 1500 % 60 = 0 → **01:00**.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(b)** 2. **(a)** 3. **(b)** 4. **(c)** 5. **(d)** 6. **(b)** 7. **(c)** 8. **(b)**

### Part B

**9.** (2 marks: order 1, answer 1) `2 ** 2` = 4 → `8 / 4` = 2.0 → `10 + 2.0` = **12.0**

**10.** (2 marks) `250 // 60` = **4** (hours); `250 % 60` = **10** (minutes).

**11.** (3 marks: inputs 1, calculations 1, output and START/END 1)
```
START
    INPUT price
    INPUT quantity
    INPUT discount_percent
    SET subtotal TO price × quantity
    SET discount TO subtotal × discount_percent ÷ 100
    SET total TO subtotal − discount
    OUTPUT total
END
```
(Other correct versions are fine, e.g. `SET total TO price × quantity × (100 − discount_percent) ÷ 100`.)

**12.** (3 marks: table 2, output 1)

| Step | n | a | b | Output |
|---|---|---|---|---|
| SET n | 538 | | | |
| SET a | | 8 | | |
| SET n | 53 | | | |
| SET b | | | 3 | |
| SET n | 5 | | | |
| OUTPUT | | | | 16 |

Output: **16** (8 + 3 + 5: the sum of the digits of 538).

### Part C (6 marks)

```python
# study-time.py: my study time this week
# Written by Zarak, Week 3

# INPUT minutes for ICT, Programming, English
# SET total TO the sum
# OUTPUT total as hours (// 60) and minutes (% 60)
# OUTPUT average per day = total / 7

ict = int(input("Minutes of ICT: "))
programming = int(input("Minutes of Programming: "))
english = int(input("Minutes of English: "))

total = ict + programming + english
hours = total // 60
minutes = total % 60
per_day = total / 7

print(f"Total: {hours} hours and {minutes} minutes")
print(f"Average per day: {per_day:.1f} minutes")
```

Test: 300 + 250 + 190 = 740 → 12 hours and 20 minutes; 740 ÷ 7 = 105.71... → **105.7**.

| Mark | For |
|---|---|
| 1 | Two comment lines and pseudocode comments |
| 1 | Three inputs with `int()` |
| 2 | Hours with `//` and minutes with `%` (1 each) |
| 1 | Average per day with `/ 7` and `:.1f` |
| 1 | Runs without errors and gives the test output |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
