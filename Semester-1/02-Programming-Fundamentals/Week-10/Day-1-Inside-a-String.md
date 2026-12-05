# Programming Week 10, Day 1: Inside a String: Indexes, Slices and Letter Numbers

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-10` folder, Imran's note (from Chapter 45), notebook, a pen

---

## Welcome to Week 10, my friend

You've been using strings since your very first `print("...")`. You've joined them, repeated them, looped over their letters, and checked `"a" in word`. This week you look **inside** them. A string is a lot like a list of letters: every letter has an index, and you can cut out pieces called **slices**. And every letter has a secret: inside the computer, it's a **number**. By the end of the week, you'll use that secret to write, and break, a secret code.

## Yesterday, today, tomorrow

- **Last week:** lists: indexes from 0, `append`, `sort`, parallel lists, lists in functions.
- **Today:** string **indexes** (from 0, and negative); why you **can't change** a letter in a string; **slices** `[start:stop]` and `[::-1]`; slices of lists too; letters as numbers with **`ord`** and **`chr`**.
- **Tomorrow:** string **methods**: `upper`, `replace`, `find`, `split`, `join`, `isdigit` and more.

## Our story: Letters are numbers (Programming, Chapter 46)

On Monday morning, before the lesson, Zarak put Imran's note on Sir Rahim's desk.

*Xie ejxiv gpeww*

"Sir, how do I turn a letter into a number in Python?"

Sir Rahim read the note, glanced at Imran (who suddenly became very interested in his shoelaces), and smiled. "A shift code. The oldest secret code in the world. Julius Caesar used it, two thousand years ago, to send orders to his generals." He handed the note back. "In ICT, you learned that every letter is stored as a number. What's capital A?"

"Sixty-five."

"Python can tell you that number. And it can turn a number back into a letter." He wrote on the board:

```python
ord("A")    # 65
chr(65)     # "A"
```

"`ord` takes a letter and gives its number. `chr` takes a number and gives its letter. If you want to move a letter forward three steps..."

Zarak saw it at once. "Turn it into a number. Add three. Turn it back."

"And then do that for every letter in the message," said Sir Rahim. "Which you know how to do."

"A loop."

Sir Rahim nodded. "Today, we learn how to look inside a string. By Wednesday, Imran's secrets will be safe from nobody."

From the back of the room, Imran groaned.

> **Big question for you:** Caesar's code was safe for a while, because most people of his time couldn't read at all, let alone break a code. Today, a child with a laptop can break it in a second. Is a secret ever really safe? Does a secret's safety depend on the secret itself, or on what other people know?

---

## Today's goals

1. Get any letter of a string with its index, from the start or the end.
2. Explain why you can't change one letter of a string, and build a new string instead.
3. Cut out pieces of strings (and lists) with **slices**.
4. Reverse a string with `[::-1]`.
5. Turn letters into numbers with `ord`, and numbers into letters with `chr`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `print(word[1:4])` and `print(chr(ord("A") + 3))`

---

## Part 1: Indexes in a string

A string works like a list of characters. Each character has an index, from **0**:

| Index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Character | `B` | `u` | `n` | `e` | `r` |
| Negative index | −5 | −4 | −3 | −2 | −1 |

Save as `Programming\Week-10\inside.py`:

```python
word = "Buner"
print(word[0])        # B
print(word[1])        # u
print(word[-1])       # r  (the last)
print(len(word))      # 5
```

Exactly like lists: the first is `[0]`, the last is `[-1]` or `[len(word) - 1]`, and `word[5]` gives `IndexError: string index out of range`.

You can loop over the indexes too, when you need the **position** of each letter:

```python
for i in range(len(word)):
    print(i, word[i])
```

```
0 B
1 u
2 n
3 e
4 r
```

(Spaces and punctuation are characters too, with their own indexes: in `"Hi, Baba"`, the space is at index 3.)

---

## Part 2: You can't change a letter

With a list, `sheep[1] = "Spotty"` changes one item. Try the same with a string:

```python
word = "Buner"
word[0] = "b"
```

```
TypeError: 'str' object does not support item assignment
```

Strings are **immutable** **[N1]**: once made, they can never be changed. Not one letter.

So how do you "change" a string? You **build a new one**, and put it in the variable:

```python
word = "b" + word[1:]     # a new string: "b" + "uner"
print(word)               # buner
```

(`word[1:]` means "from index 1 to the end". That's a slice: Part 3.)

You've actually done this before: in Week 6, to reverse a word, you built a **new** string one letter at a time with `backwards = letter + backwards`. Every time, Python made a new string and threw the old one away.

> 💭 **Pause and think:** Lists can change; strings can't. Why would Python's designers make strings unchangeable? Here's one reason: a string is often used as a **name** or a **label** (a sheep's name, a password, a key). If labels could change by accident, things would get lost. Can you think of things in real life that are useful precisely **because** they can't be changed? (A signed contract? A date of birth? A stone carving?)

---

## Part 3: Slices: cutting out a piece

A **slice** **[N2]** takes a piece of a string, from one index **up to but not including** another, exactly like `range`:

```python
place = "Pakistan"
```

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Letter | P | a | k | i | s | t | a | n |

| Slice | Means | Gives |
|---|---|---|
| `place[0:3]` | index 0 up to (not including) 3 | `Pak` |
| `place[3:6]` | 3, 4, 5 | `ist` |
| `place[:4]` | from the **start** up to 4 | `Paki` |
| `place[4:]` | from 4 to the **end** | `stan` |
| `place[-3:]` | the last 3 | `tan` |
| `place[0:8:2]` | every 2nd letter | `Pksa` |
| `place[::-1]` | the whole thing, **backwards** | `natsikaP` |

Rules:

- `[start:stop]`: from `start`, stop **before** `stop`. The number of characters is `stop - start`.
- Leave out `start` → from the beginning. Leave out `stop` → to the end.
- A third number is the **step**, like `range`. A step of `-1` goes backwards.
- A slice never gives `IndexError`. `place[5:100]` just gives `tan`: it stops at the end.

### Reversing in one line

Remember Week 6's reverse-a-word loop? Now:

```python
print("Zarak"[::-1])      # karaZ
```

### Useful slices

```python
date = "04-12-2026"
day = date[:2]        # "04"
month = date[3:5]     # "12"
year = date[6:]       # "2026"
```

When text has a fixed layout (dates, phone numbers, roll numbers like `BSCS-2026-017`), slices cut out exactly the part you need.

### Lists slice too

Everything above works on lists:

```python
nums = [10, 20, 30, 40, 50]
print(nums[1:3])     # [20, 30]
print(nums[:2])      # [10, 20]
print(nums[::-1])    # [50, 40, 30, 20, 10]
```

A slice of a list is a **new** list. (`nums[:]`, the whole list, is a quick way to make a copy.)

---

## Part 4: `in` for pieces of text

`in` checks for a single letter, but also for a longer piece:

```python
print("ner" in "Buner")             # True
print("bun" in "Buner")             # False: capitals matter
print("bun" in "Buner".lower())     # True
```

---

## Part 5: Letters are numbers: `ord` and `chr`

In ICT Week 4, you learned that the computer stores every character as a number: its **ASCII** **[N3]** code. You decoded Hamza's message: 72, 65, 77, 90, 65. Python can do that for you.

`ord(character)` gives the number. `chr(number)` gives the character:

```python
print(ord("A"))     # 65
print(ord("B"))     # 66
print(ord("Z"))     # 90
print(ord("a"))     # 97
print(ord(" "))     # 32
print(chr(65))      # A
print(chr(97))      # a
```

The capital letters are 65 to 90, in order. The small letters are 97 to 122, in order. Because they're in order, you can do **maths** with letters:

```python
print(chr(ord("C") + 1))     # D: one step forward
print(chr(ord("C") - 2))     # A: two steps back
```

That's the heart of Caesar's code: letter → number → add the shift → letter.

### A whole word to numbers, and back

```python
codes = []
for ch in "Baba":
    codes.append(ord(ch))
print(codes)           # [66, 97, 98, 97]
```

```python
message = ""
for n in [83, 104, 97, 98, 97, 115, 104]:
    message += chr(n)
print(message)
```

Run it and see what the numbers say.

### A first shift

```python
word = "CAB"
shifted = ""
for ch in word:
    shifted += chr(ord(ch) + 1)
print(shifted)         # DBC
```

Every letter moved one step forward. Try it with `"HAL"` (what does it become?) and with `"Zarak"` (what goes wrong with the `Z`?).

The `Z` becomes `[`: the character after `Z` in ASCII is not a letter at all! Caesar's code goes **round**: after `Z` comes `A` again, like a clock after 12. How to make the alphabet go round? You already know the tool, from Week 3's clocks: `%`. That's Wednesday's lab.

---

## Summary (read twice)

- A string is like a list of characters: `word[0]` first, `word[-1]` last, `len(word)`. Too far → `IndexError`.
- Strings are **immutable**: `word[0] = "b"` is a `TypeError`. Build a new string instead.
- **Slices** `s[start:stop]` stop **before** `stop`. `s[:n]` the first n, `s[n:]` from n to the end, `s[-n:]` the last n, `s[::-1]` reversed. A step is the third number.
- Slices never give `IndexError`. Lists slice the same way; a slice is a new list.
- `in` checks for a piece of text: `"ner" in "Buner"`.
- `ord("A")` → 65; `chr(65)` → `"A"`. Capitals 65–90, small letters 97–122. `chr(ord(ch) + 1)` moves a letter one step.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Printed letters of `"Buner"` by index, from the start and the end; looped over the indexes.
- [ ] Saw the `TypeError` when changing a letter; built a new string instead.
- [ ] Filled in the `"Pakistan"` slice table by prediction, then checked every slice in the Shell.
- [ ] Reversed a name with `[::-1]`; cut a date into day, month and year.
- [ ] Sliced a list.
- [ ] Used `ord` and `chr`; turned `"Baba"` into numbers; decoded the secret number message.
- [ ] Shifted `"CAB"`; saw what happens to `Z`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Count the characters in a slice: `stop - start`.** `s[3:7]` always has 4 characters (if the string is long enough). If you need the first 5 characters, it's `s[:5]`; the 5 characters starting at index 2 are `s[2:7]`. When a slice is one character off, check this subtraction first.

## Study tip

**Make a slice drill.** Write any long word (your name, your village, `"Programming"`) in boxes with indexes underneath. Then write ten slices on a card (`[2:5]`, `[:3]`, `[-4:]`, `[::2]`...), predict each one on paper, and check them all in the Shell. Five minutes a day for three days, and slices will be automatic.

---

## Revision questions

1. With `name = "Imran"`: what is `name[0]`? `name[-1]`? `name[1:3]`? `name[::-1]`?
2. Why does `name[0] = "A"` give an error? How would you make a new string `"Amran"` from `name`?
3. With `s = "Programming"`, write the slice for: (a) the first 3 letters (b) the last 4 letters (c) everything except the first letter.
4. What does `"Pakistan"[2:2]` give? And `"Pakistan"[10:]`?
5. What are `ord("C")` and `chr(100)`? (Hint: `ord("a")` is 97.)
6. What does `chr(ord("m") + 2)` give?
7. Why does shifting `"Z"` one step with `chr(ord("Z") + 1)` not give `"A"`?

## Homework

1. Write `initials.py`: ask for a first name and a last name, and print the initials with dots: `Zarak Khan` → `Z.K.`
2. Write `middle.py`: ask for a word, and print its middle letter (for an odd length) or its middle two letters (for an even length). `Buner` → `n`; `Zarak` → `r`; `Imra` → `mr`. (Hint: `len(word) // 2`.)
3. Write `secret-numbers.py`: ask for a word, and print the ASCII number of every letter on one line, separated by spaces. Then the reverse: start with `[90, 97, 114, 97, 107]` and build the word.

---

## Connections: how today links to everything else

- **ICT Week 4:** ASCII codes and Hamza's number message. Today, Python speaks ASCII with `ord` and `chr`.
- **Week 3:** `%` for clocks that go round; the alphabet needs the same trick (Lab 10).
- **Week 6:** `for letter in word`, `len`, `in`, and building a reversed word.
- **Week 9:** lists: indexes, negative indexes, and now slices.
- **Tomorrow:** string **methods**: tools that check, change and cut up text.
- **Discrete Structures (Semester 2) and later Information Security:** codes and **cryptography**, the science of secrets.

## End of Programming, Chapter 46

That evening, Zarak wrote a tiny program:

```python
note = "Xie ejxiv gpeww"
for ch in note:
    print(ch, ord(ch))
```

Fifteen lines of letters and numbers ran down the screen. `X 88`. `i 105`. `e 101`. And then `  32`: the spaces. He looked at the numbers for a long time.

If Imran had moved every letter forward by some number, then moving them **back** by the same number would give the message. He tried `chr(88 - 1)`. `W`. `chr(88 - 2)`: `V`. `chr(88 - 3)`: `U`. `chr(88 - 4)`: `T`.

T. A capital T, to start a sentence.

He tried the next letter with the same shift: `chr(105 - 4)`. `e`.

Then `chr(101 - 4)`. `a`.

*Tea.*

His heart was beating fast. He could have done the whole note by hand now, letter by letter. But it was late, and he wanted to do it **properly**: with a function, a loop, and the `%` trick for letters near the end of the alphabet.

He closed the laptop. On Wednesday, he'd read the whole note. And then he'd write the reply.

---

## A word for you before you sleep

Today you looked inside the thing you've used most since Day 1: the string. Every letter has a place, and every letter is a number. Slices let you cut text like a tailor cuts cloth, and `ord` and `chr` let you do maths with letters. That's how computers handle all text: names, messages, books, WhatsApp chats. Underneath, it's all numbers, and now you can see them.

---

## Notes (hard words explained)

- **[N1] Immutable:** cannot be changed after it's made. Strings are immutable; lists are not (they're *mutable*).
- **[N2] Slice:** a piece cut out of a string or list, written `[start:stop]` or `[start:stop:step]`. It stops before `stop`.
- **[N3] ASCII:** a standard list of numbers for characters: `A` is 65, `a` is 97, a space is 32. (Python actually uses a much bigger list called Unicode, which includes Urdu, Pashto and emoji, but for English letters the numbers are the same as ASCII.)
- **`ord` / `chr`:** `ord` gives a character's number; `chr` gives the character for a number. They undo each other.
