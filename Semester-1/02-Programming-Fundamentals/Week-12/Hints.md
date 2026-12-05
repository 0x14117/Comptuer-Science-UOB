# Programming Week 12: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. Unpacking: `a` gets the first item, `b` the second, `c` the third.
2. `d["chai"] = 70` **changes** an existing key. `d["omelette"] = 120` **adds** a new one. How many keys now?
3. `d.get("z", 10)`: "z" isn't a key, so you get the default. `in` looks at **keys** only.
4. Go through `h`, `e`, `l`, `l`, `o`, one at a time, updating the box. A dictionary keeps keys in the order they were **first** added.
5. Draw the 3 × 3 grid. Row first, then column.
6. A string times a number repeats it: `"y" * 2`.

## Section B: Tuples

7. `return a // b, a % b`. Then `pens, left = divide(17, 5)`.
8. Keep the oldest so far as a tuple: `oldest = flock[0]`. Inside the loop: `if age > oldest[1]: oldest = (name, age)`.
9. `return total, total / len(nums), min(nums), max(nums)`, then `total, avg, low, high = stats(...)`.
10. `flipped = []`, then `for name, price in products: flipped.append((price, name))`. Note the **double** brackets: `append` takes one thing, and that thing is a tuple. Then `flipped.sort()` and loop with `for price, name in flipped:`.

## Section C: Dictionaries

11. `for item in sorted(MENU):` and `f"{item:10} Rs {MENU[item]}"`. For the question: `.strip().lower()`, then `if item in MENU:`.
12. `total = 0` before the loop. For each item: `if item in MENU: total += MENU[item]`, otherwise the message.
13. Loop over the characters of the string: `for ch in number:`, and append `NUMBER_WORDS[ch]` to a list. Then `" ".join(...)`.
14. `result = {}`, then `for key, value in d.items(): result[value] = key`. For the question: what happens when you set the same key twice?
15. Write a `grade(mark)` function first, with `if`/`elif`/`else` (Week 4), checking the biggest grade first. Then the counting pattern with `counts[g] = counts.get(g, 0) + 1`. Print with `for g in sorted(counts):`.
16. Count with `for word in sentence.lower().split():`. Then "biggest so far" over `counts.items()`. `return best, counts[best]`.

## Section D: Tables

17. `grid = []`, then `for r in range(3): grid.append([0] * 4)`. Then `grid[1][2] = 5`. Print with `for row in grid: print(row)`.
18. Day totals: `sum(milk[r])`. Cow totals: for each column `c`, a loop down the rows adding `milk[r][c]`. Keep the best cow so far as you go.
19. Start with `best = (table[0][0], 0, 0)`. Two loops: `for r in range(len(table)):` and `for c in range(len(table[r])):`. If `table[r][c] > best[0]`, then `best = (table[r][c], r, c)`.
20. Each row prints as `" " + board[r][0] + " | " + board[r][1] + " | " + board[r][2]`. Print the `---+---+---` line only **between** rows (`if r < 2`). For `wins_row`: `for row in board:` and check all three cells equal `mark`.
21. The new table has one row for each **old column**. `for c in range(len(table[0])):` make `new_row`; inside, `for r in range(len(table)):` append `table[r][c]`.

## Section E: Debug it

22. The first time `"b"` is seen, there is no `"b"` key yet. You can't add 1 to nothing. Use the counting pattern.
23. A `for` loop over a dictionary gives only the **keys**: `"chai"`, then `"paratha"`. Python tries to unpack the string `"chai"` into two variables, and it has four letters. What do you add to get pairs?

## Section F: Challenges

24. For each word: `key = "".join(sorted(word))`. If `key in groups`, `groups[key].append(word)`; otherwise `groups[key] = [word]` (a new list with one word). At the end, print each list with `len(group) > 1`, using `", ".join(group)`.
25. For each square `(r, c)` that isn't a mine: `count = 0`, then `for dr in [-1, 0, 1]:` and `for dc in [-1, 0, 1]:`, look at `rr = r + dr`, `cc = c + dc`. Only look if `0 <= rr < rows` and `0 <= cc < cols` (otherwise you fall off the edge, or worse, index −1 wraps round to the other side!). Build each new row as a string with `+= str(count)`.
