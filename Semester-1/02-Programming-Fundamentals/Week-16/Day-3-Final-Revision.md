# Programming Week 16, Day 3: Final Revision: Weeks 1 to 15

**Type:** Revision
**Time:** about 2 hours 30 minutes
**You need:** Thonny, your notebook and bug diary, your PROGRESS.md, every week's one-page table (Day 5 of each week), a pen

---

## Hello, my friend

Tomorrow is the final test. Today you look back over fifteen weeks, all at once, and find the few places that still feel weak. You don't need to re-learn everything: most of it is already in your fingers, because you've **used** it, in the Flock Manager and in hundreds of exercises. Today is about finding the gaps, and filling them.

## Yesterday, today, tomorrow

- **Yesterday:** the Flock Manager finished, attacked, documented, handed to Baba, and marked.
- **Today:** the whole course on a few pages; 20 quick-fire questions; 6 warm-up programs; your "weak posts" list.
- **Tomorrow:** the final test: 2 hours, 50 marks.

## Our story: Miss Nadia (Programming, Chapter 78)

On Thursday, there was a stranger at the front of the lab: a young woman in a grey shawl, with a laptop under her arm and a pen behind her ear.

"This is Miss Nadia," said Sir Rahim. "She teaches Data Structures. Some of you will meet her again next year." He coughed. "She asked to help with your revision."

Zarak sat up straight. **Miss Nadia.** The girl with 85.

Miss Nadia put her laptop on the desk, but she didn't open it. "Sir Rahim tells me you've all heard a story about a student who got a C for 85," she said. Some of the class laughed nervously. Sir Rahim looked at the ceiling.

"I was very angry," said Miss Nadia. "For about a week. Then I asked myself a question: how could a program be so sure, and so wrong?" She picked up a marker. "That question is the reason I'm a programmer. So I'm grateful to Sir Rahim's bug." She smiled at him. "He knows."

She turned to the board. "Tomorrow is your final test. I want to tell you what a test **is**, because nobody told me." She wrote:

**A test is a question you are asked for your own good.**

"You write tests for your programs, yes? `assert grade(85) == "A"`. Why? Not to punish the program. To find out what it doesn't know yet, **before** it matters." She tapped the board. "Tomorrow, Sir Rahim will run some tests on **you**. Same reason. If one fails, good: now you know where to look. That's not a disaster. That's information."

"Miss," said Imran, "what if we fail a lot of them?"

"Then you've found a lot of bugs," said Miss Nadia, "and you fix them, one at a time. Like everyone." She put the marker down. "Now. Let's find your bugs **today**, so there are fewer tomorrow."

> **Big question for you:** Miss Nadia says a test is "a question you are asked for your own good", like `assert` for a program. Does that change how you feel about tomorrow? What would change if everyone, students and teachers, thought about tests this way?

---

## How to revise today

For each part of the course below:

1. **Read** the table. For each line, ask: "Could I explain this to Laila?" Put a ✔ or a ✘ in pencil.
2. **Answer** the quick-fire questions **out loud**, without looking anything up. Then check in [Answers.md](Answers.md).
3. **Do** the warm-up program, in Thonny, from memory. No copying from old programs.
4. Every ✘, every wrong answer, every place you got stuck: write it on your **weak posts** list (end of this page).

Then spend your last hour **only** on your weak posts: re-read that week's one-page table, re-do two of its practice exercises, and try the quick-fire again.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `for name, mark in sorted(marks.items()):` and `except ValueError as e:`

---

## Part 1: Weeks 1 to 4: the basics

| Week | Big ideas |
|---|---|
| 1 | an algorithm is exact steps; `print`; strings in quotes; comments `#`; read errors from the **bottom**; syntax vs runtime errors |
| 2 | variables; `int`, `float`, `str`, `bool`; `input` always gives **text**; `int()`, `float()`, `str()`; f-strings `f"{x:.2f}"` |
| 3 | `+ - * / // % **`; precedence; CONSTANTS; pseudocode; flowcharts (oval, parallelogram, rectangle, diamond); trace tables |
| 4 | `if` / `elif` / `else`; `== != < > <= >=`; `and`, `or`, `not`; check the **biggest** case first (Sir Rahim's 85) |

**Quick-fire:**

1. What does `print("Rs", 250 * 2)` show?
2. What type does `input()` always give? How do you get a whole number from it?
3. What are `17 // 5`, `17 % 5` and `2 ** 3 * 2`?
4. Why did Sir Rahim's program give a C for 85? How do you write it correctly?
5. Is `not (5 > 3 and 2 > 4)` `True` or `False`?

**Warm-up 1 (Weeks 2 to 4):** `weather.py`. Ask for a temperature in °C (it may have a decimal point). Print it in °F to 1 decimal place (F = C × 9 / 5 + 32), and a word: `Cold` below 10, `Hot` above 30, otherwise `Nice`. Test: `25` → `77.0 F: Nice`; `-5` → `23.0 F: Cold`; `35.5` → `95.9 F: Hot`.

---

## Part 2: Weeks 5 to 7: loops and functions

| Week | Big ideas |
|---|---|
| 5 | `while` (repeats while `True`); counters and totals; **sentinels** (`0` or `done` to stop); input checking loops; flags |
| 6 | `for` and `range(start, stop, step)` (stop is **not** included); nested loops; `break` (leave the loop), `continue` (next round); the debugger |
| 7 | `def`, parameters, `return` (gives back; `print` only shows); local variables; default values; docstrings; your own module (`toolbox.py`, `import`) |
| 8 | the midterm, and a note to your future self (open it **tomorrow**!) |

**Quick-fire:**

6. When does a `while` loop stop? What is a sentinel?
7. What is `list(range(2, 11, 3))`?
8. What's the difference between `break` and `continue`?
9. What's the difference between a function that `print`s its answer and one that `return`s it? Which can you use in a calculation?
10. What is a local variable? Can the main program see it?

**Warm-up 2 (Weeks 5 and 6):** `odd-sum.py`. Ask for `n` (1 to 100, ask again until it's right). With a `for` loop and `range`, add up all the **odd** numbers from 1 to `n`, and count them. Test: `10` → `5 odd numbers, total 25`.

**Warm-up 3 (Week 7):** `vowels.py`. Write `is_vowel(ch)` (True for a, e, i, o, u, small or capital), and `count_vowels(text)`, which uses it. Test: `count_vowels("Buner University")` → 6.

---

## Part 3: Weeks 9 to 11: lists, strings, searching, sorting

| Week | Big ideas |
|---|---|
| 9 | lists: `[0]` and `[-1]`, `append`, `insert`, `remove`, `pop`, `len`, `sum`, `min`, `max`, `in`, `sort()` vs `sorted()`; a list passed to a function is **shared** |
| 10 | strings: index, slice `[start:stop]`, **immutable**; `upper`, `lower`, `strip`, `replace`, `find`, `count`, `split`, `join`, `isdigit`, `isalpha`; `ord`, `chr` |
| 11 | linear search (any list); binary search (**sorted** list, halves each step); selection and bubble sort; counting steps |

**Quick-fire:**

11. `nums = [4, 1, 3]`, then `nums.append(2)` and `nums.sort()`. What do `print(nums[-1], len(nums))` show?
12. What are `"Buner"[1:4]`, `"Buner".upper()` and `"a,b,c".split(",")`?
13. Strings are **immutable**. What does that mean? So how do you "change" a letter?
14. What does binary search need? About how many steps does it need, at most, for 1,000 items?
15. After the first pass of bubble sort, where is the biggest number?

**Warm-up 4 (Weeks 9 to 11):** `marks-check.py`. For `marks = [55, 72, 40, 91, 66]`, print the average (1 decimal place), the highest, how many are **above** the average, and the marks sorted biggest first. Test: `64.8`, `91`, `3`, `[91, 72, 66, 55, 40]`.

---

## Part 4: Weeks 12 to 15: data, files, errors, recursion, planning

| Week | Big ideas |
|---|---|
| 12 | tuples (fixed); unpacking; returning two values; dictionaries: `d[key]`, `get(key, 0)`, `in`, `del`, `items()`, `sorted(d)`; the counting pattern; 2D lists |
| 13 | `with open(name, "r" / "w" / "a")`; `write` (add `\n`!); `strip` every line; CSV with `split(",")`; header lines; `os.path.exists`; save after every change |
| 14 | `try` / `except SomeError` / `else`; `as e`; never a bare `except:`; `raise ValueError("...")`; `assert`; tests: normal, edges, strange; bad data kept, never lost; clean code |
| 15 | recursion: base case, recursive case, call stack, `RecursionError`; decomposition: requirements, structure chart, data design, stubs, build order |

**Quick-fire:**

16. `d = {"chai": 60}`, then `d["paratha"] = 80`. What do `print(len(d), d.get("samosa", 0))` show?
17. What's the difference between opening a file with `"w"` and with `"a"`? What happens if you `open("x.txt")` and it doesn't exist?
18. In `try` / `except` / `else`, when does the `else` block run?
19. What does `assert x > 0, "too small"` do when `x` is 5? When `x` is 0? When should a function `raise` instead of returning?
20. What is the base case of `factorial`? What is a stub?

**Warm-up 5 (Weeks 12 and 13):** `word-count.py`. Write `word_count(text)`, which returns a dictionary of word → how many times (small letters, split at spaces). Print the words in alphabetical order with their counts. Test: `"The cat and the hat and the bat"` → `and 2`, `bat 1`, `cat 1`, `hat 1`, `the 3`.

**Warm-up 6 (Weeks 14 and 15):** `score.py`. Write `parse_score(text)`, which turns `"7/10"` into the tuple `(7, 10)`, and **raises** `ValueError` if there isn't exactly one `/`, if a part isn't a whole number, or if the score is impossible (out of less than 1, below 0, or more than it's out of). Test with `assert`: `"7/10"` and `"0/5"` work; `"7"`, `"11/10"`, `"a/10"`, `"5/0"` and `"-1/10"` raise.

---

## Part 5: What the final test looks like

Like the midterm, but over **all** fifteen weeks (more from Weeks 9 to 15):

| Section | What | Marks | Time |
|---|---|---|---|
| A | 10 multiple choice | 10 | 10 min |
| B | 5 short answers: outputs, small functions, fix a bug | 15 | 30 min |
| C | 2 longer answers on paper: a trace or a call stack, and a plan | 10 | 25 min |
| D | 2 programs in Thonny | 15 | 40 min |
| | Checking | | 15 min |

**Total: 50 marks, 2 hours.** It counts as **25** of your 100.

Tips from the midterm (look at your own fix-it plan from Week 8, too):

- Read the **whole** paper first. Start with the section you feel strongest in.
- For every "write the output" question, draw a trace table or a call stack. Don't do it in your head.
- In Section D, write a short **plan** in plain words before you type, and **test the edges**: 0, empty, a word, the biggest allowed.
- If you're stuck on one question for more than five minutes, leave it and come back.

---

## Your weak posts list

Remember Baba's fence in Week 8: you don't rebuild the whole fence, you find the **weak posts**. Copy this into your notebook and fill it in today:

| Week | What I got wrong or felt unsure about | What I did about it | Better now? |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |

Then look at your PROGRESS.md: every quiz and practice score from Weeks 1 to 15. The **lowest three** weeks go on the list too, even if they felt fine today.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Read all four tables; marked each line ✔ or ✘.
- [ ] Answered all 20 quick-fire questions out loud; checked them.
- [ ] Did all 6 warm-up programs from memory; all tests match.
- [ ] Weak posts list made, including my lowest three weeks from PROGRESS.md.
- [ ] Last hour spent only on my weak posts.
- [ ] Early night. (Really.)

## Skill tip

**Revise by doing, not by reading.** Reading your notes feels like revising, because everything looks familiar. But "familiar" isn't "I can do it". The only real check is to close your notes and **do** it: answer the question out loud, write the program from memory. The moment you get stuck is exactly the thing to revise. That's why today is full of questions and programs, and has very little to read.

## Study tip

**Sleep is part of revision.** Your brain sorts and stores what you learned while you sleep. A tired brain in an exam forgets things it knows perfectly well. Stop revising by the evening, eat properly, put your pen, paper and a working computer ready for the morning, and go to bed early. Tomorrow, you'll know more than you think.

---

## Connections: how today links to everything else

- **Every week, 1 to 15:** today's four tables are the one-page tables from each Day 5, squeezed together.
- **Week 8:** the midterm, your fix-it plan, your weak posts, and your note to yourself, which you open tomorrow.
- **Week 14:** "a test finds what you don't know yet, before it matters". Miss Nadia's lesson, for people.
- **ICT Week 16:** your ICT final revision too. The same method works for both.
- **Tomorrow:** the final test.

## End of Programming, Chapter 78

At the end of the class, Zarak waited until the others had gone. Miss Nadia was packing her laptop.

"Miss, I... Sir Rahim told me about the 85."

"I guessed. You were looking at me as if I was a ghost." She laughed. "What's your final project?"

He told her: Baba, the gate, the stones, the evening count, Torn Ear.

Miss Nadia listened without interrupting. At the end, she asked one question. "How did you test it?"

Zarak told her about the round trips, the test files, the ten attacks, and watching Baba in the rain.

"And the stones?"

"The stones stay, Miss. Baba counts with both."

Miss Nadia was quiet for a moment. Then she held out her hand, and Zarak, surprised, shook it.

"Next year, in Data Structures," she said, "I'll ask my class: who can tell me the best way to test a program? And I'll tell them about a shepherd who counts with stones **and** a computer, and checks that they agree." She picked up her bag. "Good luck tomorrow, Zarak. Sleep well. You know more than you think."

---

## A word for you before you sleep

Fifteen weeks, on a few pages. When you see it all together like this, notice how each week stood on the one before: variables before decisions, decisions before loops, loops before functions, functions before lists, all of it before files, errors and your final project. Nothing you learned was wasted. Tomorrow's test will ask you a few questions about it, for your own good. Answer them calmly, one at a time, like Baba counting at the gate. Then come home, and rest.
