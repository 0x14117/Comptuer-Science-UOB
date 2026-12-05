# Calculus Week 1, Day 3: Problem Class: Baba's Grazing Shares

**Type:** Problem class (worked problems, done with you) + maths lab
**Time:** about 1 hour
**You need:** your Calculus notebook, a pencil, a ruler, squared (graph) paper if you have it, Thonny (for checking)

---

## Yesterday, today, tomorrow

- **Yesterday:** powers, roots, scientific notation, expanding and factorising.
- **Today:** no new ideas. We **use** Days 1 and 2 on real problems from Zarak's village, one careful line at a time. Then a small **maths lab**: a picture on graph paper that shows why expanding works.
- **Tomorrow:** 20 practice problems, on your own.

## How a problem class works

In a lecture, you watch new ideas. In a problem class, you **do** the work, with help. For each problem:

1. **Read it twice.** The first time to understand the story, the second time to find the numbers.
2. **Try it yourself first**, on paper, for at least 5 minutes. Cover the working with a sheet of paper.
3. Then uncover the working **one line at a time**, and compare it with yours.
4. If yours is different, find the **first line** where it went different. That line is what you need to learn.

---

## Our story: The seventeen sheep (Calculus, Chapter 3)

On Wednesday evening, Zarak was doing his maths homework on the charpai in the courtyard, writing out the rumour table: one, two, four, eight. Baba sat down next to him with his tea, and looked at the page for a long time.

"Halves and thirds," Baba said, when Zarak told him what fractions were. "I'll tell you a story about halves and thirds. My grandfather told it to me."

"An old shepherd died, and left seventeen sheep to his three sons. In his will he wrote: *The eldest gets half. The middle son gets a third. The youngest gets a ninth.*" Baba sipped his tea. "The sons sat down to divide them. Half of seventeen is eight and a half. You can't give someone half a sheep. Not a living one. They argued all night."

"What happened?" said Zarak.

"In the morning, an old woman came past with her one sheep. She listened, and said: *Take my sheep. Now you have eighteen.* Half of eighteen is nine: the eldest took nine. A third of eighteen is six: the middle son took six. A ninth of eighteen is two: the youngest took two." Baba counted on his fingers. "Nine, six and two. Seventeen. One sheep left over: her own. She took it back, and went home."

Zarak stared at him. "But that's impossible. She gave one away and got one back, and everybody got **more** than their share."

Baba laughed, and stood up. "My grandfather said only a wise person can explain it. Ask your teacher."

Zarak didn't ask Madam Shazia. He decided to work it out himself.

> **Big question for you:** Baba's story is a puzzle, but it's also a story about sharing. The father's will looked fair, but it couldn't be carried out without help from a stranger. Have you ever seen a rule that looked fair on paper, but didn't work in real life? What made it go wrong?

---

## Worked problem 1: The seventeen sheep (fractions)

**Problem:** In Baba's story, why does the old woman get her sheep back?

**Step 1: what fraction of the flock did the father give away?** Add the three shares. (Day 1: to add fractions, make the bottoms the same. 18 is the smallest number that 2, 3 and 9 all go into.)

```
  1/2 + 1/3 + 1/9
= 9/18 + 6/18 + 2/18          (1/2 = 9/18;  1/3 = 6/18;  1/9 = 2/18)
= 17/18
```

**Step 2: what does that mean?** The three shares add up to **17/18**, not **1**. The father only gave away seventeen-eighteenths of his flock. There's 1/18 left over that belongs to nobody.

**Step 3: why 18 works.** With 18 sheep, the shares are 18 × 1/2 = 9, 18 × 1/3 = 6, 18 × 1/9 = 2. These add to 17. The leftover 1/18 of 18 sheep is exactly 1 sheep: the old woman's.

**Answer:** The father's three fractions add to 17/18, not to a whole. So the will always leaves 1/18 of the flock undivided. With 18 sheep, 1/18 is exactly one sheep, so the woman's sheep is never needed, and she takes it home. Each son gets a little **more** than the will said (9 instead of 8.5, for example), because the leftover 1/18 has quietly been shared out.

> 💭 **Pause and think:** Was the father's will "wrong"? Or was it the cleverest will ever written? What would you have done if you were one of the sons?

---

## Worked problem 2: Grazing turns (fractions of a whole)

**Problem:** The high pasture above the village is shared by turns, through a 30-day month. Baba's family has 2/5 of the days. Mamu Sher Khan's family has 1/3 of the days. The rest go to the mosque's animals. How many days does each get? What fraction of the month does the mosque get?

```
Baba's days  = 2/5 × 30
             = 60/5                 (2 × 30 = 60)
             = 12 days

Mamu's days  = 1/3 × 30
             = 30/3
             = 10 days

Mosque's days = 30 − 12 − 10        (the rest of the month)
              = 8 days

Mosque's fraction = 8/30
                  = 4/15            (divide top and bottom by 2)
```

**Check with fractions:** 2/5 + 1/3 + 4/15 = 6/15 + 5/15 + 4/15 = 15/15 = 1. ✓ The three shares make one whole month. (This will **does** work, unlike the one in the story.)

**Answer:** Baba's family 12 days, Mamu's family 10 days, the mosque 8 days, which is 4/15 of the month.

---

## Worked problem 3: Up 20%, down 20% (percentages)

**Problem:** One spring, the price of wool in the bazaar went **up** by 20% from Rs 350 a kilogram. In the autumn it went **down** by 20%. Uncle says: "Good, it's back to Rs 350." Is he right?

```
Spring rise:  20% of 350 = 20/100 × 350
                         = 7000/100
                         = Rs 70
              New price  = 350 + 70 = Rs 420

Autumn fall:  20% of 420 = 20/100 × 420      (20% of the NEW price!)
                         = 8400/100
                         = Rs 84
              New price  = 420 − 84 = Rs 336
```

**Answer:** No. The price ends at **Rs 336**, which is Rs 14 **less** than it started. The rise was 20% of 350, but the fall was 20% of 420, a bigger number, so the fall took away more than the rise added.

**A quicker way:** going up 20% is the same as multiplying by 1.2. Going down 20% is multiplying by 0.8. So the final price is 350 × 1.2 × 0.8 = 350 × 0.96 = 336. Overall, that's a 4% fall. Check in the Shell: `350 * 1.2 * 0.8` gives `336.0`. ✓

> 💭 **Pause and think:** A shopkeeper says "20% off, and then another 20% off!" Is that the same as 40% off? Use the quick way to find out.

---

## Worked problem 4: The new sheep pen (algebra)

**Problem:** Zarak and Mamu are building a new rectangular pen for the lambs. It's x metres wide, and 5 metres longer than it is wide.

(a) Write expressions for the **length**, the **perimeter** (the length of fence needed), and the **area**.
(b) If the pen is 8 m wide, how much fence is needed, and what is the area?

```
(a) Width     = x
    Length    = x + 5                        ("5 metres longer than the width")

    Perimeter = width + length + width + length
              = x + (x + 5) + x + (x + 5)
              = 4x + 10                      (collect like terms: x + x + x + x = 4x;  5 + 5 = 10)

    Area      = width × length
              = x(x + 5)
              = x² + 5x                      (expand: x × x + x × 5)

(b) Put x = 8:
    Perimeter = 4 × 8 + 10 = 32 + 10 = 42 m of fence
    Area      = 8² + 5 × 8 = 64 + 40 = 104 m²
```

**Check (b) the long way:** the pen is 8 m by 13 m. Fence: 8 + 13 + 8 + 13 = 42 m. ✓ Area: 8 × 13 = 104 m². ✓

**Answer:** Perimeter 4x + 10, area x² + 5x. For an 8 m wide pen: 42 m of fence and an area of 104 m².

---

## Worked problem 5: The diagonal (surds)

**Problem:** Baba's old square pen has sides of 10 m. Mamu wants to put a straight wall of stones across it, from one corner to the opposite corner, to split it into two. In Day 1 we saw that a square with sides of 1 has a diagonal of √2. A square with sides of 10 is the same shape, just 10 times bigger. How long is the wall? Give the exact answer as a surd, and the answer to 2 decimal places.

```
Diagonal = 10 × √2                (10 times bigger than a square of side 1)
         = 10√2 m                 (exact answer, as a surd)
         = 10 × 1.41421...
         = 14.14 m                (to 2 decimal places)
```

**Another way:** in Week 3 you'll learn **Pythagoras' rule**, which gives the diagonal as √(10² + 10²) = √200. Let's check that it's the same:

```
√200 = √(100 × 2)       (100 is a perfect square)
     = √100 × √2
     = 10√2             ✓ the same
```

**Answer:** 10√2 m, which is about 14.14 m. Mamu should collect enough stones for about 14 and a quarter metres of wall.

---

## Worked problem 6: Factorising the field (factorising)

**Problem:** A field has an area of x² + 7x + 12 square metres. It's a rectangle, and both sides are of the form (x + a whole number). What are the sides? If x = 10, how big is the field?

```
We want x² + 7x + 12 = (x + p)(x + q):
p and q multiply to 12 and add to 7.

Pairs that multiply to 12:  1 and 12 (add 13)
                            2 and 6  (add 8)
                            3 and 4  (add 7)  ← this one!

So x² + 7x + 12 = (x + 3)(x + 4).
The sides are (x + 3) m and (x + 4) m.

When x = 10: sides are 13 m and 14 m.
Area = 13 × 14 = 182 m²

Check with the expression: 10² + 7 × 10 + 12 = 100 + 70 + 12 = 182  ✓
```

**Answer:** The sides are (x + 3) m and (x + 4) m. When x = 10, the field is 13 m by 14 m, with an area of 182 m².

---

## Maths lab: Why expanding works (graph paper)

Yesterday you learned to expand (x + 3)(x + 2) with a grid. Today you'll **see** why the grid works, by drawing it as a field.

**You need:** squared paper (or draw a grid of 1 cm squares with your ruler), a pencil and, if you have them, two or three coloured pencils.

**Step 1.** Let **x = 4**. Draw a rectangle that is (x + 3) = 7 squares wide and (x + 2) = 6 squares tall.

**Step 2.** Draw a line down the rectangle after the first 4 squares (that's the x part of the width). Draw a line across after the first 4 squares going down (the x part of the height). Your rectangle is now cut into **four** pieces:

```
      <---- x = 4 ----><-- 3 -->
      +---+---+---+---+---+---+---+  ^
      |               |           |  |
      |    x by x     |  3 by x   |  x = 4
      |   = x²        |  = 3x     |  |
      |   (16)        |   (12)    |  |
      |               |           |  |
      +---+---+---+---+---+---+---+  v
      |    x by 2     |  3 by 2   |  ^
      |   = 2x  (8)   |  = 6 (6)  |  2
      +---+---+---+---+---+---+---+  v
```

**Step 3.** Colour each piece differently, and count the squares in each one. Write the count inside.

**Step 4.** Fill in this table in your notebook:

| Piece | In algebra | Squares counted (x = 4) |
|---|---|---|
| top left | x² | |
| top right | 3x | |
| bottom left | 2x | |
| bottom right | 6 | |
| **whole rectangle** | (x + 3)(x + 2) | |

**Step 5.** Add up the four pieces. Is it the same as 7 × 6? It should be 16 + 12 + 8 + 6 = **42**, and 7 × 6 = **42**. ✓

**Step 6.** Now look at the pieces again. The top right (3x) and the bottom left (2x) are **like terms**: they add to 5x. So the whole field is x² + 5x + 6. **This is exactly yesterday's answer**, and now you can see where each part of it comes from.

**Step 7 (check with Python).** Open Thonny's Shell, and type each of these, one at a time. They should all give the same number:

```
>>> (4 + 3) * (4 + 2)
>>> 4 * 4 + 5 * 4 + 6
```

Now change both 4s to 10, and do it again. Does it still match? It should, for **any** number. That's what makes it an algebra rule, not just a coincidence.

**Step 8 (your turn).** Draw the field for (x + 1)(x + 4) with x = 3. Label the four pieces, count them, and write the expanded form.

> 💭 **Pause and think:** In this lab, we cut a field into rectangles to find its area. Remember Madam Shazia's second question: **how big is a field with a curved side?** You can't cut a curve into rectangles exactly... or can you, if the rectangles are very, very thin? Keep that thought. It's the whole idea of Week 13.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Rectangle drawn to the right size, with the four pieces labelled | 3 |
| Table filled in, counts correct, total 42 | 3 |
| Python check done for x = 4 and x = 10 | 2 |
| Step 8 done: picture, counts and expansion x² + 5x + 4 | 2 |
| **Total** | **10** |

Write your mark in your notebook. It counts towards the "practice and problem classes" part of your marks (see the Calculus README).

---

## Checklist: tick when done

- [ ] Tried each of the six worked problems myself before reading the working.
- [ ] For any problem I got wrong, found the first line where I went different.
- [ ] Drew the (x + 3)(x + 2) field on squared paper and filled in the table.
- [ ] Checked the lab with Python for x = 4 and x = 10.
- [ ] Did Step 8 of the lab on my own.
- [ ] Gave myself a lab mark out of 10.

## Skill tip

**Draw a picture.** When a problem is about a field, a pen, a wall or a journey, draw it before you write any numbers, and label the sides. A rough picture takes 20 seconds, and it often shows you the answer, or at least shows you which numbers go together. Engineers like Madam Shazia draw first, always.

## Study tip

**Retell the problem in your own words.** Before solving a word problem, say it out loud in one sentence, as if telling Shahzeb: "There's a pen, it's 5 longer than it's wide, and we want the fence." If you can't say it simply, you haven't understood it yet. Read it again.

---

## Connections: how today links to everything else

- **Day 1:** fractions and percentages (problems 1, 2 and 3).
- **Day 2:** expanding, factorising and surds (problems 4, 5 and 6, and the lab).
- **ICT Week 9 (spreadsheets, coming):** problem 3 is the kind of calculation spreadsheets do for shops every day.
- **Week 3 of Calculus:** Pythagoras' rule and the distance between two points.
- **Week 13 of Calculus:** cutting an area into thin rectangles to find the area of a curved field.

## End of Calculus, Chapter 3

That night, Zarak wrote the three fractions in his notebook: 1/2, 1/3, 1/9. He made the bottoms the same, the way Madam Shazia had shown them on Tuesday. 9/18, 6/18, 2/18. He added them.

17/18.

He sat very still. Then he added them again, more slowly, in case he'd made a mistake. 17/18.

He went inside. Baba was saying his prayers, so Zarak waited by the door until he'd finished.

"Baba. The father in the story. His shares don't make a whole. They make seventeen eighteenths. There's always one eighteenth left over, belonging to no one. With eighteen sheep, the leftover is one sheep. That's why the old woman gets hers back." He held out the notebook. "It's not magic. It's fractions."

Baba took the notebook and held it close to the lamp. He couldn't read the numbers, but he looked at them for a long time, the neat little lines, one under the other.

"My grandfather told me that story sixty years ago," he said. "And his grandfather told it to him. Nobody in our family ever knew why." He gave the notebook back. "Now somebody does."

---

## A word for you before you sleep

Today you didn't learn anything new. You did something better: you **used** what you know, on real things: sheep, pastures, prices, pens and fields. That's what maths is for. The tricks of Days 1 and 2 only become yours when you've used them on a problem you care about. And when you drew the field on squared paper, you saw something important: that algebra isn't just letters. Every line of it means something you could draw, count, or build.

---

## Notes (hard words explained)

- **Perimeter:** the total distance around the outside of a shape. For a rectangle: width + length + width + length.
- **Area:** how much flat space a shape covers, measured in square units (like m², square metres). For a rectangle: width × length.
- **Diagonal:** a straight line from one corner of a shape to the opposite corner.
- **Will:** a paper written by a person before they die, saying who gets their things.
- **Pythagoras' rule:** a rule about right-angled triangles that you'll meet in Week 3. It lets you find the length of a diagonal.
