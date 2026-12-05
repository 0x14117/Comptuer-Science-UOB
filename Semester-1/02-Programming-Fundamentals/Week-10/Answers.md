# Programming Week 10: Answers

> **Stop!** Open this only after you've tried, read the hint, and tried again. Text programs can be written in many correct ways. If yours gives the right answer for every test, including empty text and capitals, it's correct.

---

## Revision questions

### Day 1: Inside a string

1. `name[0]` → `"I"`. `name[-1]` → `"n"`. `name[1:3]` → `"mr"`. `name[::-1]` → `"narmI"`.
2. Strings are **immutable**: you can't change one character. Build a new string: `name = "A" + name[1:]` → `"Amran"`.
3. (a) `s[:3]` → `"Pro"` (b) `s[-4:]` → `"ming"` (c) `s[1:]` → `"rogramming"`.
4. `""` (empty: from 2 up to 2 is nothing). `""` again: a slice past the end gives an empty string, not an error.
5. `ord("C")` → **67**. `chr(100)` → **`"d"`** (97 is a, 98 b, 99 c, 100 d).
6. `"o"` (m, n, **o**).
7. `ord("Z")` is 90; 91 is the character `[`, not a letter. ASCII doesn't go round; we have to make it go round ourselves with `% 26`.

**Homework 1 (initials.py):**
```python
first = input("First name: ").strip()
last = input("Last name: ").strip()
print(f"{first[0].upper()}.{last[0].upper()}.")
```

**Homework 2 (middle.py):**
```python
word = input("A word: ")
middle = len(word) // 2
if len(word) % 2 == 1:
    print(word[middle])
else:
    print(word[middle - 1:middle + 1])
```
`Buner` (5 letters, middle index 2) → `n`. `Zarak` → `r`. `Imra` (4 letters, middle 2) → `word[1:3]` → `mr`.

**Homework 3 (secret-numbers.py):**
```python
word = input("A word: ")
for ch in word:
    print(ord(ch), end=" ")
print()

word = ""
for n in [90, 97, 114, 97, 107]:
    word += chr(n)
print(word)
```
The numbers spell **`Zarak`**.

**The secret number message in Part 5:** 83, 104, 97, 98, 97, 115, 104 → **`Shabash`**.
**`"HAL"` shifted by 1:** **`IBM`**. (In a famous old film, a computer is called HAL. People noticed that each letter is one before IBM, a big computer company. The writer always said it was an accident.)

### Day 2: String methods

1. String methods **return** a new string; they never change the original (strings are immutable). The new string is thrown away unless you keep it: `name = name.upper()`.
2. `"Old Grey"`, `"Old Grey"`, `"buner"`.
3. `3`, `2`, `-1`, `"bonono"`.
4. `"123".isdigit()` and `"Laila".isalpha()` are `True`. `"12.5"` has a dot; `"Laila Khan"` has a space.
5. `['Torn Ear', 'Spotty', 'Old Grey']`: **3** items.
6. `"/".join(["2026", "12", "04"])`.
7. `find` returns **−1** when the text isn't there; a list's `index` **crashes** with `ValueError`. With `find`, you can check the answer instead of crashing.

**Homework 1 (word-count.py):**
```python
sentence = input("A sentence: ")
words = sentence.split()
print(f"Words: {len(words)}")
print(f"Characters (no spaces): {len(sentence.replace(' ', ''))}")
if len(words) > 0:
    longest = words[0]
    for w in words:
        if len(w) > len(longest):
            longest = w
    print(f"Longest word: {longest}")
```
`Baba has a bag of stones` → 6 words, 19 characters, longest `stones`.

**Homework 2 (tidy-names.py):**
```python
names = []
name = input("Name (or 'done'): ").strip()
while name != "done":
    name = name.title()
    if name.replace(" ", "").isalpha():
        names.append(name)
    else:
        print("  Letters and spaces only, please.")
    name = input("Name (or 'done'): ").strip()

print(", ".join(names))
```

**Homework 3 (vowel-swap.py):**
```python
sentence = input("A sentence: ")
for v in "aeiouAEIOU":
    sentence = sentence.replace(v, "*")
print(sentence)
```
`Baba has a bag` → `B*b* h*s * b*g`. (Both small and capital vowels, or `Is` and `Ali` would keep their capitals.)

---

## Lab 10: expected answers

**Part 1, going round:**

| Letter | Shift | Position | New position | New letter |
|---|---|---|---|---|
| C | 3 | 2 | 5 | F |
| Y | 3 | 24 | (24 + 3) % 26 = **1** | **B** |
| Z | 1 | 25 | (25 + 1) % 26 = **0** | **A** |
| A | −1 | 0 | (0 − 1) % 26 = **25** | **Z** |

**Shell tests:** `'F'`, `'A'`, `'b'`, `'z'`, `'!'`, `' '`. Then `'Khoor, Eded!'`, `'Hello, Baba!'`, `'abc'`, `'Zarak'`.

**Imran's note:** shift **4**: **`Tea after class`**.

**Zarak's reply:** `Ytnp ecj, Txcly. Epl td zy xp.` with shift 11 → `Nice try, Imran. Tea is on me.`

**Extension 1 (show_key):**
```python
def show_key(shift):
    plain = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    print(plain)
    print(encode(plain, shift))
```

**Extension 3 (guess_shift):**
```python
def guess_shift(text):
    """Guess the shift by assuming the most common letter was an e."""
    letters = text.lower()
    best = "e"
    best_count = 0
    for ch in "abcdefghijklmnopqrstuvwxyz":
        if letters.count(ch) > best_count:
            best = ch
            best_count = letters.count(ch)
    return (ord(best) - ord("e")) % 26
```
On a long message it usually works. On Imran's short note it guesses **0**, because the secret text happens to contain three `e`s already. Short messages don't have enough letters for the "most `e`s" rule to be reliable. (That's how real code-breakers worked for centuries: they needed **long** messages.)

**Extension 4 (mirror):**
```python
def mirror(text):
    result = ""
    for ch in text:
        if ch.isupper():
            result += chr(ord("Z") - (ord(ch) - ord("A")))
        elif ch.islower():
            result += chr(ord("z") - (ord(ch) - ord("a")))
        else:
            result += ch
    return result
```
`mirror("Zarak")` → `Azizp`. Mirroring **twice** gives back the original: this code is its own decoder.

---

## Day 4: Practice answers

### Section A: Predict

1. `P g gram`
2. `BUNER hi 5` (the spaces count: `a`, space, `b`, space, `c`)
3. `2 2 bnn`
4. `['10', '20', '30']` then `1+2+3`
5. `A.B.C.`
6. `d 1 karaZ`

### Section B: String basics

**7.**
```python
name = input("Your name: ")
print(name.upper())
print(name.lower())
print(name[::-1])
```

**8.**
```python
word = input("A word: ")
print(f"{word[0]} ... {word[-1]} ({len(word)} letters)")
```

**9.**
```python
def count_vowels(text):
    count = 0
    for ch in text.lower():
        if ch in "aeiou":
            count += 1
    return count
```
→ 7.

**10.**
```python
sentence = input("A sentence: ")
for word in sentence.split():
    print(word, len(word))
```

**11.**
```python
roll = input("Roll number: ").strip()
parts = roll.split("-")
print(f"Programme: {parts[0]}")
print(f"Year: {parts[1]}")
print(f"Number: {int(parts[2])}")
```
`int("017")` is 17: `int` ignores leading zeros.

### Section C: Slices and building strings

**12.**
```python
word = input("A word (6+ letters): ")
print(word[:3], word[-3:])
```

**13.**
```python
def is_palindrome(text):
    clean = text.lower().replace(" ", "")
    return clean == clean[::-1]
```

**14.**
```python
def remove_vowels(text):
    result = ""
    for ch in text:
        if ch.lower() not in "aeiou":
            result += ch
    return result
```
→ `"Bb hs  bg"` (two spaces, because the word `a` disappeared and both its spaces stayed).

**15.**
```python
number = input("Phone number: ").strip()
print("*" * (len(number) - 4) + number[-4:])
```

**16.**
```python
def my_title(text):
    words = []
    for word in text.split():
        words.append(word[0].upper() + word[1:].lower())
    return " ".join(words)
```

**17.**
```python
sentence = input("A sentence: ").lower()
for v in "aeiou":
    print(f"{v}: {sentence.count(v)}")
```
→ a 5, e 1, i 0, o 2, u 0.

### Section D: Methods and checking

**18.**
```python
n = input("A whole number: ").strip()
while not n.isdigit():
    print("Digits only, please.")
    n = input("A whole number: ").strip()
print(int(n) * 2)
```

**19.**
```python
def valid_email(e):
    if e.count("@") != 1:
        return False
    at = e.find("@")
    return at > 0 and e.find(".", at) != -1
```
`e.find(".", at)` starts looking for a dot **at** the `@`, so only dots **after** it count. (Real email rules are much longer! These are just the basics.)

**20.**
```python
sentence = input("A sentence: ")
word = input("A word: ")
words = sentence.lower().split()
print(words.count(word.lower()))
```
→ **2**. `sentence.lower().count("the")` gives **3**, because a string's `count` also finds `the` **inside** `there`. Splitting first, and using the **list's** `count`, only matches whole words.

**21.**
```python
name = input("Name: ")
acronym = ""
for w in name.split():
    acronym += w[0].upper()
print(acronym)
```

### Section E: Debug it

**22.** `capitalize()` **returns** a new string, `"Zarak"`, but line 2 throws it away. `name` is still `"zarak"`. Fix: `name = name.capitalize()`.

**23.** `"zebra".find("z")` is **0** (found at the start), and in an `if`, 0 counts as `False`. `"Buner".find("z")` is **−1** (not found), and −1 counts as `True` (every number except 0 does). So the answers are exactly backwards. Fix: `if word.find("z") != -1:`, or simply `return "z" in word`.

### Section F: Challenges

**24.**
```python
def squash(text):
    if text == "":
        return ""
    result = ""
    current = text[0]
    count = 1
    for ch in text[1:]:
        if ch == current:
            count += 1
        else:
            result += current + str(count)
            current = ch
            count = 1
    result += current + str(count)
    return result
```
`"aaabccdddd"` → `"a3b1c2d4"`; `"z"` → `"z1"`; `""` → `""`. The line after the loop matters: without it, the **last** run (`d4`) is lost.

**25.**
```python
def is_anagram(a, b):
    a = a.lower().replace(" ", "")
    b = b.lower().replace(" ", "")
    return sorted(a) == sorted(b)
```
`sorted("cab")` → `['a', 'b', 'c']`: the letters, in order. Two words are anagrams exactly when their sorted letters are the same.

---

## Day 5: Quiz answers

### Part A (1 mark each)

1. **(b)** 2. **(b)** 3. **(b)** 4. **(c)** 5. **(b)** 6. **(c)** 7. **(c)** 8. **(b)**

### Part B

**9.** (2 marks: 1 for the first two, 1 for `Cmue`) `Comp ter Cmue`
(`w[::2]` takes indexes 0, 2, 4, 6: C, m, u, e.)

**10.** (2 marks: text 1, length 1) `old-grey 8`

**11.** (3 marks: output 2, explanation 1) `B Z`
`ord("Y") - 65` is 24; 24 + 3 = 27; 27 % 26 = **1** → B. `ord("B") - 65` is 1; 1 − 2 = −1; −1 % 26 = **25** → Z. `% 26` makes the position go **round** the alphabet, like a clock: past Z it comes back to A, and before A it goes back to Z.

**12.** (3 marks: loop over the words 1, first letter in capitals with a dot 1, `return` 1)
```python
def initials(full_name):
    result = ""
    for word in full_name.split():
        result += word[0].upper() + "."
    return result
```

### Part C (6 marks)

```python
# username.py: tidy a name and make a username from it
# Written by Zarak, Week 10


def clean_name(text):
    """Return text with extra spaces removed and Each Word Capitalised."""
    return " ".join(text.split()).title()


def is_valid(name):
    """Return True if name has at least two words and only letters."""
    return len(name.split()) >= 2 and name.replace(" ", "").isalpha()


def make_username(name):
    """Return the first name in small letters, _, and the first 3
    letters of the last name."""
    words = name.lower().split()
    return words[0] + "_" + words[-1][:3]


# ----- Main program -----
name = clean_name(input("Full name: "))
while not is_valid(name):
    print("Please type at least two names, using letters only.")
    name = clean_name(input("Full name: "))

print(f"Name: {name}")
print(f"Username: {make_username(name)}")
```

`" ".join(text.split())` is the trick: `split()` with no argument cuts at **any** amount of space and ignores spaces at the ends, so joining the words back with single spaces removes every extra space. Other tests: `imran ali shah` → `Imran Ali Shah`, `imran_sha` (the **last** name, `words[-1]`). `Bo Li` → `bo_li` (a slice never crashes, even when the name is shorter than 3).

| Mark | For |
|---|---|
| 1 | 2 comment lines; functions at the top, main program at the bottom |
| 1 | `clean_name` removes extra spaces at the ends **and** in the middle, and capitalises each word |
| 1 | `is_valid` checks at least two words **and** letters only |
| 1 | `make_username` returns the right form, using the **last** name |
| 1 | Validation loop refuses `zarak` and `zarak 2`, and asks again |
| 1 | Exact test output; no crash |

**Total: 24 marks.** Out of 20: your mark ÷ 24 × 20.
