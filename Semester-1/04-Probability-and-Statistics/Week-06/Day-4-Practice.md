# Statistics Week 6, Day 4: Practice

**Type:** 20 graded problems, on your own
**Time:** 1 to 1.5 hours
**You need:** your Statistics notebook, a pencil, a ruler, a calculator, Thonny (optional: `dice_sim.py`)

---

## Yesterday, today, tomorrow

- **Yesterday:** the data lab: Shahzeb's cup by hand, the flock by sex and colour, old book against new, and `dice_sim.py`.
- **Today:** 20 problems on your own, from easy to hard.
- **Tomorrow:** the quiz, and revision.

## Our story: Thirty percent (Statistics, Chapter 29)

Sana's elder sister was getting married, and the mehndi was on Saturday evening, in the courtyard of their house, under the open sky.

On Wednesday, the radio said: "Saturday: thirty percent chance of rain in the Buner valley."

The family argued about it for two days.

"Thirty percent," said Sana's uncle. "That means it won't rain. Seventy percent it's dry. We'll be fine."

"Thirty percent," said Sana's mother. "That means it **will** rain, a bit. Thirty percent of the evening. We need a tent."

"Thirty percent," said Sana's grandmother, "means the man on the radio doesn't know, and he's saying a number so he sounds clever."

Sana brought the argument to the library on Friday. "They're all wrong," she said. "Aren't they?"

Zarak thought about it. "Your uncle's half right. It's **more likely** to be dry. But thirty percent isn't nothing. It's nearly one in three. Baba's early snow is thirty percent, and it comes about one winter in three."

"And my mother?"

"Thirty percent doesn't mean it rains for thirty percent of the evening. It means: on days like Saturday, it rains about three times in ten."

"And my grandmother?"

Zarak smiled. "You could check her. If the radio's honest, then on all the days it said 'thirty percent', it should have rained on about thirty percent of them. If it rained on every one, or none, the man on the radio doesn't know what he's doing."

Sana's eyes lit up. "My uncle writes down the forecast. Every day. He's done it for years. He's a farmer."

It's problem D20 in today's practice.

> **Big question for you:** Sana's family heard the same number, "thirty percent", and each person heard something different. Numbers seem clear, but people understand them in different ways. When you tell someone a probability, how can you make sure they understand it the way you mean it? Is "one chance in three" clearer than "thirty percent"? Is "about one winter in three" clearer still?

---

## How to do today's practice

1. Do the problems **in order**: 🟢 easy, 🟡 medium, 🟠 harder, 🔴 challenge.
2. Write the **sample space** (or its size) before you count.
3. Every probability must be between **0 and 1**. Check.
4. For "or": use the **addition rule**, and check by counting when you can.
5. For data: probability ≈ **relative frequency**, and say it's an **estimate**.
6. Finish with a sentence in words.
7. Stuck for 10 minutes? Open `Hints.md`, read only that hint, try again.
8. When finished, mark your work with `Answers.md`.

---

## Section A: Probability by reasoning

**A1 🟢** A bag has 4 red, 6 white and 5 black beads. One is taken at random. Find P(red), P(white), P(not black) and P(green).

**A2 🟢** The letters of the word STATISTICS are written on 10 cards, one letter on each. One card is picked at random. Find P(S), P(T), P(a vowel) and P(not T).

**A3 🟡** A spinner is divided into sections: red covers half of it, blue a quarter, green an eighth, and yellow the rest. Find P(yellow) and P(red or blue).

**A4 🟡** An experiment has four possible outcomes, A, B, C and D. P(A) = 0.3, P(B) = 0.25, P(D) = 0.15. Find P(C). Explain how you know.

**A5 🟠** Which of these **cannot** be probabilities? Explain each: 0.7, 1.2, −0.1, 3/4, 105%, 0, 1.

---

## Section B: Probability from data

**B6 🟢** At Chacha's shop, 18 of the last 120 customers bought a phone card. Estimate the probability that the next customer buys one. About how many of the next 200 customers would you expect to buy one?

**B7 🟢** Mamu planted 80 maize seeds, and 72 grew. Estimate the probability that a seed grows. If he plants 500 seeds next year, about how many should he expect to grow?

**B8 🟡** Zarak tossed a coin. After 20 tosses he had 14 heads. After 500 tosses, he had 256 heads.
(a) Find the relative frequency of heads after 20 and after 500 tosses.
(b) After 20 tosses, Imran said, "That coin is unfair." Was he right to say so? What would you say after 500 tosses?

**B9 🟡** The Flying Coach was late on 9 of the last 30 days.
(a) Estimate P(late) and P(not late).
(b) About how many late days would you expect in a month of 20 working days?

**B10 🟠** A dice was rolled 600 times:

| Face | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Frequency | 95 | 102 | 98 | 105 | 97 | 103 |

(a) Find the relative frequency of each face (to 3 decimal places).
(b) What would you expect each to be, for a fair dice?
(c) Do you think the dice is fair? Explain.

---

## Section C: Two at a time, and the addition rule

**C11 🟢** Two dice are rolled. Use the table of sums (Day 2) to find P(sum = 9) and P(sum is 10 or more).

**C12 🟡** Three coins are tossed.
(a) List all 8 outcomes (HHH, HHT, ...).
(b) Find P(exactly two heads) and P(at least one tail).

**C13 🟡** In a class of 40 students, 25 like cricket, 18 like football, and 10 like both.
(a) Draw a Venn diagram. (Start with the 10 in the overlap.)
(b) Find P(cricket or football), P(neither) and P(cricket but not football) for a student chosen at random.

**C14 🟠** Two dice are rolled. A = "the sum is even". B = "at least one dice shows a 6".
(a) Count the outcomes in A, in B, and in "A and B". (Use the 6 × 6 table.)
(b) Find P(A or B) with the addition rule.

**C15 🔴** Two dice are rolled, and the two numbers are **multiplied**.
(a) Find P(the product is even). (Hint: when is a product **odd**? Use the complement.)
(b) Find P(the product is more than 20).

---

## Section D: Tables and real life

**D16 🟢** 50 students were asked if they wear glasses:

| | Glasses | No glasses | Total |
|---|---|---|---|
| **Male** | 8 | 22 | 30 |
| **Female** | 6 | 14 | 20 |
| **Total** | 14 | 36 | 50 |

One student is chosen at random. Find P(glasses), P(female and glasses), and P(female or glasses).

**D17 🟡** The old flock book's 12 lambs, by sex and colour:

| | White | Black | Brown | Spotted | Total |
|---|---|---|---|---|---|
| **Ram** | 2 | 1 | 1 | 1 | 5 |
| **Ewe** | 4 | 1 | 2 | 0 | 7 |
| **Total** | 6 | 2 | 3 | 1 | 12 |

One lamb is picked at random. Find P(white ewe), P(spotted), and P(ram or brown).

**D18 🟡** At Chacha's shop, 40% of customers buy a phone card, 25% buy a pen, and 10% buy both.
(a) Are "buys a card" and "buys a pen" mutually exclusive? How do you know?
(b) Find P(card or pen) and P(neither).

**D19 🟠** Laila wants to put a "spring" square (go forward 2) on a sum that comes up with probability exactly 1/12 in her two-dice game.
(a) Which sums could she choose? (Use the table of ways.)
(b) She decides to put springs on **both** of those sums. What's the probability of landing on a spring with one roll? Why can you just add?

**D20 🔴** Sana's uncle has kept a record for years. On **50** days, the radio forecast said "30% chance of rain". It rained on **14** of those days.
(a) Find P(no rain), according to the forecast.
(b) Find the relative frequency of rain on those 50 days. Does the radio's "30%" seem honest?
(c) Sana's uncle says, "30% means it won't rain." Sana's mother says, "30% means it will rain for 30% of the evening." Explain what 30% really means, in one or two sentences.
(d) The tent costs Rs 8000. If it rains with no tent, the family loses the food and decorations: about Rs 50 000. Without doing any new mathematics, explain why a 30% chance might be enough to get the tent.

---

## Mark yourself

Give yourself **1 mark** for each problem where your answer **and** working are right (all parts right = 1; most parts right = ½). Every answer needs a sentence in words to get the full mark.

| Section | Problems | My mark |
|---|---|---|
| A: Probability by reasoning | A1 to A5 | /5 |
| B: Probability from data | B6 to B10 | /5 |
| C: Two at a time, and the addition rule | C11 to C15 | /5 |
| D: Tables and real life | D16 to D20 | /5 |
| **Total** | | **/20** |

- **16 to 20:** excellent. Ready for the quiz.
- **11 to 15:** good. Redo the ones you got wrong before the quiz.
- **6 to 10:** re-read Days 1 and 2 for the sections where you lost marks, then redo those problems.
- **0 to 5:** go back to the worked examples, and write out every sample space in full before counting.

Add each mistake to your mistake diary.

---

## Checklist: tick when done

- [ ] All 20 problems tried.
- [ ] Every sample space written (or its size) before counting.
- [ ] Every probability checked to be between 0 and 1.
- [ ] Every "or" done with the addition rule, and checked by counting where possible.
- [ ] Every answer has a sentence in words.
- [ ] Marked my work, filled in the table, and updated my mistake diary.

## Skill tip

**Expected number = probability × number of trials.** If P(late) = 0.3 and there are 20 days, expect about 0.3 × 20 = 6 late days. It's the quickest way to turn a probability into something people understand. But remember "expect" means "about, on average": you might get 4 or 8.

## Study tip

**Say it three ways.** For every probability in your answers today, practise saying it as a decimal (0.3), a percentage (30%) and in plain words ("about three days in ten"). The last one is the one people actually understand. Sana's family would have argued less if the radio had said "it rains on about three days in ten like this one".

---

## Connections: how today links to everything else

- **Days 1 to 3:** reasoning, relative frequency, two dice, the addition rule and two-way tables.
- **Week 7:** tree diagrams and "and" for two events in a row (rain on Saturday **and** Sunday).
- **Week 10:** expected value: D20(d) done properly, with a formula.
- **Week 14:** is the dice in B10 fair? A hypothesis test will give a proper answer.
- **Real life:** weather forecasts, insurance, medicine and cricket all run on probabilities, and on people understanding them.

## End of Statistics, Chapter 29

Zarak got 19 out of 20.

He lost a mark on C14. He'd counted the outcomes in A (18) and in B (11), and then counted "A and B" as **4**: (6, 2), (6, 4), (6, 6), (2, 6). He'd missed (4, 6). Five, not four. His P(A or B) came out as 25/36 instead of 24/36. He wrote in his mistake diary: *Count from the table, square by square. Don't count in your head.*

On Saturday evening, at the mehndi, it didn't rain.

Sana's uncle said, "I told you so," to everyone who would listen. Sana's mother said nothing, but she'd had the tent put up anyway, at the side of the courtyard, rolled up and ready.

At about nine o'clock, when the dancing had started, a cold wind came down off the hills, and a few heavy drops fell, enough to make the lamps hiss. Everyone looked up. Sana's mother looked at Sana's uncle.

Then the wind went past, and the sky cleared, and the drops stopped.

"Seventy percent," said Sana's uncle, loudly, to the stars.

"Thirty percent," said Sana's mother, more quietly, looking at the tent.

Sana caught Zarak's eye across the courtyard, where he was standing with Imran and the other college friends, and grinned. They had both been right. That was the thing about probability. It didn't tell you what **would** happen. It told you how much to worry.

---

## A word for you before you sleep

Twenty problems on probability: reasoning with equal chances, estimating from data, two dice, Venn diagrams, the addition rule, two-way tables, and what "30%" really means. Probability doesn't predict the future. It tells you how likely each future is, so you can decide what to do. Tomorrow, the quiz.

---

## Notes (hard words explained)

- **Mehndi:** a celebration before a wedding, when the bride's hands are decorated with henna.
- **Forecast:** a statement of what is likely to happen, especially with the weather.
- **Germinate:** (of a seed) to start growing.
