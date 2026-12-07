# Programming Week 13: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. `write` never adds a new line by itself. Where are the `\n`s?
2. Each time round the loop, `"w"` wipes the file first. What's left after the loop? Then `"a"` adds to the end.
3. `strip` first (removes the `\n`), then `split(",")` gives a list of **strings**.
4. `int(line.strip())` turns each line into a number.
5. `readline` reads the header; how many lines are left for the loop?
6. Strings compare character by character, like a dictionary. In `"9"` and `"10"`, the first characters are `9` and `1`. Which comes first? Why do the dates work? (Same length, biggest part first.)

## Section B: Text files

7. A `for` loop 5 times with `f.write(name + "\n")` inside a `with open(..., "w")`. Then a second `with`, reading, with a counter for the numbers.
8. Three counters. For each line: `lines += 1`, `words += len(line.split())`, `chars += len(line.strip())`. `return lines, words, chars`.
9. Show: `if os.path.exists("todo.txt"):` then read and number the lines; `else:` print `Nothing to do!`. Add: `with open("todo.txt", "a") as f: f.write(task + "\n")`.
10. Load the old score only if the file exists: `best = int(f.read().strip())`. If there's no file, today's score is automatically the best. Save with `"w"`, because there's only ever one number.
11. Two `with` blocks, one inside the other: `with open("hello.txt") as src:` and `with open("hello-upper.txt", "w") as dst:`. Then `for line in src: dst.write(line.upper())`. (The `\n` is still at the end of each `line`, so you don't need to add one.)

## Section C: CSV

12. Header first: `f.write("item,price\n")`. Then `for item, price in MENU.items(): f.write(f"{item},{price}\n")`.
13. `f.readline()` to skip the header; then `item, price = line.strip().split(",")` and `menu[item] = int(price)`.
14. Unpack `name, mark`, then `mark = int(mark)`. Keep a total and a count for the average. A `grade` function makes it neat.
15. Write the header to the new file with `dst.write(src.readline())`: you read it from one file and write it straight into the other. Then, for each line, if `int(qty) <= 3`, write the **whole line** (it already has its `\n`).
16. `names = f.readline().strip().split(",")[1:]` gives the cow names (everything after `day`). Make `totals = [0] * len(names)`. For each row, `parts = line.strip().split(",")`, and add `int(parts[c + 1])` to `totals[c]` (the `+ 1` skips the day).
17. Inside `add_sales`: the counting pattern, adding `int(qty)` instead of 1: `totals[product] = totals.get(product, 0) + int(qty)`. The dictionary is **shared**, so changes made inside the function stay.

## Section D: Programs that remember

18. Load the number if the file exists (otherwise start at 0), add 1, save it with `"w"`, print it.
19. At the start: `if os.path.exists("phone-book.csv"):` load each `name,number` line into the dictionary. Write a `save_book(book)` function, and call it right after each new number is added.
20. Saving: for each row, make a list of `str(x)` and `",".join(...)` it. Loading: for each line, `split(",")`, and append `int(x)` for each piece to a new row.
21. `day, went, came = line.split()` (spaces, not commas). Count the days, the days with `missing > 0`, the total missing, and the worst day so far (biggest `missing`).

## Section E: Debug it

22. What type is `line`? What type is `total`? Can you add them? Two things are needed: `strip` and `int`.
23. Which mode wipes a file? Which mode adds to the end?

## Section F: Challenges

24. Two loops: lines, then words in each line. `word = word.strip(".,!?")`, skip it if it's now empty, then the counting pattern. Then `pairs.append((n, word))` for every word, `pairs.sort()`, `pairs.reverse()`, and print the first 5 with `pairs[:5]`.
25. `parts = []`, `current = ""`, `in_quotes = False`. For each `ch`: if it's `"`, flip the flag (`in_quotes = not in_quotes`) and don't add it; if it's `,` and **not** `in_quotes`, append `current` to `parts` and start a new `current`; otherwise add `ch` to `current`. After the loop, append the last `current`.
