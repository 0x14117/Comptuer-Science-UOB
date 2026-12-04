# ICT Week 9, Day 2: Functions, Ranges and Number Formatting

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Excel or Calc, your `first-sheet.xlsx` from yesterday, notebook

---

## Welcome back

Hello again, my friend. Yesterday you wrote `=B2+B3+B4`. That's fine for 3 cells. But Uncle's account book has **300** rows a month. Typing `=B2+B3+B4+...+B301` would take forever. Today you meet **functions**: ready-made formulas that do big jobs with a few letters. You'll also learn to make numbers look right: rupees, percentages, decimals.

## Yesterday, today, tomorrow

- **Yesterday:** cells, addresses, formulas, operators, BODMAS, AutoFill.
- **Today:** **ranges**, the 5 key functions (**SUM, AVERAGE, MIN, MAX, COUNT**), **absolute references** (`$`), and **number formatting**.
- **Tomorrow (Lab 9):** build a full monthly household budget.

## Our story: Uncle's 300 rows (Chapter 42)

Uncle sat at the computer for his first lesson. He had typed a whole month of sales into column B: from B2 all the way down to B301.

"Now how do I add them?" he asked. "Do I type all 300 addresses?"

Zarak smiled. "Just type this: `=SUM(B2:B301)`."

Uncle typed it slowly. Enter. The total appeared at once.

"That's it? Eleven letters for 300 numbers?"

"And for the average sale," Zarak said, "`=AVERAGE(B2:B301)`. For the biggest sale, `=MAX`. The smallest, `=MIN`."

Uncle sat back. "In my whole life, I thought maths was hard work. These people made the hard work into a few short words."

> **Big question for you:** Someone, long ago, wrote the instructions for SUM so that millions of people would never have to add 300 numbers by hand again. They never met any of those people. Is building a tool that saves strangers' time a kind of kindness? What tool would *you* like to build that would save time for people in Buner?

---

## Today's goals

1. Write a **range** like `B2:B10`.
2. Use **SUM, AVERAGE, MIN, MAX, COUNT**.
3. Use **AutoSum** (Σ).
4. Explain **relative** vs **absolute** references, and use `$`.
5. Format numbers as **currency, decimals and percentages**; add borders and widen columns.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, then type these 5 times: `=SUM(B2:B10)` `=AVERAGE(C2:C20)`. (Notice the Shift key for `(`, `)` and `:`.)

---

## Part 1: Ranges

A **range** **[N1]** is a block of cells. Write it as **first cell : last cell**.

| Range | Means |
|---|---|
| `B2:B6` | B2, B3, B4, B5, B6 (5 cells down a column) |
| `A1:E1` | A1, B1, C1, D1, E1 (5 cells across a row) |
| `A1:C3` | a 3 × 3 block: 9 cells |

You can also **select** a range with the mouse (drag), and Excel writes its address for you.

---

## Part 2: The 5 key functions

A **function** **[N2]** is a ready-made formula with a name. It looks like this:

```
=NAME(range)
 │    └── what to work on (inside brackets)
 └── what to do
```

Open a new sheet. Type these **marks of 6 students** in **B2:B7**: `72, 85, 64, 90, 58, 77`. Put the names in A2:A7 (any names you like). Then try:

| Function | What it does | Formula | Result |
|---|---|---|---|
| **SUM** | adds all | `=SUM(B2:B7)` | **446** |
| **AVERAGE** | the mean: sum ÷ how many | `=AVERAGE(B2:B7)` | **74.33…** |
| **MAX** | the biggest | `=MAX(B2:B7)` | **90** |
| **MIN** | the smallest | `=MIN(B2:B7)` | **58** |
| **COUNT** | how many cells have **numbers** | `=COUNT(B2:B7)` | **6** |

**Check AVERAGE by hand:** 446 ÷ 6 = 74.333… ✓ (The average is the sum divided by the count. You'll study this deeply in **Probability and Statistics**!)

### AutoSum (Σ): the fastest way

1. Click the cell **just below** a column of numbers (e.g. B8).
2. **Home → AutoSum (Σ)** (or press **Alt + =**). (Calc: the **Σ** button next to the formula bar.)
3. Excel guesses the range: `=SUM(B2:B7)`. Press **Enter**.

Click the small arrow next to Σ to choose **Average, Max, Min, Count** too.

### Typing tips

- Function names can be typed in small letters: `=sum(b2:b7)`. Excel makes them capital.
- As you type `=AV`, Excel shows a list. Press **Tab** to pick `AVERAGE`.
- **Never** type a space inside the formula, and don't forget the closing bracket `)`.

> 💭 **Pause and think:** AVERAGE says the class "typical" mark is 74. But no student actually got 74! The average is a single number that tries to describe a whole group, and it hides the differences. If the average income in a village is high because one person is very rich, does it tell the truth about everyone? What does an average hide?

---

## Part 3: Relative and absolute references

Yesterday, AutoFill changed `=B2*C2` into `=B3*C3` as it moved down. That is a **relative reference** **[N3]**: "the cell **next to me**", wherever I am.

But sometimes you want a formula to **always** use one fixed cell. Example: **GST** **[N4]** (sales tax) is the same rate for every item.

| | A | B | C | D |
|---|---|---|---|---|
| 1 | Tax rate: | 0.17 | | |
| 2 | | | | |
| 3 | Item | Price | Tax | Price with tax |
| 4 | Charger | 450 | | |
| 5 | Earphones | 300 | | |
| 6 | Power bank | 2500 | | |

*(17% is written 0.17 because 17 ÷ 100 = 0.17. We use it here only as a practice number.)*

1. In **C4** type `=B4*B1` → **76.5**. Good.
2. AutoFill down to C6. ❌ C5 shows **0**! Why? Click C5: the formula is `=B5*B2`. It moved B1 down to B2, which is empty.
3. Fix: in C4 type `=B4*$B$1`. The **`$`** signs **lock** B1. This is an **absolute reference** **[N5]**.
4. AutoFill down again. ✅ C5 = 51, C6 = 425. Click C6: `=B6*$B$1`. B6 moved; $B$1 stayed.
5. In **D4**: `=B4+C4`, AutoFill down. D4 = 526.5, D5 = 351, D6 = 2925.

**Shortcut:** while typing a formula, click on `B1` in the formula and press **F4**. Excel adds the `$` signs for you.

Now change B1 to `0.18`. **All** the taxes update at once. That's the power of one fixed cell.

| Reference | Written | When copied, it... |
|---|---|---|
| Relative | `B1` | moves with the formula |
| Absolute | `$B$1` | always stays B1 |

---

## Part 4: Making numbers look right

**Select the cells first**, then:

| Format | How (Excel: Home → Number group) | Example |
|---|---|---|
| **Decimals** | **Increase / Decrease Decimal** buttons (.0 → .00) | 74.333333 → **74.33** |
| **Currency** | **Number Format** box → **Currency**; or **More Number Formats → Currency**, choose the symbol "Rs" or type a custom format | 450 → **Rs 450.00** |
| **Comma style** | the **,** button | 12450 → **12,450** |
| **Percent** | the **%** button | 0.17 → **17%** |

(Calc: **Format → Cells → Numbers** tab, or the toolbar buttons for currency, percent and decimals.)

**Important:** formatting changes only how the number **looks**, not the number itself. Click a cell showing **74.33** and the formula bar still shows the full value. Excel keeps the exact number for calculations.

### Making the table look tidy

- **Widen columns:** double-click the line between column letters.
- **Bold** the header row (Ctrl + B), and **fill** it with a light colour (Home → Fill Color).
- **Borders:** select the table → **Home → Borders → All Borders**.
- **Freeze the header row** so it stays visible when you scroll down: **View → Freeze Panes → Freeze Top Row**. (Calc: View → Freeze Cells → Freeze First Row.) Very useful in long sheets like Uncle's 300 rows.

> 💭 **Pause and think:** Formatting shows "74.33", but the computer secretly keeps "74.333333...". The screen shows a rounded, simpler truth. Is that honest? When is it helpful to simplify numbers, and when could rounding mislead someone? (Imagine rounding 0.4% to 0% on a medicine's side effects.)

---

## Summary (read twice)

- A **range** is `first:last`, e.g. `B2:B7`.
- **Functions:** `=SUM()`, `=AVERAGE()`, `=MAX()`, `=MIN()`, `=COUNT()`. **AutoSum Σ** (Alt + =) is the quickest.
- **Relative** references (`B1`) move when copied. **Absolute** (`$B$1`) stay fixed. Press **F4** to add `$`.
- **Number formats:** decimals, currency (Rs), comma, percent. Formatting changes the look, not the value.
- Tidy tables: widen columns, bold and fill the header, borders, freeze top row.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including formulas.
- [ ] Wrote 3 ranges (column, row, block) and selected them with the mouse.
- [ ] Used SUM, AVERAGE, MAX, MIN, COUNT on the marks.
- [ ] Checked AVERAGE by hand.
- [ ] Used AutoSum (Alt + =).
- [ ] Made the tax sheet: saw the relative reference break, then fixed it with `$B$1`.
- [ ] Changed the tax rate and watched everything update.
- [ ] Formatted: 2 decimals, Rs currency, comma, percent.
- [ ] Made the table tidy: widths, bold header, fill, borders, freeze top row.
- [ ] Saved as `ICT\Week-09\functions-practice.xlsx`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Alt + =** is AutoSum. **F4** adds `$`. **Ctrl + `** (the key left of 1) shows **all formulas** instead of results, perfect for checking your work. Press it again to go back.

## Study tip

**Explain a formula in words.** For every formula you write, say it aloud: `=AVERAGE(B2:B7)` → "the average of the marks from B2 down to B7." If you can't say it in words, you don't fully understand it yet.

---

## Revision questions

1. How many cells are in the range `A1:D5`?
2. Write the formula to find the highest number in C2 to C50.
3. What is the difference between SUM and COUNT?
4. What is an absolute reference? Write one. When do you need it?
5. A cell shows **Rs 1,250.00**. What number is really inside the cell?

## Homework

1. Open your `family-shopping.xlsx` from yesterday. Replace the grand total formula with `=SUM(...)`. Add rows for **average price**, **most expensive** and **cheapest** item. Format all money as Rs with 0 decimals. Add borders and a coloured header.
2. Write down 3 places in real life where you've seen an **average** used (news, cricket, school results...).

---

## Connections: how today links to everything else

- **Yesterday:** formulas and AutoFill. Today: functions and the `$` rule that makes AutoFill even smarter.
- **Week 5:** binary, hex... and now Excel has functions for that too: `=DEC2BIN(13)` gives `1101`! Try it.
- **Tomorrow (Lab 9):** a complete household budget.
- **Probability and Statistics (this semester):** mean (AVERAGE), max, min, and much more.
- **Programming Fundamentals:** functions with names and inputs in brackets, like `SUM(range)`, are exactly how functions look in Python: `sum(numbers)`, `max(numbers)`.

## End of Chapter 42

By the end of the evening, Uncle's whole month was in Excel. A frozen header row. Money in Rs with commas. At the bottom: **Total**, **Average sale**, **Biggest sale**, **Smallest sale**, **Number of sales**.

Uncle looked at the numbers for a long time. "The biggest sale was a laptop, 45,000. The smallest, a 50-rupee SIM pin." Then he pointed at the average. "But this says my average sale is 1,840. That's not true. Most days I sell small things for 200 or 300."

Zarak thought. "The laptop pulls the average up, Chacha. The average hides the small sales."

Uncle nodded slowly. "So even the computer can tell a misleading story, if we don't think."

---

## A word for you before you sleep

Today you learned the five functions used in almost every office in the world, and the `$` trick that many people never understand. You also learned something deeper: numbers can mislead if we don't think about them. Keep both lessons: the skill, and the wisdom to question it.

---

## Notes (hard words explained)

- **[N1] Range:** a group of cells written as first cell, colon, last cell. `A1:A10` means A1 to A10.
- **[N2] Function:** a ready-made formula with a name, like SUM or AVERAGE, that does a job on the data you give it in brackets.
- **[N3] Relative reference:** a cell address (like `B2`) that changes when you copy the formula to another place.
- **[N4] GST (General Sales Tax):** a tax added to the price of goods. In this lesson we use a rate only as a practice number.
- **[N5] Absolute reference:** a cell address with `$` signs (like `$B$1`) that does **not** change when you copy the formula.
