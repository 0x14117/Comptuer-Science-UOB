# ICT Week 5: Answers

> **Stop!** Only read this after you have tried every question yourself.

---

## Day 3: Lab 5, Part B table

| # | Question | Answer | Working |
|---|---|---|---|
| 1 | 1011₂ | **11** | 8 + 2 + 1 |
| 2 | 11001₂ | **25** | 16 + 8 + 1 |
| 3 | 10000001₂ | **129** | 128 + 1 |
| 4 | 01001011₂ | **75** | 64 + 8 + 2 + 1 (it's ASCII `K`) |
| 5 | 9₁₀ | **1001** | 8 + 1 |
| 6 | 33₁₀ | **100001** | 32 + 1 |
| 7 | 77₁₀ | **1001101** | 64 + 8 + 4 + 1 |
| 8 | 150₁₀ | **10010110** | 128 + 16 + 4 + 2 |
| 9 | 111101₂ | **75₈** | groups `111` `101` → 7, 5 |
| 10 | 25₈ | **21** | 2 × 8 + 5 |
| 11 | 10101111₂ | **AF₁₆** | `1010` = A, `1111` = F |
| 12 | 1B₁₆ | **27** | 1 × 16 + 11 |
| 13 | 7F₁₆ | **127** | 7 × 16 + 15 = 112 + 15 |
| 14 | 250₁₀ | **FA₁₆** | 250 = 15 × 16 + 10 → F, A |
| 15 | E0₁₆ | **11100000** | E = `1110`, 0 = `0000` |
| 16 | 100₁₀ | **144₈** | 1 × 64 + 4 × 8 + 4 = 100 |

### Lab 5, Part D colours

| Hex | R | G | B | Colour |
|---|---|---|---|---|
| `#FF0000` | 255 | 0 | 0 | red |
| `#00FF00` | 0 | 255 | 0 | bright green |
| `#0000FF` | 0 | 0 | 255 | blue |
| `#FFFF00` | 255 | 255 | 0 | yellow |
| `#3C8C32` | 60 | 140 | 50 | grass green |
| `#800080` | 128 | 0 | 128 | purple |
| `#FFA500` | 255 | 165 | 0 | orange |
| `#808080` | 128 | 128 | 128 | grey |

### Lab 5, Part C patterns (examples)

- Odd numbers always end in `1` in binary; even numbers end in `0`.
- Every power of 2 (1, 2, 4, 8, 16) has exactly **one** `1` in binary.
- One less than a power of 2 (1, 3, 7, 15, 31) is **all 1s** in binary.
- In hex, 16 is written `10`, just like 10 in decimal "starts a new place".

---

## Day 4: Practice exercises

1. 1, 2, 4, 8, 16, 32, 64, 128.
2. A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.
3. **4 bits** per hex digit. **3 bits** per octal digit.
4. The number is written in **base 2** (binary).
5. 8 bits: `11111111` = **255**. 4 bits: `1111` = **15**.
6. (a) `10010` = 16 + 2 = **18**. (b) `111000` = 32 + 16 + 8 = **56**. (c) `10101010` = 128 + 32 + 8 + 2 = **170**.
7. (a) 12 = 8 + 4 → **1100**. (b) 45 = 32 + 8 + 4 + 1 → **101101**. (c) 129 = 128 + 1 → **10000001**.
8. (a) `1100` = **C**. (b) `0011` `1111` = **3F**. (c) `1001` `1110` = **9E**.
9. (a) A = **10**. (b) `20` = 2 × 16 + 0 = **32**. (c) `C3` = 12 × 16 + 3 = 192 + 3 = **195**.
10. (a) 15 = **F**. (b) 32 = 2 × 16 → **20**. (c) 171 = 10 × 16 + 11 → **AB**.
11. `110` `110` → **66₈**. 6 × 8 + 6 = **54**. Check: `110110` = 32 + 16 + 4 + 2 = 54 ✓
12. Rows: `01010000` = 80 = **P**; `01010010` = 82 = **R**; `01001111` = 79 = **O**; `01010101` = 85 = **U**; `01000100` = 68 = **D**. Baba says: **PROUD**.
13. `101011` = 32 + 8 + 2 + 1 = **43**.
14. 13 = 8 + 4 + 1 = `1101`. The missing bit is **1**.
15. FF = **255**, C0 = 12 × 16 = **192**, CB = 12 × 16 + 11 = **203**. Lots of red, a lot of green and blue: a soft **pink**.
16. Look at the **last bit**. `1` = odd, `0` = even. All other places (2, 4, 8, 16...) are even numbers, so only the 1s place can make the total odd.
17. The number **doubles**. `101` = 5, `1010` = 10. Every bit moves to a place worth twice as much. (In decimal, the places are ×10, so adding 0 multiplies by 10. In binary, places are ×2.)
18. Humans have **10 fingers**, so we count in tens. With 8 fingers, we would probably use **base 8** (octal)!

---

## Day 5: Quiz answers and marking

### Section A (1 mark each)

1. **(a)** 2
2. **(b)** C
3. **(b)** 10
4. **(c)** 4
5. **(b)** green
6. **(c)** 40₈ = 4 × 8 = **32**. (11111₂ = 31, 1F₁₆ = 31, 30₁₀ = 30.)

### Section B (2 marks each: 1 for working, 1 for the answer)

7. 37 = 32 + 4 + 1 → **100101**.
8. `1101` `1100` → **DC₁₆**. Decimal: 128 + 64 + 16 + 8 + 4 = **220** (or 13 × 16 + 12 = 220).
9. 4E = 4 × 16 + 14 = **78**. Binary: `0100` `1110` → **01001110**. ASCII 78 = **N**.
10. Any 2: it is much **shorter** (4 bits → 1 symbol); it is **easier to read** and fewer mistakes; **1 byte = exactly 2 hex digits**; it converts to binary very easily (groups of 4).

### Section C (6 marks)

- (a) 60 = 32 + 16 + 8 + 4 → **111100**. `1111101` = 64 + 32 + 16 + 8 + 4 + 1 = **125**. A0 = 10 × 16 = **160**. (1 mark each)
- (b) All checked with Calculator (1 mark).
- (c) `#FF8000` → R **255**, G **128**, B **0** (1 mark); orange square saved (1 mark).
- Over 8 minutes? Take away 1 mark.
