# Programming Week 12, Day 1: Tuples and Dictionaries: Keeping Things Together

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-12` folder, any paper dictionary, notebook, a pen

---

## Welcome to Week 12, my friend

On Friday, Uncle added one product to the wrong end of one list, and every product in the shop got the wrong price. You drew the slanting lines and asked: *How do I keep a name and its price together, so they can never come apart?* This week, Python gives you two answers. Today: **tuples**, which hold a few things together as one item, and **dictionaries**, which let you look up a value by its name, the way you look up a word and find its meaning.

## Yesterday, today, tomorrow

- **Last week:** searching and sorting: binary search, selection sort, bubble sort, and two lists kept in step through every swap.
- **Today:** **tuples**; returning two values from a function; **dictionaries**: keys and values, looking up, adding, changing, deleting, looping.
- **Tomorrow:** **counting** with dictionaries, and **tables**: lists inside lists.

## Our story: Two Guls (Programming, Chapter 56)

On Monday, Sir Rahim came into class with Zarak's drawing in one hand and a fat English-Urdu dictionary in the other.

"Zarak showed me this on Saturday," he said, and held up the page with the slanting lines. "Two lists, names and prices. Someone adds a name to one end and a price to the other end, and every line goes wrong. Who has seen something like this?"

Half the class put their hands up. Everyone had written parallel lists in Week 9. Everyone had got them muddled at least once.

Sir Rahim opened the dictionary at random. "*Mountain.* What's next to it?"

"The meaning," said Imran. "*Pahar.*"

"Is the meaning on a different page? In a different book?"

"No, sir. It's right next to the word."

"So you can't get them muddled. You look up the word, and the meaning is **there**. Python has exactly this. It's called a **dictionary**. You look up a **key**," he tapped *mountain*, "and you get its **value**," he tapped *pahar*.

Imran was frowning. "Sir, but a dictionary only works if every word is different. What if two things have the same name?"

"Then you have a problem," said Sir Rahim. "Python's dictionary allows each key **only once**."

On the walk to Ustad Gul's stall, Imran was still thinking about it. "In my village there are two Guls," he said. "Gul the tailor and Gul who drives the van. Nobody ever mixes them up. We just say Gul *darzi* and Gul *driver*."

"And Baba has a sheep called Gul," said Zarak. "And Ustad Gul makes the tea."

Ustad Gul looked up from his kettle. "What about me?"

"Nothing, Ustad-ji. We're trying to decide which Gul you are."

Ustad Gul poured two teas. "I'm the one who's owed sixty rupees," he said, and that settled it.

> **Big question for you:** In a dictionary, every key must be different, so that it points to one thing only. People solve the same problem with nicknames, fathers' names, villages and jobs: *Gul darzi*, *Gul driver*. What makes **you** you, among all the people with your name? Is it your name, your family, your work, or something else?

---

## Today's goals

1. Make a **tuple**, read its items, and **unpack** it into variables.
2. Return **two values** from a function.
3. Keep names and prices together in a **list of tuples**.
4. Make a **dictionary**; look up, add, change and delete with keys.
5. Loop over a dictionary with `for`, `.items()`, `.keys()` and `.values()`.
6. Rewrite Uncle's price list as **one** dictionary.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `prices = {"cable": 250, "mouse": 600}` and `for name, price in prices.items():`

---

## Part 1: Tuples

A **tuple** **[N1]** is like a list, but with **round** brackets, and it **can't be changed** (it's immutable **[N2]**, like a string):

```python
item = ("Cable", 250)
print(item[0], item[1])    # Cable 250
print(len(item))           # 2
item[1] = 300              # TypeError: 'tuple' object does not support item assignment
```

Why would you want something you can't change? Because some things **belong together** and should stay together: a name and its price, a date (day, month, year), a point on a map (x, y). A tuple says: "These go together. Don't pull them apart."

### Unpacking

You can take a tuple apart into separate variables in one line. This is called **unpacking** **[N3]**:

```python
name, price = item
print(name)      # Cable
print(price)     # 250
```

The number of variables on the left must match the number of items in the tuple.

### Returning two values

Until now, a function could `return` only one thing. With a tuple, it can return two (or more):

```python
def smallest_and_biggest(nums):
    return min(nums), max(nums)


low, high = smallest_and_biggest([7, 2, 9, 4])
print(low, high)      # 2 9
```

`return min(nums), max(nums)` returns the tuple `(2, 9)`, and `low, high = ...` unpacks it.

### The quickest swap in the world

Remember the three-cup swap with `temp`? Python has a shortcut, using tuples:

```python
a = 5
b = 8
a, b = b, a
print(a, b)     # 8 5
```

The right side makes the tuple `(8, 5)` **first**, and then unpacks it into `a` and `b`. Real Python programmers swap like this. (But you still needed to learn the `temp` way, because most other languages don't have this shortcut.)

---

## Part 2: A list of tuples

Now Uncle's problem can be solved. Instead of two lists, keep **one** list, where each item is a `(name, price)` tuple:

```python
products = [("Charger", 900), ("Cable", 250), ("Mouse", 600)]

for name, price in products:
    print(f"{name:10} Rs {price}")
```

```
Charger    Rs 900
Cable      Rs 250
Mouse      Rs 600
```

The `for` loop unpacks each tuple as it goes. And now, when you sort, each name **moves with** its price, because they're one item:

```python
products.sort()
print(products)          # [('Cable', 250), ('Charger', 900), ('Mouse', 600)]
print(products[1][0], products[1][1])    # Charger 900
```

(Tuples are sorted by their **first** item, the name. `products[1][0]` means "item 1 of the list, then item 0 of that tuple".)

> 💭 **Pause and think:** With two lists, keeping a name with its price was **your** job, on every line of code. With a list of tuples, it's the **data's** job: the name and price can't come apart, whatever you do. Good design moves the work from "always remember to..." to "it can't go wrong". Where else could a better design take away the need to remember?

---

## Part 3: Dictionaries

A list of tuples keeps things together. But finding the price of `Mouse` still means **searching** the list. A **dictionary** **[N4]** goes further: you look up a value directly by its **key** **[N5]**.

```python
prices = {"Charger": 900, "Cable": 250, "Mouse": 600, "Headphones": 1200}
```

- Curly brackets `{ }`.
- Each entry is `key: value`, separated by commas.
- Here the keys are product names, and the values are prices.

### Looking up

```python
print(prices["Cable"])      # 250
print(prices["cable"])      # KeyError: 'cable'
```

Square brackets with the **key** (not an index number). If the key isn't there, Python stops with a **`KeyError`**. And keys are exact: `"cable"` and `"Cable"` are different keys.

To check first, use `in`. It looks at the **keys**:

```python
print("Mouse" in prices)    # True
print("Phone" in prices)    # False
print(250 in prices)        # False: 250 is a value, not a key
```

Or use `.get(key, default)`, which gives the value if the key is there, and the **default** if it isn't. No crash:

```python
print(prices.get("Mouse", 0))    # 600
print(prices.get("Phone", 0))    # 0
```

### Adding, changing, deleting

```python
prices["Smart Watch"] = 3500    # a new key: ADDS it
prices["Charger"] = 950         # an existing key: CHANGES its value
del prices["Mouse"]             # DELETES the key and its value
print(prices)
print(len(prices))
```

```
{'Charger': 950, 'Cable': 250, 'Headphones': 1200, 'Smart Watch': 3500}
4
```

The same line, `prices[key] = value`, adds **or** changes: if the key is new, it's added; if it's already there, its value is replaced. That's why every key appears **only once**.

Look at Uncle's Smart Watch now: **one line**, the name and the price together. It's impossible to add the name at one end and the price at the other.

An empty dictionary is `{}`. You can start with one and add keys as you go, just like starting with `[]` and appending.

---

## Part 4: Looping over a dictionary

A `for` loop over a dictionary gives you the **keys**, in the order they were added:

```python
for name in prices:
    print(name, prices[name])
```

To get the key **and** the value together, use `.items()`, which gives `(key, value)` tuples, and unpack them:

```python
for name, price in prices.items():
    print(f"{name:12} Rs {price:6,}")
```

```
Charger      Rs    950
Cable        Rs    250
Headphones   Rs  1,200
Smart Watch  Rs  3,500
```

And two more:

```python
print(list(prices.keys()))        # ['Charger', 'Cable', 'Headphones', 'Smart Watch']
print(sum(prices.values()))       # 5900
print(max(prices.values()))       # 3500
```

- `.keys()` gives the keys; `.values()` gives the values. `sum`, `max`, `min` and `len` work on them, just like on lists.
- `sorted(prices)` gives a **list** of the keys in order: perfect for printing a dictionary alphabetically.

```python
for name in sorted(prices):
    print(name)          # Cable, Charger, Headphones, Smart Watch
```

**Which is the cheapest product?** `min(prices.values())` gives 250, but not the **name**. For the name, use "smallest so far" (Week 5), remembering the key:

```python
cheapest = ""
for name, price in prices.items():
    if cheapest == "" or price < prices[cheapest]:
        cheapest = name
print("Cheapest:", cheapest)      # Cheapest: Cable
```

---

## Part 5: Uncle's prices, the new way

Save as `Programming\Week-12\price-check.py`:

```python
# price-check.py: Uncle's prices in one dictionary
# Written by Zarak, Week 12

PRICES = {
    "charger": 900,
    "cable": 250,
    "mouse": 600,
    "headphones": 1200,
    "keyboard": 1500,
    "usb stick": 1100,
    "screen guard": 300,
    "phone cover": 450,
    "power bank": 2800,
    "earbuds": 1800,
    "smart watch": 3500,
}

item = input("Item (or done): ").strip().lower()
while item != "done":
    if item in PRICES:
        print(f"  {item.title()}: Rs {PRICES[item]:,}")
    else:
        print(f"  Sorry, we don't sell '{item}'.")
    item = input("Item (or done): ").strip().lower()

print(f"We sell {len(PRICES)} products.")
```

- A long dictionary can be written one entry per line, inside its brackets. Much easier to read, and to check that every name has its price.
- All the keys are in **small letters**, and we make the user's input small letters too, so `Earbuds`, `EARBUDS` and `earbuds` all work.
- No sorting. No binary search. No search at all: `PRICES[item]` goes **straight** to the answer.

Test: `Earbuds`, `  CABLE `, `phone`, `smart watch`, `done`.

```
Item (or done): Earbuds
  Earbuds: Rs 1,800
Item (or done):   CABLE 
  Cable: Rs 250
Item (or done): phone
  Sorry, we don't sell 'phone'.
Item (or done): smart watch
  Smart Watch: Rs 3,500
Item (or done): done
We sell 11 products.
```

### How does it find it so fast?

Last week, binary search found one item among a million in 20 steps. A dictionary does better: it finds a key in about **one** step, whether it has 10 keys or 10 million.

How? When you put a key in a dictionary, Python turns the key into a number (this is called **hashing** **[N6]**), and that number says **where** to store it. When you look it up later, Python does the same sum again, and goes straight to that place. No searching at all.

It's like Ustad Gul's stall. He doesn't search through his cups to find yours. You always sit on the same bench, so he knows exactly where to put your tea.

> 💭 **Pause and think:** A dictionary is fast because it decides **where** each thing goes at the moment it's stored. Bibi's kitchen works the same way: salt always in the same jar, on the same shelf. Nobody searches for the salt. Is your own space (your bag, your desk, your files on the computer) organised so that you can go straight to things? What would it take?

---

## Summary (read twice)

- **Tuple:** `(a, b)`, round brackets, can't be changed. Use for things that belong together.
- **Unpack:** `name, price = item`. **Return two values:** `return a, b`, then `x, y = f()`. **Swap:** `a, b = b, a`.
- **List of tuples:** `[("Cable", 250), ...]`; `for name, price in products:`; sorting keeps each pair together.
- **Dictionary:** `{key: value, ...}`. Look up with `d[key]` (`KeyError` if missing), or `d.get(key, default)`.
- `key in d` checks the **keys**. `d[key] = value` adds **or** changes. `del d[key]` deletes. `len(d)` counts.
- Each key appears **once**. Keys are exact: `"Cable"` is not `"cable"`.
- **Loops:** `for k in d:` (keys); `for k, v in d.items():` (both); `d.values()`; `sorted(d)` (keys in order).
- Dictionaries find a key in about **one** step, by hashing.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Made a tuple; saw the `TypeError`; unpacked it.
- [ ] Wrote `smallest_and_biggest` returning two values; swapped with `a, b = b, a`.
- [ ] Looped over a list of tuples, and sorted it.
- [ ] Made a dictionary; looked up, added, changed, deleted; saw a `KeyError`; used `.get`.
- [ ] Looped with `for`, `.items()`, `.values()`, `sorted()`; found the cheapest name.
- [ ] Wrote and tested `price-check.py`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Print the whole dictionary when you're confused.** If a lookup gives a `KeyError` you don't understand, add `print(prices)` just before it. Nine times out of ten, you'll see the problem at once: a capital letter, a space at the end of a key, or a key that was never added. Look at the real data, not the data you **think** you have.

## Study tip

**Find dictionaries in real life.** A menu (dish → price). A phone's contacts (name → number). A class register (roll number → name). A timetable (day → subject). This evening, find three dictionaries around you and write each one in your notebook in Python: `{"chai": 60, "paratha": 80}`. Ask for each: what is the **key**, and is it really unique?

---

## Revision questions

1. What is the difference between a list and a tuple? Give one example of data that suits a tuple.
2. What does `a, b = b, a` do? How does it work?
3. Write a function `min_max_avg(nums)` that returns three values: the smallest, the biggest and the average.
4. `d = {"a": 1, "b": 2}`. What do `d["b"]`, `d.get("c", 0)`, `"a" in d` and `1 in d` give?
5. What happens if you run `d["a"] = 5` on the dictionary in Question 4? And `d["z"] = 9`?
6. Why must every key in a dictionary be different?
7. Why is a dictionary a better way to store Uncle's prices than two parallel lists? Give two reasons.

## Homework

1. Write `phone-book.py`: a dictionary of 5 names and phone numbers (made up). Ask for a name (any capitals). Print the number, or `Not in my book`. Then ask: `Add them? (y/n)`. If `y`, ask for the number and add it. Repeat until the user types `done`, and finally print the whole book in alphabetical order.
2. Write `translate.py`: a dictionary of 8 English words and their Urdu or Pashto meanings (`"water": "pani"`, `"star": "sitara"`...). Ask for an English sentence, and print it with every word you know translated, and every other word left as it is. Test: `The STAR over the river` → `the sitara over the darya`. (Hint: `split`, then `.get(word, word)`, then `join`.)

---

## Connections: how today links to everything else

- **Week 9:** parallel lists: today's tuples and dictionaries replace them.
- **Week 10:** strings are immutable, and so are tuples. `.lower()` and `.strip()` make dictionary keys match.
- **Week 11:** binary search needs about 20 steps for a million items; a dictionary needs about one.
- **ICT Week 12:** DNS, the internet's phone book: you give it a website's name (the key) and it gives back the IP address (the value). A giant dictionary.
- **Tomorrow:** counting with dictionaries (how many times each word appears), and tables made of lists inside lists.
- **Data Structures and Algorithms (later):** how hashing really works inside, and what happens when two keys land in the same place.

## End of Programming, Chapter 56

That evening, Zarak rewrote Uncle's `products.py` with a dictionary.

The old version had two lists, a `swap` function, two sorting functions and a binary search. The new version had **one** dictionary, and the lookup was one line: `PRICES[item]`.

He showed it to Uncle. "Chacha, now, to add the smart watch, you write one line. Name and price, together. You can't put them in different places, even if you try."

Uncle put on his glasses and typed, very slowly, at the bottom of the dictionary:

`"smart watch": 3500,`

He pressed F5 and typed `smart watch`. `Smart Watch: Rs 3,500`. Then `earbuds`. `Earbuds: Rs 1,800`. Correct.

Uncle sat back. "Last week you needed all those sorts. This week, nothing?"

"Last week I learned how searching **works**, Chacha. This week I learned how to not need it."

Uncle laughed. "Like my father," he said. "He did all his sums in his head for forty years. Then he bought a calculator, and said, 'Now I know what it's doing for me.'"

---

## A word for you before you sleep

Today you met the dictionary, one of the most useful tools in all of programming. Websites, banks, games, and every app on a phone use dictionaries (sometimes called *maps* or *hash tables*) thousands of times a second. And the idea behind it is as old as Bibi's kitchen: decide where each thing belongs when you put it away, and you'll never need to search for it again.

---

## Notes (hard words explained)

- **[N1] Tuple:** a group of values in round brackets, like `("Cable", 250)`. Like a list, but it can't be changed after it's made.
- **[N2] Immutable:** cannot be changed. Strings and tuples are immutable; lists and dictionaries are not.
- **[N3] Unpacking:** taking the items of a tuple (or list) out into separate variables in one line: `name, price = item`.
- **[N4] Dictionary:** a collection of `key: value` pairs. You look up a value by its key, like looking up a word to find its meaning.
- **[N5] Key:** the "name" you look something up by in a dictionary. Each key appears only once. The thing you find is its **value**.
- **[N6] Hashing:** turning a key into a number that tells the computer where to store it, so it can go straight there later, without searching.
