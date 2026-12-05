# ICT Week 5, Day 4: Practice Day: Binary Puzzles and a Hidden Message

**Type:** Practice and homework
**Time:** about 1 hour 15 minutes
**You need:** notebook, pen, your 0–31 chart from Lab 5. Calculator **only** for checking at the end.

---

## Hello, friend

Today: no Calculator until the end. Just you, your pen, and your brain. You will do conversions, solve puzzles, and decode a hidden message from Baba (yes, Baba!). Take your time and enjoy the feeling of solving things by yourself.

## Yesterday, today, tomorrow

- **Days 1 to 3:** place value, binary, octal, hex, Calculator checking, hex colours.
- **Today:** practise alone, without help.
- **Tomorrow:** the Week 5 quiz.

## Our story: Baba's message (Chapter 24)

On Thursday morning, Zarak found Baba's old bag of stones on his bed. Inside were **five small bundles** of stones. Each bundle had stones in a row: some **white**, some **black**. A note in Bibi's handwriting said: *"Baba asked me to write this: White = 0, Black = 1. Read each row as a number. Then read the numbers as letters. A = 65."*

Zarak laughed out loud. Baba, who said he understood nothing about computers, had made a binary message with stones! He must have been listening all along.

The rows looked like this:

```
Row 1: W B W B W W W W
Row 2: W B W B W W B W
Row 3: W B W W B B B B
Row 4: W B W B W B W B
Row 5: W B W W W B W W
```

> **Big question for you:** Baba said he didn't understand computers, but he listened every day, and then he made a binary message. Sometimes people understand more than they say. Who in your life listens quietly and understands more than you think? And what can *you* learn just by listening carefully?

---

## Step 0: Typing warm-up (20 minutes)

**keybr.com** 10 minutes + next **typing.com** lesson 10 minutes.

---

## Exercises

Show **all working**. Use Calculator only at the very end, to check. Then check with [Answers.md](Answers.md).

### Level 1: Remember

1. What are the place values of the first 8 binary places (right to left)?
2. What are the hex digits for 10 to 15?
3. How many bits make one hex digit? One octal digit?
4. What does the small ₂ in 101₂ mean?
5. What is the biggest number you can write with 8 bits? With 4 bits?

### Level 2: Understand and convert

6. Binary → decimal: (a) `10010` (b) `111000` (c) `10101010`
7. Decimal → binary: (a) 12 (b) 45 (c) 129
8. Binary → hex: (a) `1100` (b) `00111111` (c) `10011110`
9. Hex → decimal: (a) `A` (b) `20` (c) `C3`
10. Decimal → hex: (a) 15 (b) 32 (c) 171
11. Binary `110110` → octal. Then octal → decimal. Check by converting the binary straight to decimal.

### Level 3: Apply and puzzle

12. **Baba's stone message:** decode the 5 rows above (White = 0, Black = 1). What does Baba say?
13. **Lamp puzzle:** Hamza flashed 6 lamps: `on off on off on on`. What number did he send?
14. **Missing bit:** `1?01` in binary equals 13. What is the missing bit?
15. **Colour puzzle:** a website colour is `#FFC0CB`. Convert to R, G, B in decimal. What colour do you think it is? (Hint: a soft, light colour.)
16. **Even or odd:** without converting, how can you tell if a binary number is even or odd? Explain why.

### Level 4: Think

17. If you **add a 0** to the right end of a decimal number (like 25 → 250), it becomes 10 times bigger. What happens if you add a 0 to the right end of a **binary** number (like `101` → `1010`)? Test it, then explain why.
18. Why do humans use base 10? (Hint: count something on your body.) If humans had 8 fingers, which base would we probably use?

---

## Mini project: your own stone (or paper) message

1. Choose a 4- or 5-letter word for someone at home.
2. Change each letter to ASCII (A = 65...), then to 8-bit binary.
3. Make the message with **objects**: two kinds of stones, beans and rice, or coins (heads/tails). One row per letter.
4. Give them the ASCII rule and the place values. Can they decode it?
5. Write the word, the numbers and the binary in `ICT\Week-05\stone-message.txt`.

---

## Checklist: tick when done

- [ ] 20 minutes typing.
- [ ] Questions 1 to 11 done by hand with working.
- [ ] Questions 12 to 16 solved.
- [ ] Questions 17 and 18 thought through.
- [ ] Checked with Calculator and Answers.md at the end; mistakes written in my mistake diary.
- [ ] Mini project made with objects and tested on someone.

## Skill tip

**Break big numbers into groups.** For `10101010`, split it: `1010` `1010`. Each half is A in hex, so the whole thing is `AA` = 10 × 16 + 10 = 170. Grouping makes long binary much easier, for conversions and for reading.

## Study tip

**Do the hardest question first** (when you're fresh). If question 12 or 15 looks hardest to you, do it first today. Your brain is strongest at the start of a session.

---

## Connections: how today links to everything else

- **This week:** every method from Days 1 to 3.
- **Week 4:** ASCII and RGB, now with your own hands.
- **Digital Logic Design (Semester 2):** question 17 (shifting bits) is called a **shift**, and computers use it to multiply by 2 very fast.
- **Programming Fundamentals:** question 16 (even/odd) is a classic programming exercise.

## End of Chapter 24

Zarak decoded Baba's stones. He ran to the courtyard where Baba sat in the sun. He didn't say anything. He just hugged him.

Baba patted his back. "So you read it?"

"Yes, Baba."

"Your Uncle taught you computers," Baba said, "but you taught **me**. Every evening you explained, and I listened. That is how knowledge travels: from one person to the next, like stones from one bag to another."

---

## A word for you

Today you solved puzzles without any help. That is the moment knowledge becomes truly yours: when you can use it alone. And remember Baba: the best way to make knowledge last is to pass it on. Teach someone one thing you learned this week.

---

## Notes (hard words explained)

- **[N1] Decode:** turn a coded message back into normal words. (You met this word in Week 4.)
- **[N2] Shift (bit shift):** moving all the bits one place left or right. Moving left (adding a 0 at the end) doubles the number.
