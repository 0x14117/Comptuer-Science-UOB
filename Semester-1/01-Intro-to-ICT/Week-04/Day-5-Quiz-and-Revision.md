# ICT Week 4, Day 5: Weekly Quiz and Revision

**Type:** Test yourself, then fix your weak spots
**Time:** about 1 hour
**You need:** pen, paper, a timer, a computer. **Notebook closed during the quiz** (the ASCII rule A = 65 is given in the quiz).

---

## Hello, friend

Week 4 is done. This was a "thinking" week, with numbers and calculations. Some people feel nervous about maths. If you do, take a slow breath. You have done every type of question in this quiz already, in the lectures and on Day 4. Just show your working, step by step, and you will be fine.

## Yesterday, today, tomorrow

- **This week:** bits, bytes, 2ⁿ, ASCII, Unicode, pixels, RGB, sound samples, KB/MB/GB/TB.
- **Today:** check and fix.
- **Next week:** number systems: read binary, octal and hexadecimal by yourself.

## Our story: Two answers (Chapter 20)

On Friday Uncle gave Zarak a question: *"A photo is 2000 × 1000 pixels, 3 bytes each. How many MB?"*

Zarak wrote fast and said, "6 MB!" Uncle said, "Show me." Zarak showed: 2000 × 1000 = 2,000,000 pixels. × 3 = 6,000,000 bytes. ÷ 1024 = 5,859 KB. ÷ 1024 = **5.7 MB**.

"So which is it?" Uncle asked. "6, or 5.7?"

Zarak thought. "5.7 is exact. 6 is my quick guess. Both are... useful?"

"Exactly," Uncle said. "The quick guess tells you if the exact answer is crazy. The exact answer is what you write in the exam. A good engineer always has **both**."

> **Big question for you:** In life, sometimes we need a fast "good enough" answer, and sometimes we need the exact truth. Which decisions in your life need speed? Which need exactness? What happens when we mix them up?

---

## Step 0: Typing check (10 minutes)

**keybr.com** for 5 minutes. Write your speed in [PROGRESS.md](../../../PROGRESS.md).

---

## Part 1: The quiz (25 minutes, 20 marks)

*Given:* A = 65 (add 1 for each next letter). 1 KB = 1024 bytes, 1 MB = 1024 KB, 1 GB = 1024 MB.

### Section A: Multiple choice (1 mark each)

1. A bit can be:
   (a) 0 to 9 (b) 0 or 1 (c) A to Z (d) 0 to 255
2. 1 byte is:
   (a) 4 bits (b) 8 bits (c) 10 bits (d) 1024 bits
3. How many patterns can 5 bits make?
   (a) 10 (b) 25 (c) 32 (d) 64
4. RGB stands for:
   (a) Red, Green, Blue (b) Read, Get, Byte (c) Run, Go, Back (d) Random Graphic Bit
5. Which is the **biggest**?
   (a) 2,000 KB (b) 1 GB (c) 900 MB (d) 1,000,000 bytes
6. "8 Mbps" internet speed means 8:
   (a) megabytes per second (b) megabits per second (c) messages per second (d) minutes per byte

### Section B: Short answers (2 marks each)

7. How is the capital letter `A` stored in a computer? Give its ASCII number and say how many bits it uses.
8. What is a **pixel**? What is **resolution**?
9. A colour picture is 200 × 100 pixels at 3 bytes per pixel. How many bytes? How many KB (to 1 decimal place **[N1]**)?
10. Your phone has **32 GB** free. Each video is **500 MB**. How many full videos can you save? Show working.

### Section C: Practical (6 marks), under 8 minutes

11. Make folder `ICT\Week-04\Quiz-4`. Then:
    - (a) In Notepad, type `ICT` (no Enter). Save as `ict.txt`. Write your **prediction** of its size, then check in Properties. (2 marks)
    - (b) Using Calculator (Programmer), find the binary of the letter `M`. Write it in a file `m-binary.txt`. (2 marks)
    - (c) In Paint, make a **4 × 4** pixel picture, save as **24-bit BMP** `tiny.bmp`. Predict its size (pixels + 54-byte header), then check. (2 marks)

**Total: 20 marks.**

---

## Part 2: Mark yourself (10 minutes)

Open [Answers.md](Answers.md). Mark honestly. Write your score in [PROGRESS.md](../../../PROGRESS.md).

| Score | What to do |
|---|---|
| 17 to 20 | Excellent. Go to Week 5. |
| 12 to 16 | Good. Re-do the Day 4 questions you missed, then go on. |
| Below 12 | Repeat Day 1 and Day 2 at the weekend, slowly, with the coins. Then re-take. |

---

## Part 3: Revision (15 minutes)

1. Say the powers of 2 aloud from 1 to 1024.
2. Write the units ladder (B → KB → MB → GB → TB) from memory, with × and ÷ arrows.
3. Write `A = 65` and then your name in ASCII, from memory.
4. Fix every wrong answer (correct one 3 times).

> 💭 **Pause and think:** Four weeks ago, you were learning where the "J" key is. Today you calculated how many megabytes one second of uncompressed video needs. Write down one sentence about how you feel about this change. Keep it. On a hard day later, read it.

---

## Checklist: tick when done

- [ ] Typing speed in PROGRESS.md.
- [ ] Quiz done in 25 minutes, notes closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Revision steps 1 to 4 done.
- [ ] Wrote my "how I feel about my progress" sentence.
- [ ] Ticked **Week 4** in the ICT README.

## Skill tip

**Show working, always.** In Section B, the right answer without working may get half marks. Wrong answer **with** correct working often gets most of the marks. Teachers mark your thinking, not just your final number.

## Study tip

**Sleep on it.** Before a test, a good night's sleep helps more than one extra hour of study late at night. Your brain organises what you learned while you sleep, like Bibi tidying her kitchen at night.

---

## Connections: how today links to everything else

- **Weeks 1 to 4:** outside, inside, mind, and now the **language** of the machine.
- **Week 5 (next):** reading that language yourself: number systems.
- **Programming Fundamentals:** data types (`int`, `str`) are built on today's ideas.

## End of Chapter 20, and a look at Week 5

That evening Hamza came over. "Calculator can turn `01011010` into 90," he said. "But how does it **know**? Is there a rule, or is it magic?"

Zarak didn't know either. They went to Baba. Baba was counting sheep money in old coins: some coins were worth 1 rupee, some 10, some 100.

"Baba, how do you count so fast?"

"Simple," Baba said. "I don't count every rupee. A 100 coin is worth a hundred ones. A 10 coin is worth ten. The **kind** of coin tells you its value."

Zarak froze. "Hamza... what if each **place** in `01011010` is a different kind of coin?"

**Next week, in Week 5, they discover the rule: number systems.**

---

## A word for you

You have now finished one quarter of the ICT course. Four weeks of steady work. Most people quit new things in the first two weeks. You didn't. That steadiness is worth more than any talent. Rest this weekend. Next week the secret rule awaits.

---

## Notes (hard words explained)

- **[N1] Decimal place:** the digits after the dot in a number. "1 decimal place" means one digit after the dot, like 58.6.
