# Programming Week 11, Day 2: Sorting: Selection Sort and Bubble Sort

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-11` folder, 8 to 10 small stones (or coins, or cards with numbers) of different sizes, notebook, a pen

---

## Hello again, my friend

Yesterday: binary search finds anything in a million items in 20 steps, **if** the list is sorted. Today: how do you **sort** it? Since Week 9 you've used `sort()` and `sorted()`, and they just worked. Today you'll write sorting yourself, in two different ways, and count how much work each one does. Then you'll see why Python's own `sort()` is something special.

## Yesterday, today, tomorrow

- **Yesterday:** linear search, binary search, counting steps, comparing strings.
- **Today:** **swapping** two items; **selection sort**; **bubble sort** (with an early stop); counting comparisons; timing your sorts against Python's.
- **Tomorrow (Lab 11):** sort Uncle's products by hand and by code, keeping names and prices together, then search them.

## Our story: Ten stones (Programming, Chapter 52)

On Tuesday evening, Zarak tipped the ten stones out of the green Programming bag onto the table. One stone for each week. Big ones, small ones, a flat grey one from the river, the big midterm stone.

"Laila. Let's have a race. We each sort five stones, smallest to biggest. Shahzeb mixes them up."

Shahzeb mixed them with great seriousness, then shouted "GO!"

Zarak looked at all five of his stones, found the **smallest**, and moved it to the far left. Then he looked at the four that were left, found the smallest of **those**, and put it second. Then the smallest of the three left. And so on.

Laila did something different. She looked at the first **two** stones. If the left one was bigger, she swapped them. Then the second and third: swap if needed. Then the third and fourth. All the way along. Then she went back to the start and did it again. And again. Little by little, the big stones moved right, like bubbles rising in water.

Zarak finished first. Laila finished a few seconds later, and protested loudly that her stones had been "more mixed up".

Baba had been watching from his chair. "Two ways of doing the same job," he said. "And you both got there."

"Mine was faster, Baba," said Zarak.

"This time," said Baba. "Try it with a hundred stones."

> **Big question for you:** Zarak and Laila used different methods and both got the right answer. In life, there's often more than one right way to do something: to pray, to cook, to study, to raise children. How do you decide which way is **better**? Is "faster" always better? What else matters?

---

## Today's goals

1. Swap two items in a list.
2. Explain and write **selection sort**.
3. Explain and write **bubble sort**, with an early stop when nothing moves.
4. Trace both sorts on paper, pass by pass.
5. Count comparisons, and time your sorts against Python's `sort()`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `if items[j] > items[j + 1]:` and `for j in range(i + 1, n):`

---

## Part 1: Swapping two items

Both sorts need to **swap** two items in a list. You learned the trick in Week 2: you need a third variable, like a third cup for swapping the tea and the milk.

```python
items = [29, 10, 14]
temp = items[0]
items[0] = items[1]
items[1] = temp
print(items)        # [10, 29, 14]
```

Without `temp`, the first line `items[0] = items[1]` would overwrite 29 before it was saved anywhere, and it would be lost.

---

## Part 2: Selection sort (Zarak's way)

**The idea:** find the **smallest** item and put it first. Then find the smallest of the **rest** and put it second. Keep going until everything is in place.

### By hand first

With 5 stones (or write them on paper): `29  10  14  37  13`

| Pass | Look at | Smallest | Swap it with position | List after |
|---|---|---|---|---|
| 1 | all 5 | 10 | 0 | `10 29 14 37 13` |
| 2 | positions 1–4 | 13 | 1 | `10 13 14 37 29` |
| 3 | positions 2–4 | 14 | 2 (already there) | `10 13 14 37 29` |
| 4 | positions 3–4 | 29 | 3 | `10 13 14 29 37` |

After 4 passes, 5 items are sorted. (The last item is automatically in its place.) After each pass, the **left** part is sorted and never touched again.

### In Python

Save as `Programming\Week-11\sorts.py`:

```python
def selection_sort(items):
    """Sort the list items from smallest to largest (changes items)."""
    n = len(items)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            if items[j] < items[smallest]:
                smallest = j
        temp = items[i]
        items[i] = items[smallest]
        items[smallest] = temp


nums = [29, 10, 14, 37, 13]
selection_sort(nums)
print(nums)        # [10, 13, 14, 29, 37]
```

- The **outer** loop: `i` is the position we're filling now (0, then 1, then 2...).
- The **inner** loop: look through the rest of the list (`i + 1` to the end), remembering the **index** of the smallest so far. (Week 5's "smallest so far", with indexes.)
- After the inner loop: swap the smallest into position `i`.

Notice: `selection_sort` doesn't `return` anything. It **changes** the list it's given, like `list.sort()` does. (Remember Week 9: a list passed to a function is **shared**.)

---

## Part 3: Bubble sort (Laila's way)

**The idea:** walk along the list comparing **neighbours**. If a pair is in the wrong order, swap them. After one walk (a **pass** **[N1]**), the biggest item has "bubbled" all the way to the end. Repeat.

### By hand first

`29  10  14  37  13`. Pass 1, comparing neighbours:

| Compare | Swap? | List after |
|---|---|---|
| 29, 10 | yes | `10 29 14 37 13` |
| 29, 14 | yes | `10 14 29 37 13` |
| 29, 37 | no | `10 14 29 37 13` |
| 37, 13 | yes | `10 14 29 13 37` |

After pass 1, the biggest (37) is at the end. Pass 2 gives `10 14 13 29 37`, pass 3 gives `10 13 14 29 37`. Pass 4 makes **no swaps**: the list is sorted.

### In Python

Add to `sorts.py`:

```python
def bubble_sort(items):
    """Sort the list items from smallest to largest (changes items)."""
    n = len(items)
    for p in range(n - 1):
        swapped = False
        for j in range(n - 1 - p):
            if items[j] > items[j + 1]:
                temp = items[j]
                items[j] = items[j + 1]
                items[j + 1] = temp
                swapped = True
        if not swapped:
            break
```

- The inner loop compares `items[j]` with its neighbour `items[j + 1]`. It stops at `n - 1 - p`, because after each pass, one more item at the end is already in its final place (no need to check it again), and because `j + 1` must not go past the end.
- `swapped` is a **flag** (Week 5). If a whole pass makes no swaps, everything is in order, so we `break` early.

Thanks to the early stop, bubble sort on a list that's **already sorted** does just one pass and stops. Selection sort can't tell: it always does every pass.

> 💭 **Pause and think:** Bubble sort only ever compares **neighbours**, and only moves things one step at a time. It's slow, but each step is tiny and simple. Some changes in the world happen like that: a language slowly changing, a river slowly moving its bed, a habit slowly forming. Others happen like selection sort: one big decision at a time. Which kind of change is easier to make in yourself?

---

## Part 4: How much work?

Count the **comparisons** in selection sort for a list of `n` items. The first pass compares `n − 1` pairs, the next `n − 2`, and so on, down to 1:

| n | Comparisons (n × (n − 1) ÷ 2) |
|---|---|
| 5 | 10 |
| 10 | 45 |
| 100 | 4,950 |
| 1,000 | 499,500 |

Look at the pattern: **10 times** more items gives about **100 times** more work. Both selection sort and bubble sort grow like this (bubble sort is usually even a bit slower, because it swaps so much). For small lists, nobody notices. For a big list, it's a problem.

### Race them

Add this to the bottom of `sorts.py`:

```python
import random
import time

data = []
for k in range(3000):
    data.append(random.randint(1, 100000))

copy1 = data[:]
start = time.time()
bubble_sort(copy1)
print(f"Bubble sort:    {time.time() - start:.3f} seconds")

copy2 = data[:]
start = time.time()
selection_sort(copy2)
print(f"Selection sort: {time.time() - start:.3f} seconds")

copy3 = data[:]
start = time.time()
copy3.sort()
print(f"Python's sort:  {time.time() - start:.3f} seconds")
```

- `data[:]` makes a **copy** (Week 10), so each sort gets the same mixed-up numbers.
- `time.time()` gives the time now, in seconds. Time after minus time before = how long it took.

Your numbers will depend on your computer, but you'll see something like: bubble sort a fraction of a second up to a couple of seconds, selection sort a bit less, and Python's `sort()` around **a thousandth of a second**. Hundreds of times faster.

Python's `sort()` uses a much cleverer method (based on **merge sort**, which you'll study in Data Structures and Algorithms), which cuts the work down hugely for big lists, and it's written in fast machine code. **In real programs, always use `sort()` or `sorted()`.** We write selection and bubble sort to understand **what sorting is**, the way you learn long division before you're allowed a calculator.

Change 3000 to 6000 and run again. Does bubble sort take about **twice** as long, or about **four times**? (Count it from the table above: double the items, four times the work.)

---

## Part 5: Sorting other things

Your sorts use `<` and `>`, so they work on anything that can be compared, including **strings**:

```python
names = ["pani", "Kitab", "ghar", "asman"]
bubble_sort(names)
print(names)       # ['Kitab', 'asman', 'ghar', 'pani']
```

(Capitals first again! Make everything `.lower()` first if you want true dictionary order.)

And to sort from **biggest to smallest**, change one character: `>` to `<` in bubble sort (or `<` to `>` in selection sort). Try it.

---

## Summary (read twice)

- **Swap** with a third variable: `temp = a[i]`, `a[i] = a[j]`, `a[j] = temp`.
- **Selection sort:** for each position, find the smallest of the rest and swap it in. Always does every pass.
- **Bubble sort:** compare neighbours and swap if needed; after each pass, the biggest of the rest is at the end. Stop early when a pass makes no swaps.
- Both use nested loops and change the list itself (no `return`).
- Both do about `n × n ÷ 2` comparisons: **10× the items, 100× the work**.
- Python's `sort()` is far faster (a cleverer method). Use it in real programs; write your own to understand.
- Sorts work on strings too (capitals first). Flip the comparison for biggest first.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Swapped two items with `temp`.
- [ ] Sorted 5 stones (or numbers) by hand with selection sort, then wrote it in a table.
- [ ] Wrote `selection_sort`; tested it.
- [ ] Sorted by hand with bubble sort, pass by pass.
- [ ] Wrote `bubble_sort` with the early stop; tested it on a sorted and an unsorted list.
- [ ] Raced bubble, selection and Python's `sort()` on 3,000 numbers; tried 6,000.
- [ ] Sorted strings; sorted biggest first.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Print the list after every pass.** When a sort goes wrong, add `print(items)` at the end of the **outer** loop. You'll see the list change pass by pass, exactly like your hand trace. Compare the printout with your paper: the first line that's different is where the bug is.

## Study tip

**Be the algorithm.** Ask two or three people at home to stand in a line in a random order, and sort them by height using bubble sort: only neighbours may swap, one pair at a time. Then do it again with selection sort. Physically walking through an algorithm with real people is how many computer science teachers teach sorting, and it works.

---

## Revision questions

1. Why do you need `temp` to swap two items? What goes wrong without it?
2. Explain selection sort in two sentences.
3. Explain bubble sort in two sentences. What does the `swapped` flag do?
4. Show the list after each pass of **selection** sort on `[8, 3, 6, 1]`.
5. Show the list after each pass of **bubble** sort on `[8, 3, 6, 1]`.
6. A sort takes 1 second for 1,000 items. Roughly how long for 2,000? For 10,000? (Use the "n × n" idea.)
7. If Python's `sort()` is so much faster, why learn selection and bubble sort?

## Homework

1. Write `sort-names.py`: ask for names until `done`, make them all lower case, sort them with **your** `selection_sort`, and print them with numbers: `1. asman`, `2. baba`...
2. Write `biggest-first.py`: copy `bubble_sort` into a new function `bubble_sort_desc(items)` that sorts from biggest to smallest. Test with `[29, 10, 14, 37, 13]`.
3. Add a **counter** to `bubble_sort` so it returns the number of swaps it made. How many swaps for `[1, 2, 3, 4, 5]`? For `[5, 4, 3, 2, 1]`?

---

## Connections: how today links to everything else

- **Yesterday:** binary search needs a sorted list. Now you can make one.
- **Week 2:** swapping with a third variable. **Week 5:** "smallest so far" and flags. **Week 6:** nested loops.
- **Week 9:** `sort()`, `sorted()`, and lists shared with functions.
- **Week 10:** `[:]` to copy a list.
- **ICT Week 10:** sorting a spreadsheet. Now you know what happens when you click "Sort".
- **Tomorrow (Lab 11):** Uncle's products: sort names **and** prices together, then binary search them.
- **Data Structures and Algorithms (Semester 3):** merge sort, quick sort, and how to **prove** how fast an algorithm is.

## End of Programming, Chapter 52

Zarak took Baba's advice. He asked Shahzeb to mix up all ten stones from the bag, and then he sorted them with his own method, timing himself with his phone. Forty seconds.

Then he let Laila try her way with all ten. She swapped, and swapped, and swapped, muttering. Two minutes and ten seconds.

"With five, I was only a little bit slower," she said, annoyed. "With ten, I'm **three times** slower!"

"Bubble sort does lots of little swaps," said Zarak. "The more stones, the worse it gets."

Baba, from his chair: "And how do **I** sort them?"

They both looked at him. Baba held out his hand. Zarak gave him the ten stones. Baba didn't look at them one by one. He just held them in his big palm for a moment, feeling them, and then put them down in a row, smallest to biggest, without a single swap. Five seconds.

"Forty years," said Baba, "of picking up stones."

Zarak laughed. Python's `sort()`, he thought, was like Baba's hand: years of cleverness, packed so tight that it just looked like magic.

---

## A word for you before you sleep

Today you wrote two of the most famous algorithms in computer science, and you **measured** them. You saw that doubling the items can quadruple the work, and that a cleverer method can be hundreds of times faster. That way of thinking, "how does the work grow as the problem grows?", is one of the most important ideas in your whole degree. Most people never ask it. You do now.

---

## Notes (hard words explained)

- **[N1] Pass:** one complete walk through the list by the outer loop of a sorting algorithm.
- **Selection sort:** sorting by repeatedly **selecting** the smallest remaining item and putting it in the next place.
- **Bubble sort:** sorting by repeatedly swapping neighbours that are in the wrong order, so the biggest items "bubble" to the end.
- **Merge sort:** a much faster sorting method that splits the list in halves, sorts each half, and merges them. Python's `sort()` uses a method based on it.
