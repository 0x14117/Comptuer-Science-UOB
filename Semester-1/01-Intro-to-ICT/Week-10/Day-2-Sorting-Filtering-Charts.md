# ICT Week 10, Day 2: Sorting, Filtering and Charts

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Excel or Calc, `uncle-shop.xlsx` and `household-budget.xlsx`, notebook

---

## Welcome back

Yesterday your sheet learned to decide. Today it learns to **organise** and to **draw**. You'll put the best item at the top with one click, hide the rows you don't need, and turn a column of numbers into a picture that anyone can understand, even someone who can't read the numbers. Like Bibi.

## Yesterday, today, tomorrow

- **Yesterday:** comparisons, IF, nested IF, COUNTIF.
- **Today:** **sort**, **filter**, and **charts** (pie, column, line).
- **Tomorrow:** Lab 10: a class marks sheet with grades and charts.

## Our story: A roti with slices (Chapter 47)

Bibi sat beside Zarak and looked at the budget on the screen. Rows of English words and numbers.

"Show me where the money goes," she said. "Not numbers. Show me."

Zarak remembered what Uncle had asked for: "a round picture, like a roti, with a big piece for each item." He selected the expenses and clicked **Insert → Pie**.

A circle appeared, cut into coloured slices. One slice was much bigger than all the others.

Bibi pointed at it straight away. "That one. That's flour."

"Yes, Bibi! How did you know?"

"Because it's the biggest," she said, as if it were obvious. "Flour is always the biggest."

She hadn't read a single word. The picture had spoken to her directly.

> **Big question for you:** Bibi understood the chart in one second, but the table of numbers meant nothing to her. Why does the brain understand pictures faster than numbers? People drew pictures on cave walls thousands of years before anyone wrote numbers. Is a picture a kind of language? What can a picture say that words can't, and what can words say that pictures can't?

---

## Today's goals

1. **Sort** a table by one column, safely, without mixing up rows.
2. **Filter** a table to show only some rows.
3. Make a **pie**, a **column** and a **line** chart.
4. Choose the **right chart** for the question.
5. Add a **title**, **labels** and a **legend** to a chart.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** 10 minutes + 5 minutes of the next **typing.com** lesson.

---

## Part 1: Sorting

**Sorting** **[N1]** puts rows in order: smallest to largest, largest to smallest, or A to Z.

Open `uncle-shop.xlsx`. Uncle wants the most profitable item at the top.

1. Select **A4:I12**: the header row and all the item rows, but **not** the Total row. (Never select a single column!)
2. **Data → Sort**. (Calc: Data → Sort.)
3. Check that **"My data has headers"** is ticked.
4. **Sort by:** `Total profit`. **Order:** **Largest to Smallest**. OK.

Now Mobile repair (4,900) is on top, then Power bank (2,800), then Earphones (2,250), and Mobile cover (1,500) is at the bottom.

**Why not the Total row?** If row 13 (Total) is included in the sort, the total of 18,400 is the biggest number, so it jumps to the top! If that happens, press **Ctrl + Z**. (If you only click one cell, Excel guesses the table and often includes the Total row. That's why we select it ourselves.)

### The big danger: sorting one column alone

Try this on purpose, then undo it:

1. Select **only** G5:G12.
2. Data → Sort → if Excel warns you, choose **"Continue with the current selection"** → Largest to Smallest.
3. Look: the profits moved, but the item names didn't. Now the sheet says the **phone charger** made 4,900! Every row is wrong.
4. **Ctrl + Z** immediately.

> 💭 **Pause and think:** One wrong click mixed up the whole table, and the numbers still *looked* fine. A row is a family: the name, price and profit belong together. When you separate them, the data tells lies. Where else in life do things only make sense when they stay together?

Quick sort buttons: **Data → A→Z** or **Z→A** sort by the column of the cell you clicked, keeping rows together. Good for fast work, but check the Total row didn't move.

---

## Part 2: Filtering

A **filter** **[N2]** hides the rows you don't need, without deleting them.

1. Click inside the table → **Data → Filter**. Small arrows appear in the header row.
2. Click the arrow on **Rating** (column I from yesterday) → untick **OK** → OK.
3. Only the 3 **Star** rows are left. The row numbers turn **blue**: a sign that some rows are hidden.
4. Try a number filter: arrow on **Qty sold** → **Number Filters → Greater Than** → `10` → OK. (Clear the Rating filter first.)
5. To show everything again: **Data → Clear**, or click **Filter** again to remove the arrows.

**Remember:** filtered rows are only **hidden**, not gone. Nothing is deleted.

---

## Part 3: Charts

A **chart** **[N3]** is a picture of numbers. There are many kinds, but three do most of the work:

| Chart | Best for | Question it answers | Example |
|---|---|---|---|
| **Pie** | parts of **one whole** | "What share of the total is each part?" | where the budget goes |
| **Column** (or bar) | **comparing** things | "Which is bigger?" | profit of each item |
| **Line** | **change over time** | "Is it going up or down?" | sales month by month |

### Chart 1: Pie: Bibi's budget

1. Open `household-budget.xlsx`.
2. Select **A9:A17** (the names). Hold **Ctrl** and select **C9:C17** (the actual amounts).
3. **Insert → Pie** → the first 2-D Pie.
4. Click the title → type `Where Our Money Went in December`.
5. Click the **+** next to the chart (Calc: right-click → Insert Data Labels) → tick **Data Labels** → choose **Percentage**.

Flour and groceries is the biggest slice: **37.7%**, the same number as E9 in your sheet. The chart and the table agree.

### Chart 2: Column: Uncle's profit

1. In `uncle-shop.xlsx`, select **A4:A12**, hold **Ctrl**, select **G4:G12**.
2. **Insert → Column** → Clustered Column.
3. Title: `Profit by Item (One Week)`.
4. If the table is sorted largest to smallest, the columns go down like stairs. Easy to read!

### Chart 3: Line: six months of sales

In a new sheet of `uncle-shop.xlsx` (click **+** next to the tabs, name it `Monthly`), type:

| | A | B |
|---|---|---|
| 1 | **Month** | **Sales** |
| 2 | Jul | 38000 |
| 3 | Aug | 41000 |
| 4 | Sep | 36500 |
| 5 | Oct | 44000 |
| 6 | Nov | 46500 |
| 7 | Dec | 52000 |

Select **A1:B7** → **Insert → Line** → Line with Markers. Title: `Shop Sales, July to December`.

The line dips in September (the monsoon, when fewer people came to the bazaar) and then climbs. In one look, Uncle can see his business is **growing**.

### The parts of a chart

| Part | What it is |
|---|---|
| **Title** | what the chart is about. Always add one! |
| **Axis** **[N4]** | the scale lines: the horizontal one (categories, like months) and the vertical one (values, like rupees) |
| **Legend** **[N5]** | the key that says which colour means what |
| **Data labels** | the numbers written on the chart itself |

### Good charts and bad charts

- **One message per chart.** Ask: what is the one thing this chart should show?
- **Pie charts: keep the slices few.** Bibi's 9 slices are already the most a pie should have. More than that becomes a crumbled roti.
- **No 3-D.** It looks fancy but bends the sizes, so it misleads the eye.
- **Always a title**, and units (Rs, %, marks) where needed.
- **Don't use a pie for time.** Months are not "parts of a whole". Use a line.

---

## Summary (read twice)

- **Sort**: click inside the table → Data → Sort. Never sort one column alone.
- Select the table **without** the Total row before sorting.
- **Filter**: Data → Filter → arrows. It hides rows; it doesn't delete them.
- **Pie** = parts of a whole. **Column** = compare. **Line** = change over time.
- Select labels + values (use **Ctrl** for separate columns) → **Insert** → chart.
- Every chart needs a **title**. Keep it simple: no 3-D, few slices.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Sorted Uncle's items by profit, largest first, with rows kept together.
- [ ] Tried the "one column" mistake on purpose and undid it.
- [ ] Filtered to show only Stars, then Qty > 10; cleared filters.
- [ ] Pie chart of Bibi's budget with percentages.
- [ ] Column chart of Uncle's profit.
- [ ] Line chart of six months' sales.
- [ ] Every chart has a title.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**F11 makes an instant chart.** Click inside a small table and press **F11** (Excel). A column chart appears on its own new sheet. Fast for a quick look; then make a proper one for your report. Also: **Alt + F1** puts a quick chart on the same sheet.

## Study tip

**Draw it before you click it.** Before making any chart, sketch it in your notebook in 30 seconds: which chart type, what goes along the bottom, what goes up the side. If you can't sketch it, you don't yet know what you want to show.

---

## Revision questions

1. Why should you never sort just one column of a table?
2. What is the difference between **sorting** and **filtering**?
3. Which chart would you use for: (a) your marks in 5 subjects, (b) your typing speed over 10 weeks, (c) how you spend 24 hours of a day?
4. Name the 4 parts of a chart.
5. Why are 3-D charts often a bad idea?

## Homework

1. Make a sheet of your **typing speeds** from PROGRESS.md (Week 1 to now). Make a **line chart**. Is your line going up? Put the chart in your notebook (draw it) and write one sentence about it.
2. Make a **pie chart** of how you spend a normal day: sleep, classes, study, travel, family, phone, other (hours that add up to 24).

---

## Connections: how today links to everything else

- **Week 9:** your budget and shop sheets now become pictures.
- **Yesterday:** IF made Stars; today Filter shows only Stars.
- **Week 11 (next):** presentations. Charts are the strongest slides you can show.
- **Probability and Statistics:** charts and graphs are a big part of this subject. You'll meet histograms and more.
- **Data Structures (Year 2):** sorting is one of the most studied problems in computer science. Your one click hides very clever programs.

## End of Chapter 47

Bibi made Zarak print the pie chart. She folded it carefully and put it inside the tin box, on top of the bundles.

"Now when I make the bundles," she said, "I look at the roti first."

The next day, Uncle came by and saw the line chart of six months. He traced the line with his finger: down in September, then up, up, up to December.

"I didn't know," he said quietly. "I thought this year was a bad year. I was worried all autumn. But look: it's the **best** year."

"The September dip made you worried, Chacha. But it was only one month."

Uncle shook his head and smiled. "One bad month, and I forgot five good ones."

---

## A word for you before you sleep

Today you learned to turn numbers into pictures. This is a real superpower: managers, doctors, scientists and governments decide big things by looking at charts. But remember Uncle: a good chart doesn't only show numbers. It can calm a worry or show a truth that was hiding. Use that power honestly.

---

## Notes (hard words explained)

- **[N1] Sorting:** arranging rows in order, for example from largest to smallest or from A to Z.
- **[N2] Filter:** a tool that hides the rows that don't match a condition, so you see only the rows you want. Nothing is deleted.
- **[N3] Chart:** a picture that shows numbers, like a pie, column or line chart. Also called a graph.
- **[N4] Axis (plural: axes):** a line on a chart with a scale. The horizontal one is the x-axis; the vertical one is the y-axis.
- **[N5] Legend:** the small key on a chart that tells you what each colour or symbol means.
