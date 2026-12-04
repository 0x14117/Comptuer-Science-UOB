# Programming Week 6, Day 3: Lab 6: Times Tables and Patterns

**Type:** Lab (guided programs)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-06` folder, squared paper (or a grid drawn in your notebook), pencil, a USB stick

---

## Hello, programmer

Today is a **visual** lab. Everything you make, you'll be able to **see**: a full 10 × 10 times table with neat columns, a set of star patterns (triangles, a pyramid, a hollow box), Baba's animals drawn in their pens, and a times-table practice game for Laila.

All of it uses `for` loops, `range`, nested loops, formatting, and one `break`.

## Yesterday, today, tomorrow

- **Yesterday:** nested loops, `break`, `continue`, and the debugger.
- **Today (Lab 6):** times tables, patterns, pens and a practice game.
- **Tomorrow:** 25 practice exercises on `for` loops.

## Our story: The chart on the wall (Programming, Chapter 28)

In Miss Saima's primary school classroom, down in the village, there's a times-table chart on the wall. It's old. The corners are torn, and someone has drawn a moustache on the number 7. The 8 × 7 square is so faded that the children argue about whether it says 56 or 58.

Laila told Zarak about it. "Miss says we have to learn it by heart. But we can't even read it properly."

"I could make a new one," Zarak said. "With a program."

"A program can make a chart?"

"A program can make anything that's made of rows and columns." He thought of the carpet. "Rows, and in every row, columns. A loop inside a loop."

That evening, he wrote it. When the 10 × 10 grid appeared in the Shell, perfectly lined up, every number in its place, he checked 8 × 7.

**56.**

> **Big question for you:** A torn, faded chart on a classroom wall can be fixed with a small program and a printer. Many small problems around you, in schools, shops, mosques, homes, could be fixed with a little skill and a little care. What's one small problem near you that **your** skills could fix? Why hasn't anyone fixed it yet?

---

## Today's goals

1. Print a full **times table** with a header row, row labels and lined-up columns.
2. Plan patterns on **squared paper** and find the **rule** for each row.
3. Draw triangles, a right-aligned triangle, a pyramid and a hollow square.
4. Combine `//`, `%` and nested loops to draw Baba's animals in their pens.
5. Build a practice game with `random`, `for` and `break`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `print(f"{r * c:4}", end="")`

---

## Part 1: The full times table (30 minutes)

### Step 1: plan

This is what we want (the first 3 rows shown):

```
   x |   1   2   3   4   5   6   7   8   9  10
-----+----------------------------------------
   1 |   1   2   3   4   5   6   7   8   9  10
   2 |   2   4   6   8  10  12  14  16  18  20
   3 |   3   6   9  12  15  18  21  24  27  30
```

It has three parts:

1. A **header row**: `   x |` followed by the numbers 1 to 10. (One loop.)
2. A **line**: `-----+` followed by dashes. (No loop needed: string repetition.)
3. **10 rows**: each starts with the row number and `|`, then the 10 products. (A nested loop.)

Every number takes **4 spaces** (`:4`), so the columns line up. 10 numbers × 4 spaces = 40 dashes.

### Step 2: code it

Save as `Programming\Week-06\times-table.py`:

```python
# times-table.py: a full times table, lined up
# Written by Zarak, Week 6

SIZE = 10

# ----- Header row -----
print("   x |", end="")
for c in range(1, SIZE + 1):
    print(f"{c:4}", end="")
print()

# ----- Line -----
print("-----+" + "-" * (4 * SIZE))

# ----- The rows -----
for r in range(1, SIZE + 1):
    print(f"{r:4} |", end="")
    for c in range(1, SIZE + 1):
        print(f"{r * c:4}", end="")
    print()
```

Run it. Check: row 8, column 7. **56.** Row 10, column 10: **100**.

### Step 3: change one number

Change `SIZE = 10` to `SIZE = 12`. Run it. The whole table grows to 12 × 12, and the line grows to match, because we wrote `4 * SIZE` instead of `40`. That's why we used a constant.

(If you want to print it for a classroom, Thonny's Shell text can be copied into Word with **Ctrl + C**, **Ctrl + V**. Use the font **Consolas** or **Courier New**, so every character has the same width and the columns stay straight. You learned fonts in ICT Week 6!)

---

## Part 2: Patterns (35 minutes)

For every pattern: **first** draw it on squared paper, number the rows, and count. **Then** find the rule. **Then** code it.

Save as `Programming\Week-06\patterns.py`, and put each pattern under a comment. Use `size = 5`, so you can change it later.

### Pattern A: a falling triangle

```
*****
****
***
**
*
```

| Row | Stars |
|---|---|
| 1 | 5 |
| 2 | 4 |
| ... | ... |
| 5 | 1 |

Rule: the stars go **down** from `size` to 1. Count down with a negative step:

```python
size = 5

# Pattern A: falling triangle
for row in range(size, 0, -1):
    print("*" * row)
print()
```

### Pattern B: a right-aligned triangle

```
    *
   **
  ***
 ****
*****
```

On squared paper, count the **spaces** too:

| Row | Spaces | Stars |
|---|---|---|
| 1 | 4 | 1 |
| 2 | 3 | 2 |
| 3 | 2 | 3 |
| 4 | 1 | 4 |
| 5 | 0 | 5 |

Rule: in row `row`, there are `size - row` spaces and `row` stars. Spaces + stars always = `size`.

```python
# Pattern B: right-aligned triangle
for row in range(1, size + 1):
    print(" " * (size - row) + "*" * row)
print()
```

### Pattern C: a pyramid

```
    *
   ***
  *****
 *******
*********
```

| Row | Spaces | Stars |
|---|---|---|
| 1 | 4 | 1 |
| 2 | 3 | 3 |
| 3 | 2 | 5 |
| 4 | 1 | 7 |
| 5 | 0 | 9 |

The spaces are the same as Pattern B. The stars go up by **2**: 1, 3, 5, 7, 9. These are the odd numbers, and the rule for the odd numbers is `2 × row − 1`. (Check: row 3 → 2 × 3 − 1 = 5 ✓.)

```python
# Pattern C: pyramid
for row in range(1, size + 1):
    print(" " * (size - row) + "*" * (2 * row - 1))
print()
```

### Pattern D: a hollow square

```
#####
#   #
#   #
#   #
#####
```

This one needs a **decision** inside the nested loop: is this square on the **edge**? If it's in the first row, the last row, the first column, or the last column, print `#`. Otherwise, a space.

```python
# Pattern D: hollow square
for row in range(size):
    for col in range(size):
        if row == 0 or row == size - 1 or col == 0 or col == size - 1:
            print("#", end="")
        else:
            print(" ", end="")
    print()
```

(We used `range(size)`, so rows and columns go from **0** to `size - 1`. That's why the last row is `size - 1`, not `size`.)

### Make them bigger

Change `size = 5` to `size = 9`. Run. Every pattern grows, and stays correct. If one doesn't, the rule is wrong; go back to the squared paper.

> 💭 **Pause and think:** For each pattern, you found a **rule**: "`size - row` spaces, `2 × row − 1` stars". The rule is short, but it describes a pattern of **any** size, even a million rows. Mathematicians call this kind of rule a **formula**. Where else have you seen a short rule that describes something much bigger? A recipe for any number of people? The rules of cricket?

---

## Part 3: Baba's pens (20 minutes)

In Week 3, you calculated: 45 animals in pens of 6 → 7 full pens and 3 left over. Now **draw** it, one `o` per animal:

```
Pen 1: oooooo
Pen 2: oooooo
Pen 3: oooooo
Pen 4: oooooo
Pen 5: oooooo
Pen 6: oooooo
Pen 7: oooooo
Pen 8: ooo
```

Save as `Programming\Week-06\pens.py`:

```python
# pens.py: draw the animals in their pens
# Written by Zarak, Week 6

animals = int(input("How many animals? "))
pen_size = int(input("How many in each pen? "))

full_pens = animals // pen_size
left_over = animals % pen_size

# ----- The full pens -----
for pen in range(1, full_pens + 1):
    print(f"Pen {pen}: ", end="")
    for animal in range(pen_size):
        print("o", end="")
    print()

# ----- The last pen, if any animals are left -----
if left_over > 0:
    print(f"Pen {full_pens + 1}: ", end="")
    for animal in range(left_over):
        print("o", end="")
    print()
```

Test with 45 and 6 (the picture above). Then 42 and 6 (exactly 7 full pens, **no** 8th pen). Then 5 and 6 (only one pen, not full).

Week 3's `//` and `%`, Week 4's `if`, and this week's nested `for`, all working together.

---

## Part 4: Laila's practice game (20 minutes)

Laila wants to practise **one** times table at a time. She chooses the table; the program asks 10 random questions from it; she can type `q` to stop early.

Save as `Programming\Week-06\practice-game.py`:

```python
# practice-game.py: practise one times table with random questions
# Written by Zarak, Week 6
import random

table = int(input("Which times table do you want to practise (2-12)? "))
score = 0
asked = 0

for question in range(1, 11):
    n = random.randint(1, 10)
    answer = input(f"Q{question}: {table} x {n} = ")
    if answer == "q":
        break
    asked += 1
    if int(answer) == table * n:
        score += 1
        print("  Correct!")
    else:
        print(f"  Not quite: {table} x {n} = {table * n}")

print(f"You got {score} out of {asked}.")
```

Look at how it's built:

- A **`for`** loop, because we know the most questions: 10.
- A **`break`**, because the player might want to stop early.
- `asked` counts only the questions that were really **answered**, so `q` isn't counted as a wrong answer.
- We check for `"q"` **before** `int(answer)`, so typing `q` doesn't crash. (The text sentinel rule from Week 5!)

Play it three times. The questions change every time.

---

## Part 5: Back up (5 minutes)

Save all four programs. Copy `Week-06` to your USB. Keep your squared-paper plans.

---

## Extension challenges

1. **Diamond:** print a diamond: Pattern C, then the same pyramid upside down underneath (without repeating the middle row).
2. **Number triangle:** print
   ```
   1
   12
   123
   1234
   12345
   ```
   (Hint: an inner loop that prints `col` with `end=""`.)
3. **Chessboard:** an 8 × 8 board of `#` and `.`, alternating. (Hint: `(row + col) % 2 == 0`.)
4. **Times table for one number, any size:** ask for a number and a size, and print just that column of the table.
5. **Better pens:** draw each pen in a box:
   ```
   +------+
   |oooooo|
   +------+
   ```

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 2 | Times table: header row, line, 10 rows, all lined up with `:4`; works with `SIZE = 12` |
| 1 | Squared-paper plans with the spaces/stars counted for each pattern |
| 3 | Patterns A, B, C and D correct; still correct with `size = 9` |
| 2 | Pens: correct for 45/6, 42/6 and 5/6 |
| 1 | Practice game: random questions, score, and `q` stops without crashing |
| 1 | Comments, constants, tidy code; backed up |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Times table, 10 × 10, lined up; tried `SIZE = 12`.
- [ ] Four patterns planned on squared paper, then coded.
- [ ] All patterns still correct at size 9.
- [ ] Pens drawn correctly for three tests.
- [ ] Practice game works, with `q` to stop.
- [ ] Backed up.
- [ ] (Extra) At least one challenge.

## Skill tip

**Change the size to test your rule.** A pattern that looks right at size 5 might be wrong at size 6 or 9. Always test your patterns at **two or three** different sizes. If the rule is right, every size works. It's the pattern version of testing boundaries.

## Study tip

**Make something for someone.** Print your times table (or copy it into Word, in Consolas) and give it to a child you know: a cousin, a neighbour, a younger brother or sister. Making things for real people is the best motivation there is, and it reminds you why you're learning this.

---

## Connections: how today links to everything else

- **Yesterday:** nested loops, `break`, and the debugger (use it if a pattern goes wrong!).
- **Week 3:** `//` and `%` for the pens; `:4` is another format code like `:.2f`.
- **Week 4:** the `if` inside the hollow square.
- **ICT Week 6:** fonts: use a **monospace** font (Consolas) so your table lines up in Word.
- **Week 9:** lists: store a whole table of numbers, not just print it.
- **Week 12:** 2D lists: rows and columns of data, processed with exactly these nested loops.

## End of Programming, Chapter 28

Uncle printed the times table on the shop's printer, on thick paper, twice as big as normal. Zarak used Consolas, 20 points, so the columns were perfect.

On Monday, Laila carried it to school, rolled up under her arm like a treasure map.

Miss Saima unrolled it on her desk and looked at it for a long time. Then she took down the old chart, with its torn corners and its moustached 7, and pinned up the new one.

"Who made this?" she asked.

"My cousin," said Laila. "With a program. It's a loop inside a loop."

Miss Saima didn't know what that meant. But that afternoon, when the children recited the 8 times table, nobody argued about 8 × 7.

Laila came home and told Zarak, and then, very seriously, she added: "But you still owe me the sheep questions."

---

## A word for you

Today you made a times table that's now on a classroom wall (or could be). Patterns, grids and tables: you can now draw anything made of rows and columns. Remember how you found each rule: squared paper, count, find the formula, then code. That method works for much harder problems too, and you'll use it for the rest of your life.
