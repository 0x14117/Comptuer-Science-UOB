# Programming Week 3, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, pencil, ruler, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Three weeks. This week you learned the full set of arithmetic operators, and something even bigger: how to **plan** a program before you write it. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on operators, formatting and planning.
- **Today:** revise Week 3, take the quiz, mark it.
- **Next week:** **decisions**: `if`, `elif`, `else`. At last, your programs can **choose**.

## Our story: The question with two roads (Programming, Chapter 15)

On the last day of the week, Sir Rahim didn't teach. He drew a single diamond on the whiteboard and wrote inside it:

**Is the money enough?**

Then he turned to the class. "This week, every program you wrote went in a straight line. Top to bottom. The tea stall gave change of minus one thousand rupees when the customer didn't pay enough, because it couldn't **stop and think**. It had no diamond."

He drew two arrows out of the diamond. **Yes**. **No**.

"Next week, your programs learn this. And when they do, everything changes. A program that can choose can check passwords, give grades, decide who passes. It can say 'All home!' or 'Go and find her.'"

Zarak looked at the diamond and thought of Baba at the gate, looking into his bag. Empty or not empty. Two roads. Every evening for sixty years, Baba had stood at that diamond.

"But first," said Sir Rahim, picking up a stack of papers, "a quiz."

The class groaned.

> **Big question for you:** A straight-line program does the same thing no matter what. A program with a decision can respond to what happens. Are people more like straight lines or like diamonds? When was the last time you changed what you were doing because of something that happened, instead of just following your routine?

---

## Part 1: Revision (20 minutes)

### Week 3 in one page

| Idea | Remember |
|---|---|
| **Operators** | `+ - * /` · `//` whole groups · `%` remainder · `**` power |
| **`//` and `%` together** | groups and leftovers: pens, trays, weeks and days, hours and minutes, notes |
| **`%` tricks** | `n % 2` → 0 even, 1 odd · `n % 10` last digit · `n // 10` removes it · `% 24` and `% 12` for clocks |
| **Round up without `if`** | `(n + size - 1) // size` |
| **Precedence** | `( )` → `**` → `* / // %` → `+ -`; same level left to right. When in doubt, brackets |
| **Shortcuts** | `x += 5`, `x -= 3`, `x *= 2`, `x /= 4`, `x //= 4`, `x %= 4` |
| **Format codes** | `:.2f` 2 decimals · `:,` commas · `:,.2f` both · `:02d` two digits with a leading 0 |
| **Constants** | values that don't change, in CAPITALS: `TEA = 60` |
| **6 steps** | understand, plan, check the plan, code, test, improve |
| **Pseudocode** | `START`, `INPUT`, `SET ... TO`, `OUTPUT`, `IF ... THEN ... ELSE ... END IF`, `REPEAT ... UNTIL`, `END` |
| **Flowchart shapes** | oval start/end · parallelogram input/output · rectangle process · diamond decision (Yes/No) · arrows |
| **Trace table** | one column per variable, plus output; desk-check before coding |

### Quick self-test (out loud)

1. 50 eggs in trays of 12: how many trays, how many left? Which operators?
2. What's `2 + 6 / 2 * 3`?
3. Which shape is `INPUT price`? Which is `total = price × qty`?
4. What does `f"{4950:,}"` show?
5. Why do we desk-check before coding?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper** (use a ruler for any drawing). Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `17 % 5` is:
   (a) 3 (b) 2 (c) 3.4 (d) 12
2. `17 // 5` is:
   (a) 3 (b) 2 (c) 3.4 (d) 4
3. `3 + 2 * 5` is:
   (a) 25 (b) 13 (c) 10 (d) 30
4. In a flowchart, a **decision** is drawn as a:
   (a) rectangle (b) oval (c) diamond (d) parallelogram
5. In a flowchart, `INPUT price` is drawn as a:
   (a) rectangle (b) oval (c) diamond (d) parallelogram
6. What does this print?
   ```python
   x = 8
   x -= 3
   x *= 2
   print(x)
   ```
   (a) 13 (b) 10 (c) 16 (d) 5
7. `f"{1500:,.2f}"` shows:
   (a) `1500.00` (b) `1,500` (c) `1,500.00` (d) `1.500,00`
8. A trace table is used to:
   (a) draw a flowchart (b) check an algorithm by hand, step by step (c) make the program run faster (d) format numbers

### Part B: Short answers (10 marks)

9. (2 marks) Work out, showing each step in the right order: `10 + 8 / 2 ** 2`
10. (2 marks) Write two Python expressions that turn **250 minutes** into hours and minutes, and write their values.
11. (3 marks) Write **pseudocode** for this problem: input the price of one item, the quantity, and a discount percent; output the total after the discount.
12. (3 marks) Do a **trace table** for this pseudocode, and write the output.
    ```
    START
        SET n TO 538
        SET a TO n % 10
        SET n TO n // 10
        SET b TO n % 10
        SET n TO n // 10
        OUTPUT a + b + n
    END
    ```

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-03\quiz\study-time.py`. Write a program that:

    - starts with **2 comment lines**, then your **pseudocode as comments** (it can be short);
    - asks how many **minutes** you studied this week for **ICT**, for **Programming**, and for **English** (whole numbers);
    - prints the **total** as hours and minutes, using `//` and `%`;
    - prints the **average per day** (7 days) in minutes, to **1 decimal place**.

    Test: 300, 250 and 190 →

    ```
    Total: 12 hours and 20 minutes
    Average per day: 105.7 minutes
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer. Write the time.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your bug diary or mistake diary.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to decisions! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (precedence, `//`, `%`) and Day 2 (trace tables); re-do Sections A and E of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 3** in the [Programming README](../README.md).
2. Back up `Programming\Week-03`, and keep all your paper plans in your notebook.
3. Third stone in the Programming bag.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 3 ticked; folder backed up; third stone in the bag.

## Skill tip

**Show your steps in exams.** In questions like 9 and 12, write every step, not just the answer. If you make one small slip, a teacher can see you understood the method and give you most of the marks. A wrong answer with no steps gets nothing.

## Study tip

**Turn your "to fix later" list into motivation.** Look at your list from Labs 2 and 3. Next week, `if` will fix at least three things on it: negative change, "Missing: 0, go and find her", and the −1 thousand-rupee note. Read the list before you start Week 4, and enjoy crossing things off.

---

## Connections: how today links to everything else

- **ICT Week 3 quiz:** the same week. Organising files there; organising **thinking** here.
- **This week:** operators, precedence, formatting, constants, pseudocode, flowcharts, trace tables.
- **Next week:** the diamond becomes `if`. You'll use `%`, comparisons and `True`/`False` to make decisions.
- **Week 8 (midterm):** expect at least one flowchart and one trace table.

## End of Programming, Chapter 15

On the way home, Zarak stopped at Ustad Gul's stall. A young student was paying for a tea with a 100-rupee note. The tea was 60.

Ustad Gul's fingers went into the tin: a twenty, two tens.

"Forty," he said, and then he stopped, and looked at the student's face, and at his thin coat in the cold. "You had a paratha yesterday and didn't pay. Remember?"

The boy went red. "I'm sorry, Ustad-ji, I didn't have..."

Ustad Gul pushed the forty rupees back across the counter. "Pay me when you're an engineer," he said.

Zarak watched the boy walk away, holding his change and his tea.

His program couldn't do that. His program did the same thing every time: bill, change, notes. It couldn't look at a face and **decide**.

Next week, it would learn to decide. But Zarak already knew it would never decide like **that**. Some decisions, he thought, aren't in any flowchart.

---

## A word for you

Three stones in the bag. In three weeks, you've gone from `print("Hello")` to planning programs with pseudocode and flowcharts, testing them with trace tables, and turning a shopkeeper's forty years of skill into code. Next week your programs learn to choose. Take a breath, be proud of this week, and get ready: Week 4 is where programming starts to feel like magic.
