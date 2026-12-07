# Programming Week 10, Day 2: String Methods: Tools for Text

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, your `Programming\Week-10` folder, notebook, a pen

---

## Hello again, my friend

Yesterday you looked inside strings: indexes, slices, and letters as numbers. Today you'll learn the **tools** that come built into every string: tools that change capitals, find words, replace them, check what kind of characters they hold, and, most useful of all, **split** a line of text into pieces. Real text is messy: extra spaces, wrong capitals, numbers typed as words. These tools clean it up.

## Yesterday, today, tomorrow

- **Yesterday:** string indexes, immutability, slices, `[::-1]`, `ord` and `chr`.
- **Today:** `upper`, `lower`, `title`, `strip`; `count`, `find`, `startswith`, `endswith`; `replace`; `isdigit`, `isalpha`, `isupper`, `islower`; **`split`** and **`join`**.
- **Tomorrow (Lab 10):** the **message encoder**: Caesar's code, and Imran's note.

## Our story: Uncle's notebook (Programming, Chapter 47)

Uncle's repair notebook was a mess.

Zarak had seen it before: a fat school exercise book, its cover held on with tape, every page full of Uncle's handwriting. One line for every phone repaired. But Uncle wrote however he felt that day:

*nokia - Screen - 1500*
*SAMSUNG-battery-2200*
*oppo - charging port*
*Tecno - speaker - 800*

Some lines had capitals, some didn't. Some had spaces, some didn't. Some had no price at all, because the customer still hadn't paid.

"At the end of the month," said Uncle, "I add up the prices. It takes me an evening, and I never get the same answer twice."

Zarak looked at the lines. Each one had three parts, with a dash between them: the phone, the job, the price. If he could **cut** each line at the dashes... and clean the spaces off each piece... and check if the price was really a number...

"Chacha, if you type the lines in exactly as they are, mess and all, I'll make the computer tidy them."

Uncle laughed. "Tidy my notebook? Your grandmother has been trying for thirty years."

> **Big question for you:** Uncle's notebook is messy, but it works for **him**: he can read it, and he knows what he meant. A computer can't guess what he meant; it needs things to be exact. When is mess fine, and when does it cause problems? Is your own way of keeping notes clear to anyone except you?

---

## Today's goals

1. Use string methods to change capitals and remove spaces, and remember they return **new** strings.
2. Find text with `count`, `find`, `startswith` and `endswith`, and change it with `replace`.
3. Check text with `isdigit`, `isalpha`, `isupper` and `islower`.
4. **Split** a line into a list of pieces, and **join** a list back into a line.
5. Combine the tools: counting words, checking a password, tidying Uncle's notebook.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `parts = line.split("-")` and `phone = parts[0].strip().title()`

---

## Part 1: Methods return new strings

You've already used some string methods: `.lower()` and `.strip()` in Week 4. A method is called with a dot after the value: `name.upper()`.

Remember yesterday: strings are **immutable**. So a string method can **never** change the string. It makes a **new** one and returns it:

```python
name = "zarak"
name.upper()
print(name)          # zarak  (unchanged!)

name = name.upper()
print(name)          # ZARAK
```

The first `name.upper()` made `"ZARAK"` and threw it away, because we didn't keep it. **Always store the result** (or use it straight away).

(This is the opposite of list methods like `sort` and `append`, which change the list and return `None`. Strings can't change, so their methods **return**. Lists can change, so many of their methods **change**.)

---

## Part 2: Capitals and spaces

Save as `Programming\Week-10\methods.py` and try each one:

| Method | What it returns | Example | Result |
|---|---|---|---|
| `upper()` | all capitals | `"zarak khan".upper()` | `ZARAK KHAN` |
| `lower()` | all small letters | `"BUNER".lower()` | `buner` |
| `title()` | Each Word Capitalised | `"zarak khan".title()` | `Zarak Khan` |
| `capitalize()` | only the first letter capital | `"zarak khan".capitalize()` | `Zarak khan` |
| `strip()` | spaces removed from **both ends** | `"  hi  ".strip()` | `hi` |

`strip` only removes spaces at the **ends**, never in the middle: `"  Old Grey  ".strip()` is `"Old Grey"`.

You can **chain** methods: each one works on the result of the one before:

```python
answer = "  Spotty "
print(answer.strip().lower())     # spotty
```

---

## Part 3: Finding and replacing

```python
s = "Baba has a bag of stones"

print(s.count("a"))               # 5   how many times
print(s.find("bag"))              # 11  the index where "bag" starts
print(s.find("goat"))             # -1  not found
print(s.startswith("Baba"))       # True
print(s.endswith("."))            # False
print(s.replace("stones", "pebbles"))
```

```
Baba has a bag of pebbles
```

- `find` gives the index of the **first** match, or **−1** if it isn't there. (Unlike a list's `index`, which crashes. That's why `find` is friendlier for text.)
- `count` and `find` care about capitals: `s.count("b")` is 2, but `s.lower().count("b")` is 3.
- `replace(old, new)` replaces **every** match, and returns a new string.

---

## Part 4: Checking what's inside

These methods answer `True` or `False`:

| Method | `True` when... | `True` | `False` |
|---|---|---|---|
| `isdigit()` | every character is a digit 0–9 | `"2026"` | `"20.5"`, `"-3"`, `""` |
| `isalpha()` | every character is a letter | `"Zarak"` | `"Zarak Khan"` (space!), `"R2"` |
| `isupper()` | all the letters are capitals | `"ABC"` | `"Abc"` |
| `islower()` | all the letters are small | `"abc"` | `"aBc"` |

### Stopping the `int()` crash (for whole numbers)

Since Week 2, typing `ten` when a program expects a number has crashed it with `ValueError`. Now you can check first:

```python
age = input("Age: ")
while not age.isdigit():
    print("Please type a whole number, using digits.")
    age = input("Age: ")
age = int(age)
```

Now `ten`, `nineteen` and an empty Enter are all refused, politely. (`isdigit` says `False` for negative numbers and decimals too, so this works only for whole numbers of 0 or more. Week 14 shows a way to handle **every** kind of bad input.)

> 💭 **Pause and think:** `isdigit` lets the program **check before it trusts**. People do this too: a shopkeeper checks a 5,000 note against the light before giving change. A careful person checks a news story before forwarding it. What do you check before you trust it? What happens to people, or programs, that trust everything?

---

## Part 5: `split` and `join`

This is the most useful string tool of all.

**`split()`** cuts a string into a **list** of pieces. With nothing in the brackets, it cuts at spaces:

```python
s = "Baba has a bag of stones"
words = s.split()
print(words)
print(len(words))
```

```
['Baba', 'has', 'a', 'bag', 'of', 'stones']
6
```

Counting words is now one line: `len(s.split())`.

With something in the brackets, it cuts **there**:

```python
print("04-12-2026".split("-"))      # ['04', '12', '2026']
print("Torn Ear,Spotty,Old Grey".split(","))
```

**`join`** does the opposite: it glues a list of strings into one string, with a separator between them. The separator comes **first**:

```python
words = ["Torn Ear", "Spotty", "Old Grey"]
print(", ".join(words))        # Torn Ear, Spotty, Old Grey
print("-".join(["04", "12", "2026"]))    # 04-12-2026
```

### Uncle's notebook

Each line is `phone - job - price`. `split("-")` cuts it into 3 pieces, `strip` cleans each piece, `title` and `lower` fix the capitals, and `isdigit` checks the price.

Save as `Programming\Week-10\repairs.py`:

```python
# repairs.py: add up Uncle's repair notebook
# Written by Zarak, Week 10

total = 0
count = 0
line = input("Repair (phone - job - price), or 'done': ")
while line != "done":
    parts = line.split("-")
    if len(parts) != 3:
        print("  Please write it like: Nokia - screen - 1500")
    else:
        phone = parts[0].strip().title()
        job = parts[1].strip().lower()
        price = parts[2].strip()
        if not price.isdigit():
            print("  The price must be a whole number.")
        else:
            total += int(price)
            count += 1
            print(f"  {phone}, {job}: Rs {int(price):,}")
    line = input("Repair (phone - job - price), or 'done': ")

print(f"{count} repairs, Rs {total:,} in total.")
```

Test with Uncle's lines, exactly as messy as they are:

```
nokia - Screen - 1500
SAMSUNG-battery-2200
oppo - charging port
vivo - screen - 15OO
Tecno - speaker - 800
done
```

```
  Nokia, screen: Rs 1,500
  Samsung, battery: Rs 2,200
  Please write it like: Nokia - screen - 1500
  The price must be a whole number.
  Tecno, speaker: Rs 800
3 repairs, Rs 4,500 in total.
```

Look at line 4: `15OO`. Uncle typed the letter **O** instead of zero, twice. A person might not notice. `isdigit` did.

---

## Part 6: Text tools, put together

### Longest word in a sentence

```python
sentence = "the quick brown fox"
words = sentence.split()
longest = words[0]
for w in words:
    if len(w) > len(longest):
        longest = w
print(longest)          # quick
```

### A palindrome checker

A **palindrome** **[N1]** reads the same backwards: *level*, *madam*, *noon*.

```python
def is_palindrome(word):
    """Return True if word reads the same backwards (ignoring capitals)."""
    word = word.lower()
    return word == word[::-1]

print(is_palindrome("Madam"))     # True
print(is_palindrome("Buner"))     # False
```

### A password checker

```python
def check_password(p):
    """Return a list of problems with password p (empty if it's strong)."""
    problems = []
    if len(p) < 8:
        problems.append("at least 8 characters")
    has_digit = False
    has_upper = False
    for ch in p:
        if ch.isdigit():
            has_digit = True
        if ch.isupper():
            has_upper = True
    if not has_digit:
        problems.append("at least one digit")
    if not has_upper:
        problems.append("at least one capital letter")
    return problems


password = input("Choose a password: ")
problems = check_password(password)
if len(problems) == 0:
    print("Strong enough.")
else:
    print("Your password needs: " + ", ".join(problems))
```

Try `buner`, then `Buner2026`. Notice how the function returns a **list** of problems, and the main program uses `join` to turn it into one friendly sentence.

---

## Summary (read twice)

- String methods **return new strings**; the original never changes. Store the result: `name = name.upper()`.
- Capitals: `upper`, `lower`, `title`, `capitalize`. Ends: `strip`. Methods can be chained.
- `count(x)`, `find(x)` (index or **−1**), `startswith(x)`, `endswith(x)`, `replace(old, new)`.
- Checks: `isdigit`, `isalpha`, `isupper`, `islower`. `isdigit` before `int()` stops crashes (whole numbers only).
- `s.split()` → a list of words; `s.split("-")` cuts at each `-`. `", ".join(my_list)` glues a list into a string.
- Messy input: split, strip, fix capitals, check, then use.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Saw that `name.upper()` alone changes nothing; stored the result.
- [ ] Tried all the capitals and `strip` methods; chained `strip().lower()`.
- [ ] Used `count`, `find` (and its −1), `startswith`, `endswith`, `replace`.
- [ ] Checked `isdigit` with `"2026"`, `"20.5"`, `"-3"`; made an age question that refuses words.
- [ ] Split a sentence into words, and a date into parts; joined a list with `", "`.
- [ ] `repairs.py` handled every messy line, including `15OO`.
- [ ] Longest word, palindrome and password checker all work.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Clean input the moment it arrives.** Straight after `input()`, do `.strip()` (and `.lower()` if capitals don't matter). Then every comparison later in the program works on clean text. One line at the start saves a dozen bugs later, like `"Spotty "` (with a space) not being found in the list of names.

## Study tip

**Learn tools in families.** Don't memorise twenty methods as a list. Group them: **change case** (`upper`, `lower`, `title`), **clean** (`strip`), **find** (`count`, `find`, `startswith`, `endswith`), **change** (`replace`), **check** (`is...`), **cut and glue** (`split`, `join`). When you need one, think of the family first, and the right method will come.

---

## Revision questions

1. Why does `name.upper()` on its own line not change `name`? How do you fix it?
2. What do these give? `"  Old Grey ".strip()`, `"old grey".title()`, `"BUNER".lower()`
3. With `s = "banana"`: what are `s.count("a")`, `s.find("n")`, `s.find("x")`, `s.replace("a", "o")`?
4. Which are `True`? `"123".isdigit()`, `"12.5".isdigit()`, `"Laila".isalpha()`, `"Laila Khan".isalpha()`
5. What does `"Torn Ear,Spotty,Old Grey".split(",")` give? How many items?
6. Write one line that turns `["2026", "12", "04"]` into `"2026/12/04"`.
7. Why is `find` safer than `index` for text?

## Homework

1. Write `word-count.py`: ask for a sentence, and print the number of words, the number of characters (without spaces), and the longest word.
2. Write `tidy-names.py`: ask for names until `done`. Clean each one (`strip`, `title`), refuse any that aren't letters and spaces (hint: `name.replace(" ", "").isalpha()`), and keep them in a list. At the end, print them all on one line, joined with `", "`.
3. Write `vowel-swap.py`: ask for a sentence, and print it with every vowel replaced by `*`. (Use `replace` five times, or a loop over `"aeiou"`.)

---

## Connections: how today links to everything else

- **Yesterday:** indexes, slices, immutability. Methods return new strings **because** strings are immutable.
- **Week 2:** `ValueError` from `int("ten")`; now `isdigit` can catch it first.
- **Week 4:** `.strip().lower()` for fair answers, your first chained methods.
- **Week 9:** lists. `split` makes a list from a string; `join` makes a string from a list.
- **Tomorrow (Lab 10):** Caesar's code: every tool from this week together.
- **Week 13:** reading **files**, where every line comes in as a string and `split` cuts it into pieces. Uncle's whole notebook, from a file.

## End of Programming, Chapter 47

Uncle typed in a whole month of his notebook. It took him two evenings, typing with one finger, muttering at the keyboard. Zarak sat next to him and didn't help, because Uncle wanted to do it himself.

When he typed `done`, the screen said:

`87 repairs, Rs 163,400 in total.`

And above it, eleven lines of `Please write it like: ...` and four lines of `The price must be a whole number.`

Uncle looked at the warnings. "Fifteen mistakes?"

"Fifteen lines the computer couldn't read, Chacha. Four of them have an O instead of a zero."

Uncle went through them one by one, in the notebook. Some were customers who hadn't paid. One was a phone he'd fixed for free, for a widow in the village, and never written a price for. And four were, as Zarak said, O's that should have been zeros.

"All these years," said Uncle slowly, "I thought I was bad at adding up." He closed the notebook. "I wasn't bad at adding. I was bad at **writing**."

He thought for a moment, then took a pen and wrote on the inside cover, in careful capitals: **PHONE - JOB - PRICE. DIGITS ONLY.**

---

## A word for you before you sleep

Real-world text is messy: extra spaces, random capitals, letters where numbers should be. Today you learned the tools that make messy text clean and useful: split it, strip it, check it, fix it. Almost every program that reads what people type, or reads files, or reads web pages, spends a big part of its time doing exactly this. Tomorrow you'll use these tools, and yesterday's `ord` and `chr`, to break a code.

---

## Notes (hard words explained)

- **[N1] Palindrome:** a word or sentence that reads the same backwards and forwards, like *level* or *madam*.
- **Chain (methods):** calling one method on the result of another, in one line: `text.strip().lower()`.
- **Separator:** the text placed between items when joining them, like `", "` in `", ".join(words)`.
