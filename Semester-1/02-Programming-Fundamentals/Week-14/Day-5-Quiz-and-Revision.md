# Programming Week 14, Day 5: Quiz and Revision

**Type:** Revision and quiz
**Time:** about 1 hour
**You need:** pen, paper, a timer, Thonny (Part C only), [Answers.md](Answers.md) (only **after** the quiz)

---

## Hello, my friend

Fourteen weeks. This week your programs learned **humility**, as Baba put it: to expect mistakes, catch them, refuse nonsense politely, keep bad data safe instead of losing it, and check themselves with tests every time they change. Today: revise, quiz, mark.

## Yesterday, today, tomorrow

- **Yesterday:** 25 exercises on exceptions, `raise`, `assert` and clean code.
- **Today:** revise Week 14, take the quiz, mark it.
- **Next week:** **recursion** (a function that calls itself) and **decomposition** (planning a big program in parts). And you'll **start your final project**: the Flock Manager.

## Our story: A humble program (Programming, Chapter 70)

On Saturday evening, Zarak brought the laptop to Baba.

"Baba, last week you said my program was proud, because one wrong number made it tear out the whole book. You said to teach it humility."

Baba put down his tea. "And?"

Zarak opened `flock-log.txt` in Notepad, and, in front of Baba, changed one evening's count from `45` to `4S`, with an S instead of a 5. He saved it, and ran `flock-diary.py`.

```
Earlier days:
  2026-12-07: 45 out, 45 home, all home
  WARNING: line 2 has a mistake, skipped: 2026-12-08 45 4S
  2026-12-09: 45 out, 44 home, 1 MISSING
```

Baba leaned forward and read it slowly, with his finger.

"It found the mistake," he said. "It showed you where. And it carried on with the other days."

"Like your book, Baba. One line through the mistake, and keep writing."

Baba sat back. He was quiet for a long time, and Zarak wondered if he'd said something wrong.

"When I was young," Baba said at last, "I was very proud of my counting. I never made mistakes, I said. Then one winter I counted wrong, and I didn't check, because I was so sure. Two lambs were left on the hill all night." He looked at his hands. "I found them in the morning. Alive, thank God. But I never said 'I never make mistakes' again."

He turned to the laptop. "Your machine is better than I was at your age. It expects mistakes. Even its own." He picked up his tea again. "That is not weakness, Zarak. That is wisdom."

> **Big question for you:** Baba says expecting mistakes, even your own, is "not weakness, but wisdom." Why can it be dangerous to be very sure you're right? What habits help a person (or a program) to catch their own mistakes before they cause harm?

---

## Part 1: Revision (20 minutes)

### Week 14 in one page

| Idea | Remember |
|---|---|
| **Exception** | an error while running; uncaught → traceback and the program stops |
| **Common ones** | `ValueError` (`int("x")`), `ZeroDivisionError`, `KeyError`, `IndexError`, `FileNotFoundError`, `TypeError`, `PermissionError` |
| **try / except** | `try:` risky lines; `except ValueError:` what to do; the program carries on after |
| **Ask until right** | `while True:` / `try: return int(text)` / `except ValueError:` message |
| **Several excepts** | one per error type; the first match is used |
| **as e / else** | `except ValueError as e:` gives the message; `else:` runs only if no error |
| **Good habits** | keep `try` **small**; name the exception; **never** a bare `except:` |
| **Errors travel** | up through functions until something catches them |
| **raise** | `raise ValueError("message")` when there's no honest answer to return |
| **assert** | `assert condition, "message"`: nothing if `True`; `AssertionError` if `False` |
| **Good tests** | normal, **edges**, extremes, strange inputs; run after every change |
| **Test a raise** | `try:` call it; `assert False` / `except ValueError: pass` |
| **Bad data** | don't crash, don't silently lose it: skip it, **keep** it, warn with the line number |
| **Clean code** | clear names, CONSTANTS, spaces, 4-space indents, one statement per line, docstrings, comments say why |

### Quick self-test (out loud)

1. What's the difference between a `SyntaxError` and a `ValueError`?
2. Why is `except:` with no name dangerous?
3. What goes wrong when a `try` is wrapped around a whole loop?
4. When should a function `raise` instead of returning a value?
5. Which marks would you test for a pass mark of 40?

---

## Part 2: The quiz (30 minutes)

**Rules:** Everything closed. 30 minutes. Parts A and B on **paper**, Part C in **Thonny**.

**Total: 24 marks.**

### Part A: Multiple choice (8 marks, 1 each)

1. `int("4.5")` raises:
   (a) `TypeError` (b) `ValueError` (c) `KeyError` (d) nothing: it gives 4
2. `{"chai": 60}["tea"]` raises:
   (a) `IndexError` (b) `ValueError` (c) `KeyError` (d) `NameError`
3. In a `try` block, the first line raises an exception that matches the `except`. What happens to the other lines in the `try` block?
   (a) they run after the `except` (b) they're skipped (c) they run first (d) the program stops
4. An `else:` block after `try`/`except` runs:
   (a) always (b) only if an error happened (c) only if **no** error happened (d) never
5. `assert 2 + 2 == 4` does:
   (a) prints `True` (b) nothing (c) raises `AssertionError` (d) returns 4
6. Which is the **best** choice?
   (a) `except:` (b) `except Exception:` (c) `except ValueError:` (d) no `except` at all, ever
7. A function is given an empty list and can't give an honest answer. It should:
   (a) return 0 (b) return `None` and say nothing (c) `raise ValueError("...")` (d) print a message and return 0
8. Which of these is the **cleanest** name for a variable holding the total price?
   (a) `tp` (b) `TotalPrice` (c) `total_price` (d) `x1`

### Part B: Short answers (10 marks)

9. (2 marks) Write the exact output:
   ```python
   for text in ["8", "eight", "0"]:
       try:
           n = int(text)
           print(10 // n)
       except ValueError:
           print("not a number")
       except ZeroDivisionError:
           print("zero!")
   ```
10. (2 marks) Write the exact output:
    ```python
    def half(n):
        if n % 2 == 1:
            raise ValueError("odd")
        return n // 2


    try:
        print(half(10))
        print(half(7))
        print(half(4))
    except ValueError as e:
        print("Problem:", e)
    else:
        print("all fine")
    print("end")
    ```
11. (3 marks) This should add up the good numbers and skip the bad ones, giving 35. It prints `15`. Explain why, and write the fixed version.
    ```python
    total = 0
    try:
        for text in ["5", "10", "x", "20"]:
            total += int(text)
    except ValueError:
        print("Skipped a bad one")
    print(total)
    ```
12. (3 marks) Write a function `check_quantity(text)` that returns `text` as a whole number if it's from 1 to 100, and raises `ValueError` otherwise (words, empty text, 0, 101...). Then write **three** `assert` tests for it, including one that checks it raises.

### Part C: Write a program (6 marks), in Thonny

13. Save as `Programming\Week-14\quiz\price-check.py`. Write a crash-proof, tested price checker:

    - **2 comment lines** at the top;
    - a function **`load_prices(filename)`** that reads a CSV file with the header `item,price` and **returns two things**: a dictionary of item → price (as a whole number), and a list of bad lines, like `"line 3: mouse,6OO"`. Bad lines must be skipped, never crash. Skip empty lines;
    - a function **`price_of(prices, item)`** that returns the price, or **raises** `ValueError` with the message `we don't sell 'phone'` (for example);
    - at least **3 `assert` tests** for `price_of`, including one that checks it raises;
    - the main program: if `prices.csv` doesn't exist, print `No price list found.` Otherwise load it, print a warning for each bad line, print how many prices were loaded, and then look up items until `done`, printing the price or `Sorry, we don't sell 'mouse'.`

    Make `prices.csv` (in Notepad, as **All files**):
    ```
    item,price
    cable,250
    mouse,6OO
    charger,900
    earbuds
    ```
    Test with `Cable`, `mouse`, `done`:
    ```
    WARNING: line 3: mouse,6OO skipped
    WARNING: line 5: earbuds skipped
    Loaded 2 prices.
    Item (or done): Cable
      Cable: Rs 250
    Item (or done): mouse
      Sorry, we don't sell 'mouse'.
    Item (or done): done
    Khuda hafiz!
    ```

---

## Part 3: Mark it (10 minutes)

1. Stop the timer.
2. Open [Answers.md](Answers.md), section **Day 5: Quiz answers**. Mark with a different colour.
3. Score: ______ / 24. Out of 20: your mark ÷ 24 × 20 = ______ / 20. Write it in [PROGRESS.md](../../../PROGRESS.md).
4. Mistakes go in your diaries.

| Score out of 24 | What to do |
|---|---|
| 21–24 | Excellent. On to recursion and your final project! |
| 16–20 | Good. Re-do the exercises you got wrong |
| 11–15 | Re-read Day 1 (`try`/`except`) and Day 2 (`assert`, `raise`); re-do Sections A, B and C of Day 4 |
| 0–10 | Do Days 1, 2 and 4 again, then retake the quiz |

---

## Part 4: Close the week

1. Tick **Week 14** in the [Programming README](../README.md).
2. Upload `Week-14` to GitHub with a clear commit message. Make sure `test_toolbox.py` is there too.
3. Fourteenth stone in the bag.
4. Tonight, play the breaking game with someone at home: let them try to crash one of your programs. Pay them in tea, not rupees!

---

## Checklist: tick when done

- [ ] Revised with the one-page table and self-test.
- [ ] Took the quiz in 30 minutes, everything closed.
- [ ] Marked honestly; score in PROGRESS.md.
- [ ] Mistakes in my diaries.
- [ ] Week 14 ticked; uploaded to GitHub; fourteenth stone.
- [ ] Someone at home tried to break my program.

## Skill tip

**For "write the output" questions with `try`, follow the jump.** Go line by line. When a line raises an exception, **stop** reading the `try` block: put your finger on the matching `except` and carry on from there. If nothing raises, skip the `except` blocks and do the `else`. Then whatever comes after. Draw an arrow on the paper for every jump.

## Study tip

**Teach the one-page table to someone.** Explain `try`, `except`, `raise` and `assert` to someone at home, using everyday examples: a safety net (`try`/`except`), a shopkeeper refusing a fake note (`raise`), Mamu's plumb line (`assert`). If you can find an everyday picture for an idea, you understand it.

---

## Connections: how today links to everything else

- **This week:** exceptions, `raise`, `assert`, tests, clean code, bad data kept safe.
- **Week 2:** the receipt promise: *Crashes if the user types words*. Kept.
- **Week 7:** `toolbox.py`, now crash-proof and tested. **Week 13:** files with bad lines.
- **ICT Week 14:** safety and security: passwords, viruses, phishing, backups. Safe programs and safe users go together.
- **Next week:** recursion, decomposition, and the plan for your final project, which will use everything from all fifteen weeks, and be tested as you build it.

## End of Programming, Chapter 70

That night, the fourteenth stone went into the green bag.

Zarak weighed the bag in his hand. Fourteen stones. Two more weeks.

His phone buzzed: a message from Sir Rahim, to the whole class.

*Next week: final projects begin. Each of you will build one real program for one real person. Think about who. You have until Monday.*

Zarak didn't need until Monday. He looked across the room, at Baba asleep on the charpai, at the tin trunk with the book inside it, at the bag of stones in his own hand.

He knew exactly who.

He opened his notebook to a fresh page, and wrote at the top, in capitals:

**THE FLOCK MANAGER**

Then, underneath, smaller: *For Baba. Everything I've learned, in one program.*

---

## A word for you

Fourteen stones. This week you learned to make programs that expect the unexpected: they catch errors, refuse nonsense, keep bad data safe, test themselves, and stay readable for the next person. Those are the habits of a professional. Next week, everything comes together: you'll plan a big program in parts, meet a beautiful idea called recursion, and begin the project you'll finish the semester with. Choose your "real person" well. Programs are best when they're made for someone.
