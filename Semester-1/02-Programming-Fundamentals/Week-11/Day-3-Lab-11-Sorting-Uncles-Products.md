# Programming Week 11, Day 3: Lab 11: Sorting Uncle's Products, by Hand and by Code

**Type:** Lab (by hand, then guided program)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-11` folder, 10 small cards (or pieces of paper), a pen, notebook, a USB stick

---

## Hello, programmer

Today, sorting and searching become a real tool for a real shop. First, you'll sort Uncle's products **by hand**, with cards on the table, to feel how the algorithm works. Then you'll write a program that sorts them by name **and** by price, keeps every name with its price, finds any product with binary search, and answers the question every customer asks: *what can I buy with my money?*

You'll also finally solve the problem from Week 9: sorting two parallel lists **together**.

## Yesterday, today, tomorrow

- **Yesterday:** swapping, selection sort, bubble sort, counting and timing.
- **Today (Lab 11):** product cards by hand; `products.py`; a step-count experiment.
- **Tomorrow:** 25 practice exercises on searching and sorting.

## Our story: The new shelf (Programming, Chapter 53)

Uncle had bought a new glass shelf for the front of the shop, and he wanted the small things on it: chargers, cables, earbuds, covers. "In order," he said. "So customers can see what they can afford."

"In order of what, Chacha?" asked Faheem. "Name or price?"

Uncle stopped. "Price. No, name. People ask for things by name." He scratched his head. "But they choose by price."

Zarak was there, as he was most afternoons now. "Why not both, Chacha? The shelf by price, for the customers. And the computer by name, for Faheem."

"The computer can do both?"

"It can do both at the same time. But first..." Zarak took ten pieces of paper from the back of the repair notebook, and started writing a product and its price on each one. "First, I want to do it with my hands."

Faheem looked at him strangely. "You've got a computer, and you're sorting **paper**?"

"Sir Rahim says you only really understand an algorithm when your hands have done it," said Zarak. "And Baba says the same thing about stones."

> **Big question for you:** Zarak sorts paper by hand before he writes the program, even though the computer could do it instantly. Is there value in doing something "the slow way" once, even when a faster way exists? What do your hands learn that your eyes don't? Think of cooking, writing, building, or praying.

---

## Today's goals

1. Do selection sort by hand with product cards, by price and then by name.
2. Sort **two parallel lists together** by swapping in both.
3. Find a product by name with binary search, ignoring capitals.
4. Filter products by a price range.
5. Use copies of lists, so one order doesn't destroy another.
6. Count search steps for a small shop and for a huge one.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `swap(prices, i, smallest)` and `swap(names, i, smallest)`

---

## Part 1: By hand (20 minutes)

Write these on 10 cards, product name on top, price underneath:

| Product | Price (Rs) |
|---|---|
| Charger | 900 |
| Cable | 250 |
| Mouse | 600 |
| Headphones | 1,200 |
| Keyboard | 1,500 |
| USB Stick | 1,100 |
| Screen Guard | 300 |
| Phone Cover | 450 |
| Power Bank | 2,800 |
| Earbuds | 1,800 |

1. Lay them in a row in this order. **Selection sort by price**: find the cheapest, swap it into the first place; find the cheapest of the rest, swap it into the second place; and so on. Count your swaps. Write the final order in your notebook.
2. Mix them up again (or start from the same order). **Selection sort by name**, A to Z.
3. Notice: every time you moved a card, the name **and** the price moved together, because they're on the same card. In Python, with two lists, that won't happen by itself. You'll have to make it happen.

---

## Part 2: The program: sorting two lists together (30 minutes)

Save as `Programming\Week-11\products.py`. Start with the data and a small `swap` tool:

```python
# products.py: Uncle's products, sorted and searched
# Written by Zarak, Week 11

NAMES = ["Charger", "Cable", "Mouse", "Headphones", "Keyboard",
         "USB Stick", "Screen Guard", "Phone Cover", "Power Bank", "Earbuds"]
PRICES = [900, 250, 600, 1200, 1500, 1100, 300, 450, 2800, 1800]


def swap(items, i, j):
    """Swap the items at index i and index j."""
    temp = items[i]
    items[i] = items[j]
    items[j] = temp
```

(A long list can continue on the next line, inside its brackets. Python knows the list isn't finished until it sees the `]`.)

Now the two sorts. They're yesterday's selection sort, with **one big change**: every swap is done in **both** lists.

```python
def sort_by_price(names, prices):
    """Selection sort both lists by price, cheapest first, keeping each
    name with its price."""
    n = len(prices)
    for i in range(n - 1):
        smallest = i
        for j in range(i + 1, n):
            if prices[j] < prices[smallest]:
                smallest = j
        swap(prices, i, smallest)
        swap(names, i, smallest)


def sort_by_name(names, prices):
    """Selection sort both lists by name (A to Z, ignoring capitals),
    keeping each price with its name."""
    n = len(names)
    for i in range(n - 1):
        first = i
        for j in range(i + 1, n):
            if names[j].lower() < names[first].lower():
                first = j
        swap(names, i, first)
        swap(prices, i, first)
```

- `sort_by_price` **compares** prices, but **swaps** both lists.
- `sort_by_name` **compares** names (in lower case, so `USB Stick` sorts under *u*, not before everything), but **swaps** both lists.

That's the whole secret of sorting parallel lists: **decide with one, move both**. Exactly like the cards: you looked at the price, but you moved the whole card.

Test in the Shell (F5 first):

```python
>>> n = NAMES[:]
>>> p = PRICES[:]
>>> sort_by_price(n, p)
>>> n[0], p[0]
('Cable', 250)
>>> n[-1], p[-1]
('Power Bank', 2800)
```

Check that every name is still with its own price. Compare with your cards from Part 1.

---

## Part 3: Searching and filtering (20 minutes)

```python
def find_by_name(names, target):
    """Binary search names (sorted by name) for target, ignoring capitals.
    Return its index, or -1."""
    target = target.lower()
    low = 0
    high = len(names) - 1
    while low <= high:
        mid = (low + high) // 2
        if names[mid].lower() == target:
            return mid
        elif names[mid].lower() < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1


def in_budget(names, prices, low, high):
    """Return a list of the names whose price is from low to high."""
    result = []
    for i in range(len(prices)):
        if low <= prices[i] <= high:
            result.append(names[i])
    return result


def print_table(names, prices):
    """Print the products in two lined-up columns."""
    for i in range(len(names)):
        print(f"  {names[i]:14} Rs {prices[i]:6,}")
```

- `find_by_name` is Monday's binary search, comparing in lower case. It only works if the names are **sorted by name**. (In lower case too, the same way they were compared while sorting.)
- `in_budget` is a filter (Week 9). It's a linear search, because prices in a range could be anywhere if the list is sorted by name.
- `:6,` lines up the prices with a comma: two format codes together.

---

## Part 4: The menu, and copies (25 minutes)

```python
# ----- Main program -----
names = NAMES[:]
prices = PRICES[:]
sort_by_name(names, prices)          # sorted by name, ready for searching

while True:
    print()
    print("1. List by name   2. List by price   3. Find a price")
    print("4. What can I buy?   5. Quit")
    choice = input("Choice: ").strip()
    if choice == "1":
        print_table(names, prices)
    elif choice == "2":
        by_price_names = names[:]
        by_price_prices = prices[:]
        sort_by_price(by_price_names, by_price_prices)
        print_table(by_price_names, by_price_prices)
    elif choice == "3":
        item = input("Which item? ").strip()
        i = find_by_name(names, item)
        if i == -1:
            print("  Sorry, we don't sell that.")
        else:
            print(f"  {names[i]}: Rs {prices[i]:,}")
    elif choice == "4":
        low = int(input("Lowest price: "))
        high = int(input("Highest price: "))
        found = in_budget(names, prices, low, high)
        if len(found) == 0:
            print("  Nothing in that range.")
        else:
            print("  " + ", ".join(found))
    elif choice == "5":
        print("Khuda hafiz!")
        break
    else:
        print("Please choose 1 to 5.")
```

### Why the copies?

The main lists, `names` and `prices`, are kept **sorted by name** the whole time, because `find_by_name` needs that. When the user asks for the list by price (choice 2), we sort **copies** (`names[:]`, `prices[:]`), print them, and throw them away. The main lists are never disturbed.

What if we sorted the main lists by price instead? Try it: change choice 2 to `sort_by_price(names, prices)`, then choose 2, then choose 3 and search for `Mouse`. Binary search on a list that's no longer sorted by name: it says `Sorry, we don't sell that`, about a product that's right there. **A wrong answer, with no error.** Put the copies back.

### Test it

| Choice | Input | Expected |
|---|---|---|
| 1 | | Cable, Charger, Earbuds, Headphones, Keyboard, Mouse, Phone Cover, Power Bank, Screen Guard, USB Stick |
| 2 | | Cable 250, Screen Guard 300, Phone Cover 450, Mouse 600, Charger 900, ..., Power Bank 2,800 |
| 3 | `mouse` | `Mouse: Rs 600` |
| 3 | `phone` | `Sorry, we don't sell that.` (there's a Phone Cover, but no Phone) |
| 3 | `usb stick` | `USB Stick: Rs 1,100` |
| 4 | 500 and 1200 | `Charger, Headphones, Mouse, USB Stick` |
| 4 | 5000 and 9000 | `Nothing in that range.` |
| 9 | | `Please choose 1 to 5.` |
| 1 again after 2 | | still by **name** (the copies worked) |

---

## Part 5: How many steps? (10 minutes)

Uncle has 10 products. A big wholesaler in Peshawar might have 100,000. Copy `linear_steps` and `binary_steps` from Monday into a new file, `shop-steps.py`, and fill in this table:

| Shop | Products | Linear search, last item | Binary search, worst |
|---|---|---|---|
| Uncle | 10 | | |
| Bigger shop | 200 | | |
| Wholesaler | 100,000 | | |

(Use `list(range(n))` as the "products". You should find: 10 and 4; 200 and 8; 100,000 and 17.)

> 💭 **Pause and think:** For Uncle's 10 products, the difference between 10 steps and 4 steps is nothing: both are instant. For the wholesaler, it's 100,000 against 17. An algorithm's cleverness matters most when things get **big**. Are there things in life that work fine when small, but need a completely different method when they grow? A family dinner and a wedding feast? A village shop and a city market?

---

## Part 6: Back up (5 minutes)

Save everything. Copy `Week-11` to your USB. Add `swap`, `binary_search` and `selection_sort` to your `toolbox.py`.

---

## Extension challenges

1. **Bubble instead.** Rewrite `sort_by_price` using bubble sort (still moving both lists). Check the results are the same.
2. **Most expensive first.** Add a menu choice 6: list by price, dearest first.
3. **Add a product.** Add a choice that asks for a new name and price, `append`s them to both lists, and then sorts both by name again (so binary search still works).
4. **Count the work.** Make `sort_by_price` return the number of comparisons it made. For 10 products, it should be 45. Why 45?

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 2 | By hand: cards sorted by price and by name with selection sort; final orders written down |
| 2 | `sort_by_price` and `sort_by_name` compare one list and swap **both**; every name keeps its price |
| 2 | `find_by_name` (binary search, ignoring capitals) finds `mouse` and `usb stick`, and refuses `phone` |
| 1 | `in_budget` gives the right products for 500–1200 and "Nothing" for 5000–9000 |
| 1 | Menu: all choices work; choice 2 uses **copies**, so choice 1 and searches still work after it |
| 1 | Step-count table filled in for 10, 200 and 100,000 |
| 1 | Comments, docstrings, constants, layout; backed up |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Sorted 10 product cards by hand, by price and by name.
- [ ] `sort_by_price` and `sort_by_name` tested in the Shell; names and prices still matched.
- [ ] `find_by_name` and `in_budget` tested.
- [ ] Menu works for every test; tried sorting the main lists by price and saw the wrong search answer.
- [ ] Step-count table filled in.
- [ ] Backed up; tools added to `toolbox.py`.
- [ ] (Extra) At least one challenge.

## Skill tip

**Decide with one, move with all.** Whenever data is stored in several parallel lists, any operation that **moves** an item (swap, sort, insert, remove, pop) must be done to **every** list at the same index. Write those lines next to each other, so you can see at a glance that none is missing. (Next week, you'll learn a way to keep each product's name and price **inside one item**, like a card, so this can't go wrong.)

## Study tip

**Draw before you code, every time.** Today's lab started with cards on a table. Before any program that moves data around, draw it or act it out with real objects. Ten minutes with paper can save an hour of confused debugging, because you already know what **should** happen at every step.

---

## Connections: how today links to everything else

- **Days 1 and 2:** binary search, selection sort, swapping, counting steps.
- **Week 9:** parallel lists, filters, and the "sorting breaks the link" problem, now solved.
- **Week 10:** `[:]` copies and `.lower()` for fair comparisons.
- **ICT Week 10:** sorting a spreadsheet by one column moves **whole rows**, keeping each row together. That's exactly what you did by hand with two lists.
- **Week 12:** **tuples** and **dictionaries**: keep each product's name and price together in one item. Next week, Uncle's whole stock.

## End of Programming, Chapter 53

By evening, the new glass shelf was full: ten products in a row, cheapest on the left, dearest on the right, each with a small price label in Uncle's best handwriting.

And on the counter, the laptop, with `products.py` running for Faheem.

The first customer was a schoolboy with a crumpled 500-rupee note. He looked at the shelf for a long time.

"What can I get for five hundred?"

Faheem didn't even look at the shelf. He typed `4`, then `0`, then `500`.

`Cable, Phone Cover, Screen Guard`

"A cable, a phone cover, or a screen guard," said Faheem, like a professional.

The boy chose the screen guard, and Faheem gave him his change.

Uncle watched from the back room. When the boy had gone, he said to Zarak, quietly, so Faheem wouldn't hear: "He's been here three weeks, and he already answers like he's been here three years."

"The program knows the prices, Chacha. He knows the customers."

Uncle nodded slowly. "Both," he said. "You need both."

---

## A word for you

Today you sorted by hand and by code, kept two lists perfectly in step through every swap, and searched them with an algorithm that works just as well for a hundred thousand products as for ten. You also met a real danger: a fast algorithm on the wrong data gives a wrong answer without any warning. Good programmers don't just write fast code. They make sure the data is right for it.
