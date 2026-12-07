# Thinking Room, Week 12, Day 2: When Is It a Heap?

**Kind of day:** 🔗 Logic
**Time:** 10 minutes
**You need:** your thinking notebook, a pen, and some small stones, beans or rice grains

**Yesterday:** I am because we are. **Today:** a paradox hiding in Baba's bag of stones. **Tomorrow:** the bridges of the river.

---

## Story: The heap that wasn't (Thinking Room, Chapter 57)

Baba emptied his bag of stones onto the floor. "There," he said. "A heap of stones."

Shahzeb took one stone away. "Is it still a heap?"

"Of course."

He took another one. "Still a heap?"

"Yes."

He kept going. Every time, Baba said yes. One stone can't make the difference between a heap and not a heap.

Twenty stones left. Ten. Five. Three.

"Baba, is **this** a heap?"

Baba looked at the three stones. "...No. That's just three stones."

"So which stone made it stop being a heap?" Shahzeb asked. "You said one stone never makes a difference!"

Baba laughed and laughed. "Zarak, your brother is a philosopher. I'm going to bed."

---

## The idea

Sheryaz, this is the **Sorites paradox**[N1], more than 2,000 years old. It goes like this:

- **Premise 1:** A million grains of sand is a heap.
- **Premise 2:** If you take **one** grain away from a heap, it's still a heap.
- **Conclusion:** So... one grain of sand is a heap. (Keep applying premise 2, one grain at a time.)

Both premises seem **true**. The logic seems **valid**. But the conclusion is clearly **false**. Something's wrong, but what?

The problem is that "heap" is a **vague**[N2] word: it has no sharp line. And there are **lots** of vague words:

- **Tall:** is 5 feet 10 tall? 5 feet 9? Where is the line?
- **Old:** when exactly does a person become old?
- **Bald:** if you lose one hair, you're not suddenly bald...
- **Rich, poor, adult, cold, many, few...**

Real life is full of vague words. But **computers can't handle vague**. A computer needs a sharp line: `if age >= 18: adult`. So people **choose** a line (18), even though turning 18 doesn't magically change a person overnight.

That's why laws and programs have exact numbers: voting age, speed limits, passing marks (50%!). The line is a **choice**, not a fact of nature. Someone who scores 49% isn't really very different from someone who scores 50%. But the line has to be **somewhere**.

> 💭 **Pause and think:** If the passing mark is 50%, and you get 49%, is that fair? Is there any way to make a line that is completely fair?

## Try it (3 minutes)

1. Make a heap with your beans or stones. Take them away one by one. Write the number at which **you** feel it stops being a heap. Ask someone else to do the same. Do you agree?
2. Write **three** vague words from your daily life, and the "sharp line" a computer would need for each.

## Take this question with you

> **Many important things in life (being a good person, being an adult, being "smart") are vague like a heap. Do we need sharp lines for them? What do we lose when we draw one?**

## Checklist

- [ ] I can explain the Sorites paradox.
- [ ] I know what a vague word is.
- [ ] I did the heap experiment.
- [ ] I copied today's question.

**Skill tip:** When writing a program, every vague word in the instructions ("big files", "old users", "a lot of sales") needs an **exact** number. Always ask: "Exactly how big?"
**Study tip:** Your progress isn't a heap either. No single day of study makes you "educated". But you keep adding stones.

**Connections:** **Programming Week 12**: dictionaries and 2D lists, where everything needs exact keys and values. **Statistics Week 12**: the normal distribution, where there's no sharp line between "average" and "unusual", but we draw one (like 2 standard deviations). **Week 8, Day 1** (are you your marks?): the passing line is a choice.

🔎 **Go deeper (optional):** search for *Sorites paradox*.

## Notes (hard words explained)

- **[N1] Sorites** (say *so-RYE-teez*): from the Greek word *soros*, meaning "heap".
- **[N2] Vague** (say *VAYG*): not clear or exact; with no sharp edge.
