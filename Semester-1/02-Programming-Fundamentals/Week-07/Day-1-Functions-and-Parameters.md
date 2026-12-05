# Programming Week 7, Day 1: Functions: Giving a Name to Your Code

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-07` folder, your `pens.py` from Lab 6, notebook, a pen

---

## Welcome to Week 7, my friend

For six weeks, you've been typing the same lines again and again. On Friday you circled them and gave them names: `is_prime`, `draw_pen`, `ask_number`. This week, Python learns those names. You'll write your own **functions**: small, named pieces of code that you write **once** and use as many times as you like. This is the last big idea before the midterm, and maybe the most important one in the whole course.

## Yesterday, today, tomorrow

- **Last week:** `for` loops, `range`, nested loops, `break`, `continue`, the debugger.
- **Today:** **`def`**: making your own function; **calling** it; **parameters** (giving it information); functions that use other functions; watching a function run with the debugger.
- **Tomorrow:** **`return`** (getting an answer **back** from a function), and **scope** (which variables a function can see).

## Our story: Make the dough (Programming, Chapter 31)

On Monday, Zarak arrived early and put his pages on Sir Rahim's desk: the printouts from the floor of his room, with seven circles in red pen and a name written above each one.

Sir Rahim turned the pages slowly. He stopped at **is_prime**. Then at **draw_pen**. Then at **ask_number**.

"Who told you to do this?"

"Nobody, sir. I just got tired of typing the same lines."

Sir Rahim laughed, a real laugh, and the students coming in looked up. "Zarak, every programmer in the world gets tired of typing the same lines. The lazy ones keep typing. The good ones do exactly what you did." He held up the page. "You've invented the **function**. Python has had them for thirty years, but you found them by yourself, and that means you'll understand them better than anyone in this room."

Imran leaned over to look. "I have the same thing," he said, a bit embarrassed. "In my programs. The bit that asks for a number from 1 to 10. I've copied it about eight times."

"Then today," said Sir Rahim, picking up a marker, "you'll both learn a new word. It's only three letters long." He wrote on the board, big:

```python
def
```

"Short for **define**. It means: *here is a name, and here are the steps that go with it.* Zarak, your grandmother says 'make the dough', doesn't she? This is how you teach the computer to say it."

> **Big question for you:** When Bibi says "make the dough", she doesn't think about every step any more. Her hands know them. That frees her mind to think about other things: the fire, the guests, the conversation. What would your day be like if you had to think about **every** small step of everything you do? What does "giving a name to the steps" set free?

---

## Today's goals

1. Explain what a function is, and name functions you've already used.
2. **Define** a function with `def`, and **call** it.
3. Give a function information with **parameters**, and call it with **arguments**.
4. Write functions that call other functions.
5. Step **into** a function with the debugger (F7) and watch it run.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `def draw_pen(pen_number, count):` and `draw_pen(1, 6)`

---

## Part 1: You've used functions since Day 1

Look at these:

```python
print("Hello")
name = input("Name: ")
size = len("Buner")
age = int("19")
dice = random.randint(1, 6)
```

`print`, `input`, `len`, `int`, `random.randint`: these are all **functions** **[N1]**. Each one is a **name** for a set of steps that someone else wrote. You've never seen the code inside `print`, and you don't need to. You write its name, put something in the brackets, and it does its job.

Every function call has the same shape:

```
name(something inside the brackets)
```

Today, you'll make your **own**.

> 💭 **Pause and think:** You've used `print` hundreds of times without knowing how it works inside. Is that a problem? You also use a mobile phone, a motorbike, a light switch, without knowing how they work inside. When is it fine to use something without understanding the inside? When is it not?

---

## Part 2: Your first function

Create `Programming\Week-07\first-function.py` and type:

```python
def greet():
    print("Assalam o Alaikum!")
    print("Welcome to the lab.")
```

Press **F5**. What happens?

**Nothing.** No output at all.

That's correct! You've only **defined** **[N2]** the function: you've told Python "here is a name, `greet`, and here are its steps". You haven't told it to **do** them yet. It's like Bibi teaching you how to make dough: that doesn't make any dough.

Now add one line at the bottom, **not** indented:

```python
def greet():
    print("Assalam o Alaikum!")
    print("Welcome to the lab.")

greet()
```

Run it:

```
Assalam o Alaikum!
Welcome to the lab.
```

The line `greet()` is a **call** **[N3]**: "do the steps called `greet`, now". Add two more calls:

```python
greet()
greet()
greet()
```

The greeting appears three times. You wrote the steps **once**.

### The parts of a function

```python
def greet():                          # 1. the header line
    print("Assalam o Alaikum!")       # 2. the body (indented)
    print("Welcome to the lab.")

greet()                               # 3. the call
```

1. **`def`**, then the **name**, then **brackets** `()`, then a **colon** `:`. Just like `if` and `for`, the colon means "a block is coming".
2. The **body**: the steps, **indented** (4 spaces, Thonny does it for you).
3. The **call**: the name with brackets, **not** indented, outside the function.

### Naming functions

Same rules as variables: small letters, underscores between words, no spaces, can't start with a number. A good function name is usually a **verb** (a doing word), because a function **does** something: `greet`, `draw_pen`, `ask_number`, `print_receipt`, `count_vowels`.

### Define first, call after

Python reads your file from top to bottom. It must **see** the `def` before the call. Try this:

```python
hello()

def hello():
    print("Hi!")
```

```
NameError: name 'hello' is not defined
```

Python reached `hello()` on line 1 and had never heard of `hello`. The rule: **put all your functions at the top of the file, and the main program at the bottom.**

### Don't forget the brackets

Change a call to `greet` (no brackets). Run. Nothing happens, and no error! Without `()`, you only **mention** the function; you don't call it. Like saying "make the dough" in a whisper that nobody hears. **The brackets are what make it run.**

---

## Part 3: Parameters: giving a function information

`greet` always says the same thing. That's not very useful. Bibi's "make the dough" changes: dough for 3 people, dough for 12 guests at Eid. A function needs a way to be **told** things.

```python
def greet(name):
    print(f"Assalam o Alaikum, {name}!")
    print("Welcome to the lab.")

greet("Imran")
greet("Zarak")
greet("Sir Rahim")
```

```
Assalam o Alaikum, Imran!
Welcome to the lab.
Assalam o Alaikum, Zarak!
Welcome to the lab.
Assalam o Alaikum, Sir Rahim!
Welcome to the lab.
```

Inside the brackets of the `def`, `name` is a **parameter** **[N4]**: a variable that gets its value **from the call**. When you call `greet("Imran")`, the value `"Imran"` is the **argument** **[N5]**. Python puts it into `name`, then runs the body.

| | Where? | Example |
|---|---|---|
| **Parameter** | in the `def` line: the empty box | `def greet(name):` |
| **Argument** | in the call: what goes **into** the box | `greet("Imran")` |

The argument can be anything that has a value: text, a number, a variable, even a sum:

```python
student = input("Your name: ")
greet(student)
```

### More than one parameter

Separate them with commas:

```python
def draw_row(char, count):
    print(char * count)

draw_row("*", 10)
draw_row("-", 20)
draw_row("o", 6)
```

```
**********
--------------------
oooooo
```

**The order matters.** The first argument goes into the first parameter, the second into the second. Watch:

```python
def welcome(name, city):
    print(f"Welcome, {name} from {city}!")

welcome("Imran", "Buner")
welcome("Buner", "Imran")
```

```
Welcome, Imran from Buner!
Welcome, Buner from Imran!
```

Python doesn't know which is a name and which is a city. It just fills the boxes **in order**.

### The wrong number of arguments

Call `draw_row("*")` with only one argument:

```
TypeError: draw_row() missing 1 required positional argument: 'count'
```

Read it slowly: "`draw_row` is missing 1 argument, the one called `count`." Python tells you exactly which box is empty. (Too many arguments gives a similar error: `takes 2 positional arguments but 3 were given`.)

---

## Part 4: Baba's pens, shorter

Open your `pens.py` from Lab 6. The same 4 lines draw a pen **twice**: once for the full pens, once for the last pen. Exactly the kind of thing Zarak circled.

Save a copy as `Programming\Week-07\pens-v2.py` and change it:

```python
# pens-v2.py: draw the animals in their pens, with a function
# Written by Zarak, Week 7

def draw_pen(pen_number, count):
    print(f"Pen {pen_number}: ", end="")
    for animal in range(count):
        print("o", end="")
    print()

# ----- Main program -----
animals = int(input("How many animals? "))
pen_size = int(input("How many in each pen? "))

full_pens = animals // pen_size
left_over = animals % pen_size

for pen in range(1, full_pens + 1):
    draw_pen(pen, pen_size)

if left_over > 0:
    draw_pen(full_pens + 1, left_over)
```

Test it with 45 and 6. The output is **exactly** the same as before. But look at the main program: it reads almost like English. "For each pen, draw the pen. If animals are left over, draw one more pen."

Now imagine Baba says: "Put a `|` at the end of each pen, so I can see where it stops." In the old program, you'd change **two** places (and maybe forget one). Now you change **one**: add `print("|")` instead of the last `print()` in `draw_pen`. Try it.

**Fix it once, fixed everywhere.** That's the biggest reason functions exist.

---

## Part 5: Functions that use functions

A function's body can call **other** functions, even ones you wrote. Here's a box, built from `draw_row`:

```python
def draw_row(char, count):
    print(char * count)

def draw_box(width, height):
    draw_row("#", width)
    for row in range(height - 2):
        print("#" + " " * (width - 2) + "#")
    draw_row("#", width)

draw_box(6, 4)
```

```
######
#    #
#    #
######
```

`draw_box` uses `draw_row` for the top and the bottom. Small functions, put together, make bigger ones. That's how all big programs are built: not as one long list of lines, but as **tools made from smaller tools**.

Another one. Last week's times table, with each row drawn by a function:

```python
def times_row(n, size):
    for c in range(1, size + 1):
        print(f"{n * c:4}", end="")
    print()

for r in range(1, 6):
    times_row(r, 5)
```

The nested loop is still there, but now it's split in two: the **inner** loop lives inside the function, the **outer** loop calls it. Each part is short enough to understand at a glance.

---

## Part 6: Watch a function run (the debugger)

Do you remember **F7**, step **into**, from last week? Now it finally has a job.

1. Open `pens-v2.py`.
2. Press **Ctrl + F5** to start the debugger. Make sure **View → Variables** is open.
3. Press **F6** to step over the lines and answer the `input` questions (use 8 and 6).
4. When the highlight reaches `draw_pen(pen, pen_size)`, press **F7**.

Thonny opens a **new small window** for the function. Inside it, `pen_number` is 1 and `count` is 6: the arguments arrived in their boxes. Press **F6** a few times and watch the `o`s appear. When the function ends, the window closes, and you're back in the main program, on the next line.

Press **F7** again on the second call, `draw_pen(full_pens + 1, left_over)`. This time `pen_number` is 2 and `count` is 2. **Same steps, different values.**

> 💭 **Pause and think:** When the function finishes, its little window **closes**, and its boxes (`pen_number`, `count`) disappear. The function doesn't remember anything from the last time it was called. Each call starts fresh. Is that a good thing or a bad thing? (Tomorrow you'll see why it's very good.)

---

## Part 7: Why functions?

| Reason | What it means |
|---|---|
| **Write once, use many times** | `greet()` three times; `draw_pen` for every pen |
| **Fix once** | A bug in `draw_pen` is fixed in one place, and every pen is fixed |
| **Names explain** | `draw_box(6, 4)` says what it does; 6 lines of loops don't |
| **Small pieces** | Test one small function at a time, instead of one huge program |
| **Share** | You can give your function to Imran, and he can use it without reading the inside, like you use `print` |

Programmers have a rule for this: **DRY**, *Don't Repeat Yourself*. When you see the same lines twice, think "function". When you see them three times, write it.

---

## Summary (read twice)

- A **function** is a name for a set of steps. You've used many: `print`, `input`, `len`, `int`, `random.randint`.
- `def name():` **defines** a function. The body is indented. Defining does **nothing** visible.
- `name()` **calls** it: runs the steps. The **brackets** make it run.
- **Define before calling**: functions at the top, main program at the bottom.
- **Parameters** are the boxes in the `def` line; **arguments** are the values you put in them when you call. They're matched **in order**.
- Wrong number of arguments → `TypeError: ... missing 1 required positional argument`.
- Functions can call other functions: small tools make bigger tools.
- In the debugger, **F7** steps **into** a function call.
- **DRY:** Don't Repeat Yourself.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Named 5 functions I already knew.
- [ ] Wrote `greet()`, saw that defining does nothing, then called it 3 times.
- [ ] Saw the `NameError` when calling before defining; and what happens without brackets.
- [ ] Wrote `greet(name)` and `draw_row(char, count)`; swapped arguments to see that order matters.
- [ ] Rewrote Baba's pens with `draw_pen`; added the `|` in one place.
- [ ] Built `draw_box` from `draw_row`.
- [ ] Stepped into `draw_pen` with F7 and watched the parameters.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Name the function before you write it.** Before typing any `def`, say in one sentence what it does: "draws one pen of `count` animals". If the sentence needs the word **and** ("draws a pen **and** asks for the next number **and** adds up the total"), it's doing too much. Split it into two or three functions. One function, one job.

## Study tip

**Explain it to someone at home.** Tonight, explain functions to someone who has never programmed, using something from their own life: a recipe, a prayer, a chore. ("When Bibi says 'make the dough', that's a function call. The flour is the argument.") If you can explain it in their words, you've really understood it.

---

## Revision questions

1. Name four functions you used before this week.
2. What is the difference between **defining** a function and **calling** it?
3. What is printed by this program? Why?
   ```python
   def shout():
       print("HELLO!")
   ```
4. What's the difference between a **parameter** and an **argument**? Point to each in `def greet(name):` and `greet("Laila")`.
5. What does this print?
   ```python
   def show(a, b):
       print(a, "then", b)

   show(3, 7)
   show(7, 3)
   ```
6. Why must the `def` come before the call?
7. Give two reasons why functions make programs better.

## Homework

1. Write `banner.py`: a function `banner(text)` that prints the text between two lines of `=` exactly as long as the text. Call it with `"BUNER"` and `"PROGRAMMING FUNDAMENTALS"`. (Hint: `len(text)`.)
2. Write `square-fn.py`: a function `draw_square(size, char)` that draws a filled square. Call it 3 times with different sizes and characters.
3. Write `three-tables.py`: a function `print_table(n)` that prints the `n` times table from `n x 1` to `n x 10`. Call it for 7, 8 and 9.

---

## Connections: how today links to everything else

- **Last week (Chapter 30):** the seven circles. Today, `draw_pen` came to life.
- **Week 1:** your very first line was `print("...")`, a function call. Now you know what that means.
- **Week 6:** the debugger's F7 key, which did little before, now steps **into** your functions.
- **ICT Week 6:** **styles** in Word: set up a look once (like Heading 1), use it everywhere, change it in one place and every heading changes. Functions are the same idea for code.
- **Tomorrow:** **`return`**: functions that give an **answer** back, like `len` and `int` do.
- **Later:** every big program you'll ever write, including the Flock Manager in Week 16, is built from functions.

## End of Programming, Chapter 31

That evening, Bibi was making bread when Zarak came in with the laptop. He put it on the shelf by the flour tin, where she could see it.

"Bibi, look. I taught it your word."

On the screen:

```python
def make_dough(people):
    print(f"Flour for {people} people")
    print("Water, a little salt")
    print("Knead, knead, knead")
```

He typed `make_dough(5)` in the Shell and pressed Enter. Then `make_dough(12)`.

Bibi wiped her hands and looked at it for a long time. "Five, and then twelve. It changed the amount by itself."

"That's the parameter, Bibi. You tell it how many people. It knows the rest."

She nodded slowly, then pointed at the screen with a floury finger. "And when the dough is made? Where does it go? Dough is no good if it stays in the bowl."

Zarak opened his mouth. And closed it. His function printed words about the dough. It didn't actually **give** anything back.

"Tomorrow," he said. "Tomorrow I learn how to give it back."

"Good," said Bibi, and handed him a ball of real dough. "Until then, you can use this one."

---

## A word for you before you sleep

Today you crossed a line that many beginners never cross. Until now, you wrote programs as one long list of steps. From today, you can build **tools**, and then build with your tools. Every big program in the world, from WhatsApp to the software that runs a bank, is made this way: small functions with good names, put together. You found the idea yourself, by noticing what you kept repeating. Keep noticing. That's what programmers do.

---

## Notes (hard words explained)

- **[N1] Function:** a named piece of code that does one job. You write it once and run it whenever you want by writing its name with brackets.
- **[N2] Define:** to make a function: say its name, its parameters, and its steps, using `def`. Defining doesn't run the steps.
- **[N3] Call:** to run a function, by writing its name followed by brackets, like `greet()`.
- **[N4] Parameter:** a variable in the `def` line that receives a value when the function is called. Like an empty box with a label.
- **[N5] Argument:** the actual value you give a function when you call it. It goes into the matching parameter.
- **DRY:** "Don't Repeat Yourself": a programmers' rule that the same code should not be written in more than one place.
