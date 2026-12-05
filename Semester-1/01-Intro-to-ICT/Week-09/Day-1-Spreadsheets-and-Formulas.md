# ICT Week 9, Day 1: Spreadsheets: Tables That Can Think

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** a computer with **Microsoft Excel** or **LibreOffice Calc** (free, installed together with Writer in Week 6), notebook

---

## Welcome to Week 9

Assalam o Alaikum, my friend. Welcome to the second half of ICT! In Week 7 you made tables in Word. They looked neat, but they were "dead": if you changed a number, the total didn't change. This week you'll meet tables that are **alive**: **spreadsheets**. You type a number, and the totals, averages and charts update **by themselves**. This is the first time the computer will do maths **for** you. It is also your first step toward programming.

## Yesterday, today, tomorrow

- **Last weeks:** word processing, tables in Word, the midterm.
- **Today:** what a spreadsheet is, **cells and addresses**, entering data, and writing your first **formulas**.
- **Tomorrow:** **functions** (SUM, AVERAGE, MIN, MAX, COUNT), ranges, and number formatting.

## Our story: The account book (Chapter 41)

Uncle's account book was thick and tired. Every page had columns: date, item, money in, money out. At the bottom of each page, a total written in pencil, rubbed out and written again.

"Last month," Uncle said, "I added one column wrong. I thought I made 3,000 rupees profit. Really, I lost 500. I only found out when I couldn't pay the electricity bill."

Zarak opened **Excel** on the shop computer. It looked like a giant empty table, with letters across the top (A, B, C...) and numbers down the side (1, 2, 3...).

"Chacha, tell me one day's sales."

Uncle read: "Charger 450, earphones 300, screen protector 200."

Zarak typed them into three boxes. In a fourth box, he typed a strange line that Uncle had never seen: `=B1+B2+B3`. He pressed Enter. The box showed **950**.

Then Zarak changed the charger price to 500. The 950 instantly became **1000**.

Uncle stared. "It... corrected itself?"

> **Big question for you:** The spreadsheet calculates instantly and never gets tired. But it only calculates what you tell it to. If you write the wrong formula, it will give a wrong answer perfectly, every time. Remember "garbage in, garbage out" from Week 1? When a machine does our thinking, how do we know when to trust it?

---

## Today's goals

1. Explain what a **spreadsheet** is and where it is used.
2. Name the parts of the screen: **cell, row, column, cell address, formula bar, sheet tab**.
3. Enter **text, numbers and dates**.
4. Write **formulas** with `+ - * / ^` and understand the **order of operations**.
5. Use **AutoFill** to copy formulas.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, then 3 minutes typing numbers on the top row (`1250 340 75 1999 ...`). Spreadsheets need fast numbers!

---

## Part 1: What is a spreadsheet?

A **spreadsheet** **[N1]** is a program that arranges data in a big grid of rows and columns, and can **calculate** with that data automatically.

| Program | Cost |
|---|---|
| **Microsoft Excel** | Paid (often on university and office computers) |
| **LibreOffice Calc** | **Free**, open-source (you already have it if you installed LibreOffice) |
| **Google Sheets** | **Free**, in the browser, needs internet |

Where are spreadsheets used? Almost everywhere: shop accounts, school marks and results, salaries, budgets, cricket statistics, hospital records, government reports. Many office jobs in Pakistan ask: "Do you know Excel?" After this week and next, your answer will be **yes**.

---

## Part 2: The spreadsheet screen

Open **Excel** → **Blank workbook** (or **LibreOffice Calc**).

```
     ┌─ Name Box     ┌─ Formula bar
     ▼               ▼
   [ B3 ]  fx [ =B1+B2              ]
   ┌────┬─────────┬─────────┬─────────┐
   │    │    A    │    B    │    C    │ ← column letters
   ├────┼─────────┼─────────┼─────────┤
   │ 1  │         │         │         │
   ├────┼─────────┼─────────┼─────────┤
   │ 2  │         │         │         │ ← row numbers
   ├────┼─────────┼─────────┼─────────┤
   │ 3  │         │ ██████  │         │ ← the active cell is B3
   └────┴─────────┴─────────┴─────────┘
   [ Sheet1 ][ + ]   ← sheet tabs
```

| Part | Meaning |
|---|---|
| **Column** | Up-and-down line of cells, named by **letters**: A, B, C... Z, AA, AB... |
| **Row** | Across line of cells, named by **numbers**: 1, 2, 3... |
| **Cell** | One box, where a column and a row meet |
| **Cell address** **[N2]** | The cell's name: column letter + row number. **B3** = column B, row 3 |
| **Active cell** | The selected cell (with a thick border) |
| **Name Box** | Top-left; shows the active cell's address |
| **Formula bar** | Shows what is **really** inside the active cell |
| **Sheet tabs** | A file (called a **workbook** **[N3]**) can have many sheets, like pages |

Think of cell addresses like seats in a cricket stadium: "Block **B**, seat **3**". Every cell has a unique address, just like every file has a unique path (Week 3)!

---

## Part 3: Entering data

1. Click cell **A1**. Type `Item`. Press **Enter** (moves down) or **Tab** (moves right).
2. In **B1** type `Price`.
3. In A2 to A4 type: `Charger`, `Earphones`, `Screen protector`.
4. In B2 to B4 type: `450`, `300`, `200`.

Notice:
- **Text** lines up on the **left** of the cell.
- **Numbers** line up on the **right**. This is how you can tell if Excel understood your entry as a number!
- To fix a cell: click it and type again, or press **F2** to edit inside it (just like renaming a file!).
- If text is too long, **double-click** the line between column letters A and B to widen column A automatically.

Dates: type `4/12/2026` or `4-Dec-2026`. Excel recognises it as a **date** (it goes to the right, like a number).

> ⚠️ Don't type `Rs 450` or `450 rupees` in a number cell. That makes it **text**, and Excel can't add it! Type only `450`. We'll show "Rs" with formatting tomorrow.

---

## Part 4: Formulas: making the cells think

A **formula** **[N4]** is an instruction that calculates something. **Every formula starts with `=`**.

### Your first formula

1. Click **B5**.
2. Type: `=B2+B3+B4`
3. Press **Enter**. The cell shows **950**.
4. Click **B5** again. Look at the **formula bar**: it shows `=B2+B3+B4`. The cell shows the **result**; the formula bar shows the **recipe**.
5. Now change **B2** to `500`. Watch B5 change to **1000** automatically!

This is the magic: the formula uses **addresses**, not numbers. So when the numbers change, the answer changes.

> 💭 **Pause and think:** The formula `=B2+B3+B4` doesn't say "add 450 + 300 + 200". It says "add **whatever is in** these three places". This is a very deep idea. In programming, you'll call these places **variables**. A recipe that says "add the salt from the jar" works with any jar of salt; a recipe that says "add these exact grains" only works once. Which kind of instruction is more powerful?

### The operators

| Symbol | Meaning | Example | Result |
|---|---|---|---|
| `+` | add | `=10+5` | 15 |
| `-` | subtract | `=10-5` | 5 |
| `*` | multiply | `=10*5` | 50 |
| `/` | divide | `=10/5` | 2 |
| `^` | power | `=2^3` | 8 (remember 2ⁿ from Week 4!) |

Note: the computer uses `*` for multiply (not ×) and `/` for divide (not ÷).

### Order of operations

Excel follows the maths rule you learned at school (often called **BODMAS** **[N5]**):

1. **B**rackets `( )` first
2. **O**rders (powers) `^`
3. **D**ivision and **M**ultiplication `/ *` (left to right)
4. **A**ddition and **S**ubtraction `+ -` (left to right)

| Formula | Working | Result |
|---|---|---|
| `=2+3*4` | 3 × 4 = 12, then 2 + 12 | **14** |
| `=(2+3)*4` | 2 + 3 = 5, then 5 × 4 | **20** |
| `=10-4/2` | 4 ÷ 2 = 2, then 10 − 2 | **8** |
| `=2^3+1` | 2³ = 8, then 8 + 1 | **9** |

### Worked example: quantity × price

Make this sheet (starting in A1):

| | A | B | C | D |
|---|---|---|---|---|
| 1 | Item | Quantity | Price | Total |
| 2 | Charger | 3 | 450 | |
| 3 | Earphones | 5 | 300 | |
| 4 | USB cable | 10 | 150 | |

1. In **D2** type `=B2*C2` → Enter. Result: **1350**.
2. Now, instead of typing the formula again for D3 and D4, use **AutoFill** **[N6]**:
   - Click **D2**.
   - Put the mouse on the tiny square at the **bottom-right corner** of the cell (the **fill handle**). The cursor becomes a thin **+**.
   - **Drag down** to D4. Let go.
3. D3 shows **1500**, D4 shows **1500**.
4. Click **D3** and look at the formula bar: `=B3*C3`. Excel changed the row numbers **automatically**! This is called a **relative reference**. (More tomorrow.)
5. In **D5** type `=D2+D3+D4` → **4350**. The day's total sales.

---

## Summary (read twice)

- A **spreadsheet** is a grid of cells that can **calculate**. Excel (paid), Calc and Google Sheets (free).
- A **cell address** = column letter + row number, e.g. **B3**.
- **Text** goes left, **numbers** go right. Don't type "Rs" inside number cells.
- Every **formula** starts with `=`. Use **addresses**, not fixed numbers, so results update automatically.
- Operators: `+ - * / ^`. Order: **brackets → powers → × ÷ → + −**.
- **AutoFill** (drag the fill handle) copies a formula and adjusts the addresses.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including numbers.
- [ ] Opened Excel or Calc; found cell, row, column, Name Box, formula bar, sheet tabs.
- [ ] Entered text, numbers and a date; saw text left, numbers right.
- [ ] Wrote `=B2+B3+B4`, then changed a number and watched it update.
- [ ] Tried all 5 operators.
- [ ] Worked out the 4 BODMAS examples on paper, then checked them in Excel.
- [ ] Made the quantity × price sheet with AutoFill.
- [ ] Saved as `ICT\Week-09\first-sheet.xlsx`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Look at the formula bar, not the cell.** The cell shows the result. The formula bar shows the truth. When something looks wrong, always click the cell and read the formula bar. Professionals do this hundreds of times a day.

## Study tip

**Predict before Enter.** Before pressing Enter on a formula, say the answer in your head. If Excel disagrees, find out why. Same habit as "predict, then check" from Lab 4.

---

## Revision questions

1. What is a spreadsheet? Name 2 programs.
2. What is the address of the cell in column D, row 7?
3. Why must every formula start with `=`?
4. Work out without Excel: (a) `=5+2*3` (b) `=(5+2)*3` (c) `=20/4-1` (d) `=3^2*2`
5. What does AutoFill do to a formula like `=B2*C2` when you drag it down one row?

## Homework

1. Make a sheet of **5 things your family bought this week**, with columns: Item | Quantity | Price | Total. Use formulas for Total and a grand total at the bottom. Save as `family-shopping.xlsx` in `Week-09`.
2. Change one price. Did all the totals update? Write in your notebook how that felt compared to adding by hand.

---

## Connections: how today links to everything else

- **Week 7:** Word tables looked neat. Spreadsheet tables **calculate**.
- **Week 3:** cell addresses are like file paths: unique names for places.
- **Week 4:** `=2^8` gives 256, the number of patterns in a byte!
- **Tomorrow:** functions like SUM and AVERAGE, which save you from long formulas.
- **Programming Fundamentals:** formulas are your first taste of programming: instructions, operators, order of operations, and "variables" (cells).
- **Probability and Statistics (this semester):** you will use spreadsheets to calculate averages and more.

## End of Chapter 41

That evening, Zarak typed one full page of Uncle's account book into Excel. At the bottom, he wrote a formula to add the whole column. The answer was **12,450**.

Uncle checked his pencil total on the page: **12,540**.

They looked at each other. Ninety rupees different. Zarak checked the formula: correct. They checked every number Zarak had typed: correct. Then Uncle checked his own pencil sums... and found it. He had written 540 where it should have been 450. Two digits swapped.

Uncle closed the old book slowly. "Twenty years," he said. "Twenty years of adding by hand." Then he laughed. "Teach me this thing, Zarak."

---

## A word for you before you sleep

Today you wrote formulas: instructions that the computer follows by itself. That is the very first step of programming. You didn't notice, but you just gave a machine a rule, and it obeyed. In a few weeks, you'll do the same in Python. You're already on the way.

---

## Notes (hard words explained)

- **[N1] Spreadsheet:** a program (or file) with a grid of rows and columns that can store data and calculate with it automatically.
- **[N2] Cell address:** the name of a cell: its column letter and row number, like A1 or C12.
- **[N3] Workbook:** a spreadsheet file. It can contain several sheets (pages). Excel saves workbooks as `.xlsx`.
- **[N4] Formula:** an instruction in a cell that calculates a result. It always starts with `=`.
- **[N5] BODMAS:** the order of operations in maths: Brackets, Orders (powers), Division and Multiplication, Addition and Subtraction.
- **[N6] AutoFill:** dragging the small square at a cell's corner to copy its content or formula into nearby cells, adjusting the addresses automatically.
