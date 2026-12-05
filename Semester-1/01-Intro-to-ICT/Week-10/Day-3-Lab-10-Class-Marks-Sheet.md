# ICT Week 10, Day 3: Lab 10: A Class Marks Sheet with Grades and Charts

**Type:** Lab (hands-on practical)
**Time:** about 2 hours
**You need:** Excel or Calc, notebook

---

## Hello, my friend

Today you build the sheet that every teacher in the world needs: a **result sheet** **[N1]**. Marks go in; totals, grades, pass or fail, class average, and two charts come out, all by themselves. You'll use everything from Week 9 and this week together. Go slowly, check each expected value, and enjoy watching it all come alive.

## Yesterday, today, tomorrow

- **Day 1:** IF, nested IF, COUNTIF.
- **Day 2:** sorting, filtering, charts.
- **Today:** Miss Saima's full class result sheet.
- **Tomorrow:** Ghani Lala's cloth shop, on your own.

## Our story: Miss Saima's weekend (Chapter 48)

Miss Saima came into the shop looking tired.

"Every term, the same thing," she said. "I have marks for quizzes, the midterm and the final, for every student. I add them on a calculator, then I work out each grade with the rule on the wall, then I count how many A's and B's for the principal. It takes my **whole weekend**. And last term I made a mistake: I gave a boy a C when he had a B. His mother came to school. I felt terrible."

Zarak opened Excel. "Miss, give me your marks list. Let's make your weekend come back."

She handed him a paper with ten names on it. Near the bottom, Zarak noticed one total circled in red pen: **49**.

"What's this circle, Miss?"

She sighed. "Noman. One mark away from passing. I don't know what to do about him."

> **Big question for you:** A rule says 50 is a pass and 49 is a fail. The computer will apply that rule perfectly, without any feeling. But Noman is a real boy, and one mark is a very small thing. Is it fair to treat 49 and 50 so differently? Who should decide when a rule should bend: the machine, the teacher, or nobody? What makes a rule fair?

---

## Lab goals

1. Calculate **totals** for every student with SUM.
2. Give **grades** with a nested IF, and **Pass/Fail** with an IF.
3. Calculate class **average, highest, lowest**, and **count** grades with COUNTIF.
4. **Sort** the class by total.
5. Make a **column chart** of totals and a **pie chart** of grades.
6. Format it well, with red for "Fail".

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Then type the 10 names below twice, quickly. You'll type them once more in the sheet.

---

## Part A: Set up the sheet (15 minutes)

1. New workbook → save as `ICT\Week-10\class-results.xlsx`. Rename the sheet `Section A`.
2. **A1**: `Class Result: ICT, Section A`. Bold, size 14.
3. Type this (row 3 is the header):

| | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| 3 | **No** | **Name** | **Quiz (20)** | **Midterm (30)** | **Final (50)** | **Total (100)** | **Grade** | **Result** |
| 4 | 1 | Ayesha | 18 | 26 | 44 | | | |
| 5 | 2 | Bilal | 15 | 20 | 35 | | | |
| 6 | 3 | Fatima | 17 | 24 | 40 | | | |
| 7 | 4 | Hamza | 10 | 14 | 22 | | | |
| 8 | 5 | Imran | 12 | 18 | 30 | | | |
| 9 | 6 | Khadija | 16 | 22 | 38 | | | |
| 10 | 7 | Noman | 9 | 15 | 25 | | | |
| 11 | 8 | Sana | 14 | 19 | 32 | | | |
| 12 | 9 | Usman | 13 | 17 | 20 | | | |
| 13 | 10 | Zainab | 19 | 28 | 47 | | | |

**Tip for the No column:** type `1` in A4 and `2` in A5, select both, and AutoFill down. Excel continues the pattern: 3, 4, 5...

4. Below the table, in column A or B, type the labels: **B15** `Class average`, **B16** `Highest`, **B17** `Lowest`.
5. To the right, the summary box: **J3** `Grade`, **K3** `Students`. **J4** to **J7**: `A`, `B`, `C`, `F`. **J8** `Total`. **J10** `Passed`. **J11** `Pass %`.

---

## Part B: The formulas (40 minutes)

Do each one, then **check the expected value** before moving on.

### Totals, grades, results

| Cell | Formula | Then | Expected |
|---|---|---|---|
| **F4** | `=SUM(C4:E4)` | AutoFill to F13 | Ayesha 88, Noman 49, Zainab 94 |
| **G4** | `=IF(F4>=80,"A",IF(F4>=65,"B",IF(F4>=50,"C","F")))` | AutoFill to G13 | Ayesha A, Bilal B, Usman C, Hamza F |
| **H4** | `=IF(F4>=50,"Pass","Fail")` | AutoFill to H13 | 8 Pass, 2 Fail |

Look at the **edges**: Sana has exactly **65** (B, not C). Usman has exactly **50** (C and Pass). Noman has **49** (F and Fail). If any of these is wrong, check `>=` in your formula.

### Class statistics

| Cell | Formula | Then | Expected |
|---|---|---|---|
| **C15** | `=AVERAGE(C4:C13)` | AutoFill **right** to F15 | 14.3, 20.3, 33.3, **67.9** |
| **C16** | `=MAX(C4:C13)` | AutoFill right to F16 | 19, 28, 47, **94** |
| **C17** | `=MIN(C4:C13)` | AutoFill right to F17 | 9, 14, 20, **46** |

### Grade counts

| Cell | Formula | Then | Expected |
|---|---|---|---|
| **K4** | `=COUNTIF($G$4:$G$13,J4)` | AutoFill to K7 | A 3, B 3, C 2, F 2 |
| **K8** | `=SUM(K4:K7)` | | **10** (check total!) |
| **K10** | `=COUNTIF(H4:H13,"Pass")` | | 8 |
| **K11** | `=K10/COUNT(F4:F13)` | format as % | **80%** |

**Two new ideas in K4:**

- The condition is a **cell** (J4), not typed text. When you AutoFill, J4 becomes J5 (B), J6 (C), J7 (F). One formula counts all four grades!
- The range has **`$`** so it stays G4:G13 in every row. (Without `$`, it would slide down to G5:G14, G6:G15... and miss students.)

> 💭 **Pause and think:** K8 must be **10**, because every student gets exactly one grade. That's your check total. And 3 + 3 + 2 + 2 = 10. If your K8 says 9 or 11, one formula is wrong. Who knew counting could catch mistakes?

---

## Part C: Format it (20 minutes)

1. **Header row 3:** bold, fill colour, **Wrap Text**, centred.
2. **Columns C to H:** centred.
3. **Row 15 (average):** 1 decimal place.
4. **Borders:** all borders on A3:H13 and on J3:K8.
5. **Freeze panes** at **C4** (names and headers stay visible).
6. **Red for Fail:** select **H4:H13** → **Conditional Formatting → Highlight Cells Rules → Equal To** → type `Fail` → **Light Red Fill with Dark Red Text**. (Calc: Format → Conditional → Condition → "Cell value is equal to" `"Fail"` → style "Bad".)
7. **Green for A:** select **G4:G13** → Equal To → `A` → **Green Fill**.

---

## Part D: Sort the class (10 minutes)

The principal wants the list from the top student down.

1. Select **A3:H13** (header and students only, **not** rows 15–17).
2. **Data → Sort** → My data has headers ✓ → Sort by **Total (100)** → **Largest to Smallest** → OK.

Check: Zainab (94) is first, Ayesha (88) second, Fatima (81) third, and Hamza (46) is last.

**Notice:** the No column got mixed up (10, 1, 3...). That's fine: it was the old order. Now the **position** in the list is the rank.

**Notice 2:** the averages in row 15 didn't change. The same numbers are still in C4:F13, just in a different order. Sorting changes the **order**, never the **values**.

---

## Part E: Two charts (20 minutes)

### Chart 1: Column chart: every student's total

1. Select **B3:B13**, hold **Ctrl**, select **F3:F13**.
2. **Insert → Column → Clustered Column**.
3. Title: `Total Marks, Section A`.
4. Because you sorted, the columns go down like stairs from Zainab to Hamza.
5. Optional: add **Data Labels** so each column shows its number.

### Chart 2: Pie chart: how many of each grade

1. Select **J3:K7** (grades and counts, **not** the Total row 8!).
2. **Insert → Pie**.
3. Title: `Grades in Section A`.
4. Data labels → **Value** (shows 3, 3, 2, 2) or **Percentage** (30%, 30%, 20%, 20%).

Drag both charts below or beside the table so nothing is covered.

**Why not a pie for totals?** Ten students' totals are not "parts of one whole". A pie would say Zainab "owns 14% of all marks", which means nothing. The grade counts **are** parts of one whole: the whole class. Choose the chart that fits the question.

---

## Part F: Ask your sheet questions (10 minutes)

Answer in your notebook, using only the sheet:

1. Who got the highest total? The lowest?
2. What is the class average? How many students are **above** it? (Count them by eye, or try `=COUNTIF(F4:F13,">"&F15)`. The `&` joins ">" and the average into one condition.)
3. Which part was hardest for the class: quiz, midterm or final? (Compare each average with its maximum marks: 14.3 of 20 is 71.5%. Work out the other two.)
4. **Try it:** Miss Saima finds a marking mistake. Noman's final was really **26**, not 25. Find Noman's row (it moved when you sorted!) and change his Final to 26. What changes, by itself? (Total, grade, result, red colour, counts, pass %, both charts.) Write the new pass %.
5. Leave Noman at 26. That was a real correction. Then answer the Big question again: how is **correcting a mistake** different from **bending a rule**?

---

## Expected result

- [ ] `class-results.xlsx`, sheet named `Section A`.
- [ ] Totals, grades and results correct, including the edges (Sana 65 B, Usman 50 C, Noman 49 F before the correction).
- [ ] Average 67.9, highest 94, lowest 46.
- [ ] Grade counts with one COUNTIF formula and a check total of 10.
- [ ] Pass % shown as a percentage.
- [ ] Sorted largest to smallest; red Fail, green A; frozen panes.
- [ ] Column chart and pie chart, both with titles.
- [ ] Part F answers in your notebook.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| Everyone gets "A" | Check the order of your nested IF: the highest level (80) must come first. |
| Sana gets C instead of B | You used `>` instead of `>=`. 65 is not greater than 65, but it is equal. |
| `#NAME?` in the Grade column | A letter has no quotes: write `"A"`, not `A`. |
| K5 to K7 show 0 or wrong numbers | The range moved. Use `$G$4:$G$13` in K4, then AutoFill again. |
| After sorting, names and marks don't match | You sorted one column alone. **Ctrl + Z** and select A3:H13. |
| The pie has a giant slice called "Total" | You included row 8 (Total). Select only J3:K7. |
| Formula error with commas | Your computer may use `;`. Write `=IF(F4>=50;"Pass";"Fail")`. |

---

## Lab questions

1. Why must the nested IF check 80 first and 50 last?
2. Why does K4 use `$G$4:$G$13` and `J4` (no `$`)?
3. Why is a pie chart right for grade counts but wrong for students' totals?
4. Does sorting change the class average? Why or why not?
5. Miss Saima spent a whole weekend each term. How long would next term take with this sheet? What could she do with the time she saves?

## Submission

Send Afaq a screenshot of your sheet with both charts visible (Windows + Shift + S), and your answers to Part F. 📸

---

## Checklist: tick when done

- [ ] Typing warm-up.
- [ ] Sheet set up and named; numbers AutoFilled.
- [ ] Totals, grades, results; edges checked.
- [ ] Average, highest, lowest for all four columns.
- [ ] Grade counts and check total = 10; pass %.
- [ ] Formatting with conditional colours; frozen panes.
- [ ] Sorted largest to smallest.
- [ ] Column chart and pie chart with titles.
- [ ] Part F answered; Noman's correction made.
- [ ] Lab questions answered; screenshot sent.

## Skill tip

**Ctrl + Shift + L** turns the filter arrows on and off in Excel. With a result sheet, filter **Result** to show only "Fail": now the teacher sees at once which students need extra help.

## Study tip

**Teach someone the grade ladder.** Explain to a family member how the nested IF decides a grade, using your fingers as the four steps of the ladder. If they understand, you have really understood it yourself.

---

## Connections: how today links to everything else

- **Week 9:** SUM, AVERAGE, MAX, MIN, COUNT, `$`, check totals, formatting.
- **This week:** IF, nested IF, COUNTIF, sorting, charts.
- **Your own university:** your real teachers almost certainly use a sheet just like this for **your** marks.
- **Week 11 (next):** presentations. Your charts can go straight onto a slide.
- **Programming Fundamentals:** in Python you'll write a grade program with `if`, `elif` and `else`, using the same ladder.
- **Probability and Statistics:** average, highest, lowest, and "how many above average" are the start of statistics.

## End of Chapter 48

Miss Saima watched as Zarak corrected Noman's final from 25 to 26. The 49 became 50. The F became C. The red cell turned white. The pie chart quietly changed its slices.

She put her hand on her heart. "I added his paper three times last term and got 25 every time. I must have missed one mark every time."

"The machine doesn't miss marks, Miss. But it only knows what we type. You found the real mistake. It just showed you what it means."

She stood up to leave, then stopped. "Zarak, would you teach me to do this myself? I don't want to need you every term."

Zarak smiled. That was the best thing anyone had asked him all week.

---

## A word for you

Today you built a tool that saves a teacher a whole weekend, every term, for years, and that will never give a student the wrong grade because of tired eyes. That is what computer science is for: giving people their time back, and making things fairer. Be proud.

---

## Notes (hard words explained)

- **[N1] Result sheet:** a table that shows each student's marks, total, grade and pass or fail for a course or exam.
