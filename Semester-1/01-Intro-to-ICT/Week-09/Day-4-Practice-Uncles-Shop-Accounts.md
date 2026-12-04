# ICT Week 9, Day 4: Practice Day: Uncle's Shop Accounts

**Type:** Practice and homework (on your own)
**Time:** about 1 hour 30 minutes
**You need:** Excel or Calc, notebook

---

## Hello, friend

Remember Uncle's handwritten account book from Day 1? Today you turn one week of it into a real spreadsheet, **on your own**. Nobody gives you the formulas this time. You get the data, the questions and the expected answers to check yourself. Then a short "find the mistakes" challenge and some exercises. Slow and correct beats fast and wrong.

## Yesterday, today, tomorrow

- **Days 1 to 3:** cells, formulas, AutoFill, SUM and friends, `$`, formatting, the household budget.
- **Today:** Uncle's shop accounts, alone.
- **Tomorrow:** Week 9 quiz.

## Our story: The repairs that "waste time" (Chapter 44)

On Saturday, Uncle was in a bad mood.

"These repairs," he said, pointing at a phone with a broken screen. "Two hours to fix one phone! Meanwhile customers wait for chargers and covers. I'm thinking of stopping repairs. Just sell things. Power banks: those bring big money."

Zarak opened his laptop. "Chacha, before you decide, give me last week's page from your book."

Uncle handed him the page, full of crossed-out numbers. Zarak started typing. "Let's ask the sheet what really brings the money," he said.

> **Big question for you:** Uncle *felt* that repairs were wasting his time. Feelings are fast and strong, but they are not always right. When was the last time a feeling told you something that turned out to be wrong when you checked the facts? Should we always trust the numbers instead, or do feelings sometimes see things numbers can't?

---

## Step 0: Typing warm-up (20 minutes)

**keybr.com** 10 minutes + next **typing.com** lesson 10 minutes. Write your speed in [PROGRESS.md](../../../PROGRESS.md).

---

## Project 1: One week of Uncle's shop (45 minutes)

### The data

New workbook → save as `ICT\Week-09\uncle-shop.xlsx`. Rename the sheet to `Week 1`.

Type this in. **A1**: `Zarak Computer & Mobile Shop: Weekly Accounts`. Row 4 is the header row. Rows 5 to 12 are the items.

| | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| 4 | **Item** | **Cost price** | **Sale price** | **Qty sold** | **Total sales** | **Profit per item** | **Total profit** | **% of profit** |
| 5 | Phone charger | 350 | 500 | 12 | | | | |
| 6 | Earphones | 250 | 400 | 15 | | | | |
| 7 | USB cable | 120 | 200 | 20 | | | | |
| 8 | Screen protector | 80 | 150 | 25 | | | | |
| 9 | Mobile cover | 200 | 350 | 10 | | | | |
| 10 | Memory card 32 GB | 900 | 1200 | 6 | | | | |
| 11 | Power bank | 1800 | 2500 | 4 | | | | |
| 12 | Mobile repair (service) | 300 | 1000 | 7 | | | | |
| 13 | **Total** | | | | | | | |

**Cost price** **[N1]** is what Uncle pays to buy the item (for a repair: the cost of the parts). **Sale price** is what the customer pays him. The difference is his **profit** **[N2]**.

### Your job: write the formulas yourself

You know everything you need. Think first, then type. Write in **row 5** first, then AutoFill down to row 12.

| Column | What it means | Hint |
|---|---|---|
| **E** Total sales | money the customer paid for all of this item | sale price × quantity |
| **F** Profit per item | what Uncle earns on **one** | sale price − cost price |
| **G** Total profit | what Uncle earns on **all** of them | profit per item × quantity |
| **D13, E13, G13** | totals | SUM of the column |
| **H** % of profit | this item's share of the total profit | divide by the total... which needs a `$`! |
| **H13** | check total | SUM of H5:H12 |

### Check yourself

Don't move on until these match:

- **D13** = 99 items. **E13** = 47,450. **G13** = 18,400.
- **E5** = 6,000. **F5** = 150. **G5** = 1,800.
- **G12** (repairs) = 4,900. **H12** = 26.6%.
- **H13** = **100%**. (Your check total! If it isn't 100%, look for a missing `$`.)

### Add the shop's costs

Uncle also pays for the shop itself. Below the table, type:

| | A | B |
|---|---|---|
| 15 | **Shop costs this week** | |
| 16 | Rent | 3000 |
| 17 | Electricity | 1200 |
| 18 | Tea for customers | 400 |
| 19 | **Total costs** | (formula) |
| 20 | | |
| 21 | **Net profit** **[N3]** (total profit − total costs) | (formula) |
| 22 | Zarak's share rate | 10% |
| 23 | **Zarak's share** (net profit × rate) | (formula) |

Check: **B19** = 4,600. **B21** = 13,800. **B23** = 1,380.

(Type `10%` straight into B22. Excel understands it as 0.1.)

### Format it

1. Money columns (B, C, E, F, G and B16:B23): **Rs**, 0 decimals, comma separator.
2. Column H: **%**, 1 decimal.
3. Header row 4: bold, fill colour, **Wrap Text** (Home → Wrap Text) so long headers fit.
4. Row 13 and rows 19, 21, 23: bold, top border.
5. Borders around A4:H13.
6. Freeze panes at **B5** (so the item names **and** the header stay visible when you scroll).
7. Conditional formatting on **G5:G12**: **Top/Bottom Rules → Top 10 Items** → change 10 to **3** → green fill. Now the 3 best earners glow green.

---

## Project 2: Ask Uncle's sheet (15 minutes)

Answer in your notebook, using **only** your sheet:

1. Which item sold the **most pieces**?
2. Which item brought in the **most sales money** (column E)?
3. Which item brought in the **most profit** (column G)? What % of all profit?
4. Are your answers to 2 and 3 the same item? Why not? (Look at the profit per item.)
5. Uncle wants to stop repairs. Using your sheet, what would you tell him?
6. **Try it:** Uncle thinks he can sell **10** power banks next week instead of 4. Change D11 to `10`. What is the new total profit? Is it more or less than the repairs' profit? Change it back to 4.

---

## Project 3: Find the mistakes (15 minutes)

Hamid Sahib's nephew tried to make the same sheet. He got strange numbers. Here are some of his formulas. Each one has **one mistake**. Write the mistake and the correct formula in your notebook.

| Cell | His formula | What it should calculate |
|---|---|---|
| E7 | `=C7+D7` | total sales of USB cables |
| F9 | `=B9-C9` | profit per mobile cover |
| G10 | `=F10*D9` | total profit on memory cards |
| E13 | `=SUM(E5:E11)` | total sales of all items |
| H6 | `=G6/G14` | earphones' % of profit (he AutoFilled from H5 = `=G5/G13`) |
| B21 | `=G13-B18` | net profit |
| A2 | `=SUMM(G5:G12)` | total profit |

> 💭 **Pause and think:** Most of these mistakes give a normal-looking number, not an error message. Only two of them shout. The sheet looks fine, but the answer is wrong. Which is more dangerous: a mistake that shouts (`#NAME?`) or a mistake that stays quiet? How do check totals and "expected answers" protect you from quiet mistakes?

---

## Exercises

Check with [Answers.md](Answers.md) after trying.

### Level 1: Remember

1. What symbol must every formula start with?
2. Which function adds up a range of cells?
3. In `B4:B9`, what does the colon mean?
4. What does `$` do in `$G$13`?
5. Which keys show all formulas on the sheet?

### Level 2: Understand

6. What is the difference between **sales** and **profit**?
7. Why does the H column need `$G$13`, but the E column doesn't need any `$`?
8. Why is it better to type `10%` in a cell (B22) and use it in a formula, instead of typing `=B21*10%` directly?
9. What does freezing panes at B5 do? Why B5 and not A5?
10. Why should no money cell have "Rs" typed inside it?

### Level 3: Apply

11. Add a column **I** called `Profit margin` **[N4]**: profit per item ÷ sale price, as a %. Which item has the **highest** margin? Which the **lowest**?
12. Below the table, add: the **highest** total profit (MAX), the **lowest** (MIN), the **average** (AVERAGE) and the **number of items** (COUNT) for column G.
13. Make a second sheet called `Week 2` (right-click the tab → **Move or Copy** → tick **Create a copy**). Change the quantities to any new numbers you like. Did all the formulas still work?

### Level 4: Think

14. Repairs make the most profit, but take the most **time**. A power bank sale takes 2 minutes. What information is **missing** from the sheet to decide fairly? How could you add it?
15. Uncle's handwritten book had mistakes for years and nobody noticed. Why are mistakes easier to see in a spreadsheet? Can a spreadsheet also **hide** mistakes? How?

---

## Checklist: tick when done

- [ ] 20 minutes typing; speed in PROGRESS.md.
- [ ] `uncle-shop.xlsx`: all formulas written by me, all checks match (G13 = 18,400, H13 = 100%, B23 = 1,380).
- [ ] Formatting done: Rs, %, wrap text, borders, freeze at B5, top 3 green.
- [ ] Project 2 answers in my notebook; tried 10 power banks.
- [ ] Project 3: all 7 mistakes found and corrected.
- [ ] Exercises 1 to 15.
- [ ] Checked answers; mistakes in my mistake diary.

## Skill tip

**Build one row, test it, then AutoFill.** Write all formulas in row 5, check them against a calculator (500 × 12 = 6,000), and only then fill down. One correct row becomes eight correct rows. One wrong row becomes eight wrong rows.

## Study tip

**Explain it to someone.** Show your sheet to a family member and explain one column in your own words, like "this column is how much Chacha earns on each phone charger". If you can explain it simply, you understand it. If you get stuck, that's the part to revise.

---

## Connections: how today links to everything else

- **Days 1 to 3:** every formula, `$`, format and check total you used today.
- **Week 5:** `%` and the decimal 0.1 are the same number in different clothes, like binary and decimal.
- **Week 10 (next):** IF (e.g. "if profit > 2000, write *Star item*"), sorting and **charts**: a pie chart of this profit would be perfect.
- **Programming Fundamentals:** a formula is a tiny program. `=C5*D5` will become `total = price * qty` in Python.
- **Probability and Statistics:** "share of total" and averages are the first ideas of statistics.

## End of Chapter 44

Zarak turned the laptop towards Uncle. Three rows glowed green. At the top: **Mobile repair, Rs 4,900, 26.6%**.

Uncle leaned in. Then he leaned in closer. "The repairs? More than the power banks?"

"More than anything, Chacha. You sell fewer, but you earn 700 on each one. And the customer comes back."

Uncle was quiet for a long time. Then he picked up the broken phone again, a little more gently. "So the slow work is the best work," he said.

That evening, he handed Zarak an envelope. Inside were **1,380** rupees. "Ten percent of the net profit," Uncle said with a smile. "Your sheet told me the number."

Zarak put the money in Baba's bag. It was getting heavy.

---

## A word for you

Today nobody gave you the formulas. You thought, you typed, you checked, and the numbers matched. That's exactly what a professional does. You also found someone else's mistakes, which is harder than it sounds. Be proud of today.

---

## Notes (hard words explained)

- **[N1] Cost price:** the price a shopkeeper pays to buy something before selling it.
- **[N2] Profit:** the money you keep after paying for what you sold. Profit = sale price − cost price.
- **[N3] Net profit:** profit after **all** costs are paid, including rent and bills. "Net" means "what is left at the end".
- **[N4] Profit margin:** profit as a part of the sale price. A 40% margin means 40 rupees of every 100 rupees is profit.
