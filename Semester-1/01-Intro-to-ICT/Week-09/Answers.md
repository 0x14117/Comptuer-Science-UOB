# ICT Week 9: Answers

> **Stop!** Only read this after you have tried every question yourself.

---

## Day 4: Project 1 formulas (row 5, then AutoFill down to row 12)

| Cell | Formula |
|---|---|
| E5 | `=C5*D5` |
| F5 | `=C5-B5` |
| G5 | `=F5*D5` |
| H5 | `=G5/$G$13` |
| D13 | `=SUM(D5:D12)` → 99 |
| E13 | `=SUM(E5:E12)` → 47,450 |
| G13 | `=SUM(G5:G12)` → 18,400 |
| H13 | `=SUM(H5:H12)` → 100% |
| B19 | `=SUM(B16:B18)` → 4,600 |
| B21 | `=G13-B19` → 13,800 |
| B23 | `=B21*B22` → 1,380 |

Full results:

| Item | Total sales | Profit per item | Total profit | % of profit |
|---|---|---|---|---|
| Phone charger | 6,000 | 150 | 1,800 | 9.8% |
| Earphones | 6,000 | 150 | 2,250 | 12.2% |
| USB cable | 4,000 | 80 | 1,600 | 8.7% |
| Screen protector | 3,750 | 70 | 1,750 | 9.5% |
| Mobile cover | 3,500 | 150 | 1,500 | 8.2% |
| Memory card 32 GB | 7,200 | 300 | 1,800 | 9.8% |
| Power bank | 10,000 | 700 | 2,800 | 15.2% |
| Mobile repair (service) | 7,000 | 700 | 4,900 | 26.6% |

Top 3 (green): Mobile repair 4,900; Power bank 2,800; Earphones 2,250.

## Day 4: Project 2

1. **Screen protector** (25 pieces).
2. **Power bank** (Rs 10,000).
3. **Mobile repair**: Rs 4,900, **26.6%** of all profit.
4. No. Power banks bring the most **money in**, but Uncle also **pays** 1,800 for each one, so much of that money goes back out. Repairs earn 700 each on a small cost and sell 7 times, so they keep more.
5. Something like: "Chacha, don't stop repairs. They are your biggest profit, more than a quarter of everything you earn. Maybe find ways to do them faster instead."
6. With 10 power banks: power bank profit = 700 × 10 = **7,000**. New total profit = 18,400 − 2,800 + 7,000 = **Rs 22,600**. That is **more** than the repairs' 4,900. (But can he really sell 10? A plan needs honest numbers.)

## Day 4: Project 3: Find the mistakes

| Cell | Mistake | Correct |
|---|---|---|
| E7 | added instead of multiplied | `=C7*D7` |
| F9 | wrong order (cost − sale gives a negative number) | `=C9-B9` |
| G10 | wrong row for quantity (D9 instead of D10) | `=F10*D10` |
| E13 | range misses row 12 (repairs not counted) | `=SUM(E5:E12)` |
| H6 | no `$`, so G13 moved to G14 (empty) → `#DIV/0!` | H5 should be `=G5/$G$13`, then AutoFill |
| B21 | subtracts only the tea (B18), not total costs | `=G13-B19` |
| A2 | `SUMM` is not a function → `#NAME?` | `=SUM(G5:G12)` |

The two that "shout" are H6 (`#DIV/0!`) and A2 (`#NAME?`). The other five give quiet, wrong numbers.

## Day 4: Exercises

1. **=** (the equals sign).
2. **SUM**.
3. "**to**": all the cells from B4 to B9 (B4, B5, B6, B7, B8, B9).
4. It makes the reference **absolute**: it stays G13 when you copy or AutoFill the formula.
5. **Ctrl + `** (the key above Tab).
6. **Sales** is all the money the customer pays. **Profit** is what is left after taking away what the item cost Uncle. Sales of 10,000 can mean profit of only 2,800.
7. In column E, each row must use **its own** price and quantity, so the references should move (relative). In column H, every row divides by the **same** total, so G13 must stay fixed.
8. If the rate changes (say to 12%), you change **one cell** and every formula updates. Also everyone can **see** the rate, instead of it being hidden inside a formula.
9. Everything above row 5 **and** left of column B stays still while you scroll. So you always see the headers (rows 1–4) **and** the item names (column A). Freezing at A5 only freezes rows, not column A.
10. Then the cell is **text**, not a number. Formulas can't calculate with it (`#VALUE!`) and SUM ignores it. Show "Rs" with **number formatting** instead.
11. `I5 = F5/C5`, formatted as %. Highest margin: **Mobile repair 70%**. Lowest: **Memory card 25%**. (Others: charger 30%, earphones 37.5%, USB 40%, screen protector 46.7%, cover 42.9%, power bank 28%.)
12. MAX = **4,900**, MIN = **1,500**, AVERAGE = **2,300**, COUNT = **8**.
13. Yes. Copying a sheet copies the formulas, which then work on the new numbers.
14. **Time** is missing. Add a column "Minutes per sale" and then "Profit per hour" = total profit ÷ (minutes × qty ÷ 60). Example: repairs at 120 minutes each = 14 hours for 4,900 = 350 per hour. Then Uncle can compare fairly. (Also missing: customers who come back, and how much Uncle enjoys the work!)
15. In a spreadsheet, a check total and a red cell show mistakes immediately, and every formula can be seen with Ctrl + `. In a handwritten book you must re-add everything by hand. But a spreadsheet can also **hide** mistakes: a wrong formula still gives a clean, professional-looking number, and people trust it because "the computer did it". A range that misses one row (like E13 above) is a classic hidden mistake.

---

## Day 5: Quiz answers and marking

### Section A (1 mark each)

1. **(b)** C8
2. **(b)** 14
3. **(c)** COUNT
4. **(b)** 5
5. **(c)** you divided by zero or an empty cell
6. **(b)** `$B$1`

### Section B (2 marks each)

7. (½ mark each)
   - (a) 15 ÷ 3 = **5**
   - (b) 5 ÷ 5 = 1, then 10 + 1 = **11**
   - (c) 2⁴ = 16, then 16 − 6 = **10**
   - (d) 8 ÷ 4 = 2, then 2 × 2 = 4, then 20 − 4 = **16**
8. A **relative** reference (e.g. `C5`) changes when you AutoFill or copy: it means "the cell in this position from me" (1 mark). An **absolute** reference (e.g. `$G$13`) never changes: it always means that one cell (1 mark).
9. Formatting (like a red fill) that the spreadsheet applies **automatically, only when a condition is true** (1 mark). Example: in Lab 9, Difference cells greater than 0 turned red; or the top 3 profits turned green (1 mark).
10. (a) The column is too narrow to show the number. Widen the column (double-click the line between column letters) (1 mark). (b) A number you already know the answer to, used to test your work. In Lab 9: **E18 must be 100%** (1 mark).

### Section C (8 marks)

| Cell | Formula | Result |
|---|---|---|
| D2 | `=B2*C2` | 450 |
| D3 | (AutoFill) | 150 |
| D4 | (AutoFill) | 600 |
| D5 | (AutoFill) | 300 |
| D6 | `=SUM(D2:D5)` | **1,500** |
| E2 | `=D2/$D$6` | 30% |
| E3 | (AutoFill) | 10% |
| E4 | (AutoFill) | 40% |
| E5 | (AutoFill) | 20% |
| E6 | `=SUM(E2:E5)` | **100%** |
| B8 | `=AVERAGE(D2:D5)` | 375 |
| B9 | `=MAX(D2:D5)` | 600 |

Conditional formatting on D2:D5, greater than 500: only **Bus fare (600)** turns red. (If you selected D2:D6, the total 1,500 also turns red. Accept it, but next time select only the item rows.)

Marks as shown in question 11. Over 15 minutes? Take away 1 mark.

**Score out of 22. Write it in PROGRESS.md as X / 20 (if you got more than 20, write 20).**
