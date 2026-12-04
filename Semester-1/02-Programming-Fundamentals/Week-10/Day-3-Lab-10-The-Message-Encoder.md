# Programming Week 10, Day 3: Lab 10: The Message Encoder (Caesar's Code)

**Type:** Lab (guided program)
**Time:** about 2 hours
**You need:** Thonny, your `Programming\Week-10` folder, Imran's note (*Xie ejxiv gpeww*), notebook, squared paper, a USB stick

---

## Hello, programmer

Today you build a **code machine**. It will turn any message into secret text, turn secret text back into the message, and, if you don't know the secret shift, **crack** it by trying every possibility. Along the way, you'll solve the problem from Monday: how to make `Z` go round to `A`.

Everything this week comes together: `ord`, `chr`, loops over strings, building new strings, `%`, `isupper`/`islower`/`isdigit`, functions and a menu.

## Yesterday, today, tomorrow

- **Yesterday:** string methods: `upper`, `strip`, `find`, `replace`, `isdigit`, `split`, `join`.
- **Today (Lab 10):** `caesar.py`: encode, decode, crack. And Imran's note.
- **Tomorrow:** 25 practice exercises on strings.

## Our story: Two thousand years (Programming, Chapter 48)

Sir Rahim drew the alphabet on the board in a big circle, like the numbers on a clock.

"Caesar's code," he said, "moves every letter the same number of places around this circle. Shift 3: A becomes D, B becomes E... and X becomes A, because after Z, you go round to A again." He drew an arrow from Z back round to A. "Caesar used it to send orders to his army. His enemies captured the messages and couldn't read them."

"Couldn't they just try every shift?" asked Imran. "There are only 25."

"They could have," said Sir Rahim. "But to try 25 shifts by hand, on a long message, takes hours. And most of Caesar's enemies couldn't read at all." He put down the marker. "A computer tries all 25 in less time than it takes you to blink. So, a code that kept an empire's secrets for years is useless today. Because of a machine you'll build this morning."

Zarak looked at the circle on the board, then at Imran's note in his hand.

"Sir, the circle. Going round from Z to A. That's like the clock in Week 3. Thirteen o'clock is one o'clock."

"Exactly like it." Sir Rahim smiled. "And how did you make the clock go round?"

"Percent," said Zarak. "Percent twelve. So for letters..."

"Percent twenty-six," said half the class at once.

> **Big question for you:** A code that kept Caesar's secrets safe for years can be broken by a schoolchild with a laptop. Technology changes what is "safe". The locks on your door, the passwords on your phone, the way money is kept: all of these might one day be as easy to break as Caesar's code. How should we live with the fact that what is safe today may not be safe tomorrow?

---

## Today's goals

1. Use `%` to make letters go round the alphabet from Z back to A.
2. Write `shift_letter`, which shifts capitals and small letters and leaves everything else alone.
3. Write `encode` and `decode` (and see that decoding is just encoding backwards).
4. Write `crack`, which tries all 25 shifts, and use it on Imran's note.
5. Put it all in a menu program with checked input.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, 10 minutes. Then type 3 times: `new_position = (position + shift) % ALPHABET_SIZE`

---

## Part 1: Plan on paper: going round (15 minutes)

On squared paper, write the alphabet with the **position** of each letter under it, starting from **0**:

```
A  B  C  D  E  F  G  H  I  J  K  L  M  N  O  P  Q  R  S  T  U  V  W  X  Y  Z
0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25
```

To shift a capital letter:

1. **Letter → position:** `ord(ch) - ord("A")`. For `"X"`: 88 − 65 = **23**.
2. **Add the shift, and go round:** `(position + shift) % 26`. Shift 3: (23 + 3) % 26 = 26 % 26 = **0**.
3. **Position → letter:** `chr(ord("A") + new_position)`. `chr(65 + 0)` = **`A`**.

So X with shift 3 becomes A. It went round!

Work these out on paper, using the three steps:

| Letter | Shift | Position | New position | New letter |
|---|---|---|---|---|
| C | 3 | 2 | 5 | F |
| Y | 3 | | | |
| Z | 1 | | | |
| A | −1 | | | |

For the last row: (0 − 1) % 26. In Python, `-1 % 26` is **25** (`%` always gives an answer from 0 to 25 here). So A shifted back one is Z. Going **backwards** round the circle works too.

For **small** letters, the same three steps, but with `ord("a")` (97) instead of `ord("A")`.

---

## Part 2: `shift_letter` (20 minutes)

Save as `Programming\Week-10\caesar.py`:

```python
# caesar.py: Caesar's secret code: encode, decode and crack
# Written by Zarak, Week 10

ALPHABET_SIZE = 26


def shift_letter(ch, shift):
    """Return ch moved shift places along the alphabet, going round
    from Z to A. Anything that isn't a letter comes back unchanged."""
    if ch.isupper():
        base = ord("A")
    elif ch.islower():
        base = ord("a")
    else:
        return ch
    position = ord(ch) - base                       # 0 to 25
    new_position = (position + shift) % ALPHABET_SIZE
    return chr(base + new_position)
```

- `base` is the number of the first letter: 65 for capitals, 97 for small letters. So capitals stay capitals, and small letters stay small.
- A space, a comma, a digit: not a letter, so `return ch` sends it back **unchanged**, straight away (an early return, Week 7).

Test in the Shell (F5 first):

| Call | Expected |
|---|---|
| `shift_letter("C", 3)` | `'F'` |
| `shift_letter("Z", 1)` | `'A'` |
| `shift_letter("y", 3)` | `'b'` |
| `shift_letter("a", -1)` | `'z'` |
| `shift_letter("!", 5)` | `'!'` |
| `shift_letter(" ", 5)` | `' '` |

Every one must be right before you go on. This is the tool everything else is built on.

---

## Part 3: `encode`, `decode` and `crack` (20 minutes)

Add under `shift_letter`:

```python
def encode(text, shift):
    """Return text with every letter shifted forward by shift."""
    result = ""
    for ch in text:
        result += shift_letter(ch, shift)
    return result


def decode(text, shift):
    """Return text with every letter shifted back by shift."""
    return encode(text, -shift)


def crack(text):
    """Print text decoded with every possible shift, 1 to 25."""
    for shift in range(1, ALPHABET_SIZE):
        print(f"{shift:2}: {decode(text, shift)}")
```

- `encode` builds a **new** string, one shifted character at a time (strings are immutable, so we can't change `text`).
- `decode` is one line! Shifting **back** by 3 is the same as encoding with −3. Don't write the same loop twice: reuse your tool.
- `crack` doesn't need to know the shift. It just tries them all.

Shell tests:

| Call | Expected |
|---|---|
| `encode("Hello, Baba!", 3)` | `'Khoor, Eded!'` |
| `decode("Khoor, Eded!", 3)` | `'Hello, Baba!'` |
| `encode("abc", 26)` | `'abc'` (26 goes all the way round) |
| `decode(encode("Zarak", 7), 7)` | `'Zarak'` |

The last test is the most important one: **decode undoes encode**. Whatever the message, whatever the shift, you must always get back exactly what you started with.

### Now: Imran's note

In the Shell:

```python
crack("Xie ejxiv gpeww")
```

Read down the 25 lines. Most are nonsense. One isn't. Which shift did Imran use? What does the note say?

> 💭 **Pause and think:** How did **you** know which of the 25 lines was the real message? The computer didn't know; it printed all 25 with the same calm. **You** recognised real words. That's something people are still better at than simple programs. How could you teach a program to recognise English? (One idea: real English has lots of `e`, `t` and `a`, and very few `z`, `q` and `x`. Extension challenge 3.)

---

## Part 4: The menu (25 minutes)

Add the main program at the bottom:

```python
# ----- Main program -----
print("CAESAR'S CODE MACHINE")
while True:
    print()
    print("e = encode   d = decode   c = crack   q = quit")
    choice = input("Choice: ").strip().lower()
    if choice == "q":
        print("Khuda hafiz!")
        break
    elif choice == "e" or choice == "d":
        text = input("Message: ")
        shift = input("Shift (1-25): ").strip()
        while not shift.isdigit() or int(shift) < 1 or int(shift) > 25:
            print("Please type a whole number from 1 to 25.")
            shift = input("Shift (1-25): ").strip()
        shift = int(shift)
        if choice == "e":
            print("Secret:", encode(text, shift))
        else:
            print("Message:", decode(text, shift))
    elif choice == "c":
        text = input("Secret message: ")
        crack(text)
    else:
        print("Please type e, d, c or q.")
```

### A clever line

```python
while not shift.isdigit() or int(shift) < 1 or int(shift) > 25:
```

If `shift` is `"x"`, then `int(shift)` would crash. Why doesn't it? Because Python reads an `or` from left to right, and **stops as soon as it finds a `True`**. `not "x".isdigit()` is already `True`, so the whole condition is `True`, and Python never even tries `int("x")`. The order of the checks matters: check it's a number **first**, then check its size.

### Test the whole machine

| Choice | Input | Expected |
|---|---|---|
| `c` | `Xie ejxiv gpeww` | 25 lines; one is a real sentence |
| `d` | `Xie ejxiv gpeww`, shift 4 | `Message: Tea after class` |
| `e` | `Zarak, meet me at Ustad Gul!`, shifts `30`, `x`, then `11` | two refusals, then `Secret: Klclv, xppe xp le Fdelo Rfw!` |
| `d` | that secret, shift 11 | the original message, exactly |
| `x` | | `Please type e, d, c or q.` |
| `q` | | `Khuda hafiz!` |

---

## Part 5: Back up (5 minutes)

Save. Copy `Week-10` to your USB. Add `shift_letter`, `encode` and `decode` to your `toolbox.py`.

---

## Extension challenges

1. **Show the circle.** Write `show_key(shift)` that prints the alphabet, and under it the shifted alphabet, so a person can encode by hand:
   ```
   ABCDEFGHIJKLMNOPQRSTUVWXYZ
   DEFGHIJKLMNOPQRSTUVWXYZABC
   ```
2. **Secret numbers too.** Make `shift_letter` also shift **digits** round 0 to 9 (with `% 10` and `ord("0")`), so phone numbers are hidden too. Check that decode still undoes encode.
3. **Automatic cracker.** Real English has more `e`s than any other letter. Write `guess_shift(text)`: count each letter (ignoring capitals), find the most common one, and **assume** it was an `e`. The shift is `(ord(most_common) - ord("e")) % 26`. Test it on a long message (a short one like Imran's may fool it: why?).
4. **Mirror code.** A different code: A ↔ Z, B ↔ Y, C ↔ X... (the alphabet backwards). Write `mirror(text)`. What happens if you mirror a message twice?

---

## Lab marking (out of 10)

| Marks | What earns it |
|---|---|
| 1 | Paper plan: the four rows of the "going round" table correct |
| 2 | `shift_letter`: capitals and small letters, goes round both ways, other characters unchanged; all 6 Shell tests pass |
| 2 | `encode` and `decode` (decode reuses encode); all 4 Shell tests pass, especially decode undoing encode |
| 1 | `crack` prints all 25 shifts, lined up |
| 1 | Imran's note read: the shift and the message written in your notebook |
| 2 | Menu: e, d, c, q and wrong choices all work; shift checked with `isdigit` and range, no crash on `x` |
| 1 | Comments, docstrings, constant, layout; backed up |

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Alphabet positions on squared paper; the four rows worked out by hand.
- [ ] `shift_letter` written; all 6 Shell tests pass.
- [ ] `encode`, `decode`, `crack` written; all 4 Shell tests pass.
- [ ] Imran's note cracked: shift ___, message ______________.
- [ ] Menu works for every test in the table.
- [ ] Backed up; tools added to `toolbox.py`.
- [ ] (Extra) At least one challenge.

## Skill tip

**Test that the opposite undoes it.** Whenever you write a pair of functions that do opposite jobs (encode/decode, pack/unpack, save/load, Celsius-to-Fahrenheit/Fahrenheit-to-Celsius), test them together: `decode(encode(x, s), s) == x`, for many different `x` and `s`. If it's ever `False`, one of them has a bug. This one test catches more bugs than ten separate ones.

## Study tip

**Teach it with paper.** Make a paper Caesar wheel: two circles of card, one smaller, each with the alphabet around the edge, pinned in the middle so the inner one turns. Turn it 3 places and encode a message for someone at home. Physically turning the wheel makes the `% 26` "going round" impossible to forget.

---

## Connections: how today links to everything else

- **Days 1 and 2:** `ord`, `chr`, building strings, `isupper`, `islower`, `isdigit`, `strip`, `lower`.
- **Week 3:** `% 12` and `% 24` for clocks. Today, `% 26` for the alphabet.
- **Week 6:** nested loops: `crack` loops over shifts, and each `decode` loops over letters.
- **Week 7:** small tested tools (`shift_letter`), reused by bigger ones (`encode`, `decode`, `crack`).
- **ICT Week 4:** ASCII. Today you did maths with it.
- **Later in your degree:** **Information Security** and **cryptography**. Today's code is the "Hello, world!" of that whole subject. Modern codes use the same idea (turn text into numbers, do maths) but with maths so hard that all the computers on Earth couldn't try every key.

## End of Programming, Chapter 48

`4: Tea after class`

Zarak stared at the line. Then he laughed out loud, and the whole lab turned to look.

*Tea after class.* That was all. Imran's great secret.

After class, they walked to Ustad Gul's stall at the gate. Imran ordered two teas and paid for both. "You cracked it. A promise is a promise."

"You never promised anything."

"I promised in my head." Imran blew on his tea. "So? Where's your reply?"

Zarak took out a folded piece of paper and gave it to him.

*Ytnp ecj, Txcly. Epl td zy xp.*

Imran looked at it for a long moment. Then he took his laptop out of his bag, opened the copy of `caesar.py` that Zarak had shared with him an hour earlier, pressed F5, and typed `c`.

Twenty-five lines scrolled past. He found the right one in two seconds, and burst out laughing.

`11: Nice try, Imran. Tea is on me.`

"Too late," said Imran, raising his cup. "I already paid."

Ustad Gul, who had been listening, shook his head at the two of them. "Two thousand years of secret codes," he said, "and you use them to argue about who pays for tea."

---

## A word for you

Today you built a machine that encodes, decodes and cracks one of the most famous codes in history, and you understood every line of it. You also learned something important about security: a code is only as strong as the number of keys an attacker has to try. Caesar's 25 keys were enough for Caesar. They're not enough for you. Remember that the next time you choose a password.
