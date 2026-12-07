---
marp: true
theme: chalk
paginate: true
footer: 'CS1101 Programming Fundamentals (Python) · Week 1, Day 1'
---

<!-- _class: lead -->
# What Is Programming?
Programming Week 1, Day 1 · University of Buner, BSCS Semester 1

---

## Today's goals

1. Explain what a **program**, an **algorithm** and a **programming language** are.
2. Write an **algorithm** for an everyday task, in exact steps.
3. Explain why we use **Python**, and what an **interpreter** does.
4. Install **Thonny** and find its parts.
5. Write and run your **first programs** with `print`.

---

## "A computer is very fast and very stupid."

- It can do a billion things in one second.
- It does exactly what you **say**, not what you **mean**.
- Sir Rahim's tea test: "Put the tea in the cup." → the **whole box** goes in the cup.

> You must give it **every** step, in the **right order**.

---

## What is a program?

A **program** is a list of **instructions** that tells a computer what to do, step by step.

It says:
- what **input** to take,
- what to **do** with it (process),
- what **output** to give.

**Programming** is writing those instructions.

---

## Algorithms: the recipe before the code

An **algorithm** is a clear, step-by-step list of instructions to solve a problem. It doesn't need a computer.

**Baba's evening algorithm**
1. Stand at the gate with the bag.
2. When a sheep comes in, take **one** stone out.
3. **Repeat** step 2 until no more sheep come in.
4. **If** the bag is empty, all sheep are home. If not, stones left = sheep missing.

---

## A good algorithm is...

| Property | Meaning | Bad example |
|---|---|---|
| **Clear** | each step has one meaning | "Add some sugar" |
| **In order** | right sequence | drink before boiling |
| **Complete** | no missing steps | forgot to pour the water |
| **Finite** | it **ends** | "Keep stirring" |

---

## Programming languages and Python

| Kind | Example | Who reads it easily? |
|---|---|---|
| Machine code | `10110000 01100001` | the CPU |
| High-level language | `print("Hello")` | **people** |

**Why Python?** Easy to read · powerful (Google, NASA, AI) · free · a great first language.

---

## The interpreter

Python's **interpreter** reads your code **one line at a time**, top to bottom, and runs each line.

If a line has a mistake, it **stops** and tells you where.

> Your code (Python) → **interpreter** → the computer does it

---

## Thonny

| Part | What it's for |
|---|---|
| **Editor** (top) | write and **save** your program |
| **Shell** (bottom, `>>>`) | see the **output**; test one line |
| **Run** ▶ (or **F5**) | run the program |
| **Stop** 🛑 | stop a running program |

---

## Your first program

```python
print("Assalam o Alaikum!")
print("My name is Zarak.")
print("I am from Buner.")
print("Today I wrote my first program.")
```

- `print` is a **function**; `( )` hold what to print; `" "` mark a **string** (text).
- Lines run **in order**, top to bottom: **sequence**.
- **Ctrl + S**, then **F5**.

---

## Errors are not failures

```python
print("Assalam o Alaikum!)
```
```
SyntaxError: unterminated string literal
```

Python stops and runs **no** line. Put the quote back, run again. Fixed!

---

## Summary and revision

- **Program** = exact instructions. **Algorithm** = the plan behind them.
- Python's **interpreter** runs code line by line. Lines run in **sequence**.
- `print("text")` shows text. Errors are messages, not failures.

**Revision:** 1. Program vs algorithm? 2. The 4 properties of a good algorithm? 3. Why not machine code? 4. What does the interpreter do? 5. Editor vs Shell?
