# Calculus Week 15, Day 2: Vectors

**Type:** Lecture 2
**Time:** about 1 hour 15 minutes
**You need:** your Calculus notebook, graph paper, a pencil, a ruler, a protractor, a calculator (**degree mode** today), Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** sequences and series: adding up for ever, and getting a finite answer.
- **Today:** **vectors**: quantities with a **size** and a **direction**. Arrows, **components** **[N1]**, **length**, adding and scaling, the river crossing, and the **dot product**, which finds angles and work **[N2]**.
- **Tomorrow:** problem class: a **map of the hill**, where height depends on **two** numbers, not one.

## Our story: Which way, and how far? (Calculus, Chapter 72)

On Tuesday evening, Kali, the black goat with one white ear, didn't come home.

Faheem, who had brought the flock down, was upset. "She went up the slope behind the spring," he said. "I saw her. About two hundred metres north, along the stream. Then she turned east, along the terrace wall, maybe a hundred and fifty. Then she came back down the gully, south, about fifty. Then the light went, and I lost her."

Baba was already pulling on his chadar. "Two hundred north, one fifty east, fifty south," he said. "Zarak, you've got the fast legs. Which way?"

Zarak looked at the hillside, going dark. He could follow Faheem's path: up, along, down. Four hundred metres of walking. Or...

He crouched and drew in the dust with a stick. An arrow up, 200. From its tip, an arrow right, 150. From that tip, an arrow down, 50.

North 200, south 50: that's 150 north, all together. And 150 east.

"A hundred and fifty north and a hundred and fifty east," he said. "So straight towards the north-east. Halfway between north and east." Pythagoras, from Week 3: √(150² + 150²). "About two hundred and ten metres."

He went. Straight up the slope towards the north-east, counting his steps: about two hundred and eighty of them, which is about two hundred and ten metres.

Kali was standing in the gully, eating a thorn bush, completely unbothered.

When he got her home, Baba was impressed. "How did you know where she'd be?"

"I added up arrows," said Zarak.

Baba didn't ask any more. He'd learned, this year, that the answers took a long time.

> **Big question for you:** "Two hundred metres" doesn't tell you where Kali is. "Two hundred metres **north**" does. Some things need a size **and** a direction to make sense. What else in your life is like that? Is a direction a kind of number?

---

## Today's goals

1. Tell a **scalar** (just a size) from a **vector** (a size and a direction).
2. Write a vector in **components**, ⟨a, b⟩, and find its **length** and **direction**.
3. **Add**, **subtract** and **scale** vectors, by drawing and by components.
4. Solve the **river crossing**: where does the ferry land, and which way should it point?
5. Use the **dot product** to find the **angle** between two vectors, test for **perpendicular** **[N3]**, and find **work** done.
6. Take vectors into **3D**, and write a vector toolkit in Python, one small function at a time.

---

## Part 1: Scalars and vectors

Some quantities are just a number with a unit. Others need a direction too.

| Scalar (size only) | Vector (size and direction) |
|---|---|
| distance: 400 m | **displacement** **[N4]**: 400 m **east** |
| speed: 2 m/s | **velocity**: 2 m/s **across the river** |
| mass: 50 kg | **force**: 200 N **[N5]**, **30° above the road** |
| temperature, time, area, volume | wind, current, a push, a pull |

We draw a vector as an **arrow**: its **length** shows the size, and it **points** in the direction. Where you draw it doesn't matter: two arrows with the same length and direction are the **same vector**.

We write vectors in **bold**: **v**, or with an arrow on top when writing by hand: v⃗.

> 💭 **Pause and think:** Kali walked 400 m, but ended up only about 212 m from where she started. Which number is a distance, and which is the size of a displacement? Which one does Zarak need to find her?

---

## Part 2: Components, length and direction

Put the tail of the arrow at the origin. The tip lands at some point (a, b). Those two numbers are the vector's **components**:

**v** = ⟨a, b⟩: a across (east), b up (north).

### The length (magnitude)

The arrow is the long side of a right-angled triangle with sides a and b. By Pythagoras:

**|v| = √(a² + b²)**

The bars |v| mean "the length of **v**", like the absolute value: a size, never negative.

### The direction

The angle θ from the positive x-axis (east) has

**tan θ = b/a**

(and check which **quarter** the arrow points into, from the signs of a and b).

### Worked example 1: Laila's walk to school

Laila walks 400 m east, then 300 m north. Her displacement is **v** = ⟨400, 300⟩.

- Length: |**v**| = √(400² + 300²) = √(160 000 + 90 000) = √250 000 = **500 m**.
- Direction: tan θ = 300/400 = 0.75, so θ = tan⁻¹(0.75) = **36.87°** north of east.

So the school is 500 m away, at 36.87° north of east. A crow would fly 500 m; Laila walks 700.

### Going backwards: from length and angle to components

If **v** has length r and points at angle θ, then (Week 5: the unit circle)

**v = ⟨r cos θ, r sin θ⟩**

### Worked example 2: the wind

The wind blows at 10 m/s, at 30° north of east. Its components:

- east: 10 cos 30° = 10 × 0.8660 = **8.660 m/s**
- north: 10 sin 30° = 10 × 0.5 = **5 m/s**

So the wind is ⟨8.660, 5⟩. Check: √(8.660² + 5²) = √(75 + 25) = √100 = 10. ✓

---

## Part 3: Adding, subtracting and scaling

### Adding: tip to tail

To add **a** + **b**, draw **a**, then draw **b** starting at the **tip** of **a**. The sum goes from the tail of **a** to the tip of **b**. That's exactly what Zarak drew in the dust.

With components, it's easy: **add the matching components**.

**⟨a₁, a₂⟩ + ⟨b₁, b₂⟩ = ⟨a₁ + b₁, a₂ + b₂⟩**

### Worked example 3: finding Kali

Take east as x and north as y. Faheem's three arrows:

- 200 m north: ⟨0, 200⟩
- 150 m east: ⟨150, 0⟩
- 50 m south: ⟨0, −50⟩

Add them:

⟨0 + 150 + 0, 200 + 0 + (−50)⟩ = **⟨150, 150⟩**

- Distance: √(150² + 150²) = √45 000 = **212.13 m**.
- Direction: tan θ = 150/150 = 1, so θ = **45°**: exactly north-east.

Zarak walked 212 m instead of 400. The **order** doesn't matter either: east, then north, then south gives the same ⟨150, 150⟩. Vector addition is **commutative** **[N6]**, like ordinary addition.

### Scaling: multiplying by a number

**k⟨a, b⟩ = ⟨ka, kb⟩**

- 2**v** points the same way, twice as long.
- ½**v** points the same way, half as long.
- −**v** has the same length, and points the **opposite** way.

### Subtracting

**a** − **b** = **a** + (−**b**). With components: subtract the matching components.

A useful picture: **b** − **a** is the arrow **from the tip of a to the tip of b**. So the arrow from point P(1, 2) to point Q(7, 10) is

⟨7 − 1, 10 − 2⟩ = ⟨6, 8⟩, with length √(36 + 64) = 10.

That's the distance formula from Week 3, in a new coat.

### Unit vectors

A **unit vector** **[N7]** has length 1. It's a pure direction.

- **i** = ⟨1, 0⟩ points east, **j** **[N8]** = ⟨0, 1⟩ points north. So ⟨150, 150⟩ = 150**i** + 150**j**.
- To make a unit vector pointing the same way as **v**, divide by its length: **v**/|**v**|.

For Laila: ⟨400, 300⟩/500 = ⟨0.8, 0.6⟩. Check: √(0.64 + 0.36) = 1. ✓

> 💭 **Pause and think:** Can two vectors of lengths 3 and 4 add up to a vector of length 7? Of length 1? Of length 5? Of length 8? Draw arrows to decide. (What has this got to do with a triangle?)

---

## Part 4: The river crossing

Before the bridge was built, Baba crossed the Barandu **[N9]** on a wooden ferry. The ferryman rowed at 2 m/s, the river was 60 m wide, and the current flowed downstream at 1 m/s.

Take x **downstream** and y **across**.

### Worked example 4: rowing straight across

The ferryman points the boat straight across: his rowing velocity is ⟨0, 2⟩. The river adds ⟨1, 0⟩. The boat's real velocity is the **sum**:

⟨0, 2⟩ + ⟨1, 0⟩ = **⟨1, 2⟩**

- Real speed: √(1 + 4) = √5 = **2.236 m/s**. (Faster than he rows! The river helps a little.)
- Time to cross: only the **across** part gets him across: 60 ÷ 2 = **30 s**.
- Drift: in 30 s, the river carries him 30 × 1 = **30 m downstream**.

He lands 30 m below the steps, and has to walk back.

### Worked example 5: landing exactly opposite

To land opposite, the boat's real velocity must point **straight across**: its downstream part must be 0. So he must point **upstream** enough to cancel the current.

Let his rowing velocity be ⟨−1, b⟩ (1 m/s upstream, to cancel the river). Its length must still be 2 (he can't row faster):

√((−1)² + b²) = 2, so 1 + b² = 4, so b² = 3, so **b = √3 = 1.732 m/s**.

- Real velocity: ⟨−1, √3⟩ + ⟨1, 0⟩ = ⟨0, √3⟩: straight across. ✓
- Angle upstream: sin θ = 1/2 (opposite ÷ hypotenuse, in the triangle of his rowing arrow), so **θ = 30°** upstream of straight across.
- Time: 60 ÷ 1.732 = **34.64 s**.

So he lands exactly at the steps, but takes 4.64 seconds longer. That's the price of not drifting.

> 💭 **Pause and think:** What if the current were 2 m/s, as fast as he rows? Or 3 m/s? Can he still land opposite? (Try it: what would b have to be?)

---

## Part 5: The dot product

Here is a new way to multiply two vectors. It gives a **number**, not a vector.

**⟨a₁, a₂⟩ · ⟨b₁, b₂⟩ = a₁b₁ + a₂b₂**

Multiply matching components, and add. For example, ⟨3, 4⟩ · ⟨4, 3⟩ = 12 + 12 = 24.

Why would anyone want that? Because of this:

**a · b = |a| |b| cos θ**, where θ is the angle between them.

### Why it's true

First, two facts that are just algebra:

- **a · a** = a₁² + a₂² = |**a**|². (A vector dotted with itself is its length squared.)
- |**a** − **b**|² = (a₁ − b₁)² + (a₂ − b₂)² = (a₁² + a₂²) + (b₁² + b₂²) − 2(a₁b₁ + a₂b₂). Expand it and check!

So

**a · b = ( |a|² + |b|² − |a − b|² ) / 2**

The right-hand side uses only **lengths**: the three sides of the triangle made by **a**, **b** and **a** − **b**. If you turn the whole picture round, lengths don't change, so **a · b doesn't change either**.

So turn the picture until **a** points along the x-axis: **a** = ⟨|**a**|, 0⟩. Then **b**, at angle θ from it, is ⟨|**b**| cos θ, |**b**| sin θ⟩ (Part 2). Now

**a · b** = |**a**| × |**b**| cos θ + 0 × |**b**| sin θ = **|a| |b| cos θ**. ✓

### Finding an angle

Rearrange:

**cos θ = (a · b) / (|a| |b|)**

### Worked example 6: the angle between two paths

Two paths leave the spring: **a** = ⟨3, 4⟩ and **b** = ⟨4, 3⟩.

- **a** · **b** = 3×4 + 4×3 = 24.
- |**a**| = 5, |**b**| = 5.
- cos θ = 24/25 = 0.96, so θ = cos⁻¹(0.96) = **16.26°**.

### Perpendicular vectors

If θ = 90°, cos θ = 0, so **a · b = 0**. And the other way round:

**a and b are perpendicular exactly when a · b = 0** (and neither is zero).

### Worked example 7: is it square?

Mamu is checking a corner. One wall runs along ⟨2, 1⟩, the other along ⟨−1, 2⟩.

⟨2, 1⟩ · ⟨−1, 2⟩ = −2 + 2 = **0**. So the corner is a perfect right angle.

(Compare Week 3: slopes 1/2 and −2 multiply to −1. Same test, new clothes.)

### Worked example 8: pulling the brick cart

Zarak pulls a cart of bricks 50 m along a flat road, with a rope at 30° above the road, pulling with a force of 200 N. How much **work** does he do?

Only the part of the force **along the road** moves the cart. Work = force · displacement:

- Force: **F** = ⟨200 cos 30°, 200 sin 30°⟩ = ⟨173.2, 100⟩.
- Displacement: **d** = ⟨50, 0⟩.
- Work = **F** · **d** = 173.2 × 50 + 100 × 0 = **8660 J**.

Or with the other formula: |**F**| |**d**| cos 30° = 200 × 50 × 0.866 = 8660 J. ✓

The 100 N pulling **up** does no work on the road: it's perpendicular to the motion. If Zarak pulled flat, all 200 N would count: 10 000 J. Pulling at an angle wastes 13.4% of his effort, but it's easier on his back.

> 💭 **Pause and think:** When is the dot product **negative**? What does that mean for the angle, and for work? (Think of pushing against a cart that's rolling towards you.)

---

## Part 6: Into three dimensions

Everything works in 3D: just add a third component, **up**.

- **v** = ⟨a, b, c⟩, and **|v| = √(a² + b² + c²)**.
- Add, subtract and scale component by component.
- **a · b = a₁b₁ + a₂b₂ + a₃b₃**, and still equals |**a**| |**b**| cos θ.

### Worked example 9: Shahzeb's kite

Shahzeb's kite is 30 m east, 40 m north, and 120 m up from his hand. How long is the string (pulled straight)?

|⟨30, 40, 120⟩| = √(900 + 1600 + 14 400) = √16 900 = **130 m**.

(Two Pythagorases in one: √(30² + 40²) = 50 along the ground, then √(50² + 120²) = 130 up to the kite.)

---

## Part 7: A glimpse ahead: vectors and calculus

When Shahzeb throws a ball, its position at time t is a vector:

**r**(t) = ⟨8t, 10t − 4.9t²⟩ (metres; 8 m/s across, 10 m/s up, gravity pulling down).

Differentiate **each component**:

**v**(t) = ⟨8, 10 − 9.8t⟩: the **velocity** vector, pointing the way the ball is going.

At the top, the up-part is 0: 10 − 9.8t = 0, so t = 1.02 s. The ball is moving at 8 m/s, flat across. That's the derivative from Week 7, working on arrows. In Semester 2, you'll do whole curves like this.

---

## Lab: A vector toolkit, one small function at a time (Programming Week 15: decomposition)

In Programming this week you learned to break a big job into small functions, each with one job. Here's a vector toolkit built that way. A vector is a **list**: `[x, y]` or `[x, y, z]`, so the same functions work in 2D and 3D.

Type this program and save it as `vectors.py`:

```python
# vectors.py
# Vectors as lists: [x, y] or [x, y, z].
# Small functions, one job each (Programming Week 15: decomposition).
import math

def add(a, b):
    result = []
    for i in range(len(a)):
        result.append(a[i] + b[i])
    return result

def scale(k, a):
    result = []
    for x in a:
        result.append(k * x)
    return result

def dot(a, b):
    total = 0
    for i in range(len(a)):
        total = total + a[i] * b[i]
    return total

def length(a):
    return math.sqrt(dot(a, a))

def angle_between(a, b):
    # cos(theta) = a.b / (|a| |b|)
    if length(a) == 0 or length(b) == 0:
        raise ValueError("a zero vector has no direction")
    c = dot(a, b) / (length(a) * length(b))
    c = max(-1, min(1, c))          # guard against tiny rounding errors
    return math.degrees(math.acos(c))

# Tests first (Programming Week 14)
assert add([1, 2], [3, 4]) == [4, 6]
assert scale(2, [1, -3]) == [2, -6]
assert dot([3, 4], [4, 3]) == 24
assert length([3, 4]) == 5
assert dot([2, 1], [-1, 2]) == 0          # perpendicular
print("All tests passed.")

# 1. Baba's lost goat: 200 m north, 150 m east, 50 m south
walk = add(add([0, 200], [150, 0]), [0, -50])
print("Goat's walk:", walk)
print("Straight back:", round(length(walk), 2), "m")
print("Direction from east:", round(angle_between(walk, [1, 0]), 2), "degrees")

# 2. The ferry: current 1 m/s downstream (x), rowing 2 m/s across (y)
current = [1, 0]
rowing = [0, 2]
ground = add(current, rowing)
print("Ferry speed over the ground:", round(length(ground), 3), "m/s")
print("Drift in 30 s:", scale(30, ground))

# 3. Pulling the brick cart: 200 N at 30 degrees, 50 m along the road
force = [200 * math.cos(math.radians(30)), 200 * math.sin(math.radians(30))]
move = [50, 0]
print("Work done:", round(dot(force, move)), "J")

# 4. The kite, in 3D
kite = [30, 40, 120]
print("Kite string:", length(kite), "m")

# 5. A zero vector
try:
    angle_between([0, 0], [1, 2])
except ValueError as err:
    print("Error caught:", err)
```

You should see:

```
All tests passed.
Goat's walk: [150, 150]
Straight back: 212.13 m
Direction from east: 45.0 degrees
Ferry speed over the ground: 2.236 m/s
Drift in 30 s: [30, 60]
Work done: 8660 J
Kite string: 130.0 m
Error caught: a zero vector has no direction
```

Notice how `length` uses `dot`: |**a**| = √(**a** · **a**). Small functions build on each other, like bricks. And notice the `max(-1, min(1, c))` line: rounding can make c come out as 1.0000000000000002, and `math.acos` would crash. A real programmer's guard.

**Your turn:**

1. Add a function `subtract(a, b)` (use `add` and `scale`!). Use it to find the arrow from P(1, 2) to Q(7, 10), and its length. Add an `assert` for it.
2. Add a function `unit(a)` that returns **a**/|**a**|. Test that `length(unit([400, 300]))` is 1 (careful: compare with `abs(... - 1) < 1e-9`, not `==`).
3. The ferry, landing opposite: set `rowing = [-1, math.sqrt(3)]`. Check its length is 2, and that `add(current, rowing)` points straight across. How long does the crossing take?

**Mark your lab (out of 10):**

- 3 marks: `vectors.py` runs and gives the output above.
- 3 marks: `subtract`, built from `add` and `scale`, with a test.
- 2 marks: `unit`, with a safe test for length 1.
- 2 marks: the landing-opposite ferry, with the crossing time (34.64 s).

---

## Summary (read twice)

- **Scalar:** size only. **Vector:** size and direction, drawn as an arrow.
- **Components:** **v** = ⟨a, b⟩. **Length:** |**v**| = √(a² + b²). **Direction:** tan θ = b/a. From length r and angle θ: ⟨r cos θ, r sin θ⟩.
- **Add** tip to tail, or component by component. **Scale:** k⟨a, b⟩ = ⟨ka, kb⟩. **Q − P** is the arrow from P to Q.
- **Unit vector:** length 1. **i** = ⟨1, 0⟩, **j** = ⟨0, 1⟩. **v**/|**v**| points the same way as **v**.
- **River crossing:** add the boat's velocity and the current's. To land opposite, point upstream to cancel the current.
- **Dot product:** **a · b** = a₁b₁ + a₂b₂ = |**a**| |**b**| cos θ. **Perpendicular** ⇔ **a · b** = 0. **Work** = **F · d**.
- **3D:** add a third component; everything else is the same.

## Checklist: tick when done

- [ ] Can tell a scalar from a vector, with three examples of each.
- [ ] Found the length and direction of Laila's walk, and the components of the wind.
- [ ] Added Faheem's three arrows, by drawing and by components.
- [ ] Worked out both ferry crossings: drifting, and landing opposite.
- [ ] Can explain why **a · b** = |**a**| |**b**| cos θ.
- [ ] Found an angle with the dot product, and tested for perpendicular.
- [ ] Ran `vectors.py`, did "your turn", and marked my lab.
- [ ] Did the revision questions.

## Skill tip

**Draw it first, then use components.** For any vector problem, draw a quick sketch with arrows, tip to tail, and choose your x and y directions (write them down: "x = east, y = north"). Then switch to components for the arithmetic. The sketch tells you roughly what the answer should be (about north-east? about 200 m?), and that catches sign mistakes, which are the most common vector mistake of all.

## Study tip

**Walk the vectors.** In the courtyard or on the road, walk 4 steps east, then 3 steps north. Measure your straight-line distance back to the start: it should be 5 steps. Then walk them in the other order, north first. Do you end up in the same place? Your feet will remember vector addition long after your notebook is lost.

---

## Revision questions

1. Find the length and direction (angle from the positive x-axis) of: (a) ⟨5, 12⟩ (b) ⟨−3, 3⟩ (c) ⟨0, −7⟩
2. A vector has length 20 and points at 60° above the x-axis. Find its components.
3. Let **a** = ⟨2, −1⟩ and **b** = ⟨−3, 4⟩. Find (a) **a** + **b** (b) 3**a** − **b** (c) |**a** + **b**| (d) a unit vector in the direction of **b**.
4. A man walks 3 km east, then 5 km north, then 7 km west. How far is he from his start, and in what direction?
5. Find the angle between ⟨1, 2⟩ and ⟨3, 1⟩.
6. For what value of k are ⟨k, 3⟩ and ⟨2, −4⟩ perpendicular?
7. A boat rows at 4 m/s across a river 80 m wide, with a current of 3 m/s. If it points straight across, how long does it take, how far does it drift, and what is its real speed?
8. Find the length of ⟨2, 3, 6⟩, and the angle between ⟨1, 0, 0⟩ and ⟨1, 1, 1⟩.

## Homework

1. **A map of your village.** Choose your house as the origin, east as x and north as y. Write the vectors (roughly, in steps or metres) to the mosque, the school, the shop and the spring. Which two places are closest to each other? Use **Q − P**.
2. **Forces at home.** Find three times in a day when you push or pull at an angle (a door, a bucket, a cart). In each, which part of the force does the work?

---

## Connections: how today links to everything else

- **Week 3:** the distance formula, slopes, perpendicular lines (slopes multiply to −1). Now as vectors.
- **Week 5:** sin, cos, tan, the unit circle: ⟨r cos θ, r sin θ⟩.
- **Week 7:** the derivative, now of each component: the velocity vector.
- **Programming Week 10:** lists. **Programming Week 14:** assert, raise, try/except. **Programming Week 15:** decomposition into small functions.
- **Semester 2 and later:** **linear algebra** (vectors and matrices) is the language of computer graphics, games, machine learning and search engines. A photo is a vector. A word, to a computer, is a vector. Physics is written in vectors.

## End of Calculus, Chapter 72

At dinner, Zarak told Baba about the ferry: point upstream at 30°, and you land exactly opposite.

Baba put down his bread. "Old Dilawar," he said. "The ferryman. When I was a boy. He always pointed the boat up the river, never across. We thought he was being stubborn. The river's over **there**, we said. Why are you pointing **that** way?"

"What did he say?"

"He said: 'The river pushes. I push back. Together, we go across.'" Baba smiled. "He couldn't read. But he knew your thirty degrees in his arms."

Zarak thought about Madam Shazia's engineers at Tarbela, with their experience in their heads, and old Dilawar, with his in his arms. And the river, pushing, always, in its own direction, whether anyone drew the arrows or not.

In the corner, Kali was eating the edge of Bibi's prayer mat. Nobody had drawn an arrow for that.

---

## A word for you before you sleep

Today you learned to add arrows. It sounds small, but it's how pilots fly through wind, how sailors cross currents, how engineers check that a bridge's forces balance, and how every video game moves every character on the screen. You found a lost goat with it. Tomorrow, the hill itself: a height that depends on **where** you stand, east and north at once.

---

## Notes (hard words explained)

- **[N1] Components:** the parts of a vector along each axis: how far across, and how far up.
- **[N2] Work (in physics):** the energy used when a force moves something. Force along the motion × distance.
- **[N3] Perpendicular:** at a right angle (90°).
- **[N4] Displacement:** how far, and in which direction, you are from where you started. Not the same as the distance you walked.
- **[N5] Newton (N):** the unit of force. About the weight of a small apple. 200 N is about the weight of a 20 kg sack.
- **[N6] Commutative:** the order doesn't matter: **a** + **b** = **b** + **a**.
- **[N7] Unit vector:** a vector of length 1, used to show a direction only.
- **[N8] Joule (J):** the unit of work and energy. 1 J = 1 N pushing for 1 m.
- **[N9] Barandu:** the river that flows through Buner, from the mountains down to the Indus.
