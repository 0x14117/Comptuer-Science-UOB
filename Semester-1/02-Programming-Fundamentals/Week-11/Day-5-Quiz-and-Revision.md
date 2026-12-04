# Programming Week 11, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Eleven weeks. This week: **searching and sorting**. Linear search and binary search, selection sort and bubble sort, counting the steps, and two lists kept in step through every swap. Uncle's new shelf is in order, and Faheem finds any price in a moment. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on searching and sorting.
- **Today:** revise Week 11, take the quiz, mark it.
- **Next week:** **tuples and dictionaries**: a better way to keep a name and its price together, so they can never come apart. And **lists inside lists**, for tables.

## Our story: One list too short (Programming, Chapter 55)

On Friday, Uncle got a new product: a smart watch, Rs 3,500. He was proud of it, and he wanted it in the program before Faheem's evening shift.

Zarak was at university, so Uncle did it himself. He'd watched Zarak often enough. He opened `products.py`, found the list of names, and typed `"Smart Watch",` right at the **start**. Then he found the list of prices, and typed `3500` right at the **end**, because that's where the cursor happened to be.

He pressed F5. The program ran. No error.

That evening, a customer asked the price of some earbuds.

Faheem typed it in. `Earbuds: Rs 3,500`.

The customer laughed and walked out.

When Zarak got home, Uncle showed him, half angry and half embarrassed. Zarak looked at the two lists for a long time, and then he saw it: every name had moved one place to the right, but the prices hadn't. Every product in the shop now had the **wrong price**. And Python hadn't said a word, because two lists of numbers and names are perfectly correct Python, whatever they mean.

He fixed it in a minute. But he couldn't stop thinking about it.

"Chacha, it's not your fault. It's the way I built it. Two lists that must **always** match, and nothing to make them match. It was always going to happen to someone."

> **Big question for you:** Uncle made a small mistake, but the real problem was a design that made the mistake easy. When something goes wrong, do we usually blame the person or the design? Think of a form, a road, or a rule in your life that makes mistakes easy. How would you redesign it?

---

## Part 1: Revision (20 minutes)

### Week 11 in one page

| Idea | Remember |
|---|---|
| **Linear search** | check one by one; works on **any** list; worst case `n` checks |
| **Binary search** | only on a **sorted** list; look in the middle, throw away half, repeat |
| **Binary search code** | `low = 0`, `high = len - 1`; `while low <= high:`; `mid = (low + high) // 2`; too small → `low = mid + 1`; too big → `high = mid - 1`; return −1 |
| **How fast** | 1,000 items → at most 10 steps; 1,000,000 → 20; doubling adds **one** step |
| **Unsorted + binary** | no error, just a **wrong** answer. Very dangerous |
| **Compare strings** | like a dictionary, but capitals first (`"Z" < "a"`); use `.lower()` |
| **Swap** | `temp = a[i]`, `a[i] = a[j]`, `a[j] = temp` |
| **Selection sort** | for each position, find the smallest of the rest and swap it in |
| **Bubble sort** | compare neighbours, swap if wrong; biggest bubbles to the end; `swapped` flag stops early |
| **How much work** | about `n × n`: double the items, **four** times the work |
| **`sort()` vs `sorted()`** | `nums.sort()` changes the list, returns `None`; `sorted(nums)` returns a **new** list |
| **Parallel lists** | compare **one** list, swap **both**; or they come apart |
| **Real programs** | use Python's `sort()`/`sorted()`: much faster (based on merge sort) |

### Quick self-test (out loud)

1. Why can't Bibi use binary search on her tray of lentils?
2. What are `low`, `high` and `mid` in binary search? When does the loop stop?
3. Sort `[4, 1, 3, 2]` with selection sort in your head, pass by pass.
4. What does the `swapped` flag do in bubble sort?
5. A sort takes 2 seconds for 1,000 items. About how long for 2,000?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. Binary search only works if the list is:
   (a) short (b) numbers only (c) sorted (d) without repeats
2. The **worst case** for linear search on a list of 400 items is:
   (a) 1 check (b) 9 checks (c) 200 checks (d) 400 checks
3. The **most** steps binary search needs for 1,000 sorted items is about:
   (a) 10 (b) 100 (c) 500 (d) 1,000
4. Which one gives you a **new** sorted list and leaves `nums` unchanged?
   (a) `nums.sort()` (b) `sorted(nums)` (c) `nums.sorted()` (d) `sort(nums)`
5. `"Dog" < "cat"` is:
   (a) `True` (b) `False` (c) an error (d) `None`
6. In binary search, `items[mid]` is **smaller** than the target. What happens next?
   (a) `high = mid - 1` (b) `low = mid + 1` (c) `low = mid - 1` (d) `return -1`
7. After **one** pass of selection sort, `[4, 3, 1, 2]` becomes:
   (a) `[1, 3, 4, 2]` (b) `[3, 4, 1, 2]` (c) `[3, 1, 2, 4]` (d) `[1, 2, 3, 4]`
8. A list is twice as long. Selection sort will need about:
   (a) the same work (b) twice the work (c) four times the work (d) one more step

### Part B: Short answers (10 marks)

9. (2 marks) Trace `binary_search([3, 6, 9, 12, 15, 18, 21, 24, 27], 24)` in a table with columns `low`, `high`, `mid`, `items[mid]`. What does it return, and after how many steps?
10. (2 marks) Write the list after **each pass** of bubble sort on `[7, 2, 5, 1]`.
11. (3 marks) Write the exact output. Then explain what has gone wrong with `names` and `prices`, and how to avoid it.
    ```python
    prices = [900, 250, 600]
    names = ["Charger", "Cable", "Mouse"]
    cheap = sorted(prices)
    prices.sort()
    print(cheap, prices, names[0])
    ```
12. (3 marks) Write a function `index_of_biggest(items)` that **returns the index** of the biggest item. `index_of_biggest([12, 45, 7, 45, 30])` → 1.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-11\quiz\sheep-weights.py`. Baba weighed six of his sheep:

    ```python
    names = ["Torn Ear", "Spotty", "Old Grey", "Little One", "Brownie", "Gul"]
    weights = [52, 47, 61, 23, 44, 39]
    ```

    Write a program that:

    - starts with **2 comment lines**;
    - has a function **`sort_by_weight(names, weights)`** that sorts **both** lists, **heaviest first**, keeping each name with its weight (use your own selection or bubble sort, not `sort()`);
    - has a function **`find_sheep(names, weights, name)`** that **returns** the weight of the sheep with that name (ignoring capitals), or −1. Add a comment saying **which** search you used, and **why**;
    - sorts the lists and prints a numbered list (below);
    - then keeps asking `Which sheep? ` until the user types `done`, printing the weight, or `No sheep called ...`.

    Test with `spotty`, `Haji`, `OLD GREY`, `done`:

    ```
    1. Old Grey   61 kg
    2. Torn Ear   52 kg
    3. Spotty     47 kg
    4. Brownie    44 kg
    5. Gul        39 kg
    6. Little One 23 kg
    Which sheep? spotty
    Spotty weighs 47 kg
    Which sheep? Haji
    No sheep called Haji
    Which sheep? OLD GREY
    Old Grey weighs 61 kg
    Which sheep? done
    Goodbye!
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to dictionaries! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-trace binary search on paper (Day 1, Part 3); sort by hand again (Day 2); re-do Sections A and C of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 11** in the [Programming README](../README.md).
2. Back up `Programming\Week-11` and `toolbox.py`.
3. Eleventh stone in the bag.
4. Tonight, play the guessing game (1 to 1,000) with someone at home. You need at most 10 guesses. Then teach them how.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 11 ticked; backed up; eleventh stone.
- [ ] Played the guessing game with someone, and taught them the trick.

## Skill tip

**In a trace question, make the table before you think.** For binary search, draw the columns `low`, `high`, `mid`, `items[mid]` and "decision", and write the list in boxes with indexes underneath. Then fill in one row at a time, doing exactly what the code says, not what you **expect** it to do. Tracing is following orders, not guessing.

## Study tip

**Check yourself with the "teach it" test.** Before the quiz, close everything and try to explain binary search and bubble sort out loud, as if to Laila, in under two minutes each. Wherever you stop and say "umm", that's what to revise. Knowing something when you read it is not the same as knowing it when the page is closed.

---

## Connections: how today links to everything else

- **This week:** linear and binary search, selection and bubble sort, step counting, sorting parallel lists.
- **Week 9:** parallel lists, which work, but come apart easily (today's story).
- **Week 10:** strings compare like a dictionary; `.lower()` makes searches fair.
- **ICT Week 10:** sorting and filtering a spreadsheet. Now you know what's happening inside the button.
- **Next week:** **dictionaries**: look up a name and get its price, as you look up a word in Bibi's dictionary and get its meaning. No more lists coming apart.
- **Data Structures and Algorithms (later):** faster sorts, and how to measure the work of any algorithm properly.

## End of Programming, Chapter 55

That night, the eleventh stone went into the green bag.

Zarak sat on the charpai with his notebook, and drew Uncle's two lists side by side, with lines joining each name to its price. Then he drew what Uncle's change had done: every line slanting, every name pointing at the wrong price.

The problem wasn't the sorting. He'd kept the lists in step through every swap. The problem was that they were **two** lists at all. A name and its price belonged together, like a word and its meaning in Bibi's dictionary. Nobody would print a dictionary with all the words in one book and all the meanings in another, and hope the pages matched.

He wrote his question under the drawing:

*How do I keep a name and its price together, as one thing, so they can never come apart?*

The next morning, he showed the page to Sir Rahim after class.

Sir Rahim looked at the drawing, at the slanting lines, and smiled. "You've just asked exactly the right question for next week. Do you know what Python calls the thing you're looking for?"

Zarak shook his head.

"A **dictionary**," said Sir Rahim.

---

## A word for you

Eleven stones. This week you learned two of the most famous problems in computer science: how to find things, and how to put them in order. You can now explain why a dictionary app finds a word among a hundred thousand in twenty steps, and why your own sort is slow but Python's is fast. Most of all, you learned to ask: "Is this data right for this method?" Bibi's tray needs patience; Uncle's shelf needs order. Next week, you'll learn a way of storing data that makes Uncle's mistake impossible.
