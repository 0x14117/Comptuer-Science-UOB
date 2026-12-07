# Thinking Room, Week 16, Day 3: The Last Puzzle Trail

**Kind of day:** 🧩 Puzzle (three of them!)
**Time:** 10 to 15 minutes
**You need:** your thinking notebook and a **pencil**

**Yesterday:** your own argument. **Today:** three puzzles: one fast trap, one sideways, and one that has made professors argue. **Tomorrow:** changing your mind.

---

## Story: Baba's riddle night (Thinking Room, Chapter 78)

After the last exam, the whole family sat around the fire for a riddle night. Everyone had to bring one. Shahzeb brought a trap. Laila brought a sideways one. And Zarak brought one that he said "broke the brains of professors".

Baba listened to all three. He solved two. On the third, he argued with Zarak for half an hour.

"I don't believe it," Baba said finally.

"Let's test it," said Zarak. "Thirty times. With real baskets."

They did. And Baba, the man who had answered everything with questions for sixteen weeks, said: "I was wrong."

---

## Puzzle 1: Shahzeb's trap (System 1 warning!)

> A shepherd has **17** sheep. **All but 9** run away. How many sheep does he have left?

(Week 13, Day 2: slow down!)

## Puzzle 2: Laila's burning ropes (think sideways)

> You have **two ropes**. Each one takes exactly **1 hour** to burn from one end to the other. But they burn **unevenly**: half the rope might burn in 10 minutes and the other half in 50. You have matches, but no clock.
>
> How can you measure exactly **45 minutes**?

**Hint:** What happens if you light a rope at **both ends** at once?

## Puzzle 3: Zarak's three baskets (the brain-breaker)

> There are **three** covered baskets. Under **one** is a new phone. Under the other two, onions.
>
> You choose a basket (say, Basket 1). You don't open it yet.
>
> Then the host, **who knows where the phone is**, opens one of the **other** baskets and shows you **onions**. (He always does this: he always opens a basket with onions, never the phone.)
>
> Now he asks: "Do you want to **keep** Basket 1, or **switch** to the other closed basket?"
>
> **Should you switch? Or does it not matter?**

> 💭 **Pause and think:** Most people say "it doesn't matter, it's 50-50 now". Even many mathematicians said that at first. Are they right?

## Try it

1. Solve puzzles 1 and 2.
2. For puzzle 3, write your answer **and** your reason.
3. **Test it:** use three cups and a coin (or ask someone to play host). Play **20 times**: 10 times always keep, 10 times always switch. Count how often you win each way.

## Take this question with you

> **Baba said "I was wrong" after testing. When the evidence goes against your strong feeling, which do you follow?**

## Checklist

- [ ] I solved the sheep trap (slowly!).
- [ ] I tried the burning ropes.
- [ ] I answered the three baskets with a reason.
- [ ] I tested the baskets at least 20 times.

**Skill tip:** When you can't decide between two answers by thinking, **test** it. Run an experiment (or write a small program to run it 10,000 times!).
**Study tip:** You could write the baskets game in Python: use `random.randint(1, 3)` for the phone, and count wins for "keep" and "switch" over 10,000 games. You know enough to do it now!

**Connections:** **Statistics**: conditional probability (Week 7) and Bayes (Week 9): the host's choice gives you **information**. **Week 13, Day 3**: the three caps, where what someone does tells you something. **Programming**: simulation, the method that settles arguments.

🔎 **Go deeper (optional):** search for *Monty Hall problem*.

---

## Answers (only after you try!)

<details>
<summary>Puzzle 1</summary>

**9.** "All but 9 run away" means 9 stayed. (System 1 wants to subtract: 17 − 9 = 8.)
</details>

<details>
<summary>Puzzle 2</summary>

Light **rope A at both ends** and **rope B at one end**, at the same time. Rope A burns out in **30 minutes** (two flames meeting, however uneven). At that moment, rope B has 30 minutes of burning left. Now light **the other end of rope B**. It burns out in **15 more minutes**. Total: 30 + 15 = **45 minutes**.
</details>

<details>
<summary>Puzzle 3</summary>

**Switch!** Switching wins **2 times out of 3**. Keeping wins only **1 time out of 3**.

Why? When you first chose, you had a 1 in 3 chance of the phone. So there's a **2 in 3** chance the phone is in **one of the other two** baskets. The host (who knows) then removes an onion basket from those two. He's not choosing randomly; he's **giving you information**. The whole 2 in 3 chance now sits on the one remaining basket.

Still don't believe it? Imagine **100** baskets. You pick one. The host, who knows, opens **98** onion baskets, leaving your basket and one other. Would you switch now? 

This is the famous **Monty Hall problem**. When a writer explained the answer in a magazine in 1990, about 10,000 readers wrote in to say she was wrong, including hundreds of people with maths doctorates. She was right. The test (or a computer simulation) settles it.
</details>
