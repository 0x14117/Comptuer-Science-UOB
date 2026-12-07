# ICT Week 10, Day 5: Weekly Quiz and Revision

**Type:** Test yourself, then fix your weak spots
**Time:** about 1 hour
**You need:** pen, paper, a timer, Excel or Calc. **Notebook closed during the quiz.**

---

## Hello, friend

Last spreadsheet day! Two weeks ago you didn't know what a cell was. Today you'll write decisions, sort tables and draw charts from memory. Take a breath, read each question twice, and show yourself what you can do.

## Yesterday, today, tomorrow

- **This week:** comparisons, IF, nested IF, COUNTIF, sorting, filtering, pie, column and line charts.
- **Today:** check and fix.
- **Next week:** **presentations**: slides, design rules, and speaking to a room.

## Our story: The invitation (Chapter 50)

On Friday evening, a boy came running to Uncle's shop with a folded paper. It was from the **Buner Bazaar Traders' Association**.

Uncle read it out loud: "Dear Zarak, the traders of the bazaar have heard about your work for Ghani Lala. We invite you to speak at our monthly meeting, about how the computer can help our shops. Thirty members will attend."

Zarak's mouth went dry. "Thirty? Speak? Chacha, I can make sheets. I can't **talk** to thirty people. I'll forget everything."

Uncle folded the letter calmly. "You talked to Ghani Lala. You talked to Miss Saima. You talked to Bibi. Thirty people is just thirty Ghani Lalas."

"Thirty Ghani Lalas," Zarak repeated weakly. "That's what scares me."

> **Big question for you:** Zarak isn't afraid of the work; he's afraid of being **seen**. Many people with great skills never share them because they fear speaking. Why is standing in front of people so frightening, even when we know our subject? Is the fear about the audience, or about ourselves? What would you say to a friend who knows a lot but is too scared to speak?

---

## Step 0: Typing check (10 minutes)

**keybr.com** for 5 minutes. Speed in [PROGRESS.md](../../../PROGRESS.md).

---

## Part 1: The quiz (30 minutes, 22 marks)

### Section A: Multiple choice (1 mark each)

1. A1 contains `50`. What does `=IF(A1>=50,"Pass","Fail")` show?
   (a) Pass (b) Fail (c) TRUE (d) an error
2. Which operator means "not equal to"?
   (a) `!=` (b) `=/` (c) `<>` (d) `><`
3. Which chart is best for showing change over time?
   (a) pie (b) line (c) column (d) none
4. What does a **filter** do to rows that don't match?
   (a) deletes them (b) moves them to the bottom (c) hides them (d) colours them red
5. `=COUNTIF(B2:B9,"A")` gives:
   (a) the total of B2:B9 (b) how many cells in B2:B9 contain A (c) the first A (d) TRUE or FALSE
6. Before sorting a table, you should select:
   (a) only the column to sort by (b) the whole sheet (c) the whole table without the total row (d) the header row only

### Section B: Short answers (2 marks each)

7. Write a nested IF for cell **C2**: 90 or more shows `Excellent`, 60 or more shows `Good`, anything else shows `Try again`.
8. A student wrote `=IF(B2>=50,"C",IF(B2>=65,"B",IF(B2>=80,"A","F")))`. What will a mark of 92 get? Why is the formula wrong, and how do you fix it?
9. Which chart (pie, column or line) for each? (a) rainfall in Buner every month for a year (b) marks of 5 students in one test (c) how a family's money is shared between 6 expenses (d) the number of mobile phones sold each year since 2015.
10. (a) What is the difference between **sorting** and **filtering**? (b) What is a chart **legend**?

### Section C: Practical (8 marks), under 15 minutes

11. Make `ICT\Week-10\Quiz-10\quiz-10.xlsx`. Sheet name `Cricket`. Type:

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| 1 | **Player** | **Match 1** | **Match 2** | **Match 3** | **Total runs** | **Rating** |
| 2 | Asad | 45 | 30 | 60 | | |
| 3 | Bilal | 20 | 15 | 10 | | |
| 4 | Daud | 70 | 55 | 40 | | |
| 5 | Fahad | 5 | 25 | 30 | | |
| 6 | Jamal | 35 | 40 | 30 | | |
| 7 | Kashif | 50 | 10 | 38 | | |

   - (a) Data typed correctly; sheet named `Cricket`. (1 mark)
   - (b) **Total runs** with SUM, AutoFilled. (1 mark)
   - (c) **Rating** with IF: 100 or more → `Good`, otherwise `Work harder`. (2 marks)
   - (d) In A9 type `Good players`; in B9 a **COUNTIF** that counts the "Good" ratings. (1 mark)
   - (e) Table **sorted** by Total runs, largest first. (1 mark)
   - (f) A **column chart** of players and total runs, with a title. (2 marks)

**Total: 22 marks, counted out of 20.**

---

## Part 2: Mark yourself (10 minutes)

Open [Answers.md](Answers.md). Mark honestly. Score in [PROGRESS.md](../../../PROGRESS.md). Mistakes go in your **mistake diary**.

---

## Part 3: Spreadsheet review and a look ahead (10 minutes)

1. Make a **one-page spreadsheet cheat sheet** in your notebook. Two weeks on one page: operators, BODMAS, the 5 functions, `$`, IF, nested IF, COUNTIF, sort, filter, 3 charts, and the error messages (`#####`, `#DIV/0!`, `#NAME?`, `#VALUE!`). Keep it. You'll use it in other subjects too.
2. Look at the files you made: `household-budget`, `uncle-shop`, `class-results`, `ghani-cloth`. Which one are you most proud of? Why?
3. Look ahead: Zarak must explain spreadsheets to 30 traders. If **you** had to explain one idea from these two weeks in **2 minutes**, which idea would you choose, and which chart would you show?

> 💭 **Pause and think:** In two weeks, Uncle found his best business, Bibi saw where the money goes, Miss Saima got her weekends back, and Ghani Lala learned it was winter. Same tool, four different lives. The tool was the same; the **questions** were different. What makes a good question?

---

## Checklist: tick when done

- [ ] Typing speed in PROGRESS.md.
- [ ] Quiz done, notes closed.
- [ ] Marked honestly; score in PROGRESS.md; mistakes in my diary.
- [ ] One-page spreadsheet cheat sheet made.
- [ ] Chose my proudest file and my 2-minute idea.
- [ ] Ticked **Week 10** in the ICT README.

## Skill tip

**Name your files and sheets clearly.** `ghani-cloth.xlsx` with sheets `November` and `Seasons` is easy to find in a year. `Book1.xlsx` with `Sheet1`, `Sheet2` is lost forever. Good names are a gift to your future self (remember Hamid's messy folder in Week 3?).

## Study tip

**Use what you learn.** The fastest way to keep spreadsheet skills is to use them every week. Keep your study-hours sheet (from Week 9's study tip) going. Add a line chart of your hours. Five minutes a week, and you'll never forget.

---

## Connections: how today links to everything else

- **Weeks 9 and 10:** the complete spreadsheet unit.
- **Week 11 (next):** presentations. Your charts become slides.
- **Programming Fundamentals:** IF becomes `if`, `elif`, `else`; ranges become lists; SUM becomes `sum()`.
- **Probability and Statistics:** you'll use spreadsheets to calculate and chart data all semester.
- **Final project (Week 16):** you'll need a spreadsheet with charts. You're ready.

## End of Chapter 50, and a look at Week 11

That night, Zarak couldn't sleep. He lay on his charpai **[N1]** looking at the ceiling, imagining thirty faces staring at him.

Baba's voice came from the dark. "You're thinking loudly."

"Baba, how do you talk to many people without being afraid?"

Baba was quiet for a while. "When I was young, I had to tell the whole jirga **[N2]** that my brother's sheep had broken a neighbour's wall. My knees were shaking. But I had practised what to say, ten times, to my goats." He chuckled. "The goats were a good audience. They never laughed at me."

Zarak laughed. "So I should practise to the goats?"

"Practise to anyone. Practise until the words know their own way out. And show them pictures; people remember pictures."

Pictures. Zarak sat up. His charts.

**Next week, Week 11: presentations.**

---

## A word for you

Spreadsheets: done! Two weeks ago, a grid of empty boxes. Today: budgets, profits, grades, stock, decisions and charts, all from your own formulas. This is one of the most useful skills in the whole working world, and you have it now. Next week, you learn to **share** what you know. That might be the most important skill of all.

---

## Notes (hard words explained)

- **[N1] Charpai:** a traditional woven bed with a wooden frame, common in Pakistan.
- **[N2] Jirga:** a gathering of elders in Pashtun communities that meets to discuss and settle matters together.
