# Programming Week 15, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Fifteen weeks. This week you met two ways of breaking big things into small ones: **recursion**, where the small thing is a copy of the big one, and **decomposition**, where the small things are the parts of a plan. And you started the Flock Manager. Today: revise, take the **last weekly quiz** of the semester, and mark it. Next week, there's no weekly quiz: there's the final project, and the final test.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on recursion and planning.
- **Today:** revise Week 15, take the quiz, mark it.
- **Next week:** the **final week**. Finish the Flock Manager, hand it to Baba, and take the final test.

## Our story: The best requirement (Programming, Chapter 75)

On Friday, everyone in the class handed Sir Rahim their plans.

He read them at his desk while the class did the quiz, and Zarak, between questions, could see him turning the pages slowly. A shop for an uncle. A fee calculator for a school. A cricket score book. Imran's brick calculator, with a folded page from his father's notebook stapled to the back.

When the quiz was over, Sir Rahim stood up with the pile of plans in his hands.

"Thirty plans," he said. "Thirty real people. Good. Some of these programs will be finished next week, and some won't, and that's all right. A plan is never wasted." He took one plan from the pile. "I want to read you one requirement. Just one."

Zarak's stomach turned over. It was his.

"*The stones stay*," read Sir Rahim. "*Two ways of counting: if they disagree, look harder.*"

He put the plan down.

"Twenty years I've been teaching. I've read requirements that said 'it must be fast', 'it must be beautiful', 'it must have a login page'. This is the best requirement I have ever read. And it wasn't written by a programmer." He looked at Zarak. "Who said it?"

"My grandfather, sir. He's a shepherd."

"Your grandfather," said Sir Rahim, "understands software better than most software companies. He trusts the program, but he doesn't trust it **alone**. He keeps a second way to check it, a way that doesn't need electricity." He turned to the class. "That's what tests are. That's what backups are. That's why banks count the money twice, and why pilots have checklists. The stones stay."

He put the pile of plans back on the desk.

"Next week, the last week. Finish what you can, test everything, and then do the most important thing of all." He paused. "Give it to the person you made it for. And **watch them use it**. You will learn more in ten minutes of watching than in ten weeks of my lectures."

> **Big question for you:** Sir Rahim says you'll learn more from ten minutes of watching your user than from ten weeks of lectures. Why might that be true? What can a real user show you that you could never find yourself?

---

## Part 1: Revision (20 minutes)

### Week 15 in one page

| Idea | Remember |
|---|---|
| **Recursion** | a function that calls **itself**, on a **smaller** problem |
| **Base case** | the smallest problem, answered straight away; where it **stops** |
| **Recursive case** | one step, plus the same function on a smaller problem; must **return** the answer |
| **Three checks** | is there a base case? does every call get **closer** to it (even for 0 and negatives)? does the recursive case `return`? |
| **Examples** | `total(nums) = nums[0] + total(nums[1:])`; `factorial(n) = n * factorial(n - 1)`; `[]` → 0; `0` → 1 |
| **Call stack** | the pile of calls waiting for answers; down (asking), then up (answers coming back); each call has its own variables |
| **RecursionError** | about 1,000 calls waiting: no base case, or not getting closer to it |
| **Recursion or loop?** | recursion for naturally nested problems (folders, trees, binary search); a loop if it's just as clear |
| **Decomposition** | break a big problem into parts, each simple enough to solve and test alone |
| **Requirements** | what the **user** needs, in their words; **must have** and **nice to have** |
| **Top-down design** | whole → main parts → smaller parts, until each is one function; draw a **structure chart** |
| **Data design** | what's kept, which file, one line exactly, and its shape in Python; decide it **early** |
| **Stubs** | `def`, docstring, a placeholder: the program runs from day one; fill in one at a time |
| **Build order** | data first (round trip test), then the simplest useful feature, then reports; test and upload after each |
| **One rule, one place** | a check written once, in one function, used everywhere |

### Quick self-test (out loud)

1. What are the base case and recursive case of `factorial`?
2. Why does a recursive function with no base case give a `RecursionError`, not an endless loop?
3. Where do requirements come from? Give one "must have" and one "nice to have" for the Flock Manager.
4. What is a stub, and why write them before the real functions?
5. Why must `evenings.csv` only ever be added to, never rewritten?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. The **base case** of a recursive function is:
   (a) its first line (b) the case where it stops calling itself (c) the biggest input (d) an error message
2. A recursive function with **no** base case:
   (a) returns `None` (b) runs for ever (c) stops with a `RecursionError` (d) gives a `SyntaxError`
3. `factorial(4)` is:
   (a) 10 (b) 16 (c) 24 (d) 4
4. The call stack holds:
   (a) every call that has started but not finished (b) only the first call (c) only the main program's variables (d) the lines of the file
5. **Requirements** are:
   (a) the modules a program imports (b) what the user needs the program to do (c) the structure chart (d) the tests
6. A **stub** is:
   (a) a test that fails (b) a function with its name, parameters and docstring, but only a placeholder inside (c) a broken function (d) a very short variable name
7. Which should usually be built **first**?
   (a) the reports (b) the menu's colours (c) loading and saving the data, with a round trip test (d) the nice to haves
8. In top-down design, you stop breaking a part down when:
   (a) there are 10 boxes (b) each part is one function you know how to write (c) the chart fills the page (d) never

### Part B: Short answers (10 marks)

9. (2 marks) Write the exact output:
   ```python
   def show(n):
       if n == 0:
           print("done")
           return
       print(n)
       show(n - 1)
       print(n * 10)


   show(2)
   ```
10. (2 marks) What do `m("abc")` and `m("")` return? Explain in one sentence what `m` does.
    ```python
    def m(text):
        if len(text) <= 1:
            return text
        return text[-1] + m(text[:-1])
    ```
11. (3 marks) This should count the items in a list without `len`. `length(["Gul"])` gives `None`, and `length(["Gul", "Bahar", "Spotty"])` crashes with a `TypeError`. Explain why, and write the fixed function.
    ```python
    def length(items):
        if items == []:
            return 0
        1 + length(items[1:])
    ```
12. (3 marks) Write a **recursive** function (no loops) `count_above(weights, limit)` that returns how many weights in the list are **more than** `limit`. Then write **three** `assert` tests, including the empty list. (Example: `count_above([42, 55, 38, 61], 50)` → 2.)

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-15\quiz\spelling.py`. Laila wants a spelling list that remembers her words.

    - **2 comment lines** at the top;
    - a function **`add_word(words, word)`** that strips the word and makes it small letters, then **raises** `ValueError` if it isn't all letters (`'g0at' must be letters only`) or is already in the list (`'sheep' is already in the list`). Otherwise it adds it to the list and returns it;
    - a **recursive** function **`total_letters(words)`** (no loops!) that returns the number of letters in all the words together;
    - at least **3 `assert` tests**, including one that checks `add_word` raises;
    - the main program: if `words.txt` exists, load its words (one per line) and print `Loaded 2 words.` (for example). Then ask for words until `done`. Each good word is **appended** to `words.txt` at once, with `Added: goat`; a bad one gets `Sorry, ...`. At the end, print the number of words and letters.

    Delete `words.txt` if it exists. Test with `sheep`, `Goat`, `sheep`, `g0at`, `done`:
    ```
    New word (or done): sheep
      Added: sheep
    New word (or done): Goat
      Added: goat
    New word (or done): sheep
      Sorry, 'sheep' is already in the list.
    New word (or done): g0at
      Sorry, 'g0at' must be letters only.
    New word (or done): done
    2 words, 9 letters. Shabash, Laila!
    ```
    Then run it again and type `done` straight away:
    ```
    Loaded 2 words.
    New word (or done): done
    2 words, 9 letters. Shabash, Laila!
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.
5. This was your **14th** weekly quiz. The marks plan counts your **best 12**. Look back at all 14 scores in PROGRESS.md: which two will you drop? What do the other twelve add up to?

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to the final week! |
| 16–20 | Good. Re-do the exercises you got wrong, and Day 1's call stack drawing |
| 11–15 | Re-read Day 1 (recursion) and Part 5 of Day 2 (stubs); re-do Sections A to C of Day 4 |
| 0–10 | Do Days 1 and 2 again, slowly, with stones on the table; then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 15** in the [Programming README](../README.md).
2. Upload `Week-15` and the `Flock-Manager` folder to GitHub, with clear commit messages.
3. Fifteenth stone in the bag.
4. Before next week: read `plan.txt` for the Flock Manager, and make sure the menu and all the flock tests still work. Next week starts with the evening count.

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md; worked out my best 12.
- [ ] Mistakes in my diaries.
- [ ] Week 15 ticked; uploaded to GitHub; fifteenth stone.
- [ ] Flock Manager plan read; tests still pass.

## Skill tip

**For "write the output" with recursion, draw the staircase.** Write each call one step to the right of the one that called it, going **down**. Write what it prints **before** the recursive call next to it on the way down. When you reach the base case, start coming back **up**, one step to the left each time, and write what each call prints **after** the recursive call. Read the output from top to bottom of your drawing. Question 9 takes thirty seconds this way, and no guessing.

## Study tip

**Revise by building.** For the final test, don't just read your notes. Pick one thing from each week (a `print` from Week 1, an `if` from Week 4, a loop from Week 5, a function from Week 7, a list, a string, a sort, a dictionary, a file, a `try`, a recursive function) and write a tiny program using it, from memory. If you get stuck, that's what to revise. Fifteen tiny programs are worth more than fifteen hours of reading.

---

## Connections: how today links to everything else

- **This week:** recursion, the call stack, decomposition, requirements, stubs, and the Flock Manager's foundation.
- **Week 3:** "plan first, code second", now for a real project. **Week 11:** binary search, now recursive.
- **Week 14:** tests that check `raise`, and "one rule, one place".
- **ICT Week 15:** computers and society; careers where planning and listening to users are the job.
- **Next week:** the last week. The Flock Manager finished and handed to Baba; the final test; and a letter you wrote to yourself in Week 8.

## End of Programming, Chapter 75

That evening, Zarak put the fifteenth stone in the green bag. One more week.

He went out to the gate, where Baba was waiting for the flock to come down from the hill, the stone bag in his hand as always.

"Sir Rahim read your requirement to the whole class," Zarak said. "*The stones stay.* He said it's the best one he's read in twenty years."

Baba snorted. "Twenty years, and nobody told him to count twice?"

The first sheep came round the corner of the path, old Grandma, slow and steady, and then the others behind her. Baba began to move stones from one hand to the other, one for each animal through the gate. Zarak counted with him, under his breath.

"...forty-four, forty-five, forty-six."

Gulgul came last, running on legs that agreed with each other now, and Baba dropped the last stone into his left hand.

"All home," he said.

"Baba, next week, the program will do the evening count. At the gate. Will you try it?"

Baba weighed the stones in his hand. "I'll try it," he said. "And I'll count with these. And if you and I and the machine all agree..." He shrugged, and almost smiled. "Then they're all home."

---

## A word for you

Fifteen stones. This week you learned that a big thing is made of small things: sometimes copies of itself, sometimes parts of a plan. You wrote functions that call themselves and know when to stop, and you planned a real program for a real person, starting with what **they** need. One week is left. It's not for learning anything new. It's for putting everything together, giving it away, and seeing how far you've come since `print(45)`. Rest well this weekend. You've earned it.
