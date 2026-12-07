# Thinking Room, Week 4, Day 3: The Heavy Stone

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook and a **pencil** (and 9 small stones or coins, if you have them)

**Yesterday:** AND, OR, NOT. **Today:** find one heavy stone with only two weighings. **Tomorrow:** why one story is not proof.

---

## Story: The trader's scale (Thinking Room, Chapter 18)

A trader came to Daggar with a balance scale: two pans on a stick. Put things in both pans, and the heavier side goes down.

He was a joker. He put **9 stones** on the ground. They all looked exactly the same.

"One of these stones has a little piece of iron hidden inside," he said. "It is a **little** heavier than the others. Find it, and I'll give you a bag of almonds. But you can only use my scale **two times**."

Shahzeb grabbed two stones and put one in each pan. They balanced. "Oh no," he said. "One weighing gone, and I learned almost nothing!"

Zarak sat down and thought.

---

## The puzzle

Sheryaz, here are the rules:

- **9** stones look the same. **One** is a little heavier. The other 8 weigh exactly the same.
- A balance scale tells you: left heavier, right heavier, or equal.
- You may use the scale only **two** times.

**Goal:** find the heavy stone, for sure.

> 💭 **Pause and think:** Shahzeb weighed 1 against 1. If they balance, he still has 7 stones left and only one weighing. That's not enough. What if you put **more** stones on each pan? And notice: a scale doesn't have 2 answers. It has **3** (left, right, equal). How can you use all three?

## Try it (5 minutes)

If you have 9 coins or stones, use them. Pretend one is heavy. Otherwise, draw circles numbered 1 to 9.

**Hint (only if stuck):** Split the 9 stones into **three groups**.

**Harder (only if you solved it):** what is the **largest** number of stones where you can still find the heavy one in **two** weighings? In **three** weighings?

## Take this question with you

> **Shahzeb's first weighing gave him almost no information. Zarak's gave him a lot. What makes a question (or a test) give you more information?**

## Checklist

- [ ] I tried for at least 5 minutes before looking.
- [ ] I found a way (or understood the answer).
- [ ] I thought about the "harder" question.
- [ ] I copied today's question.

**Skill tip:** The best test is one where **every possible result** tells you something new. This idea is the heart of good searching in computer science.
**Study tip:** If you get stuck, try a smaller version first: find the heavy stone among **3** stones with **one** weighing. Small versions open big puzzles.

**Connections:** In **Programming Week 11**, you'll learn **binary search**: cut the list in half each time. Today you cut in **thirds**. In **ICT Week 4**, you learned that each bit has 2 values; here, each weighing has 3 values, and 3 × 3 = 9.

🔎 **Go deeper (optional):** search for *12 coins balance puzzle*. It's the famous hard version: one coin is fake, but you don't know if it's heavier **or** lighter.

## Notes (hard words explained)

- No hard words today. Just heavy stones.

---

## Answer (only after you try!)

<details>
<summary>Click to see</summary>

**Weighing 1:** split into three groups of 3: A (1, 2, 3), B (4, 5, 6), C (7, 8, 9). Put A on the left, B on the right.

- Left goes down → the heavy stone is in A.
- Right goes down → it's in B.
- They balance → it's in C (the group you didn't weigh!).

**Weighing 2:** take the 3 stones of that group. Put one on each pan, keep one off.

- One side goes down → that's the heavy stone.
- They balance → the one you kept off is heavy.

**Harder:** with 2 weighings, the most is **9** (3 × 3). With 3 weighings, **27** (3 × 3 × 3). Each weighing has 3 results, so each one multiplies by 3.
</details>
