# ICT Week 4, Day 4: Practice Day: Calculations and Secret Codes

**Type:** Practice and homework
**Time:** about 1 hour 15 minutes
**You need:** notebook, pen, a computer (Calculator in Programmer mode)

---

## Hello, friend

Today you are alone with numbers and codes. Some questions need calculation. Some need you to break a secret message. Go slowly, show **all** your working, and enjoy it. This is the kind of thinking real computer scientists do every day.

## Yesterday, today, tomorrow

- **Days 1 to 3:** bits, bytes, 2ⁿ, ASCII, pixels, RGB, samples, units, and you measured them in the lab.
- **Today:** use it all to calculate, decode and think.
- **Tomorrow:** the Week 4 quiz.

## Our story: The secret letter (Chapter 19)

One morning Zarak found a folded paper under his door. It had no words, only numbers:

```
72 65 77 90 65
```

At the bottom, someone had drawn a tiny lamp.

Zarak smiled. Only one person knew about lamps and codes. But he wanted to be **sure**. He opened his notebook to the ASCII table. 72... 65... 77...

> **Big question for you:** A message is only secret if others don't know the code. But the moment you share the code with a friend, someone else might learn it too. Can anything truly stay secret? And is that a good thing or a bad thing? (Banks, armies and WhatsApp all depend on secrets. You will study this in Information Security, Year 4.)

---

## Step 0: Typing warm-up (20 minutes)

**keybr.com** 10 minutes + next **typing.com** lesson 10 minutes.

---

## ASCII helper table

You will need this. (Rule: A = 65, then add 1 for each letter. Small letters: a = 97, then add 1.)

| A | B | C | D | E | F | G | H | I | J | K | L | M |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 65 | 66 | 67 | 68 | 69 | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 |

| N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 78 | 79 | 80 | 81 | 82 | 83 | 84 | 85 | 86 | 87 | 88 | 89 | 90 |

Space = 32.

---

## Exercises

Show **all working**. Check with [Answers.md](Answers.md) **after** you try.

### Level 1: Remember

1. How many bits in one byte?
2. What is 2⁷?
3. How many patterns can 10 bits make?
4. What is the ASCII number of `C`? Of small `c`?
5. How many KB in 1 MB?

### Level 2: Understand

6. Why do `A` and `a` have different ASCII numbers?
7. You need a different code for each of **200** students. What is the smallest number of bits? Show working.
8. A black-and-white picture is 10 × 10 pixels, with **1 bit** per pixel. How many bits? How many bytes?
9. A colour picture is 100 × 100 pixels, with 3 bytes per pixel. How many bytes? About how many KB?
10. Convert: (a) 5 GB to MB, (b) 6,144 KB to MB, (c) 3 TB to GB.

### Level 3: Apply

11. A USB drive has **16 GB**. Each song is **4 MB**. How many songs fit?
12. Your internet is **4 Mbps**. How many seconds to download a **10 MB** file? (Careful: bits vs bytes!)
13. **Decode** **[N1]** **Zarak's secret letter:** `72 65 77 90 65`. Who sent it?
14. **Encode** **[N2]** the word `BABA` in ASCII numbers. How many bytes? How many bits?
15. **Binary challenge:** Hamza sent a second message, this time in binary:
    ```
    01011010  01000001  01010010  01000001  01001011
    ```
    Use **Calculator → Programmer**. Click **BIN**, type each 8-bit group, then read the **DEC** number. Turn each number into a letter. What does it say?

### Level 4: Think

16. Baba said: "The machine does not see Bibi. It only sees numbers. It is **we** who see her." Do you agree? Write 5 lines.
17. A laptop screen is **1920 × 1080** pixels.
    - (a) How many pixels is that?
    - (b) At 3 bytes per pixel, how many bytes for **one** full screen picture? About how many MB?
    - (c) A video shows **30** such pictures every second. Without compression, about how many MB is **one second** of video?
    - (d) Why is **compression** so important for videos on YouTube and WhatsApp?

---

## Mini project: your own secret code message

1. Write a short message (3 to 5 words) to someone at home, in **capital letters**.
2. Encode it in ASCII numbers on paper.
3. In **Notepad++**, type the numbers and save as `secret-message.txt` in `ICT\Week-04`.
4. Give the paper and the ASCII table to the person. Can they decode it? Time them!
5. **Extra challenge:** encode just the **first word** in binary using Calculator.

---

## Checklist: tick when done

- [ ] 20 minutes typing.
- [ ] Questions 1 to 10, with all working.
- [ ] Questions 11 to 15, with all working.
- [ ] Questions 16 and 17.
- [ ] Mini project done and tested on someone.
- [ ] Checked answers; corrected mistakes in a different colour.

## Skill tip

**Units in every line.** When you calculate, write the unit every time: `16 GB = 16 × 1024 MB = 16,384 MB`. Most mistakes in exams (and in real engineering) come from mixing units, not from bad maths.

## Study tip

**Teach the code.** Teaching someone else to decode your message forces you to explain ASCII clearly. If they get stuck, notice *where*. That is the part you need to explain better, and maybe understand better yourself.

---

## Connections: how today links to everything else

- **This week:** every calculation used Day 1 (2ⁿ) and Day 2 (ASCII, pixels, units).
- **Week 5 (next):** you will read binary by yourself, without Calculator.
- **Probability and Statistics (this semester):** counting patterns is the start of probability.
- **Information Security (Year 4):** real secret codes (cryptography **[N3]**) build on these ideas.

## End of Chapter 19

The letter said **HAMZA**. Of course.

That night Zarak put five lamps in his window in a new pattern. Hamza flashed back. They had invented their own little internet across the valley: messages, codes, and replies.

But then Zarak thought about the binary message. "Calculator turned `01011010` into 90 for me. But **how**? What is the secret rule inside?" Tomorrow he had the quiz. And next week, Uncle had promised, he would learn to read binary by himself.

---

## A word for you

Today you broke a code and made your own. That is not a small thing. The people who broke secret codes in the Second World War changed history, and their work led to the first computers. You are walking on the same road they walked. Keep going.

---

## Notes (hard words explained)

- **[N1] Decode:** turn a coded message back into normal words.
- **[N2] Encode:** turn normal words into a code.
- **[N3] Cryptography:** the science of secret codes, used to keep messages, passwords and bank data safe.
