# Programming Week 10, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Ten weeks. This week: **inside strings**. Indexes and slices, immutability, `ord` and `chr`, a whole family of string methods, `split` and `join`, and a code machine that cracked Imran's note in less than a second. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on strings.
- **Today:** revise Week 10, take the quiz, mark it.
- **Next week:** **searching and sorting**: how a computer finds one thing among thousands, and how it puts things in order. You'll sort Uncle's products by hand, and then by code.

## Our story: How does it find it? (Programming, Chapter 50)

On Friday afternoon, Laila asked Zarak a question he couldn't answer.

She'd been thinking about the palindromes. "You said, if you had a list of every English word, the computer could check them all. How many words is that?"

"I don't know. A hundred thousand? More?"

"And when you type a word in a dictionary app, it finds it straight away. Does it check a hundred thousand words, one by one, every time?"

Zarak opened his mouth, then closed it. That was what his `position_of` function did: start at the beginning, check every item, one by one. For four items in Uncle's price list, it was instant. For a hundred thousand?

"Maybe it's just very fast," he said.

Laila looked unconvinced. She went to the shelf and took down Bibi's old Urdu dictionary, thick as a brick. "When **you** look up a word in this, do you start on page one?"

"No. I open it in the middle. If my word comes before, I go left. If it comes after, I go right..."

He stopped.

"...and that only works," he said slowly, "because the words are in **order**."

Laila put the dictionary down on the table with a thump, like a teacher who has made her point.

> **Big question for you:** A dictionary is useful because someone took the trouble to put every word in order. Most of the order in our lives (dictionaries, phone contacts, library shelves, the queue at the bank) was made by someone, so that everyone else can find things fast. Who makes order in your home, your class, your village? Do people notice that work, or only notice when it's missing?

---

## Part 1: Revision (20 minutes)

### Week 10 in one page

| Idea | Remember |
|---|---|
| **Index** | `s[0]` first, `s[-1]` last, `len(s)`; too far → `IndexError` |
| **Immutable** | `s[0] = "X"` → `TypeError`; build a **new** string: `"X" + s[1:]` |
| **Slice** | `s[start:stop]` stops **before** stop; `s[:3]` first 3; `s[3:]` from 3; `s[-3:]` last 3; `s[::-1]` reversed; never `IndexError` |
| **Lists slice too** | `nums[1:3]`; a slice is a new list |
| **`in`** | `"ner" in "Buner"` → `True`; capitals matter |
| **`ord` / `chr`** | `ord("A")` 65, `ord("a")` 97, `chr(65)` `"A"`; capitals 65–90, small 97–122 |
| **Shift a letter** | position = `ord(ch) - base`; new = `(position + shift) % 26`; back with `chr(base + new)` |
| **Methods return new strings** | `name = name.upper()`; on its own, `name.upper()` changes nothing |
| **Case and spaces** | `upper`, `lower`, `title`, `capitalize`, `strip` (ends only) |
| **Find** | `count(x)`, `find(x)` (index or **−1**), `startswith`, `endswith`, `replace(old, new)` |
| **Check** | `isdigit` (0–9 only: not `"-3"`, `"2.5"`, `""`), `isalpha`, `isupper`, `islower` |
| **Split and join** | `s.split()` → list of words; `s.split("-")`; `", ".join(list)` → one string |
| **`or` stops early** | `not s.isdigit() or int(s) > 25`: if the first part is `True`, `int` is never tried |
| **Caesar** | `decode(t, s)` = `encode(t, -s)`; crack by trying all 25 shifts |

### Quick self-test (out loud)

1. What does `"Pakistan"[2:5]` give? And `"Pakistan"[::-1]`?
2. Why can't you write `word[0] = "B"`? What do you do instead?
3. What does `find` return if the text isn't there?
4. What's the difference between `"a b c".split()` and `"a,b,c".split(",")`?
5. Why do we need `% 26` in Caesar's code?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `s = "Buner"`. What is `s[1]`?
   (a) `"B"` (b) `"u"` (c) `"n"` (d) an error
2. `"Buner"[-2]` is:
   (a) `"r"` (b) `"e"` (c) `"n"` (d) an error
3. `"Pakistan"[2:5]` is:
   (a) `"aki"` (b) `"kis"` (c) `"kist"` (d) `"akis"`
4. After `name = "zarak"` and then `name.upper()` on its own line, `name` is:
   (a) `"ZARAK"` (b) `"Zarak"` (c) `"zarak"` (d) `None`
5. `"a,b,c".split(",")` gives:
   (a) `"abc"` (b) `["a", "b", "c"]` (c) `["a,b,c"]` (d) `("a", "b", "c")`
6. `ord("A")` is:
   (a) 1 (b) 64 (c) 65 (d) 97
7. `s = "Buner"`, then `s[0] = "b"` gives:
   (a) `"buner"` (b) `IndexError` (c) `TypeError` (d) `ValueError`
8. `"banana".find("x")` gives:
   (a) 0 (b) −1 (c) `None` (d) `ValueError`

### Part B: Short answers (10 marks)

9. (2 marks) Write the exact output:
   ```python
   w = "Computer"
   print(w[:4], w[-3:], w[::2])
   ```
10. (2 marks) Write the exact output:
    ```python
    s = "  Old Grey  "
    t = s.strip().lower().replace(" ", "-")
    print(t, len(t))
    ```
11. (3 marks) Write the output, and explain what `% 26` does here:
    ```python
    def shift(ch, n):
        return chr((ord(ch) - 65 + n) % 26 + 65)

    print(shift("Y", 3), shift("B", -2))
    ```
12. (3 marks) Write a function `initials(full_name)` that **returns** the initials of a name, as capitals with a dot after each. `initials("zarak khan")` → `"Z.K."`, `initials("Imran Ali Shah")` → `"I.A.S."`.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-10\quiz\username.py`. Write a program that:

    - starts with **2 comment lines**;
    - has a function **`clean_name(text)`** that **returns** the name with extra spaces removed (at the ends **and** between words) and Each Word Capitalised. (Hint: `split`, then `join`, then `title`.)
    - has a function **`is_valid(name)`** that **returns** `True` if the name has **at least two words** and contains only letters (apart from the spaces);
    - has a function **`make_username(name)`** that **returns** the first name in small letters, then `_`, then the first **3** letters of the **last** name in small letters;
    - asks for a full name, cleans it, and keeps asking until it's valid; then prints the clean name and the username.

    Test: `zarak` (refused), `zarak 2` (refused), then `  zarak   khan ` →

    ```
    Name: Zarak Khan
    Username: zarak_kha
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to searching and sorting! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (slices) and Day 2 (methods, `split`); re-do Sections A and C of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 10** in the [Programming README](../README.md).
2. Back up `Programming\Week-10` and `toolbox.py`.
3. Tenth stone in the bag.
4. Tonight, write a Caesar message for someone at home, with your paper wheel or your program. See if they can break it.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 10 ticked; backed up; tenth stone.
- [ ] Sent someone a secret message.

## Skill tip

**In a slice question, write the boxes first.** On paper, write the string with one character per box and the index under each, **including spaces**. Then read off the slice: from the start index, up to but not including the stop index. Most slice mistakes come from counting in your head, or forgetting that a space is a character too.

## Study tip

**Review the whole first half, lightly.** You're now past the midterm, and many early topics are getting "rusty". Once a week, take 15 minutes to re-do three exercises from an **old** week, chosen at random: one from Weeks 1–3, one from 4–6, one from 7–9. Spreading out practice like this keeps old skills sharp while you learn new ones.

---

## Connections: how today links to everything else

- **This week:** strings in depth: indexes, slices, methods, `ord`/`chr`, Caesar's code.
- **Week 9:** lists, which slice and loop the same way strings do.
- **ICT Week 10:** spreadsheets: **sorting** and **filtering** a table with one click. Next week you'll learn how sorting works inside.
- **Next week:** searching and sorting: `position_of` (Week 9) gets a much faster cousin, and you'll write `sort` yourself.
- **Week 13:** files: every line you read is a string; `strip` and `split` will be in every program.

## End of Programming, Chapter 50

That night, the tenth stone went into the green bag.

Zarak sat with Bibi's dictionary open on his knees. He picked a word, *sitara*, star, and timed himself finding it. He opened near the end; too far. Back a bit. Forward a few pages. Down the page. Found. Eleven seconds.

Then he tried something. He imagined the dictionary with all the words **mixed up**, in no order at all, like Laila's shuffled questions. To find *sitara*, he'd have to read every word, from the first page, until he hit it. Hours, maybe.

The same words. The same book. The only difference was **order**.

He thought about Uncle's shop: two hundred products in the price list, typed in the order Uncle remembered them. Faheem's price finder checked them one by one, every time. It was fast enough for two hundred. But what if Uncle's shop grew? What if it were a big shop in Peshawar, with ten thousand products? Or Daraz, with millions?

He wrote two questions in his notebook:

*1. How does a computer put things in order? What does `sort()` do inside?*
*2. When things are in order, how can a computer find one as fast as I find a word in Bibi's dictionary?*

Sir Rahim had said next week was searching and sorting. For once, Zarak had his questions ready before the lesson.

---

## A word for you

Ten stones. You can look inside any piece of text now: cut it, clean it, check it, turn it into numbers, and turn it into secrets. Next week is one of the most famous topics in all of computer science: how to search and how to sort. People have been studying those two problems for seventy years, and they're still in every job interview at every big tech company. You're about to meet them, with your own questions ready. That's the best way to learn anything.
