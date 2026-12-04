# ICT Week 9, Day 3: Lab 9: A Monthly Household Budget

**Type:** Lab (hands-on practical)
**Time:** about 2 hours
**You need:** Excel or Calc, notebook. Optional: ask a family member for rough monthly costs (or use the practice numbers below).

---

## Hello, my friend

Today you build something that real families, shops and governments use: a **budget** **[N1]**. You'll plan money **in** and money **out**, compare the plan with what really happened, and let the spreadsheet tell you where the money went. Every formula you learned this week appears today. Go step by step.

## Yesterday, today, tomorrow

- **Day 1:** cells, formulas, operators, AutoFill.
- **Day 2:** ranges, SUM/AVERAGE/MIN/MAX/COUNT, `$` references, number formatting.
- **Today:** a full monthly budget with planned vs actual, differences and percentages.
- **Tomorrow:** Uncle's shop accounts, alone.

## Our story: Bibi's tin box (Chapter 43)

Bibi kept the household money in an old tin box with a picture of a mountain on the lid. Inside, there were small bundles tied with thread: one for flour, one for electricity, one for school, one for guests, one for "emergencies".

"Every month, I make bundles," she told Zarak. "But every month, the electricity bundle is too small, and I have to borrow from the guests bundle. Then a guest comes, and I'm embarrassed."

Zarak opened Excel. "Bibi, tell me how much you **plan** for each bundle, and how much you **really** spent last month."

Bibi told him. He typed. When he added a column called **Difference**, one number turned red: electricity was 1,400 rupees **over** the plan, every month.

"Bibi," he said gently, "your bundle isn't too small by accident. It's too small by **1,400** every month. Let's make it bigger, and take a little from somewhere else."

> **Big question for you:** Bibi's tin box held more than money. It held her **values**: there was a bundle for guests, because hospitality matters to her. A budget shows what a family thinks is important. If someone looked at how you spend your **time** each week, as if it were a budget, what would it say you value?

---

## Lab goals

1. Build a budget with **Income** and **Expenses** sections.
2. Use **SUM** for totals and formulas for **Difference** and **Balance**.
3. Use an **absolute reference** to calculate each expense's **% of total**.
4. Format money, percentages, headers, borders; freeze the header.
5. Answer real questions from your sheet.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**.

---

## Part A: Set up the sheet (15 minutes)

1. New workbook → save as `ICT\Week-09\household-budget.xlsx`.
2. Rename the sheet: double-click **Sheet1** at the bottom → type `December` → Enter.
3. In **A1** type `Monthly Household Budget: December`. Make it bold, size 14.
4. Type this layout (use **your family's real numbers** if you can, or these practice numbers):

| | A | B | C | D | E |
|---|---|---|---|---|---|
| 3 | **INCOME** | **Planned** | **Actual** | **Difference** | |
| 4 | Salary / main income | 60000 | 60000 | | |
| 5 | Other income (shop, farm) | 10000 | 8500 | | |
| 6 | **Total income** | | | | |
| 7 | | | | | |
| 8 | **EXPENSES** | **Planned** | **Actual** | **Difference** | **% of total** |
| 9 | Flour and groceries | 22000 | 23500 | | |
| 10 | Electricity | 6000 | 7400 | | |
| 11 | Gas | 2500 | 2300 | | |
| 12 | School and university fees | 12000 | 12000 | | |
| 13 | Transport | 5000 | 5600 | | |
| 14 | Mobile and internet | 2000 | 2000 | | |
| 15 | Guests and gifts | 4000 | 3000 | | |
| 16 | Medicine | 3000 | 1500 | | |
| 17 | Savings / emergencies | 8000 | 5000 | | |
| 18 | **Total expenses** | | | | |
| 19 | | | | | |
| 20 | **BALANCE (income − expenses)** | | | | |

5. Widen column A (double-click the line between A and B).

---

## Part B: The formulas (35 minutes)

Do each step, then **check the answer** in the "expected" column before moving on.

| Cell | Formula | Meaning | Expected (practice numbers) |
|---|---|---|---|
| **B6** | `=SUM(B4:B5)` | total planned income | 70000 |
| **C6** | `=SUM(C4:C5)` | total actual income | 68500 |
| **D4** | `=C4-B4` | actual − planned | 0 |
| **D5** to **D6** | AutoFill from D4 | | −1500, −1500 |
| **B18** | `=SUM(B9:B17)` | total planned expenses | 64500 |
| **C18** | `=SUM(C9:C17)` | total actual expenses | 62300 |
| **D9** | `=C9-B9` | | 1500 |
| **D10** to **D18** | AutoFill from D9 | | D10 = 1400 … D18 = −2200 |
| **B20** | `=B6-B18` | planned balance | 5500 |
| **C20** | `=C6-C18` | actual balance | 6200 |
| **E9** | `=C9/$C$18` | this expense ÷ total actual expenses | 0.377… |
| **E10** to **E17** | AutoFill from E9 | | |
| **E18** | `=SUM(E9:E17)` | should always be | 1 (100%) |

**Why `$C$18` in E9?** Every row must divide by the **same** total. Without `$`, AutoFill would move C18 to C19, C20... and break. (Remember the tax rate yesterday!)

**How to read Difference for expenses:** a **positive** number means you spent **more** than planned (bad). A **negative** number means you spent **less** (good).

> 💭 **Pause and think:** E18 must be exactly 100%. If it isn't, something is wrong in your formulas. This is a **check total**: a number you already know the answer to, used to test your work. Engineers and accountants build these checks into everything. Where else could you use a "check total" in your studies?

---

## Part C: Format it (20 minutes)

1. **Money** (B4:D20): currency **Rs**, **0 decimals**, with comma separator. (Calc: Format → Cells → Currency.)
2. **Percent** (E9:E18): the **%** button, **1 decimal**.
3. **Headers** (rows 3, 8): bold, light fill colour.
4. **Totals** (rows 6, 18, 20): bold, with a **top border**.
5. **Borders** around the income table (A3:D6) and the expense table (A8:E18).
6. **Freeze** the top rows so the title stays visible: click A4 → View → Freeze Panes → **Freeze Panes**.
7. **Red for overspending (Conditional Formatting** **[N2]**): select **D9:D17** → **Home → Conditional Formatting → Highlight Cells Rules → Greater Than** → `0` → **Light Red Fill** → OK. Now every overspent category turns red **by itself**! (Calc: Format → Conditional → Condition → "cell value is greater than 0" → style "Bad".)

---

## Part D: Ask your sheet questions (15 minutes)

Answer in your notebook, using only the sheet:

1. Which expense is the **biggest** part of the budget? What %?
2. Which categories were **overspent** (red)? By how much in total?
3. Which categories were **underspent**? Is underspending always good? (Think: medicine, savings.)
4. Was the actual **balance** positive or negative? What does that mean for the family?
5. If electricity goes up by another **1,000** next month, which category would you reduce, and why?

Now **try it**: change electricity actual to `8400`. Watch every total, difference, percentage and balance update. Change it back.

Finally, add three formulas below the table (rows 22–24):
- `Biggest expense:` `=MAX(C9:C17)`
- `Smallest expense:` `=MIN(C9:C17)`
- `Average expense:` `=AVERAGE(C9:C17)`

---

## Expected result

- [ ] `household-budget.xlsx` with a sheet named `December`.
- [ ] All formulas working (check: E18 = 100%; practice balance = Rs 6,200).
- [ ] Money as Rs with commas; percentages with 1 decimal.
- [ ] Bold headers and totals, borders, frozen panes.
- [ ] Overspent cells turn red automatically.
- [ ] Part D answers in your notebook.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| `#####` in a cell | The column is too narrow for the number. Widen it. |
| `#DIV/0!` | You divided by an empty cell or zero. Check E9 uses `$C$18` and C18 has a total. |
| `#NAME?` | A typing mistake in a function name (e.g. `=SUMM`). Fix the spelling. |
| `#VALUE!` | You did maths with text. Check no cell has "Rs" typed inside it. |
| E18 is not 100% | One E-cell formula is wrong. Press **Ctrl + `** to see all formulas and look for the one without `$`. |
| Differences are the wrong sign | Make sure it's `=C9-B9` (actual minus planned), not the other way round. |

---

## Lab questions

1. Why does E9 need `$C$18` and not `C18`?
2. What is a "check total"? What is yours in this sheet?
3. What does Conditional Formatting do? Give one more place it would be useful.
4. What do the error messages `#DIV/0!` and `#####` mean?
5. What did your budget teach you about how your family (or the practice family) spends money?

## Submission

Send Afaq a screenshot of your finished budget (Windows + Shift + S) and your answers to Part D. 📸

---

## Checklist: tick when done

- [ ] Typing warm-up.
- [ ] Built the layout; renamed the sheet.
- [ ] All formulas in Part B, each checked against the expected value.
- [ ] Formatting in Part C, including Conditional Formatting.
- [ ] Answered Part D; tried changing electricity.
- [ ] Added MAX, MIN, AVERAGE rows.
- [ ] Answered the lab questions; sent the screenshot.

## Skill tip

**Ctrl + `** (show formulas) is the best way to check a big sheet. Look down a column: every formula should follow the same pattern. The odd one out is usually the mistake.

## Study tip

**Budget your study time too.** Make a small sheet: subjects in rows, "Planned hours" and "Actual hours" this week, and a Difference column. It's a mirror: it shows you honestly where your time went.

---

## Connections: how today links to everything else

- **Days 1 and 2:** every formula, function, `$` and format.
- **Week 4:** `#####` happens because the cell is too narrow to show all the digits; the value inside is still fine.
- **Tomorrow:** Uncle's shop accounts, on your own.
- **Week 10:** IF, sorting and **charts**, to turn this budget into a picture.
- **Probability and Statistics:** percentages and "share of total" are basic statistics.
- **Professional Practices (Year 4):** managing money and budgets in projects and companies.

## End of Chapter 43

Bibi couldn't read the English words on the screen, but she understood the colours. "So the red ones are where I go over?"

"Yes, Bibi. Electricity and transport."

She thought for a while. Then she pointed at "Guests and gifts" and said, "Take 500 from here, and 500 from medicine for this month, we're all healthy, *Alhamdulillah*. Put them in electricity."

Zarak changed the plan. The red turned white.

That night, Bibi made new bundles for her tin box. The electricity bundle was thicker. "Your machine," she told Baba, "is a very honest accountant."

---

## A word for you

Today you built a real budget: a tool that helps a family make wiser choices. You also saw that numbers are never just numbers: they show what people care about. Spreadsheet skills get people jobs, but understanding what the numbers mean is what makes people trusted. You're learning both.

---

## Notes (hard words explained)

- **[N1] Budget:** a plan for how money will come in (income) and go out (expenses) over a period, like a month.
- **[N2] Conditional Formatting:** formatting (like a red fill) that Excel applies automatically **only** when a condition is true, e.g. "if the value is greater than 0".
