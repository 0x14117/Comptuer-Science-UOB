# Calculus Week 5, Day 1: Trigonometry

**Type:** Lecture 1
**Time:** about 1 hour
**You need:** your Calculus notebook, squared paper, a pencil, a ruler, a protractor if you have one, a scientific calculator (or Thonny)

---

## Yesterday, today, tomorrow

- **Last week:** functions: f(x), domain and range, composites, inverses, transformations.
- **Today:** **trigonometry**: angles in degrees and **radians**; the three ratios **sine**, **cosine** and **tangent** in a right-angled triangle; finding heights and angles; the special angles; the **unit circle**; and the **graphs** of sin, cos and tan.
- **Tomorrow:** **exponential** functions (growth and decay) and their inverses, **logarithms**.

## Our story: Thirty-one degrees (Calculus, Chapter 21)

On Monday, before Madam Shazia could say anything, Imran put up his hand.

"Madam, the big rock is twelve metres tall."

She raised her eyebrows, and they told her: Baba's stick, its shadow, the rock's shadow, the tape measure in three goes.

"Good," said Madam Shazia, and she looked genuinely pleased. "Then you've already done trigonometry. You just didn't have the word." She drew a right-angled triangle on the board: the stick standing straight up, its shadow along the ground, and a slanting line from the top of the stick to the tip of the shadow: the sun's ray. "The sun's ray makes an **angle** with the ground. Every stick, every rock, every tree, at the same moment, has the same angle. That's why the shadows all had the same ratio. **Trigonometry** is the maths of that angle, and the ratios of the sides."

Zarak was looking at his notebook, at the path profile from Week 3. "Madam. The steepest part of the path, between the boulders. Its gradient is 0.6. Is that an angle too?"

"It's a ratio: rise over run. And every ratio like that has an angle. Let's find it." She showed them how. A minute later, the class had the answer.

**Thirty-one degrees.**

Zarak frowned. Thirty-one degrees didn't sound steep at all. A third of a right angle. When he climbed between the boulders, it felt like the path went nearly straight up.

That evening he told Baba. Baba laughed for a long time.

"Thirty-one," he said, wiping his eyes. "Fifty years my knees have been complaining about thirty-one degrees." He shook his head. "Don't tell them. They'll be ashamed."

> **Big question for you:** The path felt almost vertical to Zarak, but measured only 31°. Our feelings about size, steepness, time and danger are often very different from the measured numbers. Why do you think that is? When is it better to trust the feeling, and when the number?

---

## Today's goals

1. Measure angles in **degrees** and **radians**, and change between them.
2. Use **sine**, **cosine** and **tangent** in a right-angled triangle to find sides and angles.
3. Know the exact values for 30°, 45° and 60°.
4. Use the **unit circle** to define sin and cos for **any** angle.
5. Draw and describe the graphs of sin, cos and tan.
6. Use the identity **sin²θ + cos²θ = 1**.

---

## Part 1: Angles: degrees and radians

You know **degrees**: a full turn is 360°, a right angle is 90°, a straight line is 180°. (Why 360? The ancient Babylonians chose it, probably because a year is about 360 days, and 360 divides by almost everything.)

In calculus, we use another unit: the **radian** **[N1]**. It isn't chosen by people; it comes from the circle itself.

**One radian** is the angle you get when you walk around the edge of a circle a distance **equal to its radius**.

```
             . - ~ ~ - .
          .'      arc    '.
         /   length = r    \
        |        /           |
        |   r  /  1 radian   |
        |    /_______________|
        |   centre    r      |
         \                  /
          '.              .'
             ' - ~ ~ - '
```

The whole way around a circle is 2πr (the circumference), which is 2π radii. So a full turn is **2π radians**.

```
360° = 2π radians       so       180° = π radians
```

**To change:** degrees → radians: × π/180. Radians → degrees: × 180/π.

| Degrees | 0° | 30° | 45° | 60° | 90° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|---|
| Radians | 0 | π/6 | π/4 | π/3 | π/2 | π | 3π/2 | 2π |

### Worked example 1

(a) Change 120° to radians. (b) Change 3π/4 radians to degrees. (c) How long is the arc cut off by an angle of π/3 in a circle of radius 10 m?

```
(a) 120 × π/180 = 120π/180 = 2π/3          (simplify: divide by 60)

(b) 3π/4 × 180/π = 3 × 180/4 = 540/4 = 135°   (the π's cancel)

(c) Arc length s = r × θ   (θ in radians: this is why radians are so useful!)
    s = 10 × π/3 = 10π/3 ≈ 10.47 m
```

**Why calculus prefers radians:** with radians, the formulas for derivatives of sin and cos (Week 10) come out simple, with no messy 180's. For now, just get used to them.

---

## Part 2: Sine, cosine and tangent in a right-angled triangle

Take a right-angled triangle, and pick one of the other angles. Call it **θ** (the Greek letter "theta"). Name the sides **from θ's point of view**:

```
                 /|
                / |
  hypotenuse   /  |  opposite
   (longest)  /   |  (across from θ)
             /    |
            / θ   |
           /______|
           adjacent
          (next to θ)
```

The three **trigonometric ratios** **[N2]** are:

```
sin θ = opposite / hypotenuse
cos θ = adjacent / hypotenuse
tan θ = opposite / adjacent
```

A way to remember: **SOH CAH TOA** (say "soh-kah-toe-ah"): **S**in = **O**pp/**H**yp, **C**os = **A**dj/**H**yp, **T**an = **O**pp/**A**dj.

**Look at tan:** opposite/adjacent is **rise/run**. **tan θ is the gradient!** A line at angle θ to the ground has gradient tan θ.

### Worked example 2

In a 3-4-5 triangle, θ is the angle opposite the side of 3. Find sin θ, cos θ and tan θ.

```
opposite = 3,  adjacent = 4,  hypotenuse = 5

sin θ = 3/5 = 0.6
cos θ = 4/5 = 0.8
tan θ = 3/4 = 0.75
```

### Using a calculator

To find sin, cos or tan of an angle, use a scientific calculator. **Check it's in degree mode** (look for a small "D" or "DEG" on the screen) when the angle is in degrees.

To go backwards, from a ratio to the angle, use the **inverse** buttons: **sin⁻¹**, **cos⁻¹**, **tan⁻¹** (usually the SHIFT key, then sin, cos or tan). These are inverse functions (Week 4!).

> **In Python:** Python keeps these in a toolbox called `math`. In Thonny's Shell, type `import math` first (it opens the toolbox; you'll learn more about `import` later). Python always uses radians, so change degrees with `math.radians()`:
> - `math.sin(math.radians(30))` gives `0.49999999999999994` (that's 0.5)
> - `math.degrees(math.atan(0.6))` gives `30.96...` (`atan` is tan⁻¹)

### Worked example 3: the height from a shadow

Baba's stick is 1.5 m tall and its shadow is 1.2 m. (a) Find the angle of the sun above the ground. (b) At the same moment, the rock's shadow is 9.6 m. Find its height using tan.

```
(a) For the stick: opposite = 1.5 (height), adjacent = 1.2 (shadow)
    tan θ = 1.5/1.2 = 1.25
    θ = tan⁻¹(1.25) ≈ 51.3°

(b) For the rock: same angle, adjacent = 9.6, opposite = h
    tan θ = h/9.6
    h = 9.6 × tan θ          (multiply both sides by 9.6)
      = 9.6 × 1.25
      = 12 m
```

The same 12 m the children found with ratios. Trigonometry is just ratios with names.

### Worked example 4: a side from an angle

A 5 m ladder leans against a wall, making an angle of 60° with the ground. How high up the wall does it reach?

```
The ladder is the hypotenuse (5). The height is opposite the 60° angle.
Opposite and hypotenuse: use SIN.

sin 60° = h/5
h = 5 × sin 60°
  = 5 × 0.866...
  ≈ 4.33 m
```

### Worked example 5: an angle from the sides (the path)

The steepest section of Baba's path has a gradient of 0.6. What angle does it make with the flat?

```
gradient = rise/run = opposite/adjacent = tan θ
tan θ = 0.6
θ = tan⁻¹(0.6) ≈ 31.0°
```

And the other sections: gradient 0.15 → 8.5°; 0.25 → 14.0°; 0.2 → 11.3°. The average for the whole path, 0.2625 → 14.7°.

---

## Part 3: The special angles

For 30°, 45° and 60°, we can find **exact** values, without a calculator, from two simple triangles.

**45°:** take a square with sides 1 and cut it along the diagonal. You get a triangle with angles 45°, 45°, 90°, sides 1 and 1, and hypotenuse √2 (Pythagoras).

**30° and 60°:** take a triangle with all sides 2 (equilateral: all angles 60°), and cut it in half down the middle. You get a triangle with angles 30°, 60°, 90°: hypotenuse 2, bottom 1, height √3 (Pythagoras: √(4 − 1)).

```
     45°                          30°
     |\                           |\
     | \                          | \
   1 |  \ √2                   √3 |  \ 2
     |   \                        |   \
     |____\ 45°                   |____\ 60°
       1                            1
```

| θ | sin θ | cos θ | tan θ |
|---|---|---|---|
| 30° (π/6) | 1/2 | √3/2 | 1/√3 |
| 45° (π/4) | 1/√2 = √2/2 | 1/√2 = √2/2 | 1 |
| 60° (π/3) | √3/2 | 1/2 | √3 |

**Read them from the triangles,** don't just memorise the table: e.g. sin 60° = opposite/hypotenuse = √3/2 (in the second triangle, the side opposite 60° is √3).

**Notice:** tan 45° = 1. A slope of 45° has gradient 1: one up for one across. And sin 30° = cos 60°: the sine of an angle is the cosine of the **other** angle.

---

## Part 4: The unit circle: sin and cos for any angle

SOH CAH TOA only works for angles less than 90° (inside a right-angled triangle). But in calculus we need sin and cos of **any** angle: 150°, 300°, even −45°. Here's how.

Draw a circle with radius 1, centred at the origin: the **unit circle** **[N3]**. Start at the point (1, 0). Turn **anticlockwise** by angle θ, around the circle. You arrive at a point P.

```
                  y
                  |
              . - + - .
           .'     |  P • '.
          /       | /|     \
         |        |/ |sinθ  |
  -------+--------O--+------+------ x
         |        cosθ      | (1, 0)
          \       |        /
           '.     |      .'
              ' - + - '
                  |
```

**Define:** **cos θ = the x-coordinate of P**, and **sin θ = the y-coordinate of P**.

For angles under 90°, this agrees with SOH CAH TOA (the hypotenuse is 1, so sin θ = opposite/1, cos θ = adjacent/1). But now it works for **every** angle:

- At θ = 90°, P is at (0, 1): cos 90° = 0, sin 90° = 1.
- At θ = 180°, P is at (−1, 0): cos 180° = −1, sin 180° = 0.
- At θ = 270°, P is at (0, −1): cos 270° = 0, sin 270° = −1.
- At θ = 360°, you're back at the start: same as 0°.

**Signs in the four quadrants** (from the signs of x and y):

| Quadrant | Angles | sin | cos | tan |
|---|---|---|---|---|
| I | 0° to 90° | + | + | + |
| II | 90° to 180° | + | − | − |
| III | 180° to 270° | − | − | + |
| IV | 270° to 360° | − | + | − |

### Worked example 6

Find the exact values of (a) sin 150° (b) cos 120° (c) tan 135°.

```
(a) 150° is in quadrant II, 30° short of 180°. Its "reference angle" is 30°.
    sin is + in quadrant II.
    sin 150° = +sin 30° = 1/2

(b) 120° is in quadrant II, 60° short of 180°. Reference angle 60°.
    cos is − in quadrant II.
    cos 120° = −cos 60° = −1/2

(c) 135° is in quadrant II, 45° short of 180°. Reference angle 45°.
    tan is − in quadrant II.
    tan 135° = −tan 45° = −1
```

**Check in Python:** `math.sin(math.radians(150))` gives 0.49999999999999994 ✓.

### The most important identity

P is on a circle of radius 1, so its distance from the origin is 1. By Pythagoras: x² + y² = 1. But x = cos θ and y = sin θ. So:

```
sin²θ + cos²θ = 1          (for every angle θ)
```

(sin²θ means (sin θ)².) And also: **tan θ = sin θ / cos θ** (opposite/adjacent = (y)/(x)).

---

## Part 5: The graphs of sin, cos and tan

Let P go round and round the unit circle. Its height, sin θ, goes up to 1, down through 0 to −1, back up to 0, and then **repeats**. Drawn as a graph against θ, it makes a **wave**.

```
  y = sin x
   1 +        . - .                          . - .
     |     .'       '.                    .'
     |   .'           '.                .'
   0 +--'---------------'.------------.'-------------> x
     0       π/2        π '.  3π/2  .' 2π
     |                       '.   .'
  −1 +                         ' '
```

- The graph of **y = sin x** starts at 0, rises to 1 at π/2, falls to 0 at π, to −1 at 3π/2, and back to 0 at 2π.
- The graph of **y = cos x** is the **same wave**, moved left by π/2: it starts at 1. (Week 4: cos x = sin(x + π/2).)
- Both repeat every **2π**: this is called the **period** **[N4]**. Their **amplitude** **[N5]** (the height of the wave from the middle) is 1. Their range is **[−1, 1]**.
- **y = tan x** is different: it repeats every π, goes from −∞ to +∞ in each repeat, and has **vertical asymptotes** **[N6]** (lines it gets close to but never touches) where cos x = 0: at x = π/2, 3π/2, ... (You can't divide by zero.)

Functions that repeat are called **periodic** **[N7]**. They describe everything that goes round and round, or up and down: the seasons, the hours of daylight, the tides, sound, the electricity in the wires (50 times a second in Pakistan), and a swinging rope.

**In Desmos:** type `y = sin(x)`, `y = cos(x)` and `y = tan(x)`. Then try `y = 3sin(x)` (amplitude 3) and `y = sin(2x)` (period π: twice as fast).

> 💭 **Pause and think:** sin x and cos x are both functions (one output for each input), but are they one-to-one? Many different angles have sin = 0.5 (30°, 150°, 390°, ...). So how can tan⁻¹ or sin⁻¹ be an inverse? (Week 4: what did we do with x² to make it one-to-one?)

---

## Summary (read twice)

- **Radians:** 180° = π. Degrees → radians: × π/180. **Arc length** s = rθ (θ in radians).
- **SOH CAH TOA:** sin = opp/hyp; cos = adj/hyp; tan = opp/adj. **tan θ = gradient.**
- **Inverse ratios** (sin⁻¹, cos⁻¹, tan⁻¹) find angles from ratios.
- **Special angles:** from the half-square and half-equilateral triangles. sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1, sin 60° = √3/2.
- **Unit circle:** P at angle θ is (cos θ, sin θ). Signs by quadrant. Reference angles.
- **sin²θ + cos²θ = 1.** tan θ = sin θ / cos θ.
- **Graphs:** sin and cos are waves, period 2π, amplitude 1, range [−1, 1]. tan has period π and asymptotes.

---

## Checklist: tick when done

- [ ] Drew a circle and marked one radian with a piece of string as long as the radius.
- [ ] Did worked examples 1 to 6 myself, on paper, before looking at the working.
- [ ] Drew both special triangles, and read the table of exact values from them.
- [ ] Drew a unit circle (radius 5 cm = 1) and marked 30°, 90°, 150°, 210°, 270°.
- [ ] Drew y = sin x from a table of values (0, 30°, 60°, ..., 360°), or in Desmos.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Degree mode or radian mode?** The most common trigonometry mistake in exams is a calculator in the wrong mode. Before any trig question, press `sin 30`. If you get 0.5, you're in degrees. If you get −0.988..., you're in radians. It takes two seconds, and it can save a whole question.

## Study tip

**Draw the triangle every time.** Before choosing sin, cos or tan, draw the triangle, mark θ, and label the three sides "opp", "adj" and "hyp" **from θ's point of view**. Then look at which two sides you know or want, and the right ratio picks itself. Don't skip the drawing until you've done at least fifty.

---

## Revision questions

1. Change to radians: (a) 60° (b) 270° (c) 225°. Change to degrees: (d) π/6 (e) 5π/3 (f) 2 radians (to 1 d.p.)
2. In a right-angled triangle with sides 5, 12 and 13, θ is the angle opposite the side of 5. Find sin θ, cos θ and tan θ as fractions.
3. A tree casts a shadow of 14 m when the sun is 40° above the ground. How tall is the tree?
4. A road rises 12 m over 100 m across. What angle does it make with the flat?
5. Write down the exact values of: (a) sin 30° (b) cos 45° (c) tan 60° (d) cos 30°
6. Find the exact values of: (a) sin 210° (b) cos 300° (c) tan 225°
7. If sin θ = 3/5 and θ is between 90° and 180°, find cos θ and tan θ. (Use sin²θ + cos²θ = 1, and think about the sign.)

## Homework

1. **Measure an angle you can't reach.** Find a tall thing (a tree, a pole, a minaret). Stand a known distance d away from its foot. Estimate the angle θ up to its top (a protractor with a straw taped on it works well, or use a free "clinometer" app on a phone). Then height ≈ d × tan θ (plus your eye height). Compare with a shadow measurement if the sun's out.
2. **Daylight.** Look up (or ask at home) roughly when the sun rises and sets in Buner in June and in December. How many hours of daylight in each? We'll make a sine function from it in the problem class.

---

## Connections: how today links to everything else

- **Week 3:** Pythagoras (sin²θ + cos²θ = 1); gradient (= tan θ); the circle x² + y² = 1.
- **Week 4:** inverse functions (sin⁻¹, tan⁻¹); transformations (cos is sin moved left; 3 sin x is a stretch); periodic functions.
- **ICT:** sound and pictures (ICT Week 4) are stored using waves; computer graphics rotate shapes with sin and cos.
- **Week 10:** the derivatives of sin x and cos x: one of the most beautiful results in calculus.
- **Physics (Semester 2):** forces on slopes, waves, circular motion.

## End of Calculus, Chapter 21

The next morning, Zarak took a protractor up the path. At the bottom of the steep section, he lay down on the ground next to the flat rock, and looked up along the path between the boulders, and held the protractor up against the sky, squinting along its edge.

It said thirty degrees, or a little more. Thirty-one. The maths was right.

But lying there, with the path rising above him like a wall, he understood why it felt so steep. The path wasn't just thirty-one degrees. It was thirty-one degrees with a full water pot on your head, or a lamb in your arms, or with seventy years in your knees. The number was exactly right. It just didn't include Baba.

He wrote both in his notebook, one under the other.

*The steep section: 31.0°.*

*Baba: much steeper.*

Then he lay there a while longer, watching the clouds go over the top of the big rock, twelve metres up.

---

## A word for you before you sleep

Today you met a whole new family of functions, the ones that describe angles and turning and waves. sin and cos will come back again and again: in the derivative in Week 10, in physics next semester, and in every computer program that draws something turning on a screen. Don't worry if the unit circle feels strange today. Draw it a few times this week, and it will start to feel like home: a circle, a point going round, and two numbers that tell you where it is.

---

## Notes (hard words explained)

- **[N1] Radian:** the angle made when you walk along a circle's edge a distance equal to its radius. 180° = π radians.
- **[N2] Trigonometric ratios:** sine (sin), cosine (cos) and tangent (tan): ratios of the sides of a right-angled triangle.
- **[N3] Unit circle:** the circle of radius 1 centred at the origin. The point at angle θ is (cos θ, sin θ).
- **[N4] Period:** how often a repeating function repeats. sin and cos have period 2π.
- **[N5] Amplitude:** the height of a wave above its middle line.
- **[N6] Asymptote:** a line that a graph gets closer and closer to, but never touches.
- **[N7] Periodic function:** a function that repeats the same pattern over and over.
- **θ (theta):** a Greek letter often used for angles.
- **Protractor:** a half-circle of clear plastic, marked in degrees, for measuring angles.
- **Clinometer:** a tool (or phone app) for measuring an angle up or down from the flat.
