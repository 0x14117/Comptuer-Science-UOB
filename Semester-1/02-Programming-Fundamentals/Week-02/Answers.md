# Programming Week 2: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Your code can look different and still be correct: if the output is the same for the same inputs, it's right.

---

## Revision questions

### Day 1: Variables

1. A variable is a **name** for a value stored in memory. Like a drawer in Uncle's shop: the label (name) stays the same, and what's inside (the value) can change. You get the value by using the name.
2. `=` means "store the value on the right in the name on the left" (assignment). `5 = x` is an error because the left side must be a **name**, and `5` isn't a name; you can't store something "in" 5.
3. `print("sheep")` prints the word `sheep`. `print(sheep)` prints the **value** stored in the variable `sheep` (or gives a `NameError` if there is no such variable).
4. Not allowed: `2nd_day` (starts with a digit), `came home` (space), `my-name` (`-` is not allowed). Allowed: `total_price`, `milk7`, `_count`.
5. `10 5`. (`y` was calculated when `x` was 3; changing `x` later doesn't change `y`.)

   | After line | `x` | `y` |
   |---|---|---|
   | 1 | 3 | |
   | 2 | 3 | 5 |
   | 3 | 10 | 5 |

6. `7` (0 → 5 → 10 → 7).
7. It says **what the numbers mean**, so people can read it, and if the values change, you change them in one place at the top.

**Homework 2:** `7 8`. (`a` = 4, `b` = 7; `a = b` makes `a` 7; `b = a + 1` makes `b` 8.)

### Day 2: Data types and input

1. `int`: `28`, `-5`. `float`: `1.5`, `18.0`. `str`: `"Zarak"`, `"28"`. `bool`: `True`, `False`.
2. `45` int; `"45"` str; `4.5` float; `False` bool; `"False"` str; `10 / 5` float (`2.0`).
3. Always a `str`.
4. It prints `34` (the strings `"3"` and `"4"` are joined). Fix: `a = int(input(...))` and `b = int(input(...))`. Then it prints `7`.
5. `int(input(...))` for whole numbers (counts, ages, quantities); `float(input(...))` for numbers that may have decimals (prices with paisa, litres, kilograms).
6. `7`. No, it **cuts off** the decimal part; it doesn't round.
7. `int("seven")`: `ValueError`. `"Total: " + 7`: `TypeError`.
8. `print(f"Name: {name}, Age: {age}")`
9. `{name}`. There's no `f` before the quote, so it's a normal string, and Python prints the curly brackets as they are.

---

## Lab 2: expected answers

| Test | Subtotal | Discount | Total | Paid | Change |
|---|---|---|---|---|---|
| 1. Hamid Sahib | 2000 | 200.0 | 1800.0 | 2000 | 200.0 |
| 2. Imran | 870 | 0.0 | 870.0 | 1000 | 130.0 |

Test 1 lines: charger 1000, cable 600, earphones 400. Test 2 lines: 20, 350, 500.

**"Try to break it":**

1. `five hundred` for a price: `ValueError` (crash).
2. `2.5` for a quantity: `ValueError`, because `int()` can't convert `"2.5"` (crash).
3. Paid less than the total: no crash, but a **negative** change (e.g. 500 − 1800 = −1300.0).
4. Quantity `0`: no crash; that line costs Rs 0.
5. Quantity `-3`: no crash; that line has a **negative** total, which makes the subtotal smaller. Silly, but Python doesn't know.

**Extension 4 (GST at 17% after discount, Test 1):** GST = 1800 × 17 ÷ 100 = **306.0**; new total = **2106.0**.

---

## Day 4: Practice answers

### Section A: Trace it

**1.** `6 10`

**2.** `555 15` (`"5" * 3` repeats the text; `5 * 3` multiplies).

**3.** `<class 'float'>` (`7 / 7` is `1.0`).

**4.**
```
Hi Ali!
Hi {name}!
```
The second line has no `f`, so `{name}` is printed as it is.

**5.** `29` (10 → 15 → 30 → 29).

**6.** `20 128` (`12 + 8` = 20; `"12" + "8"` = `"128"`).

**7.** `8 8`. After `a = b`, `a` is 8 and the 3 is **lost**. Then `b = a` copies 8 into `b`.

| After line | `a` | `b` |
|---|---|---|
| 1 | 3 | |
| 2 | 3 | 8 |
| 3 | 8 | 8 |
| 4 | 8 | 8 |

### Section B: Types

**8.** `0` int · `0.0` float · `"0"` str · `True` bool · `"True"` str · `3 * 2` int (6) · `3 * 2.0` float (6.0) · `9 / 3` float (3.0)

**9.** `int(4.99)` → `4` · `float("2.50")` → `2.5` · `str(7) + str(7)` → `"77"` · `int("7") + 7` → `14`

**10.** (a) `ValueError`: `"3.5"` isn't a whole number, so `int()` can't convert it. (Use `float("3.5")`.) (b) `TypeError`: can't join a `str` and an `int` with `+`. (c) `ValueError`: `"abc"` isn't a number. (d) `NameError`: `Price` and `price` are different names (case-sensitive).

### Section C: Write programs

**11.**
```python
# ex11.py: where do you live?
# Written by Zarak, Week 2
name = input("Your name: ")
village = input("Your village: ")
print(f"{name} lives in {village}.")
```

**12.**
```python
# ex12.py: area and perimeter of a field
# Written by Zarak, Week 2
length = float(input("Length (m): "))
width = float(input("Width (m): "))
area = length * width
perimeter = 2 * (length + width)
print(f"Area: {area} square metres")
print(f"Perimeter: {perimeter} metres")
```
Test: `Area: 205.0 square metres`, `Perimeter: 61.0 metres`.

**13.**
```python
# ex13.py: Celsius to Fahrenheit
# Written by Zarak, Week 2
celsius = float(input("Temperature in C: "))
fahrenheit = celsius * 9 / 5 + 32
print(f"{celsius} C = {fahrenheit} F")
```
Tests: 30 → `86.0`; 0 → `32.0`; 37 → `98.6`.

**14.**
```python
# ex14.py: age from birth year
# Written by Zarak, Week 2
birth_year = int(input("Year you were born: "))
this_year = int(input("This year: "))
age = this_year - birth_year
print(f"This year you are (or will be) {age}.")
```
(The age is exact only if your birthday has already come this year. Deciding that needs `if`, in Week 4.)

**15.**
```python
# ex15.py: minutes to hours
# Written by Zarak, Week 2
minutes = int(input("Minutes: "))
hours = minutes / 60
print(f"{minutes} minutes = {round(hours, 2)} hours")
```
Test: `135 minutes = 2.25 hours`.

**16.**
```python
# ex16.py: mobile balance
# Written by Zarak, Week 2
balance = int(input("Balance (Rs): "))
cost = float(input("Cost per minute (Rs): "))
minutes = balance / cost
print(f"You can talk for {minutes} minutes.")
```
Test: `40.0` minutes.

**17.**
```python
# ex17.py: legs on the farm
# Written by Zarak, Week 2
sheep = int(input("Sheep: "))
chickens = int(input("Chickens: "))
legs = sheep * 4 + chickens * 2
print(f"Total legs: {legs}")
```
Test: 45 × 4 + 6 × 2 = 180 + 12 = **192**.

**18.**
```python
# ex18.py: petrol for a motorbike trip
# Written by Zarak, Week 2
distance = float(input("Distance (km): "))
km_per_litre = float(input("Km per litre: "))
price = float(input("Price of 1 litre (Rs): "))
litres = distance / km_per_litre
cost = litres * price
print(f"Petrol needed: {litres} litres")
print(f"Cost: Rs {round(cost, 2)}")
```
Test: 120 ÷ 40 = **3.0** litres; 3.0 × 260 = **Rs 780.0**.

**19.**
```python
# ex19.py: swap two values correctly
# Written by Zarak, Week 2
a = input("a: ")
b = input("b: ")
print(f"Before: a = {a}, b = {b}")
temp = a
a = b
b = temp
print(f"After: a = {a}, b = {b}")
```
(Python also has a shortcut, `a, b = b, a`, which you'll understand properly in Week 12. Learn the `temp` way first: it works in every language.)

**20.**
```python
# ex20.py: average of 3 marks
# Written by Zarak, Week 2
mark1 = float(input("Mark 1: "))
mark2 = float(input("Mark 2: "))
mark3 = float(input("Mark 3: "))
average = (mark1 + mark2 + mark3) / 3
print(f"Average: {round(average, 1)}")
```
Test: (78 + 85 + 92.5) ÷ 3 = 255.5 ÷ 3 = 85.1666... → **85.2**.

### Section D: Find and fix

| # | What happens | What's wrong | Fix |
|---|---|---|---|
| 21 | `TypeError: can only concatenate str (not "int") to str` | `age` is a string, so `age + 1` fails | `age = int(input("Age: "))` |
| 22 | `ValueError: invalid literal for int() with base 10: '99.50'` | `int()` can't convert text with a decimal point | `price = float(input("Price: "))` |
| 23 | No error, but prints `Total: Rs {total}` | The `f` is missing | `print(f"Total: Rs {total}")` |

### Section E: Challenges

**24.**
```python
# ex24.py: Baba's milk business
# Written by Zarak, Week 2
goats = int(input("Number of goats: "))
litres_per_goat = float(input("Litres per goat per day: "))
price = int(input("Price of 1 litre (Rs): "))

litres_per_day = goats * litres_per_goat
money_per_day = litres_per_day * price
money_per_week = money_per_day * 7
money_per_month = money_per_day * 30

print("-" * 30)
print(f"Milk per day: {litres_per_day} litres")
print(f"Money per day: Rs {money_per_day}")
print(f"Money per week: Rs {money_per_week}")
print(f"Money per month: Rs {money_per_month}")
print("-" * 30)
```
Test: 18.0 litres; Rs 3240.0; Rs 22680.0; Rs 97200.0.

**25.**
```python
# ex25.py: sharing the bill
# Written by Zarak, Week 2
bill = int(input("Food bill (Rs): "))
rickshaw = int(input("Rickshaw fare (Rs): "))
people = int(input("Number of people: "))
total = bill + rickshaw
each = total / people
print(f"Total: Rs {total}")
print(f"Each person pays: Rs {round(each, 2)}")
```
Test: total **1400**, each **350.0**. With 3 people: 1400 ÷ 3 = 466.666..., rounded to **466.67**. But 466.67 × 3 = **1400.01**: one paisa too much! Rounding always loses (or adds) a tiny bit. With real money, people solve this by letting one person pay a little less (466.66). Banks and shops have to think about this carefully.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(b)** 2. **(c)** 3. **(b)** 4. **(c)** 5. **(b)** 6. **(c)** 7. **(c)** 8. **(b)**

### Part B

**9.** (2 marks: table 1, output 1)

| After line | `a` | `b` |
|---|---|---|
| 1 | 6 | |
| 2 | 6 | 10 |
| 3 | 12 | 10 |
| 4 | 12 | -2 |

Output: `12 -2`

**10.** (2 marks) It prints `73` (1 mark). Fix (1 mark):
```python
a = int(input("First: "))
b = int(input("Second: "))
print(a + b)
```

**11.** (3 marks) It prints `Total: 505050` (1). Because `price` is the **string** `"50"`, and a string times 3 **repeats** it (1). Fix: `price = int(input("Price: "))`, then it prints `Total: 150` (1).

**12.** (3 marks, 1 each) (a) `5.0`, float (b) `20`, int (c) `1010`, str

### Part C (6 marks)

```python
# wool.py: Baba's yearly wool sale
# Written by Zarak, Week 2
sheep = int(input("Number of sheep: "))
kg_per_sheep = float(input("Kg of wool per sheep: "))
price_per_kg = int(input("Price of 1 kg (Rs): "))

total_kg = sheep * kg_per_sheep
total_money = total_kg * price_per_kg

print(f"Total wool: {total_kg} kg")
print(f"Total money: Rs {round(total_money, 2)}")
```

| Mark | For |
|---|---|
| 1 | Two comment lines |
| 2 | Three inputs with the right conversions: `int`, `float`, `int` (1 mark lost for each wrong or missing conversion) |
| 1 | Both calculations correct (70.0 and 21000.0 for the test) |
| 1 | Output with f-strings |
| 1 | `round(..., 2)` used for the money; the program runs without errors |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
