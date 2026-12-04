# Programming Week 3, Day 2: Algorithms, Pseudocode and Flowcharts

**Type:** Lecture 2 (mostly on paper)
**Time:** about 1 hour 30 minutes
**You need:** notebook, a pencil, an eraser, a ruler, Thonny (for the last part only)

---

## Hello again, my friend

Today is different. For most of the lesson, the computer stays **off**. You'll learn how real programmers think **before** they type: how to write a plan in simple, exact English (**pseudocode**), how to draw it as a picture (**flowchart**), and how to test the plan on paper (**trace table**) before a single line of code exists.

It may feel slow. It isn't. A plan that takes 10 minutes can save you 2 hours of confused debugging.

## Yesterday, today, tomorrow

- **Yesterday:** operators, `//` and `%`, precedence, `+=`, number formatting.
- **Today:** the **problem-solving steps**; **pseudocode**; **flowcharts**; **trace tables** (desk checking); then turning a plan into Python.
- **Tomorrow (Lab 3):** the tea stall: plan first, code second.

## Our story: The mason's stick (Programming, Chapter 12)

When Bibi's brother, Mamu Sher Khan, built the new room on the back of the house, Zarak was eleven. He remembered being surprised that on the first day, Mamu didn't touch a single stone.

Instead, he walked around the empty ground for an hour. Then he took a long stick and drew the room in the dirt: the walls, the door, the window facing the morning sun, the place for the stove. He measured with his feet. He rubbed out the window and drew it again, further left, so the bed wouldn't be in the cold draught.

"Why don't you just start building?" little Zarak had asked.

Mamu had laughed. "Moving a line in the dirt takes one second. Moving a wall takes one week."

Today, Sir Rahim told the class to switch off their monitors.

"Today we draw in the dirt," he said, and handed out paper. "Imran, you look disappointed."

"I want to code," said Imran.

"You will. But last week, half of you spent an hour fixing programs that were wrong **before** you typed them. The mistake wasn't in the Python. It was in the **plan**. Or there was no plan." He held up a pencil. "This is the most powerful programming tool in this room."

> **Big question for you:** Mamu Sher Khan said moving a line takes a second, moving a wall takes a week. Where in your life would 10 minutes of planning save hours of fixing? Do you usually plan, or jump straight in? What does each habit cost you?

---

## Today's goals

1. List the **steps** of solving a problem with a program.
2. Write an algorithm in **pseudocode**.
3. Draw an algorithm as a **flowchart**, with the correct symbols.
4. **Desk-check** an algorithm with a **trace table** and test data.
5. Turn pseudocode into Python, line by line.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** for 15 minutes today, since the rest of the lesson is on paper.

---

## Part 1: How programmers solve problems

Here are the **6 steps**. Write them in your notebook; you'll use them for every program from now on.

| Step | What you do | Tool |
|---|---|---|
| 1. **Understand** | What exactly is the problem? What's the input? What's the output? Work one example **by hand**. | your brain, paper |
| 2. **Plan** | Write the algorithm. | **pseudocode** or a **flowchart** |
| 3. **Check the plan** | Follow it with test data, by hand. Does it give the right answer? | **trace table** |
| 4. **Code** | Turn each line of the plan into Python. | Thonny |
| 5. **Test** | Run it with your test data and some strange data. Compare with your hand answers. | Thonny, notebook |
| 6. **Improve** | Fix bugs, make the output neat, add comments. | Thonny |

Most beginners do only steps 4 and 5, then get stuck in a loop of guessing. Steps 1 to 3 are where the real thinking happens.

---

## Part 2: Pseudocode

**Pseudocode** **[N1]** ("soo-doh-code") means "pretend code". It's a way of writing an algorithm in **simple, exact English**, using a few fixed words, so that it's easy to turn into any programming language later.

There's no single official pseudocode. Different books use different words. In this course, we use these:

| Word | Meaning | Example |
|---|---|---|
| `START` / `END` | the beginning and end of the algorithm | `START` |
| `INPUT` | get a value from the user | `INPUT price` |
| `OUTPUT` | show something | `OUTPUT "Total:", total` |
| `SET ... TO ...` | store a value (assignment) | `SET total TO price × qty` |
| `IF ... THEN ... ELSE ... END IF` | a decision (Week 4) | `IF bag is empty THEN ...` |
| `REPEAT ... UNTIL ...` / `WHILE ... DO` | repeating (Weeks 5 and 6) | `REPEAT ... UNTIL no more sheep` |

**Rules for good pseudocode:**

- **One step per line.**
- **Indent** the steps inside an `IF` or a `REPEAT`.
- Use clear **names** (the same ones you'll use as variables).
- Don't worry about Python details like brackets, quotes, `int()` or f-strings. Pseudocode is about **what** to do, not **how** Python spells it.

### Example 1: The average of three marks

**Step 1, understand:** Input: three marks. Output: their average. By hand, for 78, 85 and 92: (78 + 85 + 92) ÷ 3 = 255 ÷ 3 = 85.

**Step 2, plan:**

```
START
    INPUT mark1
    INPUT mark2
    INPUT mark3
    SET total TO mark1 + mark2 + mark3
    SET average TO total ÷ 3
    OUTPUT "Average:", average
END
```

Look how clear it is. Anyone could follow it: your teacher, a C++ programmer, or Baba, if you read it out loud.

### Example 2: Baba's evening check (with a decision)

Pseudocode can show decisions and repeats too, even before you know how to write them in Python:

```
START
    INPUT went_out
    SET came_home TO 0
    REPEAT
        WAIT for a sheep at the gate
        SET came_home TO came_home + 1
    UNTIL no more sheep come
    SET missing TO went_out − came_home
    IF missing = 0 THEN
        OUTPUT "All home!"
    ELSE
        OUTPUT missing, "missing. Go and find them."
    END IF
END
```

You can **read** this now. In Weeks 4 and 5, you'll learn to **write** it in Python. Notice the **indentation**: the lines inside `REPEAT` and inside `IF` are pushed to the right, so you can see which steps belong together.

> 💭 **Pause and think:** Pseudocode is a bridge between how people think and how computers work. Baba can't read Python, but he could follow Example 2 if you read it to him, because it's **his** algorithm. Who else in your life has an "algorithm" they follow without writing it down? A cook? A farmer? A mother getting children ready for school?

---

## Part 3: Flowcharts

A **flowchart** **[N2]** is a **picture** of an algorithm. Each kind of step has its own **shape**, and **arrows** show the order.

### The 5 shapes you need

| Shape | Name | Used for | Drawn like |
|---|---|---|---|
| Oval (rounded ends) | **Terminal** | `START` and `END` | `( START )` |
| Parallelogram (slanted box) | **Input/Output** | `INPUT` and `OUTPUT` | `/ INPUT price /` |
| Rectangle | **Process** | calculations, `SET` | `[ total = price × qty ]` |
| Diamond | **Decision** | a yes/no question (Week 4) | `< missing = 0? >` |
| Arrow | **Flow line** | shows which step comes next | `→` or `↓` |

### Example 1 as a flowchart

Copy this into your notebook, drawing the **real** shapes (ovals, slanted boxes, rectangles) with a ruler:

```
          ( START )
              |
              v
      / INPUT mark1,    /
     /  mark2, mark3   /
              |
              v
   [ total = mark1 + mark2 + mark3 ]
              |
              v
     [ average = total ÷ 3 ]
              |
              v
      / OUTPUT average /
              |
              v
           ( END )
```

A flowchart with no decisions is a straight line from top to bottom: **sequence**, from Week 1.

### Example 2 as a flowchart (with a decision)

The **diamond** has one arrow in and **two** arrows out, labelled **Yes** and **No**:

```
            ( START )
                |
                v
         / INPUT went_out,  /
        /  came_home       /
                |
                v
   [ missing = went_out − came_home ]
                |
                v
         < missing = 0 ? >
          /            \
       Yes              No
        |                |
        v                v
 / OUTPUT       /   / OUTPUT missing,   /
/ "All home!"  /   / "Go and find them" /
        \                /
         \              /
          v            v
             ( END )
```

(We've left out the repeat at the gate here, to keep it simple. Loops in flowcharts come in Week 5.)

### Flowchart rules

1. **One** `START` and **one** `END`.
2. Arrows usually go **down** (and sometimes back up, for loops).
3. Every shape (except `END`) has an arrow **out**.
4. A **decision** diamond has exactly **two** arrows out: **Yes** and **No**.
5. Keep the words short. The details go in the code.

**Pseudocode or flowchart?** Both show the same algorithm. Flowcharts are easier to **see** (especially decisions and loops); pseudocode is faster to **write** and closer to code. Learn both: exams love flowcharts, and programmers mostly write pseudocode.

(If you want to draw flowcharts on the computer later, the free website **draw.io** (diagrams.net) has all these shapes. Paper and pencil are fine for this course.)

---

## Part 4: Checking the plan: trace tables

Before you code, **test the plan** with real numbers, by hand. This is called **desk checking** **[N3]** (because you do it at your desk, not on the computer), and you do it with a **trace table** **[N4]**, just like last week's tracing, but with a column for the output too.

### A trace table for Example 1

Test data: 78, 85, 92. Expected answer (from step 1): 85.

| Step | mark1 | mark2 | mark3 | total | average | Output |
|---|---|---|---|---|---|---|
| INPUT mark1 | 78 | | | | | |
| INPUT mark2 | 78 | 85 | | | | |
| INPUT mark3 | 78 | 85 | 92 | | | |
| SET total | | | | 255 | | |
| SET average | | | | | 85 | |
| OUTPUT | | | | | | Average: 85 |

(You can leave a cell empty when the value hasn't changed. Some people copy the old value down; either is fine.)

The plan gives **85**, which matches the expected answer. The plan works. **Now** you can code.

### A trace table catches a bug

Suppose your plan had said `SET average TO mark1 + mark2 + mark3 ÷ 3`. The trace table:

| Step | ... | average | Output |
|---|---|---|---|
| SET average | | 78 + 85 + 30.67 = 193.67 | |
| OUTPUT | | | Average: 193.67 |

193.67 doesn't match 85. **The bug is caught on paper**, before you typed anything. That's the whole point.

### Choosing test data

Pick test data that's **easy to check by hand**, and include at least one **unusual** case:

| Kind of test | Example for "average of 3 marks" |
|---|---|
| Normal | 78, 85, 92 → 85 |
| All the same | 50, 50, 50 → 50 |
| Includes zero | 0, 60, 90 → 50 |
| Answer is not whole | 70, 80, 82 → 77.33... |

---

## Part 5: From pseudocode to Python (15 minutes)

Now, and only now, switch on the computer. Each pseudocode line becomes one (or two) lines of Python:

| Pseudocode | Python |
|---|---|
| `INPUT mark1` | `mark1 = float(input("Mark 1: "))` |
| `INPUT mark2` | `mark2 = float(input("Mark 2: "))` |
| `INPUT mark3` | `mark3 = float(input("Mark 3: "))` |
| `SET total TO mark1 + mark2 + mark3` | `total = mark1 + mark2 + mark3` |
| `SET average TO total ÷ 3` | `average = total / 3` |
| `OUTPUT "Average:", average` | `print(f"Average: {average:.1f}")` |

Save as `Programming\Week-03\average.py` and type it, with 2 comment lines at the top. Run it with all 4 tests from the table above. Do the answers match?

Notice: coding was **fast** and **easy**, because all the thinking was already done. The Python is just a translation.

**A trick:** paste (well, type) your pseudocode into Thonny as **comments** first, then write the Python under each comment. Your plan becomes your comments:

```python
# INPUT the three marks
mark1 = float(input("Mark 1: "))
...
# SET average TO total ÷ 3
average = total / 3
```

---

## Part 6: Your turn (on paper, 20 minutes)

For each problem, do steps 1 to 3: **understand** (one example by hand), **pseudocode**, **flowchart**, and a **trace table** with one test.

1. **Temperature:** input a temperature in Celsius, output it in Fahrenheit (F = C × 9 ÷ 5 + 32). Test: 25 → 77.
2. **Pens:** input the number of animals and the pen size; output the number of full pens and the number left over. Test: 45 and 6 → 7 and 3.
3. **Rectangle:** input length and width; output area and perimeter. Test: 8 and 5 → 40 and 26.

Then pick **one** of them and code it in Thonny, using your pseudocode as comments.

---

## Summary (read twice)

- **6 steps:** understand, plan, check the plan, code, test, improve. The first 3 are on paper.
- **Pseudocode:** simple, exact English: `START`, `INPUT`, `SET ... TO`, `OUTPUT`, `IF ... THEN ... ELSE`, `REPEAT ... UNTIL`, `END`. One step per line; indent inside `IF` and `REPEAT`.
- **Flowchart shapes:** oval (start/end), parallelogram (input/output), rectangle (process), diamond (decision, Yes/No), arrows (order).
- **Desk check** with a **trace table**: one column per variable, plus output. Compare with the expected answer.
- Choose **test data** that's easy to check, including unusual cases.
- Then code: each pseudocode line becomes Python. Use the pseudocode as **comments**.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote the 6 problem-solving steps in my notebook.
- [ ] Copied Example 1 and 2 in pseudocode, with indentation.
- [ ] Drew both flowcharts with the correct shapes, using a ruler.
- [ ] Did the trace table for Example 1, and saw how it catches the 193.67 bug.
- [ ] Coded `average.py` from the pseudocode and ran all 4 tests.
- [ ] Part 6: pseudocode, flowchart and trace table for all 3 problems; coded one.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Pseudocode as comments.** From today, start every program by writing your plan as `#` comments in Thonny, then fill in the Python under each one. You'll never stare at an empty screen again, and your program will already be well commented when it's finished.

## Study tip

**Draw with a pencil, not a pen.** Flowcharts always need changes: an arrow in the wrong place, a step you forgot. Like Mamu Sher Khan's stick in the dirt, a pencil and an eraser let you change your mind cheaply. Make a neat copy in pen only when it's right.

---

## Revision questions

1. List the 6 problem-solving steps. Which 3 happen before you touch the computer?
2. What is pseudocode? Why don't we write `int(input())` in pseudocode?
3. Draw the 5 flowchart shapes and write what each is for.
4. How many arrows come out of a decision diamond? What are they labelled?
5. What is desk checking? What is a trace table?
6. Write pseudocode for: input the price of one item and the quantity; output the total.
7. Why should test data include an "unusual" case? Give an example for the price × quantity problem.

## Homework

1. Write the pseudocode **and** draw the flowchart for **Baba's milk business** (input goats, litres per goat, price per litre; output money per day and per week). Do a trace table with 12 goats, 1.5 litres and Rs 180. (Expected: Rs 3,240 per day, Rs 22,680 per week.)
2. Write pseudocode for **your morning**, from waking up to leaving the house. Include at least one `IF` (e.g. `IF it is raining THEN take an umbrella`).

---

## Connections: how today links to everything else

- **Week 1, Day 1:** algorithms and the tea test: today you learned to **write them down** properly.
- **Yesterday:** precedence: a trace table catches precedence bugs on paper.
- **ICT:** a flowchart is a diagram, like the slides you'll make in ICT Week 11; clear and simple.
- **Tomorrow (Lab 3):** plan the tea stall program on paper, then code it.
- **Week 4:** the decision **diamond** becomes `if` in Python.
- **Weeks 5 and 6:** `REPEAT` becomes `while` and `for` loops.
- **Software Engineering (later years):** big teams plan software with diagrams too, called UML. Today's flowcharts are your first step.

## End of Programming, Chapter 12

At the end of the class, Sir Rahim collected the papers. He held up Imran's: one flowchart, neat, with a ruler, every arrow labelled.

"Imran, who wanted to code," he said. "Best flowchart in the class."

Imran turned red, but he was smiling.

Walking out, he said to Zarak, "It was strange. When I drew it, I found a mistake. My diamond had three arrows coming out. That's impossible. A question with three answers to yes or no." He shook his head. "If I'd been typing, I'd never have seen it."

That night, Zarak sat by the fire and drew Baba's evening check in his notebook: the oval, the slanted box, the rectangle, the diamond with its two arrows, **Yes** and **No**.

Baba looked over his shoulder. "What's the stone with four corners?"

"A question, Baba. 'Is anyone missing?' If yes, go one way. If no, go the other."

Baba studied the drawing for a long time. Then he pointed to the **Yes** arrow. "This way is longer," he said. "This way, I walk up the mountain in the dark."

"The drawing doesn't show that, Baba."

"No," said Baba. "Drawings never show how far."

---

## A word for you before you sleep

Today you learned to think **before** you build. It's the habit that separates people who struggle with programming from people who enjoy it. Not because planners are smarter, but because they make their mistakes on paper, where mistakes are cheap. Keep a pencil next to your keyboard. Use it first.

---

## Notes (hard words explained)

- **[N1] Pseudocode:** a way of writing an algorithm in simple, exact English with a few fixed words (`INPUT`, `SET`, `OUTPUT`, `IF`...), before writing it in a real programming language. "Pseudo" means "pretend".
- **[N2] Flowchart:** a diagram of an algorithm, with a different shape for each kind of step, joined by arrows.
- **[N3] Desk checking:** testing an algorithm by hand, on paper, with test data, before coding it.
- **[N4] Trace table:** a table with one column for each variable (and one for the output), filled in step by step while you desk-check an algorithm.
