# Programming Week 10, Day 4: Practice: 25 Exercises

**Type:** Practice, on your own
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-10` folder, notebook (write words in boxes with indexes!), [Hints.md](Hints.md), and (only at the end) [Answers.md](Answers.md)

---

## Hello, my friend

Strings, all day: indexes, slices, methods, `split`, `join`, `ord`, `chr`, and building new strings letter by letter. For every slice, write the word in boxes with the indexes underneath, and count. For every method, ask: "What does it **return**?"

## Yesterday, today, tomorrow

- **Yesterday (Lab 10):** the Caesar code machine; Imran's note cracked.
- **Today:** 25 exercises on strings.
- **Tomorrow:** the Week 10 quiz.

## Our story: Backwards names (Programming, Chapter 49)

It started with Shahzeb. He was seven, and he'd seen Zarak type `"Zarak"[::-1]` and get `karaZ`.

"Do mine! Do mine!"

`"Shahzeb"[::-1]`. `bezhahS`.

Shahzeb laughed so much he got hiccups. "Bez-hahs! I'm Bez-hahs!"

Then everyone wanted theirs. Laila was `aliaL`. Imran, who'd come for dinner, was `narmI`. Baba wouldn't let anyone type his name, but he smiled when Shahzeb whispered it to him backwards.

Then Laila typed a word from her English book: `level`. Backwards: `level`.

She stared at it. "It's the same!"

"It's called a palindrome," said Zarak. "Same from both ends."

The children spent the rest of the evening hunting for palindromes. *Noon. Madam. Refer. Racecar.* Laila found *Nurses run*, if you ignore the space, and was so proud that she wrote it on the back of her hand.

Bibi watched them from the stove. "In my village," she said, "we said a good man is the same from both sides. The same to your face as behind your back."

The children went quiet for a moment, thinking about it. Then Shahzeb said, "Bibi backwards is ibiB," and they all started laughing again.

> **Big question for you:** Bibi says a good person is "the same from both sides": the same to your face as behind your back. What does she mean? Why do people value that? Is it hard to be the same person in every place, with every group of people?

---

## How to work today

1. Folder: `Programming\Week-10\practice`. One file per exercise.
2. For slices: write the word in boxes, indexes underneath, then count.
3. For methods: remember they **return** a new string. Store the result.
4. If stuck: try it in the Shell first, then [Hints.md](Hints.md). Answers: [Answers.md](Answers.md), at the end.

🟢 easy · 🟡 medium · 🟠 harder · 🔴 challenge

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `return text == text[::-1]` and `" ".join(words)`

---

## Section A: Predict 🟢🟡 (Exercises 1–6)

Write the output **before** running.

**1.** 🟢
```python
s = "Programming"
print(s[0], s[-1], s[3:7])
```

**2.** 🟢
```python
print("Buner".upper(), "  hi ".strip(), len("a b c"))
```

**3.** 🟡
```python
w = "banana"
print(w.count("an"), w.find("n"), w.replace("a", ""))
```

**4.** 🟡
```python
print("10-20-30".split("-"))
print("+".join(["1", "2", "3"]))
```

**5.** 🟡
```python
t = ""
for ch in "abc":
    t = t + ch.upper() + "."
print(t)
```

**6.** 🟡
```python
print(chr(ord("a") + 3), ord("B") - ord("A"), "Zarak"[::-1])
```

---

## Section B: String basics 🟢🟡 (Exercises 7–11)

**7.** 🟢 Ask for a name. Print it in capitals, in small letters, and backwards.

**8.** 🟢 Ask for a word. Print its first letter, its last letter, and its length: `B ... r (5 letters)`.

**9.** 🟡 Write `count_vowels(text)`, which returns the number of vowels, capital or small. Test: `count_vowels("Programming Fundamentals")` → 7.

**10.** 🟡 Ask for a sentence. Print each word on its own line, with its length: `Baba 4`.

**11.** 🟡 A university roll number looks like `BSCS-2026-017`. Ask for one, and print `Programme: BSCS`, `Year: 2026`, `Number: 17` (as a number, without the leading zeros).

---

## Section C: Slices and building strings 🟡🟠 (Exercises 12–17)

**12.** 🟢 Ask for a word of at least 6 letters. Print its first 3 letters and its last 3 letters.

**13.** 🟡 Write `is_palindrome(text)`, which ignores capitals **and spaces**. Test: `"Nurses run"` → True, `"Level"` → True, `"Buner"` → False.

**14.** 🟡 Write `remove_vowels(text)`, which returns the text with every vowel taken out (build a new string). Test: `"Baba has a bag"` → `"Bb hs  bg"`.

**15.** 🟡 **Hide a phone number.** Ask for a phone number and print it with every digit except the last 4 replaced by `*`: `03001234567` → `*******4567`. It must work for any length.

**16.** 🟡 Write `my_title(text)` **without** using `.title()`: every word gets a capital first letter and small letters after. Test: `"the FLOCK came home"` → `"The Flock Came Home"`.

**17.** 🟠 Ask for a sentence, and print how many times each vowel appears: `a: 5`, `e: 1`, `i: 0`, `o: 2`, `u: 0` for `"Baba has a bag of stones"`. Use a loop over `"aeiou"`.

---

## Section D: Methods and checking 🟡🟠 (Exercises 18–21)

**18.** 🟡 Ask for a whole number. If the user types anything that isn't digits, say so and ask again (use `isdigit`). Then print the number doubled.

**19.** 🟡 Write `valid_email(e)`. An email is valid (for us) if it has **exactly one** `@`, at least one character **before** it, and a `.` somewhere **after** it. Test: `zarak@uob.edu.pk` → True; `zarak.uob`, `a@b@c.com`, `zarak@uob`, `@uob.pk` → False.

**20.** 🟠 Ask for a sentence and a word. Print how many times the word appears as a **whole word**, ignoring capitals. Test: `"The cat and the hat there"`, `the` → 2 (not 3: `there` doesn't count). Why does `sentence.lower().count("the")` give the wrong answer?

**21.** 🟠 **Acronyms.** Ask for a name made of several words, and print its acronym: `Pakistan Telecommunication Company Limited` → `PTCL`. `university of buner` → `UOB`.

---

## Section E: Debug it 🟡🟠 (Exercises 22–23)

**22.** This should print `Zarak`. It prints `zarak`.
```python
name = "zarak"
name.capitalize()
print(name)
```

**23.** This should say whether a word contains a `z`. `has_z("zebra")` says `False`, and `has_z("Buner")` says `True`! Use the Shell to check what `find` returns in each case, and explain.
```python
def has_z(word):
    if word.find("z"):
        return True
    return False
```

---

## Section F: Challenges 🔴 (Exercises 24–25)

**24.** 🔴 **Squash it.** Write `squash(text)`, which replaces each run of the same letter with the letter and how many times it appears. Test: `squash("aaabccdddd")` → `"a3b1c2d4"`; `squash("z")` → `"z1"`; `squash("")` → `""`. (This is a real way of making files smaller, called *run-length encoding*.)

**25.** 🔴 **Anagrams.** Two words are anagrams if they use exactly the same letters: `listen` and `silent`. Write `is_anagram(a, b)`, ignoring capitals and spaces. Test: (`"listen"`, `"silent"`) → True; (`"Dormitory"`, `"Dirty room"`) → True; (`"Zarak"`, `"Imran"`) → False. (Hint: what does `sorted("cab")` give?)

---

## When you've finished

1. Check with [Answers.md](Answers.md). Bug diary for every ✘.
2. Score without answers: ______ / 25. Write it in [PROGRESS.md](../../../PROGRESS.md).
3. Add your best text tools to `toolbox.py`: `is_palindrome`, `count_vowels`, `valid_email`...
4. Back up the `practice` folder.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Section A: predicted all 6 first, with boxes for the slices.
- [ ] Section B: basics; the roll number split into parts.
- [ ] Section C: slices and new strings; palindromes with spaces; the hidden phone number.
- [ ] Section D: `isdigit` checking; email rules; whole words vs pieces of words.
- [ ] Section E: both bugs explained and fixed.
- [ ] Section F: at least one challenge.
- [ ] Best tools in `toolbox.py`; checked, scored, backed up.

## Skill tip

**Try one line in the Shell before writing the program.** Not sure what `"BSCS-2026-017".split("-")` gives? Or whether `find` returns 0 or −1? Type it in the Shell and see, in two seconds. Professional programmers do this all day. The Shell is your laboratory: test the small piece, then build with it.

## Study tip

**Notice text everywhere.** This week, look at the text around you as a programmer would: a number plate (`LEB-1234`: split at the dash), a date on a receipt (slice it), a shop sign in capitals (`.lower()`), your CNIC number with its dashes. Ask: "How would I cut this up with Python?" Practising in your head, in real life, makes the tools part of how you think.

---

## Connections: how today links to everything else

- **This week:** indexes, slices, immutability, methods, `split`/`join`, `ord`/`chr`.
- **Week 9:** lists. `split` makes them; `join` uses them; `sorted` works on strings too (Exercise 25).
- **ICT Week 14 (coming):** passwords and safety. Exercise 15's hidden phone number is how apps protect your private data on screen.
- **Week 11:** searching and sorting. `find` is a search; Exercise 25 uses sorting to compare.
- **Week 13:** files. Every line of a file is a string; this week's tools will cut it up.

## End of Programming, Chapter 49

At the end of the evening, Laila came to Zarak with the back of her hand held out. *Nurses run*, in smudged blue pen.

"Can the computer find palindromes by itself? Without us thinking of them?"

Zarak thought. "If I had a list of every English word... I could check each one with `is_palindrome`. It would find all of them."

"All of them? In the whole of English?"

"All of them. In a few seconds."

Laila considered this. "That's not fair," she said finally. "Then there's nothing left to find."

Zarak laughed. But later, after everyone had gone to bed, he thought about it. Laila was right, in a way. The fun had been in the **hunting**: the moment when *noon* turned out to be the same backwards. A computer could find every answer, but it couldn't have that moment.

He wrote in his notebook: *A program can find the answer. It can't enjoy finding it.*

---

## A word for you

Twenty-five exercises on text: slicing it, checking it, cleaning it, splitting it, building it, coding it. Text is everywhere in computing: names, messages, emails, files, web pages. Today you practised the tools you'll use for all of them. And remember Laila: computers can do the searching, but the curiosity, the joy of finding, is still yours.
