# Programming Week 7, Day 2: `return` Values and Scope

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-07` folder, notebook, a pen

---

## Hello again, my friend

Yesterday your functions **did** things: printed greetings, drew pens and boxes. But Bibi asked a good question: *where does the dough go?* Today your functions learn to give something **back**. A function that hands back an answer can be used inside sums, inside `if`s, inside other functions. You'll also learn a quiet but very important rule: what happens inside a function **stays** inside the function.

## Yesterday, today, tomorrow

- **Yesterday:** `def`, calling, parameters and arguments, functions using functions, F7 in the debugger.
- **Today:** **`return`**; the difference between **printing** and **returning**; functions that return `True`/`False`; `return` ends a function **early**; a function that asks for **input** and returns it; **scope** (local variables); **default** values for parameters.
- **Tomorrow (Lab 7):** you build your **toolbox**: `is_prime`, `draw_pen`, `ask_number` and more, in one file, and use them in other programs with `import`.

## Our story: The errand (Programming, Chapter 32)

On Tuesday morning, before university, Baba called Zarak to the door. He put a folded 500-rupee note in his hand.

"Two kilos of sugar from Haji Sahib's shop. Bring the change."

Zarak walked down to the bazaar. On the way he did sums in his head: sugar is about 160 a kilo, so 320, so 180 change... no, the price went up last month... He bought the sugar, counted the change twice, and walked home.

He gave Baba the bag of sugar and Rs 160 in change.

Baba didn't ask how the sums went in Zarak's head. He didn't ask which way he walked, or what the shopkeeper said about the weather. He took the sugar and the change, and put them away.

It was only on the bus to university that Zarak saw it, and laughed out loud, so that the man next to him moved his bag.

Baba had **called** him. The 500 rupees was the **argument**. The sugar and the change were what came **back**. And all the sums in Zarak's head, the guesses, the counting twice: they stayed in Zarak's head. Baba never saw them. He didn't need to.

In class, he told Sir Rahim. Sir Rahim listened, then wrote one word on the board.

```python
return
```

"That," he said, "is the walk home with the sugar."

> **Big question for you:** Baba trusted Zarak with the errand, and didn't need to know the details of how it was done. Trust lets people share work. But sometimes it's important to know the details: a doctor's medicine, a builder's foundations. When is it right to say "I don't need to know how, just bring me the result"? When is it not?

---

## Today's goals

1. Write functions that **return** a value with `return`.
2. Explain the difference between **printing** a value and **returning** it.
3. Use a returned value in a sum, a variable, an `if`, or another call.
4. Write functions that return `True` or `False`, and functions that return early.
5. Explain **scope**: variables made inside a function are **local**.
6. Give a parameter a **default** value.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `def square(n):` and `    return n * n`

---

## Part 1: `return`: giving an answer back

Remember `len("Buner")`? It doesn't **print** 5. It **gives back** 5, and you decide what to do with it: store it, print it, add to it. Now your functions can do the same.

Save as `Programming\Week-07\return.py`:

```python
def square(n):
    return n * n

answer = square(7)
print(answer)
```

Output: `49`.

What happened:

1. `square(7)` is called. Inside, `n` is 7.
2. `return n * n` works out `49`, and sends it **back** to the place where the function was called.
3. That place was `answer = square(7)`. So `square(7)` is **replaced** by `49`, and the line becomes `answer = 49`.

That's the key idea: **a function call that returns a value can be used anywhere a value can be used.**

```python
print(square(3) + square(4))     # 9 + 16 → 25
print(square(square(2)))         # square(4) → 16
```

### A useful example

```python
def rectangle_area(width, height):
    return width * height

room = rectangle_area(12, 8)
print(f"The room is {room} square feet.")
print(f"Carpet at Rs 50 a square foot: Rs {room * 50}")
```

```
The room is 96 square feet.
Carpet at Rs 50 a square foot: Rs 4800
```

---

## Part 2: Printing is not returning

This is the most common mistake with functions. Try both:

```python
def show_square(n):
    print(n * n)

def square(n):
    return n * n
```

Both **look** like they work in the Shell:

```
>>> show_square(5)
25
>>> square(5)
25
```

But now try to **use** the answer:

```python
x = show_square(5)
print(x)
```

```
25
None
```

`show_square` printed 25 on the screen and then gave back... nothing. Python's word for "nothing" is **`None`** **[N1]**. So `x` is `None`. And `show_square(5) + 1` crashes with `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`.

| | `print` inside the function | `return` from the function |
|---|---|---|
| Where does the value go? | to the **screen**, for a person to read | **back to the program**, to be used |
| Can you store it, add to it, check it with `if`? | No | Yes |
| Like... | Zarak shouting the price from the shop | Zarak bringing the change home |

**Rule:** if a function **works out** an answer, **return** it. Let the main program decide whether to print it. A function with no `return` (like `greet` or `draw_pen`) gives back `None`, and that's fine for functions whose job is to print.

> 💭 **Pause and think:** The function that **returns** is more useful than the one that **prints**, because the person who calls it can decide what to do with the answer. Is that true of people too? Is it better to give someone the answer, or to give it to them in a way they can **use**?

---

## Part 3: Functions that answer yes or no

A function can return `True` or `False`. Name these functions like a question: `is_...`, `has_...`.

```python
def is_even(n):
    return n % 2 == 0
```

`n % 2 == 0` is already `True` or `False`, so we can return it directly. Now it reads like English:

```python
if is_even(14):
    print("Even!")
```

### `return` ends the function at once

When Python reaches a `return`, it leaves the function **immediately**, like `break` leaves a loop. Nothing after it runs. We can use that:

```python
def bigger(a, b):
    if a > b:
        return a
    return b
```

If `a > b`, we return `a` and leave. We only reach the last line if `a > b` was false.

Here's Week 4's grade calculator as a function:

```python
def grade(marks):
    if marks >= 80:
        return "A"
    elif marks >= 65:
        return "B"
    elif marks >= 50:
        return "C"
    else:
        return "F"

print(grade(85), grade(70), grade(50), grade(49))
```

Output: `A B C F`.

### The circle round the prime lines: `is_prime`

Now Zarak's first circle becomes a real function:

```python
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if d * d > n:
            break
        if n % d == 0:
            return False
    return True
```

Read it like a story:

- Numbers below 2 are not prime: answer **False**, and leave.
- Try each divisor. If we pass the square root (`d * d > n`), stop trying.
- If any divisor divides `n` exactly: answer **False**, and leave **at once**. No flag needed, no `break` needed: `return` does both.
- If we get to the end without returning, nothing divided it: answer **True**.

Test it in the Shell after pressing F5 (Thonny lets you call your functions there!):

```
>>> is_prime(13)
True
>>> is_prime(91)
False
>>> is_prime(2)
True
```

Last week, counting the primes up to 100 needed a nested loop, a flag and two `break`s, all tangled together. Now:

```python
count = 0
for n in range(2, 101):
    if is_prime(n):
        count += 1
print(f"Primes up to 100: {count}")
```

Output: `Primes up to 100: 25`. The **question** "is it prime?" lives in the function. The main program only **asks** it.

---

## Part 4: A function that asks: `ask_number`

Zarak's third circle (and Imran's eight copies): ask for a number in a range, and keep asking until it's valid. A function can contain `input`, a loop, anything, and then return the result:

```python
def ask_number(prompt, low, high):
    number = int(input(prompt))
    while number < low or number > high:
        print(f"Please type a number from {low} to {high}.")
        number = int(input(prompt))
    return number

age = ask_number("Your age: ", 1, 120)
table = ask_number("Which times table (2-12)? ", 2, 12)
sheep = ask_number("How many sheep went out? ", 1, 500)
print(f"Age {age}, table {table}, sheep {sheep}")
```

Three different questions, three different ranges, **one** validation loop. Week 5's whole validation pattern is now one line wherever you need it.

---

## Part 5: Scope: what happens in the function stays in the function

Try this:

```python
def add_up(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

print(add_up(100))
print(total)
```

```
5050
NameError: name 'total' is not defined
```

`total` was made **inside** `add_up`. It's a **local variable** **[N2]**: it exists only while the function is running, and only **inside** it. When the function returns, `total` disappears, just like the little window in the debugger closed yesterday. The only thing that gets out is what you **return**.

This is the errand again. Zarak's sums in his head (local variables) stayed in his head. Only the sugar and the change came back.

The **scope** **[N3]** of a variable is the part of the program where it can be used. Parameters are local too: `n` doesn't exist outside `add_up`.

### Why this is a good thing

Two functions can use the same variable name without any trouble:

```python
def add_up(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total

def count_vowels(word):
    total = 0
    for letter in word.lower():
        if letter in "aeiou":
            total += 1
    return total
```

Both have a `total`. They never mix, because each lives in its own function. Imagine if every variable in a 10,000-line program had to have a different name! Scope keeps each function **private**, like a room with its own door.

### The rule for clean functions

- **Information goes IN through the parameters.**
- **Answers come OUT through `return`.**
- Everything else stays inside.

(A function **can** read a variable from the main program, and Python even has a way, `global`, to change one. Don't. A function that secretly depends on outside variables is hard to test and hard to reuse. Pass it what it needs.)

> 💭 **Pause and think:** Each function has its own private "room" of variables. Nobody outside can see in, and it can't see much out. That sounds lonely, but it makes the whole program safer: a mistake in one room can't mess up another. Are there places in life where privacy and clear "doors" make things work better? A family? A shop? A country's laws?

---

## Part 6: Default values

Sometimes a parameter almost always has the same value. You can give it a **default** **[N4]**:

```python
def draw_row(count, char="o"):
    print(char * count)

draw_row(6)          # uses the default "o"
draw_row(10, "*")    # uses "*"
```

```
oooooo
**********
```

If you leave the argument out, Python uses the default. You've already met one: `print`'s `end` has the default `"\n"` (a new line), and you change it with `end=" "`.

Rule: parameters **with** defaults go **after** the ones without.

---

## Part 7: How to lay out a program with functions

From today, write every program in this shape:

```python
# name-of-file.py: what it does
# Written by ..., Week 7

import random                  # 1. imports (if any)

MAX_SHEEP = 500                # 2. constants

def ask_number(...):           # 3. functions
    ...

def is_prime(n):
    ...

# ----- Main program -----     # 4. the main program, at the bottom
...
```

Someone reading it sees the **tools** first, then how they're **used**. It's also how Python needs it: defined before called.

---

## Summary (read twice)

- **`return value`** sends a value back to where the function was called. The call is **replaced** by the value.
- A call that returns can be used anywhere a value can: `x = f(3)`, `f(3) + 1`, `if f(3):`, `print(f(3))`.
- **Printing ≠ returning.** Print shows a person; return gives the program something to use. No `return` → `None`.
- `return` **ends the function at once**, like `break` for loops.
- Name yes/no functions like a question: `is_prime(n)`, `is_even(n)`; return `True` or `False`.
- Variables made in a function are **local**: they exist only inside it. That's its **scope**.
- In through **parameters**, out through **`return`**.
- Default values: `def draw_row(count, char="o"):`.
- Layout: imports, constants, functions, then the main program.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote `square` and used it in a sum and inside another call.
- [ ] Saw `None` from a function that prints instead of returning.
- [ ] Wrote `is_even`, `bigger` and `grade` (with early returns).
- [ ] Wrote `is_prime` and tested it in the Shell; counted primes to 100 in 4 lines.
- [ ] Wrote `ask_number` and used it for three different questions.
- [ ] Saw the `NameError` for a local variable outside its function.
- [ ] Used a default value in `draw_row`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Test functions in the Shell.** After pressing F5, every function in your file is ready to use in the Shell. Type `is_prime(97)`, `grade(64)`, `square(-3)`, and check the answers before your main program uses them. Test the **edges**: 0, 1, negative numbers, the exact boundary (`grade(65)`, `grade(64)`). A function you've tested on its own is a tool you can trust.

## Study tip

**Make a "functions I can write" page.** In your notebook, start a page with the name, the parameters and one line about what each function returns: `is_prime(n) → True/False`, `square(n) → n × n`, `ask_number(prompt, low, high) → a valid number`. Add to it every day this week. Before the midterm, this page is your toolbox on paper.

---

## Revision questions

1. What does `return` do? What does a function return if it has no `return`?
2. What does this print?
   ```python
   def double(n):
       return n * 2

   print(double(5) + double(1))
   ```
3. What's the difference between these two functions? Which is more useful, and why?
   ```python
   def area_a(w, h):
       print(w * h)

   def area_b(w, h):
       return w * h
   ```
4. What does this print?
   ```python
   def check(n):
       if n > 10:
           return "big"
       return "small"
       print("done")

   print(check(20))
   print(check(5))
   ```
5. What is a **local** variable? Why does `print(total)` after `add_up(100)` give an error?
6. Write `is_odd(n)`, which returns `True` if `n` is odd.
7. What does `draw_row(4)` print, if `def draw_row(count, char="o"):`?

## Homework

1. Write `circle.py`: a function `circle_area(r)` that returns 3.14 × r × r. Use it to print the area of circles with radius 1, 5 and 10, to 2 decimal places.
2. Write `max3.py`: a function `biggest(a, b, c)` that returns the biggest of three numbers. (Hint: you can use `bigger` from today inside it!) Test with (3, 9, 5), (9, 3, 5), (5, 3, 9).
3. Write `vowels.py`: a function `count_vowels(word)` that returns how many vowels a word has. In the main program, ask for 3 words (with a `for` loop) and print the count for each.

---

## Connections: how today links to everything else

- **Yesterday:** functions that **do** things (print, draw). Today: functions that **give back** things.
- **Week 4:** your grade calculator is now one function, `grade(marks)`, usable anywhere.
- **Week 5:** validation loops; now `ask_number` holds one, ready for any program.
- **Week 6:** the prime test with a flag and two `break`s, now a clean `is_prime` with `return`.
- **Tomorrow (Lab 7):** all the circles become one **toolbox** file, which other programs `import`, just like `import random`.
- **Week 14:** testing functions automatically, with `assert`.
- **Week 15:** **recursion**: a function that calls **itself**.

## End of Programming, Chapter 32

That evening, Zarak sat by the flour tin again. Bibi was making the next day's bread.

"Bibi. I know where the dough goes now."

He showed her:

```python
def make_dough(people):
    flour = people * 100
    return f"{flour} grams of dough"

bowl = make_dough(5)
print(bowl)
```

`500 grams of dough`

"See? It doesn't just talk about the dough. It gives it **back**. Into the bowl. And then I can do anything with it: bake it, share it, put it in another function."

Bibi looked at the screen. "And the `flour`? Where's that?"

"Gone. It was only inside the function. Like the flour inside the dough. You can't take it out again, but you don't need to. You've got the dough."

Bibi nodded, satisfied, and pressed her thumb into the dough she was kneading. "Your grandfather sent you for sugar this morning," she said, without looking up. "Did you bring back all the change?"

"Every rupee, Bibi. One hundred and sixty."

"Good," she said. "A function that returns the right change. Your grandfather will be pleased."

Zarak stared at her. She was smiling into the dough.

---

## A word for you before you sleep

Today you learned the difference between **talking** about an answer and **handing it over**. That's what makes functions powerful: a function that returns can be put together with other functions, like bricks. You also learned that each function keeps its own private room of variables. That idea, keep things separate, let them talk only through clear doors, is one of the deepest ideas in all of computer science. Big programs, big companies, even countries work better that way.

---

## Notes (hard words explained)

- **[N1] `None`:** Python's special value meaning "nothing". A function with no `return` gives back `None`.
- **[N2] Local variable:** a variable made inside a function. It exists only while the function runs, and only inside it.
- **[N3] Scope:** the part of a program where a variable can be used. A local variable's scope is its function.
- **[N4] Default value:** a value given to a parameter in the `def` line (`char="o"`), used when the call leaves that argument out.
- **Return value:** the value a function gives back with `return`.
