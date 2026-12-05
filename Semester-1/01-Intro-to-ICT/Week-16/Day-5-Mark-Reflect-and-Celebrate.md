# ICT Week 16, Day 5: Mark, Reflect, and Celebrate

**Type:** Marking, final grade, reflection
**Time:** about 2 hours
**You need:** your final test paper, [Answers.md](Answers.md), Excel or Calc, [PROGRESS.md](../../../PROGRESS.md), your Week 8 `note-to-future-me.docx`, notebook

---

## Hello, my friend

The last day of ICT. Today you'll **mark** your final test honestly, **calculate** your final ICT grade with a spreadsheet (of course!), open the **note** you wrote to yourself in Week 8, and look back at how far you've come. Then the story of this subject ends, and a new one begins.

## Yesterday, today, tomorrow

- **Yesterday:** the final test.
- **Today:** marking, your final grade, reflection, and celebration.
- **Next:** a new subject, **Programming Fundamentals in Python**, where everything you learned here becomes the foundation.

---

## Step 0: Typing: the final measurement (10 minutes)

**keybr.com** for 5 minutes. Write your speed in [PROGRESS.md](../../../PROGRESS.md). Then look at your **Week 1** speed. Write both here:

- Week 1: ______ words per minute
- Week 16: ______ words per minute

---

## Part 1: Mark your final test (30 minutes)

Open [Answers.md](Answers.md). Mark every question with a **different colour pen**. Be strict but fair: if the idea is right but the words are different, give the marks. If you're not sure, give **half**.

| Section | Your marks | Out of |
|---|---|---|
| A: Multiple choice | | 15 |
| B: Short answers | | 15 |
| C: Long answers | | 10 |
| D: Practical | | 10 |
| **Total** | | **50** |

For every mistake, write in your **mistake diary**: what you wrote, the right answer, and the **kind** of mistake (forgot, misunderstood, careless, or ran out of time; Week 8).

---

## Part 2: Mark your final project (15 minutes)

Use the marking table from Day 3 (and the detailed rubric in [Answers.md](Answers.md)). If Afaq has replied with marks, use his. If not, mark it yourself, honestly, and send him your self-marking so he can check.

| # | Deliverable | Your marks | Out of |
|---|---|---|---|
| 1 | Letter | | 3 |
| 2 | Budget | | 4 |
| 3 | Slides and talk | | 3 |
| 4 | Poster | | 2 |
| 5 | Delivery | | 3 |
| | **Total** | | **15** |

---

## Part 3: Your final ICT grade, in Excel (30 minutes)

Our practice marks plan (from the [ICT README](../README.md)):

| Part | Marks |
|---|---|
| Weekly quizzes (best 12 of 14) | 20 |
| Labs and homework | 20 |
| Midterm test (Week 8) | 20 |
| Final project (Week 16) | 15 |
| Final test (Week 16) | 25 |
| **Total** | **100** |

New workbook → `ICT\Final-Test\my-ict-grade.xlsx`. Sheet name: `Grade`.

### The quizzes (best 12 of 14)

You had 14 weekly quizzes (Weeks 1–7 and 9–15; Week 8 was the midterm). Each was out of 20.

1. **A1** `Week`, **B1** `Quiz (out of 20)`. In **A2:A15** type the 14 week numbers (1, 2, ..., 7, 9, ..., 15). In **B2:B15** type your scores from PROGRESS.md.
2. **A17** `Sum of all 14`: **B17** `=SUM(B2:B15)`.
3. A new function: **SMALL** **[N1]**. `=SMALL(range, 1)` gives the **smallest** number; `=SMALL(range, 2)` gives the **second smallest**.
4. **A18** `Best 12 (drop 2 lowest)`: **B18** `=B17-SMALL(B2:B15,1)-SMALL(B2:B15,2)`
5. **A19** `Quiz part (out of 20)`: **B19** `=B18/12` (the average of your best 12, which is already out of 20!).

### Labs and homework

Rate each of your **14 labs** honestly: **2** = finished everything well, **1** = partly done, **0** = not done.

6. **D1** `Lab week`, **E1** `Rating (0-2)`. **D2:D15**: week numbers; **E2:E15**: your ratings.
7. **D17** `Labs (out of 20)`: **E17** `=SUM(E2:E15)/28*20`

### The rest

8. **G1** `Part`, **H1** `Marks`. Then:

| | G | H |
|---|---|---|
| 2 | Quizzes (20) | `=B19` |
| 3 | Labs (20) | `=E17` |
| 4 | Midterm (20) | (your Week 8 midterm, already out of 20) |
| 5 | Final project (15) | (from Part 2) |
| 6 | Final test (25) | `=` (your mark out of 50) `/50*25` |
| 7 | **Total (100)** | `=SUM(H2:H6)` |
| 8 | **Grade** | (nested IF, below) |

9. **H8**, our **practice** grade scale (real university scales may differ; ask your department for theirs):

```
=IF(H7>=85,"A",IF(H7>=70,"B",IF(H7>=60,"C",IF(H7>=50,"D","F"))))
```

10. Format H2:H7 with **1 decimal**. Make a **pie chart** of H2:H6 with the title `Where my ICT marks came from` (parts of one whole: right chart!).

> 💭 **Pause and think:** You just used a spreadsheet you could never have made in Week 1 to calculate your own grade, with SUM, SMALL, absolute thinking, nested IF and a pie chart. The tool you learned has become a tool you **use**. Which other skill from ICT do you think you'll use most often in the next four years?

---

## Part 4: Open your note to your future self (15 minutes)

Find `ICT\Week-08\note-to-future-me.docx`. Open it. Read it slowly.

Then, in your notebook, answer your Week 8 self:

1. Did you do what you planned to do differently before the final?
2. What has changed in you since you wrote that note?
3. What would you tell your **Week 1** self, if you could?

---

## Part 5: Looking back, looking forward (20 minutes)

### Your ICT portfolio

Look at everything you made. Make a list in your notebook of your **5 proudest pieces** of work from ICT (e.g. your CV, the budget, Ghani Lala's sheet, your village talk, your safety poster, the computer corner project).

### Update your records

1. **PROGRESS.md**: your final test score, final project score, final grade, and typing speed.
2. **ICT README**: tick **Week 16** and write "ICT complete" with today's date.
3. **GitHub**: in `my-first-repo`, edit the README. Add a section:

```
## ICT complete!
- Final grade: (your grade)
- Typing: (Week 1 speed) → (Week 16 speed) words per minute
- Proudest project: (name)
```

   Commit: `ICT complete`.

4. **Back up** everything one last time: laptop, Drive, USB.

### A letter to the next subject

Write a short note (5–8 lines) for yourself to read on the **first day of Programming Fundamentals**:

- Which ICT habits will you keep? (Typing every day? Predict before Enter? Check sources? Backups?)
- What are you excited about?
- What are you worried about, and what will you do about it?

Save it as `BSCS\Semester-1\Programming\note-from-ict.docx`.

---

## Checklist: tick when done

- [ ] Final typing speed measured and compared with Week 1.
- [ ] Final test marked honestly; mistakes in my diary.
- [ ] Final project marked (by Afaq or by me, honestly).
- [ ] `my-ict-grade.xlsx`: quizzes with SMALL, labs, all parts, total, grade IF, pie chart.
- [ ] Opened my note-to-future-me and answered it.
- [ ] 5 proudest pieces listed.
- [ ] PROGRESS.md, ICT README and GitHub updated.
- [ ] Final backup done.
- [ ] Letter to Programming Fundamentals written.

## Skill tip

**Keep your ICT files forever.** Don't delete them after the course. Your budget, your CV, your project are templates for the future: you'll reuse the CV format, the budget structure, the email templates and the slides for years. Keep them in Drive and on your USB, in your tidy `BSCS / Semester 1 / ICT` folders.

## Study tip

**Rest before the next climb.** Take one full day off before starting the next subject. Walk in the mountains, sit with your family, sleep. A rested mind learns faster. Then come back with fresh energy.

---

## Connections: how ICT links to everything else

- **Programming Fundamentals (next):** formulas become code; IF becomes `if`; files and folders become your projects; GitHub becomes your daily home; and typing speed becomes coding speed.
- **Calculus and Analytical Geometry:** spreadsheets and charts to explore functions.
- **Probability and Statistics:** SUM, AVERAGE, COUNTIF, charts and checking sources, every week.
- **Functional English:** formal letters, emails, presentations, citing, all already practised.
- **The next four years:** networks, security, AI, ethics, databases, software engineering: you've seen the door to each one.

---

## End of Chapter 80: The computer corner

The Traders' Association meeting was held on Thursday evening. Zarak's hands were cold again, but this time he knew what to do. Four breaths. A question to start. Three points. One clear ask.

When he finished, the President of the Association, an old man with a white beard, looked at the budget for a long time.

"This boy has shown us every rupee," he said. "Plan A, Plan B, Phase 1, Phase 2. I have given money to many causes, and nobody ever showed me this." He turned to the room. "I propose we give the full 100,000."

Thirty-two hands went up.

Then Ghani Lala stood. "And I," he said, "will pay for the **printer**. Phase 2 can start today." Shahid stood next. "I'll give the USB sticks. And free repairs for the computers, for one year." Everybody laughed and clapped.

---

Three weeks later, the computer corner opened in Miss Saima's school. Two computers, a UPS, a router, two tables, and a printer from Ghani Lala. On the wall: Zarak's safety poster, and next to it, a page torn from a notebook, framed: *Never tell your password to anyone. Except God, because He already knows.*

The little girl from the front row sat at the first computer. Miss Saima opened Word for her. The girl looked at the keyboard, found the letters one by one, and slowly typed her name.

Then she turned around, eyes shining, and looked for Zarak in the crowd.

He was standing at the back, next to Uncle, Bibi, and Baba, who had come down from the hills for the first time in months, leaning on his stick.

Baba took his old bag from his shoulder and put it in Zarak's hands. It was heavy: eighty stones now.

"Keep it," Baba said. "Your first bag is full. It's time to start a new one."

Zarak held the bag. He thought of the very first evening, sixteen weeks ago, when Baba had explained how stones could count sheep. Input, process, output. He had thought it was a lesson about computers.

Now he understood it had been a lesson about **people**: about counting carefully, about never forgetting the one that's missing, about going out into the hills to bring it home.

"Baba," he said, "what's in the next bag?"

Baba smiled. "Programming, they tell me." He tapped the bag. "But I think it will be the same lesson. You'll see."

**End of the Introduction to ICT. The story continues in Programming Fundamentals.**

---

## A word for you

My friend, you did it. Sixteen weeks. Eighty days. You started by learning where the keys were. You finish having built budgets and result sheets, given talks, protected families from thieves, thought hard about right and wrong, and planned a computer corner for thirty children.

None of that came from being a genius. It came from showing up, day after day, and putting one more stone in the bag.

Keep that habit. It's the most important thing ICT taught you, and it will carry you through four years of computer science, and far beyond.

Now rest. Then, let's write your first program.

---

## Notes (hard words explained)

- **[N1] SMALL:** an Excel function that finds the 1st, 2nd, 3rd... smallest number in a range. `=SMALL(B2:B15,2)` gives the second smallest.
