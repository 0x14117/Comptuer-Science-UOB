# Programming Week 1, Day 2: Print, Text, Comments and Errors

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-01` folder, notebook, a pen

---

## Hello again, my friend

Yesterday you wrote your first program. Today you'll make `print` do much more: numbers, many things on one line, empty lines, quotes inside text, and pictures made of letters. You'll learn to leave **notes** in your code for people. And you'll learn the most useful skill a beginner can have: reading an **error message** calmly, like a letter from Python, instead of panicking.

## Yesterday, today, tomorrow

- **Yesterday:** program, algorithm, Python, Thonny, and your first `print`.
- **Today:** `print` in depth, **strings**, special characters, **comments**, and reading **errors**.
- **Tomorrow (Lab 1):** you'll write Baba's first counting program, using everything from Days 1 and 2.

## Our story: A letter from Python (Programming, Chapter 2)

In the second class, Imran's program went red.

He had typed carefully, five lines, and pressed F5. Instead of his words, the Shell filled with red text. Imran pushed his chair back as if the computer had bitten him.

"I broke it," he whispered.

Sir Rahim walked over, slowly, and read the screen. Then he smiled.

"You didn't break anything. The computer wrote you a **letter**. Most students never read it. They just panic, or delete everything and start again." He pointed to the last red line. "Read it to me. Out loud."

Imran read: "NameError: name 'Print' is not defined. Did you mean: 'print'?"

"So what's wrong?"

Imran looked at his code. Line 3: `Print("I like cricket")`. A capital **P**.

"It... it even told me the answer," he said.

"Python is a strict teacher," Sir Rahim said, "but a fair one. It always tells you **where** it got confused, and **why**. Your job is not to never make mistakes. Your job is to **read** the letter."

Zarak wrote in his notebook: *Errors are letters. Read the last line first.*

> **Big question for you:** When someone corrects you, a teacher, a parent, a friend, do you **read the letter**, or do you just feel bad? What would change if you treated every correction as useful information instead of an attack?

---

## Today's goals

1. Print **numbers**, **sums** and **several things** on one line.
2. Understand the difference between `2 + 3` and `"2 + 3"`.
3. Use quotes inside text, and the special characters `\n` and `\t`.
4. Write **comments** with `#`.
5. Read an **error message** and fix the mistake: `SyntaxError`, `NameError`, `TypeError`, `IndentationError`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** for 10 minutes. Then, in Notepad, type these 5 times each: `# " ' \ * + ,`. The backslash `\` is usually just above **Enter**. Find it now; you'll need it today.

---

## Part 1: `print` can do more

Open Thonny. Make a new file (**File → New**) and save it at once as `day2-print.py` in `Programming\Week-01`. Type each example, then **Ctrl + S** and **F5**.

**Before you run each one, predict.** Write in your notebook what you think will appear. Then run it and compare. (Remember ICT: "predict before Enter".)

### 1. Numbers don't need quotes

```python
print(45)
print(2 + 3)
print(10 * 4)
```

Output:

```
45
5
40
```

Python **calculates** first, then prints the answer.

### 2. Text vs numbers: the quotes make the difference

```python
print(2 + 3)
print("2 + 3")
```

Output:

```
5
2 + 3
```

Without quotes, `2 + 3` is a **calculation**. With quotes, `"2 + 3"` is just **text**: five characters, printed exactly as they are. Python doesn't look inside quotes; it copies them.

> 💭 **Pause and think:** A child who reads "2 + 3" out loud and a child who **answers** it are doing two different things. Inside quotes, Python **reads aloud**. Outside quotes, Python **answers**.

### 3. Many things on one line: the comma

```python
print("Sheep in the morning:", 45)
print("Total sheep:", 40 + 5)
print("Zarak", "Imran", "Sir Rahim")
```

Output:

```
Sheep in the morning: 45
Total sheep: 45
Zarak Imran Sir Rahim
```

Put a **comma** between things, and `print` shows them all on one line, with **one space** between each. You can mix text and numbers this way.

### 4. An empty line

```python
print("Assalam o Alaikum")
print()
print("Khuda Hafiz")
```

`print()` with nothing inside prints an **empty line**. Use it to make your output easy to read.

### 5. Text + text: joining strings

```python
print("5" + "3")
print("Zar" + "ak")
```

Output:

```
53
Zarak
```

Surprise! With strings, `+` doesn't add. It **joins** them together, one after the other. This is called **concatenation** **[N1]**. `"5"` and `"3"` are text, so they're joined into `53`, not added to `8`.

### 6. Text × number: repeating

```python
print("-" * 20)
print("Ha" * 3)
```

Output:

```
--------------------
HaHaHa
```

A string **times** a number repeats it. `"-" * 20` is a quick way to draw a line.

---

## Part 2: Strings in depth

A **string** is text inside quotes. Python lets you use **double** quotes `" "` or **single** quotes `' '`. Both are the same:

```python
print("Buner")
print('Buner')
```

Just **start and end with the same kind**. `"Buner'` is an error.

### Quotes inside quotes

What if your text has a quote inside?

```python
print('Baba said "Come home!"')
print("It's my book.")
```

Output:

```
Baba said "Come home!"
It's my book.
```

**Rule:** if the text has `"` inside, wrap it in `' '`. If it has `'` inside (like **it's**), wrap it in `" "`.

### Special characters: the backslash `\`

Some characters can't be typed directly inside a string, so Python uses a **backslash** `\` followed by a letter. This is called an **escape character** **[N2]**:

| You type | It means | Example | Output |
|---|---|---|---|
| `\n` | **n**ew line | `print("Line one\nLine two")` | Line one *(new line)* Line two |
| `\t` | **t**ab (a wide space) | `print("Name:\tZarak")` | Name:&nbsp;&nbsp;&nbsp;&nbsp;Zarak |
| `\"` | a `"` inside `" "` | `print("He said \"yes\"")` | He said "yes" |
| `\\` | one real backslash | `print("C:\\BSCS")` | C:\BSCS |

Try them all. `\n` is the one you'll use most.

### Many lines at once: triple quotes

```python
print("""Buner
is
beautiful""")
```

Three quotes `"""` at the start and the end let your string go over **many lines**, exactly as you typed them.

---

## Part 3: Comments: notes for people

A **comment** **[N3]** is a note in your code that Python **ignores**. It starts with `#`. Everything after `#` on that line is for **people**, not for the computer.

```python
# My first program about Baba's flock
# Written by Zarak, Week 1

print("Baba's flock")    # the title
print("-" * 12)          # a line under the title
print("Sheep:", 45)
```

Output:

```
Baba's flock
------------
Sheep: 45
```

No comment appears in the output. Python skipped them.

### Why write comments?

- **For others:** your teacher, your partner, or anyone who reads your code understands it faster.
- **For future you:** in three weeks, you'll forget why you wrote something. A comment reminds you.
- **To switch a line off:** put `#` in front of a line to stop it running, without deleting it. This is called **commenting out**.

```python
print("This line runs")
# print("This line does not run")
```

**Good habit from today:** start **every** program with 2 comment lines: what it does, and who wrote it (and when).

> 💭 **Pause and think:** A comment is a message to someone you may never meet: a future reader of your code. Is writing a clear comment a kind of good manners? Who in your life left you "comments" that helped you later: advice, a note, a lesson?

---

## Part 4: Reading errors like a detective

Every programmer makes errors **every day**. The difference between a beginner and an expert is not the number of errors. It's how fast they **read** and **fix** them.

### How to read an error message

When something goes wrong, Thonny shows red text in the Shell, like this:

```
Traceback (most recent call last):
  File "C:\...\day2-print.py", line 3, in <module>
    Print("I like cricket")
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

Read it from the **bottom up**:

1. **The last line** is the most important. It has the **type** of error (`NameError`) and a **message** in English.
2. **The line number** (`line 3`) tells you **where** Python got confused.
3. **The code** under it shows that line, so you can look at it.

(The exact words can be a little different in your version of Python, and Thonny may add its own friendly explanation. The idea is the same.)

### The four errors you'll meet this week

**1. `SyntaxError`: Python can't understand the grammar.**

**Syntax** **[N4]** means the grammar rules of a language. Like a sentence with a missing full stop, the code is "badly written".

```python
print("hi)
```
```
SyntaxError: unterminated string literal (detected at line 1)
```

The string started with `"` but never ended. (**Unterminated** means "not finished".) Other syntax errors:

```python
print("hi"
```
```
SyntaxError: '(' was never closed
```

```python
print "hi"
```
```
SyntaxError: Missing parentheses in call to 'print'. Did you mean print(...)?
```

**2. `NameError`: Python doesn't know this name.**

```python
Print("hi")
```
```
NameError: name 'Print' is not defined. Did you mean: 'print'?
```

Python is **case-sensitive** **[N5]**: `print` and `Print` are two different words. Another common one: forgetting the quotes.

```python
print(Zarak)
```
```
NameError: name 'Zarak' is not defined
```

Without quotes, Python thinks `Zarak` is a **name** of something, not text. (Next week you'll learn to make names like that, called **variables**.)

**3. `TypeError`: the wrong kind of thing.**

```python
print("Sheep: " + 45)
```
```
TypeError: can only concatenate str (not "int") to str
```

You can't **join** text and a number with `+`. (`str` means string; `int` means a whole number.) Fix: use a **comma** instead: `print("Sheep:", 45)`.

**4. `IndentationError`: a space at the start of a line.**

```python
 print("hi")
```
```
IndentationError: unexpected indent
```

There's one space before `print`. In Python, spaces at the **start** of a line have a meaning (you'll learn it in Week 4), so you can't add them by accident. Lines in a simple program start at the left edge.

### The detective's checklist

| Look for | Example of the mistake |
|---|---|
| A missing or extra **quote** | `print("hi)` |
| A missing **bracket** | `print("hi"` |
| A **capital** letter where there shouldn't be | `Print`, `PRINT` |
| A **spelling** mistake | `pritn("hi")` |
| **Text without quotes** | `print(Zarak)` |
| A **space** at the start of the line | ` print("hi")` |
| **Curly quotes** `“ ”` copied from Word or WhatsApp | `print(“hi”)`: always type quotes **in Thonny** |

> **Important:** sometimes the real mistake is on the line **before** the one Python names. If you can't find anything wrong on line 5, look at line 4: maybe a bracket or a quote was never closed there.

### Logic errors: when nothing turns red

Some mistakes give **no** error at all:

```python
print("Sheep in the evening:", 45 + 1)
```

If you meant `45 - 1`, Python won't complain. It prints `46` happily. This is a **logic error** **[N6]**: the program runs, but the answer is wrong. Python can find grammar mistakes, but it can't read your **mind**. That's why you must always **check the output** with your own eyes.

---

## Part 5: The fix-it game (15 minutes)

Type this broken program **exactly** as it is, mistakes and all. Save it as `fix-me.py`. Run it, read the error, fix **one** mistake, run again. Repeat until it works.

```python
# A broken program
print("Welcome to Buner)
Print("The mountains are green.")
print("Baba has", 45 "sheep.")
 print("Imran's village is Pir Baba.")
print("Goodbye!"
```

When it works, the output is:

```
Welcome to Buner
The mountains are green.
Baba has 45 sheep.
Imran's village is Pir Baba.
Goodbye!
```

Write in your notebook: for each mistake, the **line number**, the **error type** Python gave you, and your **fix**. (There are 5 mistakes. Did Python always point to the right line?)

---

## Summary (read twice)

- `print(2 + 3)` **calculates** (5); `print("2 + 3")` prints the **text** as it is.
- A **comma** prints several things on one line, with spaces: `print("Sheep:", 45)`.
- `print()` prints an empty line.
- `+` with strings **joins** them; `*` with a string and a number **repeats** it.
- Use `' '` around text with `"` inside, and `" "` around text with `'` inside.
- `\n` = new line, `\t` = tab; `"""` for many lines.
- `#` starts a **comment**: a note for people, ignored by Python.
- Read errors **bottom up**: type, message, line number. Common errors: `SyntaxError`, `NameError`, `TypeError`, `IndentationError`.
- A **logic error** gives no red text, just a wrong answer. Always check your output.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including `# \ * + ,`. I can find the backslash.
- [ ] Ran all six `print` examples in Part 1, and **predicted** each one first.
- [ ] Can explain why `print("5" + "3")` shows `53`.
- [ ] Printed quotes inside quotes, and used `\n`, `\t` and `"""`.
- [ ] Wrote a program that starts with 2 comment lines, and commented out one line.
- [ ] Made (and read) a `SyntaxError`, a `NameError`, a `TypeError` and an `IndentationError`.
- [ ] Fixed all 5 mistakes in `fix-me.py` and wrote them in my notebook.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Fix one error at a time.** Python stops at the **first** problem it finds. Fix that one, save, run again. Don't try to fix five things at once; you might add a sixth.

## Study tip

**Start a "bug diary".** In the back of your Programming notebook, write every error you meet: what you typed, what Python said, and the fix. (A **bug** **[N7]** is programmer slang for a mistake in code.) In a few weeks, you'll notice you make the same 4 or 5 mistakes again and again. Once you know your own mistakes, you stop making them.

---

## Revision questions

1. What is the difference between `print(10 + 5)` and `print("10 + 5")`? Write both outputs.
2. What does `print("Ab" * 4)` show?
3. What does `print("7" + "7")` show? Why not 14?
4. How do you print this exact line: `It's Baba's stick.`?
5. What do `\n` and `\t` do?
6. What is a comment? Give 2 reasons to write comments.
7. Name the error and the fix: `print("Hello"`
8. Name the error and the fix: `print(Buner)`
9. What is a logic error? Why can't Python find it for you?

## Homework

1. Write `my-card.py`. Start with 2 comment lines. Then print a little "visiting card" for yourself, using a line of `=` signs (with `*`) at the top and bottom, your name, your village, and your university, and one empty line before the bottom line.
2. Write a program with **one** `print` that uses `\n` to print your name, your village and your district on **3** lines.
3. Fill in your **bug diary** with at least 4 errors from today.

---

## Connections: how today links to everything else

- **ICT:** typing symbols like `\`, `#` and `*` quickly; "predict before Enter".
- **Yesterday:** `print`, strings, sequence, and your first `SyntaxError`.
- **Tomorrow (Lab 1):** Baba's counting program, with `print`, comments and calculations.
- **Next week:** **variables**: giving names to values, so `print(Zarak)` can work.
- **Week 4:** why spaces at the start of a line matter (`if` blocks).
- **Week 14:** errors and exceptions in depth: making programs that never crash.

## End of Programming, Chapter 2

That night, Zarak sat with Baba by the fire. Baba was mending a rope, his fingers slow and sure.

"Today the computer shouted at Imran in red letters," Zarak said. "He thought he had broken it."

"And had he?"

"No. He had written `Print` with a big P. The computer couldn't understand him, and it said so. It even said where."

Baba pulled the knot tight and tested it. "When I was young," he said, "my father taught me to read the sky. Red in the evening, good weather tomorrow. Grey wind from the west, bring the sheep down." He looked at Zarak. "The sky never lied to me. It only spoke in its own language. The shepherds who died in storms were not the ones who made mistakes. They were the ones who didn't read the sky."

Zarak opened his notebook and, under *Errors are letters*, wrote a second line:

*Read the sky.*

---

## A word for you before you sleep

Today you broke a program on purpose and fixed it again, five times. Most people are afraid of red text on a screen. You're not, any more. Every error message you read makes you a little stronger, because the next time, you'll see it coming. A programmer isn't someone who never sees errors. A programmer is someone who isn't afraid of them.

---

## Notes (hard words explained)

- **[N1] Concatenation:** joining two strings together, end to end, with `+`. `"Zar" + "ak"` gives `"Zarak"`.
- **[N2] Escape character:** a backslash `\` followed by a letter, inside a string, that means something special, like `\n` (new line) or `\t` (tab).
- **[N3] Comment:** a note in your code, starting with `#`, that Python ignores. It's written for people.
- **[N4] Syntax:** the grammar rules of a programming language: where brackets, quotes and commas must go.
- **[N5] Case-sensitive:** capital and small letters are treated as different. In Python, `print`, `Print` and `PRINT` are three different words.
- **[N6] Logic error:** a mistake that gives no error message, but makes the program give a wrong result.
- **[N7] Bug:** a mistake in a program. **Debugging** means finding and fixing bugs.
