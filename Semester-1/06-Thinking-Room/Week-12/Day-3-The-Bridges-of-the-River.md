# Thinking Room, Week 12, Day 3: The Bridges of the River

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook and a **pencil**

**Yesterday:** the heap. **Today:** the puzzle that started a whole branch of mathematics, and the internet's maths. **Tomorrow:** is "normal" normal?

---

## Story: The Sunday walk (Thinking Room, Chapter 58)

Zarak's classmate Hassan told him about a city he'd read about, called **Königsberg**[N1], about 300 years ago.

"A river ran through the city, around two islands. There were **seven bridges**. On Sundays, people walked around the city and tried to cross **every bridge exactly once**. No bridge twice. No bridge missed."

"Easy," said Zarak.

"Nobody could do it," said Hassan. "Not one person. For years."

Zarak drew it in his notebook. And tried. And tried.

---

## The puzzle

Sheryaz, here's the city. There are **four pieces of land**:

- **N** = the north bank of the river
- **S** = the south bank
- **I** = the big island in the middle
- **E** = the land to the east

And **seven bridges**:

- **2** bridges between N and I
- **2** bridges between S and I
- **1** bridge between N and E
- **1** bridge between S and E
- **1** bridge between I and E

**Goal:** walk a path that crosses **every bridge exactly once**. (You can start and end anywhere.)

Draw it: four dots (N, S, I, E) and seven lines between them. Then try to trace all the lines without lifting your pencil and without going over any line twice.

> 💭 **Pause and think:** Look at each dot. Count how many lines touch it. If you walk **through** a piece of land (in and then out), how many bridges do you use there each time?

## Try it (5 minutes)

1. Try the Königsberg walk for 3 minutes.
2. **Warm-up that works:** draw a simple house: a square with a triangle roof on top, and an **X** inside the square. Can you draw it in one line, without lifting your pencil or repeating a line? (Hint: where you **start** matters!)
3. For both drawings, count the lines touching each dot. Write the numbers on the dots. Notice which numbers are **odd**.

## Take this question with you

> **Euler solved the puzzle without walking a single bridge, just by counting. When can thinking replace trying? When must you still try?**

## Checklist

- [ ] I drew the four dots and seven bridges.
- [ ] I tried the walk.
- [ ] I drew the house in one line.
- [ ] I counted the lines at each dot and read the answer.

**Skill tip:** Turning a messy real-world problem into **dots and lines** (a "graph") is one of the most useful tricks in computer science. Maps, friendships, websites and computer networks are all dots and lines.
**Study tip:** Remember Week 6's handshakes? Those were dots and lines too.

**Connections:** **ICT Week 12**: a computer network is a graph: computers are dots, cables are lines. Google Maps uses graphs to find the shortest route. **Programming Week 12**: you can store a graph as a dictionary: `{"N": ["I", "I", "E"], ...}`. In Year 2, you'll study **graph theory** properly.

🔎 **Go deeper (optional):** search for *Seven Bridges of Königsberg Euler*.

## Notes (hard words explained)

- **[N1] Königsberg** (say *KER-nigs-berg*): a city that was in Prussia (now it's called Kaliningrad, in Russia).
- **Euler** (say *OY-ler*): Leonhard Euler, a Swiss mathematician (1707 to 1783), one of the greatest ever.

---

## Answer (only after you try!)

<details>
<summary>Click to see</summary>

**Königsberg is impossible.** In 1736, Euler proved it.

His idea: every time you walk **through** a piece of land, you use **two** bridges (one in, one out). So every piece of land in the **middle** of your walk needs an **even** number of bridges. Only the **start** and **end** can have an odd number.

So a walk is possible only if **0 or 2** pieces of land have an odd number of bridges.

Count Königsberg: **I** has 5, **N** has 3, **S** has 3, **E** has 3. **Four** odd numbers! Impossible.

**The house with the X:** the two **bottom corners** each have 3 lines (odd); all other dots are even. So it **is** possible, but you **must start at a bottom corner** (and you'll end at the other one). If you started at the top, you got stuck. That's why!
</details>
