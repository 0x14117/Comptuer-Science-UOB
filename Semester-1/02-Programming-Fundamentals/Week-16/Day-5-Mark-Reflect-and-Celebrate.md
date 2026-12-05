# Programming Week 16, Day 5: Mark, Reflect and Celebrate

**Type:** Marking, reflection and celebration
**Time:** about 2 hours
**You need:** your final test paper, [Answers.md](Answers.md), a different-coloured pen, Thonny, your [PROGRESS.md](../../../PROGRESS.md), and the green bag

---

## Hello, my friend

This is the last day of Programming Fundamentals. Today you mark your final test, work out your final mark for the whole course (with a program, of course), look back at how far you've come, write a note to the person who'll start Semester 2, and put the last stone in the bag. Then you rest. You've earned it.

## Yesterday, today, tomorrow

- **Yesterday:** the final test, and a letter from your Week 8 self.
- **Today:** mark the test; `final-grade.py`; looking back; a note for Semester 2; the sixteenth stone.
- **Tomorrow:** a holiday. Then Semester 2.

## Step 0: Typing: the final measurement (10 minutes)

Do one last typing test on **keybr.com** (or the test you've used all semester). Write your speed in PROGRESS.md, next to your speed from Week 1. Then type this, once, slowly, and save it as `last-line.py`:

```python
print("Sixteen weeks ago I typed print(45). Today I built the Flock Manager.")
```

Run it.

---

## Part 1: Mark your final test (30 minutes)

1. Open [Answers.md](Answers.md), section **Day 4: Final test answers**. Mark your paper with a different colour. Be strict and fair, exactly like the mark schemes.
2. For Section D, run your programs with the test inputs **and** the extra edges in the mark scheme.
3. Add it up: ______ / 50. Your final test mark out of 25 is that ÷ 2: ______ / 25.
4. For every lost mark, write one line in your bug diary: what you did, what was right, and **why** you think it happened (rushed? didn't trace? never really understood it?).

> 💭 **Pause and think:** Look at the questions you lost marks on. Are they mostly from the same few weeks? Compare them with your midterm mistakes and your weak posts list. Do the same weak posts keep coming back? Those are what to revise over the holiday, before Semester 2 builds on them.

---

## Part 2: Your final mark, with Python (30 minutes)

In ICT you worked out your final grade in a spreadsheet. Here, you'll write a program for it. It uses lists, `sorted`, slices, functions, constants and tests: Weeks 3 to 14 in thirty lines.

The marks plan (README, part F):

| Part | Marks | How |
|---|---|---|
| Weekly quizzes | 15 | your **best 12** of 14 quizzes (each /20), scaled to 15 |
| Labs and practice | 25 | all 14 practice scores (/25) and all 14 lab marks (/10), added together, scaled to 25 |
| Midterm | 20 | your midterm /50, scaled to 20 |
| Final project | 15 | your project mark /15 (Day 2) |
| Final test | 25 | today's mark /50, scaled to 25 |

Save as `Programming\Week-16\final-grade.py`, and type **your own** scores from PROGRESS.md into the lists at the top. (Zarak's are shown.)

```python
# final-grade.py: my final mark for Programming Fundamentals
# Written by Zarak, Week 16

# ----- My scores (type your own, from PROGRESS.md) -----
QUIZZES = [18, 17, 19, 16, 20, 18, 17, 19, 18, 16, 19, 20, 18, 19]     # 14 quizzes, each /20
PRACTICE = [22, 23, 21, 24, 22, 20, 23, 21, 22, 23, 20, 22, 21, 23]    # 14 practice days, each /25
LABS = [9, 9, 10, 8, 9, 9, 10, 9, 8, 9, 10, 9, 9, 10]                  # 14 labs, each /10
MIDTERM = 47        # out of 50
PROJECT = 14        # out of 15
FINAL = 45          # out of 50

# ----- The marks plan (README, part F) -----
BEST_QUIZZES = 12


def best_of(scores, how_many):
    """Return the total of the how_many best scores."""
    best = sorted(scores, reverse=True)
    return sum(best[:how_many])


def scaled(got, out_of, worth):
    """Turn got-out-of-out_of into a mark out of worth."""
    return got / out_of * worth


def letter_grade(total):
    """Return the letter for a total out of 100. Check the biggest first!"""
    if total >= 80:
        return "A"
    elif total >= 65:
        return "B"
    elif total >= 50:
        return "C"
    else:
        return "F"


# ----- Tests -----
assert best_of([5, 9, 7, 1], 2) == 16
assert best_of([5], 3) == 5, "fewer scores than asked for"
assert round(scaled(47, 50, 20), 1) == 18.8, "floats: compare after rounding"
assert scaled(0, 50, 20) == 0
assert letter_grade(85) == "A", "Miss Nadia's test!"
assert letter_grade(80) == "A"
assert letter_grade(79.9) == "B"
assert letter_grade(65) == "B"
assert letter_grade(50) == "C"
assert letter_grade(49.9) == "F"

# ----- Work it out -----
assert len(QUIZZES) == 14 and len(PRACTICE) == 14 and len(LABS) == 14, "14 of each!"

quiz_mark = scaled(best_of(QUIZZES, BEST_QUIZZES), BEST_QUIZZES * 20, 15)
work_mark = scaled(sum(PRACTICE) + sum(LABS), 14 * 25 + 14 * 10, 25)
midterm_mark = scaled(MIDTERM, 50, 20)
final_mark = scaled(FINAL, 50, 25)
total = quiz_mark + work_mark + midterm_mark + PROJECT + final_mark

print("PROGRAMMING FUNDAMENTALS: MY FINAL MARK")
print(f"  Quizzes (best {BEST_QUIZZES} of 14)  {quiz_mark:5.1f} / 15")
print(f"  Labs and practice        {work_mark:5.1f} / 25")
print(f"  Midterm                  {midterm_mark:5.1f} / 20")
print(f"  Final project            {PROJECT:5.1f} / 15")
print(f"  Final test               {final_mark:5.1f} / 25")
print(f"  TOTAL                    {total:5.1f} / 100")
print(f"  Grade: {letter_grade(total)}")
```

With Zarak's scores:

```
PROGRAMMING FUNDAMENTALS: MY FINAL MARK
  Quizzes (best 12 of 14)   13.9 / 15
  Labs and practice         22.2 / 25
  Midterm                   18.8 / 20
  Final project             14.0 / 15
  Final test                22.5 / 25
  TOTAL                     91.4 / 100
  Grade: A
```

Three things to notice:

- **`best_of`** sorts a **copy** (`sorted`, not `.sort()`: Week 9), biggest first, and slices the first 12 (Week 10). Your two worst quizzes simply fall off the end.
- **The test with `round`.** Try `print(47 / 50 * 20)` in the Shell: `18.799999999999997`, not `18.8`! Computers store decimals in binary (ICT Week 5), and most decimals, like 0.1, can't be stored **exactly**, so tiny errors appear. That's why money is often kept in whole rupees (or paisa), and why you compare decimals **after rounding**. One more thing a test taught you, not a crash.
- **`letter_grade(85) == "A"`.** Sir Rahim's bug, tested, in the program that works out **your** grade. Check the biggest case first.

(This is our practice marks plan, not the university's. Your real university grade will come from your real teachers. But if you've worked honestly through this course, it should be close.)

Write your total and grade in PROGRESS.md.

---

## Part 3: Looking back (20 minutes)

Open your very first program from Week 1. Then open `flock_manager.py` and `flock_tools.py` side by side. Look at the line number at the bottom of Thonny for each.

Copy this table into your notebook and fill it in:

| | Week 1 | Week 16 |
|---|---|---|
| My first / my biggest program | `print(45)` | the Flock Manager |
| How many lines? | | |
| Typing speed (WPM) | | |
| What an error message meant to me | | |
| How I planned a program | | |
| How I knew my program was right | | |
| Who my programs were for | | |

Then answer these in your notebook, in full sentences:

1. Which week was the **hardest** for you? What made it click in the end (or hasn't it yet)?
2. Which program are you **proudest** of? Why that one?
3. What's one habit you have now that you didn't have in Week 1? (Reading errors from the bottom? Testing edges? Planning on paper? Saving after every change?)
4. What would you tell a new student starting Week 1 tomorrow?

> 💭 **Pause and think:** In Week 1, the big goal of this course was written in the README: *a program that does what Baba's bag of stones did: count the sheep, and never forget the one that's missing.* Did you do it? What does it do that the stones couldn't? And what do the stones do that it never will?

---

## Part 4: A note for Semester 2 (10 minutes)

In Week 8 you wrote a note to Week 16, and it was waiting for you yesterday. Do it again, for the person who'll start **Object Oriented Programming** next semester. Save as `Programming\note-to-semester-2.py` (not inside a week folder):

```python
# note-to-semester-2.py: open this on the first day of OOP
# Written by ..., Week 16

def note():
    """Print my note to myself, at the start of Semester 2."""
    print("Dear me, in Semester 2,")
    print()
    print("In Programming Fundamentals my final mark was ... (grade ...).")
    print("The thing I'm proudest of: ...")
    print("My weak posts to fix before OOP: ...")
    print("The habit I must keep: ...")
    print()
    print("You built a program for a real person. You can do this too.")


note()
```

Fill in the dots. Run it once. Close it. Upload it to GitHub. Don't open it again until Semester 2.

---

## Part 5: Close the course (15 minutes)

1. Tick **Week 16 (final)** in the [Programming README](../README.md). Every box should be ticked now.
2. In PROGRESS.md, fill in Week 16, your final mark and grade, and under **Projects finished**, add: *The Flock Manager: for Baba. Evening count, history, who goes missing most. Tested and in use.*
3. **Your portfolio.** On GitHub, open your `programming-fundamentals` repository, and edit its README (the website has a pencil button). Write a few lines about the course, and a list of your **five best programs**, each with one sentence: what it does, and who it's for. Put the Flock Manager first. Next year, when someone asks "What can you do?", you can send them this page.
4. Upload everything that's left: `Week-16`, `final-grade.py`, `last-line.py`.
5. The sixteenth stone.

---

## Programming Fundamentals: complete!

Here's what you did in sixteen weeks:

| | |
|---|---|
| **Weeks 1 to 4** | your first programs; variables and types; operators, pseudocode and flowcharts; decisions |
| **Weeks 5 to 7** | `while` and `for` loops; nested loops; the debugger; functions and your own toolbox |
| **Week 8** | the midterm, and a letter to yourself |
| **Weeks 9 to 11** | lists; strings; searching and sorting, by hand and in code |
| **Weeks 12 and 13** | tuples, dictionaries, 2D lists; files, CSV and GitHub |
| **Week 14** | exceptions, `raise`, `assert`, tests and clean code |
| **Week 15** | recursion and decomposition |
| **Week 16** | the Flock Manager, for a real person; the final test |

Fourteen labs. 350 practice exercises. Fourteen quizzes. Two exams. One final project, in use every evening at a gate in Buner.

### What's next

**Semester 2** starts with **CS1102 Object Oriented Programming**. You'll meet **classes** and **objects**: a way to make your own types. Remember how each animal in the Flock Manager was just a name and a kind in a dictionary? In OOP, an animal can be an **object** that knows its own name, its kind, its mother, its favourite grazing place, and how often it wanders, and can **do** things too. The Flock Manager will be your first OOP project. (Write that under **Next time** in `plan.txt`.)

You'll also start **Discrete Structures** (the logic and maths under computer science) and **Digital Logic Design** (how the gates inside a computer make `and`, `or` and `not`: the same ones from Week 4!).

**Over the holiday** (only if you want to; rest comes first):

- Keep typing for 10 minutes a day. Your speed will thank you in Semester 2.
- Fix your weak posts: two exercises a day from the weeks on your list.
- Add one thing from the Flock Manager's "Next time" list, and watch Baba use it.
- Try the first weeks of **Harvard's CS50P** (free, online, in Python: see the README's resources). You'll find you already know most of it. That's a wonderful feeling.

---

## Checklist: tick when done

- [ ] Final typing test; `last-line.py`.
- [ ] Final test marked honestly; ______ / 50 → ______ / 25; every lost mark in the bug diary.
- [ ] `final-grade.py` with my own scores; all its tests pass; total and grade in PROGRESS.md.
- [ ] "Looking back" table and four questions in my notebook.
- [ ] `note-to-semester-2.py` written, run once, closed, uploaded.
- [ ] README ticked; PROGRESS.md done; GitHub portfolio README written; everything uploaded.
- [ ] Sixteenth stone in the bag.
- [ ] Told someone at home what I built, and for whom.

## Skill tip

**Your programs are your proof.** Marks fade; a program that works and helps someone doesn't. Keep your GitHub repository tidy: clear names, a README, your best work at the top. When you apply for an internship, a job, or even help from a teacher, a link to real, working, tested programs says more than any certificate. You started building that proof in Week 13. Keep adding to it, every semester.

## Study tip

**Rest is part of learning.** After a big push, your brain needs time to settle what it's learned. Take a real break: see your family, walk up the hill, play cricket, sleep. Don't feel guilty about it. The best programmers aren't the ones who never stop; they're the ones who come back fresh, every time.

---

## Connections: how Programming Fundamentals links to everything else

- **ICT:** typing, files and folders, binary and ASCII, spreadsheets and charts, the internet, GitHub, safety, and computers and society: every one of them showed up in your programs.
- **Semester 2:** OOP builds directly on functions, dictionaries and modules. Discrete Structures builds on `and`, `or`, `not` and recursion. Digital Logic Design builds on binary.
- **Year 2:** Data Structures and Algorithms (Miss Nadia!) builds on lists, dictionaries, searching, sorting and recursion. Database Systems builds on files and CSV. Software Engineering builds on planning, testing and watching users.
- **Your life:** one step, and the rest. Check every few rows. Never forget the one that's missing.

## End of Programming, Chapter 80: Two books

On Saturday, Baba took the whole flock up to Torn Ear's spring.

Zarak went too, and Laila, and Shahzeb, and Gulgul, who was too small to go so far and was carried most of the way by Laila. The spring was exactly where Baba had said: a small pool behind the big rock, with green grass all round it, bright against the brown December hill. The animals spread out over it, and for an hour nobody said anything at all.

In the evening, they brought them home.

At the gate, the laptop was on its stool. Baba had the stones in one hand, and, for the first time, he was going to do both himself.

He typed `2`. `46`.

They came through the gate in the dusk: Grandma first, slow and steady, then the ewes, then the young ones, the goats pushing, and Torn Ear, unhurried, with grass still in her mouth. Gulgul last, running.

Baba moved the last stone to his left hand.

"Forty-six," he said, and typed it.

`All 46 home. Shab bakhair, Baba!`

The stones and the machine agreed.

That night, Baba opened the tin trunk and took out the old book. He turned to the last page with writing on it, and below the last line, in pencil, in his slow, careful letters, he wrote:

*46. All home. Counted with the stones, and with Zarak's machine. They agree.*

He closed the book and looked at Zarak for a long moment.

"Two books now," he said. "Mine, and yours." He put his hand on the laptop. "When I'm gone, keep them both."

Zarak didn't trust himself to answer. He nodded.

Later, in his room, he took out the green bag, the one with a stone for every week, and put the sixteenth stone inside. It was full. He sat on his charpai and held it in both hands, feeling the weight of sixteen weeks.

Then he opened `plan.txt`, scrolled to the bottom, and under **Next time**, he wrote:

*Teach it what Baba knows. That Torn Ear likes the spring. That Bahar always comes with her sister. That Little One is small, and easy to miss.*

*An animal is more than a name and a kind.*

He didn't know yet how to write that in Python. But Sir Rahim had said that next semester there was a subject called Object Oriented Programming, where you could make your own kinds of things, each with its own name, and its own facts, and its own habits.

Zarak smiled, put the bag on the shelf next to his first one from ICT, and turned off the light.

**End of Programming Fundamentals. The story continues in Semester 2.**

---

## A word for you

My friend, you did it.

Sixteen weeks ago you didn't know what a variable was. Today you can plan a program by listening to the person it's for, build it from small tested pieces, make it survive real people's mistakes, keep its data safe through power cuts and typing errors, and hand it over with instructions in their own language. You've learned to read error messages calmly, to test the edges, to check every few rows, and to never forget the one that's missing.

None of that came from being a genius. It came from showing up, day after day, typing every line yourself, getting it wrong, reading the red writing, and trying again. One stone, and the rest.

That's the whole secret of a computer science degree, and of most good things in life. Keep that habit.

Now rest. Semester 2 is waiting, and so is a flock that needs a smarter shepherd's book.

Shabash.
