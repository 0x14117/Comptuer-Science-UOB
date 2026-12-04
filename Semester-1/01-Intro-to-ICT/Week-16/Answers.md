# ICT Week 16: Answers and Marking Guide

> **Stop!** Only read this after you have finished the final test **and** stopped the timer.

---

## Final project: detailed marking rubric (15 marks)

### 1. Proposal letter (3 marks)

| Marks | What earns it |
|---|---|
| 1 | All **9 parts** of a formal letter in the right order, with "Dear Sir" and "Yours faithfully" |
| 1 | A clear **4-paragraph body** (who and why; the plan; the request; thanks), one **bold** request sentence, and the **table** |
| 1 | **Layout and finish:** A4, one page, header and footer, no spelling mistakes, PDF exported |

### 2. Budget (4 marks)

| Marks | What earns it |
|---|---|
| 1 | Plan A totals with formulas; **% with `$D$15`**; check totals (164,100 and 100%) |
| 1 | **IF** for phases; **COUNTIF** (7); **SUMIF** (142,500 and 21,600); gap 42,500; status IF |
| 1 | **Plan B** within budget (Phase 1 ≤ 100,000), with 4 sensible reasons |
| 1 | **Formatting** (Rs, %, header, borders, conditional formatting) and a **chart with an action title** |

**One example Plan B** (other good answers exist): 2 computers (56,000), 1 UPS (12,000), 1 router (6,000), cable (2,500), 2 table sets (14,000), installation (2,000), 3 months internet (7,500) = **Rs 100,000** exactly. Printer (18,000) and USB sticks (3,600) in Phase 2. Reasons: two computers can be shared in turns; the UPS protects them from power cuts; internet can be paid month by month as more money comes; printing and backups can wait.

### 3. Slides and talk (3 marks)

| Marks | What earns it |
|---|---|
| 1 | 5 slides following the design rules (few words, big text, contrast, one idea each) |
| 1 | At least 2 **action titles**; the **budget chart**; **notes** on every slide; PDF |
| 1 | A recorded talk of about **2 minutes** with a hook, clear points and a clear ask |

### 4. Safety poster (2 marks)

| Marks | What earns it |
|---|---|
| 1 | 6–8 rules covering **passwords, strangers, links/pop-ups, kindness, looking after the computer, asking for help** |
| 1 | **Child-friendly:** very simple words, big letters, icons, one page, high contrast, kind final line, PDF |

### 5. Delivery (3 marks)

| Marks | What earns it |
|---|---|
| 1 | Drive `Final-Project` folder with the 5 subfolders, shared with Afaq as **Viewer**, **Restricted** |
| 1 | GitHub `computer-corner` repo: **Markdown README** with the sections, **PDFs uploaded**, clear commit messages (no private recording) |
| 1 | **Formal email**: clear subject, 6 parts, 3 PDFs attached, both links working, an honest **AI statement** |

---

## Final test answers

### Section A (1 mark each)

1. **(c)** output
2. **(b)** RAM
3. **(b)** 8 bits
4. **(c)** 11 (8 + 0 + 2 + 1)
5. **(a)** 15
6. **(b)** Yours faithfully
7. **(b)** 15 (4 + 6 = 10; 10 ÷ 2 = 5; 5 × 3 = 15)
8. **(b)** an absolute reference
9. **(b)** counts the cells that say Pass
10. **(b)** pie
11. **(b)** slides
12. **(a)** changes domain names into IP addresses
13. **(c)** BCC
14. **(a)** the urgency and pressure
15. **(c)** plagiarism

### Section B (3 marks each)

16. **RAM** is fast, temporary memory that holds what you're working on **right now**; it's emptied when the power goes off (1 mark). **Storage** (SSD/HDD) keeps files **permanently**, even without power (1 mark). Example: while you type your assignment, it's in **RAM**; when you press **Save**, it's written to **storage**. If the power goes off before saving, the unsaved work in RAM is lost (1 mark).
17. **Binary** (2 marks): 45 ÷ 2 = 22 r **1**; 22 ÷ 2 = 11 r **0**; 11 ÷ 2 = 5 r **1**; 5 ÷ 2 = 2 r **1**; 2 ÷ 2 = 1 r **0**; 1 ÷ 2 = 0 r **1**. Read the remainders from the bottom up: **101101**. (Check: 32 + 8 + 4 + 1 = 45 ✓.) **Hexadecimal** (1 mark): 45 ÷ 16 = 2 r 13 → **2D**. (Or group binary in 4s from the right: 0010 1101 → 2 D.)
18. (a) 20 MB × 8 = 160 megabits; 160 ÷ 10 = **16 seconds** (2 marks: 1 for × 8, 1 for the answer). (b) A small piece of data sent across a network, with a header that has the sender's and receiver's addresses and a number so the pieces can be put back in order (1 mark).
19. `=IF(C2>=80,"A",IF(C2>=65,"B",IF(C2>=50,"C","F")))` (2 marks: correct order and logic 1, correct quotes and brackets 1. `;` instead of `,` is fine). Why: the IF stops at the **first** TRUE, and every mark of 80+ is also 50+, so if 50 were checked first, an 85 would get a C (1 mark).
20. A second check after your password (something you **have**, like a code on your phone), so a thief with only your password can't log in (1 mark). The code **is** the key: whoever has it can open your account or approve a payment (1 mark). Banks and companies **never** ask for it; anyone asking is a thief using social engineering (1 mark).

### Section C (5 marks each)

**21. The journey of an email.** A good answer includes:

- **Professional writing** (2 marks): a clear **subject** (e.g. "ICT Assignment 4: name, roll number"); a **greeting** ("Dear Sir"); who you are and why you're writing, short and polite; **closing** ("Kind regards") and full **signature**; the **PDF attached**, correctly named, checked that it opens; no SMS language.
- **The journey** (3 marks, any 3 well-explained steps): the laptop sends the email over **Wi-Fi** to the home **router**; the router sends it to the **internet** through the internet company (cables, fibre); it reaches **your mail server** (e.g. Gmail's); the mail server uses **DNS** to find the IP address of the **teacher's mail server**; the email travels in **packets** through many routers, maybe on different paths, and is put back together at the end; it waits on the teacher's mail server until the teacher opens the inbox.

**22. A friend's plan.** A good answer includes:

- **Security** (1 mark): cracked software often contains **trojans** or other malware, gets no security updates, and can steal passwords or lock files (ransomware).
- **Ethics and law** (1 mark): piracy is using someone's work without paying; it's illegal and unfair to the creators. "Everybody does it" doesn't make it right.
- **Academic honesty** (1 mark): submitting AI-written work as your own is **plagiarism**; changing a few words doesn't change that; universities treat it seriously.
- **What he loses** (1 mark): he doesn't learn to write or think; he'll fail exams and practical tests (like Faisal's job test); AI can **hallucinate** wrong facts he won't notice.
- **Alternatives** (1 mark): **LibreOffice** or Google Docs (free, legal), or free Office through the university if offered; use AI only if the teacher allows, as a **tutor** (explain, quiz, check grammar), say so, and check facts.

### Section D: Practical (10 marks)

| Cell | Formula | Result |
|---|---|---|
| D4 | `=B4*C4` | 4,000 |
| D5 | (AutoFill) | 4,000 |
| D6 | (AutoFill) | 3,000 |
| D7 | (AutoFill) | 2,100 |
| D8 | (AutoFill) | 5,000 |
| D9 | `=SUM(D4:D8)` | **18,100** |
| E4 | `=D4*$B$1` | 680 |
| E5 | (AutoFill) | 680 |
| E6 | (AutoFill) | 510 |
| E7 | (AutoFill) | 357 |
| E8 | (AutoFill) | 850 |
| E9 | `=SUM(E4:E8)` | **3,077** |
| F4 | `=IF(D4>=4000,"Good","Low")` | Good |
| F5 → F8 | (AutoFill) | Good, Low, Low, Good |
| B11 | `=COUNTIF(F4:F8,"Good")` | **3** |

Chart: A3:A8 and D3:D8 (with Ctrl), clustered column; an action title such as `Power banks bring the most money`.

Marks as shown in question 23. (d): 1 mark for the right results, 1 for the `$`. (e): 1 for the right condition (`>=`), 1 for the text in quotes.

---

## Your final test score

**Score out of 50 → counted out of 25:** your mark ÷ 50 × 25. Put it in `my-ict-grade.xlsx` (Day 5, Part 3).
