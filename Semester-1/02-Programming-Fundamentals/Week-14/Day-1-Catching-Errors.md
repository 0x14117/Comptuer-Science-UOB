# Programming Week 14, Day 1: Catching Errors with try and except

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-14` folder, your `toolbox.py`, notebook, a pen

---

## Welcome to Week 14, my friend

Since Week 2, there has been a trap in almost every program you've written. Type `forty` when your program asks for a number, and it falls over with red writing. Last Saturday, one wrong letter in a file stopped Uncle's whole shop. You promised Uncle, back in Week 2, that you'd fix this "in Week 14". This is Week 14. Today you learn to **catch** errors: to notice them, deal with them, and carry on.

## Yesterday, today, tomorrow

- **Last week:** files and CSV; a stock manager that survives a power cut; and then a crash from the letter `O`.
- **Today:** **exceptions**; `try` and `except`; catching `ValueError`, `ZeroDivisionError`, `KeyError`, `IndexError` and `FileNotFoundError`; `as e`; `else`; why "catch everything" is a bad idea; a crash-proof `ask_number`.
- **Tomorrow:** **testing** with `assert`, raising your own errors, and **clean code** that other people can read.

## Our story: Forty-five (Programming, Chapter 66)

On Monday, Sir Rahim walked around the lab, from computer to computer, and at each one he did the same thing.

He ran the student's sheep counter from Week 5. When it asked *How many went out this morning?*, he typed:

`forty-five`

And at every computer, the same thing happened. Red writing. `ValueError`. The program, dead.

He went round all thirty computers. Thirty crashes. Then he went back to the front.

"Thirty programs," he said. "Thirty clever students. And not one of you could survive a shepherd who writes numbers in words." He looked round the room. "Was the user wrong?"

"Yes, sir," said someone at the back. "He should type 45."

"Should he?" Sir Rahim wrote on the board: **The user is not your enemy. But the user is unpredictable.** "Baba doesn't read your code. He doesn't know what `int` means. He knows there are forty-five sheep. If your program dies because he told the truth in the wrong way, whose fault is that?"

Silence.

"In 1996," said Sir Rahim, "Europe launched a rocket called Ariane 5. Thirty-seven seconds after take-off, it turned sideways and blew itself up. Years of work, gone in the sky. Do you know why?" He paused. "A number. One number was too big for the place the program tried to put it. The program raised an error, and nobody had written code to **catch** it. So the computer that steered the rocket simply stopped."

He turned back to the board. "This week, you learn to catch errors. Not to make them go away (they'll always come) but to meet them calmly, and carry on."

> **Big question for you:** Sir Rahim says "the user is not your enemy, but the user is unpredictable." People make mistakes when they use our programs, and when they talk to us, and when they work with us. How should we treat someone's mistake: as a reason to stop everything, or as something normal to handle with patience? Is it different when the mistake is our own?

---

## Today's goals

1. Explain what an **exception** is, and read its name from the red writing.
2. Use `try` and `except` to catch a `ValueError`, so a program carries on.
3. Catch **different** errors with different `except` lines.
4. Use `as e` to see the error's message, and `else` for "it worked".
5. Explain why catching **every** error with a bare `except:` is dangerous.
6. Make `ask_number` in your toolbox crash-proof, and every program that uses it, too.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `try:` / `except ValueError:` and `number = int(text)`

---

## Part 1: What is an exception?

When Python meets something it **can't** do while the program is running (turn `"forty"` into a number, divide by zero, find a key that isn't there), it doesn't just carry on with a wrong answer. It **raises an exception** **[N1]**: it stops what it's doing and reports the problem.

You've seen lots of them:

| Exception | When | Example |
|---|---|---|
| `ValueError` | the right type, but a value that makes no sense | `int("forty")` |
| `ZeroDivisionError` | dividing by zero | `10 / 0` |
| `KeyError` | a key that isn't in a dictionary | `prices["coffee"]` |
| `IndexError` | an index past the end of a list or string | `[1, 2, 3][5]` |
| `FileNotFoundError` | opening a file that isn't there | `open("missing.txt")` |
| `TypeError` | the wrong type for an operation | `"5" + 5` |

If nobody **catches** the exception, the program stops and prints the **traceback** **[N2]** (the red writing). Remember Week 1: read it from the **bottom**. The last line names the exception and says what went wrong; the lines above show **where**.

(A `SyntaxError` is different: it's a mistake in the **code itself**, found before the program even starts, like a missing bracket. You can't catch those. You fix them.)

---

## Part 2: try and except

Save as `Programming\Week-14\catch.py`:

```python
text = input("How many sheep? ")
try:
    sheep = int(text)
    print("Twice as many:", sheep * 2)
except ValueError:
    print("That's not a whole number!")
print("The program carries on.")
```

Run it twice. First type `45`:

```
How many sheep? 45
Twice as many: 90
The program carries on.
```

Then type `forty`:

```
How many sheep? forty
That's not a whole number!
The program carries on.
```

No red writing. Here's what happens:

1. Python runs the lines in the **`try`** block **[N3]**, one by one.
2. If they all work, the `except` block is **skipped**.
3. If one of them raises a `ValueError`, Python **jumps** straight to the `except ValueError:` block. The rest of the `try` block is skipped (that's why `Twice as many` isn't printed).
4. Either way, the program **carries on** after the whole `try`/`except`.

It's like a safety net under a tightrope walker. If he doesn't fall, you never see the net. If he does, the net catches him, and the show goes on.

---

## Part 3: Asking until it's right

Catching the error is good. Asking **again** is better. Put the `try` inside a loop:

```python
def ask_int(prompt):
    """Ask until the user types a whole number; return it."""
    while True:
        text = input(prompt)
        try:
            return int(text)
        except ValueError:
            print("  Please type a whole number, like 45.")


went_out = ask_int("How many went out? ")
print("OK:", went_out)
```

```
How many went out? forty-five
  Please type a whole number, like 45.
How many went out? 4 5
  Please type a whole number, like 45.
How many went out? 45
OK: 45
```

- `while True:` loops for ever... until a `return` leaves the function.
- `return int(text)`: if `int` works, the number is returned at once and the loop ends. If it fails, the `return` never happens, the `except` prints the message, and the loop goes round again.

This is the pattern for **crash-proof input**. Compare it with Week 10's way (`isdigit`): `isdigit` says no to `-3` (the `-` isn't a digit), but `int("-3")` is fine. `try` lets Python itself decide what's a number, and Python knows better than any rule you could write. (`int` even forgives spaces: `int(" 45 ")` is 45.)

> 💭 **Pause and think:** Before today, you had to **check** everything before doing it: "Is it digits? Is the list empty? Is the key there?" That's called *look before you leap*. `try` is the opposite: *just do it, and handle the problem if it happens*. Python programmers say it's "easier to ask forgiveness than permission". Which way do you usually live: check everything first, or try and fix it if it goes wrong? When is each one wiser?

---

## Part 4: Different errors, different answers

One `try` can have several `except` blocks, one for each kind of error:

```python
total = input("Total milk: ")
days = input("Days: ")
try:
    average = float(total) / int(days)
    print(f"Average: {average:.1f}")
except ValueError:
    print("Please type numbers.")
except ZeroDivisionError:
    print("Days can't be zero.")
```

Try `24` and `5` (`Average: 4.8`), `24` and `five` (`Please type numbers.`), and `24` and `0` (`Days can't be zero.`). Python uses the **first** `except` that matches the error.

More examples:

```python
prices = {"chai": 60}
try:
    print(prices["coffee"])
except KeyError:
    print("Not on the menu.")

try:
    with open("missing.txt") as f:
        text = f.read()
except FileNotFoundError:
    print("No file yet. Starting fresh.")
    text = ""
```

That last one is another way to handle a program's **first run** (last week you used `os.path.exists`).

### Seeing the message: `as e`

The exception carries a message. To see it, give it a name with `as`:

```python
try:
    x = int("abc")
except ValueError as e:
    print("Problem:", e)
```

```
Problem: invalid literal for int() with base 10: 'abc'
```

Useful when you want to tell the user (or yourself) exactly what went wrong.

### "It worked": `else`

A `try` can also have an `else` block, which runs only if **no** error happened:

```python
try:
    n = int(text)
except ValueError:
    print("Not a number.")
else:
    print("Good:", n)
```

Why not just put `print("Good:", n)` inside the `try`? Because then, if `print` itself had a problem, the `except` might catch the wrong thing. Keep the `try` block **small**: only the line that might fail. Put the rest in `else`, or after.

---

## Part 5: Don't catch everything

Python lets you write `except:` with no name. It catches **every** error:

```python
try:
    x = int(input("Number: "))
except:
    print("Something went wrong.")
```

It looks safe. It isn't. It also catches errors you **didn't expect**: a misspelled variable name (`NameError`), a bug in your own code, even the user pressing Ctrl+C to stop the program. All of them become "Something went wrong", and you'll never find the real bug.

**Rule:** always name the exception you expect (`except ValueError:`). Catch only what you know how to handle. Let real bugs crash, loudly, so you can see them and fix them.

> 💭 **Pause and think:** A bare `except:` is like a shopkeeper who answers every complaint with "Sorry, my mistake", without listening to what the complaint was. Customers feel calmed, but nothing ever gets fixed. Catching an error is only useful if you **know what it means** and do the right thing about it. When someone tells you about a problem, how do you make sure you understand it before you say sorry?

---

## Part 6: Errors travel

An exception that isn't caught inside a function doesn't stop there. It travels **up**, to whoever called the function, and then to whoever called **that**, until somebody catches it, or it reaches the top and the program stops.

```python
def price_of(prices, item):
    return prices[item]


def total_bill(prices, items):
    total = 0
    for item in items:
        total += price_of(prices, item)
    return total


MENU = {"chai": 60, "samosa": 40}
try:
    print(total_bill(MENU, ["chai", "samosa", "pizza"]))
except KeyError as e:
    print("Not on the menu:", e)
```

```
Not on the menu: 'pizza'
```

The `KeyError` happened deep inside `price_of`, travelled up through `total_bill`, and was caught in the main program. That's why the traceback shows **several** lines: it's the path the error travelled. (Read it from the bottom: where it started, then each function it passed through.)

So you can choose **where** to catch an error: close to where it happens, or higher up, where you know what to do about it.

---

## Part 7: A crash-proof toolbox

Open your `toolbox.py` from Week 7. Your `ask_number` looks like this:

```python
def ask_number(prompt, low, high):
    """Ask until the user types a whole number from low to high. Return it."""
    number = int(input(prompt))
    while number < low or number > high:
        print(f"Please type a number from {low} to {high}.")
        number = int(input(prompt))
    return number
```

It checks the **range**, but a word still crashes it. Replace it with this:

```python
def ask_number(prompt, low, high):
    """Ask until the user types a whole number from low to high. Return it.
    Never crashes, whatever the user types."""
    while True:
        text = input(prompt).strip()
        try:
            number = int(text)
        except ValueError:
            print(f"Please type a whole number, like {low}.")
            continue
        if low <= number <= high:
            return number
        print(f"Please type a number from {low} to {high}.")
```

- If `int` fails: the message, then `continue` (Week 6) goes straight back to the top of the loop.
- If it works but is out of range: the other message, and round again.
- Only a whole number in range gets out, through `return`.

Test it in the Shell (F5 on `toolbox.py` first): `ask_number("How many went out? ", 1, 500)`. Type `forty`, then nothing (just Enter), then `0`, then `600`, then `45`.

Here's the magic of functions: **every** program you wrote that `import`s `toolbox` and uses `ask_number` is now crash-proof too, without changing a single line in it. You fixed it once, in one place. That's why you put it in a function in Week 7.

---

## Summary (read twice)

- An **exception** is Python reporting something it can't do while running. Uncaught, it stops the program and prints a **traceback**.
- `try:` the risky lines; `except SomeError:` what to do if that error happens. The program carries on afterwards.
- Common ones: `ValueError`, `ZeroDivisionError`, `KeyError`, `IndexError`, `FileNotFoundError`, `TypeError`.
- **Ask until it's right:** `while True:` / `try: return int(text)` / `except ValueError:` message.
- Several `except` blocks for different errors. `except ValueError as e:` gives the message. `else:` runs if no error.
- Keep `try` blocks **small**. Never use a bare `except:`: name the error you expect.
- Exceptions travel **up** through functions until caught.
- `SyntaxError` can't be caught: fix the code.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Ran `catch.py` with `45` and with `forty`.
- [ ] Wrote `ask_int`; it survived `forty-five` and `4 5`.
- [ ] Caught `ValueError` and `ZeroDivisionError` in one `try`; tried all three cases.
- [ ] Caught a `KeyError` and a `FileNotFoundError`; printed a message with `as e`; used `else`.
- [ ] Saw a bare `except:` hide a mistake.
- [ ] Watched a `KeyError` travel up through two functions.
- [ ] Made `ask_number` in `toolbox.py` crash-proof; tested it with five inputs.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Make it crash first, then catch it.** Before you write a `try`, run the code **without** it and make it fail on purpose: type a word, use a missing key, delete the file. Read the last line of the red writing: that's the **exact** name to put after `except`. Never guess the exception's name. Let Python tell you.

## Study tip

**Be the unpredictable user.** Go back to three of your old programs (the receipt from Week 2, the grade program from Week 4, the sheep counter from Week 5). Run each one and try to break it: words, nothing, negative numbers, huge numbers, spaces. Write every crash in your bug diary. Tomorrow and in the lab, you'll fix them. Breaking your own programs on purpose is one of the fastest ways to become a careful programmer.

---

## Revision questions

1. What is an exception? What happens if nobody catches it?
2. Name the exception for each: `int("2.5")`, `[1, 2][2]`, `{"a": 1}["b"]`, `5 / 0`, `open("nope.txt")`.
3. In a `try` block of three lines, the second line raises a `ValueError`. Does the third line run? What runs next?
4. Write a function `ask_float(prompt)` that keeps asking until the user types a number with or without a decimal point (`2.5`, `45`), and returns it as a `float`.
5. Why is a bare `except:` a bad idea? What should you write instead?
6. What's the difference between `isdigit()` checking and `try`/`except` for reading a whole number? Give one input where they disagree.
7. A `KeyError` happens inside a function, and the function has no `try`. Where can it be caught?

## Homework

1. Write `safe-receipt.py`: Week 2's shop receipt, made crash-proof. Ask for the price and quantity of three items with your new `ask_number` (prices 1 to 100,000, quantities 1 to 100), and print the receipt. Try your hardest to make it crash. You shouldn't be able to.
2. Write `safe-divide.py`: ask for two numbers (they may have decimals) and print the first divided by the second, to 2 decimal places. Handle `ValueError` and `ZeroDivisionError` with different messages, and keep asking until the division works.

---

## Connections: how today links to everything else

- **Week 1:** reading tracebacks from the bottom; syntax errors vs. runtime errors. Today you catch the runtime ones.
- **Week 2:** the receipt program's promise: *Crashes if the user types words: Week 14*. Kept today.
- **Week 5:** validation loops; today's loops also survive words. **Week 6:** `continue`, `while True`.
- **Week 7:** `ask_number` in `toolbox.py`: fixed once, fixed everywhere.
- **Week 13:** `FileNotFoundError` as another way to handle a first run. In the lab, `1O` in a file.
- **Tomorrow:** testing your functions with `assert`, raising your own errors, and writing clean code.

## End of Programming, Chapter 66

That evening, Zarak opened the sheep counter and changed the first `int(input(...))` to his new `ask_number`.

Then he called Baba over. "Baba, can you try to break it?"

Baba looked at the screen suspiciously. "Break it how?"

"Type anything. Anything you like, when it asks how many went out."

Baba thought. Then, very slowly, with one finger, he typed the number the way he would say it: in Pashto, spelled out in English letters.

`Please type a whole number, like 1.`

Baba raised his eyebrows. He typed `45 sheep`.

`Please type a whole number, like 1.`

He typed nothing at all and pressed Enter.

`Please type a whole number, like 1.`

He typed `4500`.

`Please type a number from 1 to 500.`

Baba sat back. "It's very patient," he said. "More patient than your Sir Rahim, I think."

"Sir Rahim taught it to be patient, Baba."

Baba typed `45`. The program accepted it at once, and moved on to the evening count. Baba nodded, as if it had finally said something sensible.

"Good," he said. "A shepherd needs patience. So does a machine that counts sheep."

---

## A word for you before you sleep

Today you learned to catch errors: to let a program meet a mistake, deal with it, and carry on. It's a small piece of syntax, `try` and `except`, but it changes what your programs are. They're no longer fragile things that only work when everyone behaves. They can stand in front of a real user, with real mistakes, and stay calm. That's the difference between a program for a lab and a program for a shop, a hospital, or a rocket.

---

## Notes (hard words explained)

- **[N1] Exception:** an error that happens while a program is running (like `ValueError`), which Python "raises" to report it. It can be caught with `try`/`except`.
- **[N2] Traceback:** the red writing Python prints when an exception isn't caught: the path the error travelled, with the error's name and message on the last line.
- **[N3] try block:** the indented lines under `try:` that might raise an exception. If one does, Python jumps to the matching `except` block.
- **Raise:** to start an exception. Python raises them when something goes wrong; tomorrow you'll raise your own.
- **Catch:** to handle an exception with `except`, so the program doesn't stop.
