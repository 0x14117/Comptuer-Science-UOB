# Programming Week 4, Day 3: Lab 4: Grade Calculator and Quiz Game

**Type:** Lab (two guided programs)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-04` folder, notebook, pencil, a USB stick

---

## Hello, programmer

Two programs today, both full of decisions.

- **Part A: the grade calculator.** It takes a student's quiz, midterm and final marks, **checks** they're possible, adds them up, gives a grade, and writes a personal message.
- **Part B: the quiz game.** It asks five questions, accepts answers in any capitals, keeps a **score**, and gives feedback at the end.

As always: plan, build in parts, test every road.

## Yesterday, today, tomorrow

- **Yesterday:** `elif`, order of conditions, `and`/`or`/`not`, ranges, nested `if`, `.strip().lower()`.
- **Today (Lab 4):** a grade calculator and a quiz game.
- **Tomorrow:** 25 practice exercises on decisions.

## Our story: Laila's quiz (Programming, Chapter 18)

On Saturday, Zarak's little cousins came to visit: Laila, who was ten, and her brother Shahzeb, who was seven and asked "why?" about everything.

Laila saw the laptop and wanted to play a game. "Does it have games?"

"Not yet," said Zarak. "But I can make one. A quiz."

He typed a question: `What is the capital of Pakistan?` Laila typed `islamabad`, all small letters.

The program said: **Wrong.**

Laila's face fell. "But it **is** Islamabad! I know it is! Miss told us!"

Zarak looked at his code. `if answer == "Islamabad":`. Capital **I**. Laila had typed a small **i**. To Python, they were different words.

"You're right, Laila. The program is wrong. Not you."

Shahzeb asked, "Why is the computer so stupid?"

"Because I told it to be," said Zarak, and fixed it with `.lower()`. "There. Now it's a little less stupid."

Laila tried again. **Correct!** She cheered as if she'd won a cricket match.

> **Big question for you:** Laila knew the right answer, but the program said she was wrong because of a small, unimportant detail: a capital letter. Have you ever been marked wrong for a detail, when you really understood? Have you ever marked someone else wrong that way? What's the difference between being **exact** and being **fair**?

---

## Today's goals

1. **Validate** input: check that marks are possible before using them.
2. Use an `if`/`elif`/`else` chain for grades, and test **every boundary**.
3. Use nested decisions to give personal messages.
4. Keep a **score** with `score += 1`.
5. Compare answers fairly, accepting more than one correct answer with `or`.
6. Test every road of a program, with a planned **test table**.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `if answer.strip().lower() == "islamabad":`

---

# Part A: The Grade Calculator

## A1: Plan (15 minutes)

A course has three parts:

| Part | Out of |
|---|---|
| Quiz | 20 |
| Midterm | 30 |
| Final | 50 |
| **Total** | **100** |

Grades (our practice scale): **A** 80+, **B** 65+, **C** 50+, **F** below 50.

The program must:

1. Ask the student's name and the three marks.
2. **Check** each mark is possible (quiz 0 to 20, midterm 0 to 30, final 0 to 50). If not, print an error and stop.
3. Add up the total, find the grade, and print a neat result.
4. Print a message: if **F**, how many more marks were needed to pass; if **90 or more**, "Distinction!"; otherwise, "Passed. Well done!"

### Draw the flowchart

In your notebook, draw the flowchart. It will have **several** diamonds: three for checking the marks, three for the grade, and two for the message. Use a pencil: you'll probably need to rub things out.

### The test table: plan it first

Work out the expected results **by hand** before coding:

| Test | Name | Quiz | Mid | Final | Expected total | Expected grade | Expected message |
|---|---|---|---|---|---|---|---|
| 1 | Ayesha | 18 | 27 | 45 | | | |
| 2 | Bilal | 12 | 20 | 33 | | | |
| 3 | Noman | 10 | 15 | 24 | | | |
| 4 | Sana | 10 | 20 | 20 | | | |
| 5 | Zainab | 20 | 30 | 50 | | | |
| 6 | (bad quiz) | 25 | 10 | 10 | | | |
| 7 | (bad midterm) | 10 | 31 | 10 | | | |
| 8 | (bad final) | 10 | 10 | −1 | | | |

Tests 2, 3 and 4 are on **boundaries**: 65 (B), 49 (F, by one mark!) and 50 (C, just). Tests 6 to 8 are **impossible** marks.

---

## A2: Input and validation (15 minutes)

Save as `Programming\Week-04\grade-calculator.py`:

```python
# grade-calculator.py: a student's total and grade
# Written by Zarak, Week 4

name = input("Student name: ")
quiz = int(input("Quiz marks (out of 20): "))
midterm = int(input("Midterm marks (out of 30): "))
final = int(input("Final marks (out of 50): "))

# Check every mark is possible
if quiz < 0 or quiz > 20:
    print("Error: quiz marks must be from 0 to 20.")
elif midterm < 0 or midterm > 30:
    print("Error: midterm marks must be from 0 to 30.")
elif final < 0 or final > 50:
    print("Error: final marks must be from 0 to 50.")
else:
    print("All marks are valid.")    # for now; we'll replace this
```

Run tests 6, 7 and 8. Each should print the right error. Run test 1: `All marks are valid.`

**Validating** **[N1]** input means checking it **makes sense** before you use it. The rule of good programs: **never trust input**. People make typing mistakes, and a program that uses impossible numbers gives impossible answers.

---

## A3: Total, grade and result (20 minutes)

Replace the line `print("All marks are valid.")` with the real work. Everything in the `else` block is indented **4 spaces**; the grade chain **inside** it is indented **8**:

```python
else:
    total = quiz + midterm + final

    if total >= 80:
        grade = "A"
    elif total >= 65:
        grade = "B"
    elif total >= 50:
        grade = "C"
    else:
        grade = "F"

    print()
    print("=" * 30)
    print(f"Student: {name}")
    print(f"Total:   {total} / 100")
    print(f"Grade:   {grade}")
    print("=" * 30)
```

Run tests 1 to 5. Check the total and grade for each against your test table.

---

## A4: The personal message (10 minutes)

Add this at the end, **still inside** the `else` block (indented 4 spaces):

```python
    if grade == "F":
        short = 50 - total
        print(f"You needed {short} more marks to pass. Don't give up!")
    elif total >= 90:
        print("Distinction! Outstanding work.")
    else:
        print("Passed. Well done!")
```

Run all 8 tests. Fill in the "Program says" column, and tick every match:

| Test | Expected | Program says | Match? |
|---|---|---|---|
| 1 Ayesha | 90, A, Distinction | | |
| 2 Bilal | 65, B, Passed | | |
| 3 Noman | 49, F, needed 1 more | | |
| 4 Sana | 50, C, Passed | | |
| 5 Zainab | 100, A, Distinction | | |
| 6 | quiz error | | |
| 7 | midterm error | | |
| 8 | final error | | |

Look at test 3's message: `You needed 1 more marks to pass.` "1 more **marks**"? It should be "1 more **mark**". A tiny thing, but Noman will notice. (Fix it in the extension challenges.)

> 💭 **Pause and think:** Noman missed passing by **one** mark. The program tells him exactly that, kindly: "Don't give up!" Programs that deal with people (grades, bills, health, money) aren't only about correct numbers. They're also about **how** they speak to people. What message would you want to read if you were Noman?

---

# Part B: The Quiz Game

## B1: Plan (10 minutes)

Five questions. One point for each correct answer. At the end, the score and a message:

| Score | Message |
|---|---|
| 5 | Excellent! Perfect score! |
| 3 or 4 | Good job! |
| 1 or 2 | Not bad. Keep learning! |
| 0 | Try again! |

Each answer must be accepted with **any capitals** and **extra spaces**. Some questions have **more than one** correct answer.

---

## B2: Build it (30 minutes)

Save as `Programming\Week-04\quiz-game.py`. Build it **one question at a time**, running after each:

```python
# quiz-game.py: a 5-question quiz with a score
# Written by Zarak, Week 4

print("=" * 34)
print("   ZARAK'S QUIZ: 5 QUESTIONS")
print("=" * 34)
score = 0

# Question 1
answer = input("1. What is the capital of Pakistan? ")
if answer.strip().lower() == "islamabad":
    print("Correct!")
    score += 1
else:
    print("Wrong. It's Islamabad.")

# Question 2
answer = input("2. How many bits are in one byte? ")
if answer.strip() == "8":
    print("Correct!")
    score += 1
else:
    print("Wrong. One byte is 8 bits.")

# Question 3
answer = input("3. What does CPU stand for? ")
if answer.strip().lower() == "central processing unit":
    print("Correct!")
    score += 1
else:
    print("Wrong. Central Processing Unit.")

# Question 4: more than one right answer
answer = input("4. In which province is Buner? ")
answer = answer.strip().lower()
if answer == "khyber pakhtunkhwa" or answer == "kp" or answer == "kpk":
    print("Correct!")
    score += 1
else:
    print("Wrong. Khyber Pakhtunkhwa.")

# Question 5: a Python question
answer = input("5. In Python, what is 7 % 3? ")
if answer.strip() == "1":
    print("Correct!")
    score += 1
else:
    print("Wrong. 7 % 3 is 1 (7 = 2 x 3 + 1).")

# ----- Result -----
print("=" * 34)
print(f"Your score: {score} / 5")
if score == 5:
    print("Excellent! Perfect score!")
elif score >= 3:
    print("Good job!")
elif score >= 1:
    print("Not bad. Keep learning!")
else:
    print("Try again!")
```

Notice a few things:

- **`score = 0`** at the start, then **`score += 1`** inside each "Correct" block. The score only goes up on the right road.
- Questions 2 and 5 compare with the **strings** `"8"` and `"1"`, not the numbers 8 and 1, because `input` gives a string. (We could use `int()`, but then the program would crash if someone typed a word. Comparing strings is safer here.)
- Question 4 uses `or` to accept three answers. We stored the cleaned answer back in `answer` first, so we don't have to write `.strip().lower()` three times.
- We reuse the same variable `answer` for every question. That's fine: we're finished with the old answer before we ask the next.

---

## B3: Test every road (10 minutes)

| Test | Answers to type | Expected score | Expected message |
|---|---|---|---|
| 1 | ` ISLAMABAD `, `8`, `central processing UNIT`, `KPK`, `1` | 5 | Excellent! |
| 2 | all correct except question 3 | 4 | Good job! |
| 3 | only questions 1 and 2 correct | 2 | Not bad |
| 4 | all wrong | 0 | Try again! |
| 5 | exactly 3 correct | 3 | Good job! (the boundary) |
| 6 | exactly 1 correct | 1 | Not bad (the boundary) |

---

## B4: Make it yours (10 minutes)

Replace at least **two** questions with your own: about your village, your family, cricket, Islam, science, or this course. Make at least one question that accepts **two** correct answers with `or`. Then let someone at home play it.

---

## Part C: Back up (5 minutes)

Save both programs. Copy `Week-04` to your USB. Keep your flowchart and test tables in your notebook.

---

## Extension challenges

1. **Mark or marks:** fix Noman's message so it says `1 more mark` when `short` is 1, and `2 more marks` when it's more. (Hint: an `if` inside the F block.)
2. **Grade with plus:** give `A+` for 90 or more. Where must the new condition go in the chain? Test 90, 89 and 80.
3. **Percentage in the quiz:** at the end, print the score as a percentage: `80.0%`.
4. **A harder quiz question:** "Name a programming language." Accept `python`, `java`, `c++` or `javascript`.
5. **Pass or fail each part:** in the grade calculator, also print `Failed the final` if the final mark is below 20, even if the total is a pass.

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Flowchart and test table (with expected results) before coding |
| 2 | Grade calculator validates all three marks with clear errors |
| 2 | Totals and grades correct for all 5 valid tests, including the boundaries 65, 49 and 50 |
| 1 | Personal messages correct (F with marks needed; distinction; passed) |
| 2 | Quiz game: 5 questions, score with `+=`, fair comparison with `.strip().lower()`, `or` for several answers |
| 1 | Quiz feedback correct for all 6 tests, including boundaries 3 and 1 |
| 1 | Two own questions; programs backed up |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Grade calculator: flowchart and test table planned first.
- [ ] Validation with 3 clear errors.
- [ ] Grade chain and messages; all 8 tests match.
- [ ] Quiz game: built one question at a time.
- [ ] All 6 quiz tests match.
- [ ] Two of my own questions; someone at home played it.
- [ ] Backed up.
- [ ] (Extra) At least one challenge.

## Skill tip

**One question at a time.** In the quiz, each question is a small, separate program: ask, compare, update the score. Build one, test it, then the next. If question 3 breaks, you'll know exactly where to look. This is the same "small steps" skill from Lab 1, now with decisions.

## Study tip

**Let someone else test your program.** You know what your program expects, so you always type the "right" kind of answer. Someone else won't. Laila typed `islamabad` in small letters and found a bug in 5 seconds. Every program you write this term, let someone else try it, and watch them without helping.

---

## Connections: how today links to everything else

- **Yesterday:** `elif`, `or`, ranges and `.strip().lower()`, all used today.
- **Week 3:** the flowchart with many diamonds; test tables with boundaries.
- **ICT Week 4:** "How many bits in a byte?" is from this very week of ICT.
- **ICT (Week 10, coming):** you'll build a class marks sheet in Excel with the same grades.
- **Week 5:** loops: let the player play **again** without restarting the program, and ask again when marks are invalid.
- **Week 9:** lists: store the questions and answers in a list, so 5 questions or 50 take the same few lines.

## End of Programming, Chapter 18

Laila played the quiz eleven times. By the fourth time she knew all the answers, and by the sixth she was typing them in capitals on purpose, to test whether Zarak's fix really worked.

Shahzeb couldn't read the questions yet, so Laila read them to him, and he shouted the answers, and she typed them. They got 4 out of 5. Shahzeb thought CPU meant "Cup of tea, Please, Uncle".

"Can you make it ask different questions?" Laila asked. "About animals? About Baba's sheep?"

"I can."

"Can you make it ask them in a different order every time? So I can't remember?"

Zarak opened his mouth, and closed it. He didn't know how to do that. Not yet.

"Give me a few weeks," he said.

Laila looked at him very seriously. "Is that a promise?"

"It's a promise."

She wrote it on a piece of paper, in her careful ten-year-old handwriting, and stuck it to the laptop with tape: *ZARAK PROMISED. RANDOM QUESTIONS. ABOUT SHEEP.*

---

## A word for you

Today you made a program that a ten-year-old wanted to play eleven times. Think about that. A month ago you couldn't write `print`. Today you built a game. It's simple, yes. But every game ever made started as somebody's simple game that someone else wanted to play again. Keep Laila's note in your mind. You have a promise to keep.

---

## Notes (hard words explained)

- **[N1] Validate (validation):** to check that input is sensible and possible before using it, for example, that marks are between 0 and the maximum.
