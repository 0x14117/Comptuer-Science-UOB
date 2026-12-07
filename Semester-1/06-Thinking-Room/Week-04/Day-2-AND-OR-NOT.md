# Thinking Room, Week 4, Day 2: AND, OR, NOT

**Kind of day:** 🔗 Logic
**Time:** 10 minutes
**You need:** your thinking notebook and a pen

**Yesterday:** is the world made of numbers? **Today:** the three little words that every computer in the world is built from. **Tomorrow:** the puzzle of the heavy stone.

---

## Story: Baba's rule for the high pasture (Thinking Room, Chapter 17)

In spring, Baba takes the flock up to the high pasture. Zarak asked: "How do you decide which day, Baba?"

"Simple," said Baba. "I go up if the snow has melted **and** the grass has come. Not before."

"And if it's raining?"

"I don't go if it's raining **or** if a sheep is sick."

Zarak wrote it down in his notebook, the way they wrote rules in Programming:

**GO = (snow melted AND grass came) AND NOT (raining OR sheep sick)**

He showed Baba. Baba squinted at it. "You have made my whole life into one line," he said. "Is that clever, or sad?"

---

## The idea

Sheryaz, in 1854 an English teacher called **George Boole**[N1] found that all of logic can be built from three little words. Today, every computer chip in the world is built from billions of tiny switches doing exactly these three things.

**AND:** true only if **both** parts are true.
**OR:** true if **at least one** part is true.
**NOT:** flips true to false, and false to true.

A **truth table** shows every possible case:

| Snow melted | Grass came | Snow melted **AND** grass came |
|---|---|---|
| ✅ | ✅ | ✅ |
| ✅ | ❌ | ❌ |
| ❌ | ✅ | ❌ |
| ❌ | ❌ | ❌ |

| Raining | Sheep sick | Raining **OR** sheep sick |
|---|---|---|
| ✅ | ✅ | ✅ |
| ✅ | ❌ | ✅ |
| ❌ | ✅ | ✅ |
| ❌ | ❌ | ❌ |

Now a beautiful trick, called **De Morgan's law**[N2]:

> "NOT (raining OR sheep sick)" is the same as "(NOT raining) AND (NOT sheep sick)".

In plain words: "It's not true that it's raining or a sheep is sick" means "it's not raining, **and** no sheep is sick." Read it twice. It makes sense!

One more trap: in daily English, "or" sometimes means "one or the other, **not both**" ("Tea or coffee?"). In logic, OR means "one or the other **or both**". Computers always use the logic meaning.

> 💭 **Pause and think:** Baba said "Is that clever, or sad?" when his life became one line of logic. What do you think? Can every decision be written as AND, OR, NOT? What would be left out?

## Try it (3 minutes)

1. Fill in a truth table for **NOT raining** (two rows).
2. Write your own rule for something in your day using AND, OR and NOT. For example: *I study at night if (power is on OR I have a torch) AND NOT (I'm too tired).*
3. Using De Morgan's law, rewrite: "NOT (hungry OR tired)".

(Answer to 3 at the bottom.)

## Take this question with you

> **A computer can do everything with AND, OR and NOT. Is your brain, in the end, also just billions of tiny ANDs, ORs and NOTs? If yes, where do feelings come from?**

## Checklist

- [ ] I know what AND, OR and NOT do.
- [ ] I can read a truth table.
- [ ] I wrote my own rule with AND, OR and NOT.
- [ ] I copied today's question.

**Skill tip:** When a rule is confusing ("you can't enter unless you don't have no ticket..."), write it with AND, OR and NOT. Logic makes messy sentences clear.
**Study tip:** Make a tiny flash card with the three truth tables. Look at it for 10 seconds each morning this week.

**Connections:** In **Programming Week 4**, Python has `and`, `or` and `not`, exactly these. You'll write `if snow_melted and grass_came and not (raining or sheep_sick):`. In **ICT**, every chip in your computer is made of "logic gates" that do AND, OR and NOT with electricity.

🔎 **Go deeper (optional):** search for *logic gates explained*.

## Notes (hard words explained)

- **[N1] George Boole** (1815 to 1864): an English mathematician who taught himself. "Boolean" logic (True/False) is named after him. In Python, `True` and `False` are called **Booleans**.
- **[N2] De Morgan's law:** a rule named after Augustus De Morgan, a friend of Boole. NOT (A OR B) = (NOT A) AND (NOT B).

## Answer

<details>
<summary>Click to see</summary>

NOT (hungry OR tired) = **(NOT hungry) AND (NOT tired)**. In English: "I'm not hungry, and I'm not tired."
</details>
