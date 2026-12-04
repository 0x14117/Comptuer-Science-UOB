# Programming Week 9, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-09` folder, notebook (draw your lists as boxes!), [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Lists, all day. Making them, reading them, changing them, filtering them, searching them, and keeping two of them in step. For every exercise with a list, draw it as a row of boxes with the indexes underneath. It takes ten seconds and saves many mistakes.

## Yesterday, today, tomorrow

- **Yesterday (Lab 9):** the class marks analyser and Laila's quiz.
- **Today:** 25 exercises on lists.
- **Tomorrow:** the Week 9 quiz.

## Our story: The price list (Programming, Chapter 44)

Uncle had a new helper in the shop: Faheem, sixteen, quick with his hands, good with customers, and completely lost when it came to prices.

"How much is the phone charger?" a customer asked.

Faheem looked around the shop, then at the back room where Uncle was fixing a laptop. "Chacha! The charger!"

"Eight hundred!" Uncle shouted, without looking up.

Five minutes later: "Chacha! The cable!"

"Two-fifty!"

By the afternoon, Uncle had shouted forty prices, and the laptop was still not fixed. He came out, rubbing his eyes. "Zarak. All the prices are in **my** head. When I'm not here, the shop doesn't know anything."

That evening, Zarak made two lists: `items` and `prices`. Every item in the shop, every price, side by side. And a small program: type the item, get the price.

Faheem tried it the next morning. "Headphones?" Type, Enter. `Rs 1200`. He grinned. "Now I know everything Chacha knows."

"Not everything," said Uncle, from the back room. But he didn't have to shout any more.

> **Big question for you:** Uncle's prices lived only in his head, so the shop depended on him. When knowledge is written down (in a list, a book, a program), other people can use it. But something can also be lost: Uncle knows **why** a price is what it is, and when to give a discount to a poor customer. What can be written down, and what can't? Is it good or bad that a shop can run without the person who knows the most?

---

## How to work today

1. Folder: `Programming\Week-09\practice`. One file per exercise.
2. Draw every list as boxes, with indexes 0, 1, 2... underneath.
3. Before using `index` or `remove`, ask: "What if it isn't there?"
4. If stuck: `print` the list, or use the debugger (the Variables window shows lists); then [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `prices = [800, 250, 600, 1200]` and `print(prices[items.index(name)])`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running.

**1.** 🟢
```python
nums = [4, 7, 1, 9]
print(nums[1], nums[-1], len(nums))
```

**2.** 🟢
```python
a = [1, 2, 3]
a.append(4)
a.insert(0, 0)
print(a)
```

**3.** 🟡
```python
x = [3, 8, 2, 10, 5]
total = 0
for n in x:
    if n > 4:
        total += n
print(total)
```

**4.** 🟡
```python
names = ["Zarak", "Imran", "Laila"]
for i in range(len(names)):
    print(i, names[i])
```

**5.** 🟡
```python
m = [5, 2, 8]
s = sorted(m)
m.reverse()
print(m, s)
```

**6.** 🟡
```python
x = [1, 2, 3]
y = x.pop()
x.append(y * 10)
print(x)
```

---

## Section B: List basics 🟢🟡 (Exercises 7–11)

**7.** 🟢 Make a list of 5 cities of Pakistan. Loop over it and print `I want to visit Lahore.` (and so on) for each.

**8.** 🟢 `prices = [120, 80, 250, 40, 300]`. Print the total, the cheapest, the dearest and the average. (790, 40, 300, 158.0)

**9.** 🟡 With a `for` loop, ask for 5 numbers and append each to a list. Print the list, then print it **back to front** (without changing the original).

**10.** 🟡 Write `count_above(numbers, limit)`, which returns how many numbers are **more** than `limit`. Test: `count_above([3, 8, 2, 10, 5], 4)` → 3.

**11.** 🟡 Ask for words until the user types `done`. Then print the **longest** word. (If two are equally long, the first one is fine.)

---

## Section C: Building and filtering 🟡🟠 (Exercises 12–17)

**12.** 🟢 Build a list of the squares of 1 to 10 with `append`, and print it. (`[1, 4, 9, ..., 100]`)

**13.** 🟡 Write `evens_only(numbers)`, which returns a **new** list of only the even numbers. Test: `[3, 4, 7, 10, 12]` → `[4, 10, 12]`.

**14.** 🟡 `temps = [12, -3, 5, 0, -7, 9, 15]` (a week of mornings in Buner). Make two new lists: `below_zero` and `zero_or_more`. Print both, and how many mornings were below zero.

**15.** 🟡 Write `double_all(numbers)`, which returns a **new** list with every number doubled, **without** changing the original. Print both lists to prove the original is unchanged.

**16.** 🟡 Write `table(n)`, which returns the `n` times table as a list: `table(7)` → `[7, 14, 21, ..., 70]`.

**17.** 🟠 Write `unique(items)`, which returns a new list with each item only **once**, in the order they first appear. Test: `unique([3, 1, 3, 2, 1])` → `[3, 1, 2]`.

---

## Section D: Parallel lists and searching 🟡🟠 (Exercises 18–21)

For 18 and 19, use Uncle's lists:

```python
items = ["Charger", "Cable", "Mouse", "Headphones"]
prices = [800, 250, 600, 1200]
```

**18.** 🟡 **Faheem's price finder.** Ask for an item name, and print its price, or `Sorry, we don't sell that.` Keep asking until the user types `done`.

**19.** 🟡 Print every item that costs **less than Rs 700**, with its price: `Cable: Rs 250`.

**20.** 🟠 Write `position_of(items, x)` **without** using `.index()`: loop through the list and return the index of the first `x`, or `-1` if it isn't there. Test: `position_of(items, "Mouse")` → 2; `position_of(items, "Phone")` → −1.

**21.** 🟠 `went_out = ["Torn Ear", "Spotty", "Old Grey", "Brownie"]` and `came_home = ["Spotty", "Brownie", "Snowy", "Torn Ear"]`. Print the sheep that are **missing** (went out, didn't come home), and the **strangers** (came home, didn't go out). Then make Baba's real list for tomorrow morning: those who came home, **minus** the strangers.

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

Run each one. Use `print` or the debugger to see **why** it fails. Write what you saw, then fix it.

**22.** This should print every number in the list. It prints them, then crashes.
```python
nums = [1, 2, 3]
for i in range(len(nums) + 1):
    print(nums[i])
```

**23.** This should print the lowest mark. It crashes with `TypeError: 'NoneType' object is not subscriptable`.
```python
marks = [72, 49, 85]
marks = marks.sort()
print(f"Lowest: {marks[0]}")
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Second best.** Write `second_highest(marks)`, which returns the second-highest **different** mark, **without** sorting. Test: `[72, 94, 85, 94, 60]` → 85 (not 94: two students sharing the top mark are both first).

**25.** 🔴 **Two dice, a thousand times.** Roll two dice 1,000 times. Count how often each total (2 to 12) comes up, using a list of counters: `counts = [0] * 13` makes a list of 13 zeros, and `counts[total] += 1` adds one to the right counter. Print a bar chart, one `#` for every 5 rolls. Which total wins? Does it match Week 6's Exercise 15?

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add your best list tools to `toolbox.py`, with docstrings: `count_above`, `unique`, `position_of`...
4. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first, with boxes drawn.
- [ ] Section B: basics, `sum`/`min`/`max`, a function that counts.
- [ ] Section C: building and filtering; the original list left unchanged where asked.
- [ ] Section D: Faheem's price finder; searching without `.index()`; missing and strangers.
- [ ] Section E: both bugs explained and fixed.
- [ ] Section F: at least one challenge.
- [ ] Best tools added to `toolbox.py`; checked, scored, backed up.

## Skill tip

**Test with an empty list and a one-item list.** Most list bugs show up at the edges: an empty list (`max([])` crashes; your loop doesn't run at all), or a list of one item (is it both the highest **and** the lowest?). For every function you write today, call it with `[]` and with a one-item list, and decide what **should** happen.

## Study tip

**Explain your code in comments, for yourself in one month.** Pick the hardest exercise you did today, and above each tricky line write a short comment saying **why**, not what: `# loop over indexes, because I need the price at the same position`. Next month, when you open it again, you'll thank yourself.

---

## Connections: how today links to everything else

- **This week:** lists, list methods, parallel lists, lists in functions.
- **Week 6:** two dice (Exercise 15) and random; now with a thousand rolls.
- **Week 7:** functions with docstrings; now they take and return lists.
- **Week 11:** Exercise 20 **is** linear search, one of the most famous algorithms. You'll meet it, and a much faster one, properly.
- **Week 12:** dictionaries: a better way to store items **with** their prices.
- **Statistics (Semester 1):** Exercise 25's bar chart is a **frequency distribution**: you're doing statistics with code.

## End of Programming, Chapter 44

A week later, a customer asked Faheem for a phone charger.

He typed `Charger`. `Rs 800`. "Eight hundred," he said confidently.

The customer frowned. "Last month it was eight hundred. Your uncle told me the price went up. Nine hundred now."

Faheem looked at the screen, then towards the back room. "Chacha?"

"Nine hundred!" Uncle shouted. "I changed it last week!"

That evening, Uncle sat down next to Zarak, looking a bit embarrassed. "The program said eight hundred."

"The program says what the list says, Chacha. Nobody changed the list."

Uncle looked at the two lists on the screen for a long time. Then: "Show me how to change a price. I'll do it myself, every time."

Zarak showed him: find the index of `"Charger"`, change `prices` at that index. Uncle typed it slowly, with one finger, the same way Zarak had typed his first program in Week 1.

`prices[items.index("Charger")] = 900`

"A list," Uncle said thoughtfully, "is only as good as the person who looks after it."

---

## A word for you

Today you used lists in twenty-five different ways, and some of them were real algorithms: filtering, searching, counting, removing duplicates. And you saw something important in the story: a program is only as true as its data. Write good code, but also look after the lists it uses. In the real world, keeping data correct is half the job.
