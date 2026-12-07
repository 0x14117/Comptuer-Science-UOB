# ICT Week 4, Day 2: How Bits Become Letters, Pictures and Sound (and What KB, MB, GB Mean)

**Type:** Lecture 2 (with worked examples)
**Time:** about 1 hour 30 minutes
**You need:** your notebook, a pen, a phone with a camera, a computer for typing

---

## Welcome back

Hello again, my friend. Yesterday you learned that bits are on and off, and that 8 bits make a byte. Today is the magic part. You will see how plain 0s and 1s become the letter **A**, the green of a Buner field, and the sound of your mother's voice on a voice note. After today, you will never look at a photo on your phone the same way again.

## Yesterday, today, tomorrow

- **Yesterday:** bit = 0 or 1. n bits make 2ⁿ patterns. 1 byte = 8 bits.
- **Today:** how **text**, **pictures** and **sound** are turned into bits, and the size units **KB, MB, GB, TB**.
- **Tomorrow (Lab 4):** you will measure all of this on a real computer.

## Our story: The mosaic in the mosque (Chapter 17)

On Friday after prayers, Zarak stayed behind and looked at the wall of the old mosque. It had a beautiful design of a flower, made of hundreds of tiny coloured tiles. From far away it looked like one smooth flower. Up close, he could see each tiny square tile, each one only **one colour**.

The old *mistri* (builder) who was fixing a tile saw him looking. "Every tile is simple," the mistri said. "One square, one colour. But put enough of them together, in the right places, and you get beauty."

Zarak took out his phone, opened a photo of Bibi, and zoomed in, more and more, until... squares! Tiny squares, each one a single colour. **The photo was a mosaic.**

> **Big question for you:** A beautiful picture is made of thousands of tiny squares that, alone, mean nothing. A beautiful life is made of thousands of ordinary days. Is beauty in the small pieces, or only in how they come together? Can something be more than the sum of its parts?

---

## Today's goals

1. Explain how **text** is stored, using **ASCII** codes.
2. Explain how **pictures** are stored, using **pixels** and **RGB**.
3. Explain, simply, how **sound** is stored.
4. Use the size units **bit, byte, KB, MB, GB, TB**, and convert between them.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Keep the rhythm. Don't stop after mistakes.

---

## Part 1: Text: every letter has a number

Computers can only store numbers (in bits). So people **agreed** on a table that gives every character a number. The most famous table is **ASCII** **[N1]**.

Some ASCII codes:

| Character | ASCII number | In 8 bits (1 byte) |
|---|---|---|
| `A` | 65 | `01000001` |
| `B` | 66 | `01000010` |
| `C` | 67 | `01000011` |
| `Z` | 90 | `01011010` |
| `a` | 97 | `01100001` |
| `b` | 98 | `01100010` |
| `0` (the digit) | 48 | `00110000` |
| `1` | 49 | `00110001` |
| space | 32 | `00100000` |
| `!` | 33 | `00100001` |

(You will learn how to turn 65 into `01000001` yourself next week.)

Notice:
- Capital `A` (65) and small `a` (97) have **different** numbers. To the computer, they are different characters.
- The **digit** `1` is 49, not 1! The character "1" and the number one are different things inside a computer.

### Worked example 1

**Question:** Write the word `Cab` as ASCII numbers.
**Working:** C = 67, a = 97, b = 98.
**Answer:** `67 97 98`. That's 3 characters = **3 bytes = 24 bits**.

### What about Urdu, Pashto, Arabic and emojis?

ASCII only has English characters. So a bigger table was made, called **Unicode** **[N2]**. It has codes for **every language in the world**: Urdu `ب`, Pashto `ښ`, Chinese, and even emojis 😊. These characters often need **2 to 4 bytes** each.

> 💭 **Pause and think:** ASCII was made in America, so at first, computers could only "speak" English. Urdu and Pashto had to wait for Unicode. Who decides which languages a technology understands first? What happens to languages that technology ignores? Should *you*, one day, build technology for Pashto speakers?

---

## Part 2: Pictures: a mosaic of pixels

A digital picture is a grid of tiny squares called **pixels** **[N3]** (from "**pic**ture **el**ement"). Each pixel is **one colour**, just like the mosque tiles.

```
A tiny 5 × 5 picture of a plus sign:

  □ □ ■ □ □
  □ □ ■ □ □
  ■ ■ ■ ■ ■
  □ □ ■ □ □
  □ □ ■ □ □

□ = white = 0     ■ = black = 1
```

For a black-and-white picture, **1 bit per pixel** is enough (0 = white, 1 = black). This 5 × 5 picture = 25 pixels = **25 bits**.

### Colour pixels: RGB

Every colour on a screen is made by mixing three lights: **R**ed, **G**reen and **B**lue. This is called **RGB** **[N4]**. Each one has a strength from **0** (off) to **255** (full). That's 256 levels, which is exactly **1 byte**!

| Colour | Red | Green | Blue |
|---|---|---|---|
| Black | 0 | 0 | 0 |
| White | 255 | 255 | 255 |
| Pure red | 255 | 0 | 0 |
| Pure green | 0 | 255 | 0 |
| Yellow (red + green light) | 255 | 255 | 0 |
| A grass green from Buner | 60 | 140 | 50 |

So each colour pixel needs **3 bytes** (one for R, one for G, one for B) = **24 bits**.

### Worked example 2: how big is a photo?

**Question:** A photo is **1000 pixels wide** and **800 pixels tall**, with 3 bytes per pixel. How many bytes?

**Working:**
- Number of pixels = 1000 × 800 = **800,000 pixels**
- Bytes = 800,000 × 3 = **2,400,000 bytes**

**Answer:** about **2.4 million bytes** (about **2.3 MB**, see Part 4).

Real phone photos are much bigger, often 4000 × 3000 pixels! But they are **compressed** **[N5]** (made smaller with clever tricks), so the file is usually only 2 to 5 MB.

**Resolution** **[N6]** = how many pixels a picture or screen has. More pixels = sharper picture = bigger file.

---

## Part 3: Sound: thousands of tiny measurements

Sound is a wave in the air. A microphone turns it into electricity that goes up and down. To store it, the computer **measures** the wave many thousands of times every second and saves each measurement as a number. Each measurement is called a **sample** **[N7]**.

```
 Sound wave:        ╭─╮       ╭─╮
                  ╭╯   ╰╮   ╭╯   ╰╮
               ──╯       ╰─╯       ╰──
 Samples:      •  •  •  •  •  •  •  •  •   (one number at each dot)
```

Music on a CD is measured **44,100 times every second**! More samples = better quality = bigger file.

It is like Baba checking his flock: if he counts only once a day, he misses a lot. If he counts every hour, he knows exactly what happened.

---

## Part 4: Size units: KB, MB, GB, TB

| Unit | Short | Size | Roughly holds |
|---|---|---|---|
| Bit | b | 0 or 1 | one yes/no |
| Byte | B | 8 bits | one letter |
| Kilobyte | KB | 1,024 bytes | a short text message, half a page |
| Megabyte | MB | 1,024 KB | a phone photo is 2 to 5 MB; a song is about 4 MB |
| Gigabyte | GB | 1,024 MB | a movie is 1 to 2 GB |
| Terabyte | TB | 1,024 GB | hundreds of movies, or a whole library of books |

Why **1,024** and not 1,000? Because computers count in powers of 2, and **2¹⁰ = 1,024**, which is close to 1,000. (Many shops and disk makers use **1,000** to keep it simple. That is why a "1 TB" disk shows a little less in Windows. Both are fine; just know the difference.)

Each step up is **about 1,000 times bigger**.

```
  × 1024      × 1024      × 1024      × 1024
B ───────► KB ───────► MB ───────► GB ───────► TB
  ◄───────    ◄───────    ◄───────    ◄───────
  ÷ 1024      ÷ 1024      ÷ 1024      ÷ 1024
```

- Going to a **bigger** unit → **divide**.
- Going to a **smaller** unit → **multiply**.

### Worked example 3

**Question:** How many KB is 3 MB?
**Working:** MB → KB is going smaller, so multiply: 3 × 1024 = 3,072.
**Answer:** **3,072 KB.**

### Worked example 4

**Question:** Your phone has **64 GB** free. Each photo is **4 MB**. About how many photos can you take?
**Working:**
- First make the units the same. 64 GB = 64 × 1024 MB = **65,536 MB**
- Photos = 65,536 ÷ 4 = **16,384**

**Answer:** about **16,000 photos**.

### Worked example 5: bits vs bytes in internet speed

Internet speed is often given in **Mbps** = mega**bits** per second (small **b**!). Files are in **MB** = mega**bytes** (big **B**).

**Question:** Your internet is **8 Mbps**. How many seconds to download a **4 MB** song?
**Working:**
- 4 MB = 4 × 8 = **32 megabits**
- Time = 32 ÷ 8 = **4 seconds**

**Answer:** about **4 seconds**. (Real life is a little slower.)

> 💭 **Pause and think:** One small letter **b** vs big **B** changes the answer 8 times! Some internet companies advertise speeds in Mbps because the number looks bigger. When you see a big number in an advertisement, what should you always ask first?

---

## Summary (read twice)

- **Text:** every character has a number (**ASCII**, or **Unicode** for all languages). One English character = 1 byte.
- **Pictures:** a grid of **pixels**. Each colour pixel uses **RGB**: 3 bytes (0 to 255 each).
- **Sound:** the wave is measured thousands of times a second (**samples**); each sample is a number.
- **Units:** 8 bits = 1 byte; 1024 B = 1 KB; 1024 KB = 1 MB; 1024 MB = 1 GB; 1024 GB = 1 TB.
- To a bigger unit: **divide**. To a smaller unit: **multiply**. Careful: **b** (bits) vs **B** (bytes).

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] I wrote my first name in ASCII numbers (use the table; ask for the missing letters' rule: B=66, C=67...).
- [ ] I zoomed into a photo on my phone until I saw pixels.
- [ ] I can explain RGB and why each colour pixel is 3 bytes.
- [ ] I can explain sound samples with Baba's counting example.
- [ ] I copied the units table and the arrow diagram.
- [ ] I did all 5 worked examples on my own.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Estimate before you calculate.** Before working out "how many 4 MB photos fit in 64 GB", guess: "64 GB is about 64,000 MB, divided by 4 is about 16,000." Then calculate exactly. Good engineers always know roughly what the answer should be, so they can catch mistakes.

## Study tip

**Find the pattern.** In ASCII, A = 65, B = 66, C = 67... Once you see the pattern, you don't need to memorise 26 numbers, just one (A = 65) and the rule (add 1). Look for patterns in every subject. Memorising patterns is 10 times easier than memorising facts.

---

## Revision questions

1. What is ASCII? What is the ASCII number of `A`? Of `a`?
2. Why was Unicode needed?
3. What is a pixel? What does RGB stand for?
4. How many bytes does one colour pixel use? Why?
5. Convert: (a) 5 KB to bytes; (b) 2048 MB to GB; (c) 2 GB to MB.

## Homework

1. Write your full name in ASCII numbers. (A = 65, so B = 66, C = 67... and a = 97, b = 98... Space = 32.) How many bytes is your name?
2. On your phone, open a photo's **details** (usually the ⓘ button). Write its **resolution** (like 4000 × 3000) and **size** (in MB). Multiply the resolution by 3 bytes. How much bigger is that than the real file size? (That shows how much **compression** saved!)

---

## Connections: how today links to everything else

- **Yesterday:** bytes have 256 patterns. Today: those 256 patterns became 256 letters, or 256 shades of red.
- **Week 2:** your RAM and disk sizes (8 GB, 256 GB) now have real meaning.
- **Week 5 (next):** how to change 65 into `01000001` yourself.
- **Programming Fundamentals:** in Python, `ord('A')` gives 65 and `chr(65)` gives `A`. You will try this!
- **Computer Graphics, Multimedia (electives, Year 3/4):** pixels, colours and compression in depth.

## End of Chapter 17

Zarak ran home and showed Baba a photo of Bibi, zoomed in until the squares appeared. "Look, Baba! Her face is made of tiny tiles, like the mosque wall. Each tile is just three numbers: how much red, how much green, how much blue. And those numbers are just on and off."

Baba looked at the squares, and then at Bibi across the room. "So the machine does not see her," he said slowly. "It only sees numbers. It is **we** who see Bibi."

Zarak had no answer to that. He wrote it in his notebook. Tomorrow, in the lab, he would make his own tiny picture, pixel by pixel.

---

## A word for you before you sleep

Today you learned how the whole digital world is built: letters, pictures, songs, all from numbers, and numbers from 0 and 1. You now understand something that millions of phone users never think about. When you look at your phone tonight, remember: you can see the mosaic now. That is what education does. It lets you see what was always there.

---

## Notes (hard words explained)

- **[N1] ASCII:** American Standard Code for Information Interchange. A table that gives every English letter, digit and symbol a number from 0 to 127.
- **[N2] Unicode:** a much bigger table that gives a number to every character in every language, plus emojis.
- **[N3] Pixel:** one tiny square dot of a single colour in a digital picture or screen.
- **[N4] RGB:** Red, Green, Blue. Every screen colour is a mix of these three lights, each from 0 to 255.
- **[N5] Compression:** clever ways to make a file smaller, for example by not repeating the same information. `.jpg` photos and `.mp3` songs are compressed.
- **[N6] Resolution:** how many pixels wide and tall a picture or screen is, like 1920 × 1080.
- **[N7] Sample:** one measurement of a sound wave at one moment. Digital sound is a long list of samples.
