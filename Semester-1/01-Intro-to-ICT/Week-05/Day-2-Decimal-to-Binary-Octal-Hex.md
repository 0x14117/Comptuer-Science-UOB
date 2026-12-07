# ICT Week 5, Day 2: Writing Binary, and Two New Friends: Octal and Hexadecimal

**Type:** Lecture 2 (with worked examples)
**Time:** about 1 hour 45 minutes (take a 5-minute break in the middle)
**You need:** notebook, pen, a computer for typing

---

## Welcome back

Hello again, my friend. Yesterday you learned to **read** binary. Today you learn to **write** it, and you'll meet two "short-hand" number systems that programmers love: **octal** and **hexadecimal**. Today has many examples. Don't rush. Do each one yourself with your pen before you read my working. Mistakes today are normal and useful.

## Yesterday, today, tomorrow

- **Yesterday:** place value. Binary places are 1, 2, 4, 8, 16, 32, 64, 128. Binary → decimal: add the places where there is a 1.
- **Today:** decimal → binary (two methods), **octal** (base 8) and **hexadecimal** (base 16).
- **Tomorrow (Lab 5):** check your hand conversions with Calculator, and find the hex codes of real colours.

## Our story: The long number problem (Chapter 22)

Zarak wanted to write his age, 18, in binary. He used yesterday's table backwards and found it: `10010`. Proud, he showed Uncle.

Uncle nodded, then wrote a long binary number on the whiteboard in the shop:

```
1111 0000 1010 1100 0011 0101 1110 0001
```

"Read that to me," Uncle said.

Zarak started: "One, one, one, one, zero, zero, zero... " He lost his place. He started again. He lost it again.

Uncle laughed. "Binary is perfect for machines, but terrible for human eyes. So programmers invented a **short-hand**. Every group of 4 bits becomes **one symbol**." He wrote under it:

```
F0AC35E1
```

"Eight symbols instead of thirty-two digits. This is **hexadecimal**."

Zarak stared. "But... F? A? Those are letters, not numbers!"

"In base 16," said Uncle, "we run out of digits after 9. So we borrow letters."

> **Big question for you:** The machine and the human need different "languages" for the same thing. Hexadecimal is a bridge between them. In your life, who are the "bridges": people who translate between two worlds (parents and children, village and city, old and young)? Could *you* become a bridge between computers and the people of Buner?

---

## Today's goals

1. Convert **decimal → binary** using two methods.
2. Explain **octal** (base 8) and convert binary ↔ octal.
3. Explain **hexadecimal** (base 16) and convert binary ↔ hex and hex ↔ decimal.
4. Say where hex is used in real life (colours, addresses).

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, then 2 minutes typing only numbers: `128 64 32 16 8 4 2 1` again and again.

---

## Part 1: Decimal → binary

### Method A: "Biggest piece first" (subtraction)

Think of Baba paying with the biggest coins first.

1. Write the place values: 128, 64, 32, 16, 8, 4, 2, 1.
2. Starting from the left, ask: "Does this place value **fit** into what's left?"
   - **Yes** → write **1**, and subtract it.
   - **No** → write **0**.
3. Continue until you reach the 1s place.

#### Worked example 1: 19

| Place | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|
| Fits into what's left? | 19 → yes, 19 − 16 = 3 | 3 → no | 3 → no | 3 → yes, 3 − 2 = 1 | 1 → yes, 1 − 1 = 0 |
| Bit | 1 | 0 | 0 | 1 | 1 |

**Answer:** 19₁₀ = **10011₂**. **Check:** 16 + 2 + 1 = 19 ✓

#### Worked example 2: 100

- 128 fits into 100? No → 0
- 64? Yes → 1, left 100 − 64 = 36
- 32? Yes → 1, left 36 − 32 = 4
- 16? No → 0
- 8? No → 0
- 4? Yes → 1, left 0
- 2? No → 0
- 1? No → 0

**Answer:** 100₁₀ = **01100100₂** (or 1100100). **Check:** 64 + 32 + 4 = 100 ✓

### Method B: "Divide by 2" (remainders)

1. Divide the number by 2. Write the **remainder** **[N1]** (0 or 1).
2. Divide the answer by 2 again. Write the remainder.
3. Keep going until the answer is 0.
4. Read the remainders from **bottom to top**.

#### Worked example 3: 13

```
13 ÷ 2 = 6   remainder 1   ▲
 6 ÷ 2 = 3   remainder 0   │
 3 ÷ 2 = 1   remainder 1   │  read upwards
 1 ÷ 2 = 0   remainder 1   │
```

Reading upwards: **1101**. So 13₁₀ = **1101₂**. **Check:** 8 + 4 + 1 = 13 ✓

**Which method?** Use the one you like. Method A is faster for small numbers. Method B works for any size, and it is the method computers themselves use. You will even write it as a Python program later!

> 💭 **Pause and think:** Two different methods give the **same** answer. In maths and in life, there is often more than one good road to the truth. Do you usually stick to the first method you learned? When is it worth learning a second way?

**(Take a 5-minute break now. Stand up, drink water, look out of the window.)**

---

## Part 2: Octal (base 8)

**Octal** **[N2]** uses **8 digits**: 0, 1, 2, 3, 4, 5, 6, 7. Each place is worth **8 times** the one to its right.

```
Place value:   512    64     8     1
              (8³)  (8²)  (8¹)  (8⁰)
```

### Why octal? Because 8 = 2³

**3 bits** make exactly 8 patterns (000 to 111), which is exactly one octal digit. So binary turns into octal by grouping bits in **threes**.

| Octal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Binary | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |

#### Worked example 4: binary `101110` → octal

1. Group in threes **from the right**: `101` `110`
2. Change each group: 101 = 5, 110 = 6
3. **Answer:** **56₈**

**Check through decimal:** 101110₂ = 32 + 8 + 4 + 2 = 46. And 56₈ = 5 × 8 + 6 × 1 = 40 + 6 = 46 ✓

#### Worked example 5: octal `17` → decimal

| Place | 8 | 1 |
|---|---|---|
| Digit | 1 | 7 |
| × | 8 | 7 |

**Answer:** 8 + 7 = **15₁₀**.

Octal is used less today, but you will meet it in **Linux** **[N3]** file permissions (Operating Systems, Year 2).

---

## Part 3: Hexadecimal (base 16)

**Hexadecimal** **[N4]** ("hex" for short) uses **16 digits**. After 9, it borrows letters:

| Decimal | 0–9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|
| Hex | 0–9 | **A** | **B** | **C** | **D** | **E** | **F** |

Each place is worth **16 times** the one to its right.

```
Place value:   4096   256    16     1
              (16³) (16²) (16¹) (16⁰)
```

### Why hex? Because 16 = 2⁴

**4 bits** (one nibble, remember?) make exactly 16 patterns = one hex digit. So **1 byte (8 bits) = exactly 2 hex digits**. That's why programmers love it.

| Hex | Binary | | Hex | Binary |
|---|---|---|---|---|
| 0 | 0000 | | 8 | 1000 |
| 1 | 0001 | | 9 | 1001 |
| 2 | 0010 | | A | 1010 |
| 3 | 0011 | | B | 1011 |
| 4 | 0100 | | C | 1100 |
| 5 | 0101 | | D | 1101 |
| 6 | 0110 | | E | 1110 |
| 7 | 0111 | | F | 1111 |

#### Worked example 6: binary `01000001` (A) → hex

1. Group in fours from the right: `0100` `0001`
2. 0100 = 4, 0001 = 1
3. **Answer:** **41₁₆**. (So the letter A = 65 decimal = 41 hex.)

#### Worked example 7: binary `01011010` (Z) → hex

`0101` = 5, `1010` = A → **5A₁₆**.

#### Worked example 8: hex `2F` → decimal

| Place | 16 | 1 |
|---|---|---|
| Digit | 2 | F (= 15) |
| × | 32 | 15 |

**Answer:** 32 + 15 = **47₁₀**.

#### Worked example 9: hex `1A3` → decimal

| Place | 256 | 16 | 1 |
|---|---|---|---|
| Digit | 1 | A (= 10) | 3 |
| × | 256 | 160 | 3 |

**Answer:** 256 + 160 + 3 = **419₁₀**.

#### Worked example 10: decimal 200 → hex

- How many 16s in 200? 200 ÷ 16 = 12, remainder 8 (because 12 × 16 = 192, and 200 − 192 = 8).
- 12 = **C**, 8 = **8**.
- **Answer:** **C8₁₆**. **Check:** 12 × 16 + 8 = 200 ✓

### Where you will see hex

1. **Colours on websites:** `#FF0000` = red. It is just RGB in hex: FF = 255 red, 00 green, 00 blue. Remember the Buner grass colour from Week 4 (R 60, G 140, B 50)? In hex: 60 = 3C, 140 = 8C, 50 = 32 → **#3C8C32**.
2. **MAC addresses** **[N5]**: every network card has a unique ID like `3C:52:82:1A:F0:9B`. (Networking, Year 2.)
3. **Memory addresses** and **error codes** in Windows, like `0x0000007B`. The `0x` means "this is hex".

> 💭 **Pause and think:** `#3C8C32` looks like a random code. But you now know it is a green field in Buner, saved as three numbers, saved as 24 bits. Things that look meaningless to others are full of meaning to you. How many other "codes" around you, in medicine, music, law, would open up if you learned their language?

---

## Summary (read twice)

| System | Base | Digits | Places | Group of bits |
|---|---|---|---|---|
| Binary | 2 | 0, 1 | 1, 2, 4, 8, 16... | 1 |
| Octal | 8 | 0–7 | 1, 8, 64, 512... | 3 |
| Decimal | 10 | 0–9 | 1, 10, 100, 1000... | – |
| Hexadecimal | 16 | 0–9, A–F | 1, 16, 256, 4096... | 4 |

- **Decimal → binary:** biggest-piece-first, or divide by 2 and read remainders upward.
- **Binary → octal:** groups of 3 from the right. **Binary → hex:** groups of 4 from the right.
- **Any base → decimal:** multiply each digit by its place value, then add.
- **1 byte = 2 hex digits.** Hex is used for colours, MAC addresses and memory addresses.

---

## Checklist: tick when done

- [ ] Typing practice, including the number row.
- [ ] I did worked examples 1, 2, 3 with my pen before reading the answer.
- [ ] I can do decimal → binary with both methods.
- [ ] I copied the octal 3-bit table and the hex 4-bit table into my notebook.
- [ ] I did worked examples 4 to 10 myself.
- [ ] I can explain `#FF0000`.
- [ ] I copied the summary table.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Always check your answer by going back.** After converting 19 → `10011`, convert `10011` → decimal. If you get 19, you're right. This "round trip" check catches almost every mistake. Programmers call this **testing**.

## Study tip

**Make flash cards** for the hex table: on one side `A`, on the other `10 / 1010`. Do all 16 cards every day until you can answer instantly. Five minutes a day is enough.

---

## Revision questions

1. Convert to binary (show working): (a) 6 (b) 25 (c) 64 (d) 150
2. Convert binary `110101` to octal, and then to decimal.
3. What are the hex digits for 10, 11, 12, 13, 14, 15?
4. Convert binary `11110000` to hex.
5. Convert hex `3B` to decimal. Convert decimal 255 to hex.

## Homework

1. Write **your age** in binary, octal and hex.
2. Write today's **date** (day number only, like 14) in binary and hex.
3. Find the hex colour code for pure **green** and pure **blue** (think RGB!).

---

## Connections: how today links to everything else

- **Yesterday:** binary → decimal. Today: decimal → binary, plus octal and hex.
- **Week 4:** nibble (4 bits) = 1 hex digit. RGB 0–255 = 00–FF.
- **Tomorrow (Lab 5):** prove your answers with Calculator and real colours.
- **Digital Logic Design (Semester 2):** number system conversions are Chapter 1.
- **Computer Organization and Assembly (Year 2):** you will read memory in hex every day.
- **Web Technologies (Year 3):** colours in CSS are written in hex.

## End of Chapter 22

Zarak went home and wrote the whiteboard number in hex: `F0AC35E1`. Then he wrote his own name in hex, from the ASCII numbers: Z = 5A, A = 41, R = 52, A = 41, K = 4B → `5A 41 52 41 4B`.

He showed Baba. Baba squinted. "Now your name looks like a spell from an old book."

"It's not a spell, Baba," Zarak said. "It's just a different way to say the same thing."

Baba smiled. "That's what every language is, my son."

Tomorrow, the lab: Zarak would test every conversion on the computer.

---

## A word for you before you sleep

Today was a hard lesson, with many new ideas. If some of it still feels confusing, that is completely normal. It took me (and every computer scientist) many tries to feel comfortable with hex. Sleep on it. Tomorrow, in the lab, the computer will help you check, and you will see it click.

---

## Notes (hard words explained)

- **[N1] Remainder:** what is left over after dividing. 13 ÷ 2 = 6, remainder 1 (because 6 × 2 = 12, and 13 − 12 = 1).
- **[N2] Octal:** the base-8 number system, using digits 0 to 7.
- **[N3] Linux:** a free, open-source operating system used on most servers and by many programmers. You will learn it in Year 2.
- **[N4] Hexadecimal:** the base-16 number system, using 0–9 and A–F. "Hex" means six, "decimal" means ten: 6 + 10 = 16.
- **[N5] MAC address:** a unique ID number for a network device (like a Wi-Fi card), written in hex.
