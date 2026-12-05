# Programming Week 11, Day 1: Searching: One by One, or Half at a Time

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-11` folder, a dictionary (any language), 15 small pieces of paper, notebook, a pen

---

## Welcome to Week 11, my friend

On Friday you wrote two questions in your notebook: *How does a computer put things in order?* and *When things are in order, how can it find one so fast?* This week answers both. Today: **searching**. You'll meet two ways to find something in a list: the patient way (look at every item) and the clever way (cut the list in half, again and again). The difference between them is one of the most beautiful ideas in computer science.

## Yesterday, today, tomorrow

- **Last week:** strings in depth: slices, methods, `ord`/`chr`, Caesar's code.
- **Today:** **linear search**; counting **steps**; **binary search** on a sorted list; why doubling the list adds only **one** step; comparing text with `<`.
- **Tomorrow:** **sorting**: selection sort and bubble sort, written by you.

## Our story: Fifteen cards (Programming, Chapter 51)

Sir Rahim came into class with fifteen cards. On each card, a number. He shuffled them and laid them face down on the desk, in a row.

"One of these cards is 52. Zarak: find it. You can turn over one card at a time."

Zarak turned the first card. 81. The second: 12. The third: 99. He kept going. The class counted out loud with him. Seven, eight, nine... On the eleventh card: **52**.

"Eleven tries," said Sir Rahim. "Unlucky? Lucky? With fifteen cards, it could take you anywhere from one try to fifteen." He gathered the cards and, this time, laid them out **in order**, smallest to largest, still face down. "Imran. Find 52. These are in order."

Imran stood up. He looked at the row for a moment. Then he turned over the **middle** card. 47.

"Too small," he said. "So 52 must be to the right." He turned the middle card of the right half. 75. "Too big. Left of that." The middle of what was left: 60. "Too big." Only one card was left between 47 and 60. He turned it. **52.**

"Four tries," said Sir Rahim. "Out of fifteen cards." He wrote on the board: **11** and **4**. "Same cards. Same number. The only difference is **order**. And the cleverness to use it."

Zarak looked at the two numbers. Then he raised his hand. "Sir, in Week 6, the guessing game. You said: always guess the middle, and you never need more than 7 guesses for 1 to 100. Is that the same thing?"

Sir Rahim smiled the smile he kept for good questions. "It's exactly the same thing. Today, you'll find out **why** it's 7."

> **Big question for you:** Imran didn't work harder than Zarak; he worked **smarter**. He used what he knew (the cards are in order) to throw away half of the cards with every try. In your own life, where do you work hard when you could work smart? What do you already know that could save you half the work?

---

## Today's goals

1. Write **linear search**, and count how many steps it takes.
2. Explain why binary search only works on a **sorted** list.
3. Write **binary search** with `low`, `high` and `mid`, and trace it by hand.
4. Explain why a list a thousand times bigger needs only about 10 more binary search steps.
5. Compare strings with `<` and `>`, and search a sorted list of words.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `mid = (low + high) // 2` and `while low <= high:`

---

## Part 1: Linear search: one by one

In Week 9 (Exercise 20), you wrote `position_of`: look at every item, from the start, until you find the one you want. That's called **linear search** **[N1]**, because it goes along the list in a line.

Save as `Programming\Week-11\search.py`:

```python
def linear_search(items, target):
    """Return the index of target in items, or -1. Checks one by one."""
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1
```

```python
nums = [3, 8, 12, 19, 25, 31, 40, 47, 52, 60, 68, 75, 81, 90, 99]
print(linear_search(nums, 52))     # 8
print(linear_search(nums, 50))     # -1
```

Linear search is simple, it works on **any** list (sorted or not), and for a short list it's perfectly fast. But how much work does it do?

| What we're looking for | Checks needed (list of 15) |
|---|---|
| The first item | 1 (lucky) |
| The last item | 15 |
| Something not in the list | 15 (it must check **everything** to be sure) |

For a list of `n` items, the **worst case** **[N2]** is `n` checks. A list of a thousand: a thousand checks. A million: a million.

---

## Part 2: The idea of binary search

Now the clever way. It only works if the list is **sorted**.

Look in the **middle**. Three things can happen:

1. It's the one you want: done!
2. The middle is **too small**: your target must be to the **right**. Throw away the whole left half.
3. The middle is **too big**: your target must be to the **left**. Throw away the right half.

Then do the same with the half that's left: look in its middle. And again. Each time, half of what's left is thrown away. This is **binary search** **[N3]** ("binary" because it splits in **two**).

### Try it with paper (10 minutes)

Write these 15 numbers on 15 small pieces of paper, and lay them face down **in order**:

```
3  8  12  19  25  31  40  47  52  60  68  75  81  90  99
```

Find 52, turning only the middle card of the part that's left. Count your turns. Then find 8. Then find 50 (which isn't there: how do you know when to stop?).

---

## Part 3: Binary search in Python

We keep two variables that mark the part of the list still to search: `low` (its first index) and `high` (its last index). At the start, that's the whole list.

```python
def binary_search(items, target):
    """Return the index of target in a SORTED list, or -1."""
    low = 0
    high = len(items) - 1
    while low <= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

- `mid = (low + high) // 2`: the middle index of the part that's left (`//`, because an index must be a whole number).
- Too small: `low = mid + 1`. The new part starts just **after** the middle.
- Too big: `high = mid - 1`. The new part ends just **before** the middle.
- `while low <= high`: as long as there's at least one item left. When `low` passes `high`, the part is **empty**: the target isn't there. Return −1.

### Trace it: finding 52

Draw the list in boxes with the indexes underneath (0 to 14). Then fill in this table yourself, before reading the answer under it:

| Step | low | high | mid | `items[mid]` | Decision |
|---|---|---|---|---|---|
| 1 | 0 | 14 | 7 | 47 | too small → `low = 8` |
| 2 | 8 | 14 | 11 | 75 | too big → `high = 10` |
| 3 | 8 | 10 | 9 | 60 | too big → `high = 8` |
| 4 | 8 | 8 | 8 | 52 | **found**: return 8 |

Four steps, just like Imran.

Now trace `binary_search(nums, 50)` on paper. At the end, `low` becomes **bigger** than `high`. Nothing is left to search, so the loop stops and the function returns −1.

Test it:

```python
print(binary_search(nums, 52))    # 8
print(binary_search(nums, 3))     # 0
print(binary_search(nums, 99))    # 14
print(binary_search(nums, 50))    # -1
print(binary_search([], 5))       # -1
```

Always test the **first** item, the **last** item, one that's **missing**, and an **empty** list. Binary search has a reputation: it's short, but it's very easy to get one small detail wrong (`<` instead of `<=`, or `mid` instead of `mid + 1`). Your tests will catch it.

> 💭 **Pause and think:** If the list is **not** sorted, binary search doesn't give an error. It quietly gives a **wrong** answer, saying −1 for something that is really there. Why is a wrong answer more dangerous than an error? Can you think of a time in real life when someone confidently gave you a wrong answer, and you trusted it?

---

## Part 4: Why is it so fast?

Count the **worst case** for binary search. Every step cuts what's left in half:

| Items left | 15 | 7 | 3 | 1 |
|---|---|---|---|---|
| Step | 1 | 2 | 3 | 4 |

So 15 items need at most 4 steps. Now look what happens as the list grows:

| List size | Linear search (worst) | Binary search (worst) |
|---|---|---|
| 10 | 10 | 4 |
| 100 | 100 | 7 |
| 1,000 | 1,000 | 10 |
| 10,000 | 10,000 | 14 |
| 100,000 | 100,000 | 17 |
| 1,000,000 | 1,000,000 | 20 |

Read the last row again. To find one number among **a million**, linear search may need a million checks. Binary search needs **twenty**.

Here's the reason: every time the list **doubles** in size, binary search needs only **one more** step, because the first step cuts it back to the old size. 100 needs 7 steps, so 1 to 100 in the guessing game needs at most **7 guesses**. That's the promise from Week 6, explained.

(Mathematicians call this number of halvings a **logarithm** **[N4]**. You'll meet it in your maths courses.)

### See it for yourself

Add a step counter to each function, and try a list of a million:

```python
def linear_steps(items, target):
    steps = 0
    for x in items:
        steps += 1
        if x == target:
            return steps
    return steps


def binary_steps(items, target):
    low = 0
    high = len(items) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if items[mid] == target:
            return steps
        elif items[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return steps


big = list(range(1, 1000001))       # 1 to 1,000,000, already sorted
print(linear_steps(big, 999999))    # 999999
print(binary_steps(big, 999999))    # 19
```

(Making a list of a million numbers takes Thonny a moment. Be patient.)

> 💭 **Pause and think:** Laila asked how a dictionary app finds a word among a hundred thousand "straight away". Now you know: if the words are sorted, binary search needs at most 17 steps. Bibi's paper dictionary works the same way, with your hands doing the halving. Programmers didn't invent binary search; people have been doing it with dictionaries and phone books for centuries. Programmers just wrote it down exactly.

---

## Part 5: Searching words

`<` and `>` work on strings too. They compare letter by letter, like a dictionary:

```python
print("apple" < "banana")    # True:  a comes before b
print("b" < "ba")            # True:  the shorter one comes first
print("Zarak" < "apple")     # True!  capitals come before small letters
```

That last one surprises everyone. Remember `ord`: `"Z"` is 90 and `"a"` is 97, so every capital letter comes before every small letter. When you search or sort words, keep them all in the same case (`.lower()`).

So binary search works on a sorted list of words, with no changes at all:

```python
words = sorted(["sitara", "kitab", "pani", "ghar", "darya", "asman", "zameen", "baba"])
print(words)
print(binary_search(words, "pani"))      # 5
print(binary_search(words, "chai"))      # -1
```

---

## Summary (read twice)

- **Linear search:** check every item, one by one. Works on **any** list. Worst case: `n` checks for `n` items.
- **Binary search:** only on a **sorted** list. Look at the middle; throw away the half that can't contain the target; repeat.
- Code: `low = 0`, `high = len - 1`; `while low <= high:`; `mid = (low + high) // 2`; too small → `low = mid + 1`; too big → `high = mid - 1`; return −1 when `low > high`.
- Worst case for binary search: about 20 steps for a million items. Doubling the list adds **one** step.
- On an unsorted list, binary search gives **wrong** answers without any error.
- `<` and `>` compare strings like a dictionary, but **capitals come before small letters**.
- Test searches with: the first item, the last, a missing one, an empty list.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote `linear_search`; tested found and not found.
- [ ] Did binary search with 15 paper cards; found 52, 8 and (not) 50.
- [ ] Wrote `binary_search`; traced 52 and 50 on paper in a table.
- [ ] Tested first, last, missing and empty.
- [ ] Counted steps: a million items, linear vs binary.
- [ ] Compared strings with `<`; saw capitals come first; searched a sorted list of words.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Trace the edges of a loop by hand.** For any loop with `low` and `high` (or `start` and `end`), trace the case with **one** item and the case with **zero** items on paper. If the loop handles a list of 1 and a list of 0 correctly, it will almost always handle a list of a million. Most off-by-one bugs live at these tiny edges.

## Study tip

**Play the guessing game with someone.** Tonight, ask someone at home to think of a number from 1 to 1,000. Use binary search: always guess the middle of what's left. Count your guesses. You'll need at most 10. Then let them try it on you, and teach them the trick. Using an algorithm with your own voice makes it unforgettable.

---

## Revision questions

1. What is linear search? Does the list need to be sorted?
2. For a list of 500 items, what's the worst case for linear search? When does it happen?
3. Why does binary search only work on a sorted list?
4. In binary search on a list of 15 items (indexes 0 to 14), what is the first `mid`?
5. Trace `binary_search([2, 5, 9, 14, 20, 27, 33], 20)` in a table (low, high, mid, `items[mid]`). How many steps?
6. About how many steps does binary search need, at most, for 1,000 items? For 2,000?
7. Which is `True`: `"cat" < "dog"`, `"Dog" < "cat"`, `"cat" < "Cat"`? Why?

## Homework

1. Write `guess-me.py`: the **computer** guesses **your** number. You think of a number from 1 to 100; the computer guesses the middle, and you type `h` (too high), `l` (too low) or `c` (correct). It should never need more than 7 guesses. (Hint: it's binary search, with you as the list!)
2. Write `count-checks.py`: make a sorted list of the even numbers from 2 to 2,000 (`list(range(2, 2001, 2))`). For the targets 2, 1000, 2000 and 1001, print how many steps linear search and binary search each take.
3. In your notebook, explain binary search to a ten-year-old, in five sentences, using Bibi's dictionary.

---

## Connections: how today links to everything else

- **Week 6:** the guessing game's "always guess the middle" strategy, now explained.
- **Week 9:** `position_of` (Exercise 20) was linear search; `in` and `index` use linear search inside.
- **Week 10:** comparing letters by their `ord` numbers explains why capitals sort first.
- **ICT Week 10:** sorting a spreadsheet with one click. Tomorrow you'll see how sorting works inside.
- **Tomorrow:** sorting, because binary search needs a sorted list, and someone has to sort it.
- **Data Structures and Algorithms (Semester 3):** searching, sorting, and the maths of how fast algorithms are. Today is your first taste.

## End of Programming, Chapter 51

That evening, Zarak played the guessing game with Shahzeb.

"Think of a number from 1 to 100. Don't tell me."

Shahzeb screwed his eyes shut, thinking very hard. "OK."

"Fifty?"

"Too big!"

"Twenty-five?"

"Too small!"

"Thirty-seven?"

"Too big!"

Thirty-one. Thirty-four. Thirty-two. Thirty-three. **Correct.** Seven guesses.

Shahzeb was amazed. "How did you know?"

"I didn't know. I just threw away half of the numbers every time."

Shahzeb thought about this. Then he said, "Again. From 1 to a thousand."

Ten guesses. Shahzeb gasped. "A **million**!"

"Twenty guesses," said Zarak. "At most."

"A **billion**!"

Zarak worked it out on his fingers: every thousand times bigger, about ten more. "Thirty."

Shahzeb looked at him with deep suspicion, as if he must be cheating. Then he ran to tell Laila that Zarak could guess any number in the world in thirty tries.

It wasn't quite true. But it wasn't far off.

---

## A word for you before you sleep

Today you met one of the most famous algorithms in the world. Binary search is a few lines long, and it can find one item among a billion in about thirty steps. And the idea isn't new: you've used it all your life, every time you opened a dictionary in the middle. What's new is that you can now **write it exactly**, test it, and count its steps. That's what computer science is: taking the clever things people do without thinking, and making them precise.

---

## Notes (hard words explained)

- **[N1] Linear search:** looking at each item of a list in turn, from the start, until you find what you want or reach the end.
- **[N2] Worst case:** the most work an algorithm can ever need, for the unluckiest input (e.g. the target is last, or missing).
- **[N3] Binary search:** searching a **sorted** list by looking at the middle and throwing away the half that can't contain the target, again and again.
- **[N4] Logarithm:** (here) how many times you can halve a number before you reach 1. For 1,000 it's about 10; for a million, about 20.
- **Algorithm:** a clear, exact set of steps for solving a problem (Week 1). Searching and sorting are the most famous examples.
