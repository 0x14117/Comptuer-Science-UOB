# Programming Week 11: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Searches and sorts can be written in many correct ways. If yours gives the right answer for every test, including an empty list, a list of one item, and a list that's already sorted, it's correct.

---

## Revision questions

### Day 1: Searching

1. Linear search checks the items **one by one**, from the start, until it finds the target or reaches the end. The list does **not** need to be sorted.
2. **500** checks. It happens when the target is the **last** item, or **not in the list at all** (it must check everything to be sure).
3. Binary search throws away half the list after looking at the middle: "the middle is too small, so the target must be on the right". That's only true if the list is in order. In an unsorted list, the target could be on either side.
4. `(0 + 14) // 2` = **7**.
5. Three steps:

   | Step | low | high | mid | `items[mid]` | Decision |
   |---|---|---|---|---|---|
   | 1 | 0 | 6 | 3 | 14 | too small → `low = 4` |
   | 2 | 4 | 6 | 5 | 27 | too big → `high = 4` |
   | 3 | 4 | 4 | 4 | 20 | **found**: return 4 |

6. About **10** for 1,000 items; **11** for 2,000 (double the list, one more step).
7. `"cat" < "dog"` is **True** (c before d). `"Dog" < "cat"` is **True** (capital D is 68, small c is 99: every capital comes before every small letter). `"cat" < "Cat"` is **False** (small c, 99, is **after** capital C, 67).

### Day 1: Homework

**1. guess-me.py**
```python
# guess-me.py: the computer guesses your number by binary search
# Written by Zarak, Week 11

print("Think of a number from 1 to 100. I will guess it!")
low = 1
high = 100
guesses = 0
while low <= high:
    guess = (low + high) // 2
    guesses += 1
    answer = input(f"Is it {guess}? (h = too high, l = too low, c = correct) ").strip().lower()
    if answer == "c":
        print(f"I got it in {guesses} guesses!")
        break
    elif answer == "h":
        high = guess - 1
    elif answer == "l":
        low = guess + 1
    else:
        print("Please type h, l or c.")
        guesses -= 1
if low > high:
    print("Hmm... I think you made a mistake somewhere!")
```
For 73, it guesses 50, 75, 62, 68, 71, 73: **6 guesses**. It never needs more than 7. The last `if` catches a person who answers wrongly: if `low` passes `high`, no number fits all their answers.

**2. count-checks.py**
```python
# count-checks.py: linear vs binary search steps on 1,000 even numbers
# Written by Zarak, Week 11

def linear_steps(items, target):
    steps = 0
    for x in items:
        steps += 1
        if x == target:
            return steps
    return steps


def binary_steps(items, target):
    low = 0
    high = len(items) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if items[mid] == target:
            return steps
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return steps


evens = list(range(2, 2001, 2))
for target in [2, 1000, 2000, 1001]:
    print(f"{target:5}: linear {linear_steps(evens, target):5}   binary {binary_steps(evens, target):3}")
```
Output:
```
    2: linear     1   binary   9
 1000: linear   500   binary   1
 2000: linear  1000   binary  10
 1001: linear  1000   binary   9
```
Notice: for 2, linear search is luckier (1 step). For 1000, binary search finds it on the **first** step, because 1000 happens to sit exactly in the middle. For a missing number (1001), linear search must check all 1,000; binary search needs only 9. Lucky cases happen to both. The **worst** case is what matters: 1,000 against 10.

### Day 2: Sorting

1. A swap needs somewhere to keep one value while the other is moved, like a third cup. Without `temp`, `a[i] = a[j]` **overwrites** `a[i]` before it's saved, so it's lost, and both places end up with the same value.
2. Find the smallest item in the list and swap it into the first place. Then find the smallest of the rest and swap it into the second place, and so on, until the list is in order.
3. Walk along the list comparing neighbours, and swap any pair that's in the wrong order; after each pass, the biggest of the rest has bubbled to the end. The `swapped` flag remembers whether a pass made any swaps; if it made none, the list is sorted, so we `break` early.
4. Selection sort on `[8, 3, 6, 1]`: pass 1 → `[1, 3, 6, 8]`; pass 2 → `[1, 3, 6, 8]`; pass 3 → `[1, 3, 6, 8]`. (Sorted after pass 1, but selection sort can't tell, so it does all 3 passes.)
5. Bubble sort on `[8, 3, 6, 1]`: pass 1 → `[3, 6, 1, 8]`; pass 2 → `[3, 1, 6, 8]`; pass 3 → `[1, 3, 6, 8]`.
6. Work grows like `n × n`. 2,000 items (twice as many) → about **4 seconds**. 10,000 items (ten times as many) → about **100 seconds**.
7. To understand **what sorting is**, and how to think about the work an algorithm does (comparisons, passes, swaps). These ideas are the base for every faster algorithm. It's like learning long division before using a calculator: you need to know what the machine is doing.

### Day 2: Homework

**1. sort-names.py**
```python
# sort-names.py: type names, get them back in order
# Written by Zarak, Week 11

def selection_sort(items):
    n = len(items)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            if items[j] < items[smallest]:
                smallest = j
        temp = items[i]
        items[i] = items[smallest]
        items[smallest] = temp


names = []
name = input("Name (or done): ").strip()
while name.lower() != "done":
    names.append(name.lower())
    name = input("Name (or done): ").strip()

selection_sort(names)
for i in range(len(names)):
    print(f"{i + 1}. {names[i]}")
```
`Zarak`, `baba`, `Asman`, `Laila` → `1. asman`, `2. baba`, `3. laila`, `4. zarak`.

**2. biggest-first.py:** the same as `bubble_sort`, with one character changed:
```python
            if items[j] < items[j + 1]:
```
`[29, 10, 14, 37, 13]` → `[37, 29, 14, 13, 10]`.

**3. Counting swaps:** add `swaps = 0` at the start, `swaps += 1` next to `swapped = True`, and `return swaps` at the end. `[1, 2, 3, 4, 5]` → **0** swaps (one pass, then the flag stops it). `[5, 4, 3, 2, 1]` → **10** swaps (every pair is in the wrong order: the worst case).

---

## Lab 11: expected answers

**Part 1, by hand:**
- By price: Cable 250, Screen Guard 300, Phone Cover 450, Mouse 600, Charger 900, USB Stick 1,100, Headphones 1,200, Keyboard 1,500, Earbuds 1,800, Power Bank 2,800. Starting from the order in the table, that's **7** real swaps. (In 2 of the 9 passes, the cheapest was already in place.)
- By name: Cable, Charger, Earbuds, Headphones, Keyboard, Mouse, Phone Cover, Power Bank, Screen Guard, USB Stick. **5** real swaps from the table order.

(If you started from a different order, your number of swaps will be different. The final order must be the same.)

**Part 4, tests:** all as in the table in the lab. The important ones: `phone` → `Sorry, we don't sell that.` (binary search looks for the **whole** name), and choice 1 after choice 2 is still in name order (the copies protected the main lists).

**What if we sort the main lists by price?** Searching for `Mouse` then says `Sorry, we don't sell that.` Binary search is looking in a list that's no longer sorted by name, so it throws away the half that really contains Mouse. A wrong answer, with no error.

**Part 5:** 10 products: 10 and **4**. 200 products: 200 and **8**. 100,000 products: 100,000 and **17**.

**Extension 1 (bubble sort, both lists):**
```python
def bubble_by_price(names, prices):
    n = len(prices)
    for p in range(n - 1):
        swapped = False
        for j in range(n - 1 - p):
            if prices[j] > prices[j + 1]:
                swap(prices, j, j + 1)
                swap(names, j, j + 1)
                swapped = True
        if not swapped:
            break
```
Same result as `sort_by_price`.

**Extension 2 (dearest first):** sort copies by price, then print them backwards:
```python
    elif choice == "6":
        n2 = names[:]
        p2 = prices[:]
        sort_by_price(n2, p2)
        print_table(n2[::-1], p2[::-1])
```
(Or write a sort with `>` instead of `<`.) Remember to change the menu text, and the `Please choose 1 to 5` message, to include 6.

**Extension 3 (add a product):**
```python
    elif choice == "7":
        new_name = input("New product: ").strip()
        new_price = int(input("Price: "))
        names.append(new_name)
        prices.append(new_price)
        sort_by_name(names, prices)
        print(f"  Added {new_name}, Rs {new_price:,}.")
```
Without the `sort_by_name` line, the new product sits at the end, out of order, and `find_by_name` may not find it, or may stop finding others.

**Extension 4 (count the work):** add `count = 0`, `count += 1` inside the inner loop, and `return count`. For 10 products: **45**, because the passes compare 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45 pairs, which is 10 × 9 ÷ 2.

### Lab marking (out of 10)

Use the rubric in the lab. The two most common lost marks: swapping only **one** list (names and prices come apart), and sorting the main lists by price in choice 2 (search breaks).

---

## Day 4: Practice answers

### Section A: Predict

1. `1 -1` (the **first** 9 is at index 1; 5 isn't there).
2. `[5, 2, 8] [2, 5, 8]` (`sorted` makes a new list; `nums` is unchanged).
3. `False False True`. `"apple" < "Banana"`: small a (97) is after capital B (66). `"cat" < "car"`: `t` comes after `r`. `"Zebra" < "zebra"`: capital Z (90) is before small z (122).
4.
   ```
   Looking at 8
   Looking at 12
   Found at 5
   ```
5. `None [1, 2, 3]`. `sort()` changes the list and returns `None`.
6. Selection: `[1, 5, 4, 2]`, `[1, 2, 4, 5]`, `[1, 2, 4, 5]` (3 passes). Bubble: `[1, 4, 2, 5]`, `[1, 2, 4, 5]`, `[1, 2, 4, 5]` (3 passes; the third makes no swaps). For a list of 4, both do at most 3 passes.

### Section B: Searching

**7.**
```python
def find_all(items, target):
    places = []
    for i in range(len(items)):
        if items[i] == target:
            places.append(i)
    return places
```

**8.**
```python
def last_index(items, target):
    for i in range(len(items) - 1, -1, -1):
        if items[i] == target:
            return i
    return -1
```
`range(len(items) - 1, -1, -1)` counts down: for 5 items, 4, 3, 2, 1, 0. (The stop is −1 because the stop is never reached.)

**9.**
```python
def index_of_smallest(items):
    smallest = 0
    for i in range(1, len(items)):
        if items[i] < items[smallest]:
            smallest = i
    return smallest
```

**10.**
```python
words = sorted(["sitara", "kitab", "pani", "ghar", "darya", "asman", "zameen", "baba"])
print(words)
word = input("Which word? ").strip().lower()
place = binary_search(words, word)
if place == -1:
    print("Not in my list")
else:
    print("Found at position", place)
```
The sorted list is `['asman', 'baba', 'darya', 'ghar', 'kitab', 'pani', 'sitara', 'zameen']`. `Pani` → `Found at position 5`.

**11.**
```python
def is_sorted(items):
    for i in range(len(items) - 1):
        if items[i] > items[i + 1]:
            return False
    return True
```
For `[]` and `[7]`, the loop runs zero times, so the function returns `True`. (An empty list, or a list of one, is always in order.)

### Section C: Sorting

**12.** Selection sort on `[6, 2, 9, 4, 1]`:

| Pass | List after |
|---|---|
| 1 | `[1, 2, 9, 4, 6]` |
| 2 | `[1, 2, 9, 4, 6]` (**nothing changes**: 2 was already in place) |
| 3 | `[1, 2, 4, 9, 6]` |
| 4 | `[1, 2, 4, 6, 9]` |

Bubble sort: `[2, 6, 4, 1, 9]`, `[2, 4, 1, 6, 9]`, `[2, 1, 4, 6, 9]`, `[1, 2, 4, 6, 9]`. (The 1 moves only **one** place left each pass. Small items at the end make bubble sort slow.)

**13.**
```python
def selection_count(items):
    count = 0
    n = len(items)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            count += 1
            if items[j] < items[smallest]:
                smallest = j
        temp = items[i]
        items[i] = items[smallest]
        items[smallest] = temp
    return count
```
5 → 10, 10 → 45, 20 → 190, 100 → 4,950. Yes, exactly `n × (n − 1) ÷ 2`, every time, whatever the numbers are. (Selection sort always does the same comparisons.)

**14.**
```python
words = []
for k in range(5):
    words.append(input("Word: ").strip().lower())
bubble_sort(words)
print(", ".join(words))
```
`Pani`, `ghar`, `Kitab`, `asman`, `baba` → `asman, baba, ghar, kitab, pani`.

**15.**
```python
def median(nums):
    s = sorted(nums)
    n = len(s)
    if n % 2 == 1:
        return s[n // 2]
    return (s[n // 2 - 1] + s[n // 2]) / 2
```
`[7, 1, 3]` → 3; `[4, 1, 3, 2]` → 2.5; `[10]` → 10. The original list stays `[7, 1, 3]` because `sorted` made a copy.

**16.**
```python
def sort_by_length(words):
    n = len(words)
    for p in range(n - 1):
        swapped = False
        for j in range(n - 1 - p):
            if len(words[j]) > len(words[j + 1]):
                temp = words[j]
                words[j] = words[j + 1]
                words[j + 1] = temp
                swapped = True
        if not swapped:
            break
```
Why do `pani`, `ghar`, `baba` stay in the same order? Bubble sort only swaps when the left word is **strictly** longer (`>`). Two words of the same length are never swapped, so they keep their starting order. A sort that keeps equal items in their old order is called **stable**. (It matters: sort a class list by name, then by marks with a stable sort, and students with the same mark stay in name order.)

**17.**
```python
def insert_sorted(items, x):
    i = 0
    while i < len(items) and items[i] < x:
        i += 1
    items.insert(i, x)
```
The order of the `and` matters: `i < len(items)` is checked **first**, so `items[i]` is never looked at when `i` has gone off the end. (`and` stops early, just like `or` in Week 10.)

### Section D: Search and sort together

**18.**
```python
marks = []
mark = int(input("Mark (-1 to stop): "))
while mark != -1:
    marks.append(mark)
    mark = int(input("Mark (-1 to stop): "))

marks.sort()
top = marks[-3:][::-1]
print("Top marks:", top)
```
`45, 38, 49, 41` → `Top marks: [49, 45, 41]`. With only one mark, `30` → `Top marks: [30]` (a slice never gives an `IndexError`).

**19.**
```python
def unique_sorted(items):
    result = []
    for x in items:
        if len(result) == 0 or x != result[-1]:
            result.append(x)
    return result
```
`len(result) == 0` must come **first**: if `result` is empty, `or` stops early, and `result[-1]` (which would be an `IndexError`) is never tried.

**20.**
```python
names = ["Zarak", "Imran", "Asad", "Bilal", "Hina"]
marks = [47, 41, 35, 44, 49]

n = len(marks)
for i in range(n - 1):
    biggest = i
    for j in range(i + 1, n):
        if marks[j] > marks[biggest]:
            biggest = j
    temp = marks[i]
    marks[i] = marks[biggest]
    marks[biggest] = temp
    temp = names[i]
    names[i] = names[biggest]
    names[biggest] = temp

for i in range(n):
    print(f"{i + 1}. {names[i]:6} {marks[i]}")
```
```
1. Hina   49
2. Zarak  47
3. Bilal  44
4. Imran  41
5. Asad   35
```

**21.**
```python
def computer_guesses(secret):
    low = 1
    high = 1000
    guesses = 0
    while True:
        guess = (low + high) // 2
        guesses += 1
        print("Is it", guess, "?")
        if guess == secret:
            print("Got it in", guesses, "guesses!")
            return guesses
        elif guess < secret:
            low = guess + 1
        else:
            high = guess - 1


most = 0
for secret in range(1, 1001):
    g = computer_guesses(secret)
    if g > most:
        most = g
print("The most guesses ever needed:", most)
```
For 737: 500, 750, 625, 687, 718, 734, 742, 738, 736, 737: **10 guesses**. The most ever needed, over all 1,000 secrets: **10**. Exactly what Day 1's table promised.

### Section E: Debug it

**22.** The loop should be `while low <= high:`. Trace for 30: step 1, `low = 0`, `high = 2`, `mid = 1`, 20 is too small, so `low = 2`. Now `low` and `high` are both 2: **one** item is left (the 30), but `low < high` is `False`, so the loop stops without checking it. With `<=`, the loop runs once more and finds it. (For `[10]`, `low` and `high` start equal at 0, so the loop never runs at all.)

**23.** After `items[i] = items[smallest]`, the old value of `items[i]` (the 3) is gone. The next line then copies the **new** `items[i]` (the 1) back into `items[smallest]`. So the 1 is now in both places and the 3 has disappeared. Fix: use the third cup.
```python
        temp = items[i]
        items[i] = items[smallest]
        items[smallest] = temp
```

### Section F: Challenges

**24.**
```python
def insertion_sort(items):
    for i in range(1, len(items)):
        card = items[i]
        j = i - 1
        while j >= 0 and items[j] > card:
            items[j + 1] = items[j]
            j -= 1
        items[j + 1] = card
```
`[29, 10, 14, 37, 13]` → `[10, 13, 14, 29, 37]`; `[]` → `[]`; `[1]` → `[1]`; `[5, 4, 3, 2, 1]` → `[1, 2, 3, 4, 5]`. Like bubble sort, insertion sort is very fast on a list that's **already nearly sorted**: each card only slides a little way. Real sorting programs (including Python's) use insertion sort for small pieces of a list.

**25.**
```python
def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result = result + a[i:] + b[j:]
    return result
```
`merge([1, 4, 9], [2, 3, 10, 12])` → `[1, 2, 3, 4, 9, 10, 12]`; `merge([], [5, 6])` → `[5, 6]`. After the loop, one list is used up, so one of `a[i:]` and `b[j:]` is empty and the other holds the leftovers, already in order. **Merge sort** keeps cutting a list in half until each piece has one item, then merges the pieces back together like this. For a million items, it needs about 20 million comparisons instead of half a **million million**.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. (c) 2. (d) 3. (a) 4. (b) 5. (a) 6. (b) 7. (a) 8. (c)

### Part B

**9.** (2 marks: 1 for a correct table, 1 for "returns 7, after 3 steps")

| Step | low | high | mid | `items[mid]` | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 8 | 4 | 15 | too small → `low = 5` |
| 2 | 5 | 8 | 6 | 21 | too small → `low = 7` |
| 3 | 7 | 8 | 7 | 24 | **found** |

It returns **7**, after **3** steps.

**10.** (2 marks: 1 for pass 1 correct, 1 for passes 2 and 3)
Pass 1: `[2, 5, 1, 7]`. Pass 2: `[2, 1, 5, 7]`. Pass 3: `[1, 2, 5, 7]`.

**11.** (3 marks: 1 for the output, 1 for the problem, 1 for the fix)
Output: `[250, 600, 900] [250, 600, 900] Charger`
The problem: `prices` has been sorted, but `names` hasn't. Now `prices[0]` is 250 but `names[0]` is still `Charger`, so the program would say a charger costs Rs 250. The two parallel lists have **come apart**.
To avoid it: never sort one parallel list on its own. Write a sort that **compares prices but swaps both lists** (like `sort_by_price` in the lab), or keep each name and price together in one item (next week!).

**12.** (3 marks: 1 for starting from index 0 and looping over the rest, 1 for comparing with the biggest so far and remembering the **index**, 1 for returning the index)
```python
def index_of_biggest(items):
    """Return the index of the biggest item (the first one, if there's a tie)."""
    biggest = 0
    for i in range(1, len(items)):
        if items[i] > items[biggest]:
            biggest = i
    return biggest
```
`index_of_biggest([12, 45, 7, 45, 30])` → **1** (with `>`, the second 45 doesn't replace the first).

### Part C (6 marks)

```python
# sheep-weights.py: Baba's sheep, heaviest first, and a weight finder
# Written by Zarak, Week 11

def sort_by_weight(names, weights):
    """Sort both lists, heaviest first, keeping each name with its weight."""
    n = len(weights)
    for i in range(n - 1):
        biggest = i
        for j in range(i + 1, n):
            if weights[j] > weights[biggest]:
                biggest = j
        temp = weights[i]
        weights[i] = weights[biggest]
        weights[biggest] = temp
        temp = names[i]
        names[i] = names[biggest]
        names[biggest] = temp


def find_sheep(names, weights, name):
    """Return the weight of the sheep called name (any capitals), or -1."""
    # Linear search: the names are not in alphabetical order
    # (they're sorted by weight), so binary search would not work.
    for i in range(len(names)):
        if names[i].lower() == name.lower():
            return weights[i]
    return -1


# ----- Main program -----
names = ["Torn Ear", "Spotty", "Old Grey", "Little One", "Brownie", "Gul"]
weights = [52, 47, 61, 23, 44, 39]

sort_by_weight(names, weights)
for i in range(len(names)):
    print(f"{i + 1}. {names[i]:10} {weights[i]} kg")

name = input("Which sheep? ").strip()
while name.lower() != "done":
    w = find_sheep(names, weights, name)
    if w == -1:
        print("No sheep called", name)
    else:
        print(name.title(), "weighs", w, "kg")
    name = input("Which sheep? ").strip()
print("Goodbye!")
```

**Marking (6):**

| Mark | For |
|---|---|
| 1 | Two comment lines at the top; the program runs |
| 1 | `sort_by_weight` sorts heaviest first, with its own sort (not `sort()`) |
| 1 | Every swap is done in **both** lists, so each name keeps its weight |
| 1 | `find_sheep` returns the weight or −1, ignoring capitals |
| 1 | A comment saying linear search, because the names aren't in alphabetical order |
| 1 | The `done` loop works, and the output matches the test (lined up with `:10`) |

(Using `name.title()` or the stored name, `names[i]`, in the answer are both fine.)
