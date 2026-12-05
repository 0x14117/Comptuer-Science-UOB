# Programming Week 15, Day 2: Decomposition: Planning a Big Program

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-15` folder, your `toolbox.py`, notebook, a pen, a big sheet of paper

---

## Hello again, my friend

Tomorrow you start the biggest program you've ever written. If you sit down tomorrow and just start typing, you'll be lost by the tenth function. Today you learn what real programmers do **before** they type: they break the big problem into small ones, decide what data to keep and where, draw a plan, and build the program from the top down, one small, tested piece at a time. Today is a day for paper as much as for Thonny.

## Yesterday, today, tomorrow

- **Yesterday:** recursion: a big problem as one small step plus a smaller copy of itself.
- **Today:** **decomposition**; **requirements**; **top-down design** and **stepwise refinement**; a **structure chart**; **data design**; **stubs**; the order to build in; a worked example: Miss Saima's times-table test.
- **Tomorrow (Lab 15):** you interview Baba, plan the **Flock Manager**, and build its first working part.

## Our story: One brick (Programming, Chapter 72)

On Tuesday after class, Zarak walked to the edge of the village, where Mamu Sher Khan was building a house for the Yousafzai family.

It was only half a house. Two walls stood up to Zarak's shoulder, and the rest was a rectangle of stones in the ground, with string pulled tight between wooden pegs. Mamu was on his knees, laying bricks along the string.

"Mamu," said Zarak, "how do you build a whole house?"

Mamu didn't look up. "I don't."

"But you're building one."

"I'm laying a brick." He tapped it down with the handle of his trowel, checked it with his plumb line, and reached for the next one. "Then another one. Nobody builds a house, Zarak. A house is too big for any man. You build a wall. A wall is too big too. So you build one row. And a row is bricks."

He sat back on his heels and wiped his hands. "But you can't **start** with a brick. If you start with a brick, you get a wall in the wrong place, and a door nobody can use." He pulled a folded paper out of his shirt pocket and opened it on his knee: a drawing, in pencil, of the house from above. Four rooms. A door. Windows, marked with crosses. Numbers along every wall.

"First I sat with Yousaf Sahib and his wife for two evenings. What do you need? How many children? Where does the sun come in the morning? Where do the goats go? Then I drew this. Then I made the foundation, the part nobody sees. Then the walls. One row at a time, and every row checked." He folded the paper again. "The plan is from the top: the whole house, then the rooms, then the walls. The building is from the bottom: one brick."

Zarak looked at the half-house for a long time.

"Mamu, I have to build a program for Baba. It's too big. I don't know where to start."

Mamu laughed. "Then don't start with a brick. Start with Baba. Sit with him for two evenings."

> **Big question for you:** Mamu says the plan goes from the top down (the whole house, then rooms, then walls), but the building goes from the bottom up (one brick at a time). Think of something big you want to do in your life: a degree, a business, a house. What would its "plan from the top" look like? And what's the first "brick" you could lay this week?

---

## Today's goals

1. Explain **decomposition**, and why big programs need a plan before code.
2. Find a program's **requirements** by asking the user, and sort them into **must have** and **nice to have**.
3. Break a problem down with **top-down design**, and draw a **structure chart**.
4. Decide the program's **data**: what it keeps, in what shape, in which files.
5. Write a program as **stubs** first, so it runs from the very first day.
6. Choose a sensible **order** to build and test the parts.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `"""Return each child's best score."""` and `pass`

---

## Part 1: Why plan?

Think back to Uncle's stock manager. In Week 12, it was one file with a menu. In Week 13, it learned to save. In Week 14, you had to **split** it into `shop_tools.py` and `stock.py` so it could be tested, and change `load_stock` to return two things. Every week, you changed things that were already working. That's normal for a program that grows. But for a program you **plan** from the start, you can put the walls in the right place the first time.

**Decomposition** **[N1]** means breaking a big problem into smaller parts, each simple enough to solve on its own. You've done it already, without the name: every function you wrote was one part of a bigger program. Today you do it **on purpose**, before you start.

A plan for a program has four pieces. You'll make all four for Baba tomorrow:

| Piece | Question it answers | Mamu's house |
|---|---|---|
| **Requirements** | What does the user need? | two evenings with Yousaf Sahib |
| **Structure chart** | What are the parts, and which part uses which? | the drawing: rooms, doors, windows |
| **Data design** | What do we keep, in what shape, and where? | the foundation |
| **Build order** | What do we build first, and how do we check it? | one row at a time, each one checked |

---

## Part 2: Requirements: start with the user

**Requirements** **[N2]** are what the program must do, in the **user's** words, not in Python. You find them by **asking** and **listening**, like Mamu's two evenings.

Our worked example today: Laila's teacher, **Miss Saima**, has a times-table chart on her classroom wall (you heard about it in Week 6). She asks Zarak: "Can your computer test my children on their tables, and tell me how they're doing?"

Zarak asks her questions, and writes down the answers:

- **Who** will use it? *Me, on the school's one computer, with one child at a time next to me.*
- **What** should happen? *A child sits down. I type their name and choose a table. It asks them ten questions. It tells them their score.*
- **What** should it remember? *Every test. I want to see who's improving.*
- **What** should it show you? *Each child's best score. And how the class is doing overall.*
- **What** could go wrong? *Children press the wrong keys all the time! And sometimes the power goes.*

Now turn the answers into a numbered list, and sort them:

**Must have** (it's useless without these):
1. Type a child's name and choose a table from 2 to 12.
2. Ask 10 questions from that table, one at a time, and say if each answer is right.
3. Give the score out of 10.
4. Save every test in a file, straight away (power cuts!).
5. Show each child's best score, and the class average.
6. Never crash, whatever a child types.

**Nice to have** (if there's time):
7. Show one child's scores over time, to see if they're improving.
8. Mixed tables: questions from several tables at once.

The **must haves** are your project. The **nice to haves** are your extensions. A program that does all six **must haves** well is far better than one that does all eight badly. (Uncle would agree: a shop that's open, with the important things on the shelf, beats a shop that's always "nearly ready".)

> 💭 **Pause and think:** Number 6, "never crash", came from the question "what could go wrong?" Users rarely say it, because they don't imagine it. Who should think about what could go wrong: the user, or the programmer? Why?

---

## Part 3: Top-down design and the structure chart

Now break the program down, starting from the **top**. This is called **top-down design** **[N3]**, and breaking each part down again and again is called **stepwise refinement** **[N4]**.

**Level 0:** the whole program, in one sentence.
> Times-table test: test children on their tables, and remember the scores.

**Level 1:** the main parts. Look at the **must haves**: there are two big jobs (giving a test, and reporting), and something to keep them apart (a menu).

**Level 2:** break each part down until every piece is **one small job** you could write as **one function**:

- Give a test → ask for the name and table → ask 10 questions (each: make a question, ask it, check it) → save the score.
- Report → load all the scores → find each child's best → work out the average.

Now draw it as a **structure chart** **[N5]**: a tree, with the whole program at the top, and each box using the boxes under it.

```
                       times-test.py (the menu)
                                 |
           +---------------------+---------------------+
           |                                           |
      give a test                                 class report
           |                                           |
   +-------+---------+-------------+          +--------+--------+
   |       |         |             |          |                 |
ask the  ask the  give_test    save_score  load_scores    class_report
 name    table       |
          (ask_    ask_answer
          number)   (x 10)
```

Each box at the bottom is a **function**. Each function is small enough to write, and to **test**, on its own. And look: `ask_number` is already in your toolbox. Some of your bricks are already made!

The chart looks like a family tree, and like yesterday's lesson: the big job is made of smaller jobs, which are made of smaller jobs, down to jobs so small that the answer is obvious. That's the "base case" of planning: **stop breaking it down when each part is one function you know how to write.**

---

## Part 4: Data design: the foundation

Next: what does the program **remember**, and in what **shape**? Get this wrong, and you'll rebuild the walls later (remember Week 12, when parallel lists became a dictionary?).

Ask three questions:

| Question | Miss Saima's program |
|---|---|
| What must be **kept** after the program closes? | every test: who, which table, what score |
| What **file**, and what does one line look like? | `scores.csv`, header `name,table,score`; a line like `Laila,7,9` |
| What **shape** in Python while it runs? | a list of `[name, table, score]`, like the sales log in Week 13 |

Write the file's design down **exactly**, with an example:

```
name,table,score
Laila,7,9
Laila,8,6
Gul,7,10
```

Every function that reads or writes this file now agrees on what it looks like. Like Mamu's numbers along every wall, there's nothing left to argue about.

---

## Part 5: Stubs: a program that runs from day one

Here's the most useful trick of the day. Before writing **any** real function, write **all** of them as **stubs** **[N6]**: the `def` line, the docstring (what it **will** do), and almost nothing inside, just enough to return something sensible.

Save as `Programming\Week-15\times-test.py`:

```python
# times-test.py: Miss Saima's times-table test, version 0: the skeleton
# Written by Zarak, Week 15

import random
from toolbox import ask_number

SCORES_FILE = "scores.csv"
QUESTIONS = 10


def ask_answer(a, b):
    """Ask 'a x b = ?' until a whole number is typed; return True if it's right."""
    print(f"  (ask_answer {a} x {b}: coming soon)")
    return True


def give_test(name, table):
    """Give one child QUESTIONS questions from one table; return the score."""
    print(f"  (give_test for {name}, table {table}: coming soon)")
    return 0


def save_score(filename, name, table, score):
    """Add one line to the scores file: name,table,score."""
    pass


def load_scores(filename):
    """Return every score in the file as a list of [name, table, score]."""
    return []


def class_report(scores):
    """Print each child's best score, and the class average."""
    print("  (class_report: coming soon)")


# ----- Main program -----
while True:
    print()
    print("1. Give a test   2. Class report   3. Close")
    choice = input("Choice: ").strip()
    if choice == "1":
        name = input("Child's name: ").strip().title()
        table = ask_number("Which table (2 to 12)? ", 2, 12)
        score = give_test(name, table)
        save_score(SCORES_FILE, name, table, score)
        print(f"{name}: {score} out of {QUESTIONS}")
    elif choice == "2":
        class_report(load_scores(SCORES_FILE))
    elif choice == "3":
        print("Khuda hafiz, Miss Saima!")
        break
    else:
        print("Please choose 1, 2 or 3.")
```

(Copy `toolbox.py` from Week 14 into your `Week-15` folder first.) Run it. Choose 1, type `laila` and `7`, then choose 2, then 3:

```
Choice: 1
Child's name: laila
Which table (2 to 12)? 7
  (give_test for Laila, table 7: coming soon)
Laila: 0 out of 10
```

It does nothing useful yet, but it **runs**. The menu works, the names are right, the pieces fit together. Now you **replace** one stub at a time with the real function, and after each one, the program still runs. You're never more than one function away from a working program.

Stubs are Mamu's string between the pegs: before a single brick, you can see where every wall will go.

---

## Part 6: Fill in the stubs, one at a time

Which first? A good order:

1. **The data first:** `save_score` and `load_scores`, because everything else depends on them. Test them with a **round trip** (Week 13): save three scores, load them, check they're the same.
2. **The simplest feature** next, the one that gives the user something useful soonest: `ask_answer`, then `give_test`.
3. **Reports** last, because they need data to report on.

After **each** function: run its tests, run the program, and upload to GitHub. Build a little, test a little, save a little. Here are two of them filled in:

```python
def save_score(filename, name, table, score):
    """Add one line to the scores file: name,table,score."""
    if not os.path.exists(filename):
        with open(filename, "w") as f:
            f.write("name,table,score\n")
    with open(filename, "a") as f:
        f.write(f"{name},{table},{score}\n")


def ask_answer(a, b):
    """Ask 'a x b = ?' until a whole number is typed; return True if it's right."""
    while True:
        text = input(f"  {a} x {b} = ").strip()
        try:
            answer = int(text)
        except ValueError:
            print("  Please type a number.")
            continue
        if answer == a * b:
            print("  Shabash!")
            return True
        print(f"  Not quite: {a} x {b} = {a * b}")
        return False
```

(Add `import os` at the top for `save_score`.) Notice: a typing mistake (`7O`) asks again, but a **wrong answer** (`54`) is a real answer, and counts as wrong. That's the requirement: the program never crashes, but it doesn't cheat for the child either.

You'll fill in the others (`give_test`, `load_scores`, `class_report`) on Day 4.

> 💭 **Pause and think:** With stubs, the program always runs, and every day it does a little more. Without stubs, nothing runs until **everything** is written, and then a hundred mistakes appear at once. Which would you rather debug? Which would you rather show Miss Saima after one week?

---

## Part 7: The parts of a bigger program

From Lab 14, you know that a program with tests should be in **three** files. For a big project, that's the standard shape:

| File | What's in it | Rule |
|---|---|---|
| `times_tools.py` | the functions (the tools) | no `input` at the top level, no menu: just `def`s and constants |
| `times-test.py` | the main program: the menu | short: it **calls** the tools |
| `test_times_tools.py` | the tests | uses its **own** test files, never the real data |

And two more habits for a project that lasts weeks:

- **A plan file.** Keep your requirements, structure chart and data design in a text file, `plan.txt`, next to the code. When you're lost, read it. When you change your mind, change it.
- **GitHub after every working piece**, with a clear message: `Add save_score and load_scores, with tests`. If tomorrow's change breaks everything, yesterday's version is safe.

---

## Summary (read twice)

- **Decomposition:** break a big problem into small parts, each simple enough to solve and test alone.
- **Requirements** come from the **user**: ask who, what, what to remember, what to show, what could go wrong. Sort them into **must have** and **nice to have**.
- **Top-down design:** one sentence → main parts → smaller parts, until each part is **one function** (stepwise refinement). Draw it as a **structure chart**.
- **Data design:** what's kept, in which file, one line exactly, and its shape in Python. Decide it **early**.
- **Stubs:** every function with its docstring and a placeholder, so the program runs from day one. Replace them one at a time.
- **Build order:** data first (with a round-trip test), then the simplest useful feature, then reports. Test and upload after each.
- Three files: tools, main program, tests. Plus `plan.txt`.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote Miss Saima's requirements, sorted into must have and nice to have.
- [ ] Drew the structure chart for `times-test.py` on paper, myself.
- [ ] Wrote the data design for `scores.csv`, with an example.
- [ ] Ran the stub version of `times-test.py`: it works, and does nothing useful yet.
- [ ] Filled in `save_score` and `ask_answer`; tried `7O` and a wrong answer.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**If you can't name it, you can't build it.** When you break a problem down, give every box in your structure chart a function name **and** a one-line docstring before writing any code: `load_scores`: "Return every score in the file as a list of [name, table, score]." If you can't write that one line, the box isn't clear yet: break it down further, or ask the user again. A clear docstring is half the function.

## Study tip

**Plan on paper, away from the computer.** Requirements, structure charts and data design are best done with a pencil, where crossing out is easy and nothing distracts you. Mamu draws his houses on paper, not on bricks. Do the same tomorrow: sit with Baba (or whoever your user is), with a notebook, **not** a laptop. People talk more freely to someone writing than to someone typing.

---

## Revision questions

1. What is decomposition? Give an example from outside programming.
2. What are requirements, and where do they come from? What's the difference between "must have" and "nice to have"?
3. What is top-down design? When do you stop breaking a part down?
4. What is a structure chart? Draw one for a program that asks for 5 marks, and prints the average and the grade.
5. Why should you decide the data design early? What went wrong in Week 9 that dictionaries fixed in Week 12?
6. What is a stub? Write a stub for `best_score(scores, name)`, which will return a child's best score.
7. In what order would you build Miss Saima's program, and why?

## Homework

1. **Plan, don't code.** Choose one of these, and write its requirements (with must have / nice to have), a structure chart, and its data design (the file, with three example lines): (a) Uncle's **repair book** (Week 10), which records every phone that comes in for repair, the job, the price, and whether it's been collected; (b) a **library** for Laila's class, which records who borrowed which book, and which books are late; (c) Bibi's **kitchen stock**: flour, rice, ghee, sugar, and what to buy at the bazaar.
2. **Stub it.** Write your plan from Homework 1 as a program of stubs with a working menu. It must run, choose every option, and close, without doing anything useful yet. Upload it to GitHub: `Add plan and skeleton for ...`.

---

## Connections: how today links to everything else

- **Week 3:** "plan first, code second" with pseudocode and flowcharts. Today's plan is the same idea, for a program fifty times bigger.
- **Week 7:** functions and your own module. **Week 12:** choosing the right shape for data (a dictionary, not parallel lists).
- **Week 13:** files, CSV, the round trip. **Week 14:** splitting a program into tools, main and tests; never crash.
- **Yesterday:** recursion: the same "big problem = smaller problems" thinking.
- **ICT Week 15:** careers in IT. Systems analysts and software engineers spend much of their day doing exactly what you did today: asking, listening, and planning.
- **Tomorrow (Lab 15):** the Flock Manager's plan, and its first working part.

## End of Programming, Chapter 72

That evening, Zarak didn't open the laptop.

He made tea, took two cups out to the charpai where Baba was sitting, and opened his notebook on his knee, like Mamu with his drawing.

"Baba. If a machine could help you with the flock, what would you want it to do?"

Baba looked at the notebook, then at Zarak. "You're asking me?"

"You're the shepherd."

Baba drank his tea slowly. For a long time, he didn't say anything, and Zarak didn't either. Mamu had said two evenings, not two minutes.

"In the evening," Baba said at last, "when they come through the gate, I want to know who is missing. By name. Not 'one missing'. **Who.**"

Zarak wrote it down. **1. Who is missing, by name.**

"And I want it to remember. If Torn Ear goes missing three times in a month, she's getting old, or she's found a new place to graze, and I need to know which."

**2. Remember every evening. 3. Who goes missing most.**

"When a lamb is born, it should know. When I sell one at Eid, it should know."

**4. Add a lamb. 5. Take away one that's sold.**

Baba put down his cup. "And it must never, never tell me 'all home' when one is on the hill."

Zarak underlined that one twice. **6. NEVER say all home when one is missing.**

"Is that enough for one evening?" asked Baba.

"Yes, Baba." Zarak closed the notebook. "Mamu says two evenings. Can we do another one tomorrow?"

Baba nodded, and for the first time, he looked almost pleased to be asked.

---

## A word for you before you sleep

Today you learned that the most important part of building something big happens **before** you build: listening to the person you're building for, breaking the job into pieces you can manage, deciding the foundation, and putting up the string before the bricks. It's slower at the start, and much faster at the end. And it's not only for programs. Every big thing you'll ever do, your degree included, is a plan from the top, built one brick at a time.

---

## Notes (hard words explained)

- **[N1] Decomposition:** breaking a big problem into smaller parts, each simple enough to understand, solve and test on its own.
- **[N2] Requirements:** the list of what a program must do, written in the user's words. Found by asking and listening to the user.
- **[N3] Top-down design:** planning a program by starting with the whole thing, then breaking it into main parts, then breaking those into smaller parts.
- **[N4] Stepwise refinement:** breaking each part down again and again, one step at a time, until every piece is small enough to write as one function.
- **[N5] Structure chart:** a drawing, like a family tree, showing a program's parts and which part uses which. The whole program is at the top, the smallest functions at the bottom.
- **[N6] Stub:** a function that is written with its name, parameters and docstring, but only a placeholder inside, so the rest of the program can run before it's finished.
- **Round trip:** saving data to a file and loading it back, to check you get exactly the same data.
