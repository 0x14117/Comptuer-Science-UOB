# ICT Week 10: Answers

> **Stop!** Only read this after you have tried every question yourself.

---

## Day 3: Lab 10 Part F

1. Highest: **Zainab, 94**. Lowest: **Hamza, 46**.
2. Class average **67.9**. Above it: Zainab 94, Ayesha 88, Fatima 81, Khadija 76, Bilal 70 = **5 students**. (Sana's 65 is below.)
3. Quiz 14.3 ÷ 20 = **71.5%**. Midterm 20.3 ÷ 30 = **67.7%**. Final 33.3 ÷ 50 = **66.6%**. The **final** was hardest, but only just; the midterm was almost the same.
4. Noman's total becomes **50**, grade **C**, result **Pass**, the red goes away, grade counts become A 3, B 3, C 3, F 1, Passed **9**, pass % **90%**, the average becomes **68.0**, and both charts update.
5. Correcting a mistake makes the record **true**: Noman really earned 26. Bending a rule would give him a mark he didn't earn, which is unfair to everyone who followed the rule. (Your own words are fine.)

## Day 3: Lab questions

1. Because the ladder stops at the **first** TRUE. Every mark of 80 or more is also 50 or more, so if 50 came first, every good student would get C.
2. `$G$4:$G$13` must stay the same for every grade (all students). `J4` must move to J5, J6, J7 so each row counts a different grade.
3. Grade counts are parts of one whole (the class: 10 students). Totals are not parts of anything; adding students' totals together means nothing.
4. No. Sorting changes the **order** of rows, not the values, and the average uses the same values.
5. Typing the marks: maybe 20–30 minutes. Everything else is instant. She can spend the time on rest, family, or helping weak students like Noman.

---

## Day 4: Project 1 formulas

| Cell | Formula |
|---|---|
| F5 | `=C5*D5` |
| G5 | `=C5*E5` |
| H5 | `=F5/$F$13` |
| I5 | `=IF(E5<20,"Order more",IF(D5<E5,"Too much","OK"))` |
| D13 to G13 | `=SUM(D5:D12)` and so on → 483, 307, 260,100, 188,650 |
| H13 | `=SUM(H5:H12)` → 100% |
| L5 | `=COUNTIF($I$5:$I$12,K5)` → AutoFill to L7 |
| L8 | `=SUM(L5:L7)` → 8 |

| Cloth | Sales | Stock value | % of sales | Status |
|---|---|---|---|---|
| Lawn | 18,000 | 54,000 | 6.9% | Too much |
| Cotton | 29,750 | 10,500 | 11.4% | OK |
| Khaddar | 55,000 | 7,500 | 21.1% | Order more |
| Wash and wear | 38,000 | 10,000 | 14.6% | OK |
| Karandi | 42,000 | 8,400 | 16.1% | Order more |
| Silk | 9,600 | 60,000 | 3.7% | Too much |
| Linen | 22,750 | 29,250 | 8.7% | Too much |
| Wool shawl cloth | 45,000 | 9,000 | 17.3% | Order more |

(The rounded percentages add up to 99.8%, but H13 shows **100%** because Excel adds the real, unrounded values.)

Sorted by sales: Khaddar, Wool shawl cloth, Karandi, Wash and wear, Cotton, Linen, Lawn, Silk.

Filter "Too much": **Lawn, Silk, Linen**. Stock value 54,000 + 60,000 + 29,250 = **Rs 143,250** sleeping on the shelves.

## Day 4: Project 3

**A.** 1 line. 2 column. 3 pie. 4 line. 5 column or pie (both fine: column compares the grades, pie shows each grade's share of the class).

**B.**

| Cell | Mistake | Correct |
|---|---|---|
| I5 | `Order more` has no quotes → `#NAME?` | `=IF(E5<20,"Order more",IF(D5<E5,"Too much","OK"))` |
| I6 | rules in the wrong order. A cloth with 5 sold and 10 in stock gets "Too much", but stock is under 20, so it should be "Order more" | check `E6<20` first, as in I5 |
| L6 | no `$`, so the range slid down to I6:I13 and misses row 5 | L5 should be `=COUNTIF($I$5:$I$12,K5)`, then AutoFill |
| F13 | divides by 8, so it's an **average**, not a total | `=SUM(F5:F12)` |

## Day 4: Exercises

1. **Not equal to.**
2. `=IF(question, answer if TRUE, answer if FALSE)`.
3. **Line.**
4. It **hides** them. Nothing is deleted.
5. The key that shows which colour or symbol means which data series.
6. The nested IF stops at the first TRUE answer. In I6, "Too much" is checked first, so a cloth with very little stock (under 20) but even fewer sales gets "Too much" when it really needs "Order more". The most important rule must come first.
7. **Sales** is money that came **in** this month. **Stock value** is money already spent on cloth that hasn't been sold yet. A shop with lots of unsold stock has spent its money on the shelves, so there is little cash left to buy what customers want.
8. Each row belongs together (name, price, sales). Sorting one column moves only those numbers, so they end up next to the wrong names, and the whole table lies.
9. Words in quotes are **text**. Without quotes, Excel thinks the word is a function or a name and shows `#NAME?`. Numbers are understood directly.
10. The months are a **time** order, and the question is "how does it change?". A line shows going up and down, and the crossing point. A pie would show the months as "parts of a whole", which means nothing.
11. `=E5/D5`, 1 decimal: Lawn 3.0, Cotton 0.4, Khaddar 0.1, Wash and wear 0.3, Karandi 0.2, **Silk 6.3**, Linen 1.3, Wool 0.2. Silk would last more than **6 months**.
12. Order: `=IF(I5="Order more",100,0)`. Cost: order × price. Khaddar 50,000 + Karandi 70,000 + Wool shawl cloth 90,000 = **Rs 210,000**. (If you sorted, the rows are in a different order, but the total is the same.)
13. `=COUNTIF(C5:C12,">500")` → **4** (Karandi 700, Silk 1,200, Linen 650, Wool 900). Khaddar at exactly 500 is **not** over 500.
14. Example: don't stop completely. Keep a **small** amount of silk (maybe 10 metres) for respect and rich customers, sell the extra on a sale, and use the money for winter cloth. The sheet shows the cost of the choice; the shopkeeper decides what is worth it.
15. Ghani Lala (or Zarak) chose 20. At 50, almost everything would say "Order more" and he would over-buy. At 5, he would run out before ordering. The machine only follows the rule; a person who knows the shop must choose it.

---

## Day 5: Quiz answers and marking

### Section A (1 mark each)

1. **(a)** Pass (50 is equal to 50, and `>=` includes equal)
2. **(c)** `<>`
3. **(b)** line
4. **(c)** hides them
5. **(b)** how many cells in B2:B9 contain A
6. **(c)** the whole table without the total row

### Section B (2 marks each)

7. `=IF(C2>=90,"Excellent",IF(C2>=60,"Good","Try again"))`. (1 mark for the correct ladder order, 1 mark for correct quotes and brackets. `;` instead of `,` is fine.)
8. 92 gets **C** (1 mark), because the first test `B2>=50` is already TRUE and the ladder stops there. Fix: check from the top: `=IF(B2>=80,"A",IF(B2>=65,"B",IF(B2>=50,"C","F")))` (1 mark).
9. (½ mark each) (a) **line** (b) **column** (c) **pie** (d) **line** (a column chart is also acceptable for (d)).
10. (a) Sorting changes the **order** of all rows; filtering **hides** rows that don't match (1 mark). (b) The key that tells what each colour or line in a chart means (1 mark).

### Section C (8 marks)

Totals: Asad **135**, Bilal **45**, Daud **165**, Fahad **60**, Jamal **105**, Kashif **98**.

- E2: `=SUM(B2:D2)`, AutoFilled.
- F2: `=IF(E2>=100,"Good","Work harder")`, AutoFilled. Good: Asad, Daud, Jamal. Work harder: Bilal, Fahad, Kashif (98, so close!).
- B9: `=COUNTIF(F2:F7,"Good")` → **3**.
- Sorted: Daud 165, Asad 135, Jamal 105, Kashif 98, Fahad 60, Bilal 45.
- Column chart: A1:A7 and E1:E7 (with Ctrl), with a title like `Total Runs in 3 Matches`.

Marks as shown in question 11. Over 15 minutes? Take away 1 mark.

**Score out of 22. Write it in PROGRESS.md as X / 20 (if you got more than 20, write 20).**
