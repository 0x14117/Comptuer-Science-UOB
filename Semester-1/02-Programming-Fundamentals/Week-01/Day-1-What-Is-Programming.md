# Programming Week 1, Day 1: What Is Programming?

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** a computer (Windows 10 or 11) with internet for the download, notebook, a pen

---

## Welcome to Programming

Assalam o Alaikum, my friend. Today you start the most important subject of your whole degree. In ICT, you learn to **use** a computer. Here, you learn to **tell it what to do**. By the end of today, you'll have written your first program, and the computer will have done exactly what **you** told it.

Don't worry if it feels strange. Every programmer in the world, including the people who made WhatsApp and Google, once typed their first line of code, just like you will today.

## Yesterday, today, tomorrow

- **Before today:** you've never programmed. That's perfect: we start from zero.
- **Today:** what a **program**, an **algorithm** and a **programming language** are; why **Python**; installing **Thonny**; your **first program** with `print`.
- **Tomorrow:** more about `print`, **text**, **comments**, and reading **error messages** without fear.

## Our story: Very fast, very stupid (Programming, Chapter 1)

The university computer lab smelled of dust and warm machines. Thirty students sat in rows, two to a computer. Zarak sat at the back, next to a quiet boy called Imran.

The programming teacher, **Sir Rahim**, didn't turn on a single computer. Instead, he wrote one sentence on the whiteboard:

> **A computer is very fast and very stupid.**

The class laughed. Sir Rahim didn't.

"I'm serious," he said. "A computer can do a billion things in one second. But it doesn't understand **anything**. It does exactly what you say. Not what you **mean**. What you **say**." He picked up a marker. "Let's test it. Tell me how to make a cup of tea. I am the computer. I'll do **exactly** what you tell me."

A boy in the front said, "Put the tea in the cup."

Sir Rahim picked up the whole box of tea and tried to push it into a cup. Everyone laughed again.

"You didn't say **how much** tea," he said. "Or that we need water. Or boiling. Or milk. A computer knows nothing. You must tell it **every** step, in the **right order**."

Zarak thought of Baba's bag of stones: one stone out for each sheep in the morning, one stone back for each sheep in the evening. Simple steps. Exact steps. In order. Every single day.

*Baba was programming,* he thought. *He just used stones.*

> **Big question for you:** A computer does exactly what you **say**, not what you **mean**. People are different: we guess what others mean, fill in the gaps, and understand without every detail. Is that a strength or a weakness? When has someone misunderstood you because you didn't say exactly what you meant?

---

## Today's goals

1. Explain what a **program**, an **algorithm** and a **programming language** are.
2. Write an **algorithm** for an everyday task, in exact steps.
3. Explain why we use **Python**, and what an **interpreter** does.
4. Install **Thonny** and find its parts.
5. Write and run your **first programs** with `print`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Then type these symbols 10 times each, slowly: `(` `)` `"` `'`. You'll use them in every program.

---

## Part 1: What is a program?

A **program** **[N1]** is a list of **instructions** that tells a computer what to do, step by step.

You already use many programs: WhatsApp, Chrome, Word, the calculator, games. Each one is made of thousands or millions of instructions written by **programmers** **[N2]**.

**Programming** is writing those instructions.

### The computer is a perfect, stupid servant

Remember **IPO** from ICT (input, process, output)? A program tells the computer:

- what **input** to take,
- what to **do** with it (process),
- what **output** to give.

And it must say it **exactly**. The computer never guesses.

---

## Part 2: Algorithms: the recipe before the code

An **algorithm** **[N3]** is a **clear, step-by-step list of instructions to solve a problem**. It doesn't need a computer. A recipe is an algorithm. Directions to your house are an algorithm. Baba's stones were an algorithm.

### A good algorithm is:

| Property | Meaning | Bad example |
|---|---|---|
| **Clear** | each step has only one meaning | "Add some sugar" (how much?) |
| **In order** | steps happen in the right sequence | "Drink the tea" before "Boil the water" |
| **Complete** | no missing steps | forgetting to pour the water |
| **Finite** | it **ends** | "Keep stirring" (forever?) |

### Baba's algorithm (in the morning)

1. Take the empty bag.
2. Stand at the gate.
3. When a sheep walks out, put **one** stone in the bag.
4. Repeat step 3 until no more sheep come out.
5. Close the gate.

And in the evening:

1. Stand at the gate with the bag.
2. When a sheep comes in, take **one** stone out of the bag.
3. Repeat step 2 until no more sheep come in.
4. Look in the bag. **If** it's empty, all sheep are home. **If not**, the number of stones left = the number of sheep missing.

Notice two important ideas, which you'll learn properly in a few weeks:

- **Repeat** (step 3): doing the same thing many times. In programming: a **loop** (Week 5).
- **If** (the last step): choosing between two actions. In programming: a **condition** (Week 4).

> 💭 **Pause and think:** Baba couldn't read numbers, but he invented a perfect algorithm. Do you need to be "good at maths" to think like a programmer? Or do you need to be **clear** and **careful**? Which one are you already?

### Your turn: the tea algorithm (on paper)

In your notebook, write an algorithm to make **one cup of doodh patti** (milky tea). Number every step. Be so exact that Sir Rahim, playing a stupid computer, couldn't get it wrong.

Then read it to someone at home and ask them to find a **missing** or **unclear** step. (There's always one!)

---

## Part 3: Programming languages and Python

### Why we need a special language

Inside, a computer only understands **machine code** **[N4]**: long patterns of 0s and 1s, called **binary** (you'll learn binary properly in ICT Weeks 4 and 5). Writing that by hand would be terrible:

```
10110000 01100001
```

So people invented **programming languages**: languages that look a bit like English and maths, which a special program turns into machine code for us.

| Kind | Example | Who reads it easily? |
|---|---|---|
| Machine code | `10110000 01100001` | the CPU |
| **High-level language** **[N5]** | `print("Hello")` | **people** (and then a program translates it) |

There are hundreds of languages: **Python**, C++, Java, JavaScript, C#... They're like human languages: different words, same ideas. Learn one well, and the others become much easier.

### Why Python?

- It's **easy to read**: it looks almost like English.
- It's **powerful**: used by Google, NASA, Instagram, YouTube, and in AI and data science.
- It's **free**.
- It's one of the most popular languages in the world, and a great **first** language.

### The interpreter

Python uses an **interpreter** **[N6]**: a program that reads your code **one line at a time**, from top to bottom, and runs each line. If a line has a mistake, it stops and tells you where.

> Your code (Python) → **interpreter** → the computer does it

---

## Part 4: Install Thonny (20 minutes)

**Thonny** **[N7]** is a free, simple program for writing and running Python. It was made especially for beginners, and it comes **with Python inside**, so you install just one thing.

1. Open a browser and go to **thonny.org**.
2. At the top, find **Download version ... for Windows** and click the main installer (`.exe`).
3. Open the downloaded file (usually in **Downloads**). If Windows asks "Do you want to allow this app to make changes?", click **Yes**. (This is safe here: you downloaded it yourself from the official site. Remember ICT: only install from official places!)
4. Click **Next** through the steps. Keep the default choices. Tick **Create desktop icon** if it's offered.
5. Click **Install**, then **Finish**.
6. Open **Thonny** from the desktop or the Start menu. If it asks for a language and settings, choose **English** and **Standard**.

**On a university lab computer** where you can't install: ask the lab staff if Python or Thonny is already installed, or if they can install it. Thonny also has a **portable** version (a `.zip` you can run from a USB stick, without installing). Look for it on the same download page.

### The Thonny window

| Part | Where | What it's for |
|---|---|---|
| **Editor** | the big white area at the top | where you write your **program** (many lines), which you can **save** |
| **Shell** **[N8]** | the area at the bottom, with `>>>` | where Python answers you, and shows the **output** of your program; you can also type **one** line to test it |
| **Run** button ▶️ (green) | toolbar | runs the program in the editor (or press **F5**) |
| **Stop** button 🛑 (red) | toolbar | stops a program that's running |

---

## Part 5: Your first programs

### 1. Talk to the Shell

Click in the **Shell** (next to `>>>`) and type, then press **Enter**:

```python
print("Assalam o Alaikum")
```

Python answers:

```
Assalam o Alaikum
```

**You just gave a computer an instruction, and it obeyed.** That's programming.

### 2. The Shell is a calculator

Type each line in the Shell and press Enter:

```python
2 + 3
10 * 7
100 / 4
2 ** 8
```

Results: `5`, `70`, `25.0`, `256`. (`**` means "to the power of". 2⁸ = 256. In ICT Week 4 you'll find out why this number is so important.)

### 3. A real program in the editor

The Shell forgets everything when you close it. For a real program, use the **editor**.

1. Click in the **editor** (the top area).
2. Type these lines **exactly** (don't copy and paste! Type!):

```python
print("Assalam o Alaikum!")
print("My name is Zarak.")
print("I am from Buner.")
print("Today I wrote my first program.")
```

(Of course, write **your** name and village.)

3. **Save:** **File → Save** (or **Ctrl + S**). Go to **Documents**, then `BSCS\Semester-1\Programming`. (You make these folders in ICT Lab 1, on Day 3 of this week. If you haven't yet, use the **New folder** button in the Save window to make them now: `BSCS`, inside it `Semester-1`, inside that `Programming`.) Make a new folder `Week-01`. Save as `hello.py`. (**.py** is the extension for Python files.)
4. **Run:** click the green ▶️ or press **F5**.
5. Look at the **Shell**: your four lines appear, in order, top to bottom.

### How `print` works

```python
print("Assalam o Alaikum!")
```

| Part | Meaning |
|---|---|
| `print` | a **function** **[N9]**: a ready-made instruction that shows something on the screen |
| `( )` | the brackets hold **what** to print |
| `" "` | the double quotes mark **text** (Python calls text a **string** **[N10]**) |

The computer runs the lines **in order**, from top to bottom: line 1, then line 2, then line 3. This is called **sequence** **[N11]**, the first and simplest idea in programming.

### 4. Make a mistake on purpose

Change line 1 to (remove the last quote):

```python
print("Assalam o Alaikum!)
```

Run it. Python shows a red message in the Shell, something like:

```
SyntaxError: unterminated string literal
```

It's telling you: "This text started with `"` but never ended." Python stopped and didn't run **any** line. Put the quote back, and run again. Fixed!

**Errors are not failures.** They're the computer telling you exactly what it doesn't understand. Tomorrow you'll learn to read them like a detective.

---

## Summary (read twice)

- A **program** is a list of exact instructions for a computer. A computer is **very fast and very stupid**.
- An **algorithm** is a clear, ordered, complete, finite list of steps to solve a problem. Plan the algorithm **before** the code.
- Computers understand **machine code**; we write in **high-level languages** like **Python**, and the **interpreter** runs our code line by line.
- **Thonny**: the **editor** (write and save programs) and the **Shell** (see output, test one line). **F5** runs.
- `print("text")` shows text. Text is a **string**, inside quotes.
- Lines run **in order**: **sequence**.
- **Errors** are messages, not failures.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including `( ) " '`.
- [ ] Wrote the tea algorithm on paper; someone found a missing step; I fixed it.
- [ ] Can explain program, algorithm, programming language and interpreter.
- [ ] Installed (or found) Thonny; found the editor, Shell, Run and Stop.
- [ ] Used the Shell to print, and as a calculator (including `2 ** 8`).
- [ ] Wrote, saved (`hello.py` in `Programming\Week-01`) and ran my first program.
- [ ] Made a mistake on purpose, read the error, and fixed it.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Ctrl + S, then F5.** Get into the habit: every time you change your program, press **Ctrl + S** (save) and **F5** (run). Small change, save, run, check. Programmers do this hundreds of times a day.

## Study tip

**Type, don't copy.** It's tempting to copy and paste code from the lecture. Don't. Typing every bracket and quote yourself trains your fingers and your eyes, and you'll make (and learn from) the small mistakes that every programmer must learn to spot.

---

## Revision questions

1. What is a program? What is an algorithm? What's the difference?
2. Give the 4 properties of a good algorithm.
3. Why don't we write programs in machine code?
4. What does the Python interpreter do?
5. In Thonny, what is the difference between the editor and the Shell?
6. What will this print? Write the exact output.
   ```python
   print("one")
   print("two")
   print("three")
   ```

## Homework

1. Write an algorithm (on paper, numbered steps) for **one** of these: (a) charging a phone, (b) making wudu, (c) walking from your house to the nearest shop. Then find one step where a "stupid computer" could go wrong, and fix it.
2. Write a program `about-me.py` that prints **6 lines** about you: your name, your village, your university, your favourite food, a hobby, and one dream. Save it in `Programming\Week-01`, run it.

---

## Connections: how today links to everything else

- **ICT Week 1:** IPO and Baba's bag of stones: the same story, now as an algorithm.
- **ICT Week 3:** installing software safely, from the official website.
- **ICT Weeks 4 and 5 (coming soon):** bits, bytes and binary; you'll meet `2 ** 8` = 256 again there.
- **Tomorrow:** more `print`, comments, and errors.
- **Week 3:** algorithms, pseudocode and flowcharts in detail.
- **Weeks 4 and 5:** the **if** and the **repeat** from Baba's algorithm.

## End of Programming, Chapter 1

At the end of the class, Sir Rahim let the students turn on the computers. Zarak and Imran typed their first line together, slowly, finding each key:

```python
print("Assalam o Alaikum")
```

They pressed F5. The words appeared.

Imran grinned. "It listened to us!"

That evening, Zarak walked up the hill to meet Baba bringing the flock home. Baba was standing at the gate with his bag, taking out one stone for each sheep.

"Baba," Zarak said, "today I learned that you're a programmer."

Baba didn't stop counting. "Thirty-nine... forty... I'm a shepherd."

"You have an algorithm. Exact steps, in order, every day. That's what programmers do. They just write it for a machine."

Baba took out the last stone and looked into the bag. Empty. All home. Then he looked at his grandson.

"So one day your machine will stand at this gate instead of me?"

Zarak laughed. "One day, Baba. But first I have to learn to make it count."

---

## A word for you before you sleep

Today you wrote your first program. It only printed a few lines, but think about what happened: you wrote instructions in a language, and a machine obeyed them, exactly. Every program in the world, from a calculator to a space rocket, is made of that same simple act, repeated millions of times. You've begun.

---

## Notes (hard words explained)

- **[N1] Program:** a list of instructions that tells a computer what to do.
- **[N2] Programmer:** a person who writes programs.
- **[N3] Algorithm:** a clear, step-by-step list of instructions to solve a problem. It can be written in words, drawn, or written in code.
- **[N4] Machine code:** the instructions a CPU understands directly, written in binary (0s and 1s).
- **[N5] High-level language:** a programming language that is easy for people to read and write, like Python. It must be translated into machine code.
- **[N6] Interpreter:** a program that reads code line by line and runs each line straight away. Python uses one.
- **[N7] Thonny:** a free, simple program (an "IDE") for writing and running Python, made for beginners.
- **[N8] Shell:** the part of Thonny (marked `>>>`) where Python shows output, and where you can type one line to test it.
- **[N9] Function:** a named, ready-made instruction (like `print`) that does a job. You "call" it by writing its name with brackets.
- **[N10] String:** text in a program, written inside quotes, like `"Hello"`.
- **[N11] Sequence:** running instructions one after another, in order, from top to bottom.
