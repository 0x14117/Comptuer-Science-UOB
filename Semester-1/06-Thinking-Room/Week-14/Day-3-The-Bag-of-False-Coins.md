# Thinking Room, Week 14, Day 3: The Bag of False Coins

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook and a **pencil**

**Yesterday:** can it be proved wrong? **Today:** find the cheater with **one** weighing. **Tomorrow:** the tricks of a scammer.

---

## Story: The goldsmith's trouble (Thinking Room, Chapter 68)

A goldsmith in Swat had **10 bags** of coins from 10 different traders. Each bag had many coins.

A real coin weighs exactly **10 grams**. But he'd heard that **one** trader was a cheat: **every** coin in his bag was fake, and weighed only **9 grams**. The other 9 bags were completely honest.

The goldsmith had a modern **digital scale** that shows the exact weight in grams. But it was borrowed, and his friend wanted it back in five minutes. **One** weighing. Only one.

He told the story at Uncle's shop. Uncle shrugged. "Impossible. With one weighing you can weigh one bag. That's it."

Zarak, who was there, borrowed a pen. "Wait. Who says you have to weigh a whole bag?"

---

## The puzzle

Sheryaz:

- **10 bags**, numbered 1 to 10. Each has plenty of coins.
- Real coins: **10 g**. Fake coins: **9 g**. **One** whole bag is fake.
- A digital scale shows exact grams.
- You may use the scale **once**.

**How do you find the fake bag?**

> 💭 **Pause and think:** If you put **one** coin from **each** bag on the scale, the total would be 99 g instead of 100 g. You'd know a fake was there, but not **which** bag. How can you make each bag "**sign its name**" on the scale?

## Try it (5 minutes)

**Hint 1:** Take a **different number** of coins from each bag.
**Hint 2:** What if you took 1 coin from bag 1, 2 coins from bag 2, 3 from bag 3...? How much would they weigh if all were real? How much would be "missing" if bag 7 were fake?

**Harder:** what if fake coins could be **9 g or 11 g** (you don't know which)? Does the method still work?

## Take this question with you

> **The trick was to give each bag a different "fingerprint". Where else in life does giving each thing a unique label make problems easy to solve?**

## Checklist

- [ ] I tried for 5 minutes before looking.
- [ ] I understood how one weighing can find the bag.
- [ ] I tried the harder version.
- [ ] I copied today's question.

**Skill tip:** When you need to find **which one** of many things is causing a problem, give each one a **different signal**. Programmers use this with error codes: each kind of error has its own number.
**Study tip:** Notice how this puzzle used **multiplication** to turn one measurement into a lot of information. Remember the heavy stone (Week 4): good tests get the **most information** from each try.

**Connections:** **Programming Week 14**: errors and testing. Python gives each kind of error its own **name** (`TypeError`, `ValueError`...), so you know which "bag" the problem is in. **Calculus Week 14** and **Statistics Week 14**: one measurement, carefully designed, can answer a big question.

🔎 **Go deeper (optional):** search for *counterfeit coin puzzle one weighing*.

## Notes (hard words explained)

- **Counterfeit** (say *KOWN-ter-fit*): fake money made to look real.

---

## Answer (only after you try!)

<details>
<summary>Click to see</summary>

Take **1** coin from bag 1, **2** coins from bag 2, **3** from bag 3, and so on, up to **10** coins from bag 10. That's 1 + 2 + ... + 10 = **55 coins**.

If all were real, they'd weigh 55 × 10 = **550 g**.

Weigh them once. Each fake coin is 1 g light. If bag 7 is fake, you have **7** fake coins, so the scale shows **543 g**: 7 grams missing. **The number of missing grams is the number of the fake bag.**

**Harder (9 g or 11 g):** it still works! If the scale shows 543, bag 7 is fake and **light**. If it shows 557, bag 7 is fake and **heavy**. The **difference** from 550 tells you the bag, and **plus or minus** tells you heavy or light.

(Did you notice 1 + 2 + ... + 10 = 55 is a triangular number? Week 6's handshakes!)
</details>
