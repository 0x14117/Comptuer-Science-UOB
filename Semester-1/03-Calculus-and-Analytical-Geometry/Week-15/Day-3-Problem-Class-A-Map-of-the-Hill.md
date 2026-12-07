# Calculus Week 15, Day 3: Problem Class: A Map of the Hill

**Type:** Problem class + lab
**Time:** about 1.5 hours
**You need:** your Calculus notebook, graph paper, a pencil, coloured pencils, a calculator (degree mode for angles), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** vectors: arrows, components, adding, the river crossing, and the dot product.
- **Today:** a **function of two variables** **[N1]**: the height of the hill, which depends on how far **east** and how far **north** you are. Six problems: reading the hill, **contour lines**, slicing the hill, the **steepest way up**, why the terraces follow the hill, and how much earth is in it. Then a program that draws a map of the hill.
- **Tomorrow:** 20 practice problems on your own.

## Our story: The map with the wavy lines (Calculus, Chapter 73)

On Wednesday, Madam Shazia unrolled a large, soft, old map on her desk, and held the corners down with four board markers.

"Survey of Pakistan **[N2]**," she said. "Buner. Nineteen seventy-something. I used maps like this at Tarbela."

The class crowded round. It was covered in thin brown lines: wavy, closed loops, one inside another, like the rings of a cut tree, or the ripples when Shahzeb drops a stone in the pond.

"Contour lines," said Madam Shazia. "Every point on one line is at the **same height**. This one, 900 metres. The next, 920. Walk along a line, and you never go up or down."

Zarak found the river, and the road, and then, with a jump in his chest, the little cluster of squares that was his village. Behind it, the brown lines were close together. Very close.

"Where the lines are crowded, it's steep," said Madam Shazia, watching him. "Where they're far apart, it's gentle. One flat sheet of paper, and it shows you a whole hill."

Sana was tracing a line with her finger. "Madam, the height depends on **two** numbers. How far east, and how far north. It's a function, but with two inputs."

"Exactly. h(x, y). Your first function of two variables." Madam Shazia looked at Zarak. "And your question from Week 1. How steep is the path to the spring? You found 31 degrees, in Week 5. But steep in **which direction**? On a hill, every direction has its own steepness."

Zarak looked at the crowded lines behind his village, and thought of the terraces Baba's grandfather had built: long, curving steps of field around the hill, one above the other.

They curved exactly like the brown lines.

> **Big question for you:** A map is flat, but the hill isn't. With a few wavy lines, the map tells you the height of every point, and where it's steep, and which way water will run. What gets lost when you flatten something into a picture? And what does the picture show you that you couldn't see standing on the hill itself?

---

## How to work today

1. A function of two variables, h(x, y), takes **two** numbers in and gives **one** number out. Put both in, carefully, with brackets.
2. Choose your directions and write them down: **x = metres east** of the top, **y = metres north** of the top.
3. For a **contour**, set h equal to a number, and see what curve you get.
4. For a **slope** in one direction, keep the other variable **fixed**. Then it's an ordinary one-variable function, and you differentiate as usual.
5. Draw a map, with the contours, before you calculate. Mark the points you're asked about.

**Our hill today** (a smooth model of the real one):

**h(x, y) = 100 − (x² + 2y²)/400** metres

The top is at (0, 0). The **spring** is at (0, 80). The **house** is at (120, 80). Baba's model isn't exact, any more than a map is, but it's close enough to think with.

---

## Worked problem 1: Reading the hill

**Problem:** Find the height of the top, the spring and the house. How far does Zarak climb from the house to the spring?

**Top (0, 0):** h = 100 − (0 + 0)/400 = **100 m**.

**Spring (0, 80):** h = 100 − (0 + 2 × 6400)/400 = 100 − 12 800/400 = 100 − 32 = **68 m**.

**House (120, 80):** h = 100 − (14 400 + 2 × 6400)/400 = 100 − (14 400 + 12 800)/400 = 100 − 27 200/400 = 100 − 68 = **32 m**.

**Climb:** 68 − 32 = **36 m** up. The spring is 120 m due **west** of the house (same y, x from 120 to 0).

**Check:** the top is the highest point, because x² + 2y² is never negative, so h is never more than 100. ✓

---

## Worked problem 2: Contour lines

**Problem:** Find the contour lines h = 20, 40, 60 and 80. What shape are they? Draw them.

**Step 1: set h = c.**

100 − (x² + 2y²)/400 = c
(x² + 2y²)/400 = 100 − c
**x² + 2y² = 400(100 − c)**

**Step 2: recognise the shape.** x² + 2y² = a number is an **ellipse** **[N3]** (Week 3: conics), centred at the top. Where does it cross the axes?

- On the x-axis (y = 0): x² = 400(100 − c), so x = ±√(400(100 − c)).
- On the y-axis (x = 0): 2y² = 400(100 − c), so y = ±√(200(100 − c)).

| Height c | x² + 2y² = | crosses x-axis at ± | crosses y-axis at ± |
|---|---|---|---|
| 80 m | 8 000 | 89.4 m | 63.2 m |
| 60 m | 16 000 | 126.5 m | 89.4 m |
| 40 m | 24 000 | 154.9 m | 109.5 m |
| 20 m | 32 000 | 178.9 m | 126.5 m |

**Step 3: draw them.** Four ellipses, one inside another, each wider east–west than north–south.

**Step 4: read the picture.**

- Going **north** from the top, you reach the 20 m contour after 126.5 m. Going **east**, after 178.9 m. The same 80 m drop, in a shorter distance: **north–south is steeper**.
- The gaps between contours get **smaller** as you go out: 89.4 → 126.5 → 154.9 → 178.9 m along the x-axis (gaps 37.1, 28.4, 24.0). The hill gets **steeper** as you go down. Its top is a gentle dome.

**Check:** the house is at 32 m, between the 20 and 40 contours. 120² + 2 × 80² = 27 200, between 24 000 and 32 000. ✓

---

## Worked problem 3: Slicing the hill: slopes east and north

**Problem:** How steep is the hill at the house, going **east–west**? And going **north–south**? Give each as a gradient **[N4]** and an angle.

**East–west:** walk along the line y = 80 (keep y **fixed**). Then

h = 100 − (x² + 2 × 6400)/400 = 100 − 32 − x²/400 = **68 − x²/400**

That's an ordinary function of x: a slice through the hill, like cutting a loaf of bread. Differentiate (Week 9):

dh/dx = −2x/400 = **−x/200**

At the house, x = 120: −120/200 = **−0.6**. Going **east**, the ground falls 0.6 m for every metre. Going **west** (towards the spring), it **rises** 0.6 m per metre.

Angle: tan⁻¹(0.6) = **31.0°**. Zarak's 31 degrees, from Week 5! The path to the spring goes west, and just above the house, between the boulders, it's 0.6.

**North–south:** keep x = 120 **fixed**, and let y change:

h = 100 − (14 400 + 2y²)/400 = 64 − y²/200

dh/dy = −2y/200 = **−y/100**

At y = 80: **−0.8**. Going **south** (towards the top), it rises 0.8 m per metre. Angle: tan⁻¹(0.8) = **38.7°**. Steeper than the path!

These two slopes have a name: **partial derivatives** **[N5]**, written ∂h/∂x and ∂h/∂y. "Partial", because each one only looks in **one** direction. To find one, you treat the other variable as a constant:

- ∂h/∂x = −2x/400 = **−x/200** (y is a constant, so 2y²/400 differentiates to 0)
- ∂h/∂y = −4y/400 = **−y/100** (x is a constant)

**Check (Week 7):** h at (121, 80) = 68 − 14 641/400 = 31.3975. h at (120, 80) = 32. Rise over run: (31.3975 − 32)/1 = −0.6025. Close to −0.6. ✓

---

## Worked problem 4: The steepest way up

**Problem:** At the house, which direction is **steepest** uphill, and how steep is it?

**Step 1: the gradient vector.** Put the two partial derivatives together into a vector (yesterday's lesson!):

**∇h** = ⟨∂h/∂x, ∂h/∂y⟩ = ⟨−0.6, −0.8⟩

(The symbol ∇ **[N6]** is called "del" or "nabla".)

**Step 2: the slope in any direction.** Here's a fact you'll prove in Semester 2: if **u** is a **unit** vector pointing the way you walk, the slope in that direction is

**slope = ∇h · u**

Check it with the directions we know:

- West, **u** = ⟨−1, 0⟩: ⟨−0.6, −0.8⟩ · ⟨−1, 0⟩ = 0.6 + 0 = **0.6**. ✓ (Problem 3.)
- South, **u** = ⟨0, −1⟩: 0 + 0.8 = **0.8**. ✓

**Step 3: the steepest.** By the dot product, ∇h · **u** = |∇h| × |**u**| × cos θ = |∇h| cos θ, where θ is the angle between **u** and ∇h. This is biggest when cos θ = 1, that is, θ = 0: when you walk **in the direction of ∇h**.

- Steepest direction: along ⟨−0.6, −0.8⟩: 0.6 west and 0.8 south for each metre. Surprise: that is **not** straight at the top! From (120, 80), the top is along ⟨−120, −80⟩, which is the direction ⟨−3, −2⟩, but ∇h is ⟨−3, −4⟩. The steepest way turns more to the **south**, because the hill is steeper north–south (Problem 2). On an oval hill, the steepest way up doesn't aim at the top. (Practice problem D20 measures how much steepness you lose by aiming at the top.)
- Steepest slope: |∇h| = √(0.36 + 0.64) = √1 = **1**. A gradient of 1: **45°**.

So: the path, going west, is 31°. Straight south is 38.7°. Along ∇h it is **45°**, the steepest of all.

> 💭 **Pause and think:** Goats go straight up. People zigzag. Why? (A zigzag path doesn't point at ∇h. What does that do to cos θ?)

---

## Worked problem 5: Why the terraces follow the hill

**Problem:** At the house, which direction is **level** (slope 0)? What does this have to do with terraced fields?

**Step 1:** we want ∇h · **u** = 0. By yesterday's lesson, that means **u** is **perpendicular** to ∇h = ⟨−0.6, −0.8⟩.

**Step 2:** swap the components and change one sign: **u** = ⟨0.8, −0.6⟩. Check: (−0.6)(0.8) + (−0.8)(−0.6) = −0.48 + 0.48 = **0**. ✓ It's a unit vector too: √(0.64 + 0.36) = 1. ✓

So walking 0.8 east and 0.6 south (or the opposite way, 0.8 west and 0.6 north) is **level**. That direction runs **along the contour** through the house.

**Step 3: the terraces.** A terrace **[N7]** is a flat step of field. If it ran **downhill**, rainwater would rush along it and wash the soil away. If it runs **along the contour**, the water has nowhere to run: it stands, and soaks in. So the terraces follow the contours, and the contours are always **perpendicular** to the steepest direction.

Baba's grandfather never heard of ∇h. He built every wall level, by eye and by water, and the walls came out as contour lines.

**Check:** at the house, x² + 2y² = 27 200. Take a small step along ⟨0.8, −0.6⟩, to (120.8, 79.4): 14 592.64 + 2 × 6304.36 = 27 201.36. Almost exactly the same: still (very nearly) on the 32 m contour. ✓

---

## Worked problem 6: How much earth is in the hill?

**Problem:** Find the volume of the hill above the 0 m level.

**Step 1: slice it flat.** Last week, we sliced pots into discs. Slice the hill **horizontally**, into thin layers of thickness dh. At height h, the slice is the contour: an ellipse with half-widths

a = √(400(100 − h)) and b = √(200(100 − h)) (from Problem 2).

**Step 2: the area of a slice.** An ellipse is a circle stretched in one direction, and its area is **πab** (a circle is the case a = b = r: πr²).

ab = √(400(100 − h)) × √(200(100 − h)) = √(80 000) × (100 − h) = 200√2 (100 − h)

So the slice's area is **A(h) = 200√2 π (100 − h)**.

**Step 3: add up the slices (Week 14):**

V = ∫₀¹⁰⁰ A(h) dh = 200√2 π ∫₀¹⁰⁰ (100 − h) dh
= 200√2 π [100h − h²/2]₀¹⁰⁰
= 200√2 π (10 000 − 5 000)
= 200√2 π × 5000
= 1 000 000 √2 π
≈ **4 443 000 m³**

About four and a half million cubic metres. Chacha Rehmat's mill basket (Week 14) held about 30 litres, 0.03 m³. That's nearly 150 million baskets.

**Check:** a cone with the same base and height would hold ⅓ × base × height. The base is the h = 0 ellipse: a = 200, b = 141.4, area π × 200 × 141.4 = 88 858 m². Cone: ⅓ × 88 858 × 100 = 2 962 000 m³. Our dome bulges out more than a cone, so it should hold more: 4 443 000 > 2 962 000. ✓ (In fact, exactly 1.5 times: a dome like this always holds half its "box", where a cone holds a third.)

---

## Maths lab: Draw a map of the hill (Programming Week 15: decomposition)

Today's program draws a **contour map** of the hill on the screen, with digits: 0 for heights 0–19 m, 1 for 20–39 m, and so on. Each band of the same digit sits between two contour lines. Then it measures the slopes at three places, with tiny steps, like Week 7.

Type it and save it as `hill_map.py`:

```python
# hill_map.py
# A map of the hill: height h(x, y), contours, and slopes.
# x = metres east of the top, y = metres north of the top.
import math

def height(x, y):
    return 100 - (x ** 2 + 2 * y ** 2) / 400

def slope_east(x, y):
    # a tiny step east and west, y kept fixed (Week 7: rise over run)
    step = 0.001
    return (height(x + step, y) - height(x - step, y)) / (2 * step)

def slope_north(x, y):
    # a tiny step north and south, x kept fixed
    step = 0.001
    return (height(x, y + step) - height(x, y - step)) / (2 * step)

def map_symbol(h):
    if h < 0:
        return "."                     # below the valley floor: off the hill
    return str(int(h // 20))           # 0 for 0-19 m, 1 for 20-39 m, ...

def draw_map():
    for y in range(140, -141, -20):    # north at the top of the screen
        row = ""
        for x in range(-200, 201, 10):
            if x == 120 and y == 80:
                row = row + "H"        # the house
            elif x == 0 and y == 80:
                row = row + "S"        # the spring
            else:
                row = row + map_symbol(height(x, y))
        print(row)

draw_map()
print()
for name, x, y in [("Top", 0, 0), ("Spring", 0, 80), ("House", 120, 80)]:
    e = slope_east(x, y)
    n = slope_north(x, y)
    steep = math.sqrt(e ** 2 + n ** 2)
    print(f"{name:7} height {height(x, y):6.1f} m   east {e:6.3f}"
          f"   north {n:6.3f}   steepest {steep:5.3f}")
```

You should see:

```
..................00000..................
..........000001111111111100000..........
......00001111222222222222211110000......
....0001112222233333S33333222221H1000....
..0001112223333333444443333333222111000..
.000112223333344444444444443333322211000.
.001122233334444444444444444433332221100.
00011222333344444444544444444333322211000
.001122233334444444444444444433332221100.
.000112223333344444444444443333322211000.
..0001112223333333444443333333222111000..
....000111222223333333333322222111000....
......00001111222222222222211110000......
..........000001111111111100000..........
..................00000..................

Top     height  100.0 m   east  0.000   north  0.000   steepest 0.000
Spring  height   68.0 m   east  0.000   north -0.800   steepest 0.800
House   height   32.0 m   east -0.600   north -0.800   steepest 1.000
```

Look at the map: the bands are **ellipses**, wider east–west, just as Problem 2 said. The single 5 in the middle is the top (100 m). The house H sits in the band of 1s (20–39 m), and the spring S in the 3s (60–79 m). And the numbers at the bottom match Problems 3 and 4: east −0.6, north −0.8, steepest 1.

Notes:

- The program is **decomposed**: `height` knows the hill, `slope_east` and `slope_north` know only how to measure, `map_symbol` knows only how to draw one point, and `draw_map` puts it all together. Change the hill, and only `height` changes.
- The slopes use a step **both ways**, (h(x + s) − h(x − s))/(2s). That's more accurate than one step forward, for the same reason Simpson beats the trapezium: the errors on each side cancel.
- The screen squashes the map: each character is 10 m across but 20 m tall. So the ellipses look rounder than they are.

**Answer in your notebook:**

1. Change `height` to a **different** hill: `return 100 - (x ** 2 + y ** 2) / 400`. What shape are the contours now? Which direction is steepest at the house?
2. A **ridge**: try `return 100 - x ** 2 / 400 - abs(y) / 2`. Describe the shape. Where would you build a path to the top?
3. Add a function `slope_towards(x, y, u)`, where `u` is a unit vector `[ux, uy]`, that returns `slope_east(x, y) * ux + slope_north(x, y) * uy` (that's ∇h · **u**). Check that at the house it gives 0.6 for west `[-1, 0]` and 0 along the contour `[0.8, -0.6]`.

### Lab self-mark (out of 10)

| What | Marks |
|---|---|
| `hill_map.py` runs and gives the map and the numbers above | 3 |
| Question 1: the round hill, contours described, steepest direction found | 2 |
| Question 2: the ridge, described, with a sensible path | 2 |
| Question 3: `slope_towards`, with both checks | 3 |
| **Total** | **10** |

---

## Checklist: tick when done

- [ ] Found the heights of the top, the spring and the house.
- [ ] Found and drew the contours at 20, 40, 60 and 80 m.
- [ ] Found ∂h/∂x and ∂h/∂y, and the slopes at the house (31° and 38.7°).
- [ ] Found the steepest direction (the gradient) and its slope (45°).
- [ ] Explained why the terraces follow the contours.
- [ ] Found the volume of the hill, and checked it against a cone.
- [ ] Ran `hill_map.py`, answered the questions, and marked my lab.

## Skill tip

**Freeze one, move the other.** Every question about a function of two variables starts the same way: freeze one variable (treat it like a number, such as 80), and the function becomes an ordinary function of the other. Then you can use everything you already know: differentiate it, sketch it, find its maximum. A hard 3D problem becomes two easy 2D ones.

## Study tip

**Read a real map.** Find a contour map of Buner (search "Buner topographic map", or ask at the college library for a Survey of Pakistan sheet). Find your village. Where are the lines crowded? Is the path you walk every day steep or gentle on the map? Does the river run across the contours, or along them? (Water always runs **across** them: the steepest way down.)

---

## Connections: how today links to everything else

- **Week 1:** the big question, "how steep is the path to the spring?" Now: steep in **every** direction.
- **Week 3:** the ellipse, now as a contour line **[N8]**. **Week 5:** tan⁻¹ of a gradient gives an angle: 31° again.
- **Week 7 and 9:** the derivative, now partial. **Week 14:** volume by slices, now horizontal ones.
- **Yesterday:** vectors and the dot product, which find the slope in any direction, and the level direction (dot product 0).
- **Programming Week 15:** decomposition: one function knows the hill, others measure and draw.
- **Semester 2 and later:** **multivariable calculus**. And in computer science: **machine learning** trains a program by walking **downhill** on an error "hill" with millions of directions, always along −∇h. It's called **gradient descent**, and it's today's problem, in a million dimensions.

## End of Calculus, Chapter 73

On Saturday, Zarak walked up behind the house with Baba, to the terraces.

He stood on one terrace wall and looked along it. It curved away round the hill, perfectly level, and the next wall above curved with it, and the next.

"My grandfather built these," said Baba. "His father too. With a bowl of water to check the level. If the water ran, the wall was wrong."

"They're contour lines," said Zarak. "Exactly. Every wall is a line of the same height. And the steepest way up is always at right angles to them."

He pointed. Straight up the hill, across every wall, perpendicular to each one.

Kali, who had followed them, went exactly that way: straight up, wall after wall, at forty-five degrees, without a single zigzag.

"She doesn't know any maths," said Baba.

"She's doing gradient ascent," said Zarak.

Baba looked at him. Then at Kali, now a small black shape far above them, on the highest terrace, eating something she shouldn't.

"Of course she is," said Baba.

---

## A word for you before you sleep

Today a function grew a second input, and a curve became a hill. You found its contours, its slopes in every direction, the steepest way up, and its volume, using almost everything from this whole semester: ellipses, tan⁻¹, derivatives, vectors, the dot product and slicing integrals. That's what the last weeks of a course feel like: everything you've learned, working together. Tomorrow, practise it all.

---

## Notes (hard words explained)

- **[N1] Function of two variables:** a rule that takes two numbers in and gives one number out, like h(x, y).
- **[N2] Survey of Pakistan:** the government department that makes official maps of the country.
- **[N3] Area of an ellipse:** πab, where a and b are the half-widths. You'll prove it in Semester 2, by integration.
- **[N4] Gradient (vector):** ∇h. It points in the steepest uphill direction, and its length is the steepest slope.
- **[N5] Partial derivative:** the slope of a function of two (or more) variables in one direction only, found by treating the other variables as constants. Written with a curly d: ∂h/∂x.
- **[N6] ∇ (del or nabla):** the symbol for the gradient vector, ⟨∂h/∂x, ∂h/∂y⟩. "Nabla" is an old word for a harp, which has this shape.
- **[N7] Terrace:** a flat step cut into a hillside, for farming.
- **[N8] Contour line:** a line on a map joining points at the same height.
