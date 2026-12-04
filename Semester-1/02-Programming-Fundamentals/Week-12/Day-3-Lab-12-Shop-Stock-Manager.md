# Programming Week 12, Day 3: Lab 12: Uncle's Shop Stock Manager

**Type:** Lab (plan on paper, then guided program)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-12` folder, a pen, notebook, a USB stick

---

## Hello, programmer

Today you build the biggest program of the course so far: a **stock manager** for Uncle's shop. It knows every product's price and how many are on the shelf. It sells (and refuses to sell what isn't there), takes in new stock, adds new products, warns when something is running low, and at the end of the day reports the takings and the best seller.

And it does all of it with **one dictionary**: no parallel lists, nothing to keep in step.

## Yesterday, today, tomorrow

- **Yesterday:** the counting pattern; dictionaries of lists; 2D tables.
- **Today (Lab 12):** plan the data on paper; `stock.py` with six functions and a menu.
- **Tomorrow:** 25 practice exercises on tuples, dictionaries and tables.

## Our story: Sold twice (Programming, Chapter 58)

On Wednesday, Faheem sold the same pair of earbuds twice.

It wasn't really his fault. In the morning, a man asked for earbuds, and Faheem looked on the shelf, found one box, and promised it to him: "Come back after Zuhr, I'll have it ready." At lunchtime, Uncle sold that box to a schoolteacher, not knowing about the promise. At two o'clock the first man came back, and there were no earbuds at all.

He was not happy. Uncle gave him a discount on a cable to calm him down, and when he'd gone, Uncle sat down heavily.

"Every Friday I count the whole shop," he said, "and write it in the notebook. By Wednesday, the notebook is wrong. Things are sold, things arrive, Faheem doesn't know what I sold, I don't know what Faheem sold..."

"The program could know, Chacha," said Zarak. "Every sale, every delivery. Then it's never wrong, and you never need to count on Friday."

Faheem looked uncomfortable. "Does that mean... the program checks **me**? Every sale I make?"

There was a silence. Uncle looked at Faheem for a long moment.

"Beta," he said. "My father kept a notebook of every rupee, for forty years. People thought he didn't trust anybody. Do you know what he told me? 'Records don't protect the shop from honest people. They protect honest people from mistakes.' Today, without a record, who was wrong? You? Me? Nobody knows. With a record, nobody is blamed for something they didn't do."

Faheem thought about it, and nodded slowly.

> **Big question for you:** Uncle's father said records "protect honest people from mistakes". But records can also be used to watch and control people. When is keeping a record about someone fair and helpful, and when does it become unfair? Who should be allowed to see the record?

---

## Today's goals

1. Plan a program's **data** on paper before writing code.
2. Store each product's price and quantity in a **dictionary of lists**.
3. Write functions that read and change the dictionary: show, sell, restock, low stock, stock value.
4. Use the **counting pattern** to record sales and find the best seller.
5. Check every input, so the shop never sells what it hasn't got.
6. Build and test a six-choice menu.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `stock[name][1] -= how_many` and `sold[name] = sold.get(name, 0) + how_many`

---

## Part 1: Plan on paper (15 minutes)

Big programs start with the **data**, not the code. In your notebook, draw Uncle's stock as a box with two columns: **key** on the left, **value** on the right.

| Key (product) | Value: [price, quantity] |
|---|---|
| charger | [900, 5] |
| cable | [250, 12] |
| mouse | [600, 2] |
| headphones | [1200, 4] |
| keyboard | [1500, 1] |
| usb stick | [1100, 6] |
| screen guard | [300, 20] |
| phone cover | [450, 15] |
| power bank | [2800, 3] |
| earbuds | [1800, 0] |

Then draw a second, empty box called `sold`: today's sales, product → how many sold.

Now answer these on paper, using your drawing. Point at the boxes as you go:

1. How do you get the **price** of a mouse? (`stock["mouse"][0]`)
2. How many keyboards are there?
3. A customer buys 3 cables. Which number in the drawing changes, and to what? What do you write in `sold`?
4. 10 earbuds arrive. What changes?
5. A new product arrives: 2 smart watches at Rs 3,500. What new row do you draw?
6. Which products have **3 or fewer** left?

When you can answer all six by pointing, you understand the program. The code just writes down what your finger did.

---

## Part 2: The data and the stock list (20 minutes)

Save as `Programming\Week-12\stock.py`. The functions go at the top, and the data and menu at the bottom (Part 6).

```python
# stock.py: Uncle's shop stock manager
# Written by Zarak, Week 12

LOW_STOCK = 3      # this many or fewer: time to order more


def show_stock(stock):
    """Print every product in A-Z order with its price and quantity."""
    print(f"  {'Product':14}{'Price':>8}{'Qty':>6}")
    for name in sorted(stock):
        price, qty = stock[name]
        note = ""
        if qty == 0:
            note = "  OUT"
        elif qty <= LOW_STOCK:
            note = "  low"
        print(f"  {name.title():14}{price:8,}{qty:6}{note}")
```

- `sorted(stock)` gives the keys in A–Z order, so the list is easy to read.
- `price, qty = stock[name]` unpacks the `[price, quantity]` list into two clear names.
- The headings use `:>8` and `:>6` to sit on the right, over the numbers (Day 2).
- `LOW_STOCK` is a **constant** (Week 3): if Uncle decides "low" means 5, you change one line.

(You'll see `Usb Stick` instead of `USB Stick`: `.title()` doesn't know about initials. Uncle says he can live with it.)

---

## Part 3: Selling (25 minutes)

First, a helper to ask for a quantity safely, using Week 10's `isdigit`:

```python
def ask_whole(prompt):
    """Ask until the user types a whole number of 1 or more; return it."""
    text = input(prompt).strip()
    while not text.isdigit() or int(text) < 1:
        print("  Please type a whole number, 1 or more.")
        text = input(prompt).strip()
    return int(text)
```

(Remember Week 10: `or` stops early. If `text` isn't digits, `int(text)` is never tried, so there's no crash.)

Now the sale itself:

```python
def sell(stock, sold, name, how_many):
    """Take how_many of name out of stock, record the sale in sold,
    and return the money for it."""
    stock[name][1] -= how_many
    sold[name] = sold.get(name, 0) + how_many
    return stock[name][0] * how_many
```

Three lines, and each one matches a finger movement from Part 1:

1. The quantity in `stock` goes **down**.
2. The count in `sold` goes **up** (the counting pattern, adding `how_many` instead of 1).
3. The money is price × how many.

Notice that `sell` doesn't check anything: it trusts that the product exists and that there's enough. The **checking** happens in the menu, before `sell` is called (Part 6). Keeping "check" and "do" apart makes each part simpler.

> 💭 **Pause and think:** `sell` changes the `stock` and `sold` dictionaries that were passed to it, and those changes are seen outside the function. Dictionaries, like lists, are **shared** (Week 9). That's exactly what we want here. But it's also why you must be careful: a function that changes a shared dictionary by mistake can damage data far away. When you hand someone your notebook, do you expect it back unchanged?

---

## Part 4: Reports (20 minutes)

```python
def low_stock(stock):
    """Return a list (A-Z) of the products with LOW_STOCK or fewer left."""
    result = []
    for name in sorted(stock):
        if stock[name][1] <= LOW_STOCK:
            result.append(name)
    return result


def stock_value(stock):
    """Return the total value of everything on the shelves."""
    total = 0
    for name, info in stock.items():
        price, qty = info
        total += price * qty
    return total


def day_report(stock, sold):
    """Print what was sold today, the takings, and the best seller."""
    if len(sold) == 0:
        print("  Nothing sold yet today.")
        return
    takings = 0
    best = ""
    for name in sorted(sold):
        money = stock[name][0] * sold[name]
        takings += money
        print(f"  {name.title():14}{sold[name]:4} sold   Rs {money:7,}")
        if best == "" or sold[name] > sold[best]:
            best = name
    print(f"  Takings today: Rs {takings:,}")
    print(f"  Best seller: {best.title()} ({sold[best]} sold)")
```

- `low_stock` is a **filter** (Week 9) over a dictionary.
- `stock_value` adds price × quantity for every product.
- `day_report` uses **two** dictionaries together: `sold` says **how many**, `stock` says the **price**. It also finds the best seller with "biggest so far".
- A plain `return` (with nothing after it) just leaves the function early. Here: nothing sold, nothing more to say.

---

## Part 5: Adding stock

There's no new function here: restocking is short enough to go straight into the menu (next part). Look at its two cases:

```python
        if name in stock:
            stock[name][1] += how_many           # a product we know: more of it
        else:
            price = ask_whole(f"New product! Price of {name.title()}: ")
            stock[name] = [price, how_many]      # a new product: a new key
```

That last line is the line Uncle got wrong last week, with two lists. Here, the name, the price and the quantity go in **together**, in one line. It can't go wrong.

---

## Part 6: The data and the menu (20 minutes)

```python
# ----- Main program -----
stock = {
    "charger": [900, 5],
    "cable": [250, 12],
    "mouse": [600, 2],
    "headphones": [1200, 4],
    "keyboard": [1500, 1],
    "usb stick": [1100, 6],
    "screen guard": [300, 20],
    "phone cover": [450, 15],
    "power bank": [2800, 3],
    "earbuds": [1800, 0],
}
sold = {}

while True:
    print()
    print("1. Show stock   2. Sell   3. Restock or new product")
    print("4. Low stock    5. Day report   6. Close the shop")
    choice = input("Choice: ").strip()

    if choice == "1":
        show_stock(stock)

    elif choice == "2":
        name = input("Product: ").strip().lower()
        if name not in stock:
            print(f"  We don't sell '{name}'.")
        elif stock[name][1] == 0:
            print(f"  Sorry, {name.title()} is out of stock.")
        else:
            how_many = ask_whole("How many? ")
            if how_many > stock[name][1]:
                print(f"  Only {stock[name][1]} left. Sale cancelled.")
            else:
                money = sell(stock, sold, name, how_many)
                print(f"  Sold {how_many} {name.title()}: Rs {money:,}")

    elif choice == "3":
        name = input("Product: ").strip().lower()
        how_many = ask_whole("How many arrived? ")
        if name in stock:
            stock[name][1] += how_many
        else:
            price = ask_whole(f"New product! Price of {name.title()}: ")
            stock[name] = [price, how_many]
        print(f"  {name.title()}: now {stock[name][1]} in stock.")

    elif choice == "4":
        low = low_stock(stock)
        if len(low) == 0:
            print("  Everything is well stocked.")
        else:
            for name in low:
                print(f"  {name.title()}: {stock[name][1]} left")

    elif choice == "5":
        day_report(stock, sold)
        print(f"  Stock on the shelves: Rs {stock_value(stock):,}")

    elif choice == "6":
        print("End of the day:")
        day_report(stock, sold)
        print("Khuda hafiz!")
        break

    else:
        print("Please choose 1 to 6.")
```

Look at choice 2: **three checks** before a sale. Is it a product we sell? Is there any left? Is there **enough**? Only then is `sell` called. Faheem's double-sold earbuds can't happen: the program always knows exactly how many are on the shelf.

### Test it

Do these **in order**, and tick each one:

| Step | Choice | Type | Expected |
|---|---|---|---|
| 1 | 5 | | `Nothing sold yet today.` and `Stock on the shelves: Rs 42,750` |
| 2 | 1 | | 10 products A–Z; Earbuds `OUT`; Keyboard, Mouse, Power Bank `low` |
| 3 | 2 | `Cable`, `3` | `Sold 3 Cable: Rs 750` |
| 4 | 2 | `earbuds` | `Sorry, Earbuds is out of stock.` |
| 5 | 2 | `mouse`, `5` | `Only 2 left. Sale cancelled.` |
| 6 | 2 | `phone` | `We don't sell 'phone'.` |
| 7 | 2 | `mouse`, `two`, `0`, `2` | asks again twice, then `Sold 2 Mouse: Rs 1,200` |
| 8 | 2 | `CABLE`, `1` | `Sold 1 Cable: Rs 250` |
| 9 | 4 | | Earbuds 0, Keyboard 1, Mouse 0, Power Bank 3 |
| 10 | 3 | `earbuds`, `10` | `Earbuds: now 10 in stock.` |
| 11 | 3 | `smart watch`, `2`, `3500` | `Smart Watch: now 2 in stock.` |
| 12 | 2 | `smart watch`, `1` | `Sold 1 Smart Watch: Rs 3,500` |
| 13 | 5 | | Cable 4 sold Rs 1,000; Mouse 2, Rs 1,200; Smart Watch 1, Rs 3,500; takings **Rs 5,700**; best seller **Cable (4 sold)**; stock on the shelves **Rs 62,050** |
| 14 | 9 | | `Please choose 1 to 6.` |
| 15 | 6 | | the day report again, then `Khuda hafiz!` |

If a number is wrong, use your Part 1 drawing: do the same steps with your finger, and find where the program and your finger disagree.

---

## Part 7: Back up (5 minutes)

Save everything. Copy `Week-12` to your USB. Add `ask_whole` to your `toolbox.py`: you'll want it again.

---

## Extension challenges

1. **Change a price.** Add a choice 7 that asks for a product and a new price, and changes it. Then try this: sell 2 cables, change the cable price to 300, and look at the day report. The takings are now **wrong**! Why? Fix it by keeping a `takings` dictionary of **money** (product → rupees taken), filled in at the moment of each sale.
2. **Remove a product.** Uncle stops selling screen guards. Add a choice that removes a product with `del`, but only if its quantity is 0.
3. **Search by part of a name.** Choice 8: the user types `phone`, and the program lists every product whose name **contains** it (`phone cover`). (Week 10's `in`.)
4. **The week's sales table.** Keep a 2D list `week`, with one row per day and one column per product. At "close the shop", add today's row. Print the table with totals, like Day 2. (The program forgets it all when you close it, of course. That's a problem for next week.)

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Part 1: data drawn on paper; all six questions answered |
| 1 | `show_stock`: A–Z, lined up, with `OUT` and `low` notes |
| 2 | Selling: `sell` changes `stock` and `sold` and returns the money; the three checks in the menu all work (steps 3–8) |
| 1 | `ask_whole` refuses `two` and `0` without crashing |
| 1 | Restock: adds to a known product; asks the price and adds a new key for a new one |
| 2 | Reports: `low_stock`, `stock_value` (Rs 42,750 at the start) and `day_report` (takings Rs 5,700, best seller Cable) |
| 1 | Menu: every test in the table passes, in order |
| 1 | Comments, docstrings, the `LOW_STOCK` constant, layout; backed up |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Drew the `stock` and `sold` dictionaries on paper; answered all six questions by pointing.
- [ ] `show_stock` tested.
- [ ] `ask_whole` and `sell` written; the three sale checks tested.
- [ ] `low_stock`, `stock_value` and `day_report` tested.
- [ ] All 15 test steps passed, in order.
- [ ] Backed up; `ask_whole` added to `toolbox.py`.
- [ ] (Extra) At least one challenge.

## Skill tip

**Check first, then do.** Today's menu checks everything (is it a product? is any left? is there enough?) **before** calling `sell`, and `sell` just does the job. This pattern is everywhere in real programs: a bank checks your balance before it moves the money, not halfway through. Write the checks as a ladder of `if`/`elif`, with the real work in the last `else`, and you'll never half-finish a job.

## Study tip

**Explain your program to its user.** Before you finish, sit with someone (a cousin, a friend, even an imaginary Uncle) and walk them through the menu. Every time they ask "what does this do?" or "what if I type...?", write the question down. Those questions are your next tests, and sometimes your next features. Programs are for people; the people will find what you missed.

---

## Connections: how today links to everything else

- **Days 1 and 2:** dictionaries, unpacking, the counting pattern, `sorted` on keys, `:>8` headings.
- **Week 3:** constants (`LOW_STOCK`). **Week 5:** "biggest so far" for the best seller.
- **Week 9:** filters (`low_stock`); dictionaries are shared, like lists.
- **Week 10:** `isdigit`, `or` stopping early, `.strip().lower()`, `.title()`.
- **Week 11:** the old `products.py`, with its parallel lists, sorts and binary search, has been replaced by one dictionary.
- **Week 13:** **files**: when the laptop is switched off, today's whole stock list is forgotten. Next week, it will be saved and loaded.

## End of Programming, Chapter 58

By evening, `stock.py` was running on the shop laptop. Faheem had sold three phone covers, a cable and a charger, all through the program, and the day report said `Takings today: Rs 2,500`.

Uncle counted the money in the drawer. Rs 2,500.

He counted it again, slowly, as if he didn't believe it. Then he looked at Faheem and smiled. "Correct to the rupee. First time in three years the drawer and the notebook agree on a Wednesday."

Faheem grinned, and Zarak saw that the worry from the morning had completely gone. The record hadn't caught him out. It had **agreed** with him.

Then Uncle reached over and switched off the laptop to save the battery, the way he did every night.

Zarak opened his mouth to say "Wait!", and closed it again. Too late. And he knew what tomorrow morning would bring: the program would start again with five chargers, twelve cables, and no earbuds at all. Every sale of the day, gone, as if it had never happened.

He wrote in his notebook: *The program has a perfect memory, until you switch it off.*

---

## A word for you

Today you built a real business tool: a program that knows a shop's stock, refuses impossible sales, takes in deliveries, warns when things run low, and adds up the day's takings to the rupee. All of it rests on one dictionary and a handful of small functions, each with one clear job. That's how big programs are built: not as one huge piece, but as small, simple pieces that each do one thing well, joined together by clear data.
