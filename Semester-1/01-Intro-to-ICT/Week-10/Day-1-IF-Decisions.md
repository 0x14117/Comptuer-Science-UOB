# ICT Week 10, Day 1: IF: Teaching the Sheet to Decide

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** Excel or Calc, your `uncle-shop.xlsx` and `household-budget.xlsx` from Week 9, notebook

---

## Welcome to Week 10

Assalam o Alaikum, my friend. Last week your sheets learned to **calculate**. This week they learn two new things: to **decide** and to **draw**. Today is about deciding. You'll write a formula that looks at a number and chooses a word: "Star" or "OK", "Pass" or "Fail", "A" or "B". This is the most important idea in all of programming, and you'll meet it today, inside a spreadsheet.

## Yesterday, today, tomorrow

- **Last week:** formulas, functions (SUM, AVERAGE, MAX, MIN, COUNT), `$`, formatting.
- **Today:** comparisons, the **IF** function, grades with **nested IF**, and **COUNTIF**.
- **Tomorrow:** **sorting**, **filtering**, and **charts**.

## Our story: Uncle's two words (Chapter 46)

"I don't want to read numbers," Uncle said on Monday morning. "I want the sheet to **tell** me. If an item makes more than 2,000 profit, write 'Star'. If not, write 'OK'. Can it?"

Zarak thought about it. In his head it was simple: **look** at the number, **compare** it with 2,000, **choose** a word. He did it all the time without noticing. Choosing which road to take home. Deciding if the milk was still good. Checking if it was cold enough for a jacket.

"Chacha," he said slowly, "you're asking the machine to make a **decision**."

He searched online and found a function with the shortest name he had ever seen: **IF**.

> **Big question for you:** Every day you make hundreds of small decisions: *if* it rains, take an umbrella; *if* I'm hungry, eat. Most of them happen without thinking, by rules you learned long ago. Where did your rules come from: parents, school, mistakes? Are there any old rules in your head that you should check again, like Uncle checked his old account book?

---

## Today's goals

1. Use the **comparison operators** `> < >= <= = <>`.
2. Write an **IF** formula that chooses between two answers.
3. Use **text in quotes** inside formulas.
4. Write a **nested IF** to give grades A, B, C, F.
5. Count answers with **COUNTIF**.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, then 3 minutes typing these symbols carefully: `> < >= <= <> "" ( ) , ;`. Today's formulas are full of them.

---

## Part 1: Questions with yes or no answers

A **comparison** asks the computer a question. The answer is always **TRUE** or **FALSE** **[N1]**.

Open a new sheet. Type `75` in **A1**. Then type these in B1 to B6 and predict before pressing Enter:

| Operator | Meaning | Formula | Result |
|---|---|---|---|
| `>` | greater than | `=A1>50` | TRUE |
| `<` | less than | `=A1<50` | FALSE |
| `>=` | greater than **or equal to** | `=A1>=75` | TRUE |
| `<=` | less than or equal to | `=A1<=74` | FALSE |
| `=` | equal to | `=A1=75` | TRUE |
| `<>` | **not** equal to | `=A1<>75` | FALSE |

Note: `>=` is typed as two keys: `>` then `=`. Never a space between them. And `<>` means "not equal", because something that is "less than or greater than" 75 is "not 75".

> 💭 **Pause and think:** TRUE and FALSE. Yes and no. 1 and 0. Remember Week 4? Inside the computer, every decision is finally a **bit**. The whole digital world is built from millions of tiny yes/no questions.

---

## Part 2: The IF function

**IF** **[N2]** asks a question, then gives one answer if it's TRUE and another if it's FALSE:

```
=IF( question , answer if TRUE , answer if FALSE )
```

Read it like a sentence: "**IF** this is true, **then** write this, **otherwise** write that."

### Example 1: Uncle's stars

Open `uncle-shop.xlsx`. In **I4** type `Rating`. In **I5** type:

```
=IF(G5>=2000,"Star","OK")
```

Phone charger profit is 1,800, so I5 shows **OK**. AutoFill down to I12. You should get **3 Stars**: Earphones (2,250), Power bank (2,800) and Mobile repair (4,900).

Now change the charger quantity D5 from 12 to 14. Profit becomes 2,100, and I5 changes to **Star** by itself. Change it back.

### Text needs quotes

Words inside a formula **must** be inside double quotes `"  "`. Numbers don't need them.

| Right | Wrong | Why wrong |
|---|---|---|
| `=IF(G5>=2000,"Star","OK")` | `=IF(G5>=2000,Star,OK)` | Excel thinks Star is a function name → `#NAME?` |
| `=IF(G5>=2000,1,0)` | `=IF(G5>="2000",1,0)` | "2000" in quotes is text, not a number, so the test goes wrong |

**Calc and some Excel settings** use `;` instead of `,` between the parts: `=IF(G5>=2000;"Star";"OK")`. If a comma gives an error, try a semicolon.

### Example 2: Bibi's budget in words

Open `household-budget.xlsx`. In **F8** type `Status`. In **F9**:

```
=IF(D9>0,"Over","OK")
```

AutoFill to F17. Groceries, Electricity and Transport say **Over**. Bibi can't read English, but Zarak can read it to her, and now the sheet speaks in words **and** colours.

### Example 3: Answers can be calculations too

The TRUE and FALSE answers can be formulas. Uncle gives a 5% bonus to his helper on items with profit over 2,000, and nothing on the others:

```
=IF(G5>2000,G5*5%,0)
```

For the power bank: 2,800 × 5% = **140**. For the charger: **0**.

---

## Part 3: Nested IF: more than two answers

What if you need **four** answers, like grades A, B, C, F? Put an IF **inside** another IF. This is a **nested IF** **[N3]**.

Our grading rule (we'll use it all week):

| Marks | Grade |
|---|---|
| 80 or more | A |
| 65 to 79 | B |
| 50 to 64 | C |
| below 50 | F |

Use the 6 marks from Week 9 Day 2 in **B2:B7**: `72, 85, 64, 90, 58, 77`. In **C2**:

```
=IF(B2>=80,"A",IF(B2>=65,"B",IF(B2>=50,"C","F")))
```

Think of it as a **ladder**, checked from the top:

1. Is it 80 or more? → **A**. Stop.
2. If not: is it 65 or more? → **B**. Stop.
3. If not: is it 50 or more? → **C**. Stop.
4. If not: → **F**.

AutoFill to C7. Check: 72 **B**, 85 **A**, 64 **C**, 90 **A**, 58 **C**, 77 **B**.

**Why does the order matter?** If you checked `B2>=50` first, 90 would get a **C**, because 90 is also more than 50! Always start from the **highest** level.

**Count the brackets:** three IFs open three brackets, so the formula ends with `)))`. Excel colours matching brackets to help you.

---

## Part 4: COUNTIF: how many?

**COUNTIF** **[N4]** counts the cells in a range that match a condition:

```
=COUNTIF( range , condition )
```

| Question | Formula | Result |
|---|---|---|
| How many A grades? | `=COUNTIF(C2:C7,"A")` | 2 |
| How many marks are 70 or more? | `=COUNTIF(B2:B7,">=70")` | 4 |
| How many Stars in Uncle's shop? | `=COUNTIF(I5:I12,"Star")` | 3 |
| How many budget items Over? | `=COUNTIF(F9:F17,"Over")` | 3 |

Notice: in COUNTIF, the whole condition `">=70"` goes **inside quotes**. That's different from IF. Just remember it.

---

## Summary (read twice)

- Comparisons `> < >= <= = <>` give **TRUE** or **FALSE**.
- `=IF(question, if TRUE, if FALSE)`: the sheet chooses an answer.
- Words in formulas go in **"double quotes"**. Numbers don't.
- **Nested IF** gives more than two answers. Check from the **highest** level down.
- `=COUNTIF(range, condition)` counts matching cells.
- If `,` gives an error, try `;`.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including symbols.
- [ ] Tried all 6 comparisons on 75; predicted each one first.
- [ ] Star/OK rating in `uncle-shop.xlsx`: 3 Stars.
- [ ] Over/OK status in `household-budget.xlsx`.
- [ ] Bonus formula with an IF that calculates.
- [ ] Nested IF grades for the 6 marks, all correct.
- [ ] Four COUNTIF formulas.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Write the rule in words first.** Before typing a nested IF, write the rule in your notebook: "80+ A, 65+ B, 50+ C, else F". Then turn each line into one IF. Writing the logic first and the code second is exactly how programmers work.

## Study tip

**Test the edges.** A rule can break at its borders. Test a grade formula with exactly **80**, **79**, **65**, **64**, **50** and **49**. If those six are right, the rule is almost certainly right. Testers in software companies call these "edge cases" **[N5]**.

---

## Revision questions

1. What does `=10<>10` give? Why?
2. Write an IF that shows "Pass" if B2 is 50 or more, otherwise "Fail".
3. Why must "Pass" have quotes, but 50 doesn't?
4. A student has 65 marks. Using our ladder, which grade? Which line of the ladder gives it?
5. Write a COUNTIF to count how many "Fail" are in D2:D40.

## Homework

1. Open `family-shopping.xlsx`. Add a column: `=IF(Total>500,"Big","Small")` (use the real cell address). How many "Big" items? Use COUNTIF.
2. In your notebook, write **3 IF rules from your real life** in the form "IF ..., THEN ..., OTHERWISE ...".

---

## Connections: how today links to everything else

- **Week 1:** a computer follows instructions. Today the instruction includes a **choice**.
- **Week 4:** TRUE and FALSE are 1 and 0: bits.
- **Week 9:** conditional formatting was a hidden IF: "IF the value > 0, THEN red".
- **Tomorrow:** sorting, filtering and charts.
- **Programming Fundamentals:** `if marks >= 80: grade = "A"` is Python. Same idea, different clothes. `if`, `elif`, `else` will feel familiar.
- **Discrete Structures (Semester 2):** TRUE/FALSE logic becomes a whole subject.

## End of Chapter 46

By evening, Uncle's sheet had a new column. Three cells said **Star**.

Uncle looked at them for a while. Then he said, "Make the rule 1,500 instead of 2,000."

Zarak changed one number in the formula and AutoFilled. Now there were **8 Stars**.

"Everyone's a star now!" Uncle laughed. "That's no good either."

"Chacha," Zarak said, "the sheet decides by **your** rule. If the rule is too easy, everything passes. If it's too hard, nothing does. The machine can't choose the rule for you."

Uncle nodded. "So I still have to think." He sounded almost relieved.

---

## A word for you before you sleep

Today you taught a machine to make decisions. `IF` is in every program ever written: in phones, in banks, in rockets, in games. You'll use it for the rest of your life as a computer scientist, and you started with Uncle's chargers. Sleep well, my friend.

---

## Notes (hard words explained)

- **[N1] TRUE / FALSE:** the two possible answers to a yes/no question in a computer. Also called **Boolean** values, after George Boole, a mathematician.
- **[N2] IF:** a function that checks a condition and gives one answer if it is true and another if it is false.
- **[N3] Nested IF:** an IF placed inside another IF, so you can have more than two possible answers.
- **[N4] COUNTIF:** a function that counts how many cells in a range meet a condition.
- **[N5] Edge case:** a value at the exact border of a rule (like exactly 80 for an A), where mistakes often hide.
