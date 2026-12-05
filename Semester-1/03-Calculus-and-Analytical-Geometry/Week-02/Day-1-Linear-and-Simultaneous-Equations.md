# Calculus Week 2, Day 1: Linear and Simultaneous Equations

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Calculus notebook, a pencil, an eraser, Thonny (for checking)

---

## Yesterday, today, tomorrow

- **Last week:** numbers, fractions, powers, roots, expanding and factorising. You learned to **work with** x.
- **Today:** **equations**: how to **find** x. Linear equations, changing the subject of a formula, word problems, and **simultaneous equations** (two unknowns at once).
- **Tomorrow:** **quadratic** equations (with x²), **inequalities**, and **absolute value**.

## Our story: The balance (Calculus, Chapter 6)

On Monday, Madam Shazia came into class carrying something heavy, wrapped in a cloth. She put it on the desk and unwrapped it. It was an old brass balance, a **taraazu**, the kind every shop in the bazaar used before electronic scales: a bar, a pan hanging from each end, and a needle in the middle.

"I borrowed it from the spice shop by the bus stand," she said. "I promised to bring it back before Asr."

She put a closed paper bag in the left pan, and three small weights next to it. In the right pan she put eight weights. The needle pointed straight up. The pans hung level.

"The bag has some weights inside it. I won't tell you how many. But the balance is level, so I know that the bag plus three weights is the same as eight weights." She wrote on the board:

**x + 3 = 8**

"That's an **equation**. Now: how many weights in the bag?"

"Five," said half the class.

"How do you know?"

Nobody answered. It was just obvious.

Madam Shazia took three weights out of the left pan. The left side rose. The needle swung. "Now it's not level. What must I do?"

"Take three out of the other side too," said Sana.

Madam Shazia did. The pans settled. Level again. On the left: just the bag. On the right: five weights.

"**Whatever you do to one side, do to the other.** That's the only rule. Today, every equation you meet, however frightening it looks, is just this balance, with some weights in a bag."

Zarak looked at his mistake diary, open at the back of his notebook. *Week 1. Signs.* Then he wrote under it, small: *Week 2. Keep it level.*

> **Big question for you:** The balance only stays level if you treat both sides **exactly** the same. Can you think of a time when someone treated two sides differently: two children, two teams, two families? What happened? Why do you think "the same rule for both sides" matters so much, in maths and in life?

---

## Today's goals

1. Explain what an **equation** is, and what "solving" it means.
2. Solve **linear equations**, including ones with brackets and fractions, and **check** the answer.
3. **Change the subject** of a formula.
4. Turn a **word problem** into an equation, and solve it.
5. Solve **simultaneous equations** by **substitution** and by **elimination**.

---

## Part 1: What is an equation?

An **expression** (Week 1) is like 3x + 5. It has no `=` sign. An **equation** **[N1]** has an `=` sign: it says that two things are **equal**, like the two pans of a level balance.

```
3x + 5 = 20
\____/   \/
 left   right
 side    side
```

**Solving** an equation means finding the number x that makes it true. For 3x + 5 = 20, the answer is x = 5, because 3 × 5 + 5 = 20. This number is called the **solution** **[N2]** (or the **root**).

A **linear equation** **[N3]** is one where x appears only as x (no x², no √x, no 1/x). Its graph is a straight **line**, which is where the name comes from (Week 3).

### The golden rule

**Whatever you do to one side, do to the other.** You may:

- **add** the same number to both sides,
- **subtract** the same number from both sides,
- **multiply** both sides by the same number (not zero),
- **divide** both sides by the same number (not zero).

The aim: get **x alone** on one side. We do this by **undoing** what has been done to x, in **reverse order**, like taking off your shoes and socks: socks went on first, so they come off last.

---

### Worked example 1

Solve x + 7 = 12.

```
x + 7 = 12
x + 7 − 7 = 12 − 7        (subtract 7 from both sides, to undo the + 7)
x = 5
```

**Check:** put x = 5 back in: 5 + 7 = 12. ✓

### Worked example 2

Solve 3x − 5 = 16.

What has been done to x? First it was **multiplied by 3**, then **5 was subtracted**. To undo, go backwards: first add 5, then divide by 3.

```
3x − 5 = 16
3x − 5 + 5 = 16 + 5       (add 5 to both sides)
3x = 21
3x ÷ 3 = 21 ÷ 3           (divide both sides by 3)
x = 7
```

**Check:** 3 × 7 − 5 = 21 − 5 = 16. ✓

From now on, we'll write a little less: we'll skip the "+ 5 + 5" line, and write the reason in brackets instead. But **every** step still gets its own line.

### Worked example 3: x on both sides

Solve 5x + 3 = 2x + 18.

```
5x + 3 = 2x + 18
3x + 3 = 18               (subtract 2x from both sides: gather the x's on the left)
3x = 15                   (subtract 3 from both sides)
x = 5                     (divide both sides by 3)
```

**Check:** left side 5 × 5 + 3 = 28. Right side 2 × 5 + 18 = 28. Both 28. ✓

**Tip:** gather the x's on the side where there are **more** of them (here, the left, with 5x). That way you don't get a negative number of x's.

### Worked example 4: brackets

Solve 4(x − 2) = 2(x + 5).

```
4(x − 2) = 2(x + 5)
4x − 8 = 2x + 10          (expand both brackets: Week 1)
2x − 8 = 10               (subtract 2x from both sides)
2x = 18                   (add 8 to both sides)
x = 9                     (divide both sides by 2)
```

**Check:** left 4(9 − 2) = 4 × 7 = 28. Right 2(9 + 5) = 2 × 14 = 28. ✓

### Worked example 5: fractions

Solve (a) x/3 + 2 = 7 (b) (x + 1)/2 = (x − 2)/3

```
(a) x/3 + 2 = 7
    x/3 = 5               (subtract 2 from both sides)
    x = 15                (multiply both sides by 3)

    Check: 15/3 + 2 = 5 + 2 = 7  ✓

(b) (x + 1)/2 = (x − 2)/3
    Multiply BOTH sides by 6 (the smallest number that 2 and 3 both go into),
    to get rid of the fractions:

    6 × (x + 1)/2 = 6 × (x − 2)/3
    3(x + 1) = 2(x − 2)          (6 ÷ 2 = 3;  6 ÷ 3 = 2)
    3x + 3 = 2x − 4              (expand)
    x + 3 = −4                   (subtract 2x)
    x = −7                       (subtract 3)

    Check: left (−7 + 1)/2 = −6/2 = −3.  Right (−7 − 2)/3 = −9/3 = −3.  ✓
```

**Tip:** when an equation has fractions, **clear them first** by multiplying every term on both sides by the bottom numbers. Fractions are where most mistakes hide.

> 💭 **Pause and think:** In example 5(b) the answer was negative: x = −7. Is a negative answer "wrong"? Sometimes it is (you can't have −7 sheep) and sometimes it isn't (the temperature can be −7 °C). Who decides: the maths, or the story?

---

## Part 2: Changing the subject of a formula

A **formula** **[N4]** is an equation that connects several quantities, like the perimeter of a rectangle:

```
P = 2(l + w)        P = perimeter,  l = length,  w = width
```

P is the **subject**: it's alone on the left. But what if you know P and l, and you want w? Then you **change the subject** to w, using exactly the same golden rule, as if the letters were numbers.

### Worked example 6

Make w the subject of P = 2(l + w). Then find w when P = 30 and l = 9.

```
P = 2(l + w)
P/2 = l + w              (divide both sides by 2)
P/2 − l = w              (subtract l from both sides)

So   w = P/2 − l

When P = 30 and l = 9:   w = 30/2 − 9 = 15 − 9 = 6
```

**Check:** a rectangle 9 by 6 has perimeter 2(9 + 6) = 2 × 15 = 30. ✓

### Worked example 7

The formula to change a temperature from Celsius (C) to Fahrenheit (F) is F = 9C/5 + 32. Make C the subject. Then change 212 °F (the boiling point of water) to Celsius.

```
F = 9C/5 + 32
F − 32 = 9C/5            (subtract 32 from both sides)
5(F − 32) = 9C           (multiply both sides by 5)
5(F − 32)/9 = C          (divide both sides by 9)

So   C = 5(F − 32)/9

When F = 212:   C = 5(212 − 32)/9 = 5 × 180/9 = 900/9 = 100 °C
```

**Check the other way:** F = 9 × 100/5 + 32 = 180 + 32 = 212. ✓

---

## Part 3: Word problems

Most equations in real life don't arrive as equations. They arrive as **stories**. To solve one:

1. **Name the unknown.** Write: "Let x = ..." in words. (This is the step most people skip, and it's the most important.)
2. **Write the equation** by turning the story into maths, one sentence at a time.
3. **Solve** it.
4. **Answer the question** in words, with units.
5. **Check** your answer against the **story** (not just the equation).

### Worked example 8

In Uncle's shop, Faheem sold some Cables at Rs 250 each and 3 Mice at Rs 600 each. He took Rs 2800 altogether. How many Cables did he sell?

```
Let c = the number of Cables sold.

Money from Cables:  250c
Money from Mice:    3 × 600 = 1800
Total:              250c + 1800 = 2800

250c = 1000              (subtract 1800 from both sides)
c = 4                    (divide both sides by 250)
```

**Answer:** Faheem sold **4 Cables**.
**Check with the story:** 4 Cables at 250 = 1000. 3 Mice at 600 = 1800. 1000 + 1800 = Rs 2800. ✓

### Worked example 9

Baba gives walnuts to Laila and Shahzeb. Laila gets three times as many as Shahzeb. Together they get 48. How many does each get?

```
Let s = the number of walnuts Shahzeb gets.
Then Laila gets 3s.

s + 3s = 48              (together they get 48)
4s = 48                  (collect like terms)
s = 12                   (divide by 4)

Laila: 3s = 3 × 12 = 36
```

**Answer:** Shahzeb gets **12** walnuts and Laila gets **36**.
**Check:** 36 is three times 12 ✓, and 12 + 36 = 48 ✓.

**Tip:** choose the letter for the **smaller** or **simpler** thing (here Shahzeb), so the other one is "3 times" it, not "a third of" it. It avoids fractions.

---

## Part 4: Simultaneous equations

Sometimes there are **two** unknowns. One equation isn't enough: x + y = 10 is true for x = 1 and y = 9, for x = 6 and y = 4, and for lots of other pairs. But if you have **two** equations that must both be true **at the same time**, there's usually only one pair that works. These are **simultaneous equations** **[N5]** ("simultaneous" means "at the same time").

There are two methods. Learn both: sometimes one is easier, sometimes the other.

### Method 1: Substitution

Make one letter the subject of one equation, and **substitute** **[N6]** (put it in place of the letter) into the other.

### Worked example 10

Solve x + y = 10 and x − y = 4.

```
Equation (1):  x + y = 10
Equation (2):  x − y = 4

From (1):  x = 10 − y                 (make x the subject)

Put this into (2):
    (10 − y) − y = 4
    10 − 2y = 4
    −2y = −6                          (subtract 10 from both sides)
    y = 3                             (divide both sides by −2: negative ÷ negative = positive)

Now find x:  x = 10 − y = 10 − 3 = 7
```

**Answer:** x = 7, y = 3.
**Check in BOTH equations:** (1) 7 + 3 = 10 ✓ (2) 7 − 3 = 4 ✓

### Method 2: Elimination

Add or subtract the two equations so that one letter **disappears** (is **eliminated** **[N7]**). Sometimes you must first multiply an equation, so that the numbers in front of one letter match.

### Worked example 11

Solve 2x + 3y = 13 and 4x − y = 5.

```
Equation (1):  2x + 3y = 13
Equation (2):  4x − y = 5

The y's: +3y in (1), −y in (2). If (2) had −3y, adding would remove y.
So multiply every term of (2) by 3:

Equation (3):  12x − 3y = 15          (3 × equation (2))

Add (1) and (3):
    2x + 3y = 13
  + 12x − 3y = 15
  ----------------
    14x      = 28                     (3y + (−3y) = 0: y is eliminated!)
    x = 2

Put x = 2 into (2):
    4 × 2 − y = 5
    8 − y = 5
    −y = −3
    y = 3
```

**Answer:** x = 2, y = 3.
**Check:** (1) 2 × 2 + 3 × 3 = 4 + 9 = 13 ✓ (2) 4 × 2 − 3 = 8 − 3 = 5 ✓

**When to add and when to subtract?** If the signs are **different** (+3y and −3y), **add**. If they're the **same** (+3y and +3y), **subtract**. Remember: **S**ame **S**ign, **S**ubtract.

### Worked example 12: Ustad Gul's tea stall

At Ustad Gul's stall, Imran buys 2 teas and 3 samosas, and pays Rs 270. Zarak buys 1 tea and 2 samosas, and pays Rs 160. What is the price of one tea, and of one samosa?

```
Let t = the price of a tea (Rs), and s = the price of a samosa (Rs).

Imran:  2t + 3s = 270       (1)
Zarak:  t + 2s = 160        (2)

Multiply (2) by 2, so both have 2t:
        2t + 4s = 320       (3)

Same signs (+2t and +2t), so subtract (1) from (3):
        2t + 4s = 320
      − 2t + 3s = 270
      ----------------
             s =  50

Put s = 50 into (2):
        t + 2 × 50 = 160
        t + 100 = 160
        t = 60
```

**Answer:** a tea is **Rs 60** and a samosa is **Rs 50**.
**Check:** Imran: 2 × 60 + 3 × 50 = 120 + 150 = 270 ✓. Zarak: 60 + 2 × 50 = 60 + 100 = 160 ✓. (And anyone in the village could have told you: a tea at Ustad Gul's is Rs 60. Now the maths agrees with the village.)

> 💭 **Pause and think:** With **one** equation and **two** unknowns, there are lots of answers. With **two** equations, usually just one. What would happen with **two** equations that say the **same** thing, like x + y = 10 and 2x + 2y = 20? Try to solve them. What goes wrong? What does that tell you?

> **In Python:** you can check example 12 in Thonny's Shell by typing `2 * 60 + 3 * 50` and `60 + 2 * 50`. Python can't solve the equations for you (yet), but it can check them, instantly.

---

## Summary (read twice)

- An **equation** says two things are equal: a level balance. **Solving** it means finding x.
- **Golden rule:** whatever you do to one side, do to the other. Undo what was done to x, in **reverse order**.
- Brackets: **expand** first. Fractions: **multiply everything** by the bottom numbers first.
- **Changing the subject** of a formula uses the same rules, with letters.
- **Word problems:** let x = (in words); write the equation; solve; answer in words with units; check with the story.
- **Simultaneous equations:** substitution (make one letter the subject, put it into the other) or elimination (make the numbers match, then add or subtract). Check in **both** equations.
- **Always check** by putting your answer back in.

---

## Checklist: tick when done

- [ ] Drew the balance in my notebook, with x + 3 = 8 on it.
- [ ] Did worked examples 1 to 12 myself, on paper, before looking at the working.
- [ ] Checked every answer by putting it back into the equation.
- [ ] Wrote "Let x = ..." in words for both word problems.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Line up the equals signs.** Write each new line of an equation directly underneath the one before, with the `=` signs in a straight column, like the needle of a balance. It makes your working tidy, and it makes it easy to see what you did to each side. Teachers and examiners love it, and so will you, when you come back to check.

## Study tip

**Always check, always.** Solving an equation and then not checking is like counting the flock and not counting again. It takes 20 seconds to put your answer back in. If it works, you **know** you're right, and you can stop worrying. If it doesn't, you've just found a mistake before your teacher did.

---

## Revision questions

1. Solve, and check: (a) x − 9 = 4 (b) 6x = 42 (c) 2x + 7 = 19 (d) x/4 − 3 = 2
2. Solve, and check: (a) 7x − 4 = 3x + 12 (b) 3(x + 2) = 21 (c) 5(x − 1) = 2(x + 7)
3. Solve: (a) (x − 3)/5 = 2 (b) x/2 + x/3 = 10
4. Make r the subject of C = 2πr. (C is the distance around a circle of radius r.)
5. Make h the subject of A = bh/2. Find h when A = 24 and b = 8.
6. Kaka Nai charges Rs 200 for a haircut. On Friday he earned Rs 3000 from haircuts and Rs 600 from shaves. How many haircuts did he do? (Write "Let x = ..." first.)
7. Solve the simultaneous equations: (a) x + y = 12, x − y = 2 (b) 3x + 2y = 16, x + 2y = 8

## Homework

1. **Make your own balance.** Make up three equations of your own, like 4x − 3 = 2x + 9, by first choosing the answer (say x = 6) and then building the equation around it so that it's true. Swap with a classmate (or a cousin), solve each other's, and check.
2. **The bazaar problem.** Ask at home: what does 1 kg of something cost, and 1 kg of something else (sugar and flour, say)? Make up a simultaneous-equations problem from them, like example 12. Solve it to check it works.

---

## Connections: how today links to everything else

- **Week 1:** expanding brackets and working with fractions: you used both in every example today.
- **Programming Week 2:** variables. In Python, `x = 5` is **not** an equation: it's an instruction, "put 5 into the box called x". In maths, x = 5 is a fact. Same symbol, different meaning!
- **Week 3:** every linear equation in two letters, like x + y = 10, is a **straight line** on a graph. Two simultaneous equations are **two lines**, and the solution is the point where they **cross**.
- **Weeks 9 to 11:** to find the top of a hill or the bottom of a valley on a graph, you'll solve an equation. Today's skill is used in almost every calculus problem.

## End of Calculus, Chapter 6

At Asr, Zarak and Sana walked the balance back to the spice shop by the bus stand, because Madam Shazia had a meeting. It was heavier than it looked. They took turns.

The spice-seller was an old man with henna-red hair. He checked the balance over carefully, set it on his counter, put a weight in each pan, and watched the needle.

"Level," he said, satisfied. "Fifty years, this balance. Never cheated anyone." He tapped the pan. "You know why people trusted my father's shop? Because he never put his thumb on the pan. Not once. Not even for his own brother."

"Whatever you do to one side, do to the other," said Sana.

The old man looked at her with surprise, and then laughed. "Exactly that. Who taught you?"

"Our maths teacher."

"Then she's a good teacher," he said, and gave them each a pinch of cardamom from a jar, for carrying it so carefully.

On the way home, Zarak thought about Baba's stones, and the old man's balance, and the needle standing straight up in the middle. *Everyone has a way of keeping things level*, he thought. *Maths just writes it down.*

---

## A word for you before you sleep

Today, x stopped being just a letter, and became a **question**: what number is hiding in the bag? And you found that every equation, however long, is answered by the same simple rule: keep it level, undo one step at a time, and check. That's a rule worth keeping well beyond maths. When something looks complicated, find the one rule underneath it, and go one step at a time.

---

## Notes (hard words explained)

- **[N1] Equation:** a maths sentence with an `=` sign, saying that two things are equal. 3x + 5 = 20.
- **[N2] Solution:** the value of x that makes an equation true. Also called the **root**.
- **[N3] Linear equation:** an equation where x appears only as x (not x², √x, ...). Its graph is a straight line.
- **[N4] Formula:** an equation that connects several quantities, like P = 2(l + w). The **subject** is the letter alone on one side.
- **[N5] Simultaneous equations:** two (or more) equations that must all be true at the same time.
- **[N6] Substitute:** to put a number or an expression in place of a letter.
- **[N7] Eliminate:** to get rid of. In simultaneous equations, to make one letter disappear by adding or subtracting the equations.
- **Taraazu:** the Urdu word for a balance with two pans, used in shops.
