# Statistics Week 9, Day 3: Data Lab: The Vet's Letter

**Type:** Data lab
**Time:** about 1 hour 15 minutes
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny

---

## Yesterday, today, tomorrow

- **Yesterday:** Bayes tables for three or more causes; a spam filter; updating, test after test; where priors come from.
- **Today:** the vet's letter comes. Torn Ear's real chances, with different priors. A second, better test. Twelve ewes and one positive: is that surprising? And a Python program, `bayes.py`, that updates with **lists** and simulates 10 000 sheep.
- **Tomorrow:** 20 practice problems.

## Our story: Torn Ear (Statistics, Chapter 43)

The letter came on Thursday, in Dr Nasreen's white pickup, as she'd promised.

She didn't hand it over at once. She sat with Baba on the bench outside the house, with Bibi and Zarak standing near, and she read it out herself, slowly, in Pashto, translating the English as she went.

Twelve ewes. Eleven names, and next to each one, *negative*. And one name, at the bottom, with a different word next to it.

*Torn Ear. Positive.*

Nobody said anything. Torn Ear wasn't the oldest ewe in the flock (that was Grandma), but she was the one everybody knew: the left ear torn by a wolf when she was a lamb, and the habit of wandering off on her own. She was the one who always stopped to eat by the stream. She was the one Baba had carried home on his shoulders, the year of the deep snow. Every spring since she was two, she'd had healthy lambs. This spring, twins.

Bibi spoke first. "Her milk," she said. "I've been making yogurt from her milk. For the children."

"Stop using it," said Dr Nasreen gently. "Just for now. And keep her apart from the others." She turned to Baba. "Usually, with a positive, the department says the animal should go. For the safety of the flock."

Baba's face didn't change. But Zarak saw his hand go to his waistcoat pocket, the one with the stones in it.

"Dr Nasreen," said Zarak. "The test. If it says positive, how often is the sheep really sick?"

She looked at him. "In Buner? About a quarter of the time."

"So she's probably not sick."

"Probably not." Dr Nasreen hesitated. "But 'probably not' isn't 'not'. There's a better test. At the laboratory in Peshawar. A different kind, more careful. It costs money, and it takes a week." She looked at Baba. "Most people don't bother, for one ewe."

Baba took his hand out of his pocket. In it were one dark stone and two pale ones, and a chip.

"One in four," he said. "Not one in one." He held out the stones to Dr Nasreen, as if she'd understand, and somehow, she did. "Do the better test."

> **Big question for you:** The department's rule says "positive means the animal goes", for the safety of the flock. Baba wants to pay for a second test. Rules for everyone are simple and safe; decisions for each case are fairer but cost more. When should we follow the simple rule, and when should we look more carefully at the single case in front of us?

---

## How to work today

1. Draw a **tree** or a **table of counts** before using the formula.
2. Write every probability as "P(... | ...)" first, and check which way round it is.
3. In a Bayes table, check the posteriors **add to 1**.
4. When you update, say what the **prior** is each time.
5. Finish every task with **sentences in words**, ones you could say to Baba.

---

## Task 1: Torn Ear's chances (15 minutes)

The vet's test: **sensitivity 90%**, **specificity 95%**. In Buner, about **2%** of sheep have brucellosis.

(a) Imagine 1000 sheep from Buner. Copy and complete the table of counts, then find P(sick | positive).

| | Positive | Negative | Total |
|---|---|---|---|
| **Sick** | | | |
| **Healthy** | | | |
| **Total** | | | 1000 |

(b) Now find P(sick | positive) with Bayes' theorem. Do you get the same answer?

(c) Write two sentences for Baba: what does Torn Ear's positive result mean? (No formulas. Use "out of".)

---

## Task 2: Which prior? (10 minutes)

The 2% is for all of Buner. But other information might give a different prior for Torn Ear:

- Dr Nasreen says that last year, in the Daggar valley, about **1 in 100** sheep tested positive on the careful Peshawar test: a prior of **1%**.
- In a flock where ewes have been losing their lambs (the main sign of brucellosis), the vet would use a prior of about **10%**.
- Torn Ear has had healthy lambs every year, including twins this spring.

(a) Find P(sick | positive) for Torn Ear with a prior of 1%, and with a prior of 10%.

(b) Which prior do you think is fairest for Torn Ear? Give a reason. Is it more or less than 2%?

(c) Explain in one sentence why the same positive result can mean "probably not sick" for one sheep and "probably sick" for another.

---

## Task 3: The Peshawar test (10 minutes)

The Peshawar laboratory test has **sensitivity 95%** and **specificity 99%**. It works in a different way from the vet's test, so we can treat the two tests as **independent**.

(a) Start from Torn Ear's chance after the vet's test, **0.269** (the Buner prior). Make a Bayes table (sick / healthy) for a **positive** Peshawar result. Find P(sick).

(b) Do the same for a **negative** Peshawar result.

(c) Compare (b) with the 2% you started from, before any test. Is Torn Ear now more or less likely to be sick than an ordinary Buner sheep? Why does that make sense?

(d) Write a sentence for Baba for each result: what should he do if the letter says positive? If it says negative?

---

## Task 4: Twelve ewes, one positive (10 minutes)

Dr Nasreen tested 12 of Baba's ewes. Suppose **all 12 are really healthy**. Each one has a 5% chance of a false positive, independently.

(a) What's the **expected number** of positive results among the 12? (Week 6: P × number of trials.)

(b) Find P(**no** positives among the 12). Then find P(**at least one** positive).

(c) Baba said, "If even one of them was positive, something must be wrong with my flock." Use (b) to answer him.

---

## Task 5: Let Python update (20 minutes)

From Programming Week 9, you know **lists**: a list of values in square brackets, `len()`, `append()`, and looping over a list with `for`. You also know **parallel lists**: two or more lists where item `i` in each belongs together. From Week 7: functions with `def` and `return`. From Week 6: `random.randint()`.

Type this in Thonny, and save it as `bayes.py`:

```python
# bayes.py
# Bayes' theorem for a test: base rates, updating, and a simulation.
import random


def update(prior, sensitivity, specificity, result):
    if result == "positive":
        p_if_sick = sensitivity
        p_if_healthy = 1 - specificity
    else:
        p_if_sick = 1 - sensitivity
        p_if_healthy = specificity
    top = prior * p_if_sick
    bottom = top + (1 - prior) * p_if_healthy
    return top / bottom


# Part 1: one positive result, at different base rates
base_rates = [0.001, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5]
print("Base rate -> P(sick | positive)")
for rate in base_rates:
    print(rate, "->", round(update(rate, 0.9, 0.95, "positive"), 3))

# Part 2: Torn Ear, test after test (parallel lists)
tests = ["vet's test", "Peshawar test"]
sens = [0.9, 0.95]
spec = [0.95, 0.99]
results = ["positive", "negative"]

chance = 0.02
print()
print("Start: P(sick) =", chance)
for i in range(len(tests)):
    chance = update(chance, sens[i], spec[i], results[i])
    print("After the", tests[i], "says", results[i], ": P(sick) =", round(chance, 3))

# Part 3: simulate 10 000 sheep from Buner
sheep = 10000
positives = 0
sick_and_positive = 0
for s in range(sheep):
    if random.randint(1, 100) <= 2:
        sick = True
    else:
        sick = False
    if sick:
        if random.randint(1, 100) <= 90:
            positive = True
        else:
            positive = False
    else:
        if random.randint(1, 100) <= 5:
            positive = True
        else:
            positive = False
    if positive:
        positives = positives + 1
        if sick:
            sick_and_positive = sick_and_positive + 1

print()
print("Positive tests:", positives)
print("Really sick among them:", sick_and_positive)
print("Simulated P(sick | positive):", round(sick_and_positive / positives, 3))
```

Run it. Parts 1 and 2 are always the same; Part 3 will be a little different each time. You should see something like:

```
Base rate -> P(sick | positive)
0.001 -> 0.018
0.01 -> 0.154
0.02 -> 0.269
0.05 -> 0.486
0.1 -> 0.667
0.2 -> 0.818
0.5 -> 0.947

Start: P(sick) = 0.02
After the vet's test says positive : P(sick) = 0.269
After the Peshawar test says negative : P(sick) = 0.018

Positive tests: 646
Really sick among them: 171
Simulated P(sick | positive): 0.265
```

(a) Change `results` to `["positive", "positive"]`, and run it again. Does Part 2 match your answer to Task 3(a)?

(b) Change `chance = 0.02` to `chance = 0.01`. Run it for both results lists. How much difference does Baba's lower prior make **after** the Peshawar test?

(c) Add a **third** test to the parallel lists: the vet's test again, with result `"positive"`. You need to add one item to **each** of the four lists. What happens if you forget one of them? Try it, and read the error message.

(d) In Part 3, why is the simulated answer close to 0.269, but not exactly 0.269? What would you change to make it closer?

(e) In the function `update`, explain in words what `top` and `bottom` are, using the tree.

---

## Lab self-mark (out of 10)

| What | Marks |
|---|---|
| Task 1: table of counts; same answer by Bayes; two sentences for Baba | 2 |
| Task 2: both posteriors; a reasoned choice of prior | 2 |
| Task 3: both Bayes tables, posteriors add to 1; sentences for each result | 2 |
| Task 4: expected number; at least one; an answer to Baba | 2 |
| Task 5: `bayes.py` runs; (a) to (e) done | 2 |
| **Total** | **10** |

Check Tasks 1 to 4 with [Answers.md](Answers.md), section **Day 3: Data lab**.

---

## Checklist: tick when done

- [ ] Found Torn Ear's chance two ways (counts and Bayes), and explained it in words.
- [ ] Tried three different priors, and chose one with a reason.
- [ ] Made Bayes tables for a positive and a negative Peshawar result.
- [ ] Found P(at least one false positive among 12 healthy ewes).
- [ ] Typed and ran `bayes.py`, and did the checks.
- [ ] Marked my lab out of 10.

## Skill tip

**Parallel lists must stay the same length.** In `bayes.py`, `tests`, `sens`, `spec` and `results` are four lists where item `i` of each belongs to the same test. If you add an item to one, add it to **all** of them, in the same position. Forgetting one gives an `IndexError`, or worse, silently pairs the wrong numbers together. In Programming, you'll later learn better ways to keep them together.

## Study tip

**Explain with what they trust.** Baba trusts stones; Bibi might trust eggs or rotis; your friend might trust cricket scores. When you explain a statistics idea to someone at home, find a thing **they** count every day, and build the example out of that. You'll understand it better yourself, because you'll have to translate it, not just repeat it.

---

## Connections: how today links to everything else

- **Days 1 and 2:** Bayes' theorem, Bayes tables and updating, used for real.
- **Week 6:** expected number = P × trials (Task 4).
- **Week 7:** "at least one" with the complement, and the vet's test (D20).
- **Programming Week 9:** lists and parallel lists, used for real.
- **Week 10:** Task 4 is a **binomial** question: 12 independent trials, each with the same probability. Next week, you'll find P(exactly 1), P(exactly 2), and so on.

## End of Statistics, Chapter 43

Dr Nasreen took a second sample of Torn Ear's blood that afternoon, in a different kind of tube, with a red top, and wrote a long number on the label.

"One week," she said. "Maybe less. I'll send word to the college. Your teacher can tell you."

When she'd gone, Zarak sat on the wall with his notebook and did Task 3 twice: once for a positive, once for a negative. If the Peshawar test said positive: 97%. If it said negative: under 2%. Lower than an ordinary Buner sheep's chance, before any test at all.

He showed Baba the two numbers.

"So the next letter," said Baba, "will tell us almost for certain."

"Almost for certain. Either way."

Baba nodded. Then he went to the corner of the yard, where Torn Ear was standing on her own, behind a hurdle[N1], looking offended at being kept from the others. He scratched her between the ears, the torn one and the whole one, and stayed there for a long time.

That night, Bibi made the yogurt from the other ewes' milk. She didn't say anything about it. But she put a small bowl of salt aside, the kind Torn Ear liked, and in the morning it was gone.

---

## A word for you before you sleep

Today you used Bayes on a real decision: a much-loved ewe, a positive test, a rule that says "she goes", and a better test that costs money. You saw that the **same** result means different things with different priors, that a second, independent test can settle the question almost completely, and that one positive among twelve healthy animals isn't surprising at all. That's the kind of thinking that saves animals, money, and sometimes people. Tomorrow, 20 problems.

---

## Notes (hard words explained)

- **[N1] Hurdle:** a light, movable fence, made of wood or woven sticks, used to keep animals in a small space.
