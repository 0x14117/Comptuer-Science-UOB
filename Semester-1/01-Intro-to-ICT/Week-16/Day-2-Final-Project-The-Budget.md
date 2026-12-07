# ICT Week 16, Day 2: The Final Project: The Budget

**Type:** Final project, part 2 of 3
**Time:** about 2 hours
**You need:** Excel or Calc, your proposal letter from yesterday, notebook

---

## Welcome back

Yesterday you gave Miss Saima's hope a voice. Today you give it **numbers**. You'll build the computer corner's **budget**, find out how much it really costs, discover the **gap** between the cost and the money available, and make a smart **Plan B** that fits. This is Weeks 9 and 10 in one sheet, plus one new function. Uncle's words on the envelope are your rule today: *make every rupee count*.

## Yesterday, today, tomorrow

- **Yesterday:** the project brief, the plan, the proposal letter.
- **Today:** the **budget**: formulas, `$`, IF, COUNTIF, a new friend called **SUMIF**, a chart, and Plan B.
- **Tomorrow:** the **slides**, the **safety poster**, and **delivery**.

## Our story: Every rupee (Chapter 77)

Zarak and Uncle went around the bazaar asking for prices. Shahid knew a man in Mardan who sold good used computers. The furniture maker near the mosque quoted for tables and chairs. Uncle knew the price of every cable and router by heart.

Back at the shop, Zarak typed it all in. When the last formula went in, the total appeared at the bottom: **Rs 164,100**.

Uncle whistled. "The Association will give 100,000. Not more."

Zarak stared at the number. Sixty-four thousand rupees too much. For a moment, he felt the plan falling apart.

Then he remembered Bibi with her tin box, Week 9. *Take a little from here, a little from there. Make the bundles fit.*

"Chacha," he said, "we don't need everything on the first day. What does a child need to **start** learning?"

> **Big question for you:** The dream cost 164,100. The money was 100,000. Many people, when the dream doesn't fit, give up on it completely. Others make the dream smaller, start, and grow it later. Which is wiser? When have you had to choose between "everything later" and "something now"?

---

## Today's goals

1. Build a budget table with **formulas**, **% of total** (`$`), and a **check total**.
2. Use **IF** to sort items into **Phase 1** and **Phase 2**.
3. Use **COUNTIF** and the new **SUMIF** to total each phase.
4. Show the **gap** between cost and money available, with an IF message.
5. Make a **Plan B** that fits the money, and a **chart** with an action title.

---

## Step 0: Typing warm-up (10 minutes)

**keybr.com**, then 3 minutes typing numbers: `28000 12000 18000 6000 2500 7000 2000 2500 1200`.

---

## Part 1: The budget table (35 minutes)

New workbook → `ICT\Final-Project\2-Budget\computer-corner-budget.xlsx`. Rename the sheet `Plan A`.

**A1:** `Computer Corner Budget: Plan A`. Bold, size 14.
**A3:** `Money available` **B3:** `100000`

Row 5 is the header. Type the items (these are **example prices** for practice; if you know real prices in your area, use them and note the source):

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 5 | **Item** | **Qty** | **Unit price** | **Total** | **% of total** | **Essential?** | **Phase** |
| 6 | Used desktop computer with monitor | 3 | 28000 | | | Yes | |
| 7 | UPS (power backup) | 1 | 12000 | | | Yes | |
| 8 | Printer | 1 | 18000 | | | No | |
| 9 | Wi-Fi router | 1 | 6000 | | | Yes | |
| 10 | Network cable and sockets | 1 | 2500 | | | Yes | |
| 11 | Table and chair set | 3 | 7000 | | | Yes | |
| 12 | Internet installation | 1 | 2000 | | | Yes | |
| 13 | Internet, monthly (months) | 6 | 2500 | | | Yes | |
| 14 | USB sticks for backups | 3 | 1200 | | | No | |
| 15 | **Total** | | | | | | |

(Why a UPS? In many places, electricity goes off often. A UPS **[N1]** keeps the computers on for a few minutes so the children can save their work and shut down safely. Week 2: RAM forgets everything without power!)

### Your formulas (you know all of these!)

| Cell | What | Check |
|---|---|---|
| **D6** → AutoFill to D14 | Qty × Unit price | D6 = 84,000 |
| **D15** | SUM of D6:D14 | **164,100** |
| **E6** → AutoFill to E14 | this total ÷ the grand total (needs `$`!) | E6 = 51.2% |
| **E15** | check total | **100%** |
| **G6** → AutoFill to G14 | IF Essential is `Yes` → `Phase 1`, otherwise `Phase 2` | 7 × Phase 1, 2 × Phase 2 |

---

## Part 2: Phases and the gap (25 minutes)

### A new function: SUMIF

You know **COUNTIF** (Week 10): it **counts** the cells that match a condition. **SUMIF** **[N2]** **adds** the matching ones:

```
=SUMIF( where to check , what to look for , what to add )
```

"Look down column G. Wherever it says Phase 1, add up the number in column D."

### The summary

Below the table, type the labels in column A and the formulas in column B:

| Cell | Label (A) | Formula (B) | Check |
|---|---|---|---|
| 17 | Phase 1 items | `=COUNTIF(G6:G14,"Phase 1")` | 7 |
| 18 | Phase 1 cost | `=SUMIF(G6:G14,"Phase 1",D6:D14)` | **142,500** |
| 19 | Phase 2 cost | `=SUMIF(G6:G14,"Phase 2",D6:D14)` | 21,600 |
| 20 | Check: Phase 1 + Phase 2 | `=B18+B19` | must equal D15 = 164,100 |
| 22 | Gap (Phase 1 − money available) | `=B18-$B$3` | **42,500** |
| 23 | Status | `=IF(B22>0,"Over budget","Within budget")` | Over budget |

Even **without** the printer and USB sticks, Phase 1 is **42,500 over** the money. Plan A doesn't fit.

### Format Plan A

1. Money in **Rs**, commas, 0 decimals. % with 1 decimal.
2. Header: bold, fill, wrap text. Borders on A5:G15.
3. Conditional formatting: **Phase 2** cells light grey; **B23** red when it says `Over budget` (Equal To).
4. Freeze panes at **B6**.

---

## Part 3: Plan B (30 minutes)

### Copy the sheet

Right-click the `Plan A` tab → **Move or Copy** → ✓ **Create a copy** → OK. Rename the copy `Plan B`. Change A1 to `Computer Corner Budget: Plan B`.

### Make it fit

Your job: change **quantities** (and, if you need, the Essential? column) in **Plan B** until the **Phase 1 cost** is **100,000 or less** and the status says **Within budget**.

Think like Miss Saima. Ask:

- What do the children need on **day one** to start learning?
- What can wait for **Phase 2** (next year, or another donor)?
- Is anything **unsafe** to cut? (Without a UPS, power cuts can damage computers and lose work.)

**Hint:** there are several good answers. One way is to start with **fewer computers and tables**, and pay for **fewer months** of internet now (the school can raise money for more months later). Every time you change a number, watch B18, B22 and B23 change by themselves.

When it fits, write in **A25**: `Plan B changes:` and in **A26 to A29**, one line each about what you changed and **why**.

### The chart

On **Plan B**, make a chart of the **Phase 1** items and their totals:

1. **Sort** Plan B's table (A5:G14, not row 15!) by **Phase** (A to Z), then you'll have the Phase 1 rows together.
2. Select the Phase 1 item names and their totals (use **Ctrl**).
3. **Insert → Column** (or **Pie**, if it makes sense: Phase 1 items are parts of one whole).
4. **Action title** (Week 11!): for example `Computers are half of what we need`, or `Rs 100,000 gets 30 children started`.
5. Move the chart next to the table.

> 💭 **Pause and think:** Plan B is smaller than the dream, but it's **real**: it fits the money, and it can start next month. Plan A was bigger, but it might never happen. Is a small thing that exists better than a big thing that doesn't? Where else does this idea apply: in studying, in business, in your own projects?

---

## Part 4: Check and back up (10 minutes)

Before you finish, check with **Ctrl + `** (show formulas):

- [ ] Every Total is a formula, not a typed number.
- [ ] Every % uses `$D$15`.
- [ ] Every Phase is an IF formula.
- [ ] B18 and B19 use SUMIF; B20 equals D15 (check total).
- [ ] Plan B's status says **Within budget**.
- [ ] No cell has "Rs" typed inside it (only formatting).

Then upload to Drive (`2-Budget`) and copy to USB.

---

## Summary

- Budget: **Qty × Price**, **SUM**, **% with `$`**, check total **100%**.
- **IF** puts each item in Phase 1 or Phase 2.
- **SUMIF(where, what, add)** adds the matching rows. **COUNTIF** counts them.
- **Gap** = cost − money available, with an IF status.
- **Plan B**: copy the sheet, change quantities until it fits, and explain why.
- Chart with an **action title**.

---

## Checklist: tick when done

- [ ] Plan A: table, all formulas, check totals (D15 = 164,100; E15 = 100%).
- [ ] Phase IF; COUNTIF; SUMIF; Phase 1 + Phase 2 = total; gap 42,500; status.
- [ ] Plan A formatted, with conditional formatting and freeze panes.
- [ ] Plan B: within budget; 4 lines explaining changes.
- [ ] Chart with an action title.
- [ ] Checked with Ctrl + `; backed up.

## Skill tip

**Name important cells.** Click **B3** → in the **Name Box** (left of the formula bar), type `Available` → Enter. Now you can write `=B18-Available` instead of `=B18-$B$3`. Named cells are always absolute, and formulas become easier to read. Try it on Plan B.

## Study tip

**Tonight, revise Weeks 9 and 10** using today's sheet: for each formula you wrote, say aloud **what** it does and **why** you chose it. You've just revised two weeks of spreadsheets in 15 minutes, with your own real example.

---

## Connections: how today links to everything else

- **Week 2:** why a UPS: RAM loses everything without power.
- **Week 9:** Bibi's budget: planned vs actual, `$`, check totals.
- **Week 10:** IF, COUNTIF, sorting, charts. And now SUMIF.
- **Week 11:** action titles.
- **Week 12:** the router, cables and internet packages in the budget.
- **Tomorrow:** your budget chart goes on a slide.

## End of Chapter 77

It took Zarak forty minutes and nine versions of Plan B. Two computers instead of three. Two table sets. Three months of internet instead of six. The printer and USB sticks waited for Phase 2.

On the ninth try, the cell B23 changed from red to white: **Within budget**. Phase 1: exactly **Rs 100,000**.

Uncle leaned in. "Only two computers? For thirty children?"

"Fifteen children per computer, Chacha. Two at a time, taking turns. Like the one bicycle Baba says his whole village shared when he was young." Zarak pointed at the screen. "And Phase 2 is ready. The moment someone gives more, we know exactly what to buy next."

Uncle was quiet. Then he said, "You know what's good about this sheet? It's **honest**. It doesn't pretend we have more money than we have."

---

## A word for you before you sleep

Today you faced a problem every real project faces: the dream costs more than the money. You didn't give up, and you didn't pretend. You made a plan that fits **and** a plan for later. That's how schools, businesses and countries are built: one honest phase at a time. Tomorrow, you'll present it.

---

## Notes (hard words explained)

- **[N1] UPS (Uninterruptible Power Supply):** a box with a battery that keeps a computer running for a few minutes when the electricity goes off, so you can save and shut down safely.
- **[N2] SUMIF:** a function that adds only the cells that match a condition, for example only the items marked "Phase 1".
