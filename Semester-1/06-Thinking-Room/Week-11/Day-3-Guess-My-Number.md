# Thinking Room, Week 11, Day 3: Guess My Number

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook, a pencil, and someone to play with (or play alone using the challenge below)

**Yesterday:** analogies. **Today:** a game that teaches one of the most powerful ideas in computer science. **Tomorrow:** "because everyone says so".

---

## Story: Laila's game (Thinking Room, Chapter 53)

"I'm thinking of a number from 1 to 100," said Laila. "You can guess, and I'll say **higher** or **lower**."

Shahzeb started. "1?" "Higher." "2?" "Higher." "3?" "Higher..."

"This will take all night," said Bibi.

Zarak's turn. Laila thought of a new number.

"50?" "Lower." "25?" "Higher." "37?" "Higher." "43?" "Lower." "40?" "Higher." "41?" "Yes!"

Six guesses.

"How did you do that?" said Shahzeb.

"I never guess a **number**," said Zarak. "I guess the **middle**."

---

## The puzzle

Sheryaz, play the game (or think it through):

- A number from **1 to 100**.
- After each guess, you hear **higher**, **lower** or **yes**.

**Question 1:** What's the **most** guesses you could ever need with Zarak's method?

> 💭 **Pause and think:** After each guess, how many numbers are still possible? Start with 100. After guessing the middle, how many are left? After the next guess?

## Try it (5 minutes)

1. Play with someone at home, 3 times. Use Zarak's method. Count your guesses each time.
2. Fill this table: how many numbers are left after each guess (worst case)?

| Guess | Numbers still possible |
|---|---|
| start | 100 |
| 1 | 50 |
| 2 | ? |
| 3 | ? |
| ... | ... |

3. **Harder:** if the number were from 1 to **1,000**, how many guesses would you need at most? From 1 to **1,000,000**?

## Take this question with you

> **Shahzeb's way, each guess removed one number. Zarak's way, each guess removed half. In your studies, what is the "middle question": the one question that cuts the problem in half?**

## Checklist

- [ ] I played the game at least 3 times.
- [ ] I filled in the table.
- [ ] I found the answers for 1,000 and 1,000,000.
- [ ] I copied today's question.

**Skill tip:** When finding a bug in a long program, use the same idea: check if the problem is in the **first half** or the **second half**. Then half of that half. Programmers call it "bisecting"[N1].
**Study tip:** Remember the heavy stone (Week 4) cut into **thirds**, and the chessboard (Week 5) **doubled**. Halving is the reverse of doubling. These ideas are all one family.

**Connections:** **Programming Week 11**: this is **binary search**, exactly. You'll code it this week! **Calculus Week 11**: finding a maximum is also a kind of search. And notice: 2^7 = 128, which is just more than 100. That's ICT Week 5's powers of 2 again.

🔎 **Go deeper (optional):** search for *binary search visualization*.

## Notes (hard words explained)

- **[N1] Bisect** (say *by-SEKT*): to cut into two equal parts.

---

## Answer (only after you try!)

<details>
<summary>Click to see</summary>

| Guess | Numbers still possible (worst case) |
|---|---|
| start | 100 |
| 1 | 50 |
| 2 | 25 |
| 3 | 12 |
| 4 | 6 |
| 5 | 3 |
| 6 | 1 |
| 7 | found! |

**At most 7 guesses** for 1 to 100.

- 1 to 1,000: at most **10** guesses (2^10 = 1,024).
- 1 to 1,000,000: at most **20** guesses (2^20 = 1,048,576).

A million numbers, and just 20 guesses. Shahzeb's way could take a million. That's the power of halving.
</details>
