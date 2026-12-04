# Programming Week 9: Hints

> **Read only the hint for the exercise you're stuck on.** Then close this file and try again. Full solutions are in [Answers.md](Answers.md).

---

## Section A: Predict

1. Index 1 is the **second** item. `-1` is the last.
2. `append` adds at the end; `insert(0, ...)` puts it at the very front.
3. Only numbers **more than 4** are added: 8, 10, 5.
4. `range(len(names))` gives 0, 1, 2.
5. `sorted` makes a **new** list and leaves `m` alone; then `reverse` turns `m` itself around.
6. `pop()` removes the last item **and gives it back**: `y` is 3.

## Section B: List basics

7. `cities = ["Lahore", ...]`, then `for city in cities:`.
8. `sum(prices)`, `min(prices)`, `max(prices)`, `sum(prices) / len(prices)`.
9. `numbers = []` before the loop; `numbers.append(n)` inside. For back to front: `for i in range(len(numbers) - 1, -1, -1):` and print `numbers[i]`.
10. A counter at 0; loop over the numbers; `if n > limit: count += 1`; return the count.
11. A sentinel loop with `append`. Then: `longest = words[0]`, and for each word, `if len(word) > len(longest): longest = word`. What if no words were typed?

## Section C: Building and filtering

12. `squares = []`, then `for i in range(1, 11): squares.append(i * i)`.
13. The filter pattern: `result = []`; for each number, `if n % 2 == 0: result.append(n)`; return `result`.
14. Two empty lists; one `for` loop; `if t < 0:` append to one, `else:` to the other.
15. Filter pattern, but append `n * 2` for **every** number. Never change `numbers` itself.
16. `result = []`; `for i in range(1, 11): result.append(n * i)`.
17. `result = []`; for each item: `if item not in result: result.append(item)`.

## Section D: Parallel lists and searching

18. `while name != "done":` then `if name in items:` → `prices[items.index(name)]`.
19. `for i in range(len(items)):` and `if prices[i] < 700:`.
20. `for i in range(len(items)):` `if items[i] == x: return i`. After the loop (nothing found): `return -1`.
21. Missing: for each in `went_out`, `if s not in came_home`. Strangers: for each in `came_home`, `if s not in went_out`. Tomorrow's list: for each in `came_home`, `if s in went_out`.

## Section E: Debug it

22. What are the indexes of a list of 3? What does `range(4)` give?
23. What does `.sort()` **return**? What is `marks` after line 2?

## Section F: Challenges

24. `highest = max(marks)`. Then `second = -1`, and for each mark: `if m < highest and m > second: second = m`.
25. `counts = [0] * 13` (indexes 0 to 12; we only use 2 to 12). In a `for` loop of 1000: `total = random.randint(1, 6) + random.randint(1, 6)`, `counts[total] += 1`. Then `for t in range(2, 13):` print `t`, `counts[t]`, and `"#" * (counts[t] // 5)`.
