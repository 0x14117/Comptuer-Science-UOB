# Programming Week 10: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. Write `Programming` in boxes: P is 0. `[3:7]` is indexes 3, 4, 5, 6.
2. `strip` only removes spaces at the **ends**. `len` counts spaces too.
3. `count("an")` counts the piece `an`, not single letters. `find` gives the **first** index. `replace("a", "")` replaces every `a` with nothing.
4. `split` gives a **list** of strings. `join` puts the separator **between** the items, not at the end.
5. Each round adds a capital letter **and** a dot.
6. `ord("a") + 3` is 100. What is `chr(100)`? And B is one after A.

## Section B: String basics

7. `name.upper()`, `name.lower()`, `name[::-1]`.
8. `word[0]`, `word[-1]`, `len(word)`.
9. A counter; `for ch in text.lower():` and `if ch in "aeiou":`.
10. `for word in sentence.split():` then `print(word, len(word))`.
11. `parts = roll.split("-")`, then `parts[0]`, `parts[1]`, `int(parts[2])`. (`int("017")` is 17.)

## Section C: Slices and building strings

12. `word[:3]` and `word[-3:]`.
13. First make a clean copy: `text.lower().replace(" ", "")`. Then compare it with its reverse.
14. `result = ""`; for each `ch`: `if ch.lower() not in "aeiou": result += ch`.
15. `"*" * (len(number) - 4) + number[-4:]`.
16. Split into words. For each word: `word[0].upper() + word[1:].lower()`, appended to a list. Then `" ".join(...)`.
17. `for v in "aeiou":` then `print(f"{v}: {sentence.lower().count(v)}")`.

## Section D: Methods and checking

18. `n = input(...)`; `while not n.isdigit():` ask again. Then `int(n) * 2`.
19. Check `e.count("@") == 1` first. Then `at = e.find("@")`. "Before" means `at > 0`. "A dot after" means `e.find(".", at) != -1` (`find` can take a second number: where to **start** looking).
20. `words = sentence.lower().split()`, then `words.count(word.lower())`: a **list's** `count` only matches whole items.
21. `acronym = ""`; `for w in name.split(): acronym += w[0].upper()`.

## Section E: Debug it

22. Do string methods change the string, or return a new one?
23. In the Shell: `"zebra".find("z")` and `"Buner".find("z")`. Which numbers count as `True` in an `if`? (Every number except 0 is "true".)

## Section F: Challenges

24. Remember the current letter and a counter. Loop over `text[1:]`. Same letter: add 1. Different: add `current + str(count)` to the result, then start counting the new letter. **After** the loop, add the last run. Handle `""` first.
25. `sorted("cab")` is `['a', 'b', 'c']`. Clean both words (lower, no spaces), then compare `sorted(a) == sorted(b)`.
