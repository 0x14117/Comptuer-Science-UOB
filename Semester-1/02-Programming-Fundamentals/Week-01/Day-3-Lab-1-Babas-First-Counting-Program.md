# Programming Week 1, Day 3: Lab 1: Baba's First Counting Program

**Type:** Lab (guided program, step by step)
**Time:** about 1 hour 30 minutes to 2 hours
**You need:** Thonny, your `Programming\Week-01` folder, notebook, a pen, a USB stick (for the backup at the end)

---

## Hello, programmer

No new theory today. Today you **build**. You'll write one real program, step by step: a **flock report** for Baba, with a title, the animals, the morning and evening count, the goat milk, and a little picture of his bag of stones. It uses only what you learned on Days 1 and 2: `print`, strings, numbers, calculations and comments.

By the end, you'll have a program of about 30 lines that **you** wrote, that runs without a single error, and that you can show to anyone.

## Yesterday, today, tomorrow

- **Yesterday:** `print` in depth, strings, `\n`, comments, and reading errors.
- **Today (Lab 1):** build Baba's flock report, one part at a time, testing after every part.
- **Tomorrow:** 25 practice exercises on your own.

## Our story: Paper and stones (Programming, Chapter 3)

Baba had never seen a computer up close. When Zarak tried to explain what he was learning, Baba listened politely, the way he listened to the radio news from Islamabad: interested, but far away.

"Show me," Baba said at last. "Not tell me. Show me."

There was no computer in the house on the hill. But Zarak had an idea. In his next lab, he would write a program about Baba's own flock, and copy what it printed onto paper. Then Baba could hold it in his hands.

"What will it say?" Baba asked.

"How many sheep, goats and lambs. How many went out, how many came back. How much milk. Everything you know in your head, Baba. But written by a machine."

Baba laughed. "Everything I know in my head took fifty years. Your machine will learn it in one afternoon?"

"No," said Zarak. "It won't **learn** anything. I'll have to tell it everything, exactly. That's the hard part."

> **Big question for you:** Baba knows his flock "in his head": the numbers, the names, which ewe is sick, which lamb wanders. Zarak's program will only know numbers. What does a person know that is hard, or impossible, to write down as numbers? Is that knowledge less real?

---

## Today's goals

1. Plan a program on paper **before** typing it.
2. Build a program **in parts**, saving and running after each part.
3. Use `print` with text, numbers, commas, calculations and empty lines.
4. Use comments to divide a program into **sections**.
5. Find and fix your own errors.
6. **Back up** your work.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type these 3 times each in Notepad, as fast as you can **without mistakes**: `print("Sheep:", 28)` and `print("=" * 30)`.

---

## Part 1: Plan first (10 minutes)

Programmers don't start typing straight away. They **plan**. In your notebook, write what the report must show, as a list:

1. A **title**, with a line of `=` above and below.
2. The **animals**: 28 sheep, 12 goats, 5 lambs, and the **total**.
3. The **count**: 45 went out in the morning, 44 came home. How many are **missing**?
4. The **milk**: each goat gives 1.5 litres a day. How much per **day**? Per **week**?
5. **Sharing:** if the animals are shared equally between 3 fields, how many in each?
6. A **picture** of the bag of stones, made of letters and symbols.

Now, **before** you code, work out the answers **by hand**, in your notebook:

| Question | Your answer by hand |
|---|---|
| Total animals (28 + 12 + 5) | |
| Missing (45 − 44) | |
| Milk per day (12 × 1.5) | |
| Milk per week (milk per day × 7) | |
| Animals in each field (45 ÷ 3) | |

Why? Because at the end, you'll **check** that the program's answers match yours. Remember yesterday: a **logic error** gives no red text. Only your own checking can catch it.

---

## Part 2: The title (10 minutes)

1. Open Thonny. **File → New**.
2. **File → Save As** → `Programming\Week-01` → `flock-report.py`.
3. Type the **header comments** and the **title**:

```python
# flock-report.py
# Baba's first flock report. Written by Zarak, Week 1.

# ----- Title -----
print("=" * 30)
print("     BABA'S FLOCK REPORT")
print("=" * 30)
print()
```

(Write **your** name in the second line. The 5 spaces before `BABA'S` are **inside** the quotes, to push the title towards the middle. Spaces inside quotes are part of the text, so they're fine. Spaces **before** `print` are not!)

4. **Ctrl + S**, **F5**. You should see:

```
==============================
     BABA'S FLOCK REPORT
==============================

```

Look at `"BABA'S FLOCK REPORT"`: the title has an apostrophe `'` in it, so we wrapped it in **double** quotes. Day 2 in action!

**✅ Test passed?** Move on. **Red text?** Read it bottom up, fix, run again.

---

## Part 3: The animals (10 minutes)

Add this **below** the title (leave the title as it is):

```python
# ----- The animals -----
print("Sheep:", 28)
print("Goats:", 12)
print("Lambs:", 5)
print("Total animals:", 28 + 12 + 5)
print()
```

**Ctrl + S**, **F5**. New output under the title:

```
Sheep: 28
Goats: 12
Lambs: 5
Total animals: 45
```

Python calculated `28 + 12 + 5` for you. Does **45** match your hand answer?

> 💭 **Pause and think:** You built and tested the title **before** adding the animals. Why is that smarter than typing all 30 lines and running once at the end? (Think of building a wall: do you check each row is straight, or only the finished wall?)

---

## Part 4: Morning and evening (10 minutes)

Add:

```python
# ----- Morning and evening -----
print("Went out in the morning:", 45)
print("Came home in the evening:", 44)
print("Missing:", 45 - 44)
print()
```

**Ctrl + S**, **F5**:

```
Went out in the morning: 45
Came home in the evening: 44
Missing: 1
```

This is Baba's whole algorithm in one line: **out minus home = missing**. The bag of stones did a subtraction every evening.

---

## Part 5: Goat milk (10 minutes)

Add:

```python
# ----- Goat milk -----
print("Milk per goat per day (litres):", 1.5)
print("Milk per day (litres):", 12 * 1.5)
print("Milk per week (litres):", 12 * 1.5 * 7)
print()
```

Output:

```
Milk per goat per day (litres): 1.5
Milk per day (litres): 18.0
Milk per week (litres): 126.0
```

Notice the **`.0`**. When a calculation uses a number with a decimal point, like `1.5`, the answer also has a decimal point, even if it's a whole number. Python has two kinds of numbers: **whole numbers** (like `12`) and **decimal numbers** (like `1.5` or `18.0`). You'll learn their real names next week.

---

## Part 6: Sharing the hillside (5 minutes)

Add:

```python
# ----- Sharing the hillside -----
print("Animals in each of 3 fields:", 45 / 3)
print()
```

Output:

```
Animals in each of 3 fields: 15.0
```

Another `.0`! In Python, **division with `/` always gives a decimal number**, even when it divides exactly. 45 ÷ 3 = `15.0`. That's normal. (In Week 3 you'll meet `//`, which divides and keeps a whole number.)

---

## Part 7: The bag of stones (15 minutes)

Now a picture, made only of characters. This kind of picture is called **ASCII art** **[N1]**. Add:

```python
# ----- The bag of stones -----
print("   ______")
print("  /      \\")
print(" | o o o  |")
print(" | o o o  |")
print("  \\______/")
print("Baba's bag: one stone for each animal.")
print("=" * 30)
```

Look carefully at lines 2 and 5. To print **one** backslash `\`, you must type **two**: `\\`. (Remember Day 2: the backslash is the escape character. `\\` means "a real backslash".)

Output:

```
   ______
  /      \
 | o o o  |
 | o o o  |
  \______/
Baba's bag: one stone for each animal.
==============================
```

**Try it:** change one line to have only **one** `\` at the end: `print("  /      \")`. Run it. What error do you get? Why? (Hint: `\"` means a quote **inside** the text, so the string never ends.) Then put it back.

**Make it yours:** change the bag. Make it bigger, add more stones, or draw a sheep next to it. There's no wrong answer, as long as it runs.

---

## Part 8: Check everything (10 minutes)

Run the whole program one more time. Then fill in this table:

| Question | By hand (Part 1) | Program says | Match? |
|---|---|---|---|
| Total animals | | | |
| Missing | | | |
| Milk per day | | | |
| Milk per week | | | |
| Animals in each field | | | |

If anything doesn't match, **one** of you is wrong: you or the program. Find out which! (Usually it's a typing mistake in the code, like `12 * 1.5 * 6` instead of `* 7`.)

Then check your code for **style**:

- [ ] Two comment lines at the top: the file name and what it does, who wrote it.
- [ ] A comment before each section: `# ----- ... -----`.
- [ ] No space at the **start** of any line.
- [ ] An empty `print()` between sections, so the report is easy to read.

---

## Part 9: The "tomorrow" problem (10 minutes)

Your program works. Now imagine Baba says: **"Tomorrow 46 go out, because a new lamb was born. And maybe only 43 come home."**

In your notebook, answer:

1. **How many places** in your code would you have to change? Look carefully: the number `45` appears in more than one place. So does the number of lambs.
2. What could go **wrong** if you forget to change one of them?
3. Could Baba change the numbers himself, without opening Thonny?

Keep these answers. **Next week**, you'll learn two things that solve this problem: **variables** (give a number a **name**, and change it in one place) and **`input`** (let the user type the numbers in while the program runs). Today's problem is tomorrow's lesson.

---

## Part 10: Back up and submit (5 minutes)

1. Make sure `flock-report.py` is saved in `Programming\Week-01`.
2. Copy the whole `Week-01` folder to your **USB stick** (ICT: always have a backup!).
3. Copy the program's **output** by hand onto a clean page of your notebook, neatly. You'll show it to someone at home tonight.

---

## Extension challenges (if you have time)

1. **Wool:** each sheep gives 2 kg of wool a year. Add a section that prints how much wool the 28 sheep give in a year.
2. **Selling lambs:** a lamb sells for Rs 18,000. Print how much money 5 lambs would bring. (Python shows big numbers without commas: `90000`. That's normal.)
3. **A banner:** print your village name in a box of `*` stars, like this:
   ```
   **********
   * Buner  *
   **********
   ```
4. **A sheep in ASCII art:** draw one. Share it with your lab partner, and see whose looks more like a sheep.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Plan and hand answers written in the notebook (Part 1) |
| 1 | File saved as `flock-report.py` in `Programming\Week-01`; 2 header comments |
| 2 | Title, animals and count sections correct, with the right answers |
| 2 | Milk and sharing sections correct (`18.0`, `126.0`, `15.0`) |
| 1 | Bag of stones prints correctly, with `\\` used right |
| 1 | Section comments and empty lines; no indentation errors |
| 1 | Check table filled in; "tomorrow problem" answered |
| 1 | Backup on USB; output copied neatly by hand |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Planned the report on paper and worked out the answers by hand.
- [ ] Built the program **section by section**, running after each one.
- [ ] All answers match my hand answers.
- [ ] The bag of stones prints, with `\\` for each backslash.
- [ ] Every section has a comment; the program starts with 2 comment lines.
- [ ] Answered the "tomorrow problem" questions.
- [ ] Backed up `Week-01` to USB; copied the output by hand.
- [ ] (Extra) At least one extension challenge.

## Skill tip

**Small steps, many runs.** Today you ran the program at least 7 times. That's not slow: it's the **fastest** way. When you add 5 lines and get an error, you know it's in those 5 lines. When you add 30 lines and get an error, it could be anywhere.

## Study tip

**Teach it tonight.** Show your hand-copied output to someone at home and explain, in Pashto or Urdu, **one** line of the code and what it does. If you can explain it simply, you understand it. If you get stuck explaining, that's the part to read again.

---

## Connections: how today links to everything else

- **ICT Week 1:** input, process, output; today your program **outputs** a report.
- **ICT (backups):** a copy on USB, always.
- **Day 1:** Baba's algorithm: "out minus home = missing".
- **Day 2:** quotes inside quotes, `\\`, comments, reading errors.
- **Tomorrow:** 25 exercises on your own, with hints if you get stuck.
- **Next week:** variables and `input`, to solve the "tomorrow problem".
- **Week 16:** the **Flock Manager**, the big final project that grows from this little report.

## End of Programming, Chapter 3

That evening, Zarak climbed the hill with a folded page from his notebook. He waited until the flock was home and the stones were counted, then sat next to Baba on the wall and unfolded it.

Baba held it close to the lamp. He couldn't read the words, but he could read the shape: the lines of `=` like a fence, the numbers in a neat column, the little drawing at the bottom.

"What is this?" He tapped the picture.

"Your bag, Baba. With stones in it."

Baba looked at it for a long time. Then he pointed at the number **1**, next to the word **Missing**, which Zarak had read out to him.

"This one," he said. "Your machine says one is missing. But it doesn't say **which** one. It doesn't say she's the old ewe with the torn ear, who always stops to eat by the stream." He folded the paper carefully and put it in his waistcoat pocket. "Can your machine know that?"

Zarak thought. "Not yet, Baba. Today it only knows numbers that I give it. And tomorrow, if 46 go out, I have to change the program by hand."

"So it can only count what you already counted."

"For now," said Zarak. "Next week, it learns to **ask**."

Baba patted his pocket. He kept the paper there for a month.

---

## A word for you

Today you planned a program, built it piece by piece, tested every piece, checked the answers by hand, and backed it up. That's not "a beginner exercise". That is **exactly** how professional software is made, just bigger. You've already learned the method. The rest of this course just gives you more powerful tools to use with it.

---

## Notes (hard words explained)

- **[N1] ASCII art:** pictures made from the letters, numbers and symbols on a keyboard. (ASCII is an old, simple set of 128 characters that computers use for text; you'll meet it in ICT Week 4.)
