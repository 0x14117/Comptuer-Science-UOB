---
marp: true
theme: chalk
paginate: true
footer: 'CS1101 Programming Fundamentals · Week 1, Day 3 · Lab 1'
---

<!-- _class: lead -->
# Baba's First Counting Program
Programming Week 1, Day 3 · Lab 1 (guided build)

---

## Paper and stones

> "Show me," Baba said. "Not tell me. **Show me.**"

Zarak will write a program about Baba's own flock, and copy the output onto paper.

> "It won't **learn** anything. I'll have to tell it everything, **exactly**. That's the hard part."

---

## Today's goals

1. **Plan** a program on paper before typing it.
2. Build it **in parts**, saving and running after each part.
3. Use `print` with text, numbers, commas, calculations and empty lines.
4. Use comments to divide a program into **sections**.
5. Find and fix your own errors.
6. **Back up** your work.

---

## Part 1: Plan first (by hand)

| Question | By hand |
|---|---|
| Total animals (28 + 12 + 5) | 45 |
| Missing (45 − 44) | 1 |
| Milk per day (12 × 1.5) | 18 |
| Milk per week (× 7) | 126 |
| Animals in each of 3 fields (45 ÷ 3) | 15 |

A **logic error** gives no red text. Only your own checking can catch it.

---

## Part 2: The title

```python
# flock-report.py
# Baba's first flock report. Written by Zarak, Week 1.
# ----- Title -----
print("=" * 30)
print("     BABA'S FLOCK REPORT")
print("=" * 30)
print()
```

**Ctrl + S**, **F5**. Test passed? Only then move on.

---

## Parts 3 and 4: Animals and the count

```python
# ----- The animals -----
print("Sheep:", 28)
print("Goats:", 12)
print("Lambs:", 5)
print("Total animals:", 28 + 12 + 5)
print()
# ----- Morning and evening -----
print("Went out in the morning:", 45)
print("Came home in the evening:", 44)
print("Missing:", 45 - 44)
```

**out − home = missing**: Baba's whole algorithm in one line.

---

## Parts 5 and 6: Milk and sharing

```python
print("Milk per day (litres):", 12 * 1.5)      # 18.0
print("Milk per week (litres):", 12 * 1.5 * 7) # 126.0
print("Animals in each of 3 fields:", 45 / 3)  # 15.0
```

- A decimal in (`1.5`) → a decimal out (`18.0`).
- `/` **always** gives a decimal, even when it divides exactly.
- Week 3: `//` divides and keeps a whole number.

---

## Part 7: The bag of stones (ASCII art)

```python
print("   ______")
print("  /      \\")
print(" | o o o  |")
print(" | o o o  |")
print("  \\______/")
```

To print **one** backslash `\`, type **two**: `\\`.
Try a single `\"` at the end: the string never ends. What error do you get?

---

## Part 8: Check and back up

- Run the whole program. Does every answer match your hand answers?
- Copy `flock-report.py` to a **USB stick**. Never keep only one copy.
- Copy the output onto paper, for Baba to hold.

---

<!-- _class: lead -->
## Plan, build in parts, test every part

**Tomorrow:** 25 practice exercises on your own.
