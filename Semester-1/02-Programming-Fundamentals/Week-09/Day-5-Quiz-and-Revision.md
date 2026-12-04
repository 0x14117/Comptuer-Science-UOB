# Programming Week 9, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Nine weeks. This week: **lists**. Indexes from 0, `append`, `insert`, `remove`, `pop`, `sort` and `sorted`, `sum`/`min`/`max`, `choice` and `shuffle`, parallel lists, and lists in functions. You built a marks analyser for a teacher and a quiz for a ten-year-old, and Baba's flock got its names. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on lists.
- **Today:** revise Week 9, take the quiz, mark it.
- **Next week:** **strings in depth**: every letter has an index, slices, many new string methods, and a **secret code**.

## Our story: The note in class (Programming, Chapter 45)

On Friday, in the middle of Sir Rahim's lesson, a folded piece of paper landed on Zarak's desk. It was from Imran. Zarak unfolded it under the table.

*Xie ejxiv gpeww*

He read it three times. It wasn't Pashto. It wasn't Urdu. It wasn't English. He looked across the room. Imran was looking very carefully at the whiteboard, trying not to smile.

After class, Zarak caught him at the door. "What is this?"

"A secret message," said Imran happily. "My cousin in Peshawar showed me. You move every letter. If you know how far, you can read it."

"How far?"

"That's the secret."

Zarak looked at the paper all the way home on the bus. *Xie*. Three letters. A word of three letters... He tried moving each letter one step forward in the alphabet: X became Y, i became j, e became f... *Yjf*. Nothing. One step **back**: X became W, i became h, e became d... *Whd*. Nothing.

He'd have to try every distance, one by one. Twenty-five of them. For every letter of every word.

He sat up straight on the bus. *A loop*, he thought. *A loop over the distances, and inside it, a loop over the letters.*

But how do you move a letter? A letter isn't a number. You can't add 3 to `"X"`.

Or can you?

> **Big question for you:** People have sent secret messages for thousands of years: generals, lovers, spies, children passing notes in class. Why do people want secrets? When is keeping a secret right, and when is it wrong? Today, every WhatsApp message you send is in a secret code that even WhatsApp can't read. Is that a good thing?

---

## Part 1: Revision (20 minutes)

### Week 9 in one page

| Idea | Remember |
|---|---|
| **List** | `sheep = ["Torn Ear", "Spotty"]`; empty: `[]`; any types; keeps order |
| **Index** | from **0**; `x[0]` first, `x[-1]` last; last index = `len(x) - 1`; too far → `IndexError` |
| **Change one item** | `x[1] = "new"` |
| **Loop** | `for item in x:` each item; `for i in range(len(x)):` each index (to change items, or for parallel lists) |
| **`in` / `not in`** | `"Spotty" in sheep` → `True`/`False`; exact match |
| **Add** | `append(v)` at the end; `insert(i, v)` at index `i` |
| **Remove** | `remove(v)` first match (check `in` first!); `pop()` last, `pop(i)` at `i`, both **return** it |
| **Find** | `index(v)` position of first `v`; `count(v)` how many |
| **Sort** | `x.sort()` changes `x`, returns `None`; `sort(reverse=True)`; `sorted(x)` returns a **new** list; `reverse()` |
| **Built-ins** | `len`, `sum`, `min`, `max`; average = `sum(x) / len(x)`; check not empty first |
| **Build** | `x = []`, then `append` in a loop (often a sentinel loop) |
| **Filter** | new empty list; loop; append the ones that pass; return it |
| **Random** | `random.choice(x)` one item; `random.shuffle(x)` mixes `x` itself |
| **Parallel lists** | `answers[i]` belongs to `questions[i]`; shuffle a list of indexes; change both together |
| **Who's the best?** | `names[marks.index(max(marks))]` |
| **Lists in functions** | can be parameters and return values; a list passed in is **shared**: changes inside change the original |
| **Text columns** | `f"{name:10}"` pads text to 10 spaces |

### Quick self-test (out loud)

1. What's the index of the first item? Of the last item in a list of 8?
2. What's the difference between `sort()` and `sorted()`?
3. Why is `marks = marks.sort()` a bug?
4. How do you find the **name** of the student with the highest mark, with parallel lists?
5. Why must you check `"x" in my_list` before `my_list.remove("x")`?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `sheep = ["A", "B", "C", "D"]`. What is `sheep[2]`?
   (a) `"B"` (b) `"C"` (c) `"D"` (d) an error
2. Which **always** gives the last item of a list `x`?
   (a) `x[len(x)]` (b) `x[-1]` (c) `x[last]` (d) `x[0]`
3. `len([3, 5, 7])` is:
   (a) 2 (b) 3 (c) 7 (d) 15
4. Which adds `"Lamb"` to the **end** of `flock`?
   (a) `flock.add("Lamb")` (b) `flock.insert("Lamb")` (c) `flock.append("Lamb")` (d) `flock + "Lamb"`
5. `nums = [4, 1, 3]`, then `nums.sort()`. Now `nums` is:
   (a) `[4, 1, 3]` (b) `[1, 3, 4]` (c) `[4, 3, 1]` (d) `None`
6. Which gives a sorted copy and leaves `nums` unchanged?
   (a) `nums.sort()` (b) `sorted(nums)` (c) `nums.reverse()` (d) `random.shuffle(nums)`
7. `random.choice(names)` gives:
   (a) the whole list, mixed (b) one random item from the list (c) a random index (d) `None`
8. `[10, 20, 30].index(30)` is:
   (a) 3 (b) 2 (c) 30 (d) −1

### Part B: Short answers (10 marks)

9. (2 marks) Write the exact output:
   ```python
   nums = [5, 3, 8]
   nums.append(2)
   nums.insert(1, 9)
   nums.remove(8)
   print(nums, len(nums))
   ```
10. (2 marks) Write the exact output:
    ```python
    marks = [60, 85, 40, 90]
    best = []
    for m in marks:
        if m >= 60:
            best.append(m)
    print(best, sum(best))
    ```
11. (3 marks) `names = ["Sana", "Bilal", "Hina"]` and `marks = [67, 45, 73]`.
    (a) Write **one** line that prints the name of the student with the highest mark. What does it print?
    (b) Why would it be a mistake to call `marks.sort()` before doing (a)?
12. (3 marks) Write a function `total_over(prices, limit)` that **returns** the sum of all the prices that are more than `limit`. What does `total_over([120, 80, 250, 40, 300], 100)` return?

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-09\quiz\flock-list.py`. Write a program that:

    - starts with **2 comment lines**;
    - has a function **`missing(went_out, came_home)`** that **returns a new list** of the sheep in `went_out` that are not in `came_home`;
    - **morning:** asks for the names of the sheep going out until `done`, adding each to a list. If a name is already in the list, print `... is already in the list.` and don't add it again;
    - **evening:** asks for the names of the sheep coming home until `done`. If a name didn't go out, print `... didn't go out this morning.` and don't add it;
    - prints how many went out, how many came home, and either `All home!` or `Missing: [...]`.

    Test: morning `Torn Ear`, `Spotty`, `Torn Ear`, `Old Grey`, `done`; evening `Spotty`, `Snowy`, `Old Grey`, `done` →

    ```
    Went out: 3
    Came home: 2
    Missing: ['Torn Ear']
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to strings! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (indexes, `append`) and Day 2 (methods, parallel lists); re-do Sections A and C of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 9** in the [Programming README](../README.md).
2. Back up `Programming\Week-09`, and your `toolbox.py`.
3. Ninth stone in the bag.
4. Look at your midterm fix-it plan: are all your weak posts ticked? If not, do one tonight.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 9 ticked; backed up; ninth stone.
- [ ] One midterm weak post fixed.

## Skill tip

**Draw the boxes in an exam too.** For any list question on paper, draw the list as boxes with indexes underneath, and update the boxes line by line: cross out, write the new value. `insert` shifts everything to the right; `remove` and `pop` close the gap. You'll never lose track of which index is which.

## Study tip

**Connect new ideas to old ones.** This week, `for item in list` was the same as `for letter in "Buner"` (Week 6); the filter pattern was an accumulator (Week 5) that collects items instead of adding numbers; `max` was the "biggest so far" loop. When you learn something new, ask: "What do I already know that this is like?" New knowledge sticks best when it's hooked onto old knowledge.

---

## Connections: how today links to everything else

- **This week:** lists in every form.
- **Weeks 5 to 7:** sentinels, loops and functions are now working on whole lists.
- **ICT Week 9:** spreadsheets: columns of numbers, `SUM`, `AVERAGE`, `MAX`, `MIN`. The same ideas in a different tool.
- **Next week:** **strings in depth**. A string is a lot like a list of letters: indexes, `len`, loops, `in`. And the secret code.
- **Week 12:** lists **inside** lists, and dictionaries.

## End of Programming, Chapter 45

That night, the ninth stone went into the green bag. Next to it on the table lay Imran's note.

*Xie ejxiv gpeww*

Zarak had tried moving the letters by hand: one step, two steps, three. His notebook was full of crossed-out nonsense. At four steps, he'd made a mistake halfway through and had to start again.

He looked at his Programming notebook, at the list of forty-five sheep names inside the cover, and at Laila's note: *DONE*.

A word is like a list, he thought. A list of letters. Each letter has a place: in `"Xie"`, X is at index 0, i at index 1. If he could loop over the letters, and if there were some way to turn a letter into a number and back again...

He remembered something from ICT Week 4: every letter **is** a number inside the computer. ASCII. `A` is 65.

He wrote in his notebook: *Monday: ask Sir Rahim how to turn a letter into a number in Python.*

Then, underneath, smaller: *Then read Imran's note. Then write one back that he CAN'T read.*

---

## A word for you

Nine stones. You can now store, sort, search, filter and shuffle as many values as you like, and keep them in step with each other. That's the foundation of almost every real program: a shop's stock, a class's marks, a flock's names, a phone's contacts. Next week you'll look **inside** strings, letter by letter, and learn to write and break a secret code. Bring your curiosity.
