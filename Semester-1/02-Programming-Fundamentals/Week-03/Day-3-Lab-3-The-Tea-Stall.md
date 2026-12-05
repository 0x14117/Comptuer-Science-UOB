# Programming Week 3, Day 3: Lab 3: Plan First, Code Second: The Tea Stall

**Type:** Lab (plan on paper, then code)
**Time:** about 2 hours
**You need:** notebook, a pencil, a ruler, Thonny, your `Programming\Week-03` folder, a USB stick

---

## Hello, programmer

Today you'll do the full **6 steps** from yesterday on a real problem: a program for a tea stall that adds up the bill **and** tells the stall owner exactly which notes to give back as change. The first hour is on **paper**: understand, pseudocode, flowchart, trace table. The second hour is in **Thonny**: code, test, improve.

The heart of the program is yesterday's pair of operators, `//` and `%`, used again and again, like a real shopkeeper counting out notes.

## Yesterday, today, tomorrow

- **Yesterday:** the 6 problem-solving steps, pseudocode, flowcharts, trace tables.
- **Today (Lab 3):** plan and build the tea stall program.
- **Tomorrow:** 25 practice exercises on operators and planning.

## Our story: Ustad Gul's fingers (Programming, Chapter 13)

Outside the university gate, under a plastic sheet held up by four bamboo poles, is **Ustad Gul**'s tea stall. A gas stove, a big black kettle, a tray of parathas, and twenty chipped cups. Every student in the Computer Science department knows him. Ustad Gul has been there longer than the department has.

What Zarak noticed, the first time he paid, was his **fingers**. Zarak gave him a thousand-rupee note for a bill of 410. Without looking down, without a pause, Ustad Gul's fingers went into the tin box and came out with a 500, a 50 and two 20s.

"How do you do that so fast?" Zarak asked.

The old man tapped his head. "Five hundred and ninety. Is there a thousand in it? No. A five hundred? Yes, one. Ninety left. A hundred? No. Fifty? Yes, one. Forty left. Twenty? Two. Nothing left." He handed Zarak his tea. "Biggest note first. Then see what's left. Then the next note. Always the same."

Zarak stood there with his tea going cold.

*Biggest note first. See what's left. The next note.* That was `//` and `%`. Again and again, in order.

Ustad Gul had an algorithm. He'd been running it for forty years.

> **Big question for you:** Ustad Gul has never studied computer science, but he uses a perfect algorithm every day. How many "algorithms" are working around you, in shops, in fields, in kitchens, run by people who'd never call them that? What does that say about where knowledge lives?

---

## Today's goals

1. **Understand** a real problem and work examples by hand.
2. Write the algorithm in **pseudocode**, and draw a **flowchart**.
3. **Desk-check** it with a **trace table**.
4. Code it in Python, using the pseudocode as comments.
5. Use `//` and `%` repeatedly to break an amount into notes.
6. Use **constants** for prices, and `:,` formatting for money.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `notes_500 = change // 500` and `change = change % 500`

---

## Part 1: Understand the problem (15 minutes)

### Ustad Gul's menu

| Item | Price |
|---|---|
| Doodh patti (milky tea) | Rs 60 |
| Kahwa (green tea) | Rs 50 |
| Paratha | Rs 80 |
| Fried egg | Rs 70 |

### What the program must do

1. Ask how many of each item the customer had.
2. Calculate and show the **bill**.
3. Ask how much the customer **paid**.
4. Calculate and show the **change**.
5. Break the change into notes: **1000, 500, 100, 50, 20, 10**, and any **coins** left over (less than 10).

### Work examples by hand

Do these in your notebook, the way Ustad Gul does: biggest note first, then see what's left.

**Example A:** 3 doodh patti, 2 parathas, 1 egg. Paid Rs 1,000.

- Bill = 3 × 60 + 2 × 80 + 1 × 70 = ______
- Change = 1000 − bill = ______
- Notes: 1000 × ___, 500 × ___, 100 × ___, 50 × ___, 20 × ___, 10 × ___, coins ___

**Example B:** 1 kahwa. Paid Rs 5,000.

**Example C:** 7 doodh patti, 5 parathas. Paid Rs 1,000.

### Write the IPO

| INPUT | PROCESS | OUTPUT |
|---|---|---|
| | | |

Fill it in yourself before you go on.

---

## Part 2: Pseudocode (15 minutes)

Write the pseudocode in your notebook. Try it **yourself** first, then compare with this version:

```
START
    INPUT teas, kahwas, parathas, eggs
    SET bill TO teas × 60 + kahwas × 50 + parathas × 80 + eggs × 70
    OUTPUT bill
    INPUT paid
    SET change TO paid − bill
    OUTPUT change

    SET notes_1000 TO change // 1000
    SET change TO change % 1000
    SET notes_500 TO change // 500
    SET change TO change % 500
    SET notes_100 TO change // 100
    SET change TO change % 100
    SET notes_50 TO change // 50
    SET change TO change % 50
    SET notes_20 TO change // 20
    SET change TO change % 20
    SET notes_10 TO change // 10
    SET coins TO change % 10

    OUTPUT notes_1000, notes_500, notes_100, notes_50, notes_20, notes_10, coins
END
```

(We've used Python's `//` and `%` inside the pseudocode, because there's no simpler way to say it. That's fine: pseudocode can borrow whatever is clearest.)

Look at the middle part. It's the **same two lines**, six times, with a different note. That's Ustad Gul's "biggest note first, then see what's left". The pattern is:

```
SET count TO change // note
SET change TO change % note
```

> 💭 **Pause and think:** Why must we go from the **biggest** note to the smallest? What would happen if we started with the Rs 10 note? (Try it in your head for 590: you'd give back fifty-nine Rs 10 notes! Correct, but Ustad Gul's customers would never come back.) An algorithm can be **correct** and still be **bad**. What makes a "good" algorithm, beyond giving the right answer?

---

## Part 3: Flowchart (15 minutes)

Draw the flowchart with a ruler and pencil. It has **no decisions** (no diamonds) yet: it's one long straight line of shapes from `START` to `END`. To save space, you can put the six "note" steps in **one** rectangle:

```
          ( START )
              |
              v
   / INPUT teas, kahwas,     /
  /  parathas, eggs          /
              |
              v
 [ bill = teas×60 + kahwas×50 +   ]
 [        parathas×80 + eggs×70   ]
              |
              v
       / OUTPUT bill /
              |
              v
       / INPUT paid /
              |
              v
     [ change = paid − bill ]
              |
              v
      / OUTPUT change /
              |
              v
 [ For each note: 1000, 500,     ]
 [ 100, 50, 20, 10:              ]
 [   count = change // note      ]
 [   change = change % note      ]
 [ coins = change                ]
              |
              v
 / OUTPUT the count of each note, /
/  and the coins                  /
              |
              v
           ( END )
```

---

## Part 4: Desk check (15 minutes)

Fill in a trace table for **Example A** (3 teas, 0 kahwa, 2 parathas, 1 egg, paid 1000). Only the change part is shown here; do the bill part yourself first.

| Step | change | notes_1000 | notes_500 | notes_100 | notes_50 | notes_20 | notes_10 | coins |
|---|---|---|---|---|---|---|---|---|
| start | 590 | | | | | | | |
| `// 1000`, `% 1000` | 590 | 0 | | | | | | |
| `// 500`, `% 500` | 90 | | 1 | | | | | |
| `// 100`, `% 100` | 90 | | | 0 | | | | |
| `// 50`, `% 50` | 40 | | | | 1 | | | |
| `// 20`, `% 20` | 0 | | | | | 2 | | |
| `// 10` | 0 | | | | | | 0 | |
| `% 10` | | | | | | | | 0 |

Check: 500 + 50 + 20 + 20 = **590**. ✓ The plan works. Now, and only now, open Thonny.

---

## Part 5: Code it (25 minutes)

1. **File → New**, save as `Programming\Week-03\tea-stall.py`.
2. **First**, type your pseudocode as comments. **Then** fill in the Python under each comment.

### New idea: constants

The prices never change while the program runs. A variable like that is called a **constant** **[N1]**. Python programmers write constants in **CAPITAL LETTERS**, so everyone knows "don't change this inside the program". Python doesn't stop you from changing them; the capitals are a **promise** between programmers.

Here's the complete program. Build it in three parts, running after each part: (1) menu and order, (2) bill and change, (3) the notes.

```python
# tea-stall.py: Ustad Gul's tea stall bill and change
# Written by Zarak, Week 3

# ----- Menu prices (change them HERE only) -----
TEA = 60
KAHWA = 50
PARATHA = 80
EGG = 70

# INPUT the order
print("=== USTAD GUL'S TEA STALL ===")
teas = int(input("Doodh patti (Rs 60): "))
kahwas = int(input("Kahwa (Rs 50): "))
parathas = int(input("Paratha (Rs 80): "))
eggs = int(input("Fried egg (Rs 70): "))

# SET bill TO the sum of (quantity x price) for each item
bill = teas * TEA + kahwas * KAHWA + parathas * PARATHA + eggs * EGG

# OUTPUT the bill, INPUT the amount paid
print(f"Bill: Rs {bill:,}")
paid = int(input("Amount paid (Rs): "))

# SET change TO paid - bill
change = paid - bill
print(f"Change: Rs {change:,}")

# Break the change into notes, biggest first
notes_1000 = change // 1000
change = change % 1000
notes_500 = change // 500
change = change % 500
notes_100 = change // 100
change = change % 100
notes_50 = change // 50
change = change % 50
notes_20 = change // 20
change = change % 20
notes_10 = change // 10
coins = change % 10

# OUTPUT the notes
print("Give back:")
print(f"  Rs 1000 x {notes_1000}")
print(f"  Rs 500  x {notes_500}")
print(f"  Rs 100  x {notes_100}")
print(f"  Rs 50   x {notes_50}")
print(f"  Rs 20   x {notes_20}")
print(f"  Rs 10   x {notes_10}")
print(f"  Coins: Rs {coins}")
print("Shukriya! Come again.")
```

Look at the prompts: `"Doodh patti (Rs 60): "`. The prices are typed inside the text **and** stored in the constants. If Ustad Gul raises the price of tea, you'd have to change two places. (In Week 7, functions will help with this; for now, just be careful. A challenge below shows a way to fix it with f-strings.)

**Why `change = change % 1000`** and not a new variable each time? Because after each note, we only care about **what's left**. We **reuse** the same variable, just like Ustad Gul keeps one number in his head and makes it smaller.

---

## Part 6: Test (15 minutes)

Run the program for each test. Compare with your hand answers from Part 1.

| Test | Order | Paid | Bill | Change | Notes |
|---|---|---|---|---|---|
| A | 3 tea, 2 paratha, 1 egg | 1,000 | 410 | 590 | 500×1, 50×1, 20×2 |
| B | 1 kahwa | 5,000 | 50 | 4,950 | 1000×4, 500×1, 100×4, 50×1 |
| C | 7 tea, 5 paratha | 1,000 | 820 | 180 | 100×1, 50×1, 20×1, 10×1 |
| D | your own | | | | |

For each test, also check the notes **add up** to the change. (For B: 4000 + 500 + 400 + 50 = 4,950 ✓.)

### Try to break it

1. Pay **less** than the bill: Example A, but paid **300**. What happens? Look at the notes. You'll see something very strange: **Rs 1000 × −1**! (When `//` works with a negative number, it rounds **down**, to the more negative number. −110 // 1000 is −1, not 0.) The program needs to **check** first: "Is the money enough?" That's an `if`: **Week 4**.
2. Order **0** of everything. What's the bill?
3. Notice that **coins** is always 0. Why? (Look at the prices.) How could you test the coins part? (See the challenges.)

Add these to your "to fix later" list from Lab 2.

---

## Part 7: Back up (5 minutes)

1. Save. Copy `Week-03` to your USB.
2. Staple or clip your paper plan (pseudocode, flowchart, trace table) to the page in your notebook where you wrote the test results. The plan and the program belong together.

---

## Extension challenges

1. **A special price:** Ustad Gul adds "Special chai" at **Rs 65**. Add it to the menu. Now test with 1 special chai, paid 100: change 35, so 20 × 1, 10 × 1, **coins 5**. Does the coins part work now?
2. **Prices in one place:** change the prompts to f-strings that use the constants, like `input(f"Doodh patti (Rs {TEA}): ")`. Now change `TEA` to 70 and run: the prompt and the bill both change.
3. **Rs 5000 notes:** add Rs 5000 to the notes. Which line must it go before? Why?
4. **Total notes:** print how many notes (not coins) are given back in total.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Hand answers for Examples A, B, C and the IPO table |
| 2 | Pseudocode, written before coding, with the repeating `//` and `%` pattern |
| 1 | Flowchart with the right shapes, drawn with a ruler |
| 1 | Trace table for Example A, with the notes adding up to 590 |
| 2 | Program runs; bill and change correct for all tests; constants in CAPITALS; `:,` used |
| 1 | Notes correct for A, B and C |
| 1 | Test table filled; "break it" results written, with the reason for the −1 |
| 1 | Pseudocode used as comments; paper plan kept with the program; backup |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Examples A, B and C worked out by hand, the Ustad Gul way.
- [ ] IPO, pseudocode and flowchart on paper, **before** coding.
- [ ] Trace table for Example A.
- [ ] Program built in 3 parts, with pseudocode as comments.
- [ ] Tests A, B, C and my own all correct; notes add up.
- [ ] Tried paying too little and saw the −1; added it to my "to fix later" list.
- [ ] Backed up; paper plan kept.
- [ ] (Extra) At least one challenge.

## Skill tip

**Look for the repeating pattern.** In today's program, two lines repeat six times with only the note changing. Whenever you see yourself writing the same lines again and again, write it down: "this repeats". You've now seen it in the 7 times table, the receipt items, and the notes. In Week 6, you'll learn **loops**, and all of these will shrink to a few lines.

## Study tip

**Keep your plans.** Don't throw away your pseudocode and flowcharts after the code works. Months later, when you need to change the program, the plan will remind you how it works much faster than the code will. And at exam time, they're perfect revision.

---

## Connections: how today links to everything else

- **Yesterday:** the 6 steps, pseudocode, flowcharts and trace tables, used on a real problem.
- **Day 1:** `//` and `%` as a pair, and `:,` formatting.
- **Week 2:** variables reused (`change = change % 500`), and Lab 2's receipt.
- **ICT:** Uncle's shop accounts in Excel (Week 9) will use the same kind of calculations.
- **Week 4:** `if paid < bill`: "Not enough money!"
- **Week 6:** a loop over the notes, so the 12 lines become 4.
- **Algorithms (later years):** this "biggest first" method is called a **greedy algorithm**, a famous idea you'll study properly in your third year.

## End of Programming, Chapter 13

The next morning, Zarak brought his laptop to the tea stall before class. He ran the program for Ustad Gul: 3 teas, 2 parathas, 1 egg, paid 1,000. The screen showed a list of notes, and Zarak pointed to the lines that weren't zero:

```
Give back:
  Rs 500  x 1
  Rs 50   x 1
  Rs 20   x 2
```

Ustad Gul leaned in and read the numbers slowly, his finger following the lines. Then he put his hand in his tin box and took out a 500, a 50 and two 20s, and laid them on the counter next to the laptop.

"The same," he said.

"The same, Ustad-ji. It's your algorithm. I only wrote it down."

The old man looked at the screen for a long time. Then he laughed, and poured Zarak a cup of tea that he didn't let him pay for.

"Forty years," he said, "I thought I was just counting money. Now a boy tells me I was doing computer science." He shook his head, still laughing. "Tell your teacher to send me a certificate."

---

## A word for you

Today you planned before you coded, and the coding was easy. You took an algorithm from a real person's hands and put it into a machine. That's what a lot of programming is: watching how people solve problems, understanding it deeply, and writing it down exactly. Keep your eyes open; there are algorithms everywhere.

---

## Notes (hard words explained)

- **[N1] Constant:** a value that doesn't change while the program runs, like a price. In Python, constants are written in CAPITAL letters (`TEA = 60`) to show they shouldn't be changed.
