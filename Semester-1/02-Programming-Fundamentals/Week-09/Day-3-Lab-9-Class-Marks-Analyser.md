# Programming Week 9, Day 3: Lab 9: The Class Marks Analyser (and Laila's Quiz)

**Type:** Lab (guided programs)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-09` folder, a copy of your `toolbox.py` (from Week 7) in that folder, notebook, a USB stick

---

## Hello, programmer

Two programs today, and both use **everything**: lists, parallel lists, loops, functions, validation, formatting.

1. **The class marks analyser:** type in a class's names and marks, and get a full report: a bar chart, the average, the highest and lowest (with names), who's above average, how many of each grade.
2. **Laila's sheep quiz:** ten questions in a random order, a score, a list of questions to practise, and "play again". A promise from Week 6, kept at last.

## Yesterday, today, tomorrow

- **Yesterday:** `insert`, `remove`, `pop`, `sort`, `sorted`; `range(len(...))`; parallel lists; lists in functions; `which-sheep.py`.
- **Today (Lab 9):** the marks analyser and Laila's quiz.
- **Tomorrow:** 25 practice exercises on lists.

## Our story: Laila's day (Programming, Chapter 43)

On Wednesday, Sir Rahim came into the lab with a sheet of paper.

"I mark forty quizzes every week," he said. "Then I spend an hour with a calculator: the average, the highest, the lowest, who needs help. Every week, the same hour." He put the sheet on Zarak's desk: six names and six marks, from an old class. "Write me a program that does the hour in a second. If it works, I'll use it."

Zarak looked at the sheet. Names and marks. Two lists, side by side.

"And sir? Can I finish something else first? I promised my cousin."

Sir Rahim raised an eyebrow. "The sheep questions?"

Zarak stared at him. "How do you know about the sheep questions?"

"Imran," said Sir Rahim. "Imran tells me everything." He smiled. "Finish your cousin's program first. A promise to a ten-year-old is more important than my calculator."

> **Big question for you:** Sir Rahim says a promise to a ten-year-old is more important than his own hour with the calculator. Why might a promise to a child matter so much? What does a child learn when a promise is kept, or broken? Is there a promise you've made that you still need to keep?

---

## Today's goals

1. Plan a bigger program in plain words before coding.
2. Read names and marks into **parallel lists** with a sentinel loop.
3. Write small functions that take lists: `average`, `names_above`, `count_grade`.
4. Find the **name** that goes with the highest and lowest mark, using `index`.
5. Line up text in columns with `:10`, and draw a bar chart with `"#" * n`.
6. Build Laila's quiz: shuffled questions, a list of wrong answers, and play again.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `top = marks.index(max(marks))` and `print(f"{names[i]:10} {marks[i]:3}")`

---

## Part 1: Plan the analyser (10 minutes)

In your notebook, in plain words:

```
read names and marks until "done" (each mark checked 0 to 100)
if nobody was entered: say so, stop
for each student: print name, mark, grade, and a bar of # (one # per 10 marks)
print how many students
print the average
print the highest mark and WHO got it
print the lowest mark and WHO got it
print the names of everyone above average
print how many A, B, C and F
print the marks from highest to lowest
```

Every line in this plan is something you already know how to do. That's what planning shows you.

---

## Part 2: The functions (25 minutes)

Save as `Programming\Week-09\marks-analyser.py`. Start with the tools. Write them, then **test each one in the Shell** (F5, then call it) before going on.

```python
# marks-analyser.py: a report on a class's marks
# Written by Zarak, Week 9


def ask_mark(name):
    """Ask for this student's mark until it's from 0 to 100. Return it."""
    mark = int(input(f"  Mark for {name}: "))
    while mark < 0 or mark > 100:
        print("  Please type a mark from 0 to 100.")
        mark = int(input(f"  Mark for {name}: "))
    return mark


def grade(mark):
    """Return the letter grade for a mark."""
    if mark >= 80:
        return "A"
    elif mark >= 65:
        return "B"
    elif mark >= 50:
        return "C"
    else:
        return "F"


def average(numbers):
    """Return the average of a list of numbers (not empty)."""
    return sum(numbers) / len(numbers)


def names_above(names, marks, limit):
    """Return a new list of the names whose mark is above limit."""
    result = []
    for i in range(len(marks)):
        if marks[i] > limit:
            result.append(names[i])
    return result


def count_grade(marks, letter):
    """Return how many marks get this letter grade."""
    count = 0
    for mark in marks:
        if grade(mark) == letter:
            count += 1
    return count
```

Shell tests:

| Call | Expected |
|---|---|
| `grade(80)`, `grade(79)`, `grade(50)`, `grade(49)` | `'A'`, `'B'`, `'C'`, `'F'` |
| `average([70, 80, 90])` | `80.0` |
| `names_above(["A", "B", "C"], [50, 90, 70], 60)` | `['B', 'C']` |
| `count_grade([85, 90, 45, 81], "A")` | `3` |

Look at `names_above`: it loops over the **indexes**, checks the **mark** at `i`, and appends the **name** at `i`. That's parallel lists at work. And `count_grade` uses `grade`: a tool made from a tool.

---

## Part 3: Reading the class (10 minutes)

Add the main program, under the functions:

```python
# ----- 1. Read the class -----
names = []
marks = []

name = input("Student name (or 'done'): ")
while name != "done":
    names.append(name)
    marks.append(ask_mark(name))
    name = input("Student name (or 'done'): ")
```

Notice: we append the name and its mark **at the same time**, so the two lists always stay in step. `marks.append(ask_mark(name))`: the function returns a valid mark, and it goes straight into the list.

Add `print(names)` and `print(marks)` for now, run it with two or three students, check the lists, then delete those two lines.

---

## Part 4: The report (30 minutes)

```python
# ----- 2. The report -----
if len(marks) == 0:
    print("No students entered.")
else:
    avg = average(marks)
    top = marks.index(max(marks))
    bottom = marks.index(min(marks))

    print()
    print("=" * 32)
    print("        CLASS MARKS REPORT")
    print("=" * 32)
    for i in range(len(names)):
        bar = "#" * (marks[i] // 10)
        print(f"{names[i]:10} {marks[i]:3} {grade(marks[i])}  {bar}")
    print("-" * 32)
    print(f"Students: {len(marks)}")
    print(f"Average:  {avg:.1f}")
    print(f"Highest:  {marks[top]} ({names[top]})")
    print(f"Lowest:   {marks[bottom]} ({names[bottom]})")
    print(f"Above average: {names_above(names, marks, avg)}")
    for letter in "ABCF":
        print(f"Grade {letter}: {count_grade(marks, letter)}")
    print(f"Marks, highest first: {sorted(marks, reverse=True)}")
```

### Three new tricks

1. **Who got the highest?** `max(marks)` gives the highest mark, 94. `marks.index(94)` gives its **position**, 1. And `names[1]` is the name at that position. All in one line: `top = marks.index(max(marks))`.
2. **Columns of text:** `f"{names[i]:10}"` gives the name **10 spaces wide**, with spaces added on the right. Last week, `:4` lined up **numbers** on the right; for **text**, Python lines it up on the left. So every mark starts in the same column, however long the name.
3. **A bar chart in one line:** `"#" * (marks[i] // 10)`: one `#` for every 10 marks. 82 → 8 `#`s.

### Test it with Sir Rahim's sheet

| Name | Imran | Zarak | Sana | Bilal | Hina | Asad |
|---|---|---|---|---|---|---|
| Mark | 82 | 94 | 67 | 45 | 73 | 58 |

(Type 145 for Bilal first, to test the validation, then 45.)

```
================================
        CLASS MARKS REPORT
================================
Imran       82 A  ########
Zarak       94 A  #########
Sana        67 B  ######
Bilal       45 F  ####
Hina        73 B  #######
Asad        58 C  #####
--------------------------------
Students: 6
Average:  69.8
Highest:  94 (Zarak)
Lowest:   45 (Bilal)
Above average: ['Imran', 'Zarak', 'Hina']
Grade A: 2
Grade B: 2
Grade C: 1
Grade F: 1
Marks, highest first: [94, 82, 73, 67, 58, 45]
```

Then test with `done` straight away: `No students entered.` No crash.

> 💭 **Pause and think:** Look at the last line: the marks are sorted, but the **names** aren't with them any more. Sorting one parallel list breaks the link with the other. How would you print the names in order of marks? (It's harder than it looks! One of today's challenges tries it. Week 12 gives you a much better way.)

---

## Part 5: Laila's sheep quiz (30 minutes)

Copy `toolbox.py` from `Week-07` into `Week-09`. Then save as `Programming\Week-09\laila-quiz.py`:

```python
# laila-quiz.py: Laila's random sheep questions, at last
# Written by Zarak (questions by Laila), Week 9

import random
from toolbox import ask_yes_no

QUESTIONS = [
    "How many legs do 7 sheep have?",
    "Baba has 45 animals. 12 are goats. How many are sheep?",
    "A sheep eats 2 kg of grass a day. How many kg in a week?",
    "5 pens with 6 sheep in each. How many sheep?",
    "30 lambs are shared equally between 3 farmers. How many each?",
    "A sheep has 2 ears. How many ears do 9 sheep have?",
    "Baba had 40 sheep. 6 lambs were born. How many now?",
    "Each sheep gives 3 kg of wool. How many kg from 8 sheep?",
    "50 sheep went out. 7 are missing. How many came home?",
    "4 sheep cost Rs 100000. How many rupees for 1 sheep?",
]
ANSWERS = [28, 33, 14, 30, 10, 18, 46, 24, 43, 25000]


def play(questions, answers):
    """Ask every question once, in a random order.
    Return a list of the indexes of the questions answered wrongly."""
    order = list(range(len(questions)))
    random.shuffle(order)
    wrong = []
    number = 1
    for i in order:
        reply = int(input(f"Q{number}. {questions[i]} "))
        if reply == answers[i]:
            print("  Correct! Shabash!")
        else:
            print(f"  Not quite. The answer is {answers[i]}.")
            wrong.append(i)
        number += 1
    return wrong


# ----- Main program -----
print("LAILA'S SHEEP QUIZ")
print(f"{len(QUESTIONS)} questions, in a different order every time.")
print()

while True:
    wrong = play(QUESTIONS, ANSWERS)
    score = len(QUESTIONS) - len(wrong)
    print()
    print(f"You got {score} out of {len(QUESTIONS)}.")
    if len(wrong) == 0:
        print("PERFECT! Every sheep is home!")
    else:
        print("Practise these:")
        for i in wrong:
            print(f"  {QUESTIONS[i]} -> {ANSWERS[i]}")
    print()
    if not ask_yes_no("Play again?"):
        break

print("Khuda hafiz, Laila!")
```

Look at how it's built:

- The two lists are **constants** (CAPITALS): the questions never change while the program runs.
- `play` returns a **list**: the indexes of the wrong answers. From that one list, the main program gets the score (`10 - len(wrong)`) **and** the questions to practise.
- `number` counts Q1, Q2, Q3... in the order they're **asked**, even though `i` jumps around.
- A docstring can be more than one line, as long as it's inside the triple quotes.

Play it twice. Get some wrong on purpose. Check that "Practise these" shows exactly those questions, with the right answers.

---

## Part 6: Back up (5 minutes)

Save everything. Copy `Week-09` to your USB.

---

## Extension challenges

1. **Pass mark.** Add `count_passed(marks)` to the analyser (C or better), and print the pass rate as a percentage: `Passed: 5 of 6 (83.3%)`.
2. **Names in order.** Print the students from highest to lowest mark, **with** their names. (Hint: make a copy of both lists. Repeatedly find the index of the `max` in the copy of marks, print that name and mark, then `pop` that index from **both** copies. Stop when the copies are empty.)
3. **Laila's levels.** Add a second pair of lists, `HARD_QUESTIONS` and `HARD_ANSWERS`. At the start, ask "Easy or hard?" and pass the right pair to `play`. (Notice you don't need to change `play` at all!)
4. **Only the wrong ones.** After a round, if some answers were wrong, offer: "Try just the ones you got wrong?" Build two **new** lists from `wrong`, and call `play` with them.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Plan written in plain words before coding |
| 2 | `ask_mark`, `grade`, `average`, `names_above`, `count_grade`: each with a docstring, each tested in the Shell |
| 1 | Names and marks read into parallel lists; mark validated; lists stay in step |
| 3 | Report exactly right for Sir Rahim's sheet: table with bars, average, highest/lowest **with names**, above average, grade counts, sorted marks |
| 1 | `No students entered.` when `done` is first; no crash |
| 2 | Laila's quiz: shuffled, correct score, "Practise these" right, play again works |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Plan for the analyser written first.
- [ ] Five functions written and tested in the Shell.
- [ ] Analyser gives the exact report for Sir Rahim's sheet; validation and empty class tested.
- [ ] `laila-quiz.py` works; "Practise these" checked.
- [ ] Backed up.
- [ ] (Extra) At least one challenge.

## Skill tip

**Keep parallel lists in step: change them together, on neighbouring lines.** Every time you `append`, `insert`, `pop` or `remove` on one list, do the same to the other **on the very next line**. Never sort just one. If you find yourself needing to, that's the sign you need a better structure (Week 12).

## Study tip

**Make it for a real person, and watch them use it.** Give Laila's quiz (or any program) to someone who isn't a programmer, and watch, without helping. Where do they get confused? What do they type that you didn't expect? Ten minutes of watching a real user teaches you more about your program than an hour of testing it yourself.

---

## Connections: how today links to everything else

- **Days 1 and 2:** every list tool, used in two real programs.
- **Week 4:** `grade` again; **Week 5:** sentinel loops and validation; **Week 7:** functions, docstrings, `import` from your toolbox.
- **ICT Week 9:** spreadsheets. The analyser does what a spreadsheet's `AVERAGE`, `MAX`, `MIN` and `COUNTIF` do, but now you know how they work inside.
- **Week 11:** sorting and searching, written by you.
- **Week 12:** dictionaries: keep each name **with** its mark, so sorting never breaks the link.
- **Week 13:** save the class to a **file**, so you don't type it again every week.

## End of Programming, Chapter 43

On Saturday, Zarak gave Laila the laptop.

`LAILA'S SHEEP QUIZ`
`10 questions, in a different order every time.`

She read the first question, and her face changed. "That's **my** question. That's my handwriting question!"

"They're all yours."

She played. She got 9 out of 10: she'd said a sheep has 2 ears, so 9 sheep have 19 ears, and then laughed so hard at herself that she fell off the chair. "Practise these!" she read out, in a deep, serious voice, like a teacher. She played again. 10 out of 10. `PERFECT! Every sheep is home!`

Then she went to her school bag and took out the old note. *ZARAK PROMISED. RANDOM QUESTIONS. ABOUT SHEEP.* And, under it, in her own pencil: *Half done.*

She took the pencil, crossed out *Half done*, and wrote, in big letters: **DONE.**

She gave the note back to Zarak. "You can keep it now."

He put it inside the cover of his Programming notebook, next to the list of forty-five names.

On Monday, he gave Sir Rahim the marks analyser. Sir Rahim ran it on that week's forty quizzes. It took four minutes to type in the marks, and less than a second for the report.

"Fifty-six minutes," said Sir Rahim. "You've given me fifty-six minutes every week." He looked at the report for a while. "I'll use them to help the ones at the bottom of this list."

---

## A word for you

Today you built two programs for two real people: a teacher and a ten-year-old. One saves an hour of work every week; the other makes a child laugh and learn her times tables. Both use the same ideas: lists, loops and functions. That's the beautiful thing about programming. The same tools can serve completely different people. Keep asking: who could I make something for?
