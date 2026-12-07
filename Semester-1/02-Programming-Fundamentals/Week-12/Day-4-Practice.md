# Programming Week 12, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-12` folder, notebook (draw your dictionaries and tables!), [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Tuples, dictionaries and tables, all day. For every dictionary, ask: "What is the **key**, and what is the **value**?" For every table, draw the grid on paper, with row numbers down the side and column numbers across the top. Most of today's bugs are a key that isn't there, or a row and a column swapped, and a drawing catches both.

## Yesterday, today, tomorrow

- **Yesterday (Lab 12):** Uncle's stock manager: one dictionary, six functions, a menu, and a drawer that agreed with the program to the rupee.
- **Today:** 25 exercises on tuples, dictionaries and tables.
- **Tomorrow:** the Week 12 quiz.

## Our story: Shahzeb's dictionary (Programming, Chapter 59)

Shahzeb had his own words for things.

Everybody in the house knew them. A biscuit was a *gulgul*. The donkey next door was *Mister Ears*. Bed was *the boat*, because he said it rocked. And when he was very happy, he said *tootoo*, which nobody could translate but everybody understood.

On Thursday, Laila decided to write them all down. "Shahzeb's dictionary," she announced, and made a list in her exercise book: *Shahzeb word*, then a dash, then *our word*.

When it reached twelve words, she brought it to Zarak. "Can you put it in the computer?"

Zarak typed it in: `SHAHZEB = {"gulgul": "biscuit", "mister ears": "donkey", "the boat": "bed", ...}`. Then a little program: type a Shahzeb word, get the meaning.

Shahzeb tested it very seriously. `gulgul`. *biscuit*. `the boat`. *bed*. Then he typed `tootoo`.

`Sorry, I don't know that word.`

Shahzeb was outraged. "It **does** know it! Everyone knows tootoo!"

"What does it mean, then?" said Laila. "I have to write the meaning."

Shahzeb thought very hard. "It means... it means **tootoo**."

Bibi, listening from the stove, laughed. "Every family has its own words," she said. "My mother's family had words nobody else in the valley understood. When she died, some of them died with her. Write them down, Laila. Write tootoo down too, even if the meaning is just 'Shahzeb is happy'."

So Laila wrote: *tootoo: Shahzeb is happy*. And Zarak added it to the dictionary.

> **Big question for you:** Bibi says some of her mother's words died with her. Languages and family words live only as long as people use them, or write them down. Are there words in your family, your village or your language that young people don't use any more? Is it important to keep them? Whose job is that?

---

## How to work today

1. Folder: `Programming\Week-12\practice`. One file per exercise.
2. Draw every dictionary as a two-column box, and every table as a grid with indexes.
3. When you get a `KeyError`, print the dictionary just before that line, and look.
4. If stuck: try it in the Shell first, then [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `for name, price in MENU.items():` and `table[r][c] = 0`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running.

**1.** 🟢
```python
t = (4, 7, 1)
a, b, c = t
print(b, len(t), t[-1])
```

**2.** 🟢
```python
d = {"chai": 60, "paratha": 80}
d["chai"] = 70
d["omelette"] = 120
print(len(d), d["chai"])
```

**3.** 🟡
```python
d = {"a": 3, "b": 5}
print(d.get("a", 0) + d.get("z", 10), "b" in d, 5 in d)
```

**4.** 🟡
```python
counts = {}
for ch in "hello":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

**5.** 🟡
```python
t = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
print(t[2][0], t[0][2], sum(t[1]), len(t))
```

**6.** 🟡
```python
for k, v in {"x": 1, "y": 2}.items():
    print(k * v)
```

---

## Section B: Tuples 🟢🟡 (Exercises 7–10)

**7.** 🟢 Write `divide(a, b)`, which returns **two** values: how many times `b` goes into `a`, and what's left over. Use it for Baba's 17 sheep in pens of 5: `3 full pens and 2 left over`.

**8.** 🟢 Baba's sheep and their ages, as a list of tuples:
```python
flock = [("Torn Ear", 6), ("Spotty", 3), ("Old Grey", 9), ("Little One", 1)]
```
Loop with `for name, age in flock:` and print the **oldest**: `Old Grey 9`.

**9.** 🟡 Write `stats(nums)`, which returns four values: the total, the average, the smallest and the biggest. Unpack them and print them. Test: `[4, 8, 15, 16, 23, 42]` → `108 18.0 4 42`.

**10.** 🟡 **Sort by price, the clever way.** You have `products = [("Charger", 900), ("Cable", 250), ("Mouse", 600), ("Headphones", 1200)]`. Make a **new** list where each tuple is turned round: `(price, name)`. Sort it (tuples sort by their **first** item), and print the products cheapest first. No swap function needed!

---

## Section C: Dictionaries 🟢🟡🟠 (Exercises 11–16)

**11.** 🟢 **Ustad Gul's menu.** `MENU = {"chai": 60, "paratha": 80, "omelette": 120, "samosa": 40}`. Print the menu in A–Z order with prices lined up. Then ask for an item (any capitals) and print its price, or `Not on the menu`.

**12.** 🟢 **The bill.** Using the same menu, ask for items one at a time until `done`. Add up the bill (say `Not on the menu` for unknown items, and don't add anything for them). Print the total. Test: `chai`, `Paratha`, `paratha`, `pizza`, `done` → `Total: Rs 220`.

**13.** 🟡 **Say the digits.** Make a dictionary from each digit (as a **string**) to its word: `{"0": "zero", "1": "one", ...}`. Write `say_digits(number)`, which takes a string of digits and returns the words: `say_digits("305")` → `"three zero five"`.

**14.** 🟡 Write `invert(d)`, which returns a **new** dictionary with the keys and values swapped. Test: `invert({"pani": "water", "ghar": "house", "kitab": "book"})` → `{'water': 'pani', 'house': 'ghar', 'book': 'kitab'}`. Now you can translate both ways! What would go wrong if two keys had the **same** value?

**15.** 🟡 **Grade counter.** Use the grade rules (A 80+, B 65+, C 50+, otherwise F) on these marks: `[85, 72, 45, 90, 66, 55, 78, 81, 40, 69]`. Count how many of each grade with the counting pattern, and print them in order: `A 3`, `B 4`, `C 1`, `F 2`.

**16.** 🟠 Write `most_common_word(sentence)`, which ignores capitals and **returns two values**: the most common word and how many times it appears. Test: `"The cat and the dog and THE bird"` → `('the', 3)`.

---

## Section D: Tables 🟢🟡🟠 (Exercises 17–21)

**17.** 🟢 Make a table of zeros with **3 rows and 4 columns**, using a loop (not `[[0] * 4] * 3`!). Put a 5 in row 1, column 2. Print each row on its own line. Only one 5 should appear.

**18.** 🟡 **Bibi's milk record.** Litres of milk from three cows, Monday to Friday:
```python
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]
COWS = ["Gori", "Kali", "Bhuri"]
milk = [
    [4, 3, 5],
    [5, 3, 4],
    [4, 2, 5],
    [6, 3, 5],
    [5, 4, 4],
]
```
Print each day's total, each cow's total, and the best cow: `Best cow: Gori 24`.

**19.** 🟡 Write `biggest_cell(table)`, which returns a **tuple** of three things: the biggest number in a 2D list, and its row and column. Test: `[[3, 8, 1], [9, 2, 7]]` → `(9, 1, 0)`.

**20.** 🟠 **Noughts and crosses.** Make a 3 × 3 board of `" "` (with a loop). Write `print_board(board)`, which prints it like this:
```
   |   | O
---+---+---
 X | X | X
---+---+---
   |   |  
```
Then write `wins_row(board, mark)`, which returns `True` if any **row** is all `mark`. Put some X's and O's on the board and test it. (Extra: check columns and the two diagonals too.)

**21.** 🟠 **Turn it round.** Write `flip(table)`, which returns a new table whose rows are the old table's **columns**. Test: `flip([[1, 2, 3], [4, 5, 6]])` → `[[1, 4], [2, 5], [3, 6]]`. (A spreadsheet can do this too. It's called *transpose*.)

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

**22.** This should count the letters in `banana`. It crashes with `KeyError: 'b'`. Why, and how do you fix it?
```python
counts = {}
for ch in "banana":
    counts[ch] += 1
print(counts)
```

**23.** This should print the menu. It crashes with `ValueError: too many values to unpack (expected 2)`. What does a `for` loop over a dictionary give you? Fix it.
```python
prices = {"chai": 60, "paratha": 80}
for name, price in prices:
    print(name, price)
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Anagram families.** Words with the same letters, in a different order, are anagrams (Week 10, Exercise 25). Group these words into families:
```python
words = ["listen", "silent", "enlist", "stone", "notes", "tones", "onset", "baba", "tinsel"]
```
Make a dictionary where the **key** is the word's letters in order (`"".join(sorted(word))`, so `listen` → `eilnst`) and the **value** is a **list** of the words with those letters. Print every family with more than one word:
```
listen, silent, enlist, tinsel
stone, notes, tones, onset
```

**25.** 🔴 **Mine counter.** A field is a list of strings, with `*` for a mine and `.` for safe ground:
```python
field = ["*...",
         "..*.",
         "....",
         ".*.."]
```
Write `mine_numbers(field)`, which returns a new list of strings where each safe square shows **how many mines touch it** (up, down, left, right and the four diagonals), and each mine stays `*`:
```
*211
12*1
1221
1*10
```
(Hint: for each square, look at the 9 squares around it with two loops from −1 to 1, and be careful at the edges.)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add your best tools to `toolbox.py`: `invert`, `biggest_cell`, `print_board`...
4. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first.
- [ ] Section B: tuples returned and unpacked; the flipped-tuple sort.
- [ ] Section C: menu, bill, digits, invert, grade counter, most common word.
- [ ] Section D: tables built with loops; milk totals; biggest cell; noughts and crosses; flip.
- [ ] Section E: both bugs explained and fixed.
- [ ] Section F: at least one challenge.
- [ ] Best tools in `toolbox.py`; checked, scored, backed up.

## Skill tip

**Choose the right container.** Before you write any program, ask what shape the data is. **One** value? A variable. A **row** of things in order? A list. A few things that **belong together** and don't change? A tuple. Things you **look up by name**? A dictionary. A **grid**? A list of lists. Choosing the right shape first makes the code short. Choosing the wrong one (like two parallel lists) makes every line harder.

## Study tip

**Teach someone a dictionary.** Like Laila, make a real dictionary with someone at home: family words, Pashto words and their English meanings, or the names of Baba's sheep and their ages. Type it into Python and let them test it. When they type a word that isn't there, you'll see a `KeyError` (or your polite message). Making something useful for someone else is the best practice there is.

---

## Connections: how today links to everything else

- **This week:** tuples, unpacking, dictionaries, counting, tables.
- **Week 6:** nested loops, now for tables, boards and mine fields.
- **Week 10:** `sorted` on a word, `"".join`, `.lower()`, anagrams.
- **Week 11:** sorting tuples sorts by the first item (Exercise 10): no more swapping two lists.
- **ICT Week 10:** sorting and rearranging a spreadsheet. Exercise 21 is a spreadsheet's "transpose".
- **Week 13:** files. Tomorrow's quiz, then next week every dictionary and table you build can be **saved** and loaded again.

## End of Programming, Chapter 59

That night, Zarak printed out Shahzeb's dictionary: thirteen words, in A–Z order, with `tootoo` at the bottom.

Shahzeb took the page to bed (to *the boat*) and fell asleep holding it.

Laila was still thinking. "Zarak, if the computer has my words and Shahzeb's words, and Bibi's words... can it keep **all** the words? All the words everybody's family ever had?"

"If someone types them in. And if the file is saved."

"Is the file saved?"

Zarak looked at the screen. `shahzeb.py`: yes, the program was saved, with the words inside it. But the words Shahzeb had **added** this evening, typing them into the running program (*bobo* for the cat, *zoom* for the motorbike), were only in the computer's memory. When the program closed, they'd be gone.

"Not all of it," he admitted. "Not yet. Next week."

Laila nodded, like a teacher accepting a promise. "Next week," she said. "Write it down so you don't forget."

He wrote it down.

---

## A word for you

Twenty-five exercises with tuples, dictionaries and tables: returning several values, counting anything, translating both ways, building game boards, flipping tables and counting mines. You can now choose the right **shape** for your data, and that's one of the most important skills a programmer has. And remember Bibi: data is not just numbers. Sometimes it's a family's words, and keeping it safe matters.
