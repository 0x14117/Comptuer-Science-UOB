# ICT Week 5, Day 1: Place Value: Reading Binary Numbers

**Type:** Lecture 1
**Time:** about 1 hour 30 minutes
**You need:** notebook, pen, some coins or paper slips, a computer for typing

---

## Welcome to Week 5

Assalam o Alaikum, my friend. Last week, Calculator turned `01011010` into 90 for you, like magic. This week you will learn the magic yourself, so you don't need Calculator at all. Today's lesson is built on something you already know since primary school: how our normal numbers work. Once you see it clearly, binary becomes easy. I promise.

## Yesterday, today, tomorrow

- **Last week:** everything in a computer is bits (0 and 1). Letters have ASCII numbers, like A = 65 = `01000001`.
- **Today:** the **rule** behind it: **place value**. How to turn **binary into decimal** by hand.
- **Tomorrow:** the other way (**decimal into binary**), plus two new systems: **octal** and **hexadecimal**.

## Our story: Baba's coins (Chapter 21)

Zarak and Hamza sat with Baba while he counted money from selling wool. He had coins and notes: some worth **1**, some **10**, some **100**.

"Baba, show us how you count," Zarak said.

Baba made three piles:

```
  100s pile    10s pile     1s pile
     ●●           ●●●●●        ●●●
     (2)          (5)          (3)
```

"Two hundreds, five tens, three ones," Baba said. "That is **two hundred fifty-three**."

Hamza wrote: **253**. Then he stared at it. "The **2** is worth 200, not 2... because of **where** it is sitting!"

"Of course," said Baba. "A coin's value depends on which pile it's in. A digit's value depends on which place it's in."

Zarak's eyes lit up. "So in binary... each place is a different pile too! But the piles are not 1, 10, 100. They must be..." He thought of his lamps: 1, 2, 4, 8... "**One, two, four, eight!**"

> **Big question for you:** The same digit "2" can mean two, or twenty, or two hundred, depending only on where it stands. People are similar: the same person can matter in very different ways depending on where they stand, in a family, a team, a village. Does *where* you stand change *who* you are? Or only how much you can do?

---

## Today's goals

1. Explain **place value** in our normal (decimal) numbers.
2. Explain what a **base** is (base 10, base 2).
3. Write the **place values** of binary: 1, 2, 4, 8, 16, 32, 64, 128.
4. Convert **binary to decimal** by hand.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. This week also try typing **numbers** with the top row: `1 2 3 4 5 6 7 8 9 0`. Use the right fingers (the finger above its home key).

---

## Part 1: Our normal numbers: decimal (base 10)

The numbers we use every day are called **decimal** **[N1]**, or **base 10** **[N2]**, because:
- They use **10 digits**: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.
- Each place is worth **10 times** the place to its right.

```
Place:      Thousands   Hundreds   Tens   Ones
Value:        1000        100       10      1
             (10³)       (10²)     (10¹)  (10⁰)
```

### Worked example 1: 253

| Place value | 100 | 10 | 1 |
|---|---|---|---|
| Digit | 2 | 5 | 3 |
| Digit × value | 200 | 50 | 3 |

**Total:** 200 + 50 + 3 = **253**. Exactly Baba's piles!

### Worked example 2: 4,071

| Place value | 1000 | 100 | 10 | 1 |
|---|---|---|---|---|
| Digit | 4 | 0 | 7 | 1 |
| Digit × value | 4000 | 0 | 70 | 1 |

**Total:** 4000 + 0 + 70 + 1 = **4,071**. Notice the **0**: it means "this pile is empty". Zero is very important. It holds the place.

> 💭 **Pause and think:** Zero means "nothing". Yet without zero, we could not tell 41 from 401 or 4001. The idea of zero as a number travelled to the world through Indian and Muslim mathematicians, like **Al-Khwarizmi** of Baghdad (whose name gave us the word "algorithm"!). How can "nothing" be so important? Are there "zeros" in your life, empty spaces, quiet times, that give meaning to everything else?

---

## Part 2: Binary (base 2)

**Binary** **[N3]** is **base 2**:
- It uses only **2 digits**: 0 and 1.
- Each place is worth **2 times** the place to its right.

```
Place value:  128   64   32   16    8    4    2    1
             (2⁷) (2⁶) (2⁵) (2⁴) (2³) (2²) (2¹) (2⁰)
```

Learn this row by heart. It is the same "powers of 2" poem from last week: 1, 2, 4, 8, 16, 32, 64, 128.

In binary, each "pile" can have only **0 or 1** coins: either the pile is empty, or it has one coin.

---

## Part 3: Binary → decimal (the method)

**Method:**
1. Write the place values (1, 2, 4, 8, ...) **from right to left** above the binary digits.
2. Wherever there is a **1**, take that place value.
3. Wherever there is a **0**, take nothing.
4. **Add** the values you took.

### Worked example 3: `101`

| Place value | 4 | 2 | 1 |
|---|---|---|---|
| Binary digit | 1 | 0 | 1 |
| Take? | 4 | – | 1 |

**Total:** 4 + 1 = **5**. So `101` in binary = **5** in decimal.

We write this as: **101₂ = 5₁₀** (the small number shows the base **[N4]**).

### Worked example 4: `1101`

| Place value | 8 | 4 | 2 | 1 |
|---|---|---|---|---|
| Binary digit | 1 | 1 | 0 | 1 |
| Take? | 8 | 4 | – | 1 |

**Total:** 8 + 4 + 1 = **13**. So **1101₂ = 13₁₀**.

### Worked example 5: `01000001` (the letter A!)

| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Binary digit | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| Take? | – | 64 | – | – | – | – | – | 1 |

**Total:** 64 + 1 = **65**. That is **A**! Now you know how Calculator did it.

### Worked example 6: `01011010` (Hamza's Z)

| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Binary digit | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| Take? | – | 64 | – | 16 | 8 | – | 2 | – |

**Total:** 64 + 16 + 8 + 2 = **90** = **Z**. The mystery is solved!

### Worked example 7: `11111111`

All eight places are 1: 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = **255**.

This is the **biggest** number one byte can hold. That is why RGB colours go from **0 to 255**! (Remember Week 4.) Everything connects.

> 💭 **Pause and think:** Last week you were told "a byte has 256 patterns" and "RGB goes 0 to 255". Today you *see why*: 0 to 255 is exactly 256 numbers, and 255 is all eight piles full. When a fact you memorised suddenly makes sense, how does it feel? That feeling is real understanding. Chase it.

---

## Part 4: Counting in binary

Let's count from 0 to 10 in binary, like the lamps getting more and more on:

| Decimal | Binary (4 bits) | | Decimal | Binary (4 bits) |
|---|---|---|---|---|
| 0 | 0000 | | 6 | 0110 |
| 1 | 0001 | | 7 | 0111 |
| 2 | 0010 | | 8 | 1000 |
| 3 | 0011 | | 9 | 1001 |
| 4 | 0100 | | 10 | 1010 |
| 5 | 0101 | | | |

Notice the pattern: the **rightmost** bit goes 0, 1, 0, 1... The next one goes 0, 0, 1, 1, 0, 0, 1, 1... Just like a car's **odometer** **[N5]**, but each wheel only has 0 and 1.

### Fun: count to 31 on one hand

Each finger is a place: thumb = 1, pointer = 2, middle = 4, ring = 8, little = 16. Finger **up** = 1, **down** = 0.

- Only thumb up = **1**
- Pointer up = **2**
- Thumb + pointer up = **3**
- Middle up = **4**
- All five up = 1 + 2 + 4 + 8 + 16 = **31**

With **two hands** (10 fingers), you can count to **1,023**! Try it now.

---

## Summary (read twice)

- **Place value:** a digit's value depends on its position.
- **Decimal (base 10):** digits 0 to 9; places 1, 10, 100, 1000...
- **Binary (base 2):** digits 0 and 1; places 1, 2, 4, 8, 16, 32, 64, 128...
- **Binary → decimal:** write the place values, take them where there is a 1, add them up.
- The biggest 8-bit number is `11111111` = **255**.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including the number row.
- [ ] I can explain place value with Baba's coins.
- [ ] I can write the binary place values from 1 to 128 from memory.
- [ ] I did worked examples 3 to 7 myself, covering the answers.
- [ ] I wrote binary 0 to 10 from memory.
- [ ] I counted to 31 on one hand.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Always draw the table.** For every conversion, draw the place-value table first (128, 64, 32, ...). It feels slow at first, but it removes almost all mistakes. After a few weeks, you will see the table in your head.

## Study tip

**Use your hands.** Counting in binary on your fingers is a fun way to practise anywhere: on a bus, waiting in a queue. Do "1 to 31" every day this week. Your fingers will learn binary.

---

## Revision questions

1. What does "base 10" mean? What does "base 2" mean?
2. In 3,507, what is the **value** of the 5? Of the 0?
3. Write the 8 binary place values from right to left.
4. Convert to decimal (show the table): (a) `110` (b) `1010` (c) `10000` (d) `1111`
5. Convert to decimal: `01000010`. Which ASCII letter is it?

## Homework

1. Convert these to decimal: `111`, `1001`, `10101`, `110011`, `10000000`, `01001000`, `01001001`.
2. The last two are ASCII letters. What word do they make?

---

## Connections: how today links to everything else

- **Week 4:** bits, bytes, ASCII and RGB 0 to 255: today you saw *why* those numbers are what they are.
- **Tomorrow:** decimal → binary, and the new systems octal and hexadecimal.
- **Digital Logic Design (Semester 2):** number systems are the first chapter. You'll be ahead!
- **Programming Fundamentals:** in Python, `int('1101', 2)` gives 13. You will try it.

## End of Chapter 21

That night Zarak and Hamza sent messages across the valley with five lamps, but now they didn't need a codebook. Lamps `1 0 1 1 0` meant 16 + 4 + 2 = **22**. "Meet at 22:00?" Hamza flashed back `0 1 0 1 0`: 8 + 2 = **10**. "No, 10 o'clock tomorrow morning!"

They laughed across the valley. But Zarak had a new question: "Reading binary is easy now. But how do I **write** a number, like my age, in binary? I need to go the other way."

---

## A word for you before you sleep

Today you learned to read the language of computers with only a pen and paper. More than a thousand years ago, Al-Khwarizmi wrote about place value and zero in Baghdad, and today his ideas are inside every computer on earth. You are part of that long line of learners now. Take that seriously, and take pride in it.

---

## Notes (hard words explained)

- **[N1] Decimal:** our normal number system, using ten digits (0 to 9).
- **[N2] Base:** how many different digits a number system uses, and how much bigger each place is than the one to its right. Base 10 → places grow ×10. Base 2 → places grow ×2.
- **[N3] Binary:** the base-2 number system, using only 0 and 1. Computers use it.
- **[N4] Subscript (small number like ₂):** a small number written low after another number, here showing the base. 101₂ means "101 in base 2".
- **[N5] Odometer:** the meter in a car or motorbike that counts kilometres, with wheels of digits that roll over (…9 → 0, and the next wheel goes up by 1).
