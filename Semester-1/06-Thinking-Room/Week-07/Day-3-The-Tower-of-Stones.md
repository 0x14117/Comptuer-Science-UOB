# Thinking Room, Week 7, Day 3: The Tower of Stones

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook, a pencil, and 3 or 4 things of different sizes (coins, stones, or circles of paper)

**Yesterday:** false dilemmas and slippery slopes. **Today:** a puzzle that solves itself if you trust it. **Tomorrow:** where accidents happen.

---

## Story: Shahzeb's stones (Thinking Room, Chapter 33)

Shahzeb found three flat stones in the river: a big one, a middle one and a small one. He stacked them like a tower, biggest at the bottom, on a spot he marked **A**. He marked two other spots, **B** and **C**.

"New game," he said. "Move the whole tower from A to C. But:

- you can only move **one** stone at a time,
- you can only take the **top** stone of a tower,
- and you can **never** put a bigger stone on a smaller one."

Zarak tried. He got stuck. He tried again.

Baba watched. "When I built walls," he said, "to move a big stone, first I had to move the small stones out of its way."

---

## The puzzle

Sheryaz, this puzzle is called the **Tower of Hanoi**[N1]. Use three coins of different sizes (or paper circles), and three spots: A, B, C.

**Goal:** move the tower from **A** to **C** with the rules above.

> 💭 **Pause and think:** To move the **biggest** stone to C, where must the other two stones be at that moment?

## Try it (5 minutes)

1. Solve it with **2** stones first. How many moves?
2. Now **3** stones. Write each move, like "small A → C". How many moves?
3. **Harder:** try **4** stones. Use Baba's idea: to move the biggest stone, first move the **3 stones above it** out of the way (you already know how to move 3!).

## Take this question with you

> **To solve the big puzzle, you used the small puzzle you'd already solved. How many problems in life could you solve like this: "I can't do all of it, but I can do a smaller piece I already know"?**

## Checklist

- [ ] I solved it with 2 stones.
- [ ] I solved it with 3 stones and counted my moves.
- [ ] I tried 4 stones (or read the answer and understood it).
- [ ] I copied today's question.

**Skill tip:** If you can solve a problem by using a **smaller** copy of the **same** problem, you've found **recursion**. It's one of the most beautiful ideas in computer science.
**Study tip:** If you got stuck, don't feel bad: this puzzle has confused clever adults for 140 years. Read the answer, then do it again with the coins, without looking.

**Connections:** In **Programming Week 7**, you're learning functions. In **Programming Week 15**, you'll write a function that **calls itself** (recursion), and this exact puzzle is the classic example. A Python solution is just 5 lines!

🔎 **Go deeper (optional):** search for *Tower of Hanoi legend 64 discs*.

## Notes (hard words explained)

- **[N1] Hanoi** (say *ha-NOY*): the capital city of Vietnam. A French mathematician, Édouard Lucas, invented this puzzle in 1883 and gave it that name.

---

## Answer (only after you try!)

<details>
<summary>Click to see</summary>

**2 stones: 3 moves.** small A→B, big A→C, small B→C.

**3 stones: 7 moves.**

1. small A → C
2. middle A → B
3. small C → B
4. **big A → C**
5. small B → A
6. middle B → C
7. small A → C

Look: moves 1 to 3 move the top 2 stones out of the way (to B). Move 4 moves the big one. Moves 5 to 7 move the 2 stones back on top.

**4 stones: 15 moves.** (7 to move the top 3 to B, 1 for the biggest, 7 to move the 3 back on top.)

**Pattern:** 1, 3, 7, 15... each is double the last plus 1. For *n* stones: **2^n − 1** moves.

**The legend:** Lucas said priests in a temple are moving a tower of **64** golden discs, and when they finish, the world will end. 2^64 − 1 moves, one per second, takes about **585 billion years**. Remember the rice on the chessboard? Same number!
</details>
