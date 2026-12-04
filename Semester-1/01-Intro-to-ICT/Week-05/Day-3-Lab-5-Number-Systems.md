# ICT Week 5, Day 3: Lab 5: Check Your Conversions and Find Hex Colours

**Type:** Lab (hands-on practical)
**Time:** about 1 hour 45 minutes
**You need:** a Windows computer (Calculator, Paint, Notepad++), notebook and pen. Internet only for the optional Part E.

---

## Hello, my friend

Today the computer becomes your **teacher's assistant**. You will do conversions **by hand first**, then use Calculator to check. Every time you are right, give yourself a tick. Every time you are wrong, find *exactly* where your working went wrong. That second part is where the real learning is.

## Yesterday, today, tomorrow

- **Day 1:** binary → decimal (place values).
- **Day 2:** decimal → binary, octal, hexadecimal, hex colours.
- **Today:** test yourself with Calculator; make a conversion chart; build colours from hex codes.
- **Tomorrow:** practice alone, with a binary puzzle.

## Our story: The machine that marks your work (Chapter 23)

Zarak did twenty conversions in his notebook. He was sure they were all right. Uncle sat him at the computer and opened Calculator in Programmer mode.

"Check them yourself," Uncle said. "Not me. The machine."

The first five were right. The sixth was wrong. Zarak had written 150 as `10010110`... he checked: Calculator said `1001 0110`. The same! Right after all. The ninth was truly wrong: he had forgotten that hex `B` is 11, not 12.

Zarak felt a little embarrassed. Then Uncle said, "In my whole life, the best programmers I know are not the ones who make no mistakes. They are the ones who **check** everything, and find their mistakes before anyone else does."

> **Big question for you:** Do you like being checked? Most people don't. But Zarak's checking found a mistake before it caused any harm. Is it better to have someone (or something) check your work, or to learn to check it yourself? What are the dangers of a person who is never checked?

---

## Lab goals

1. Use **Calculator (Programmer mode)** to convert between DEC, BIN, OCT and HEX.
2. Check 16 hand conversions and find the cause of any mistakes.
3. Make a **0 to 31 conversion chart** in Notepad++.
4. Make colours from **hex codes** in Paint.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Then type the hex digits `0 1 2 3 4 5 6 7 8 9 A B C D E F` five times.

---

## Part A: Meet Programmer mode properly

Programmer mode **[N1]** is your checking tool for this whole week.

1. Open **Calculator** → **☰** → **Programmer**.
2. On the left you see four lines:
   - **HEX** (hexadecimal)
   - **DEC** (decimal)
   - **OCT** (octal)
   - **BIN** (binary)
3. Click **DEC**. Type `200`. Look at all four lines. Write them down:
   - HEX: `C8`, DEC: `200`, OCT: `310`, BIN: `1100 1000`
4. Now click **HEX**. Notice the letter buttons **A to F** become active (they were grey in DEC mode). Type `FF`. Read DEC (`255`) and BIN (`1111 1111`).
5. Click **BIN**. Now only 0 and 1 work. Type `1010`. Read DEC (`10`) and HEX (`A`).

You can type in **any** system and read all the others. This is your checking tool.

---

## Part B: Hand first, then check (the main task)

For each row, do the conversion **on paper first**, with full working. **Then** check with Calculator. Fill the last two columns.

| # | Convert | My answer (by hand) | Calculator says | ✓ or ✗ | If ✗, what was my mistake? |
|---|---|---|---|---|---|
| 1 | 1011₂ → decimal | | | | |
| 2 | 11001₂ → decimal | | | | |
| 3 | 10000001₂ → decimal | | | | |
| 4 | 01001011₂ → decimal | | | | |
| 5 | 9₁₀ → binary | | | | |
| 6 | 33₁₀ → binary | | | | |
| 7 | 77₁₀ → binary | | | | |
| 8 | 150₁₀ → binary | | | | |
| 9 | 111101₂ → octal | | | | |
| 10 | 25₈ → decimal | | | | |
| 11 | 10101111₂ → hex | | | | |
| 12 | 1B₁₆ → decimal | | | | |
| 13 | 7F₁₆ → decimal | | | | |
| 14 | 250₁₀ → hex | | | | |
| 15 | E0₁₆ → binary | | | | |
| 16 | 100₁₀ → octal | | | | |

**Score:** ___ / 16.

> 💭 **Pause and think:** Look at your mistakes (if any). Were they **understanding** mistakes (you used the wrong method) or **careless** mistakes (you knew the method but slipped)? These need different fixes. The first needs re-learning. The second needs slowing down and checking. Which kind do you make more often, in all your subjects?

---

## Part C: Make a conversion chart (Notepad++)

1. Open **Notepad++**. Create a new file.
2. Type a chart for the numbers **0 to 31**, like this (use Tab to line up columns):

```
DEC   BIN     OCT   HEX
0     00000   0     0
1     00001   1     1
2     00010   2     2
3     00011   3     3
...
15    01111   17    F
16    10000   20    10
...
31    11111   37    1F
```

3. Fill all 32 rows. Do them **from your head** where you can, and use Calculator only to check.
4. Save as `number-chart.txt` in `ICT\Week-05`.
5. **Look for patterns** **[N2]** and write 3 of them at the bottom of the file. (Example: "Every odd number ends in 1 in binary." Can you find others?)

This chart is a great revision sheet. Print it or copy it into the back of your notebook.

---

## Part D: Colours from hex codes (Paint)

1. Open **Paint**. Click **Edit colours** (the rainbow circle, or the "+" by the colour boxes).
2. Look for boxes named **Red**, **Green**, **Blue**. In newer Paint there may also be a **Hex** box. Use whichever you have.
3. For each hex code below:
   - First, **convert by hand** into three decimal numbers (each pair of hex digits = one colour).
   - Type the R, G, B numbers (or the hex code if there is a Hex box) into Paint.
   - Draw a small filled square with that colour, and label it with the text tool.

| Hex code | R (decimal) | G (decimal) | B (decimal) | What colour do you see? |
|---|---|---|---|---|
| `#FF0000` | | | | |
| `#00FF00` | | | | |
| `#0000FF` | | | | |
| `#FFFF00` | | | | |
| `#3C8C32` | | | | (our Buner grass!) |
| `#800080` | | | | |
| `#FFA500` | | | | |
| `#808080` | | | | |

4. Now make **your own** colour: choose R, G, B numbers you like, convert them to hex, and give your colour a name (for example, "Swat river blue"). Add it to the picture.
5. Save as `hex-colours.png` in `ICT\Week-05`.

---

## Part E (optional, needs internet): online colour picker

1. Open your browser and search: `color picker`.
2. Google shows a colour tool. Move the dot to choose a colour; it shows **HEX** and **RGB**.
3. Pick 3 colours from things around you (your wall, your shirt, the sky). Write their hex codes.
4. Convert one hex code to RGB by hand, and compare with what the tool says.

---

## Expected result

- [ ] Part B table filled: 16 hand answers, all checked, mistakes explained.
- [ ] `number-chart.txt` with 32 rows and 3 patterns.
- [ ] `hex-colours.png` with 9 labelled colour squares.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| A–F buttons are grey | Click **HEX** first. Letters only work in hex mode. |
| 2–9 buttons are grey | You're in **BIN** mode. Click DEC or HEX. |
| Calculator shows `1001 0110` with a space | The space is only for easy reading (groups of 4). Ignore it. |
| I can't find Edit colours in Paint | Windows 11: in the **Colours** area, click the rainbow / "+" button. Windows 10: Home tab → **Edit colours** (far right). |
| My colour looks different from what I expected | Check you didn't swap R and B. The order is always **R, G, B**. |

---

## Lab questions

1. What does it mean when the HEX line in Calculator shows `FF`?
2. Which was your most common mistake in Part B? How will you avoid it?
3. Write 3 patterns you found in your 0–31 chart.
4. Why are hex colour codes always **6** digits long? (Think: how many bytes for RGB?)
5. Convert your own colour's RGB to hex. Show working.

## Submission

Send Afaq a photo of your **Part B table** (with ✓ and ✗) and a screenshot of `hex-colours.png`. 📸

---

## Checklist: tick when done

- [ ] Typing warm-up and hex digits typing.
- [ ] Explored all four modes in Calculator.
- [ ] Did all 16 conversions by hand, then checked.
- [ ] Wrote the reason for every mistake.
- [ ] Made the 0–31 chart and found 3 patterns.
- [ ] Made 8 hex colours + my own colour in Paint.
- [ ] (Optional) Used an online colour picker.
- [ ] Answered the lab questions and sent the photos.

## Skill tip

**Programmer mode is a professional tool.** Real programmers keep a calculator like this open while working with memory, colours and networks. Now you know how to use it properly. Pin Calculator to your taskbar: right-click its icon → **Pin to taskbar**.

## Study tip

**Keep a "mistake diary".** Today you wrote the reason for each mistake. Keep doing this in every subject. After a month, read your diary: you'll see the same 2 or 3 mistakes again and again. Fix those, and your marks jump.

---

## Connections: how today links to everything else

- **Days 1 and 2:** every conversion method was tested today.
- **Week 4:** RGB numbers now appear as hex codes.
- **Week 3:** you used Notepad++ (installed in Lab 3) for your chart.
- **Web Technologies (Year 3):** you will type colours like `#3C8C32` into website code.
- **Digital Logic Design (Semester 2):** your 0–31 chart is the start of every truth table.

## End of Chapter 23

Zarak finished with 15 out of 16. His one mistake: hex B is 11, not 12. He wrote it in his mistake diary: *"I counted A as 11 by accident. A = 10! Start from 10."*

Before leaving, he made one last colour in Paint: R 139, G 69, B 19, the brown of Baba's old wooden walking stick. He converted it: **#8B4513**. He printed a small square of it and took it home.

"What is this?" asked Baba.

"Your walking stick, Baba. In hex."

Baba turned the small brown paper in his fingers. "Your machine can't hold my stick," he said. "But it can remember its colour. That's something."

---

## A word for you

Today you checked your own work like a professional, and you made colours from codes. Number systems are known as one of the hardest topics for first-year students. You are getting through it, step by step. That is the proof that you can handle hard things. Remember this day when the next hard topic arrives.

---

## Notes (hard words explained)

- **[N1] Programmer mode:** a mode of Windows Calculator for working with binary, octal, decimal and hexadecimal numbers.
- **[N2] Pattern:** something that repeats in a regular way, which helps you predict what comes next.
