# Programming Week 2, Day 3: Lab 2: The Shop Receipt Calculator

**Type:** Lab (guided program, step by step)
**Time:** about 1 hour 30 minutes to 2 hours
**You need:** Thonny, your `Programming\Week-02` folder, notebook, a pen, a calculator (for checking by hand), a USB stick

---

## Hello, programmer

Today you'll build your first **useful** program: a receipt calculator for Uncle's shop. It asks for the customer's name, three items with their prices and quantities, and a discount. Then it calculates every line, the subtotal, the discount, the total, and the change, and prints a neat receipt.

Real shops use programs just like this every day. By the end of today, you'll have written one.

## Yesterday, today, tomorrow

- **Yesterday:** data types, `input`, `int()`, `float()`, f-strings, `round()`.
- **Today (Lab 2):** a receipt calculator, with input, process and output, and **testing** it properly.
- **Tomorrow:** 25 practice exercises on variables, types and input.

## Our story: The paper receipt (Programming, Chapter 8)

Every evening, Uncle writes the day's sales in a fat notebook. For each customer, he writes the items, multiplies the prices, adds them up, and writes the total. Then he does the change in his head. He's fast. But at the end of a long day, with the generator roaring and three customers waiting, he makes mistakes.

Last Thursday, Hamid Sahib bought two chargers, three cables and one pair of earphones, with a 10% discount because he's a regular customer. Uncle's notebook said Rs 1,700. When Zarak checked it on his phone calculator, it should have been Rs 1,800.

"A hundred rupees," Uncle said. "Gone. Because I was tired."

"A computer is never tired," said Zarak.

"A computer is never tired," Uncle said, "but your Sir Rahim says it's stupid. Can a stupid machine do my receipts?"

"If I tell it **exactly** what to do," said Zarak, "it will do it exactly. Every time. Even at ten at night."

Uncle pulled out a stool. "Then show me."

> **Big question for you:** Uncle is clever but gets tired. The computer is stupid but never tires. In what kinds of work is it better to be clever, and in what kinds is it better to never get tired? What should we give to machines, and what should we keep for people?

---

## Today's goals

1. Plan a program with **IPO** before coding.
2. Use `input` with `int()` and `float()` for numbers.
3. Do calculations with clearly named variables.
4. Print a neat receipt with **f-strings** and `round()`.
5. **Test** the program with planned test cases, and compare with answers worked out by hand.
6. Find the program's **weaknesses**, and write them down for later weeks.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `price1 = int(input("Item 1 price (Rs): "))`

---

## Part 1: Plan with IPO (15 minutes)

In your notebook, draw three boxes side by side: **INPUT**, **PROCESS**, **OUTPUT**. Fill them in:

| INPUT (what the user types) | PROCESS (what Python calculates) | OUTPUT (what the receipt shows) |
|---|---|---|
| customer name | each line total = price × quantity | shop name, customer name |
| item 1: name, price, quantity | subtotal = the three line totals added | each item, with its line total |
| item 2: name, price, quantity | discount = subtotal × percent ÷ 100 | subtotal |
| item 3: name, price, quantity | total = subtotal − discount | discount |
| discount percent | change = paid − total | total |
| amount paid | | change |

Then decide the **type** of each input:

| Input | Type | Why |
|---|---|---|
| customer name, item names | `str` | text |
| prices | `int` | Uncle's prices are whole rupees |
| quantities | `int` | you can't buy 2.5 chargers |
| discount percent | `float` | it might be 7.5% |
| amount paid | `int` | whole rupees |

### Plan your tests **before** you code

Professional programmers decide how they'll **test** a program before they write it. Work out these answers **by hand** in your notebook:

**Test 1: Hamid Sahib.** Charger, Rs 500, 2. USB cable, Rs 200, 3. Earphones, Rs 400, 1. Discount 10%. Paid Rs 2,000.

| | By hand |
|---|---|
| Charger line | |
| Cable line | |
| Earphones line | |
| Subtotal | |
| Discount | |
| Total | |
| Change | |

**Test 2: Imran.** SIM pin, Rs 20, 1. Mobile cover, Rs 350, 1. Charger, Rs 500, 1. No discount (0%). Paid Rs 1,000.

Work out the subtotal, total and change.

---

## Part 2: Settings and input (20 minutes)

1. Thonny: **File → New**, save as `Programming\Week-02\receipt.py`.
2. Type the first part:

```python
# receipt.py: Uncle's shop receipt calculator
# Written by Zarak, Week 2

# ----- Settings -----
shop_name = "ZARAK COMPUTER & MOBILE SHOP"

# ----- Input -----
customer = input("Customer name: ")
print()
item1 = input("Item 1 name: ")
price1 = int(input("Item 1 price (Rs): "))
qty1 = int(input("Item 1 quantity: "))
print()
```

3. **Ctrl + S**, **F5**. Answer the 4 questions with Test 1's data. Nothing is printed yet, and that's fine. You're checking that the questions work, with **no errors**.

4. Now add items 2 and 3, and the discount. They follow exactly the same pattern as item 1, with `2` and `3` in the names:

```python
item2 = input("Item 2 name: ")
price2 = int(input("Item 2 price (Rs): "))
qty2 = int(input("Item 2 quantity: "))
print()
item3 = input("Item 3 name: ")
price3 = int(input("Item 3 price (Rs): "))
qty3 = int(input("Item 3 quantity: "))
print()
discount_percent = float(input("Discount (%): "))
```

5. Save and run again. Answer all 11 questions. Still no output. Still no errors? Good.

> 💭 **Pause and think:** Items 1, 2 and 3 are the same three lines, copied, with a different number. What if a customer buys **20** items? Would you write 60 lines? Write your answer in your notebook. (You'll learn the real solution, **lists** and **loops**, in Weeks 6 and 9. For now, notice the problem.)

---

## Part 3: Process (15 minutes)

Add the calculations below the inputs:

```python
# ----- Process -----
total1 = price1 * qty1
total2 = price2 * qty2
total3 = price3 * qty3
subtotal = total1 + total2 + total3
discount = subtotal * discount_percent / 100
grand_total = subtotal - discount
```

Read each line out loud, in English: "total one **gets** price one times quantity one". Each variable name says what it holds. (We use `grand_total` because `total1`, `total2`, `total3` are already taken, and plain `total` could be confused with them.)

No output yet. Save and run once to check for errors.

---

## Part 4: Output: the receipt (20 minutes)

Add:

```python
# ----- Output -----
print()
print("=" * 36)
print(f"  {shop_name}")
print("=" * 36)
print(f"Customer: {customer}")
print("-" * 36)
print(f"{item1}: {qty1} x Rs {price1} = Rs {total1}")
print(f"{item2}: {qty2} x Rs {price2} = Rs {total2}")
print(f"{item3}: {qty3} x Rs {price3} = Rs {total3}")
print("-" * 36)
print(f"Subtotal: Rs {subtotal}")
print(f"Discount ({discount_percent}%): Rs {round(discount, 2)}")
print(f"TOTAL: Rs {round(grand_total, 2)}")
print("=" * 36)
```

Then the payment, **after** the receipt (because in a real shop, the customer sees the total first, then pays):

```python
# ----- Payment -----
paid = int(input("Amount paid (Rs): "))
change = paid - grand_total
print(f"Change: Rs {round(change, 2)}")
print("Thank you! Come again.")
```

Save. Run it with **Test 1**. The end of the output should be:

```
====================================
  ZARAK COMPUTER & MOBILE SHOP
====================================
Customer: Hamid Sahib
------------------------------------
Charger: 2 x Rs 500 = Rs 1000
USB cable: 3 x Rs 200 = Rs 600
Earphones: 1 x Rs 400 = Rs 400
------------------------------------
Subtotal: Rs 2000
Discount (10.0%): Rs 200.0
TOTAL: Rs 1800.0
====================================
Amount paid (Rs): 2000
Change: Rs 200.0
Thank you! Come again.
```

Notice `10.0%` and `200.0`: the discount percent is a `float` (because we used `float()`), and anything calculated with a float is a float. It's correct, just not beautiful. (In Week 3 you'll learn how to control decimal places exactly.)

**Rs 1,800**, not 1,700. The computer got Hamid Sahib's receipt right.

---

## Part 5: Test it properly (15 minutes)

Run the program **three** times, once for each test. Fill in the table:

| Test | Your hand answer (total / change) | Program's answer | Match? |
|---|---|---|---|
| 1. Hamid Sahib | | | |
| 2. Imran | | | |
| 3. Your own: invent a customer with 3 items and a **7.5%** discount | | | |

For Test 2 you should get a subtotal of **870**, total **870.0**, and change **130.0**.

### Now try to break it

Run it again and try each of these. Write what happens in your notebook:

1. For a price, type `five hundred` (in words).
2. For a quantity, type `2.5`.
3. For the amount paid, type **less** than the total (for example, 500 for Test 1).
4. For a quantity, type `0`.
5. For a quantity, type `-3`.

Some of these crash with a `ValueError` (which ones?). Some don't crash, but give a **silly** answer: a **negative** change, or an item that costs Rs 0, or Rs −1,500. The program can't tell the difference between sensible and silly numbers. It just calculates.

Make a list in your notebook called **"Receipt program: to fix later"**:

| Problem | Week that will fix it |
|---|---|
| Crashes if the user types words | Week 14 (exceptions) |
| Gives negative change if paid is too little | Week 4 (`if`: "Not enough money!") |
| Allows quantity 0 or negative | Weeks 4 and 5 (checking input) |
| Only 3 items, with copied code | Weeks 6 and 9 (loops and lists) |
| Decimals like `200.0` look untidy | Week 3 (formatting) |

This list is not a failure. It's a **map** of the next 12 weeks.

---

## Part 6: Back up (5 minutes)

1. `receipt.py` saved in `Programming\Week-02`.
2. Copy `Week-02` to your USB stick.
3. Copy Test 1's receipt neatly into your notebook. If you can, show Uncle (or any shopkeeper you know) and ask: "What else would you want on this receipt?"

---

## Extension challenges

1. **Date:** add an `input` for the date, and print it on the receipt under the customer's name.
2. **Items count:** print how many items were bought in total (`qty1 + qty2 + qty3`).
3. **Savings message:** at the bottom, print `You saved Rs ... today!`, using the discount.
4. **Tax:** add GST at 17% **after** the discount. Print the GST and the new total. (For Test 1: GST = 306.0, total = 2106.0.)

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | IPO plan and input types written in the notebook |
| 1 | Test 1 and Test 2 answers worked out **by hand** before coding |
| 2 | All inputs work, with `int()` and `float()` used correctly |
| 2 | All calculations correct, with clear variable names |
| 2 | The receipt prints neatly with f-strings; Test 1 gives Rs 1800.0 and change 200.0 |
| 1 | Test table filled in, including your own Test 3 |
| 1 | "Try to break it" results and the "to fix later" list |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] IPO plan, input types and hand answers in my notebook, **before** coding.
- [ ] Built the program in 4 parts, running after each.
- [ ] Test 1 gives a total of Rs 1800.0 and change Rs 200.0.
- [ ] All 3 tests match my hand answers.
- [ ] Tried all 5 "break it" inputs and wrote the results.
- [ ] Wrote the "to fix later" list.
- [ ] Backed up `Week-02`.
- [ ] (Extra) At least one extension challenge.

## Skill tip

**Plan the tests before the code.** If you work out the right answer by hand **first**, you can't fool yourself later. When the program says 1800 and your notebook says 1800, you know it works. If you only check after, it's too easy to think "yes, that looks about right".

## Study tip

**Explain your code to a rubber duck.** Programmers have a famous trick: when stuck, they explain their code, line by line, out loud, to a toy duck on their desk (or a cup, or a sheep!). Halfway through explaining, they usually find the mistake themselves. Try it today with one part of your receipt program.

---

## Connections: how today links to everything else

- **ICT Week 1:** IPO, now as the three sections of a real program.
- **ICT (spreadsheets, Week 9, coming):** Uncle's accounts in Excel will do the same calculations in cells.
- **Yesterday:** `int(input())`, `float(input())`, f-strings and `round()`.
- **Week 3:** formatting numbers (no more `200.0`), and planning with pseudocode and flowcharts.
- **Week 4:** `if`: "Not enough money!"
- **Weeks 6, 9, 12:** loops, lists and dictionaries: a receipt for any number of items.

## End of Programming, Chapter 8

On Sunday, Zarak installed Thonny on the old computer in the corner of Uncle's shop and typed in his program from the lab. Uncle sat on the stool behind him and watched him type Hamid Sahib's order, and the receipt appear.

**TOTAL: Rs 1800.0**

Uncle took out his fat notebook, found last Thursday's page, crossed out 1,700 and wrote 1,800 in red. "I'll tell Hamid Sahib he owes me a hundred," he said. Then he paused. "No. It was my mistake, not his. I'll let it go."

He looked at the screen again. "Can it also do my stock? How many chargers are left? Which ones sell best?"

"Not yet," said Zarak. "But it's on my list." He showed Uncle the page: **Receipt program: to fix later.**

Uncle read it slowly. Week 4, Week 6, Week 9, Week 12, Week 14.

"You've planned your whole year on one page," he said.

"Sir Rahim says every big program is a small program that kept growing."

Uncle stood up and put on his chaddar. "Like a shop," he said. "Mine started with one box of SIM cards on a table."

---

## A word for you

Today you built something real: a program that a real shop could use tomorrow. And you did something even more important: you **tested** it like a professional, you tried to break it, and you wrote down honestly what it can't do yet. Knowing the limits of your own work isn't weakness. It's the beginning of making it better.
