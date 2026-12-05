# Programming Week 15, Day 1: Recursion: A Function That Calls Itself

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Thonny, a `Programming\Week-15` folder, notebook, a pen, a few small stones or coins

---

## Welcome to Week 15, my friend

This is the second-to-last week. Your programs can now count, decide, repeat, remember, search, sort, save, and survive mistakes. Today you meet one of the most beautiful ideas in computer science: a function that **calls itself**. It sounds like a trick, or a mistake. It's neither. It's a way of solving a big problem by noticing that it's made of a **smaller copy of itself**. It will feel strange today. That's normal. It felt strange to everyone.

## Yesterday, today, tomorrow

- **Last week:** catching errors, `raise`, `assert`, testing and clean code. Programs with humility.
- **Today:** **recursion**: the **base case** and the **recursive case**; `countdown`, `total`, `factorial`, `power`; the **call stack**; `RecursionError`; recursion with strings.
- **Tomorrow:** **decomposition**: how to plan a big program by breaking it into small parts. And then, on Wednesday, you start your **final project**.

## Our story: Two mirrors (Programming, Chapter 71)

On Sunday, Zarak took Shahzeb to the barber in the bazaar.

Kaka Nai's shop was one small room with a big chair, a radio, and two mirrors: one in front of the chair, and one on the wall behind it. Shahzeb climbed into the chair, looked into the mirror in front of him, and went completely still.

"Lala," he whispered. "There are a hundred Shahzebs."

Zarak looked. In the front mirror, Shahzeb. Behind him, in the back mirror, the back of Shahzeb's head, and in that, the front mirror again, with a smaller Shahzeb in it, and behind that a smaller one, and a smaller one, getting greener and darker, going on and on into the glass.

"Where do they stop?" asked Shahzeb.

"They don't," said Kaka Nai, picking up his scissors. "Fifty years I've cut hair between these mirrors. They never stop."

On Monday, Zarak told the story in class. Sir Rahim listened, and then he laughed.

"Two mirrors," he said. "A picture with a smaller copy of itself inside, with a smaller copy inside that. That's today's lesson. But in programming, Shahzeb's question is the most important one." He wrote it on the board:

**Where do they stop?**

"Today you'll write functions that use **themselves**. A function that calls itself is called **recursive**. And every recursive function must answer Shahzeb's question. If it doesn't, it goes on like Kaka Nai's mirrors, for ever. Except a computer doesn't have for ever. It has memory, and the memory runs out."

> **Big question for you:** Some things are made of smaller copies of themselves: a tree's branch looks like a small tree; a family is made of smaller families; a big problem is often a small problem, done again and again. Can you think of something in your own life like that? And why is it so important to know where something **stops**?

---

## Today's goals

1. Explain what **recursion** is, with an everyday example.
2. Name the two parts of every recursive function: the **base case** and the **recursive case**.
3. Write recursive functions that print (`countdown`) and that return (`total`, `factorial`, `power`).
4. Trace a recursive function with the **call stack**, on paper and in Thonny's debugger.
5. Recognise a `RecursionError`, and know its two usual causes.
6. Use recursion on strings: `reverse` and `is_palindrome`.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 5 times: `return n * factorial(n - 1)` and `if n == 0:`

---

## Part 1: The idea, with stones

Put 5 stones (or coins) in a line on the table. How many are there?

You can count them, of course. But try this way instead, which sounds silly at first:

- "How many stones are here? Well, there's **this one**, plus however many are in **the rest**."
- And how many are in the rest? "**This one**, plus however many are in the rest of **that**."
- ... and so on, until: "How many stones are here?" ... "None. The line is empty. **Zero.**"

Now the answers come back: 0, then 1 + 0 = 1, then 1 + 1 = 2, then 3, 4, **5**.

Each time, you asked **the same question** about a **smaller** line. And there was one question you could answer **straight away**, without asking anything else: an empty line has 0 stones.

That's recursion **[N1]**. Two parts, always:

| Part | What it is | Stones |
|---|---|---|
| **Base case** **[N2]** | the smallest problem, answered **straight away**, with no more asking | an empty line: **0** |
| **Recursive case** **[N3]** | answer the problem using the **same** question on a **smaller** problem | **1** + (the stones in the rest) |

The base case is the answer to Shahzeb's question: **where do they stop?** Kaka Nai's mirrors have no base case. That's why they never stop.

> 💭 **Pause and think:** Laila is in a queue at the bank, and she can't see the front. How can she find out her place, if each person can only talk to the one in front of them? (Hint: "What number are you?" Who can answer at once, without asking anyone?)

---

## Part 2: Your first recursive function

Save as `Programming\Week-15\countdown.py`:

```python
def countdown(n):
    """Count down from n to 1, then say Go!"""
    if n == 0:
        print("Go!")
    else:
        print(n)
        countdown(n - 1)


countdown(3)
```

Run it:

```
3
2
1
Go!
```

There's no loop! Read it slowly:

- `countdown(3)`: `n` isn't 0, so print `3`, then call `countdown(2)`.
- `countdown(2)`: print `2`, then call `countdown(1)`.
- `countdown(1)`: print `1`, then call `countdown(0)`.
- `countdown(0)`: `n` is 0: the **base case**. Print `Go!`, and **don't** call anything.

Each call works on a **smaller** number (`n - 1`), so the calls get closer and closer to the base case, and then stop.

**Every recursive function needs three things:**

1. A **base case** that stops, with no more calls.
2. A **recursive case** that calls the same function...
3. ... on a **smaller** problem, which moves **towards** the base case.

Forget any one of them, and you're in front of Kaka Nai's mirrors.

---

## Part 3: Recursive functions that return

Most recursive functions **return** a value, like the stones. Here's the stones idea for a list of numbers, the evening counts for three days:

```python
def total(nums):
    """Return the sum of a list of numbers, the recursive way."""
    if nums == []:
        return 0
    return nums[0] + total(nums[1:])


print(total([45, 44, 45]))
```

`134`. Read it in English: "The total of an empty list is 0. The total of any other list is its **first** number, plus the total of **the rest**." (`nums[1:]` is the slice from Week 10: everything except the first.)

### Factorial: how many orders at the gate?

Three sheep, Gul, Bahar and Spotty, come through the gate one at a time. In how many different **orders** can they come?

- Any of the **3** can be first.
- Then any of the **2** left can be second.
- Then the **1** left is last.

3 × 2 × 1 = **6** orders. For 4 sheep: 4 × 3 × 2 × 1 = 24. This is called the **factorial** **[N4]**, written with `!`: 4! = 24.

Now notice: 4! = 4 × **(3 × 2 × 1)** = 4 × **3!**. The factorial of 4 is 4 times the factorial of 3. A problem, with a smaller copy of itself inside!

```python
def factorial(n):
    """Return n! = n x (n-1) x ... x 1. factorial(0) is 1."""
    if n == 0:
        return 1
    return n * factorial(n - 1)


print(factorial(3), factorial(4), factorial(5))
print(factorial(10))
```

```
6 24 120
3628800
```

(Why is `factorial(0)` 1? There's exactly **one** way to line up no sheep: do nothing. It also makes the maths work: 1! = 1 × 0! = 1 × 1 = 1.)

Ten sheep can come through the gate in **3,628,800** different orders. Baba's 45 can come in a number with 57 digits. Try `print(factorial(45))`. Python can handle it; your imagination can't.

### Power

`2 ** 10` means 2 × 2 × ... × 2, ten times. And 2¹⁰ = 2 × 2⁹. A smaller copy again:

```python
def power(base, exponent):
    """Return base to the power exponent (a whole number, 0 or more)."""
    if exponent == 0:
        return 1
    return base * power(base, exponent - 1)


print(power(2, 10))     # 1024
print(power(3, 4))      # 81
```

> 💭 **Pause and think:** In all three functions, find the base case and the "smaller problem". In `total`, the list gets shorter. In `factorial` and `power`, the number gets smaller. Can you see the pattern? **Base case: the smallest problem. Recursive case: one step, plus the same function on the rest.**

---

## Part 4: The call stack: who is waiting for whom?

How does Python keep track? When `factorial(3)` calls `factorial(2)`, the first call isn't finished: it's **waiting** for an answer, to multiply it by 3. Python keeps every waiting call on a pile called the **call stack** **[N5]**, like plates: the newest call goes on **top**, and it must finish before the one under it can carry on.

Let's watch. Save as `factorial-loud.py`:

```python
def factorial(n, depth=0):
    """factorial, printing what happens. depth is just for the spaces."""
    print("  " * depth + f"factorial({n}) starts")
    if n == 0:
        print("  " * depth + "factorial(0) returns 1")
        return 1
    answer = n * factorial(n - 1, depth + 1)
    print("  " * depth + f"factorial({n}) returns {answer}")
    return answer


factorial(3)
```

```
factorial(3) starts
  factorial(2) starts
    factorial(1) starts
      factorial(0) starts
      factorial(0) returns 1
    factorial(1) returns 1
  factorial(2) returns 2
factorial(3) returns 6
```

Two journeys: **down**, as each call asks a smaller question and waits (the pile of plates grows), and then **up**, as the answers come back and each waiting call finishes its multiplication (the pile shrinks). It's exactly the stones on the table: asking all the way down to "zero", then the answers coming back.

On paper, draw it like this:

```
factorial(3) = 3 * factorial(2)
                   factorial(2) = 2 * factorial(1)
                                      factorial(1) = 1 * factorial(0)
                                                         factorial(0) = 1
                                      factorial(1) = 1 * 1 = 1
                   factorial(2) = 2 * 1 = 2
factorial(3) = 3 * 2 = 6
```

**In Thonny:** go back to the plain `factorial`, and click **Debug** (the bug), then **Step into** (F7) again and again. Each time `factorial` calls itself, Thonny opens a **new small window** on top of the old one, with its **own** `n`. That pile of windows **is** the call stack. Watch them open (going down), and close (coming back up).

Each call has its **own** `n`, just as each function call in Week 7 had its own local variables. That's why `n` can be 3, 2, 1 and 0 at the same time, in different windows.

---

## Part 5: When it never stops

Try this (save as `mirrors.py`):

```python
def mirrors(n):
    """Kaka Nai's mirrors: no base case."""
    print("A smaller Shahzeb", n)
    mirrors(n + 1)


mirrors(1)
```

It prints faster than you can read, and then:

```
RecursionError: maximum recursion depth exceeded
```

(The end of the message may be a little different in your Python version.) Python allows about **1,000** calls waiting on the stack. After that, it stops the program, before the memory runs out. The two usual causes:

| Cause | Example | Fix |
|---|---|---|
| **No base case** | `mirrors` above | add `if ...: return` for the smallest problem |
| The problem doesn't get **smaller**, or gets smaller the **wrong way** | `countdown(-1)`: -1, -2, -3... never reaches 0 | check the base case covers it: `if n <= 0:` |

The second one is sneaky. `countdown(3)` works, so you think it's fine. Then someone calls `countdown(-1)`, and it runs away from the base case for ever. **Test the edges** (last week's lesson!): 0, 1, and a negative number.

A `RecursionError` is an exception, like the ones from last week. You **could** catch it with `try`/`except RecursionError`, but don't. It means your function is wrong. Fix the base case.

---

## Part 6: Recursion with text

Strings can be smaller copies of themselves too: `"Buner"` is `"B"` plus `"uner"`.

**Reverse a string:** the reverse of `"Buner"` is the reverse of `"uner"`, with `"B"` put at the **end**.

```python
def reverse(text):
    """Return text backwards."""
    if text == "":
        return ""
    return reverse(text[1:]) + text[0]


print(reverse("Buner"))      # renuB
```

**Palindromes** (Week 10): `"level"` is a palindrome if the first and last letters are the same, **and** the middle, `"eve"`, is a palindrome too.

```python
def is_palindrome(text):
    """Return True if text is the same forwards and backwards."""
    if len(text) <= 1:
        return True
    if text[0] != text[-1]:
        return False
    return is_palindrome(text[1:-1])


print(is_palindrome("level"))    # True
print(is_palindrome("noon"))     # True
print(is_palindrome("Buner"))    # False
```

This one has **two** ways to stop: a word of 0 or 1 letters is always a palindrome (`True`), and if the ends don't match, we know at once (`False`). Only if the ends match do we need to look inside. This is just how you'd check by hand, with a finger on each end, moving inwards. Remember Bibi in Week 10: "the same from both sides".

---

## Part 7: Recursion or a loop?

Everything you did today, you could also do with a loop. `total` could be `sum`. `factorial` could be a `for` loop. So why bother?

- Some problems are **naturally** made of smaller copies of themselves: a folder holds files **and other folders**, which hold files and other folders (ICT Week 3). A family tree. The branches of a real tree. For those, recursion is the clearest way to write the answer, and a loop is messy.
- Some of the cleverest algorithms in computer science are recursive. Binary search (Week 11) is: look at the middle, then do **the same** on one half. You'll write it that way on Day 4. In your second year, Miss Nadia's **Data Structures** course is full of them.
- And for Python beginners: if a loop is just as clear, use the loop. It's faster, and there's no 1,000-call limit.

The most important thing today isn't recursion itself. It's the **way of thinking**: "This big problem is a small step, plus a smaller copy of the same problem." Tomorrow you'll use that thinking to plan the biggest program you've ever written.

---

## Summary (read twice)

- **Recursion:** a function that calls **itself**, on a **smaller** problem.
- Every recursive function needs a **base case** (the smallest problem, answered straight away) and a **recursive case** (one step, plus the same function on a smaller problem), and each call must move **towards** the base case.
- `total(nums) = nums[0] + total(nums[1:])`; `factorial(n) = n * factorial(n - 1)`; the base cases are `[]` → 0 and `0` → 1.
- The **call stack** holds the calls that are waiting. Down: asking smaller questions. Up: answers coming back. Each call has its **own** variables. Thonny's debugger shows one window per call.
- `RecursionError`: no base case, or the problem doesn't get smaller towards it. Fix the function; don't catch it.
- Recursion works on strings too: `reverse`, `is_palindrome`.
- If a loop is just as clear, a loop is fine.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Counted 5 stones the recursive way, out loud.
- [ ] Ran `countdown(3)`; named its base case and recursive case.
- [ ] Wrote `total`, `factorial` and `power`; checked 134, 6, 24, 120, 1024 and 81.
- [ ] Ran `factorial-loud.py`; drew the call stack for `factorial(3)` on paper.
- [ ] Stepped through `factorial` in Thonny's debugger and watched the windows pile up.
- [ ] Saw a `RecursionError` from `mirrors.py`; made `countdown(-1)` safe.
- [ ] Wrote `reverse` and `is_palindrome`.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Write the base case first. Then trust the recursion.** Start every recursive function with: "What's the smallest problem, and its answer?" Write that `if` first. Then, for the recursive case, **pretend the function already works** for the smaller problem, and only ask: "If I had the answer for the rest, what would I do with it?" For `total`: "If I had the total of the rest, I'd add the first number." Don't try to follow every call in your head. That's the computer's job, and the base case makes sure it stops.

## Study tip

**Explain it with stones.** Tonight, put five stones in a line in front of someone at home and count them the recursive way, out loud: "this one, plus the rest". Then ask them to explain it back. If you can make recursion clear with stones on a table, you understand it. And notice where the counting **stops**: at the empty line. That's your base case.

---

## Revision questions

1. What is recursion? What are the base case and the recursive case?
2. What are the three things every recursive function needs?
3. What does `countdown(2)` print? What is the base case?
4. Write out the call stack for `total([3, 4, 5])`, going down and coming back up, as in Part 4.
5. What is `factorial(5)`? Why is `factorial(0)` 1?
6. What causes a `RecursionError`? Give two different ways to cause one.
7. Is `is_palindrome("abca")` `True` or `False`? Which line decides it, and after how many calls?

## Homework

1. Write a recursive `digit_sum(n)` that adds up the digits of a whole number: `digit_sum(2026)` → 10. (Hint: `n % 10` is the last digit, and `n // 10` is the rest. A number below 10 is its own digit sum.)
2. Write a recursive `count_char(text, ch)`: how many times `ch` appears in `text`. `count_char("banana", "a")` → 3. Then a recursive `biggest(nums)`, which returns the biggest number in a list that isn't empty (base case: a list of **one** number). Test all three with `assert`, including the edges.

---

## Connections: how today links to everything else

- **Week 7:** functions and local variables. Each recursive call has its own, like every other function call.
- **Week 10:** slices (`[1:]`, `[1:-1]`) make the "smaller copy" of a string or list. Palindromes, now recursive.
- **Week 11:** binary search is recursive at heart: the same search on half the list. **Week 14:** test the edges, especially 0 and negative numbers; `RecursionError` is one more exception.
- **ICT Week 3:** folders inside folders: a recursive structure.
- **Tomorrow:** decomposition. Breaking a big problem into smaller parts, the same thinking as recursion, used to plan your final project.

## End of Programming, Chapter 71

That evening, Shahzeb wouldn't stop asking how many Shahzebs there were.

"Lala, count them."

"I can't. They don't stop."

Shahzeb thought hard. "Then how many Shahzebs are there in **me**?"

Zarak laughed, and then he stopped laughing, because it was a good question. He got out five stones from Baba's bag and put them on the floor in a line.

"Look. How many stones? This one..." he moved one aside, "...plus all the rest. How many in the rest? This one, plus the rest..."

Shahzeb moved the stones himself, one by one, saying "plus the rest" each time, until there were none.

"None left," said Zarak. "Zero. That's where it stops. Now come back. Zero, plus one..."

"One! Two! Three! Four! Five!" shouted Shahzeb, moving them back.

Baba was watching from the charpai. "That's how I taught your father to count," he said. "One stone, and the rest. He used to cry when the rest was nothing."

"Why?"

"He thought the counting was over, and the sheep were gone." Baba smiled. "I told him: when the rest is nothing, that's when you **know**. That's the only time you're sure."

---

## A word for you before you sleep

Today you wrote functions that call themselves, and they didn't go on for ever, because you gave each one a place to stop. That's the whole secret: a big problem, a small step, and a smaller copy of the same problem, until the copy is so small the answer is obvious. You'll use this way of thinking for the rest of your life, in code and outside it. When a job feels too big, ask: "What's one step, and what's left?" Then do the step. The rest is just a smaller copy.

---

## Notes (hard words explained)

- **[N1] Recursion:** when a function calls itself, to solve a problem by solving a smaller copy of the same problem. A function that does this is **recursive**.
- **[N2] Base case:** the smallest version of the problem, which the function answers straight away, without calling itself. It's where the recursion stops.
- **[N3] Recursive case:** the part of a recursive function that calls itself on a smaller problem, and uses that answer.
- **[N4] Factorial:** a number multiplied by every whole number below it, down to 1. Written `n!`. `4! = 4 × 3 × 2 × 1 = 24`. It counts the number of ways to put `n` things in order.
- **[N5] Call stack:** the pile of function calls that have started but not finished yet. The newest is on top, and must finish first.
- **RecursionError:** the exception Python raises when there are too many calls waiting on the call stack (about 1,000), usually because the base case is missing or never reached.
