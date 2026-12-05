# ICT Week 4, Day 1: Bits and Bytes: The Language of On and Off

**Type:** Lecture 1
**Time:** about 1 hour 30 minutes
**You need:** your notebook, a pen, 3 coins (or 3 small stones from Baba's bag!), a computer for typing

---

## Welcome to Week 4

Assalam o Alaikum, my friend. This week is one of the most beautiful weeks of the whole ICT course. You will discover a secret that most people never learn: **everything** inside a computer, every photo, every song, every WhatsApp message, every video of a cricket match, is made of only **two things: 0 and 1**. By Friday, you will understand how. Get your coins ready.

## Yesterday, today, tomorrow

- **Last week:** software, files and folders.
- **Week 2:** the CPU is made of billions of tiny switches, each **on** or **off**.
- **Today:** we give those switches a name: **bits**. We learn how a few bits can hold many different messages, and what a **byte** is.
- **Tomorrow:** how bits become **letters, pictures and sounds**, and what KB, MB and GB really mean.

## Our story: Two lamps across the valley (Chapter 16)

Baba's question kept Zarak awake: *how can on and off make a picture? How can it make a sound?*

Zarak's best friend, Hamza, lived on the other side of the valley. At night, the two boys could see each other's windows. One evening Zarak had an idea. He put **one lamp** in his window.

- Lamp **on** = "Yes, I can play cricket tomorrow."
- Lamp **off** = "No, I can't."

It worked! But it could only say two things. So the next night he used **two lamps**:

| Left lamp | Right lamp | Message |
|---|---|---|
| off | off | "Can't play" |
| off | on | "Play in the morning" |
| on | off | "Play in the afternoon" |
| on | on | "Come to my house" |

**Four** messages from two lamps! Hamza flashed his torch three times: he understood.

Zarak ran to Baba. "Baba! With one lamp I can say 2 things. With two lamps, 4 things. With more lamps... I could say anything!"

> **Big question for you:** With only on and off, Zarak and Hamza could share real meaning across a whole valley in the dark. Language itself is just sounds and marks that people agree to give meaning. So where does **meaning** really live: in the lamps, in the sounds, or in the minds that agree on them?

---

## Today's goals

1. Explain what a **bit** is.
2. Count how many different patterns you can make with 1, 2, 3, ... 8 bits.
3. Explain what a **byte** is and why it is 8 bits.
4. Use the rule **2ⁿ** (2 to the power n).

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. This week's goal: **don't stop after a mistake**. Keep the rhythm going, like walking.

---

## Part 1: What is a bit?

A **bit** **[N1]** is the smallest piece of information in a computer. A bit can only be **one of two things**:

| | |
|---|---|
| **0** | off, no, false, no electricity |
| **1** | on, yes, true, electricity |

The word "bit" comes from **bi**nary dig**it** **[N2]**. "Binary" means "made of two".

Remember Uncle's light switch from Week 2? Each tiny transistor in the CPU is a switch. Each switch holds **one bit**.

Why only two? Because it is very **easy and reliable** for electronics to tell "electricity" from "no electricity". If computers tried to use 10 different levels of electricity (for 0 to 9), small changes in power would cause mistakes. Two is safe and simple.

> 💭 **Pause and think:** Baba's bag had the same idea. A stone is either **in** the bag, or **not**. There is no "half a stone". Why do you think the simplest possible choice (yes or no) turns out to be the strongest foundation for something as complex as a computer?

---

## Part 2: How many patterns can bits make?

Take out your **3 coins**. Heads = 1, Tails = 0.

### With 1 coin (1 bit)

```
0
1
```
**2** patterns.

### With 2 coins (2 bits)

```
00
01
10
11
```
**4** patterns. (Just like Zarak's two lamps!)

### With 3 coins (3 bits)

Do it yourself with your coins before reading on. Lay them out and write every pattern.

```
000
001
010
011
100
101
110
111
```
**8** patterns.

### Do you see the rule?

Every time you add **one more bit**, the number of patterns **doubles**.

| Bits | Patterns | As a power of 2 |
|---|---|---|
| 1 | 2 | 2¹ |
| 2 | 4 | 2² |
| 3 | 8 | 2³ |
| 4 | 16 | 2⁴ |
| 5 | 32 | 2⁵ |
| 6 | 64 | 2⁶ |
| 7 | 128 | 2⁷ |
| 8 | **256** | 2⁸ |

**The rule:** with **n** bits, you can make **2ⁿ** different patterns.

**2ⁿ** is read "2 to the power n" **[N3]**. It means: multiply 2 by itself n times. Example: 2⁴ = 2 × 2 × 2 × 2 = 16.

### Worked example 1

**Question:** Zarak wants to send Hamza one of **30** different messages. What is the smallest number of lamps he needs?

**Working:**
- 4 lamps → 2⁴ = 16 patterns. Not enough (16 < 30).
- 5 lamps → 2⁵ = 32 patterns. Enough (32 ≥ 30). ✓

**Answer:** **5 lamps.**

### Worked example 2

**Question:** There are 26 letters in the English alphabet (A to Z). How many bits do we need to give each letter its own pattern?

**Working:**
- 4 bits = 16. Not enough.
- 5 bits = 32. Enough for 26. ✓

**Answer:** **5 bits.** (But computers also need small letters, numbers, spaces, commas... so in practice they use more. More tomorrow.)

> 💭 **Pause and think:** Doubling is powerful. If you fold a piece of paper in half 42 times (impossible in real life, but imagine it), it would be thick enough to reach the moon. Small things that double become huge very quickly. Is this true for habits too? If you get just a little better every day, where will you be in four years?

---

## Part 3: The byte

Working with single bits is like counting rice grain by grain. So computers group bits together.

**1 byte** **[N4]** = **8 bits**.

```
 1   0   1   1   0   0   1   0     ← one byte (8 bits)
```

Why 8? Because 8 bits give **256** patterns, which is enough for all English letters (big and small), digits 0 to 9, punctuation marks, and more. One byte can hold **one character** **[N5]** of text, like the letter `A`.

A group of **4 bits** has a funny name: a **nibble** **[N6]** (half a byte, like a small bite!).

| Name | Size |
|---|---|
| Bit | 1 binary digit (0 or 1) |
| Nibble | 4 bits |
| Byte | 8 bits |

### Worked example 3

**Question:** How many bits are in 5 bytes?
**Working:** 5 × 8 = 40
**Answer:** **40 bits.**

### Worked example 4

**Question:** The word `BUNER` is stored with one byte per letter. How many bytes? How many bits?
**Working:** 5 letters → 5 bytes. 5 × 8 = 40 bits.
**Answer:** **5 bytes = 40 bits.**

---

## Summary (read twice)

- A **bit** is a 0 or a 1: off or on. It is the smallest unit of information.
- Computers use two states because electronics can tell "on" and "off" apart very reliably.
- With **n** bits you can make **2ⁿ** patterns. Each extra bit **doubles** the patterns.
- **1 byte = 8 bits** = 256 patterns = enough for one character of text.
- **Nibble** = 4 bits.

---

## Checklist: tick when done

- [ ] 15 minutes typing, without stopping after mistakes.
- [ ] I wrote all 8 patterns of 3 coins by myself.
- [ ] I copied the "bits and patterns" table into my notebook.
- [ ] I can explain 2ⁿ and calculate 2⁵ and 2⁸.
- [ ] I can say how many bits are in a byte, and why 8.
- [ ] I worked through all 4 worked examples myself.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Learn the powers of 2 by heart:** 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. Say them aloud like a poem, 5 times a day this week. Computer scientists use these numbers every day, and you will need them next week for number systems.

## Study tip

**Use objects.** Today you used coins to *see* bits. Abstract ideas become easy when you hold them in your hands. Whenever an idea feels too invisible, find something physical to represent it.

---

## Revision questions

1. What is a bit? What two values can it have?
2. Why do computers use binary (two states) instead of ten?
3. How many patterns can 6 bits make? Show your working.
4. How many bits are in a byte? How many in 12 bytes?
5. You need to give a different code to each of the **100** students in your class. What is the smallest number of bits you need? Show your working.

## Homework

1. Make a "secret code" with Hamza (or a family member): using **3 fingers** (up = 1, down = 0), give a meaning to each of the 8 patterns (example: `000` = "hello", `001` = "come here"...). Write the codebook in your notebook. Test it on someone!
2. Write the powers of 2 from 2⁰ to 2¹⁰. (Hint: 2⁰ = 1.)

---

## Connections: how today links to everything else

- **Week 2:** transistors are switches; today we learned each switch holds **one bit**.
- **Tomorrow:** bytes become letters, colours and sounds.
- **Week 5:** binary **numbers**: counting in base 2.
- **Discrete Structures (Semester 2):** counting patterns (like 2ⁿ) is a whole topic called "combinatorics".
- **Digital Logic Design (Semester 2):** you will build circuits that work directly with bits.

## End of Chapter 16

That night Zarak and Hamza used five lamps. They made 32 messages. They even made a pattern for "Bibi made kheer, come fast!"

Lying in bed, Zarak whispered to himself, "Five lamps make 32 messages. Eight lamps make 256. Enough for every letter..." Then he sat up. "But a photo isn't letters. How do lamps make a **picture**?"

Tomorrow, he finds out.

---

## A word for you before you sleep

Today you learned the alphabet of the digital world. It has only two letters, 0 and 1, and yet everything is written in it. If something so simple can build something so great, then never think your small daily efforts are too small to matter. They add up, and they double.

---

## Notes (hard words explained)

- **[N1] Bit:** the smallest unit of data in a computer. It is either 0 or 1.
- **[N2] Binary digit:** a digit in the binary (base 2) number system, which only uses 0 and 1. "Bit" is short for "binary digit".
- **[N3] Power (2ⁿ):** a short way to write "multiply 2 by itself n times". 2³ = 2 × 2 × 2 = 8. The small raised number is called the **exponent**.
- **[N4] Byte:** a group of 8 bits. It can hold one character of text.
- **[N5] Character:** one letter, digit, space or symbol, like `A`, `z`, `7`, `?` or a space.
- **[N6] Nibble:** a group of 4 bits (half a byte).
