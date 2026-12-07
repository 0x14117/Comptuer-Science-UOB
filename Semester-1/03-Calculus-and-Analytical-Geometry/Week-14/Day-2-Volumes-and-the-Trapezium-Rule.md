# Calculus Week 14, Day 2: Volumes and the Trapezium Rule

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, a pencil, graph paper, a calculator (**radian mode**), Thonny, a ruler or tape measure, a round pot or jug (for the study tip)

---

## Yesterday, today, tomorrow

- **Yesterday:** the area between two curves (top minus bottom), total area, and the average value of a function.
- **Today:** **volumes**: spin a curve round an axis, like a potter's wheel, and slice the solid into thin **discs**. Then the **trapezium rule** **[N1]**: a better way to add up strips, for measurements and for integrals with no formula.
- **Tomorrow:** the problem class: Bibi's matka **[N2]** exactly, Ustad Gul's kettle, the bell curve, and more.

## Our story: The potter's wheel (Calculus, Chapter 67)

On Tuesday, Bibi came back from the market in Daggar with a new matka, a big clay water pot, round and red, still smelling of the kiln **[N3]**.

"The potter says it holds more than the old one," she said, putting it down carefully in the corner where the old one, which had a crack, used to stand. "He says fifteen litres. I think he says that to everybody."

Zarak looked at the pot. Its sides curved out from a small flat bottom, swelled into a wide belly, and curved in again to the neck. Round, all the way up.

"I watched him make one," said Laila, who had gone with Bibi. "On a wheel. He puts the clay in the middle and spins it, and his hands make the shape. Just the edge. The wheel does the round."

Zarak looked at her. *His hands make the edge. The wheel does the round.*

The edge was a curve, like the river bank. Spin it round, and you get the pot. And if you sliced the pot across, like a cucumber, every slice would be a thin round disc **[N4]**. A circle, with a radius that came from the curve.

He fetched the tape measure.

> **Big question for you:** The potter's hands make only a curved line; the spinning wheel turns it into a whole pot. A simple movement, repeated, makes something complicated. Can you think of other things made this way? (A rope from twisted strands? A wall from the same brick, again and again? A year from the same day, again and again?)

---

## Today's goals

1. Understand a **solid of revolution** **[N5]**: a curve spun round the x-axis.
2. Find its volume with **discs**: V = ∫ₐᵇ π [f(x)]² dx.
3. Prove the volume formulas for a **cone** and a **sphere**.
4. Use the **trapezium rule** to estimate an integral from measurements, or when there's no formula.
5. Know that **Simpson's rule** **[N6]** is even better.
6. Write and test a trapezium-rule program, with `assert` and `try/except`.

---

## Part 1: Volumes by discs

Take a curve y = f(x), from x = a to x = b, and **spin** it round the x-axis, like the potter's wheel. It sweeps out a solid: a **solid of revolution**.

```
  y                                   spin round the x-axis:
   |      ___                            ___
   |   __/   \__   y = f(x)            /     \
   |  /         \                     |       |
   +─┴───────────┴── x       →       ─┼───────┼─  (a pot on its side)
     a           b                    |       |
                                       \_____/
```

Slice it across into thin discs, each of thickness dx. Each disc is a very flat cylinder:

- its **radius** is the height of the curve, f(x);
- its **area** is π × radius² = **π[f(x)]²**;
- its **volume** is about π[f(x)]² × dx.

Add up all the discs, and let them get infinitely thin:

```
       b
 V  =  ∫ π [f(x)]² dx
       a
```

It's exactly like an area, except each strip is now a **disc**, with area πr² instead of length.

### Worked example 1: spin y = √x from 0 to 4

```
V = ∫₀⁴ π(√x)² dx = π ∫₀⁴ x dx = π [x²/2]₀⁴ = π × 8 = 8π ≈ 25.1
```

(This shape is called a **paraboloid** **[N7]**, like a satellite dish or the inside of a torch.)

### Worked example 2: the cone, proved

A cone with base radius r and height h is made by spinning a straight line from the point (0, 0) to (h, r):

```
y = (r/h) x,   from x = 0 to x = h

V = ∫₀ʰ π (r/h)² x² dx
  = π r²/h² × [x³/3]₀ʰ
  = π r²/h² × h³/3
  = ⅓ π r² h
```

The formula you learned in school, **⅓πr²h**, now **proved**. (Uncle's water tank in Week 11 used it.)

### Worked example 3: the sphere, proved

A sphere of radius R is made by spinning the half circle y = √(R² − x²), from x = −R to x = R:

```
V = ∫₋ᵣᴿ π(R² − x²) dx
  = π [R²x − x³/3]₋ᵣᴿ
  = π [ (R³ − R³/3) − (−R³ + R³/3) ]
  = π [ 2R³/3 + 2R³/3 ]
  = 4/3 π R³
```

**4/3πR³**, the volume of a ball. Archimedes found this too, and was so proud of it that he asked for a sphere inside a cylinder to be carved on his gravestone.

> 💭 **Pause and think:** We squared f(x) before integrating. Why? Because a disc's area is π**r²**, and r is f(x). A common mistake is to write ∫ π f(x) dx: that's not a volume at all. "Area of a circle, then add up."

---

## Part 2: The trapezium rule

In Week 13, Baba's field had an exact formula. But often you only have **measurements**: no formula at all. And some integrals, like ∫ e^(−x²) dx, have **no formula** (Week 12). Then we must add up strips with numbers.

Rectangles are rough: their flat tops miss the slope of the curve. Better: join the tops of the measurements with **straight lines**. Each strip becomes a **trapezium**.

```
  y
   |        ●
   |      / |‾‾‾‾●
   |    /   |    |\
   |  ●     |    | ●
   |  |     |    | |
   +──┴─────┴────┴─┴── x
     x₀    x₁   x₂  x₃
```

The area of one trapezium, with parallel sides y₀ and y₁ and width h:

```
½ × (y₀ + y₁) × h
```

Add up all of them. Every middle value is used **twice** (once as the right side of one strip, once as the left side of the next):

```
 b
 ∫ f(x) dx  ≈  (h/2) × [ y₀ + 2(y₁ + y₂ + ... + yₙ₋₁) + yₙ ]
 a
```

**The trapezium rule:** "the ends once, the middles twice, times half the width."

### Worked example 4: an integral with no formula: ∫₀¹ e^(−x²) dx, with 4 strips

h = 0.25. The values:

| x | 0 | 0.25 | 0.5 | 0.75 | 1 |
|---|---|---|---|---|---|
| e^(−x²) | 1 | 0.939413 | 0.778801 | 0.569783 | 0.367879 |

```
≈ (0.25/2) × [ 1 + 2(0.939413 + 0.778801 + 0.569783) + 0.367879 ]
= 0.125 × [ 1 + 2 × 2.287997 + 0.367879 ]
= 0.125 × 5.943873
= 0.742984
```

With more strips (the lab), it closes in on **0.746824**. Statisticians use this number all the time (the bell curve). It has no formula, only numbers, and the trapezium rule finds them.

### Worked example 5: Bibi's matka, from measurements

Zarak laid the matka on its side and measured its **radius** every 5 cm, from the bottom (x = 0) to the neck (x = 30):

| x (cm) | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| r (cm) | 6 | 11 | 14 | 15 | 14 | 11 | 6 |
| πr² (cm²) | 113.1 | 380.1 | 615.8 | 706.9 | 615.8 | 380.1 | 113.1 |

(He measured round the pot with the tape, and divided by 2π, to get each radius. The circumference **[N8]** is 2πr: Week 5.)

The volume is ∫₀³⁰ πr² dx. Use the trapezium rule on the πr² row, with h = 5:

```
V ≈ (5/2) × [ 113.1 + 2(380.1 + 615.8 + 706.9 + 615.8 + 380.1) + 113.1 ]
  = 2.5 × [ 226.2 + 2 × 2698.7 ]
  = 2.5 × 5623.6
  ≈ 14 059 cm³  ≈ 14.1 litres
```

**Answer:** about **14 litres**. The potter said 15. Bibi was right to doubt him... but tomorrow, with an exact formula, you'll find the trapezium rule was a little low. (The pot's sides curve **outwards**, so the straight tops of the trapezia cut **inside** the curve.)

---

## Part 3: Even better: Simpson's rule

Instead of joining the points with straight lines, join them **three at a time** with **parabolas**. This is **Simpson's rule** (for an **even** number of strips):

```
 b
 ∫ f(x) dx  ≈  (h/3) × [ y₀ + 4y₁ + 2y₂ + 4y₃ + 2y₄ + ... + 4yₙ₋₁ + yₙ ]
 a
```

The pattern of numbers in front: **1, 4, 2, 4, 2, ..., 4, 1**.

For the matka, with the same 7 measurements (6 strips):

```
V ≈ (5/3) × [ 113.1 + 4(380.1) + 2(615.8) + 4(706.9) + 2(615.8) + 4(380.1) + 113.1 ]
  ≈ 14 263 cm³ ≈ 14.3 litres
```

Simpson's rule is usually **much** more accurate than the trapezium rule for the same measurements. You don't need to learn it for this course, but it's good to know it exists: it's what many calculators use.

---

## Lab: A tested trapezium rule (Programming Week 14: assert, raise, try/except)

Type this program and save it as `trapezium.py`:

```python
# trapezium.py
# The trapezium rule: for integrals with no formula, and for measurements.
import math

def trapezium(ys, h):
    if len(ys) < 2:
        raise ValueError("need at least two values")
    middle = 0
    for y in ys[1:-1]:
        middle = middle + y
    return h / 2 * (ys[0] + 2 * middle + ys[-1])

def values(f, a, b, n):
    h = (b - a) / n
    ys = []
    for i in range(n + 1):
        ys.append(f(a + i * h))
    return ys, h

def square(x):
    return x ** 2

def bell(x):
    return math.exp(-x ** 2)

# Test on something we know: x² from 0 to 2 is 8/3
ys, h = values(square, 0, 2, 1000)
assert abs(trapezium(ys, h) - 8 / 3) < 0.0001
print("Test passed.")

# An integral with no formula
for n in [4, 10, 100]:
    ys, h = values(bell, 0, 1, n)
    print(f"e^(-x²) from 0 to 1, n = {n:3}: {trapezium(ys, h):.6f}")

# Bibi's matka: radius every 5 cm, from the bottom to the neck
radii = [6, 11, 14, 15, 14, 11, 6]
areas = []
for r in radii:
    areas.append(math.pi * r ** 2)
volume = trapezium(areas, 5)
print("Matka:", round(volume), "cm³ =", round(volume / 1000, 2), "litres")

try:
    trapezium([5], 1)
except ValueError as e:
    print("Caught:", e)
```

You should see:

```
Test passed.
e^(-x²) from 0 to 1, n =   4: 0.742984
e^(-x²) from 0 to 1, n =  10: 0.746211
e^(-x²) from 0 to 1, n = 100: 0.746818
Matka: 14059 cm³ = 14.06 litres
Caught: need at least two values
```

Notes:

- `ys[1:-1]` is a **slice** (Programming Week 10, for strings; it works for lists too): every value except the first and the last. Those are the "middles".
- `values` returns **two** things, a list and a number, as a tuple; `ys, h = values(...)` unpacks them (Programming Week 12).
- `trapezium` takes a **list of measurements**, so it works on real data (the matka) as well as on functions (the bell).

**Your turn:**

1. Write a `simpson(ys, h)` function (the numbers in front go 1, 4, 2, 4, ..., 4, 1). Make it `raise ValueError` if the number of strips (`len(ys) - 1`) is odd. Test it: x² from 0 to 2 should give 8/3 almost exactly, even with n = 2!
2. Use `simpson` on the matka. Do you get about 14 263 cm³?
3. Use the trapezium rule on Baba's field measurements (30, 39, 45, 49, 50, 49, 45, 39, 30, h = 10). Compare with the rectangles (3460) and the exact answer (3466.67).
4. Test the `ValueError` for Simpson with an odd number of strips, using `try/except`.

**Mark your lab (out of 10):**

- 3 marks: `trapezium.py` runs and gives the output above.
- 3 marks: `simpson` written and tested on x².
- 1 mark: Simpson used on the matka.
- 1 mark: the trapezium rule used on Baba's field, and compared.
- 2 marks: the odd-strips error raised and caught.

---

## Summary (read twice)

- **Solid of revolution:** spin y = f(x) round the x-axis. **Discs:** V = ∫ₐᵇ **π[f(x)]²** dx. Square first!
- **Cone:** spin y = (r/h)x → **⅓πr²h**. **Sphere:** spin √(R² − x²) → **4/3πR³**.
- **Trapezium rule:** ∫ₐᵇ f dx ≈ (h/2)[y₀ + 2(middles) + yₙ]. "Ends once, middles twice, times half the width."
- Use it for **measurements** (no formula) and for integrals with **no formula** (e^(−x²)).
- If the curve bends **outwards** (like a pot's belly), the trapezium rule is a little **low**; if it bends **inwards**, a little high.
- **Simpson's rule:** (h/3)[1, 4, 2, 4, ..., 4, 1]: parabolas instead of lines. Even number of strips. Much more accurate.

## Checklist: tick when done

- [ ] Can explain, with a drawing, why a disc's volume is π[f(x)]² dx.
- [ ] Found the volume of y = √x spun from 0 to 4 (8π).
- [ ] Proved the volume of a cone and of a sphere.
- [ ] Used the trapezium rule by hand on e^(−x²), with 4 strips.
- [ ] Found the matka's volume from measurements (about 14 litres).
- [ ] Ran `trapezium.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Make a table first.** For the trapezium rule, always write the x-values and y-values in a table, then mark the two **ends** and the **middles** in different colours. Add the middles, double them, add the ends, multiply by h/2. A table turns a long, error-prone sum into a neat, checkable one.

## Study tip

**Measure a pot.** Find a round pot, jug or bottle at home. Measure round it with a tape (or string and a ruler) every 2 or 3 cm from the bottom to the top. Turn each circumference into a radius (÷ 2π), then into an area (πr²). Use the trapezium rule to find its volume. Then fill it with water, using a measuring jug, and see how close you were.

---

## Revision questions

1. Find the volume when y = x is spun round the x-axis from x = 0 to x = 3. (Which shape is it? Check with ⅓πr²h.)
2. Find the volume when y = x² is spun round the x-axis from x = 0 to x = 1.
3. Find the volume when y = 2√x is spun round the x-axis from x = 0 to x = 2.
4. Find the volume when y = eˣ is spun round the x-axis from x = 0 to x = 1. (Exact, and to 2 d.p.)
5. Use the trapezium rule with 4 strips to estimate ∫₀² x³ dx. Compare with the exact value. Is it too big or too small? Why?
6. Use the trapezium rule with 4 strips to estimate ∫₁³ (1/x) dx. Compare with ln 3.
7. A bucket is measured every 10 cm from the bottom to the top (30 cm). Its radii are 10, 12, 14, 16 cm. Estimate its volume in litres, with the trapezium rule on πr².

## Homework

1. **The potter.** If you can, watch a potter (or a video of one) at the wheel. Notice: the hands make only the edge; the wheel makes it round. Sketch one pot's edge curve on graph paper.
2. **Your own pot** (see the study tip). Write down your measurements, your trapezium estimate, and the real volume.

---

## Connections: how today links to everything else

- **Week 3:** the circle (the sphere's edge). **Week 5:** circumference 2πr.
- **Week 11:** Uncle's cone-shaped tank, which used ⅓πr²h, now proved. **Week 12:** ∫ e^(−x²) dx has no formula.
- **Week 13:** Riemann sums (rectangles), now improved to trapezia; Baba's field.
- **Yesterday:** areas between curves. Today: volumes, with the same "add up thin slices" idea.
- **Programming Week 14:** testing with assert; raising and catching errors.
- **Statistics:** the bell curve, e^(−x²). **Engineering:** the volumes of tanks, pipes and dams are found this way.

## End of Calculus, Chapter 67

That evening, Zarak told Bibi: "About fourteen litres. Not fifteen."

Bibi nodded, as if she'd known all along. "He always says fifteen."

"But my method is a bit low. The pot curves outwards. Tomorrow I'll find a formula for the curve, and then I'll know exactly."

Bibi looked at the matka, and then at Zarak, and then she did something practical. She took the old matka, the cracked one, which held water still if you didn't fill it past the crack, and the big brass jug, which held exactly one litre (she knew, because she'd used it for milk for thirty years). And she began to fill the new pot, one jug at a time, counting under her breath.

Laila helped by counting louder.

At fourteen jugs, the water was just below the neck. Bibi added a little more, carefully, and a little more, until it reached the rim.

"Fourteen and a quarter," she said. "About."

Zarak wrote it down. Tomorrow, he'd see whether the formula agreed with the jug.

---

## A word for you before you sleep

Today the integral built solids: cones, balls, pots. And it learned to work from measurements alone, with the trapezium rule, when there is no formula at all. That's how most real engineering is done: by measuring, slicing, and adding up. The formulas are beautiful when we have them. When we don't, careful numbers still get us there.

---

## Notes (hard words explained)

- **[N1] Trapezium:** a four-sided shape with one pair of parallel sides.
- **[N2] Matka:** a large clay pot for keeping drinking water cool.
- **[N3] Kiln:** a very hot oven for baking clay pots and bricks.
- **[N4] Disc:** a thin, flat circle, like a coin.
- **[N5] Solid of revolution:** a 3D shape made by spinning a curve round a line.
- **[N6] Simpson's rule:** a way to estimate an integral using parabolas through the points; named after Thomas Simpson (1710–1761).
- **[N7] Paraboloid:** the 3D shape made by spinning a parabola.
- **[N8] Circumference:** the distance all the way round a circle: 2πr.
