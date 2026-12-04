# Programming Week 11, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-11` folder, notebook, 6 small pieces of paper (or 6 stones), [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Searching and sorting, all day. Some exercises are on **paper**: you sort by hand, pass by pass, and write the list after each pass. Don't skip them. If you can sort by hand, the code will make sense. If you can't, no amount of typing will help.

For every search, ask: "Is this list **sorted**?" For every sort, ask: "Does this change the list, or make a new one?"

## Yesterday, today, tomorrow

- **Yesterday (Lab 11):** Uncle's ten products, sorted by name and by price, with two lists kept in step; Faheem's budget search.
- **Today:** 25 exercises on searching and sorting.
- **Tomorrow:** the Week 11 quiz.

## Our story: Bibi's tray (Programming, Chapter 54)

On Thursday evening, Bibi was cleaning lentils.

She poured a big heap of daal onto a round steel tray, spread it flat with the side of her hand, and began. Her fingers moved across the tray in lines, left to right, then the next line, then the next. Every few seconds she picked out something small and dark (a tiny stone, a bit of husk) and dropped it in a cup.

Zarak sat down next to her. "Bibi, why don't you just look at the middle?"

Bibi didn't stop. "The middle of what?"

"Of the tray. Like a dictionary. Look in the middle, and then you only need to check half."

Laila, at the other end of the room, snorted. "That's silly. The stones aren't in **order**. A stone could be anywhere."

Zarak opened his mouth, then closed it. She was right, of course. The lentils weren't sorted. There was no "too big, go left". A stone in one corner told you nothing about the other corner. The only way to be sure the daal was clean was to check **every** part of the tray. Linear search, with fingers.

"Forty years I've cleaned daal," said Bibi. "There is no quick way. You look at all of it, or you find a stone with your teeth at dinner."

Everyone laughed. But Zarak thought about it for a while. Not everything can be sorted first. Some jobs have no clever shortcut. They just need someone patient enough to look at every single grain.

> **Big question for you:** Some work has no shortcut: cleaning lentils, checking every answer in an exam, reading every line of a contract, caring for someone who is sick. Is that kind of patient work less valuable than clever, fast work? Who in your life does patient, "check every grain" work that nobody notices?

---

## How to work today

1. Folder: `Programming\Week-11\practice`. One file per exercise.
2. Copy `linear_search`, `binary_search`, `selection_sort` and `bubble_sort` from Days 1 and 2 into any file that needs them (or `import` them from `search.py` and `sorts.py`, if they are in the same folder).
3. For sorting by hand: write the list after **every** pass, in a table.
4. Test every function with: a normal list, an empty list `[]`, a list of one item, and a list that's already sorted.
5. If stuck: [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `mid = (low + high) // 2` and `if items[j] > items[j + 1]:`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running. For each one, `linear_search` and `binary_search` are the ones from Day 1.

**1.** 🟢
```python
print(linear_search([4, 9, 2, 9], 9), linear_search([4, 9, 2, 9], 5))
```

**2.** 🟢
```python
nums = [5, 2, 8]
s = sorted(nums)
print(nums, s)
```

**3.** 🟡
```python
print("apple" < "Banana", "cat" < "car", "Zebra" < "zebra")
```

**4.** 🟡
```python
items = [2, 4, 6, 8, 10, 12, 14]
low = 0
high = len(items) - 1
while low <= high:
    mid = (low + high) // 2
    print("Looking at", items[mid])
    if items[mid] == 12:
        print("Found at", mid)
        break
    elif items[mid] < 12:
        low = mid + 1
    else:
        high = mid - 1
```

**5.** 🟡
```python
nums = [3, 1, 2]
result = nums.sort()
print(result, nums)
```

**6.** 🟡 On paper. Sort `[5, 1, 4, 2]` by hand with **selection sort**, and write the list after each pass. Then do the same with **bubble sort**. How many passes does each one do?

---

## Section B: Searching 🟢🟡 (Exercises 7–11)

**7.** 🟢 Write `find_all(items, target)`, which returns a **list** of **every** index where `target` appears. Test: `find_all([3, 7, 3, 9, 3], 3)` → `[0, 2, 4]`; `find_all([3, 7], 5)` → `[]`.

**8.** 🟢 Write `last_index(items, target)`, which searches from the **end** and returns the index of the **last** match, or −1. Test: `last_index([3, 7, 3, 9, 3], 3)` → 4; `last_index([3, 7, 3, 9, 3], 7)` → 1; `last_index([1], 5)` → −1.

**9.** 🟡 Write `index_of_smallest(items)`, which returns the **index** (not the value) of the smallest item. Test: `[29, 10, 14, 37, 13]` → 1. (This is the inner loop of selection sort, on its own.)

**10.** 🟡 **Word finder.** Make a list of 8 Urdu or Pashto words in small letters (for example `sitara`, `kitab`, `pani`, `ghar`, `darya`, `asman`, `zameen`, `baba`). Sort it with `sorted`, and print it. Then ask the user for a word, make it small letters, and use `binary_search` to print `Found at position 5` or `Not in my list`.

**11.** 🟡 Write `is_sorted(items)`, which returns `True` if every item is less than or equal to the next one. Test: `[1, 2, 2, 5]` → True; `[3, 1, 2]` → False; `[]` → True; `[7]` → True. (Before every binary search, you could check this first!)

---

## Section C: Sorting 🟡🟠 (Exercises 12–17)

**12.** 🟢 On paper. Sort `[6, 2, 9, 4, 1]` by hand with selection sort, then with bubble sort, writing the list after each pass. In which pass of selection sort does **nothing** change? Then check yourself by adding `print(items)` at the end of each pass in your `sorts.py`.

**13.** 🟡 **Count the work.** Change `selection_sort` so that it **returns** the number of comparisons it made (add 1 to a counter each time the inner `if` is checked). Test with random lists of 5, 10, 20 and 100 items. Do your answers match the formula `n × (n − 1) ÷ 2`?

**14.** 🟡 Ask for 5 words, one by one. Make each one small letters and add it to a list. Sort the list with **your** `bubble_sort`, then print it on one line with `", ".join(...)`.

**15.** 🟡 The **median** is the middle number when a list is sorted. Write `median(nums)`, which sorts a **copy** (`sorted`), and returns the middle number. If there's an even number of items, return the **average** of the two middle numbers. Test: `[7, 1, 3]` → 3; `[4, 1, 3, 2]` → 2.5; `[10]` → 10. Check that the original list hasn't changed.

**16.** 🟠 **Sort by length.** Write `sort_by_length(words)`, a bubble sort that compares the **lengths** of the words instead of the words. Test: `["sitara", "pani", "ghar", "asman", "baba"]` → `['pani', 'ghar', 'baba', 'asman', 'sitara']`. Notice that the three 4-letter words stay in the **same order** they started in. Why?

**17.** 🟠 **Insert in order.** Write `insert_sorted(items, x)`, which puts `x` into an already sorted list **in the right place**, so that the list stays sorted. Don't call `sort`: walk along until you find the first item that is **not smaller** than `x`, then use `items.insert(i, x)`. Test: `[10, 20, 30, 40]` with 25 → `[10, 20, 25, 30, 40]`; `[10, 20]` with 5 → `[5, 10, 20]`; with 99 → `[10, 20, 99]`; `[]` with 7 → `[7]`.

---

## Section D: Search and sort together 🟡🟠 (Exercises 18–21)

**18.** 🟡 **Top three.** Ask for marks until the user types −1. Sort them, then print the three **highest**, biggest first. (If fewer than 3 marks were typed, print all of them.)

**19.** 🟡 Write `unique_sorted(items)`, which takes a **sorted** list and returns a new list with no repeats. Test: `[1, 1, 2, 3, 3, 3, 5]` → `[1, 2, 3, 5]`. (Hint: in a sorted list, repeats are always **next to each other**.)

**20.** 🟠 **Class ranking.** Two parallel lists:
```python
names = ["Zarak", "Imran", "Asad", "Bilal", "Hina"]
marks = [47, 41, 35, 44, 49]
```
Sort them by mark, **highest first**, keeping each name with its mark (like the lab: compare `marks`, swap **both** lists). Print a ranking: `1. Hina   49`, `2. Zarak  47`...

**21.** 🟠 **The computer guesses.** Write `computer_guesses(secret)`: the computer guesses a number from 1 to 1000 by binary search, printing `Is it 500 ?` each time, until it hits `secret`. Return the number of guesses. Test with `737` (10 guesses). Then use a `for` loop to try **every** secret from 1 to 1000 and find the **most** guesses it ever needs. Is it what Day 1's table promised?

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

**22.** This binary search finds `20` in `[10, 20, 30]`, but says −1 for `10` and for `30`, and even says −1 for `binary_search([10], 10)`. One character is wrong. Trace the search for `30` in a table and find it.
```python
def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low < high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

**23.** This selection sort turns `[3, 1, 2]` into `[1, 1, 2]`. The 3 has **disappeared**! Explain, and fix it.
```python
def selection_sort(items):
    n = len(items)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            if items[j] < items[smallest]:
                smallest = j
        items[i] = items[smallest]
        items[smallest] = items[i]
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Insertion sort.** This is how most people sort playing cards in their hand: pick up the cards one at a time, and slide each new card **left** past every bigger card, until it's in its place. Write `insertion_sort(items)`. For each `i` from 1 to the end: save `card = items[i]`; move every bigger item on its left **one step right**; then put `card` in the gap. Test: `[29, 10, 14, 37, 13]`, `[]`, `[1]`, `[5, 4, 3, 2, 1]`. Do it with 5 pieces of paper first!

**25.** 🔴 **Merge.** Write `merge(a, b)`, which takes **two sorted lists** and returns **one** sorted list with everything from both, **without** calling `sort`. Keep a finger on the front of each list (`i` and `j`); each time, take the smaller of `a[i]` and `b[j]`. When one list runs out, add the rest of the other. Test: `merge([1, 4, 9], [2, 3, 10, 12])` → `[1, 2, 3, 4, 9, 10, 12]`; `merge([], [5, 6])` → `[5, 6]`. (This is the heart of **merge sort**, the clever idea behind Python's own `sort`. You'll meet the whole thing in Data Structures and Algorithms.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add your best tools to `toolbox.py`: `binary_search`, `is_sorted`, `median`...
4. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first; sorted `[5, 1, 4, 2]` by hand both ways.
- [ ] Section B: `find_all`, `last_index`, `index_of_smallest`, word finder, `is_sorted`.
- [ ] Section C: sorted by hand; counted comparisons; median; sort by length; insert in order.
- [ ] Section D: top three; no repeats; class ranking; the computer guessed every number.
- [ ] Section E: both bugs traced and fixed.
- [ ] Section F: at least one challenge, by hand with paper first.
- [ ] Best tools in `toolbox.py`; checked, scored, backed up.

## Skill tip

**Test with tiny lists.** For every search or sort, the four tests that catch almost every bug are: an **empty** list, a list of **one** item, a list that's **already sorted**, and a list that's **backwards**. They take one minute to write. Exercise 22's bug passes the "normal" test and fails all the tiny ones.

## Study tip

**Explain an algorithm to someone with things from the kitchen.** Tonight, take 6 cups, spoons or onions of different sizes, and show someone at home how bubble sort works: compare neighbours, swap if wrong, repeat. Then selection sort: find the smallest, put it first. If you can explain it with onions, you understand it. If you get stuck halfway, you've found exactly what to revise.

---

## Connections: how today links to everything else

- **This week:** linear and binary search, selection and bubble sort, step counting, parallel lists in step.
- **Week 5:** "smallest so far" and flags are inside every sort (Exercise 9, the `swapped` flag).
- **Week 9:** `insert`, `append` and parallel lists (Exercises 17 and 20).
- **Week 10:** strings compare like a dictionary; `.lower()` before sorting words.
- **ICT Week 10:** sorting a spreadsheet keeps each row together, like Exercise 20.
- **Data Structures and Algorithms (later):** insertion sort, merge sort, and many more. Exercises 24 and 25 are your first steps.

## End of Programming, Chapter 54

Later, when the daal was clean and bubbling on the stove, Laila came to Zarak with a question.

"If the stones were in order, could Bibi find them faster?"

Zarak thought. "If someone sorted the lentils first, so all the stones were together at one end... yes. But sorting them would take **longer** than just looking at each one."

"So sorting isn't always worth it?"

"Not if you only search once." He was thinking out loud now. "Uncle's price list is worth sorting, because Faheem searches it fifty times a day. Sort once, search fast forever. But Bibi only cleans each heap of daal **once**. Sorting it first would be silly."

Laila nodded seriously. Then she said, "So the clever way isn't always the clever way."

Zarak laughed, and wrote it down in his notebook, exactly as she'd said it. Then, underneath, in his own words: *The best method depends on the job. Ask how many times you'll do it.*

---

## A word for you

Twenty-five exercises: searching one by one and by halves, sorting by hand and by code, counting the work, keeping two lists in step, and even two new algorithms (insertion sort and merge) that you built yourself. These are some of the most studied ideas in all of computer science, and you've now written them with your own hands. And remember Bibi's tray: knowing **when** a shortcut works, and when only patience will do, is part of being a good programmer too.
