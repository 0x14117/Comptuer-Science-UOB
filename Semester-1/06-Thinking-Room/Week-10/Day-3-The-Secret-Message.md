# Thinking Room, Week 10, Day 3: The Secret Message

**Kind of day:** 🧩 Puzzle
**Time:** 10 minutes
**You need:** your thinking notebook and a **pencil**

**Yesterday:** ambiguity. **Today:** a 2,000-year-old secret code, and how to break it. **Tomorrow:** same fact, different feeling.

---

## Story: Shahzeb's code (Thinking Room, Chapter 48)

Shahzeb left a strange note under Zarak's pillow:

**EDED LV ZLVH**

The next morning, another one:

**PHHW DW WKH ZHOO**

"What is this?" Zarak asked.

Shahzeb looked very important. "It's a **secret code**. Our teacher told us about a Roman king called Julius Caesar who sent secret messages to his army. If the enemy caught the messenger, they couldn't read it."

"So what's the key?"

"I'm not telling," said Shahzeb. "You're the university man. Break it."

---

## The puzzle

Sheryaz, Julius Caesar used a simple code: he **shifted** every letter forward in the alphabet by the same number. With a shift of 1: A → B, B → C, ... Z → A. This is now called the **Caesar cipher**[N1].

> 💭 **Pause and think:** Shahzeb's first message has a three-letter word... no wait, a four-letter word with a pattern: **EDED**. The first and third letters are the same, and the second and fourth are the same. What short family word looks like that?

## Try it (5 minutes)

Write the alphabet across the top of a page:

`A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`

1. Break Shahzeb's two messages: **EDED LV ZLVH** and **PHHW DW WKH ZHOO**. What's the shift?
2. **Harder** (different shift!): **AOL ZOLLW HYL ZHML**. Hint: the first word is a very common 3-letter English word.
3. Write your own secret message with a shift of your choice, and give it to someone at home.

## Take this question with you

> **Shahzeb's code was broken in minutes, by guessing one word. What makes a secret really safe? Can anything stay secret forever?**

## Checklist

- [ ] I broke Shahzeb's two messages.
- [ ] I tried the harder message.
- [ ] I wrote my own coded message.
- [ ] I copied today's question.

**Skill tip:** Code breakers look for **patterns**: repeated letters, short common words (THE, AND, IS), and the most common letter (in English, it's E). Patterns are the enemy of secrets.
**Study tip:** Try writing the Caesar cipher in Python! You know enough: loop through each letter of a string (Programming Week 10), use `ord()` and `chr()` to change letters into numbers (ICT Week 4, ASCII!) and back.

**Connections:** **Programming Week 10**: strings and characters. **ICT Week 4**: letters are numbers (ASCII). **ICT Week 14**: modern **encryption** keeps your WhatsApp and bank safe, using maths so hard that even the fastest computers can't break it by guessing.

🔎 **Go deeper (optional):** search for *Enigma machine Alan Turing* (remember Turing from Week 1?).

## Notes (hard words explained)

- **[N1] Cipher** (say *SIGH-fer*): a secret code, a way of changing a message so only some people can read it.
- **Encryption:** changing information into a secret code so that only the right person (with the key) can read it.

---

## Answers (only after you try!)

<details>
<summary>Click to see</summary>

1. The shift is **3** (A → D). To decode, go **back** 3. **EDED LV ZLVH** = **BABA IS WISE**. **PHHW DW WKH ZHOO** = **MEET AT THE WELL**.
2. The shift is **7**. **AOL** = **THE** (A − 7 = T, O − 7 = H, L − 7 = E). The message is **THE SHEEP ARE SAFE**.

There are only 25 possible shifts, so you could also just try them all. A computer does that in less than a second. That's why the Caesar cipher is **not** safe today.
</details>
