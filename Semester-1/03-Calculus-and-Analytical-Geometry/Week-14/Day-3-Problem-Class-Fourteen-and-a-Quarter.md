# Calculus Week 14, Day 3: Problem Class: Fourteen and a Quarter

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, graph paper, a pencil, a calculator (radian mode), Thonny, a tape measure and a round pot (for the lab)

---

## Yesterday, today, tomorrow

- **Yesterday:** volumes by spinning a curve (discs), the cone and the sphere proved, and the trapezium rule for measurements and for integrals with no formula.
- **Today:** six problems: Bibi's matka **exactly**, the dahi bowl half full, the average daylight of summer, the ewe's average medicine, Mamu's arched door, and the bell curve. Then a crash-proof program that measures any pot.
- **Tomorrow:** 20 practice problems on your own.

## Our story: The jug and the formula (Calculus, Chapter 68)

On Wednesday morning, before the bus, Zarak found a formula for the matka's curve.

The radii were 6, 11, 14, 15, 14, 11, 6. Symmetric, like Baba's field, with the widest point in the middle, at x = 15. An upside-down parabola again: r = 15 − k(x − 15)². At x = 0, r = 6: 6 = 15 − 225k, so k = 9/225 = 0.04.

r = 15 − 0.04(x − 15)² = 6 + 1.2x − 0.04x².

He checked it: at x = 5, 6 + 6 − 1 = 11. At x = 10, 6 + 12 − 4 = 14. Every measurement, exactly.

Then the volume: π times the integral of r², from 0 to 30. He had to square a bracket with three terms, carefully, on the bus, with the bus bumping. Five terms. Integrate each one. Put in 30.

π × 4536. He did it on the calculator. **14 250 cm³.**

14.25 litres.

He looked at it for a long time. Bibi's brass jug had said "fourteen and a quarter". Fourteen and a quarter litres is 14.25 litres.

He showed Sana when he got to college. She checked every line, and found nothing wrong.

"The jug and the formula," she said. "They agree to the last decimal."

"Bibi's jug has been measuring milk for thirty years," said Zarak. "Of course it's right. I'm just glad the formula is too."

> **Big question for you:** Bibi measured the pot with a jug, and Zarak measured it with a formula. They got the same answer. When two completely different methods agree, why does that make us much more confident than one method alone? Where else do people check an answer two different ways?

---

## How to work today

1. **Draw** the curve, the area or the solid. For a volume, draw one disc, and label its radius.
2. Write the integral: area ∫(top − bottom) dx; volume ∫π[f(x)]² dx; average (1/(b − a))∫f dx.
3. Expand or substitute, then integrate. ( top ) − ( bottom ), with brackets.
4. Give **units**: cm² for area, cm³ (or litres) for volume, the same units as f for an average.
5. Check against a measurement, an estimate, or a simple shape when you can.

---

## Worked problem 1: Bibi's matka, exactly

**Problem:** The matka's radius, x cm from the bottom, is r(x) = 6 + 1.2x − 0.04x², for 0 ≤ x ≤ 30. Find its exact volume, in litres.

**Step 1: square the radius.** (Every term times every term.)

```
r² = (6 + 1.2x − 0.04x²)²
   = 36 + 2(6)(1.2x) + 2(6)(−0.04x²) + (1.2x)² + 2(1.2x)(−0.04x²) + (−0.04x²)²
   = 36 + 14.4x − 0.48x² + 1.44x² − 0.096x³ + 0.0016x⁴
   = 36 + 14.4x + 0.96x² − 0.096x³ + 0.0016x⁴
```

**Step 2: integrate.**

```
V = π ∫₀³⁰ (36 + 14.4x + 0.96x² − 0.096x³ + 0.0016x⁴) dx
  = π [36x + 7.2x² + 0.32x³ − 0.024x⁴ + 0.00032x⁵]₀³⁰
```

**Step 3: put in 30.** (30² = 900, 30³ = 27 000, 30⁴ = 810 000, 30⁵ = 24 300 000.)

```
  36 × 30            =   1 080
  7.2 × 900          =   6 480
  0.32 × 27 000      =   8 640
− 0.024 × 810 000    = −19 440
  0.00032 × 24 300 000 = 7 776
                       ───────
                         4 536
V = 4536π ≈ 14 250 cm³ = 14.25 litres
```

**Answer:** **14.25 litres**: exactly Bibi's "fourteen and a quarter". The trapezium rule (14.06 L) was a little low, as expected, because the pot bulges outwards. Simpson's rule (14.26 L) was almost exact.

---

## Worked problem 2: The dahi bowl, half full

**Problem:** Bibi makes dahi in a bowl shaped like a **hemisphere** **[N1]** (half a ball), with radius 12 cm. (a) How much does it hold when full? (b) She fills it to a depth of 6 cm: half the depth. What fraction of the bowl is that?

**Set-up:** put the bowl upside down in your mind, with the x-axis going **down** through the middle from the rim (x = 0) to the bottom (x = 12). At depth x below the rim, the bowl's radius is √(144 − x²) (the circle of radius 12).

**(a)** Full: discs from x = 0 to x = 12.

```
V = π ∫₀¹² (144 − x²) dx = π [144x − x³/3]₀¹² = π (1728 − 576) = 1152π ≈ 3619 cm³
```

(Check: half of 4/3π(12)³ = ⅔π × 1728 = 1152π ✓.)

**(b)** Water 6 cm deep fills the **bottom** 6 cm: from x = 6 to x = 12.

```
V = π [144x − x³/3]₆¹² = π [ (1728 − 576) − (864 − 72) ] = π (1152 − 792) = 360π ≈ 1131 cm³
```

Fraction: 360π ÷ 1152π = **0.3125**: less than a third!

**Answer:** full, about **3.6 litres**. Half the depth holds only **31%**. The bottom of a round bowl is narrow, so the first half of the depth holds much less than the top half.

---

## Worked problem 3: The average daylight of summer

**Problem:** From Week 5: the day length in Buner is D(d) = 12.15 + 2.25 sin(2π(d − 80)/365) hours, on day d. What is the **average** day length over the summer half of the year, from the spring equinox **[N2]** (d = 80) to the autumn equinox (d = 262.5)?

The width is 262.5 − 80 = 182.5 days (half a year).

```
∫₈₀^262.5 12.15 dd = 12.15 × 182.5

For the sine part, use u = 2π(d − 80)/365. At d = 80, u = 0; at d = 262.5, u = π.
dd = (365/(2π)) du.
∫ 2.25 sin(...) dd = 2.25 × 365/(2π) × ∫₀^π sin u du = 2.25 × 365/(2π) × 2

Average = (1/182.5) × [ 12.15 × 182.5  +  2.25 × 365/(2π) × 2 ]
        = 12.15 + 2.25 × 365 × 2 / (2π × 182.5)
        = 12.15 + 2.25 × 2/π            (because 365 ÷ 182.5 = 2)
        = 12.15 + 1.432
        ≈ 13.58 hours
```

**Answer:** about **13 hours 35 minutes** of daylight, on average, through the summer. The longest day (14.4 h) is only reached once; the average of a sine wave's hump is **2/π ≈ 64%** of its height above the middle.

---

## Worked problem 4: The ewe's average medicine

**Problem:** From Week 9: the medicine in the ewe's blood is C(t) = 20t/(t² + 4) mg/L. What is the average concentration **[N3]** over the first 6 hours?

**Substitution** (f'/f): u = t² + 4, du = 2t dt. Limits: t = 0 → u = 4; t = 6 → u = 40.

```
∫₀⁶ 20t/(t² + 4) dt = 10 ∫₄⁴⁰ (1/u) du = 10 [ln u]₄⁴⁰ = 10 (ln 40 − ln 4) = 10 ln 10 ≈ 23.03

Average = 23.03 ÷ 6 ≈ 3.84 mg/L
```

**Answer:** about **3.84 mg/L**. The peak was 5 mg/L (at 2 hours), but on average, over six hours, the ewe had about three-quarters of that. Vets use averages like this ("area under the curve") to decide doses.

---

## Worked problem 5: Mamu's arched door

**Problem:** Mamu is making a wooden door for an arched doorway. The doorway is 1.2 m wide (x from −0.6 to 0.6) and its top is the curve y = 2.4 − x² metres. Wood costs Rs 9000 per m². How much does the wood cost?

```
Area = ∫₋₀.₆^0.6 (2.4 − x²) dx = [2.4x − x³/3]₋₀.₆^0.6
     = (1.44 − 0.072) − (−1.44 + 0.072)
     = 1.368 + 1.368
     = 2.736 m²
Cost = 2.736 × 9000 = Rs 24 624
```

(Check: the doorway is between a rectangle 1.2 × 2.04 = 2.448 m² (the lowest height) and 1.2 × 2.4 = 2.88 m² (the highest). 2.736 is in between ✓.)

**Answer:** about **Rs 24 600** of wood. (Mamu will buy a bit more, for the waste when he cuts the curve.)

---

## Worked problem 6: The bell curve

**Problem:** Estimate ∫₋₁¹ e^(−x²) dx with Simpson's rule, using 4 strips. (There's no formula.)

h = 0.5. By symmetry, e^(−x²) is the same at x and −x.

| x | −1 | −0.5 | 0 | 0.5 | 1 |
|---|---|---|---|---|---|
| e^(−x²) | 0.367879 | 0.778801 | 1 | 0.778801 | 0.367879 |
| Simpson factor | 1 | 4 | 2 | 4 | 1 |

```
≈ (0.5/3) × [0.367879 + 4(0.778801) + 2(1) + 4(0.778801) + 0.367879]
= (1/6) × [0.735758 + 6.230408 + 2]
= (1/6) × 8.966166
≈ 1.4944
```

**Answer:** about **1.494**. (With 100 strips: 1.493648.) This is the area of the middle of the bell curve. And here's something amazing: the area under the **whole** bell curve, from −∞ to ∞, is exactly **√π ≈ 1.772**. There's no formula for the integral, but there is one for the total. You'll see why in a later course, and it's one of the most beautiful results in mathematics.

---

## Maths lab: Measure any pot (Programming Week 14: crash-proof programs)

A program that asks the user for measurements must not crash when they type something wrong. Today's program measures any pot from its **circumferences** (which are easy to measure with a tape), and keeps asking until the input is good.

Type it and save it as `pot_volume.py`:

```python
# pot_volume.py
# Measure any round pot: type its circumferences, get its volume.
import math

def trapezium(ys, h):
    if len(ys) < 2:
        raise ValueError("need at least two measurements")
    middle = 0
    for y in ys[1:-1]:
        middle = middle + y
    return h / 2 * (ys[0] + 2 * middle + ys[-1])

def read_numbers(text):
    numbers = []
    for part in text.split(","):
        value = float(part)            # may raise ValueError
        if value < 0:
            raise ValueError("a measurement can't be negative")
        numbers.append(value)
    return numbers

while True:
    text = input("Circumferences in cm, bottom to top, with commas: ")
    try:
        rounds = read_numbers(text)
        gap = float(input("Gap between measurements in cm: "))
        areas = []
        for c in rounds:
            r = c / (2 * math.pi)
            areas.append(math.pi * r ** 2)
        volume = trapezium(areas, gap)
        break
    except ValueError as e:
        print("Sorry, that didn't work:", e)
        print("Try again.")

print("Volume:", round(volume), "cm³ =", round(volume / 1000, 2), "litres")
```

**A sample run** (the matka's circumferences, with one mistake first):

```
Circumferences in cm, bottom to top, with commas: 37.7, 69.1, 88, abc
Sorry, that didn't work: could not convert string to float: ' abc'
Try again.
Circumferences in cm, bottom to top, with commas: 37.7, 69.1, 88.0, 94.2, 88.0, 69.1, 37.7
Gap between measurements in cm: 5
Volume: 14058 cm³ = 14.06 litres
```

Notes:

- `float(" 69.1")` works even with a space in front, so "37.7, 69.1" is fine.
- Errors from **anywhere** inside the `try` (in `read_numbers`, in `float`, in `trapezium`) are caught by the one `except`: errors travel (Programming Week 14).
- `break` leaves the `while True` loop only when everything has worked.

**Answer in your notebook:**

1. Try these inputs, and write down what happens: (a) just `37.7` (b) `37.7, -5, 40` (c) the gap as `five`.
2. Measure a real pot, jug or bottle at home: circumference every 2 or 3 cm. Run the program. Then fill it with water using a measuring jug. How close were you?
3. Add a Simpson's-rule answer as well (from yesterday's lab). Make it print "Simpson needs an even number of gaps" instead of crashing when the number of gaps is odd.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `pot_volume.py` runs and gives the sample result for the matka | 3 |
| Question 1: three bad inputs tried, and what happened written down | 2 |
| Question 2: a real pot measured, and compared with water | 3 |
| Question 3: Simpson added, with the odd-gaps message | 2 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Squared the matka's radius, integrated, and got 14.25 litres.
- [ ] Found the hemisphere bowl's volume, full and half-depth.
- [ ] Found the average daylight of summer (13.58 h).
- [ ] Found the ewe's average medicine with a substitution (3.84 mg/L).
- [ ] Found the area and cost of Mamu's door.
- [ ] Used Simpson's rule on the bell curve.
- [ ] Ran `pot_volume.py`, measured a real pot, and marked my lab.

## Skill tip

**Squaring a bracket of three terms.** (a + b + c)² = a² + b² + c² + 2ab + 2ac + 2bc: three squares, and three "twice the products". Write all six terms down before you collect them. Most mistakes in volume problems happen here, not in the integration.

## Study tip

**Check with a different method.** Bibi's jug and Zarak's formula agreed. Whenever you can, check a calculus answer with something completely different: a measurement, a simple shape that should be a bit bigger or smaller, or the computer. Two methods agreeing is the best evidence you can have.

---

## Connections: how today links to everything else

- **Week 3:** circles (the bowl). **Week 4:** parabolas from a top point (the matka). **Week 5:** the daylight model.
- **Week 9:** the ewe's medicine. **Week 12:** substitution and f'/f. **Week 13:** areas.
- **Days 1 and 2:** areas between curves, average value, volumes, the trapezium rule and Simpson.
- **Programming Week 14:** crash-proof input with try/except, and errors that travel.
- **Statistics:** the bell curve and its area √π.

## End of Calculus, Chapter 68

That evening, Zarak copied the matka's working onto a clean sheet, and gave it to Bibi.

Bibi couldn't read the symbols, and didn't pretend to. She looked at the last line, where he'd written in big numbers: **14.25 litres**, and under it, in brackets: *(Bibi's jug: 14¼)*.

She folded it and put it in the tin where she kept important papers: her identity card, the deeds **[N4]** to the house, a photograph of Zarak's father in Saudi Arabia, and Laila's first school report.

"When I go to Daggar next month," she said, "I'll show the potter."

"He said fifteen."

"He did." Bibi smiled, a small, satisfied smile. "And next time, I'll ask him for a discount **[N5]**. One litre's worth."

---

## A word for you before you sleep

Today, a formula and a brass jug agreed to the last decimal. That's what calculus is: not something separate from the world, but a careful way of describing it, so careful that it matches what Bibi's thirty years of milk-measuring already knew. Tomorrow, 20 problems. Then the last new week, and the final.

---

## Notes (hard words explained)

- **[N1] Hemisphere:** half of a sphere (ball), like a round bowl.
- **[N2] Equinox:** the two days a year (in March and September) when day and night are equal.
- **[N3] Concentration:** how much of something is in a liquid, like mg of medicine in each litre of blood.
- **[N4] Deeds:** papers that show who owns a house or land.
- **[N5] Discount:** money taken off a price.
