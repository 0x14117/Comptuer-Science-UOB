# ICT Week 10, Day 4: Practice Day: Ghani Lala's Cloth Shop

**Type:** Practice and homework (on your own)
**Time:** about 1 hour 30 minutes
**You need:** Excel or Calc, notebook

---

## Hello, friend

Remember Ghani Lala, the cloth seller who said "now I'm not so sure"? Today you make his sheet, **on your own**. You get the data, a description of what each column must do, and the expected answers. You decide the formulas, the IF rules, the sorting and the charts. Then you'll help him with a real decision.

## Yesterday, today, tomorrow

- **Days 1 to 3:** IF, nested IF, COUNTIF, sorting, filtering, charts, Miss Saima's result sheet.
- **Today:** Ghani Lala's cloth shop, alone.
- **Tomorrow:** Week 10 quiz. Then spreadsheets are done!

## Our story: Money sleeping on the shelves (Chapter 49)

Ghani Lala's shop was full. Bolts of cloth up to the ceiling: shiny silk, bright summer lawn, soft linen. It looked rich.

"But I have no money," Ghani Lala said, sitting heavily on a stool. "Customers come in and ask for **khaddar**, for **karandi**, warm cloth for winter. I say, 'Finished, come next week.' They go to the next shop."

Zarak looked up at the shelves. "Lala, how much silk do you have?"

"Fifty metres. Beautiful silk. I bought it in the summer. It was a good price."

"And how much did you sell last month?"

Ghani Lala counted on his fingers. Then he stopped counting. "Eight," he said quietly.

> **Big question for you:** Ghani Lala's shop *looked* rich, but his money was "sleeping" on the shelves. Sometimes things look full on the outside but are empty where it matters. Can a person be like that too: busy all day, but not doing what really matters? How do you check if your own days are full of the right things?

---

## Step 0: Typing warm-up (20 minutes)

**keybr.com** 10 minutes + next **typing.com** lesson 10 minutes. Speed in [PROGRESS.md](../../../PROGRESS.md).

---

## Project 1: The cloth sheet (40 minutes)

### The data

New workbook → `ICT\Week-10\ghani-cloth.xlsx`. Sheet name: `November`.

**A1**: `Ghani Lala Cloth House: November Stock and Sales`. Row 4 is the header.

| | A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|---|
| 4 | **No** | **Cloth** | **Price per metre** | **Metres sold** | **Metres in stock** | **Sales** | **Stock value** | **% of sales** | **Status** |
| 5 | 1 | Lawn | 450 | 40 | 120 | | | | |
| 6 | 2 | Cotton | 350 | 85 | 30 | | | | |
| 7 | 3 | Khaddar | 500 | 110 | 15 | | | | |
| 8 | 4 | Wash and wear | 400 | 95 | 25 | | | | |
| 9 | 5 | Karandi | 700 | 60 | 12 | | | | |
| 10 | 6 | Silk | 1200 | 8 | 50 | | | | |
| 11 | 7 | Linen | 650 | 35 | 45 | | | | |
| 12 | 8 | Wool shawl cloth | 900 | 50 | 10 | | | | |
| 13 | | **Total** | | | | | | | |

### What each column must do (you write the formulas)

| Column | Meaning |
|---|---|
| **F** Sales | money from the metres sold this month |
| **G** Stock value **[N1]** | how much money is "sleeping" on the shelf: the price of all metres in stock |
| **H** % of sales | this cloth's share of the total sales (needs `$`!) |
| **I** Status | a **nested IF** with this rule, checked **in this order**: |

The Status rule:

1. If metres in stock is **less than 20** → `Order more`
2. Otherwise, if metres sold is **less than** metres in stock → `Too much`
3. Otherwise → `OK`

(Rule 2 means: "there is more on the shelf than he sold in a whole month".)

Row 13: totals for **D, E, F, G** with SUM, and a **check total** in H13.

### Summary box

In **K4** `Status`, **L4** `Count`. **K5:K7**: `Order more`, `Too much`, `OK`. In **L5** write **one** COUNTIF that works for all three rows when you AutoFill (remember Lab 10's K4!). **L8**: the check total.

### Check yourself

- **F13** = 260,100. **G13** = 188,650. **D13** = 483. **E13** = 307.
- **F7** (Khaddar) = 55,000. **G10** (Silk) = 60,000.
- **H7** = 21.1%. **H13** = 100%.
- Status: **Order more** = 3, **Too much** = 3, **OK** = 2. **L8** = 8.

### Format, sort and filter

1. Money columns C, F, G as **Rs** with commas, 0 decimals. H as % with 1 decimal.
2. Header row: bold, fill, wrap text. Borders on A4:I13.
3. Conditional formatting on I5:I12: `Order more` → **yellow**, `Too much` → **light red**. (Highlight Cells Rules → Equal To.)
4. **Sort** the cloths by **Sales**, largest to smallest. (Select A4:I12 only!) Khaddar should be first, Silk last.
5. **Filter** on Status to show only `Too much`. Write down the three cloths and add up their stock value. Then clear the filter.

---

## Project 2: Charts for Ghani Lala (25 minutes)

### Chart 1: What sells? (column chart)

Make a **column chart** of **Cloth** and **Sales** (B4:B12 and F4:F12, using Ctrl). Title: `November Sales by Cloth`.

### Chart 2: Where is the money sleeping? (column chart)

Make another column chart of **Cloth** and **Stock value** (B4:B12 and G4:G12). Title: `Money on the Shelves (Stock Value)`.

Put the two charts **side by side**. Look: the tall columns in one chart are short in the other!

### Chart 3: The seasons (line chart with two lines)

Ghani Lala remembered how many metres of lawn and khaddar he sold each month. Add a new sheet called `Seasons`:

| | A | B | C |
|---|---|---|---|
| 1 | **Month** | **Lawn** | **Khaddar** |
| 2 | Jun | 150 | 10 |
| 3 | Jul | 140 | 15 |
| 4 | Aug | 110 | 25 |
| 5 | Sep | 70 | 60 |
| 6 | Oct | 45 | 90 |
| 7 | Nov | 40 | 110 |

Select **A1:C7** → **Insert → Line with Markers**. Two lines appear, with a **legend** saying which is which. Title: `Lawn and Khaddar, Metres Sold`.

The two lines **cross** between September and October. That is the moment the season changes, and the moment Ghani Lala should change what he buys.

---

## Project 3: Choose the chart, find the mistake (10 minutes)

**A. Which chart?** Write **pie**, **column** or **line** for each:

1. Ghani Lala's sales every month for two years.
2. Which of 5 shops in the bazaar sold the most this week.
3. How Ghani Lala's total stock value is shared between the 8 cloths.
4. Zarak's typing speed every Friday since Week 1.
5. The number of students who got A, B, C and F.

**B. Find the mistake.** Each formula has one mistake. Write the correct one.

| Cell | Formula | What it should do |
|---|---|---|
| I5 | `=IF(E5<20,Order more,IF(D5<E5,"Too much","OK"))` | Status rule |
| I6 | `=IF(D6<E6,"Too much",IF(E6<20,"Order more","OK"))` | Status rule (it works for Khaddar, but try it on a new cloth with 5 metres sold and 10 in stock) |
| L6 | `=COUNTIF(I6:I13,K6)` | count "Too much" (he AutoFilled from L5 = `=COUNTIF(I5:I12,K5)`) |
| F13 | `=SUM(F5:F12)/8` | total sales |

---

## Exercises

Check with [Answers.md](Answers.md) after trying.

### Level 1: Remember

1. What does `<>` mean?
2. Write the three parts of an IF function in order.
3. Which chart shows change over time?
4. What does a filter do to the rows that don't match?
5. What is a legend?

### Level 2: Understand

6. Why does the order of the rules in a nested IF matter? Use the Status rule I6 above as your example.
7. What is the difference between **Sales** and **Stock value**? Why can a shop have high stock value but little money?
8. Why must you select the whole table (not one column) before sorting?
9. Why are words like `"OK"` in quotes, but 20 is not?
10. In Chart 3, why is a line chart better than a pie chart?

### Level 3: Apply

11. Add a column **J** `Months of stock` = metres in stock ÷ metres sold, with 1 decimal. Which cloth will last the longest at this speed? (Hint: silk.)
12. Ghani Lala orders **100 metres** of every cloth whose Status is `Order more`, and nothing of the others. In a new column, write an IF that shows 100 or 0. (Hint: you can compare text too: `I5="Order more"`.) Then, in the next column, the **cost** of each order (metres × price). What is the total cost of the order?
13. Use **COUNTIF** to count how many cloths have a price **over 500**.

### Level 4: Think

14. Ghani Lala's sheet says silk is "Too much". But he loves silk; he says it brings respect to his shop and rich customers notice it. Should he stop selling silk completely? What would you advise, using the sheet **and** his reasons?
15. The Status rule uses the number **20**. Who chose it? What would happen if it were 50? Or 5? Write one sentence about why the **person**, not the machine, must choose the rule.

---

## Checklist: tick when done

- [ ] 20 minutes typing; speed in PROGRESS.md.
- [ ] `ghani-cloth.xlsx`: my own formulas, all checks match (F13 = 260,100, G13 = 188,650, H13 = 100%, counts 3/3/2).
- [ ] Formatting with yellow and red Status; sorted by Sales; filtered "Too much".
- [ ] Three charts with titles: sales, stock value, seasons.
- [ ] Project 3: 5 chart choices and 4 mistakes.
- [ ] Exercises 1 to 15.
- [ ] Checked answers; mistakes in my mistake diary.

## Skill tip

**Copy a chart's style with one click.** Click a finished chart → **Chart Design → Chart Styles** (the gallery). Pick one clean style and use it for every chart in the same file. A report where all charts match looks professional.

## Study tip

**Ask "so what?" after every chart.** A chart is only useful if it leads to an action. After each chart, write one line: "So Ghani Lala should ...". If you can't finish the sentence, the chart isn't finished either.

---

## Connections: how today links to everything else

- **This week:** every tool, all together, on new data.
- **Week 9:** Uncle's profit sheet: the same idea (what sells, what earns).
- **Week 11 (next):** presentations. Tomorrow's quiz ends spreadsheets; next week you present charts like these on slides.
- **Probability and Statistics:** seasonal patterns, like the crossing lines, are a big topic called **time series**.
- **Professional Practices (Year 4):** stock, cash and planning are the everyday problems of every business.

## End of Chapter 49

Zarak turned the laptop to Ghani Lala and pointed at the two column charts side by side.

"Lala, look. This chart is what people **buy**: khaddar, wool, karandi. This one is where your **money sleeps**: silk, lawn, linen. Over one lakh forty thousand rupees, sleeping."

Then he showed the two crossing lines. "And here: in September, the season turned. The lawn line went down, the khaddar line went up. But you kept buying lawn."

Ghani Lala didn't speak for a long time. Then he laughed, a big laugh from his belly. "Thirty years, and a boy with a laptop tells me it's winter!"

The next week, he put the silk and lawn on a **sale**. With the money, he bought khaddar and karandi. By the end of the month, customers were no longer walking to the next shop.

He brought Zarak a gift: a soft karandi shawl. "For Baba," he said. "Winter is here. My sheet says so."

---

## A word for you

Today you used a spreadsheet to find a **decision** hidden in a shop full of cloth. You didn't just calculate; you helped a man see his business clearly for the first time in thirty years. That's not typing. That's thinking. Well done, my friend.

---

## Notes (hard words explained)

- **[N1] Stock value:** the total money value of the goods a shop has but hasn't sold yet. Price × quantity in stock.
