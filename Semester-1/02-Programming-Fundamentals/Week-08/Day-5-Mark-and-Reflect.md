# Programming Week 8, Day 5: Mark and Reflect

**Type:** Marking, reflection and planning
**Time:** about 1 hour 30 minutes
**You need:** your midterm paper and programs, a different coloured pen, [Answers.md](Answers.md), Thonny, your weak posts list

---

## Hello, friend

The exam is over. Today you'll mark it **strictly**, understand **every** lost mark, and make a plan to fix each one. This is the most important day of the week. The exam told you **what** you know; today tells you **why** you lost marks, and that's the part you can change.

## Yesterday, today, tomorrow

- **Yesterday:** the midterm.
- **Today:** mark, understand, fix, and write a note to your future self.
- **Next week:** **Week 9: lists**, and a promise from Week 6, finally kept.

## Our story: The weak posts (Programming, Chapter 40)

Sir Rahim gave the papers back on Friday.

Zarak had 47 out of 50. He'd lost two marks in his flowchart (he'd used a rectangle for the input instead of a parallelogram), and one in Question 14, for writing `while n <= 20:` instead of `while n < 20:`. It printed the same numbers. But Sir Rahim had written in the margin: *Same output, different meaning. Be exact.*

Imran had 41. He showed it to Zarak without a word, and then, very seriously, shook his hand.

Sir Rahim stood at the front. "Some of you are pleased today. Some of you are not. I'll tell you something I tell every class. The mark is not the important thing on this paper." He held one up. "The important thing is the **red ink**. Every red mark is a weak post in your fence. Find out **why** it's there. Fix it. And by the final exam, your fence will be strong all the way round."

On the bus, Zarak took out his weak posts list and wrote the two new lines: *Flowchart shapes: input/output is a parallelogram.* And: *`<` and `<=` mean different things even when the output is the same.*

Then he turned to a new page and wrote: *Week 9.*

> **Big question for you:** Sir Rahim says the red ink matters more than the mark. Do you agree? When you get a result back, in school, in sport, in work, what do you look at first: the number, or the mistakes? Which one helps you more next time?

---

## Part 1: Mark your paper (30 minutes)

1. Open [Answers.md](Answers.md), section **Day 4: Midterm**.
2. Mark each answer **strictly**, in a different colour. Use the marking notes for partial marks.
3. For Section D, **run** your programs with the tests in the paper, **and** with the extra tests in the answers (like `0` at the start). Check each line of the mark table.
4. Write the total: ___ / 50.
5. **Convert to course marks:** your score ÷ 50 × 20 = ___ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md) as your Programming midterm score.

---

## Part 2: Understand each lost mark (15 minutes)

Make this table in your notebook for **every** lost mark:

| Question | Marks lost | What went wrong (one sentence) | Type |
|---|---|---|---|
| e.g. 6 | 1 | Said `"b" in "Buner"` is True; forgot capitals matter | Careless |
| e.g. 11 | 2 | Did the loop in my head, lost count of the steps | Careless (no trace table) |
| e.g. 15 | 2 | Thought `x` became 10 outside the function | Didn't know (scope) |
| ... | | | |

**Types:**

- **Didn't know:** I never really understood it.
- **Forgot:** I knew it once, but couldn't remember it.
- **Careless:** I knew it, but made a slip or didn't read the question properly.
- **Time:** I ran out of time.

---

## Part 3: Your fix-it plan (20 minutes)

| Your score | What to do next |
|---|---|
| **40–50** | Excellent. Fix your few mistakes today, then go straight to Week 9. |
| **30–39** | Good. Do the fix-it steps for each mistake **this weekend**, then go to Week 9. |
| **20–29** | Not yet solid. Spend **3 extra days** on your weakest weeks: re-do their Day 4 practice and Day 5 quiz. Then re-sit the **practice midterm** (Day 3). Aim for 35+. Then go to Week 9. |
| **Below 20** | Stop and talk to Afaq. Together, choose 2 weeks to re-do fully. There is **no shame** in this: understanding first, calendar second. Lists, files and everything after are built on these seven weeks. |

### Fix-it steps for each lost mark

- **Didn't know** → Re-read that lecture section. Do three exercises on it from that week's Day 4. Then explain it out loud to someone (or an empty chair).
- **Forgot** → Add it to your code card. Read the card every morning for a week.
- **Careless** → Write the exact slip on a sticky note (e.g. "CAPITALS MATTER: `"b"` is not `"B"`"). Stick it on your screen. Read it before every quiz.
- **Time** → Practise that type of question with a timer, three times this week.

### The midterm program, again

Whatever your Section D score, write **both** midterm programs again tomorrow, from an empty screen, without looking at your exam version. Time yourself. If you can do each one in under 20 minutes with every test passing, those skills are **yours**.

---

## Part 4: A note to your future self (10 minutes)

In Week 16, you'll take the **final exam**. Today, write a short note to the person who will sit it: **you**, eight weeks from now.

Save it as `Programming\Week-08\note-to-future-me.py`, as a **program** that prints your note:

```python
# note-to-future-me.py: open this in Week 16, before the final exam
# Written by ..., Week 8

def note():
    """Print my note to my future self."""
    print("Dear me, in Week 16,")
    print()
    print("In the midterm I got ... out of 50.")
    print("I did well at ...")
    print("I lost marks because ...")
    print("Before the final, remember to ...")
    print()
    print("You can do this. You've done it before.")

note()
```

Fill in the dots with your own words. Add more `print` lines if you like. Then run it, and close it. Don't open it again until Week 16.

> 💭 **Pause and think:** Half of Programming Fundamentals is done. Look at your PROGRESS.md: the quiz scores, the practice scores, the midterm. What pattern do you see? Are you steadily improving, up and down, or stuck somewhere? What does that tell you about how you learn best?

---

## Part 5: Close the week

1. Tick **Week 8** in the [Programming README](../README.md).
2. Back up `Programming\Week-08`.
3. Eighth stone in the bag. This one is for the midterm: a **big** stone, if you can find one.
4. Send Afaq your score and your lost-marks table.

---

## Checklist: tick when done

- [ ] Marked my midterm strictly; ran my programs with every test; total ___ / 50 and ___ / 20.
- [ ] Wrote the midterm score in PROGRESS.md.
- [ ] Made the lost-marks table, with a type for each.
- [ ] Chose my next step from the score table.
- [ ] Did (or scheduled) the fix-it steps for every lost mark.
- [ ] Wrote and ran `note-to-future-me.py`.
- [ ] Week 8 ticked; backed up; eighth stone; sent Afaq my score.

## Skill tip

**Run your program with "silly" input before you hand it in.** In an exam or at work, the test cases you're given are the **easy** ones. Always try the edges yourself: `0` first, the biggest and smallest allowed values, one value just outside the range. Zarak's last check (typing `0` first in `shop-day.py`) is the habit of a professional.

## Study tip

**Celebrate, then continue.** Whatever your score, do something nice today: a walk up the hill, a game of cricket, time with your family. Learning is a long road, and small celebrations keep you walking. Then, on Monday, a fresh start.

---

## Connections

- **Weeks 1 to 7:** you now know which parts are strong and which need care.
- **ICT Week 8:** your ICT midterm too. Use the same "mark → understand → fix → note to self" cycle for both.
- **Week 9 (next):** **lists**: one variable that holds **many** values. Every loop and function you know will work with them.
- **Week 16:** the final exam, and your note.

## End of Programming, Chapter 40, and a look at Week 9

When Zarak got home, Laila was waiting on the step.

She had the old note in her hand: the one from the laptop, with the yellow tape, *ZARAK PROMISED. RANDOM QUESTIONS. ABOUT SHEEP.* And underneath, in her small pencil letters, *Half done.*

"It's been three weeks," she said.

Zarak sat down beside her. "I know."

"You said three weeks."

"I did."

She looked at him, waiting.

"On Monday," said Zarak, "I learn something called a **list**. One variable that can hold a whole row of things. Fifty questions about sheep, all in one place. And Python can **shuffle** them, like cards, so they come out in a different order every time."

Laila thought about it. "Fifty?"

"As many as you want. You can write them."

Her eyes went wide. She ran inside, and came back a minute later with a pencil and an exercise book. On the first page, in careful letters, she wrote: *QUESTIONS ABOUT SHEEP. By Laila.*

Then: *1. How many legs does a sheep have?*

Then she frowned, crossed it out, and wrote: *1. How many legs do 7 sheep have?*

"It has to be maths," she explained. "Or it's too easy."

**Next week, Week 9: Zarak learns lists, and Laila's quiz is finally born.**

---

## A word for you

You've finished the first half of Programming Fundamentals. Seven weeks of new ideas, one week to bring them together, and a real exam, marked honestly. You know your strengths, you know your weak posts, and you know how to fix them. That's what a serious university student does. The second half starts with lists, and with a ten-year-old's exercise book full of sheep questions. Let's go.
