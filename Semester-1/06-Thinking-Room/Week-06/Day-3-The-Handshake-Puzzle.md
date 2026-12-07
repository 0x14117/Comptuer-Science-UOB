# Thinking Room, Week 6, Day 3: The Handshake Puzzle

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook and a **pencil**

**Yesterday:** ad hominem and straw man. **Today:** a counting puzzle that hides a beautiful pattern. **Tomorrow:** why a coin has no memory.

---

## Story: The wedding guests (Thinking Room, Chapter 28)

At a cousin's wedding, the men arrived one by one. Every man shook hands with every other man, exactly once.

Shahzeb tried to count all the handshakes, but people kept moving, and he got lost at 23.

"Zarak," he said, "if there are **10** men, and every man shakes hands with every other man once, how many handshakes is that?"

"Easy," said Shahzeb's cousin. "Each man shakes 10 hands. 10 men. 10 × 10 = 100."

Zarak shook his head. "Two mistakes," he said. "Let's think."

---

## The puzzle

Sheryaz, there are **10 people** in a room. Every person shakes hands with every other person **exactly once**.

**How many handshakes are there?**

> 💭 **Pause and think:** The cousin said 10 × 10 = 100. What are his **two** mistakes? (Hint: does a man shake his **own** hand? And when Ali shakes Bilal's hand, is that one handshake or two?)

## Try it (5 minutes)

Start small, and look for a pattern:

| People | Handshakes |
|---|---|
| 2 | 1 |
| 3 | ? |
| 4 | ? |
| 5 | ? |

Draw dots for people and lines for handshakes. When you see the pattern, use it for 10.

**Harder:** what about **100** people? Can you find a formula (a rule) for *n* people?

## Take this question with you

> **Starting with small cases helped you see a pattern for big ones. Can you use this in real life: when a problem is too big, solve a tiny version first?**

## Checklist

- [ ] I found the cousin's two mistakes.
- [ ] I filled in the table for 2 to 5 people by drawing.
- [ ] I found the answer for 10.
- [ ] I tried the formula for *n* people.

**Skill tip:** "Start small" is one of the best problem-solving tricks in the world. Mathematicians and programmers use it every day.
**Study tip:** When you draw dots and lines, you're drawing a **graph** (the computer science kind). You'll meet these again in Week 12's bridge puzzle.

**Connections:** In **Programming Week 6**, you're learning **nested loops**: a loop inside a loop. The handshake is a nested loop! `for i in range(10): for j in range(i+1, 10): print(i, j)` prints every handshake once. In **Statistics Week 7**, you'll learn counting rules (combinations), and this is one: "10 choose 2".

🔎 **Go deeper (optional):** search for *triangular numbers*.

## Notes (hard words explained)

- **Formula:** a short rule, often with letters and numbers, that gives the answer for any size.

---

## Answer (only after you try!)

<details>
<summary>Click to see</summary>

The cousin's mistakes: (1) nobody shakes their own hand, so each man shakes **9** hands, not 10; (2) each handshake has **two** people in it, so 10 × 9 counts every handshake **twice**.

| People | Handshakes |
|---|---|
| 2 | 1 |
| 3 | 3 |
| 4 | 6 |
| 5 | 10 |

**10 people: 10 × 9 ÷ 2 = 45 handshakes.**

**Formula:** *n* × (*n* − 1) ÷ 2. For 100 people: 100 × 99 ÷ 2 = **4,950**.

Another way to see it: the first person shakes 9 new hands, the next 8 new ones, then 7... so 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45. These numbers (1, 3, 6, 10, 15...) are called **triangular numbers**, because you can arrange them as dots in a triangle.
</details>
