# Programming Week 11: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. `linear_search` returns the **first** index where it finds the target. And what does it return when the target isn't there?
2. `sorted` makes a **new** list. Does it touch `nums`?
3. Strings compare letter by letter. Capitals (65–90) come before small letters (97–122). In `"cat"` and `"car"`, the first two letters are the same: compare the third.
4. Write the list in boxes with indexes 0 to 6. The first `mid` is `(0 + 6) // 2`.
5. `sort()` changes the list and returns... nothing. What does Python call "nothing"?
6. Selection: find the smallest of the part that's left, swap it to the front of that part. Bubble: compare neighbours, swap if wrong; stop when a whole pass makes no swaps.

## Section B: Searching

7. Like `linear_search`, but don't `return` when you find a match: `append` the index to a list, and return the list at the end.
8. `for i in range(len(items) - 1, -1, -1):` counts **down** from the last index to 0.
9. Start with `smallest = 0`. For each `i` from 1 onwards, if `items[i] < items[smallest]`, then `smallest = i`.
10. `words = sorted([...])`, `word = input(...).lower()`, `place = binary_search(words, word)`, then `if place == -1:`.
11. Compare each item with the **next** one: `for i in range(len(items) - 1):`. If you find one pair where `items[i] > items[i + 1]`, return `False` straight away.

## Section C: Sorting

12. Pass 2 of selection sort: the smallest of `[2, 9, 4, 6]` is 2, and it's already at the front.
13. `count = 0` before the loops; `count += 1` inside the inner loop, **before** the `if`; `return count` at the end.
14. `words = []`, a `for` loop 5 times with `append(input(...).lower())`, then `bubble_sort(words)`, then `print(", ".join(words))`.
15. `s = sorted(nums)` and `n = len(s)`. Odd `n`: the middle is `s[n // 2]`. Even `n`: the two middles are `s[n // 2 - 1]` and `s[n // 2]`.
16. Change only the comparison: `if len(words[j]) > len(words[j + 1]):`. For the "why": bubble sort only swaps when the left one is **strictly** bigger. What happens with two words of the same length?
17. `i = 0`, then `while i < len(items) and items[i] < x: i += 1`. The `i < len(items)` part stops you walking off the end (remember: `and` stops early).

## Section D: Search and sort together

18. A sentinel loop (Week 5) to collect marks; `marks.sort()`; then `marks[-3:]` is the last three. Print them backwards with `[::-1]`. A slice never gives an `IndexError`, even if there are fewer than 3.
19. Start with an empty `result`. Add `x` only if `result` is empty **or** `x` is different from `result[-1]` (the last one you added).
20. Selection sort with `biggest` instead of `smallest`, and `>` instead of `<`. After the inner loop, swap in `marks`, **then** swap the same two positions in `names`. Print with `f"{i + 1}. {names[i]:6} {marks[i]}"`.
21. It's `binary_search` with numbers instead of a list: `low = 1`, `high = 1000`, `guess = (low + high) // 2`. To find the most guesses, call it for every secret and keep the biggest answer (Week 5's "biggest so far"). It will print a lot; that's fine.

## Section E: Debug it

22. Trace `binary_search([10, 20, 30], 30)`: after step 1, `low` and `high` are both 2. There's still **one** item left to check. Does the loop let you check it?
23. After `items[i] = items[smallest]`, what is in `items[i]` now? So what does the next line copy? Remember the third cup (Day 2, Part 1).

## Section F: Challenges

24. `card = items[i]`, `j = i - 1`. `while j >= 0 and items[j] > card:` move `items[j]` one step right (`items[j + 1] = items[j]`) and `j -= 1`. After the loop, `items[j + 1] = card`.
25. `result = []`, `i = 0`, `j = 0`. `while i < len(a) and j < len(b):` append the smaller of `a[i]` and `b[j]`, and move that finger on by 1. After the loop, one list is finished: `result = result + a[i:] + b[j:]` adds whatever is left.
